// Explicit build-time admin activation. Existing environment files remain untouched.
export function isLoopbackApi(value: string | undefined): boolean {
  try {
    const url = new URL(value || '');
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password &&
      ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) && !url.search && !url.hash &&
      ['', '/', '/admin-api', '/admin-api/'].includes(url.pathname);
  } catch { return false; }
}
export function caseStudyMockEnabled(): boolean {
  return caseStudyAdminEnabled();
}
export function caseStudyAdminEnabled(): boolean {
  return (process.env.NEXT_PUBLIC_CASE_STUDIES_ADMIN_ENABLED === 'true' && isConfiguredCaseStudyApi(process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL)) ||
    (process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_CASE_STUDY_MODE === 'mock' && isLoopbackApi(process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL));
}
export function isConfiguredCaseStudyApi(value: string | undefined): boolean {
  try {
    const url = new URL(value || '');
    return !url.username && !url.password && !url.search && !url.hash &&
      ['', '/', '/admin-api', '/admin-api/'].includes(url.pathname) &&
      (url.protocol === 'https:' || isLoopbackApi(value));
  } catch { return false; }
}
