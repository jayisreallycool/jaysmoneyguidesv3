'use client';

import { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import Link from 'next/link';
import { subscribeToNewsletter } from '@/lib/newsletter-client';

/**
 * Homepage newsletter form — the same subscribe path as every other form
 * on the site (Firestore subscribers + the Resend welcome sequence),
 * restyled for the navy newsletter panel. The welcome email delivers the
 * free First Dollar Online field guide.
 */
export function HomeNewsletterForm() {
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
    if (r.ok) {
      setMsg(r.message);
      setEmail('');
    } else {
      setError(r.message);
    }
  };

  if (msg) {
    return (
      <div
        role="status"
        className="flex items-center gap-2.5 rounded-xl bg-white/10 border border-white/20 text-white px-4 py-3.5 text-[15px] font-semibold"
      >
        <CheckCircle2 className="w-5 h-5 shrink-0 text-[#2BD9C7]" aria-hidden="true" />
        {msg} Check your inbox — your free First Dollar Online guide is on its way.
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3" noValidate>
        <div className="relative flex-1">
          <label htmlFor="home-newsletter-email" className="sr-only">
            Email address
          </label>
          <Mail
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="home-newsletter-email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email address…"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-white border border-white/20 pl-10 pr-3 py-3.5 text-[15px] text-[#101827] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3478F6] transition-shadow min-h-[52px]"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3478F6] hover:bg-[#2b66d6] text-white font-bold px-6 py-3.5 text-[15px] transition-colors disabled:opacity-60 min-h-[52px] whitespace-nowrap cursor-pointer"
        >
          {submitting ? 'Subscribing…' : 'Subscribe'}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-2.5 text-sm font-medium text-rose-300">
          {error}
        </p>
      )}
      <p className="mt-3.5 flex items-center gap-1.5 text-[13px] text-slate-300">
        <Shield className="w-3.5 h-3.5 text-[#2BD9C7] shrink-0" aria-hidden="true" />
        <span>
          No spam, ever.{' '}
          <Link href="/unsubscribe" className="underline underline-offset-2 hover:text-white">
            Unsubscribe
          </Link>{' '}
          anytime. See the{' '}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
            Privacy Policy
          </Link>
          .
        </span>
      </p>
    </div>
  );
}
