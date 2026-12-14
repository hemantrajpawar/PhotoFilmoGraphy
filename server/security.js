import { randomBytes, randomInt, createHash, createHmac, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
const derive = promisify(scrypt);
export const randomToken = () => randomBytes(32).toString('base64url');
export const hash = value => createHash('sha256').update(value).digest('hex');
export const otp = () => String(randomInt(0, 1000000)).padStart(6, '0');
export const hashOtp = (email, code, key) => createHmac('sha256', key).update(`${email}:${code}`).digest('hex');
export const validEmail = email => typeof email === 'string' && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const passwordPolicy = { min_length: 8, max_length: 128, require_uppercase: false, require_lowercase: false, require_digit: false, require_symbol: false };
export const validPassword = password => typeof password === 'string' && [...password].length >= 8 && [...password].length <= 128;
export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${(await derive(password, salt, 64)).toString('hex')}`;
}
export async function verifyPassword(password, stored) {
  if (typeof password !== 'string' || password.length > 512 || !stored) return false;
  const [salt, expected] = stored.split(':');
  if (!salt || !/^[a-f0-9]{128}$/.test(expected || '')) return false;
  return timingSafeEqual(await derive(password, salt, 64), Buffer.from(expected, 'hex'));
}
export function safePath(raw) {
  if (typeof raw !== 'string' || !raw.startsWith('/') || raw.startsWith('//') || raw.includes('\\')) return '/';
  try { const url = new URL(raw, 'https://local.invalid'); return url.origin === 'https://local.invalid' && !url.pathname.startsWith('//') ? url.pathname + url.search : '/'; } catch { return '/'; }
}
