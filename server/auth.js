import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';
import * as OTPAuth from 'otpauth';
import QRCode from 'qrcode';
import { OAuth2Client } from 'google-auth-library';
import { createCipheriv, createDecipheriv, randomBytes, createHash } from 'node:crypto';
import { User, Credential } from './models.js';
import { randomToken, hash, otp, hashOtp, validEmail, validPassword, passwordPolicy, hashPassword, verifyPassword, safePath } from './security.js';
const router = Router();
const asyncRoute = fn => (req,res,next) => Promise.resolve(fn(req,res)).catch(next);
const fail = (status, detail, code) => Object.assign(new Error(detail), { status, code });
const emailOf = value => typeof value === 'string' ? value.trim().toLowerCase() : '';
const cookieName = 'photofilmo_session';
const cookieOptions = () => ({ httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' });
const appOrigin = () => new URL(process.env.APP_ORIGIN || 'http://localhost:5173').origin;
const googleEnabled = () => Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
const mailEnabled = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM);
const otpKey = () => process.env.AUTH_SECRET;
const encryptionKey = () => createHash('sha256').update(otpKey()).digest();
function encrypt(value) { const iv=randomBytes(12); const cipher=createCipheriv('aes-256-gcm', encryptionKey(), iv); const data=Buffer.concat([cipher.update(value,'utf8'),cipher.final()]); return [iv,cipher.getAuthTag(),data].map(x=>x.toString('base64url')).join('.'); }
function decrypt(value) { const [iv,tag,data]=value.split('.').map(x=>Buffer.from(x,'base64url')); const decipher=createDecipheriv('aes-256-gcm',encryptionKey(),iv); decipher.setAuthTag(tag); return Buffer.concat([decipher.update(data),decipher.final()]).toString('utf8'); }
const authLimiter = rateLimit({ windowMs: 15*60*1000, limit: 40, standardHeaders: true, legacyHeaders: false, message: { detail: 'Too many requests. Try again later.' } });
router.use((req,res,next) => { res.set('Cache-Control','no-store'); next(); });
router.use(['/register','/verify-otp','/resend-otp','/login','/forgot-password','/reset-password','/mfa','/provider'], authLimiter);
async function sendMail(email, subject, text) {
  if (!mailEnabled()) throw fail(503,'Email service is not configured. Set SMTP settings on the server.');
  const transport = nodemailer.createTransport({ host:process.env.SMTP_HOST, port:Number(process.env.SMTP_PORT || 587), secure:process.env.SMTP_SECURE === 'true', ...(process.env.SMTP_USER ? {auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}} : {}) });
  await transport.sendMail({ from:process.env.SMTP_FROM,to:email,subject,text });
}
async function credential(kind,user,ms,extra={}) {
  const token=randomToken(); await Credential.create({hash:hash(token),kind,user,expires:new Date(Date.now()+ms),...extra}); return token;
}
async function signIn(res,user) {
  const token=await credential('session',user._id,7*86400000);
  res.cookie(cookieName,token,{...cookieOptions(),maxAge:7*86400000});
  // Marker only for the existing UI; the actual secret stays in the HttpOnly cookie.
  return { authenticated:true };
}
const userDto = user => ({ id:String(user._id),email:user.email,full_name:user.fullName || user.email.split('@')[0] });
async function sessionUser(req) {
  const token=req.cookies[cookieName];
  const session=typeof token==='string' && await Credential.findOne({hash:hash(token),kind:'session',expires:{$gt:new Date()}});
  if(!session) throw fail(401,'Sign in required.');
  const user=await User.findById(session.user); if(!user?.verified) throw fail(401,'Sign in required.'); return user;
}
async function sendOtp(user) {
  if(user.otpSent && Date.now()-user.otpSent.getTime()<30000) throw fail(429,'Wait 30 seconds before requesting another code.');
  const code=otp(); user.otpHash=hashOtp(user.email,code,otpKey()); user.otpExpires=new Date(Date.now()+10*60000); user.otpSent=new Date(); user.otpAttempts=0; await user.save();
  try { await sendMail(user.email,'Verify your Feelora account',`Your verification code is ${code}. It expires in 10 minutes.`); }
  catch(err) { await User.updateOne({_id:user._id,otpHash:user.otpHash},{$unset:{otpHash:1,otpExpires:1,otpSent:1}}); throw err; }
}
router.get('/info',(req,res)=>res.json({name:'Feelora Films and Photography',password_policy:passwordPolicy,auth_config:{mfa_policy:'optional',enable_google_login:googleEnabled(),enable_username_password:true,enable_email_password_login:true,enable_email_login:true,enable_microsoft_login:false,enable_facebook_login:false,enable_apple_login:false,enable_sso_login:false}}));
router.get('/me',asyncRoute(async(req,res)=>res.json(userDto(await sessionUser(req)))));
router.post('/logout',asyncRoute(async(req,res)=>{const token=req.cookies[cookieName]; if(typeof token==='string') await Credential.deleteOne({hash:hash(token),kind:'session'}); res.clearCookie(cookieName,cookieOptions()).json({ok:true});}));
router.post('/register',asyncRoute(async(req,res)=>{
  const email=emailOf(req.body.email), password=req.body.password;
  if(!validEmail(email)) throw fail(400,'Enter a valid email.'); if(!validPassword(password)) throw fail(400,'Use 8–128 characters.','password_policy_violation');
  if(!mailEnabled()) throw fail(503,'Email service is not configured.');
  let user=await User.findOne({email}); if(user?.verified) throw fail(409,'An account with this email already exists.');
  if(user?.otpSent && Date.now()-user.otpSent.getTime()<30000) throw fail(429,'Wait 30 seconds before trying again.');
  const passwordHash=await hashPassword(password);
  if(!user) user=await User.create({email,passwordHash}); else {user.passwordHash=passwordHash; await user.save();}
  await sendOtp(user); res.json({ok:true});
}));
router.post('/resend-otp',asyncRoute(async(req,res)=>{const user=await User.findOne({email:emailOf(req.body.email)}); if(user?.verified) throw fail(400,'Email already verified.'); if(!user) throw fail(400,'Start registration first.'); await sendOtp(user);res.json({ok:true});}));
router.post('/verify-otp',asyncRoute(async(req,res)=>{
  const email=emailOf(req.body.email),code=req.body.otpCode;
  const user=await User.findOne({email}); if(user?.verified) throw fail(400,'Email already verified.');
  if(!user||typeof code!=='string'||!/^\d{6}$/.test(code)||!user.otpExpires||user.otpExpires<=new Date()||user.otpAttempts>=5) throw fail(400,'Invalid or expired code. Request a new one.');
  if(user.otpHash!==hashOtp(email,code,otpKey())) {await User.updateOne({_id:user._id},{$inc:{otpAttempts:1}});throw fail(400,'Invalid code.');}
  const verified=await User.findOneAndUpdate({_id:user._id,verified:false,otpHash:user.otpHash,otpAttempts:{$lt:5},otpExpires:{$gt:new Date()}},{$set:{verified:true},$unset:{otpHash:1,otpExpires:1,otpSent:1}},{new:true});
  if(!verified) throw fail(400,'Email already verified.'); res.json(await signIn(res,verified));
}));
async function loginResult(res,user,manage=false) {
  if(user.totpSecret) return {mfa_required:true,next_step:'verify',mfa_methods:['totp'],mfa_session_token:await credential(manage?'manage-challenge':'challenge',user._id,5*60000)};
  if(manage) return {mfa_management_token:await credential('manage',user._id,10*60000)};
  return signIn(res,user);
}
router.post('/login',asyncRoute(async(req,res)=>{const user=await User.findOne({email:emailOf(req.body.email)});if(!user?.verified||!await verifyPassword(req.body.password,user.passwordHash))throw fail(401,'Invalid email or password.');res.json(await loginResult(res,user,req.get('X-App-Mfa-Action')==='manage'));}));
router.post('/forgot-password',asyncRoute(async(req,res)=>{
  if(!mailEnabled())throw fail(503,'Email service is not configured.');
  const user=await User.findOne({email:emailOf(req.body.email),verified:true});
  if(user){const token=randomToken();user.resetHash=hash(token);user.resetExpires=new Date(Date.now()+30*60000);await user.save();await sendMail(user.email,'Reset your Feelora password',`Open ${appOrigin()}/reset-password?token=${token} within 30 minutes.`);}
  res.json({ok:true});
}));
router.post('/reset-password',asyncRoute(async(req,res)=>{
  const {resetToken,newPassword}=req.body;if(!validPassword(newPassword))throw fail(400,'Use 8–128 characters.','password_policy_violation');if(typeof resetToken!=='string'||resetToken.length>128)throw fail(400,'Invalid reset link.');
  const user=await User.findOneAndUpdate({resetHash:hash(resetToken),resetExpires:{$gt:new Date()}},{$set:{passwordHash:await hashPassword(newPassword)},$unset:{resetHash:1,resetExpires:1}},{new:true});if(!user)throw fail(400,'Invalid or expired reset link.');await Credential.deleteMany({user:user._id});res.json({ok:true});
}));
async function grant(req,kinds) {
  const token=req.get('Authorization')?.match(/^Bearer (\S+)$/)?.[1];
  const record=token&&await Credential.findOne({hash:hash(token),kind:{$in:kinds},expires:{$gt:new Date()},attempts:{$lt:5}});
  if(!record)throw fail(401,'Sign in again.');const user=await User.findById(record.user);if(!user?.verified)throw fail(401,'Sign in again.');return {record,user};
}
function totp(secret,email){return new OTPAuth.TOTP({issuer:'Feelora',label:email,algorithm:'SHA1',digits:6,period:30,secret:OTPAuth.Secret.fromBase32(secret)});}
async function checkTotp(record,user,code,secret,preventReplay=true){
  const delta=typeof code==='string'&&/^\d{6}$/.test(code)&&secret?totp(decrypt(secret),user.email).validate({token:code,window:1}):null;
  if(delta===null){await Credential.updateOne({_id:record._id},{$inc:{attempts:1}});throw fail(400,'Invalid authenticator code.');}
  const step=Math.floor(Date.now()/30000)+delta;
  if(preventReplay){const updated=await User.updateOne({_id:user._id,$or:[{totpLastStep:{$lt:step}},{totpLastStep:{$exists:false}}]},{$set:{totpLastStep:step}});if(!updated.modifiedCount)throw fail(400,'Code already used. Wait for a new one.');}
  return step;
}
router.post('/mfa/verify',asyncRoute(async(req,res)=>{const {record,user}=await grant(req,['challenge','manage-challenge']);await checkTotp(record,user,req.body.code,user.totpSecret);if(!await Credential.findOneAndDelete({_id:record._id}))throw fail(401,'Sign in again.');res.json(record.kind==='manage-challenge'?{mfa_management_token:await credential('manage',user._id,10*60000)}:await signIn(res,user));}));
router.get('/mfa/status',asyncRoute(async(req,res)=>{const {user}=await grant(req,['manage']);res.json({methods:user.totpSecret?['totp']:[]});}));
router.post('/mfa/totp/setup',asyncRoute(async(req,res)=>{const {record,user}=await grant(req,['manage']);const secret=new OTPAuth.Secret({size:20}).base32;record.pendingSecret=encrypt(secret);await record.save();res.json({secret_formatted:secret.match(/.{1,4}/g).join(' '),qr_code:await QRCode.toDataURL(totp(secret,user.email).toString())});}));
router.post('/mfa/totp/verify',asyncRoute(async(req,res)=>{const {record,user}=await grant(req,['manage']);if(!record.pendingSecret)throw fail(400,'Start setup first.');const step=await checkTotp(record,user,req.body.code,record.pendingSecret,false);await User.updateOne({_id:user._id},{$set:{totpSecret:record.pendingSecret,totpLastStep:step}});await Credential.deleteMany({user:user._id,_id:{$ne:record._id}});await Credential.updateOne({_id:record._id},{$unset:{pendingSecret:1}});res.json({ok:true});}));
router.post('/mfa/disable',asyncRoute(async(req,res)=>{const {record,user}=await grant(req,['manage']);if(req.body.method!=='totp')throw fail(400,'Method not enrolled.');await checkTotp(record,user,req.body.code,user.totpSecret);await User.updateOne({_id:user._id},{$unset:{totpSecret:1,totpLastStep:1}});await Credential.deleteMany({user:user._id,_id:{$ne:record._id}});res.json({ok:true});}));
router.post(['/mfa/sms/send-code','/mfa/sms/verify','/mfa/resend'],(req,res)=>res.status(501).json({detail:'SMS verification is not configured. Use an authenticator app.'}));
router.post('/mfa/trusted-devices/clear',(req,res)=>res.status(501).json({detail:'Remembered devices are not supported; every sign-in uses your authenticator.'}));
// Google sign-in is optional and uses Google's own OAuth credentials; no platform SDK.
const google = () => new OAuth2Client(process.env.GOOGLE_CLIENT_ID,process.env.GOOGLE_CLIENT_SECRET,`${appOrigin()}/api/auth/provider/google/callback`);
router.post('/provider/start',asyncRoute(async(req,res)=>{if(req.body.provider!=='google'||!googleEnabled())throw fail(503,'Google sign-in is not configured. Use email and password.');const state=await credential('oauth',undefined,10*60000,{returnTo:safePath(req.body.returnTo)});res.cookie('photofilmo_oauth',state,{...cookieOptions(),maxAge:10*60000});res.json({url:google().generateAuthUrl({scope:['openid','email','profile'],state,access_type:'online'})});}));
router.get('/provider/google/callback',asyncRoute(async(req,res)=>{
  const {state,code}=req.query;if(typeof state!=='string'||state!==req.cookies.photofilmo_oauth||typeof code!=='string')throw fail(400,'Invalid sign-in state.');
  const record=await Credential.findOneAndDelete({hash:hash(state),kind:'oauth',expires:{$gt:new Date()}});if(!record)throw fail(400,'Sign-in expired.');res.clearCookie('photofilmo_oauth',cookieOptions());
  const client=google();const {tokens}=await client.getToken(code);const ticket=await client.verifyIdToken({idToken:tokens.id_token,audience:process.env.GOOGLE_CLIENT_ID});const profile=ticket.getPayload();if(!profile?.email_verified||!validEmail(profile.email))throw fail(403,'Google email is not verified.');
  let user=await User.findOne({googleId:profile.sub});
  if(!user){const existing=await User.findOne({email:emailOf(profile.email)});if(existing)throw fail(409,'This address already has an account. Sign in with your existing method.');user=await User.create({email:emailOf(profile.email),googleId:profile.sub,fullName:profile.name,verified:true});}
  if(user.totpSecret)throw fail(403,'Use email and password to complete two-factor sign-in.');await signIn(res,user);res.redirect(safePath(record.returnTo));
}));
router.post(['/consent','/access-requests'],(req,res)=>res.status(501).json({detail:'This deployment does not provide private-app approval or external AI-client authorization.'}));
export default router;
