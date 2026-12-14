import { request, api } from '@/api/client';
export const loginWithMfa = (email, password) => request('auth/login', { method: 'POST', body: { email, password } });
export const loginWithSocial = (provider, returnTo) => api.auth.loginWithProvider(provider, returnTo);
export const loginWithGoogle = returnTo => loginWithSocial('google', returnTo);
export async function continueMfa() { throw new Error('Continue sign-in in the current window.'); }
