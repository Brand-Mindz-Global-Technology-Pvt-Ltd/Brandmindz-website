"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import truckTaxi from '@/assets/case-studies/trucktaxi.webp';
import arasan from '@/assets/case-studies/arasan.webp';
import spaceman from '@/assets/case-studies/spaceman.webp';
import wolf from '@/assets/case-studies/wolfmagic.webp';
import { AdminPage } from '@/app/admin/AdminClient';
import { caseStudyBrowserClient } from '@/lib/case-study-auth-client';
import { type CaseStudy } from '@/lib/case-studies-isolated';
import { CaseStudyManager } from './CaseStudyManager';
import { CaseStudyEditor } from './CaseStudyEditor';
const images: Record<string, string> = { 'assets/case-studies/trucktaxi.webp': truckTaxi.src, 'assets/case-studies/arasan.webp': arasan.src,
  'assets/case-studies/spaceman.webp': spaceman.src, 'assets/case-studies/wolfmagic.webp': wolf.src };
export function CaseStudyWorkspace({ mode, id }: { mode: 'list' | 'new' | 'edit'; id?: number }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [initial, setInitial] = useState<CaseStudy>();
  const [error, setError] = useState('');
  const client = caseStudyBrowserClient();
  useEffect(() => {
    let active = true;
    setReady(false); setError('');
    void (async () => {
      await client.session();
      const row = mode === 'edit' && id ? await client.api.detail(id) : undefined;
      if (active) { setInitial(row); setReady(true); }
    })().catch(e => { if (active) setError(e instanceof Error ? e.message : 'Case Study access unavailable'); });
    return () => { active = false; };
  }, [client, id, mode]);
  const resolveImage = (reference: string) => {
    if (images[reference]) return images[reference];
    if (!/^\/storage\/uploads\/case-studies\/case_[a-f0-9-]+\.(png|jpg|gif|webp|avif)$/.test(reference)) return '';
    return process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL!.replace(/\/$/, '') + reference;
  };
  return <AdminPage>{error ? <p role="alert">{error}</p> : !ready ? <p>Checking Case Study permission…</p> : mode === 'list' ?
    <CaseStudyManager api={client.api} resolveImage={resolveImage} onCreate={() => router.push('/admin/case-studies/new')} onEdit={row => router.push(`/admin/case-studies/edit/${row.id}`)} /> :
    <CaseStudyEditor key={initial?.id || 'new'} initial={initial} api={client.api} resolveImage={resolveImage} onSaved={() => router.push('/admin/case-studies')} onCancel={() => router.push('/admin/case-studies')} />}</AdminPage>;
}
