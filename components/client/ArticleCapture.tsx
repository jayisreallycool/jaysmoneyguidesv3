'use client';
import { useId, useState } from 'react';
import { Mail, ArrowRight, CheckCircle2, Shield, Gift } from 'lucide-react';
import Link from 'next/link';
import { subscribeToNewsletter } from '@/lib/newsletter-client';

/**
 * In-article email capture, inserted by lib/article-layout at a section
 * break roughly a third of the way through every guide. It offers the free
 * First Dollar Online guide with a line framed by the article's own
 * category, and subscribes through the exact same path as the hero, footer
 * and /free-resources forms (subscribeToNewsletter with source 'website' —
 * the Firestore write plus the /api/subscribers ping that starts the Resend
 * welcome sequence).
 */
export function ArticleCapture({ category }: { category: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const inputId = `article-capture-email-${uid}`;
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setSubmitting(true);
    const r = await subscribeToNewsletter(email, 'website');
    setSubmitting(false);
    if (r.ok) { setMsg(r.message); setEmail(''); } else setError(r.message);
  };

  return (
    <section
      aria-label="Get the free First Dollar Online guide"
      className="section-band section-band--alt my-10 rounded-2xl border border-slate-800 px-5 py-6 sm:px-7"
    >
      <div className="mb-3 flex items-center gap-1.5">
        <Gift className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
          Free guide
        </span>
      </div>
      <p className="text-lg font-extrabold leading-snug text-white">
        Reading about {category}? Start with the free guide.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        <span className="font-semibold text-slate-100">First Dollar Online</span> — five
        realistic paths to your first $100 online, a quick self-assessment, and a 30-day
        starter plan. Join the list and it lands in your inbox.
      </p>

      <div className="mt-4 max-w-xl">
        {msg ? (
          <div role="status" className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            {msg}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row" noValidate>
            <label htmlFor={inputId} className="sr-only">Email address</label>
            <div className="relative flex-1">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <input
                id={inputId}
                type="email"
                required
                autoComplete="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 py-3 pl-10 pr-3 text-sm text-white placeholder-slate-500 transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 touch-manipulation"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-500 px-5 py-3 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 active:scale-95 disabled:opacity-50 cursor-pointer touch-manipulation sm:min-h-0"
            >
              {submitting ? 'Joining...' : 'Send me the free guide'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}
        {error && <p role="alert" className="mt-2 text-xs font-medium text-rose-400">{error}</p>}
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-400">
          <Shield className="h-3 w-3 shrink-0 text-emerald-500/60" aria-hidden="true" />
          <span>No spam. <Link href="/unsubscribe" className="underline underline-offset-2 hover:text-slate-300">Unsubscribe</Link> anytime.</span>
        </p>
      </div>
    </section>
  );
}
