"use client";
// Reused by isolated component tests and the explicitly gated admin routes.
import { useCallback, useEffect, useState } from 'react';
import { CaseStudyEditor } from './CaseStudyEditor';
import { type CaseStudy, type CaseStudyClient, type StatusAction } from '@/lib/case-studies-isolated';
import './case-study-management.css';
export function CaseStudyManager({ api, resolveImage, onCreate, onEdit }: { api: CaseStudyClient; resolveImage: (reference: string) => string; onCreate?: () => void; onEdit?: (row: CaseStudy) => void }) {
  const [rows, setRows] = useState<CaseStudy[]>([]);
  const [editing, setEditing] = useState<CaseStudy | 'new' | null>(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(true);
  const load = useCallback(async () => {
    setBusy(true); setError('');
    try { setRows(await api.list()); } catch (e) { setError(e instanceof Error ? e.message : 'Unable to load Case Studies'); } finally { setBusy(false); }
  }, [api]);
  useEffect(() => { void load(); }, [load]);
  async function action(row: CaseStudy, name: StatusAction) {
    if ((name === 'archive' || name === 'restore') && !window.confirm(`${name === 'archive' ? 'Archive this Case Study?' : 'Restore this Case Study as a draft?'}`)) return;
    setBusy(true); setError('');
    try { await api.action(row, name); await load(); } catch (e) { setError(e instanceof Error ? e.message : 'Action failed'); } finally { setBusy(false); }
  }
  if (editing) return <CaseStudyEditor key={editing === 'new' ? 'new' : editing.id} initial={editing === 'new' ? undefined : editing} api={api} resolveImage={resolveImage} onCancel={() => setEditing(null)} onSaved={() => { setEditing(null); void load(); }} />;
  return <section className="case-study-management">
    <div className="admin-header"><h1 className="admin-title">Case Studies</h1><button className="admin-btn admin-btn-primary" disabled={busy} onClick={() => onCreate ? onCreate() : setEditing('new')}>Add Case Study</button></div>
    {error && <p role="alert">{error}</p>}
    <div className="admin-card">
      <div className="case-study-filters"><label>Category<select className="admin-select" value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{[...new Set(rows.map(row => row.category))].map(c => <option key={c}>{c}</option>)}</select></label>
      <label>Status<select className="admin-select" value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{['draft', 'published', 'archived'].map(s => <option key={s}>{s}</option>)}</select></label>
      <button className="admin-btn" disabled={busy} onClick={() => void load()}>Refresh</button></div>
      <table className="admin-table case-study-table" aria-label="Case Studies">
        <colgroup><col className="case-study-column-title" /><col className="case-study-column-client" /><col className="case-study-column-category" /><col className="case-study-column-status" /><col className="case-study-column-order" /><col className="case-study-column-actions" /></colgroup>
        <thead><tr><th scope="col">Listing title</th><th scope="col">Client</th><th scope="col">Category</th><th scope="col">Status</th><th scope="col">Order</th><th scope="col">Actions</th></tr></thead><tbody>
        {busy ? <tr><td colSpan={6}>Loading…</td></tr> : rows.filter(row => (!category || row.category === category) && (!status || row.status === status)).map(row => <tr key={row.id}>
          <td data-label="Listing title">{row.listingTitle}</td><td data-label="Client">{row.clientName}</td><td data-label="Category">{row.category}</td><td data-label="Status">{row.status}</td><td data-label="Order">{row.displayOrder}</td>
          <td data-label="Actions"><div className="case-study-actions">{row.status !== 'archived' && <button className="admin-btn" onClick={async () => { if (onEdit) { onEdit(row); return; } setBusy(true); try { setEditing(await api.detail(row.id)); } catch (e) { setError(e instanceof Error ? e.message : 'Unable to load detail'); } finally { setBusy(false); } }}>Edit</button>}
            {(row.status === 'archived' ? ['restore'] : row.status === 'published' ? ['unpublish', 'archive'] : ['publish', 'archive']).map(name => <button key={name} className="admin-btn" disabled={busy} onClick={() => void action(row, name as StatusAction)}>{name}</button>)}
          </div></td></tr>)}
        {!busy && !rows.some(row => (!category || row.category === category) && (!status || row.status === status)) && <tr><td colSpan={6}>No Case Studies match these filters.</td></tr>}
      </tbody></table>
    </div>
  </section>;
}
