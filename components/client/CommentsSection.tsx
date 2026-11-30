'use client';

import { useEffect, useState } from 'react';
import { addDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { MessageSquare } from 'lucide-react';
import { getFirebaseDb } from '@/lib/firebase-client';

type ReaderComment = {
  id: string;
  name: string;
  comment: string;
  createdAt: string;
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

/**
 * Reader comments for a guide, stored in the Firestore `comments`
 * collection. The security rules already allow public read + create
 * (Jay moderates from the Firebase console), so this runs entirely on
 * the client SDK — no API route or Admin SDK needed.
 */
export function CommentsSection({ slug }: { slug: string }) {
  const [comments, setComments] = useState<ReaderComment[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [website, setWebsite] = useState(''); // honeypot — real readers never see it
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  useEffect(() => {
    const db = getFirebaseDb();
    if (!db) {
      setLoaded(true);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, 'comments'), where('slug', '==', slug)));
        const rows: ReaderComment[] = [];
        snap.forEach((d) => {
          const v = d.data() as { name?: unknown; comment?: unknown; createdAt?: unknown };
          if (typeof v.comment === 'string' && v.comment.trim()) {
            rows.push({
              id: d.id,
              name: typeof v.name === 'string' && v.name.trim() ? v.name.trim() : 'Anonymous reader',
              comment: v.comment,
              createdAt: typeof v.createdAt === 'string' ? v.createdAt : '',
            });
          }
        });
        rows.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
        if (!cancelled) setComments(rows);
      } catch {
        // Comments are a bonus on top of the guide — fail quietly.
      }
      if (!cancelled) setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (website) {
      setStatus('done');
      return;
    }
    const clean = text.trim();
    if (clean.length < 3 || clean.length > 1000) {
      setStatus('error');
      return;
    }
    const db = getFirebaseDb();
    if (!db) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    const entry = {
      name: name.trim().slice(0, 60) || 'Anonymous reader',
      comment: clean,
      createdAt: new Date().toISOString(),
    };
    try {
      const ref = await addDoc(collection(db, 'comments'), { slug, ...entry });
      setComments((prev) => [...prev, { id: ref.id, ...entry }]);
      setText('');
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section aria-label="Reader comments" className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
      <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
        <MessageSquare className="h-4 w-4 text-emerald-400" aria-hidden="true" />
        Comments{loaded && comments.length > 0 ? ` (${comments.length})` : ''}
      </h2>

      {loaded && comments.length === 0 ? (
        <p className="mt-2 text-sm text-slate-400">No comments yet — be the first to share what worked (or didn't) for you.</p>
      ) : null}

      {comments.length > 0 ? (
        <ul className="mt-4 space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="border-b border-slate-800/70 pb-4 last:border-0 last:pb-0">
              <p className="text-sm">
                <span className="font-bold text-slate-200">{c.name}</span>
                {c.createdAt ? <span className="ml-2 text-xs text-slate-500">{formatDate(c.createdAt)}</span> : null}
              </p>
              <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">{c.comment}</p>
            </li>
          ))}
        </ul>
      ) : null}

      <form onSubmit={submit} className="mt-5 space-y-3">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (optional)"
            maxLength={60}
            className="w-full rounded-xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500/60 focus:outline-none"
            aria-label="Your name (optional)"
          />
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add your take, question, or result…"
          rows={3}
          maxLength={1000}
          required
          className="w-full rounded-xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500/60 focus:outline-none"
          aria-label="Your comment"
        />
        <input
          type="text"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
          >
            {status === 'sending' ? 'Posting…' : 'Post comment'}
          </button>
          {status === 'done' ? <p className="text-sm text-emerald-300">Thanks — your comment is live.</p> : null}
          {status === 'error' ? <p className="text-sm text-red-300">That didn't go through — check the text and try again.</p> : null}
        </div>
        <p className="text-xs text-slate-500">Comments are public. Be kind and skip the spam — Jay reads these.</p>
      </form>
    </section>
  );
}
