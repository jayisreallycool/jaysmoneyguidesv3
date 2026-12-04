'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw, Copy, ExternalLink, Check, Search, Save } from 'lucide-react';
import { Badge, Card, Toast, formatDate } from './ui';

export interface WebDevLead {
  id: string;
  name: string;
  ask: string;
  group: string;
  threadUrl: string;
  reply: string;
  postedAt: string;
  foundAt: string;
  fresh: boolean;
  sent: boolean;
  sentAt: string;
  replyNote: string;
  replyNoteUpdatedAt: string;
}

/** "2h ago" / "3d ago" style label, falling back to a plain date. */
function ago(iso: string) {
  if (!iso) return '—';
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return iso;
  const mins = Math.floor((Date.now() - t) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(iso);
}

export function LeadsTab({ getToken, onUnsent }: { getToken: () => Promise<string>; onUnsent: (n: number) => void }) {
  const [leads, setLeads] = useState<WebDevLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [acting, setActing] = useState<string | null>(null);
  const [filter, setFilter] = useState<'unsent' | 'all'>('all');
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [scanRequested, setScanRequested] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Refs keep the loader stable even if the parent re-creates these callbacks.
  const tokenRef = useRef(getToken);
  const unsentRef = useRef(onUnsent);
  useEffect(() => { tokenRef.current = getToken; unsentRef.current = onUnsent; });

  const call = useCallback(async (method: string, body?: unknown) => {
    const res = await fetch('/api/admin/leads', {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await tokenRef.current()}` },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = (await call('GET')) as { leads: WebDevLead[] };
      const list = data.leads || [];
      setLeads(list);
      // Seed note drafts without clobbering anything already being typed.
      setNotes((prev) => {
        const next = { ...prev };
        for (const l of list) if (!(l.id in next)) next[l.id] = l.replyNote || '';
        return next;
      });
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, [call]);

  useEffect(() => { load(); }, [load]);

  const unsent = leads.filter((l) => !l.sent).length;
  useEffect(() => { unsentRef.current(unsent); }, [unsent]);

  async function toggleSent(lead: WebDevLead) {
    setActing(lead.id);
    try {
      const r = (await call('PATCH', { id: lead.id, sent: !lead.sent })) as { sent?: boolean; sentAt?: string };
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, sent: r.sent ?? !l.sent, sentAt: r.sentAt ?? l.sentAt } : l)));
      setToast({ message: lead.sent ? 'Marked as not sent' : 'Marked as sent', type: 'success' });
    } catch {
      setToast({ message: 'Could not save that change', type: 'error' });
    } finally {
      setActing(null);
    }
  }

  async function saveNote(lead: WebDevLead) {
    setActing(lead.id);
    try {
      const note = notes[lead.id] ?? '';
      const r = (await call('PATCH', { id: lead.id, replyNote: note })) as { replyNote?: string; replyNoteUpdatedAt?: string };
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, replyNote: r.replyNote ?? note, replyNoteUpdatedAt: r.replyNoteUpdatedAt ?? l.replyNoteUpdatedAt } : l)));
      setToast({ message: 'Note saved', type: 'success' });
    } catch {
      setToast({ message: 'Could not save the note', type: 'error' });
    } finally {
      setActing(null);
    }
  }

  async function copyReply(lead: WebDevLead) {
    try {
      await navigator.clipboard.writeText(lead.reply);
      setToast({ message: 'Reply copied — paste it into the thread', type: 'success' });
    } catch {
      setToast({ message: 'Copy failed — select the reply text manually', type: 'error' });
    }
  }

  async function requestScan() {
    setActing('scan');
    try {
      await call('POST', { action: 'request-scan' });
      setScanRequested(true);
      setToast({ message: 'Scan requested — new leads will appear here after the next scan runs', type: 'success' });
    } catch {
      setToast({ message: 'Could not record the scan request', type: 'error' });
    } finally {
      setActing(null);
    }
  }

  const shown = leads.filter((l) => filter === 'all' || !l.sent);
  const btn = 'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer';

  return (
    <div className="space-y-4">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          {(['unsent', 'all'] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${filter === f ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-400 hover:text-white'}`}>
              {f === 'unsent' ? 'Unsent' : 'All'}
              <span className="ml-1 text-slate-500">({f === 'unsent' ? unsent : leads.length})</span>
            </button>
          ))}
          <span className="text-xs text-slate-500">{unsent} waiting for a reply</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={requestScan} disabled={acting === 'scan' || scanRequested}
            className={`${btn} bg-slate-800 hover:bg-slate-700 text-slate-200`}>
            <Search size={14} aria-hidden="true" />
            {scanRequested ? 'Scan requested' : 'Request a fresh scan'}
          </button>
          <button onClick={load} aria-label="Refresh leads" className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-slate-500 text-sm">Loading…</p>
      ) : failed ? (
        <Card><p className="text-slate-400 text-sm">Leads could not be loaded. Try the refresh button.</p></Card>
      ) : shown.length === 0 ? (
        <Card><p className="text-slate-500 text-sm">{filter === 'unsent' ? 'Nothing waiting — every lead found so far has been sent a reply.' : 'No leads yet. When the scanner finds someone asking for a website, they show up here.'}</p></Card>
      ) : (
        <ul className="space-y-3">
          {shown.map((l) => (
            <li key={l.id}>
              <Card className={l.sent ? 'opacity-60' : l.fresh ? 'border-emerald-500/40!' : ''}>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
                  <span className="text-sm font-semibold text-white">{l.name || 'Unknown poster'}</span>
                  {l.sent ? <Badge color="sky">Sent</Badge> : l.fresh ? <Badge color="emerald">New</Badge> : null}
                  {l.group && <span className="text-[11px] text-slate-500">{l.group}</span>}
                  <span className="ml-auto text-[11px] text-slate-500">Posted {ago(l.postedAt)} · Found {ago(l.foundAt)}</span>
                </div>

                <p className="mt-1.5 text-sm leading-relaxed text-slate-300 whitespace-pre-wrap break-words">{l.ask}</p>
                {l.sentAt && <p className="mt-2 text-[11px] text-slate-500">Reply marked sent {formatDate(l.sentAt)}</p>}

                {l.reply && (
                  <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Your drafted reply</span>
                      <button onClick={() => copyReply(l)} className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-emerald-400 cursor-pointer">
                        <Copy size={11} aria-hidden="true" /> Copy
                      </button>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-200 whitespace-pre-wrap break-words">{l.reply}</p>
                  </div>
                )}

                <div className="mt-3">
                  <label htmlFor={`note-${l.id}`} className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Got a reply?</label>
                  <div className="mt-1 flex gap-2">
                    <input id={`note-${l.id}`} value={notes[l.id] ?? ''} onChange={(e) => setNotes((prev) => ({ ...prev, [l.id]: e.target.value }))}
                      placeholder="e.g. Replied Dec 5 — asked for a quote"
                      className="flex-1 min-w-0 rounded-lg bg-slate-950/60 border border-slate-800 px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50" />
                    <button onClick={() => saveNote(l)} disabled={acting === l.id || (notes[l.id] ?? '') === l.replyNote}
                      className={`${btn} bg-slate-800 hover:bg-slate-700 text-slate-200`}>
                      <Save size={14} aria-hidden="true" /> Save
                    </button>
                  </div>
                  {l.replyNoteUpdatedAt && <p className="mt-1 text-[11px] text-slate-600">Note updated {ago(l.replyNoteUpdatedAt)}</p>}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {l.threadUrl && (
                    <a href={l.threadUrl} target="_blank" rel="noopener noreferrer"
                      className={`${btn} bg-emerald-500 hover:bg-emerald-400 text-slate-950`}>
                      <ExternalLink size={14} aria-hidden="true" /> Open thread
                    </a>
                  )}
                  <button onClick={() => toggleSent(l)} disabled={acting === l.id}
                    className={`${btn} ${l.sent ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-sky-500/15 hover:bg-sky-500/25 text-sky-300'}`}>
                    <Check size={14} aria-hidden="true" /> {l.sent ? 'Mark as not sent' : 'Mark sent'}
                  </button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <p className="text-xs text-slate-600">
        Leads are found by a scan that runs outside this site, under your own Facebook sign-in — “Request a fresh scan” asks it to look again, and anything new appears here after that scan runs.
      </p>
    </div>
  );
}
