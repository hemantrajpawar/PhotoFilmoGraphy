import { sanitizeReturnTo } from '@/lib/authReturnTo';
export async function request(path, { method = 'GET', body, token, headers } = {}) {
  const res = await fetch(`/api/${path}`, { method, credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers },
    body: body === undefined ? undefined : JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.detail || data.error?.message || 'Request failed'), { status: res.status, data, code: data.code, retryAfter: Number(res.headers.get('Retry-After')) || null });
  return data;
}
const post = (path, body) => request(`auth/${path}`, { method: 'POST', body });
export const api = {
  auth: {
    me: () => request('auth/me'), logout: () => post('logout', {}),
    register: body => post('register', body), verifyOtp: body => post('verify-otp', body), resendOtp: email => post('resend-otp', { email }),
    resetPasswordRequest: email => post('forgot-password', { email }), resetPassword: body => post('reset-password', body),
    redirectToLogin: returnTo => window.location.assign(`/login?returnTo=${encodeURIComponent(sanitizeReturnTo(returnTo))}`),
    loginWithProvider: async (provider, returnTo) => {
      const result = await post('provider/start', { provider, returnTo: sanitizeReturnTo(returnTo) });
      window.location.assign(result.url);
    },
  },
  mcp: {
    getConsentInfo: ctx => request('auth/consent', { method: 'POST', body: { ctx } }),
    respondToConsent: (ctx, action) => request('auth/consent', { method: 'POST', body: { ctx, action } }),
  },
};
