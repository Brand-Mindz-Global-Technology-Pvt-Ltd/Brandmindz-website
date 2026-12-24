import { notFound } from 'next/navigation';
import { caseStudyAdminEnabled } from '@/lib/case-study-feature';
import { CaseStudyWorkspace } from '@/components/casestudies/management/CaseStudyWorkspace';
export default async function EditCaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  if (!caseStudyAdminEnabled()) notFound();
  const { id } = await params;
  if (!/^[1-9]\d{0,14}$/.test(id)) notFound();
  return <CaseStudyWorkspace mode="edit" id={Number(id)} />;
}
