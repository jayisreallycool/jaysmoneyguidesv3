'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Mail, X, CheckCircle2, ShieldCheck, Gift, ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { subscribeToNewsletter } from '@/lib/newsletter-client';
import { getConsent, CONSENT_CHANGE_EVENT } from '@/lib/consent';

interface NewsletterModalProps {
  onSubscribeSuccess: (email: string) => void;
}

const SUBSCRIBED_KEY = 'jmg_newsletter_subscribed';
const SHOWN_KEY = 'jmg_popup_last_shown_at';
// The pre-2026-12-07 popup stamped dismissals under this key; honouring it
// means a visitor who closed the old popup keeps their 7 quiet days.
const LEGACY_DISMISSED_KEY = 'jmg_newsletter_dismissed_at';
const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;
// Exit intent can never fire in the first seconds of a visit, and the
// mobile deep-scroll trigger also requires real time on the page.
const MIN_DWELL_MS = 10_000;
const MOBILE_MIN_DWELL_MS = 45_000;
const MOBILE_SCROLL_DEPTH = 0.75;

function lastStamp(): number {
  try {
    const a = parseInt(localStorage.getItem(SHOWN_KEY) || '0', 10) || 0;
    const b = parseInt(localStorage.getItem(LEGACY_DISMISSED_KEY) || '0', 10) || 0;
    return Math.max(a, b);
  } catch {
    return 0;
  }
}

function stampNow() {
  try {
    localStorage.setItem(SHOWN_KEY, Date.now().toString());
  } catch {
    /* storage blocked — the in-page once-per-visit guard still applies */
  }
}

/**
 * Newsletter popup — restored 2026-12-08 at Jay's request (it was removed
 * in the 2026-12-07 redesign without his agreement).
 *
 * Honest-copy rules (the reason the original was flagged on 2026-12-04):
 * no subscriber counts, no invented statistics, no fake urgency or
 * countdowns, no income promises. The offer is real: the welcome email
 * includes the free First Dollar Online field guide, delivered by the
 * same subscribe path every other form on the site uses
 * (lib/newsletter-client → Firestore + /api/subscribers → Resend).
 *
 * Polite-behaviour rules:
 * - At most once per visitor per 7 days — stamped in localStorage when
 *   the popup is SHOWN (not only when dismissed), and never again for
 *   known subscribers.
 * - Desktop: exit intent only, and never in the first 10 seconds.
 *   Mobile/touch: 75% scroll depth plus at least 45 seconds on the page.
 * - Never stacks on the cookie-consent banner: triggers arm only after
 *   the visitor has made a consent choice (or immediately, if they
 *   already had one stored).
 * - Easy to close: X button, backdrop click, Escape key, "No thanks".
 */
