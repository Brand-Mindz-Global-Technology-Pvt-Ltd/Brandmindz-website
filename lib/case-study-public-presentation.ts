import { type CaseStudy } from './case-studies-isolated';
// Prepared template adapter only. No imports or changes in existing public pages.
export function caseStudyPublicView(records: CaseStudy[], category = 'All', spotlightIndex = 0) {
  const published = [...new Map(records.filter(r => r.status === 'published').map(r => [r.slug, r])).values()]
    .sort((a, b) => a.displayOrder - b.displayOrder || a.id - b.id);
  const filtered = category === 'All' ? published : published.filter(r => r.category.toLowerCase().includes(category.toLowerCase().split(' ')[0]));
  return { records: filtered, spotlight: filtered[spotlightIndex] ?? filtered[0] ?? null };
}
export function caseStudyPresentation<Image, Icon>(record: CaseStudy, resolveImage: (reference: string) => Image | undefined, resolveIcon: (category: string) => Icon) {
  if (record.status !== 'published') throw new Error('Only published studies have public presentations');
  const legacy = record.legacy;
  const listingImage = record.coverImage || legacy?.listing.image?.legacyAsset;
  const detailImage = record.coverImage || legacy?.detail.image?.legacyAsset;
  return {
    listing: { id: record.slug, contentUrl: `/case-studies/${record.slug}`, client: record.clientName,
      category: record.category, title: record.listingTitle, description: record.listingDescription,
      logoText: legacy?.listing.logoText || record.clientName, icon: resolveIcon(record.category),
      image: listingImage ? resolveImage(listingImage) : undefined, metrics: record.metrics, spotlight: record.spotlight },
    detail: { category: record.category, title: record.detailTitle, summary: record.detailSummary,
      image: detailImage ? resolveImage(detailImage) : undefined, highlights: record.highlights },
    content: record.content, contentFormat: record.contentFormat,
    seo: { title: record.seoTitle || record.detailTitle, description: record.seoDescription || record.detailSummary }
  };
}
