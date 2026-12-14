import { api, request } from '@/api/client';
export class MfaError extends Error {
  constructor(message, status, retryAfter) { super(message); this.status = status; this.retryAfter = retryAfter; }
  get mustSignInAgain() { return this.status === 401; }
}
const call = async (path, options) => {
  try { return await request(`auth/${path}`, options); }
  catch (err) { throw new MfaError(err.message, err.status, err.retryAfter); }
};
export function mfaSession(challenge) {
  let token = challenge.mfa_session_token || challenge.mfa_management_token;
  const run = async (path, body, method = 'POST') => {
    const data = await call(`mfa/${path}`, { method, body, token });
    if (data.mfa_management_token) token = data.mfa_management_token;
    return data;
  };
  return {
    verify: (code, method, rememberDevice) => run('verify', { code, method, remember_device: rememberDevice }),
    sendSignInCode: () => run('resend', {}), setupAuthenticator: () => run('totp/setup', {}),
    confirmAuthenticator: code => run('totp/verify', { code }), sendPhoneCode: phone_number => run('sms/send-code', { phone_number }),
    confirmPhone: code => run('sms/verify', { code }), status: () => run('status', undefined, 'GET'),
    sendProofCode: () => run('sms/send-code', {}), removeMethod: (method, code, verification_method) => run('disable', { method, code, verification_method }),
    forgetDevices: (code, method) => run('trusted-devices/clear', { code, method }),
  };
}
export const signInToManageMfa = (email, password) => call('login', { method: 'POST', body: { email, password }, headers: { 'X-App-Mfa-Action': 'manage' } });
export const resumeMfa = async () => null;
export const loadSignInOptions = () => call('info');
export async function signInWithProvider(provider, returnTo, { manage = false } = {}) {
  if (manage) throw new Error('Use your password to manage two-factor authentication.');
  return api.auth.loginWithProvider(provider, returnTo);
}
export function finishSignIn(_token, returnTo) { window.location.assign(returnTo); }
