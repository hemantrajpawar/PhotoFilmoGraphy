import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import auth from './auth.js';
import { User, Credential } from './models.js';
import { galleryCategories, galleryImages } from '../src/lib/galleryData.js';
import { allServices } from '../src/lib/servicesData.js';
const app = express();
app.disable('x-powered-by');
app.use(helmet({contentSecurityPolicy:false, crossOriginEmbedderPolicy:false}));
app.use(express.json({limit:'32kb'}));
app.use(cookieParser());
// Same-origin JSON mutations only. Vite proxies /api in development.
app.use('/api',(req,res,next)=>{
  if(!['GET','HEAD','OPTIONS'].includes(req.method)){
    const origin=req.get('Origin');const allowed=new URL(process.env.APP_ORIGIN || 'http://localhost:5173').origin;
    if(origin && origin!==allowed)return res.status(403).json({detail:'Origin not allowed.'});
    if(!req.is('application/json'))return res.status(415).json({detail:'JSON required.'});
  }
  next();
});
app.get('/api/health',(req,res)=>res.status(mongoose.connection.readyState===1?200:503).json({ok:mongoose.connection.readyState===1,database:mongoose.connection.readyState===1?'connected':'disconnected'}));
app.get('/api/gallery',(_req,res)=>res.json({categories:galleryCategories,images:galleryImages}));
app.get('/api/services',(_req,res)=>res.json(allServices));
app.use('/api/auth',auth);
app.use('/api',(_req,res)=>res.status(404).json({detail:'API endpoint not found.'}));
const dist=fileURLToPath(new URL('../dist/',import.meta.url));
const publicDir=fileURLToPath(new URL('../public/',import.meta.url));
app.use(express.static(publicDir));
if(existsSync(`${dist}index.html`)){
  app.use(express.static(dist));
  app.get('*',(req,res)=>{if(req.path.startsWith('/images/')||req.path.startsWith('/assets/'))return res.sendStatus(404);res.sendFile(`${dist}index.html`);});
}else app.get('/',(_req,res)=>res.send('API running. Start the Vite client with npm run dev:client, or run npm run build.'));
app.use((err,req,res,next)=>{if(res.headersSent)return next(err);const status=err.status|| (err.code===11000?409:500);if(status>=500)console.error(err.message);res.status(status).json({detail:status===500?'Internal server error.':err.code===11000?'Account already exists.':err.message,...(typeof err.code==='string'?{code:err.code}:{})});});
const uri=process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/photofilmo';
if(!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length<32) {console.error('Set AUTH_SECRET to a random string of at least 32 characters in .env.');process.exit(1);}
try { await mongoose.connect(uri,{serverSelectionTimeoutMS:10000});await Promise.all([User.init(),Credential.init()]);const port=Number(process.env.PORT||5000);app.listen(port,()=>console.log(`PhotoFilmo API listening on port ${port}`)); }
catch(err){console.error('Database startup failed:',err.message);process.exit(1);}