export const NewsletterModal: React.FC<NewsletterModalProps> = ({ onSubscribeSuccess }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [triggerSource, setTriggerSource] = useState<'scroll' | 'exit'>('exit');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    let isSubscribed = false;
    try {
      isSubscribed = localStorage.getItem(SUBSCRIBED_KEY) === 'true';
    } catch {
      /* storage blocked */
    }
    if (isSubscribed) return;
    if (Date.now() - lastStamp() < COOLDOWN_MS) return;

    let armed = false;
    let dwellTimer: ReturnType<typeof setTimeout> | undefined;
    let mobileTimer: ReturnType<typeof setTimeout> | undefined;

    const fire = (source: 'scroll' | 'exit') => {
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;
      stampNow();
      setTriggerSource(source);
      setIsOpen(true);
      disarm();
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) fire('exit');
    };

    const handleScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= MOBILE_SCROLL_DEPTH) fire('scroll');
    };

    function arm() {
      if (armed) return;
      armed = true;
      const finePointer =
        typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;
      if (finePointer) {
        // Desktop: exit intent, but only after a minimum dwell so a
        // visitor who bounces instantly never sees it.
        dwellTimer = setTimeout(() => {
          document.addEventListener('mouseleave', handleMouseLeave);
        }, MIN_DWELL_MS);
      } else {
        // Mobile/touch: deep scroll AND a long dwell, both required.
        mobileTimer = setTimeout(() => {
          window.addEventListener('scroll', handleScroll, { passive: true });
          handleScroll();
        }, MOBILE_MIN_DWELL_MS);
      }
    }

    function disarm() {
      if (dwellTimer) clearTimeout(dwellTimer);
      if (mobileTimer) clearTimeout(mobileTimer);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    }

    // Consent coordination: while the visitor hasn't chosen, the consent
    // banner owns the screen. Arm when they decide (the banner dispatches
    // CONSENT_CHANGE_EVENT), or right away if a choice is already stored.
    const onConsentChange = () => arm();
    if (getConsent().decided) {
      arm();
    } else {
      window.addEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
    }

    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
      disarm();
    };
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    stampNow();
  };

  // Handle ESC key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleDismiss();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMessage(null);
    setIsSubmitting(true);
    // Same subscribe path as the homepage and footer forms: Firestore
    // subscribers write + /api/subscribers kicks off the Resend welcome
    // sequence. Success is shown only when the sign-up actually lands.
    const r = await subscribeToNewsletter(email, 'popup');
    setIsSubmitting(false);
    if (r.ok) {
      setSuccessMessage(r.message);
      setIsSubmitted(true);
      try {
        localStorage.setItem(SUBSCRIBED_KEY, 'true');
      } catch {
        /* storage blocked */
      }
      onSubscribeSuccess(email.trim().toLowerCase());
      // Automatically close modal after 2.5 seconds on success
      setTimeout(() => {
        setIsOpen(false);
      }, 2500);
    } else {
      setErrorMessage(r.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md transition-opacity animate-fadeIn overflow-y-auto">
      {/* Click backdrop to dismiss */}
      <div className="absolute inset-0" onClick={handleDismiss} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Subscribe to the JaysMoneyGuides newsletter"
        className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl shadow-emerald-950/40 p-5 sm:p-8 overflow-y-auto max-h-[90dvh] my-auto z-10 transition-all scale-100 animate-slideUp"
      >
        {/* Glow ambient background element */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 rounded-full transition-colors border border-slate-700/50 z-20"
          aria-label="Close popup"
        >
          <X className="w-4 h-4" />
        </button>

        {!isSubmitted ? (
          <div className="space-y-6">
            {/* Header / Badge & Guide Cover */}
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <div className="w-24 sm:w-28 shrink-0 rounded-xl overflow-hidden border border-emerald-500/30 shadow-xl shadow-emerald-950/40 hidden sm:block">
                <img
                  src="/jay-affiliate-marketing-guides-hero-800.webp"
                  alt="JaysMoneyGuides — guides on affiliate marketing and building an online business"
                  width="112"
                  height="160"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2.5">
                  <Gift className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{triggerSource === 'exit' ? 'Before you go' : 'A free guide for you'}</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                  Get a free guide to your first dollar online
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Join the JaysMoneyGuides newsletter and your welcome email includes{' '}
                  <strong className="text-emerald-400">First Dollar Online</strong>, my free
                  field guide to earning your first dollar online — plus new guides and
                  practical online-business strategies as I publish them.
                </p>
              </div>
            </div>

            {/* Value Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-start gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 text-xs text-slate-300">
                <BookOpen className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>First Dollar Online:</strong> free in your welcome email.
                </span>
              </div>
              <div className="flex items-start gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 text-xs text-slate-300">
                <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Also free:</strong> Affiliate Marketing for Beginners, on this site.
                </span>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div
                role="alert"
                className="bg-rose-500/20 border border-rose-500/40 p-3 rounded-xl text-xs text-rose-300 flex items-center gap-2"
              >
                <X className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Subscription Form */}
            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              <div className="relative">
                <label htmlFor="newsletter-modal-email" className="sr-only">
                  Email address
                </label>
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="newsletter-modal-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 text-white placeholder-slate-500 text-xs sm:text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none transition-all shadow-inner"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm py-3 px-6 rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Subscribing...</span>
                ) : (
                  <>
                    <span>Send me the free guide</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Footer Trust & Dismiss Link */}
            <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>
                  Free. No spam, ever.{' '}
                  <Link href="/unsubscribe" className="underline underline-offset-2 hover:text-slate-200">
                    Unsubscribe
                  </Link>{' '}
                  anytime. See the{' '}
                  <Link href="/privacy" className="underline underline-offset-2 hover:text-slate-200">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </div>

              <button
                onClick={handleDismiss}
                className="text-slate-400 hover:text-slate-200 underline underline-offset-2 text-left sm:text-right transition-colors"
              >
                No thanks
              </button>
            </div>
          </div>
        ) : (
          /* Success State */
          <div className="text-center py-6 space-y-4 animate-fadeIn">
            <div className="w-16 h-16 bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-white">You&apos;re on the list</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-sm mx-auto leading-relaxed">
                {successMessage} Check your inbox — your welcome email includes the free{' '}
                <strong>First Dollar Online</strong> guide.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setIsOpen(false)}
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl border border-slate-700 transition-colors"
              >
                Back to JaysMoneyGuides
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
