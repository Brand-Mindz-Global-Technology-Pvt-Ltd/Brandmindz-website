import { createCaseStudyClient, type Transport } from './case-studies-isolated';
import { caseStudyAdminEnabled, isLoopbackApi, isConfiguredCaseStudyApi } from './case-study-feature';
type Fetcher = typeof fetch;
type PendingLogout = { get: () => boolean; set: (pending: boolean) => void };
export function createCaseStudySessionClient({ baseUrl, fetcher, pending }: {
  baseUrl: string; fetcher: Fetcher; pending?: PendingLogout;
}) {
  if (!isLoopbackApi(baseUrl) && !(caseStudyAdminEnabled() && isConfiguredCaseStudyApi(baseUrl) && baseUrl === process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL)) throw new Error('Only the explicitly configured Case Study API is authorized');
  const base = baseUrl.replace(/\/$/, '');
  let csrf: string | undefined;
  async function request(path: string, init: RequestInit = {}) {
    // Fixed internal paths only; never forward cookie-bearing requests to arbitrary URLs.
    if (!/^\/(case-studies(?:[/?]|$)|user\/(case-study-session|logout)$)/.test(path)) throw new Error('Invalid Case Study API path');
    const response = await fetcher(base + path, { ...init, credentials: 'include', cache: 'no-store', redirect: 'error', signal: init.signal ?? AbortSignal.timeout(1500) });
    const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
    return { status: response.status, data };
  }
  async function session() {
    const result = await request('/user/case-study-session');
    if (result.status !== 200 || !/^[a-f0-9]{64}$/.test(result.data?.data?.csrfToken || '')) throw new Error('Case Study permission is unavailable. Use the existing admin login to establish a session.');
    csrf = result.data.data.csrfToken as string;
    return result.data.data as { userId: string; csrfToken: string; expiresAt: number };
  }
  async function logout() {
    pending?.set(true);
    try {
      if (!csrf) await session();
      const result = await request('/user/logout', { method: 'POST', headers: { 'X-CSRF-Token': csrf! }, keepalive: true });
      if (result.status !== 204) throw new Error('Session revocation pending');
      pending?.set(false);
    } finally { csrf = undefined; }
  }
  const transport: Transport = async (path, init = {}) => {
    if (pending?.get()) await logout();
    const method = init.method || 'GET';
    const headers: Record<string, string> = {};
    if (!['GET', 'HEAD'].includes(method)) { if (!csrf) await session(); headers['X-CSRF-Token'] = csrf!; }
    const body = init.body instanceof FormData ? init.body : init.body === undefined ? undefined : JSON.stringify(init.body);
    if (body !== undefined && !(body instanceof FormData)) headers['Content-Type'] = 'application/json';
    const result = await request(path, { method, headers, body });
    if ([401, 403].includes(result.status)) csrf = undefined;
    return result;
  };
  return { api: createCaseStudyClient(transport), session, logout,
    loggedIn() { csrf = undefined; pending?.set(false); } };
}
let browserClient: ReturnType<typeof createCaseStudySessionClient> | undefined;
export function caseStudyBrowserClient() {
  if (!caseStudyAdminEnabled()) throw new Error('Case Study integration is disabled');
  if (!browserClient) browserClient = createCaseStudySessionClient({
    baseUrl: process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL!, fetcher: (...args) => fetch(...args),
    pending: { get: () => sessionStorage.getItem('caseStudyLogoutPending') === 'true',
      set: value => { if (value) sessionStorage.setItem('caseStudyLogoutPending', 'true'); else sessionStorage.removeItem('caseStudyLogoutPending'); } }
  });
  return browserClient;
}
export function revokeCaseStudySession() {
  if (!caseStudyAdminEnabled()) return;
  // Preserve immediate visible logout; retry pending revocation before further Case Study access.
  try { void caseStudyBrowserClient().logout().catch(() => { /* No tokens/errors logged. */ }); }
  catch { /* Optional feature initialization cannot prevent visible legacy logout. */ }
}
