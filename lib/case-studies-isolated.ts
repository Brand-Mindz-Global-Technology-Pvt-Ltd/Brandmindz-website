// Isolated contracts. No env reads, global fetch, authentication or application imports.
export type Pair = { value: string; label: string };
export type ContentBlock = { type: 'paragraph' | 'heading' | 'subheading' | 'quote' | 'list-item'; text: string };
export type Spotlight = {
  titleLead: string; titleHighlight: string; summary: string; challenge: string; solution: string;
  statLabel: string; statValue: string; chartTitle: string; timeline: [string, string, string]; meta: Pair[];
};
export type CaseStudyInput = {
  slug: string; clientName: string; category: string; listingTitle: string; listingDescription: string;
  detailTitle: string; detailSummary: string; content: string; contentFormat: 'legacy-text' | 'blocks';
  coverImage: string; metrics: Pair[]; highlights: Pair[]; spotlight: Spotlight; seoTitle: string;
  seoDescription: string; displayOrder: number; status: 'draft' | 'published' | 'archived';
};
export type CaseStudy = CaseStudyInput & {
  id: number; version: number; createdAt?: string; updatedAt?: string;
  legacy?: { listing: { image?: { legacyAsset: string }; logoText: string; icon: { legacyIcon: string } };
    detail: { image?: { legacyAsset: string } } } | null;
};
export type StatusAction = 'publish' | 'unpublish' | 'archive' | 'restore';
export type Transport = (path: string, init?: { method?: string; body?: unknown; cache?: 'no-store' }) => Promise<{ status: number; data: unknown }>;
export function blankCaseStudy(): CaseStudyInput {
  return { slug: '', clientName: '', category: 'Digital Marketing', listingTitle: '', listingDescription: '',
    detailTitle: '', detailSummary: '', content: '[{"type":"paragraph","text":""}]', contentFormat: 'blocks',
    coverImage: '', metrics: [], highlights: [], spotlight: { titleLead: '', titleHighlight: '', summary: '',
      challenge: '', solution: '', statLabel: '', statValue: '', chartTitle: '', timeline: ['', '', ''], meta: [] },
    seoTitle: '', seoDescription: '', displayOrder: 0, status: 'draft' };
}
export function editable(study: CaseStudy | CaseStudyInput): CaseStudyInput {
  return Object.fromEntries(Object.keys(blankCaseStudy()).map(key => [key, study[key as keyof CaseStudyInput]])) as CaseStudyInput;
}
export function createCaseStudyClient(transport: Transport) {
  async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
    const result = await transport(path, { method, body, cache: 'no-store' });
    if (result.status < 200 || result.status >= 300) {
      const error = new Error(result.status === 409 ? 'This record changed or its slug is taken. Reload and try again.' : `Case Study request failed (${result.status})`) as Error & { status: number };
      error.status = result.status; throw error;
    }
    if (!result.data || typeof result.data !== 'object' || !('data' in result.data)) throw new Error('Invalid Case Study response');
    return (result.data as { data: T }).data;
  }
  return {
    async list() {
      const rows: CaseStudy[] = [];
      for (let offset = 0; offset <= 1000000; offset += 100) {
        const page = await request<CaseStudy[]>(`/case-studies/admin?limit=100&offset=${offset}`);
        if (!Array.isArray(page) || page.length > 100) throw new Error('Invalid admin listing');
        rows.push(...page);
        if (page.length < 100) return rows;
      }
      throw new Error('Admin listing exceeded the supported size');
    },
    detail: (id: number) => request<CaseStudy>(`/case-studies/admin/${id}`),
    create: (data: CaseStudyInput) => request<CaseStudy>('/case-studies/admin', 'POST', data),
    update: (data: CaseStudy) => request<CaseStudy>(`/case-studies/admin/${data.id}`, 'PUT', { ...editable(data), version: data.version }),
    action: (data: CaseStudy, action: StatusAction) => request<CaseStudy>(`/case-studies/admin/${data.id}/${action}`, 'POST', { version: data.version }),
    upload: (file: File) => {
      if (file.size > 5 * 1024 * 1024 || !['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/avif'].includes(file.type)) throw new Error('Choose a PNG, JPEG, GIF, WebP or AVIF image up to 5 MiB.');
      const form = new FormData(); form.append('image', file);
      return request<{ url: string }>('/case-studies/admin/images', 'POST', form);
    },
    async published(): Promise<{ state: 'available'; data: CaseStudy[] } | { state: 'unavailable' }> {
      try {
        // Fetch every page before replacing a snapshot. Never merge in static legacy records.
        const records: CaseStudy[] = [];
        for (let offset = 0; offset <= 1000000; offset += 100) {
          const page = await request<CaseStudy[]>(`/case-studies?limit=100&offset=${offset}`);
          if (!Array.isArray(page) || page.length > 100 || page.some(r => r.status !== 'published' || typeof r.slug !== 'string')) throw new Error('Invalid public snapshot');
          records.push(...page);
          if (page.length < 100) return { state: 'available', data: [...new Map(records.map(r => [r.slug, r])).values()] };
        }
        return { state: 'unavailable' };
      } catch { return { state: 'unavailable' }; }
    },
    async publishedDetail(slug: string): Promise<{ state: 'available'; data: CaseStudy } | { state: 'not-found' | 'unavailable' }> {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return { state: 'not-found' };
      try {
        const data = await request<CaseStudy>(`/case-studies/${slug}`);
        if (data.status !== 'published' || data.slug !== slug) return { state: 'unavailable' };
        return { state: 'available', data };
      } catch (error) { return { state: (error as { status?: number }).status === 404 ? 'not-found' : 'unavailable' }; }
    }
  };
}
export type CaseStudyClient = ReturnType<typeof createCaseStudyClient>;
