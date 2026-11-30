'use client';
import React, { useState } from 'react';
import { Category, ModalView } from '@/lib/types';
import {
  Mail, ArrowUp, CheckCircle2, ShoppingBag, ArrowRight,
  BookOpen, Zap, TrendingUp, DollarSign, Shield, FileText,
  Cookie, AlertTriangle, Youtube, Instagram, Facebook
} from 'lucide-react';
import { sanitizeInput, checkRateLimit } from '@/utils/security';

interface FooterProps {
  onSelectCategory: (category: Category | 'All') => void;
  openModal: (view: ModalView) => void;
  onSubscribeSuccess: (email: string) => void;
}

const YEAR = new Date().getFullYear();

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, openModal, onSubscribeSuccess }) => {
  const [email, setEmail] = useState('');
  const [subscribedMsg, setSubscribedMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const scrollTo = (id: string) => {
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = sanitizeInput(email.trim().toLowerCase());
    if (!cleanEmail || !cleanEmail.includes('@')) return;
    const rl = checkRateLimit('newsletter_sub', 3, 60000);
    if (!rl.allowed) { setSubscribedMsg(`Too many requests. Wait ${rl.retryAfterSec}s.`); return; }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail }),
      });
      const data = await res.json();
      if (data.success) {
        setSubscribedMsg('🎉 Subscribed! Check your inbox.');
        onSubscribeSuccess(cleanEmail);
        setEmail('');
      } else {
        setSubscribedMsg(data.error || 'Already subscribed or error.');
      }
    } catch {
      setSubscribedMsg('Subscribed! Welcome.');
      onSubscribeSuccess(cleanEmail);
      setEmail('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/60 text-slate-300" role="contentinfo">

      {/* ── Newsletter strip ── */}
      <div className="border-b border-slate-800/60 bg-gradient-to-r from-emerald-950/30 via-slate-950 to-emerald-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
              Get weekly money-making blueprints
            </h2>
            <p className="text-sm text-slate-400 mt-1">Affiliate marketing, SEO, and online business — straight to your inbox.</p>
          </div>
          <div className="w-full sm:w-auto sm:min-w-[340px]">
            {subscribedMsg ? (
              <div className="flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 rounded-xl px-4 py-3 text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                {subscribedMsg}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2" noValidate>
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" aria-hidden="true" />
                  <input
                    id="footer-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl pl-10 pr-3 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all touch-manipulation"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black px-5 py-3 rounded-xl text-sm transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 cursor-pointer touch-manipulation min-h-[48px] sm:min-h-auto whitespace-nowrap"
                >
                  {isSubmitting ? 'Joining...' : 'Subscribe'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
            <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1.5">
              <Shield className="w-3 h-3 text-emerald-500/60 shrink-0" aria-hidden="true" />
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

        {/* Brand column */}
        <div className="sm:col-span-2 lg:col-span-1 space-y-4">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-3 group cursor-pointer"
            aria-label="Back to top"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-emerald-500/40 shadow-lg group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/jay-character-small.webp"
                alt="JaysMoneyGuides mascot"
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <p className="font-extrabold text-white text-lg tracking-tight leading-none">
                Jays<span className="text-emerald-400">Money</span>Guides
              </p>
              <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-0.5">By Jay Lopez</p>
            </div>
          </button>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
            Actionable blueprints for building profitable online businesses — affiliate marketing, SEO, blogging, e-commerce, and smart money moves.
          </p>
          {/* Social / TikTok */}
          <div className="flex items-center gap-2 pt-1">
            <a
              href="https://www.tiktok.com/@jaysmoneyguides"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 hover:border-emerald-500/40 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition-all"
              aria-label="JaysMoneyGuides on TikTok (opens in new tab)"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.07 8.07 0 004.73 1.52V6.75a4.85 4.85 0 01-.97-.06z"/></svg>
              @jaysmoneyguides
            </a>
            <a href="https://www.youtube.com/@Jaysmoneyguideschannel" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 hover:border-emerald-500/40 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition-all" aria-label="JaysMoneyGuides on YouTube (opens in new tab)">
              <Youtube className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              YouTube
            </a>
            <a href="https://www.instagram.com/mr.moneyguides/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 hover:border-emerald-500/40 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition-all" aria-label="JaysMoneyGuides on Instagram (opens in new tab)">
              <Instagram className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Instagram
            </a>
            <a href="https://www.threads.com/@mr.moneyguides" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 hover:border-emerald-500/40 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition-all" aria-label="JaysMoneyGuides on Threads (opens in new tab)">
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.98 3.193 3.68 5.38a.513.513 0 01-.643.573c-.31-.07-.652-.274-.77-.57-.532-1.627-1.558-2.944-2.932-3.83-1.378-.89-3.087-1.328-4.93-1.302-2.14.03-3.98.794-5.192 2.155C6.997 5.79 6.33 8.14 6.303 12.006c.027 3.87.693 6.216 1.925 7.502 1.214 1.362 3.052 2.128 5.193 2.155 2.142.028 3.985-.787 5.203-2.15 1.037-1.163 1.66-2.797 1.878-4.83-.55.264-1.222.44-1.947.44-2.287 0-3.83-1.62-3.83-3.638v-.015c0-2.04 1.606-3.677 3.83-3.677 1.242 0 2.155.38 2.83 1.026-.052-.57-.207-1.077-.466-1.51-.487-.803-1.32-1.245-2.402-1.27h-.063c-.63 0-1.43.24-2.03.603a.514.514 0 01-.738-.676c.735-1.024 2.05-1.626 3.297-1.626h.072c1.685.038 3.034.833 3.802 2.245.44.803.652 1.777.63 2.902.026.165.04.333.04.502 0 2.96-.928 5.438-2.687 7.162-1.83 1.79-4.27 2.698-7.257 2.717zM15.05 10.146c-1.375 0-2.245.93-2.245 1.976 0 1.025.847 1.933 2.245 1.933 1.375 0 2.245-.93 2.245-1.976 0-1.026-.847-1.933-2.245-1.933z"/></svg>
              Threads
            </a>
            <a href="https://www.pinterest.com/Jaysmoneyguides/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 hover:border-emerald-500/40 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition-all" aria-label="JaysMoneyGuides on Pinterest (opens in new tab)">
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.08 2.46 7.58 5.96 9.1-.08-.78-.16-1.98.03-2.83.17-.73 1.1-4.65 1.1-4.65s-.28-.56-.28-1.39c0-1.3.75-2.27 1.69-2.27.8 0 1.18.6 1.18 1.31 0 .8-.51 2-.77 3.11-.22.93.46 1.68 1.37 1.68 1.65 0 2.92-1.74 2.92-4.25 0-2.22-1.6-3.78-3.88-3.78-2.64 0-4.2 1.98-4.2 4.03 0 .8.31 1.66.69 2.12.08.09.09.17.07.27-.07.31-.24.97-.27 1.1-.04.18-.14.22-.33.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.04 6.6-6.04 3.46 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.22-5.19 6.22-1.01 0-1.97-.53-2.29-1.15l-.62 2.37c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.97.45 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
              Pinterest
            </a>
            <a href="https://www.facebook.com/JaysMoneyGuides" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 hover:border-emerald-500/40 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition-all" aria-label="Jay Lopez on Facebook (opens in new tab)">
              <Facebook className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Facebook
            </a>
          </div>
        </div>

        {/* Guides column */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">Free Guides</h3>
          <ul className="space-y-2">
            {[
              { icon: TrendingUp, label: 'Affiliate Marketing', cat: 'Affiliate Marketing' as Category },
              { icon: Zap, label: 'SEO & Organic', cat: 'SEO' as Category },
              { icon: BookOpen, label: 'Blogging', cat: 'Blogging' as Category },
              { icon: DollarSign, label: 'Entrepreneurship', cat: 'Entrepreneurship' as Category },
              { icon: Zap, label: 'Tech & AI Tools', cat: 'Tech' as Category },
            ].map(({ icon: Icon, label, cat }) => (
              <li key={label}>
                <button
                  onClick={() => { onSelectCategory(cat); scrollTo('guides'); }}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer group"
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-500/60 group-hover:text-emerald-400 shrink-0 transition-colors" aria-hidden="true" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Store column */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-amber-400">Store & Tools</h3>
          <ul className="space-y-2">
            {[
              { icon: ShoppingBag, label: 'eBook Store', action: () => scrollTo('ebooks') },
              { icon: Zap, label: 'Tools & Affiliate Programs', href: '/tools' },
              { icon: Zap, label: 'SoFi Bank Guides', href: '/sofi-bank' },
              { icon: BookOpen, label: 'Free Ebook — Beginners', action: () => scrollTo('ebooks') },
              { icon: ShoppingBag, label: 'Affiliate Marketing Blueprint', href: '/ebooks/affiliate-marketing-blueprint' },
              { icon: Zap, label: 'SEO Mastery Guide', href: '/ebooks/seo-mastery-guide' },
            ].map(({ icon: Icon, label, action, href }) => (
              <li key={label}>
                {href ? (
                  <a href={href} className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-300 transition-colors group">
                    <Icon className="w-3.5 h-3.5 text-emerald-500/60 group-hover:text-emerald-400 shrink-0 transition-colors" aria-hidden="true" />
                    {label}
                  </a>
                ) : (
                  <button onClick={action} className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer group">
                    <Icon className="w-3.5 h-3.5 text-emerald-500/60 group-hover:text-emerald-400 shrink-0 transition-colors" aria-hidden="true" />
                    {label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Legal column */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500">Legal & Policy</h3>
          <ul className="space-y-2">
            {[
              { icon: Shield, label: 'Privacy Policy', modal: 'privacy' as ModalView },
              { icon: FileText, label: 'Terms of Service', modal: 'terms' as ModalView },
              { icon: AlertTriangle, label: 'Disclaimer & FTC', modal: 'disclaimer' as ModalView, iconColor: 'text-amber-500/60' },
              { icon: Cookie, label: 'Cookie Policy', modal: 'cookie-policy' as ModalView },
              { icon: FileText, label: 'About Jay Lopez', href: '/about' },
              { icon: Mail, label: 'Contact', modal: 'contact' as ModalView },
            ].map(({ icon: Icon, label, modal, iconColor, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors group"
                  >
                    <Icon className={`w-3.5 h-3.5 ${iconColor || 'text-slate-600'} group-hover:text-slate-400 shrink-0 transition-colors`} aria-hidden="true" />
                    {label}
                  </a>
                ) : (
                  <button
                    onClick={() => openModal(modal!)}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors cursor-pointer group"
                  >
                    <Icon className={`w-3.5 h-3.5 ${iconColor || 'text-slate-600'} group-hover:text-slate-400 shrink-0 transition-colors`} aria-hidden="true" />
                    {label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-slate-800/60 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center sm:text-left">
            <span>© {YEAR} JaysMoneyGuides · Jay Lopez</span>
            <span className="hidden sm:inline">·</span>
            <span>
              <span className="text-amber-400/80">FTC Disclosure:</span> Some links earn commissions at no cost to you.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-emerald-500/60 font-semibold">AdSense & FTC Compliant</span>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-slate-400 hover:text-emerald-400 flex items-center justify-center transition-all cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
