import 'server-only';
import { type CaseStudy } from './case-studies-isolated';
import { isConfiguredCaseStudyApi } from './case-study-feature';

export const publicCaseStudiesEnabled = () => process.env.CASE_STUDIES_PUBLIC_ENABLED === 'true';
export function publicCaseStudyImage(reference: string): string | undefined {
  if (!/^\/storage\/uploads\/case-studies\/case_[a-f0-9-]+\.(png|jpg|gif|webp|avif)$/.test(reference)) return undefined;
  return publicCaseStudyImageBase() + reference;
}
// Browser markup must never use the private server-to-server API address.
// Reuse the explicitly configured HTTPS browser API, including its proxy prefix.
export function publicCaseStudyImageBase(): string {
  const base=process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL;
  if(!base || !isConfiguredCaseStudyApi(base) || new URL(base).protocol!=='https:') throw new Error('An explicit HTTPS browser Case Study API is required for image delivery');
  return base.replace(/\/$/,'');
}
function apiBase() {
  const base=process.env.CASE_STUDIES_API_BASE_URL || process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL;
  if(!isConfiguredCaseStudyApi(base)) throw new Error('Explicit Case Study API configuration required');
  return base!.replace(/\/$/,'');
}
async function request(path: string): Promise<CaseStudy[] | CaseStudy | null> {
  const response=await fetch(apiBase()+path,{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(5000)});
  if(response.status===404 && !path.includes('?')) return null;
  if(!response.ok) throw new Error('Published Case Studies are temporarily unavailable');
  const result=await response.json();
  if(!result || !Object.hasOwn(result,'data')) throw new Error('Invalid Case Study response');
  return result.data;
}
export async function publishedCaseStudies(): Promise<CaseStudy[]> {
  const records: CaseStudy[]=[];
  for(let offset=0;offset<=1000000;offset+=100) {
    const page=await request(`/case-studies?limit=100&offset=${offset}`);
    if(!Array.isArray(page) || page.length>100 || page.some(row=>row.status!=='published'))throw new Error('Invalid published Case Study listing');
    records.push(...page);
    if(page.length<100)return records;
  }
  throw new Error('Case Study listing exceeded pagination limit');
}
export async function publishedCaseStudy(slug: string): Promise<CaseStudy | null> {
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length>180)return null;
  const row=await request('/case-studies/'+slug);
  if(row===null)return null;
  if(Array.isArray(row) || row.status!=='published' || row.slug!==slug)throw new Error('Invalid published Case Study');
  return row;
}
