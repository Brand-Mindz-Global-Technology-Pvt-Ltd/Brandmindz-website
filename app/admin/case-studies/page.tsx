import { notFound } from 'next/navigation';
import { caseStudyAdminEnabled } from '@/lib/case-study-feature';
import { CaseStudyWorkspace } from '@/components/casestudies/management/CaseStudyWorkspace';
export default function CaseStudiesPage() {
  if (!caseStudyAdminEnabled()) notFound();
  return <CaseStudyWorkspace mode="list" />;
}
