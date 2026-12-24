import { NextResponse, type NextRequest } from 'next/server';
import { isConfiguredCaseStudyApi } from './lib/case-study-feature';

// Only the dynamic public detail route needs a status decision before app/loading
// can flush its streamed HTTP 200 shell. Keep the original page/layout renderer.
export async function proxy(request: NextRequest) {
  if (process.env.CASE_STUDIES_PUBLIC_ENABLED !== 'true') return NextResponse.next();
  const slug = request.nextUrl.pathname.split('/')[2];
  // Respond before React streaming; an internal rewrite depends on the forwarded
  // scheme and can accidentally send HTTPS to an HTTP-only upstream listener.
  const missing = () => new NextResponse('Case Study not found.', {
    status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' },
  });
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 180) return missing();
  try {
    const base = process.env.CASE_STUDIES_API_BASE_URL || process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL;
    if (!isConfiguredCaseStudyApi(base)) throw new Error('Case Study API is not configured');
    const result = await fetch(base!.replace(/\/$/, '') + '/case-studies/' + encodeURIComponent(slug), {
      cache: 'no-store', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(5000),
    });
    if (result.status === 404) {
      return missing();
    }
    if (!result.ok) throw new Error('Case Study API unavailable');
    const { data } = await result.json();
    if (!data || data.status !== 'published' || data.slug !== slug) throw new Error('Invalid published Case Study');
    return NextResponse.next();
  } catch {
    // A service failure is never evidence that an article was removed.
    return new NextResponse('Case Studies are temporarily unavailable. Please retry.', {
      status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'private, no-store', 'Retry-After': '30' },
    });
  }
}

export const config = { matcher: '/case-studies/:slug' };
