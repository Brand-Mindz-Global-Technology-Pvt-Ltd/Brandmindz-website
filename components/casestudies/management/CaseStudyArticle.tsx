import { type ContentBlock } from '@/lib/case-studies-isolated';
// New structured content renders as React text nodes; never accepts arbitrary HTML.
// Legacy articles continue to use the original detail-page formatter when integration is approved.
export function CaseStudyArticle({ content }: { content: string }) {
  let blocks: ContentBlock[];
  try { blocks = JSON.parse(content); } catch { return <p>Article temporarily unavailable.</p>; }
  if (!Array.isArray(blocks) || blocks.some(block => !block || typeof block.text !== 'string' || !['paragraph', 'heading', 'subheading', 'quote', 'list-item'].includes(block.type))) return <p>Article temporarily unavailable.</p>;
  return <>{blocks.map((block, index) => {
    if (block.type === 'heading') return <h2 key={index}>{block.text}</h2>;
    if (block.type === 'subheading') return <h3 key={index}>{block.text}</h3>;
    if (block.type === 'quote') return <blockquote key={index}>{block.text}</blockquote>;
    if (block.type === 'list-item') return <ul key={index}><li>{block.text}</li></ul>;
    return <p key={index}>{block.text}</p>;
  })}</>;
}
