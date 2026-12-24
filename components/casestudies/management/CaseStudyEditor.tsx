"use client";
// Unmounted component: integration requires separately approved server authorization.
import { useEffect, useState } from 'react';
import { blankCaseStudy, editable, type CaseStudy, type CaseStudyClient, type CaseStudyInput, type ContentBlock, type Pair } from '@/lib/case-studies-isolated';

function PairFields({ label, value, onChange }: { label: string; value: Pair[]; onChange: (pairs: Pair[]) => void }) {
  return <fieldset><legend>{label}</legend>{value.map((pair, index) => <div key={index} className="admin-form-grid">
    <label>Value<input className="admin-input" value={pair.value} maxLength={200} required onChange={e => onChange(value.map((p, i) => i === index ? { ...p, value: e.target.value } : p))} /></label>
    <label>Label<input className="admin-input" value={pair.label} maxLength={200} required onChange={e => onChange(value.map((p, i) => i === index ? { ...p, label: e.target.value } : p))} /></label>
    <button type="button" className="admin-btn" onClick={() => onChange(value.filter((_, i) => i !== index))}>Remove {label.toLowerCase()} {index + 1}</button>
  </div>)}<button type="button" className="admin-btn" disabled={value.length >= 20} onClick={() => onChange([...value, { value: '', label: '' }])}>Add {label.toLowerCase()}</button></fieldset>;
}
function Blocks({ content, onChange }: { content: string; onChange: (value: string) => void }) {
  let blocks: ContentBlock[];
  try { blocks = JSON.parse(content); } catch { return <p role="alert">Content blocks could not be loaded.</p>; }
  const set = (next: ContentBlock[]) => onChange(JSON.stringify(next));
  return <fieldset><legend>Article editor</legend>{blocks.map((block, index) => <div key={index}>
    <label>Block style<select className="admin-select" value={block.type} onChange={e => set(blocks.map((b, i) => i === index ? { ...b, type: e.target.value as ContentBlock['type'] } : b))}>
      {['paragraph', 'heading', 'subheading', 'quote', 'list-item'].map(type => <option key={type}>{type}</option>)}
    </select></label><label>Text<textarea className="admin-textarea" required value={block.text} onChange={e => set(blocks.map((b, i) => i === index ? { ...b, text: e.target.value } : b))} /></label>
    <button type="button" className="admin-btn" disabled={index === 0} onClick={() => { const next = [...blocks]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; set(next); }}>Move up</button>
    <button type="button" className="admin-btn" disabled={blocks.length === 1} onClick={() => set(blocks.filter((_, i) => i !== index))}>Remove block</button>
  </div>)}<button type="button" className="admin-btn" onClick={() => set([...blocks, { type: 'paragraph', text: '' }])}>Add block</button></fieldset>;
}
export function CaseStudyEditor({ initial, api, onSaved, onCancel, resolveImage }: {
  initial?: CaseStudy; api: CaseStudyClient; onSaved: (study: CaseStudy) => void; onCancel: () => void;
  resolveImage: (reference: string) => string;
}) {
  const [form, setForm] = useState<CaseStudyInput>(() => initial ? structuredClone(editable(initial)) : blankCaseStudy());
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!file) { setPreview(''); return; }
    const url = URL.createObjectURL(file); setPreview(url); return () => URL.revokeObjectURL(url);
  }, [file]);
  function field<K extends keyof CaseStudyInput>(key: K, value: CaseStudyInput[K]) { setForm(previous => ({ ...previous, [key]: value })); }
  const textFields: { key: 'listingTitle' | 'detailTitle' | 'clientName' | 'category' | 'listingDescription' | 'detailSummary' | 'seoTitle' | 'seoDescription'; label: string; max: number; long?: boolean }[] = [
    { key: 'clientName', label: 'Client name', max: 255 }, { key: 'category', label: 'Category', max: 100 },
    { key: 'listingTitle', label: 'Listing title', max: 500 }, { key: 'listingDescription', label: 'Listing description', max: 10000, long: true },
    { key: 'detailTitle', label: 'Detail title', max: 500 }, { key: 'detailSummary', label: 'Detail summary', max: 10000, long: true },
    { key: 'seoTitle', label: 'SEO title', max: 255 }, { key: 'seoDescription', label: 'SEO description', max: 500, long: true }
  ];
  const legacyImage = initial?.legacy?.listing.image?.legacyAsset;
  return <form className="admin-card admin-form case-study-editor" onSubmit={async event => {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      const data = { ...form };
      if (file) data.coverImage = (await api.upload(file)).url;
      onSaved(initial ? await api.update({ ...initial, ...data }) : await api.create(data));
    } catch (e) { setError(e instanceof Error ? e.message : 'Save failed'); } finally { setBusy(false); }
  }}>
    <h2>{initial ? 'Edit Case Study' : 'Add Case Study'}</h2>
    {error && <p role="alert">{error}</p>}
    <fieldset disabled={busy || form.status === 'archived'}><legend>Case Study details</legend>
      {textFields.map(({ key, label, max, long }) => <label key={key}>{label}{long ? <textarea className="admin-textarea" maxLength={max} required={!key.startsWith('seo')} value={form[key]} onChange={e => field(key, e.target.value)} /> : <input className="admin-input" maxLength={max} required={!key.startsWith('seo')} value={form[key]} onChange={e => field(key, e.target.value)} />}</label>)}
      <label>Slug<input className="admin-input" required maxLength={180} pattern="[a-z0-9]+(-[a-z0-9]+)*" readOnly={!!initial?.legacy} value={form.slug} onChange={e => field('slug', e.target.value)} /></label>
      <label>Display order<input className="admin-input" type="number" step="1" min={-2147483647} max={2147483647} value={form.displayOrder} onChange={e => field('displayOrder', Number(e.target.value))} /></label>
      <label>Cover image<input type="file" accept="image/png,image/jpeg,image/gif,image/webp,image/avif" onChange={e => { const next = e.target.files?.[0]; if (next && next.size > 5 * 1024 * 1024) { setError('Image must be 5 MiB or smaller.'); e.target.value = ''; return; } setFile(next); }} /></label>
      {(preview || form.coverImage || legacyImage) && <img src={preview || resolveImage(form.coverImage || legacyImage!)} alt="Case Study cover preview" style={{ maxWidth: '100%', maxHeight: 240, objectFit: 'contain' }} />}
      {!preview && !form.coverImage && !legacyImage && <p>The existing logo and category fallback will be retained.</p>}
      {form.contentFormat === 'legacy-text' ? <label>Complete legacy article<textarea className="admin-textarea" rows={24} required value={form.content} onChange={e => field('content', e.target.value)} /></label> : <Blocks content={form.content} onChange={value => field('content', value)} />}
      <PairFields label="Metrics" value={form.metrics} onChange={value => field('metrics', value)} />
      <PairFields label="Highlights" value={form.highlights} onChange={value => field('highlights', value)} />
      <fieldset><legend>Spotlight</legend>{(['titleLead', 'titleHighlight', 'summary', 'challenge', 'solution', 'statLabel', 'statValue', 'chartTitle'] as const).map(key => <label key={key}>{key}<textarea className="admin-textarea" maxLength={10000} value={form.spotlight[key]} onChange={e => field('spotlight', { ...form.spotlight, [key]: e.target.value })} /></label>)}
        {form.spotlight.timeline.map((value, index) => <label key={index}>Timeline {index + 1}<input className="admin-input" maxLength={100} value={value} onChange={e => { const timeline = [...form.spotlight.timeline] as [string, string, string]; timeline[index] = e.target.value; field('spotlight', { ...form.spotlight, timeline }); }} /></label>)}
        <PairFields label="Spotlight facts" value={form.spotlight.meta} onChange={meta => field('spotlight', { ...form.spotlight, meta })} />
      </fieldset>
      <button type="submit" className="admin-btn admin-btn-primary">{busy ? 'Saving…' : initial?.status === 'published' ? 'Save published changes' : 'Save draft'}</button>
    </fieldset>
    <button type="button" className="admin-btn" disabled={busy} onClick={onCancel}>Cancel</button>
  </form>;
}
