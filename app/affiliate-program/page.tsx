import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import {
  TrendingUp, MousePointerClick, Link2, Megaphone, Wallet,
  DollarSign, ArrowRight, ChevronRight, ShieldCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Earn With Me — The JaysMoneyGuides Affiliate Program',
  description:
    'Promote JaysMoneyGuides ebooks and keep 40% of every sale (30% on the Game Promo Pack). Free to join on Gumroad — Gumroad tracks your sales and pays you directly.',
  alternates: { canonical: `${SITE}/affiliate-program` },
  openGraph: {
    type: 'website',
    url: `${SITE}/affiliate-program`,
    title: `Earn With Me — The JaysMoneyGuides Affiliate Program — ${SITE_NAME}`,
    description:
      'Keep 40% promoting practical online-business guides. Free to join, tracked and paid by Gumroad.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'JaysMoneyGuides Affiliate Program — Earn With Me' }],
  },
};

// Program links — byte-exact, do not rewrite.
// Direct signup (Gumroad's own affiliate request page):
const SIGNUP_URL = 'https://jaysmoneyguides.gumroad.com/affiliates';
// Full program details (catalog + earnings table):
const RECRUITING_URL =
  'https://muse.ai/s/gumroad-affiliate-recruiting-if6gxcxcsxgfxcxm/xqdXVbgGCZf0ZKhouQQ6ev6-3UOhXW-GaVapkk9_yHI';
const GUMROAD_STORE_URL = 'https://jaysmoneyguides.gumroad.com?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-store';

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Earn With Me — The JaysMoneyGuides Affiliate Program',
  description:
    'The JaysMoneyGuides affiliate program: promote the ebooks and keep 40% of every sale (30% on the 30-Day Game Promo Pack). Run and paid by Gumroad.',
  url: `${SITE}/affiliate-program`,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Affiliate Program', item: `${SITE}/affiliate-program` },
  ],
};

const STEPS = [
  {
    icon: MousePointerClick,
    title: '1. Join free on Gumroad',
    text: 'Request access on Gumroad — it is free, and there is no product of your own to create and no inventory to hold.',
  },
  {
    icon: Link2,
    title: '2. Grab your links',
    text: 'Every ebook in my Gumroad store gets your personal affiliate link. Gumroad tracks each click and sale through it.',
  },
  {
    icon: Megaphone,
    title: '3. Recommend honestly',
    text: 'Share the guides with your audience, always with an affiliate disclosure — the same rule I follow on every page of this site.',
  },
  {
    icon: Wallet,
    title: '4. Gumroad pays you directly',
    text: 'Commissions are paid by Gumroad, not by me personally — every other Friday, once you reach a $10 minimum.',
  },
];

const EARNING_EXAMPLES = [
  { label: '$14.99 guide', earns: '$6.00' },
  { label: '$12.99 playbook', earns: '$5.20' },
  { label: '$9.99 guide', earns: '$4.00' },
  { label: 'Game Promo Pack ($19)', earns: '$5.70' },
];

export default function AffiliateProgramPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={personSchema()} />

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              Earn With Me — My Affiliate Program
            </div>
            <h1 className="page-title font-extrabold tracking-tight text-white mb-5">
              Promote the guides. Keep 40%.
            </h1>
            <p className="lead-intro max-w-3xl mb-5">
              This is my own affiliate program, for my own ebooks. If you write, post, or make
              videos about making money online, you can recommend any of the 22 JaysMoneyGuides
              ebooks on Gumroad and keep <strong className="text-slate-200">40% of every sale</strong> —
              and <strong className="text-slate-200">30%</strong> on the 30-Day Game Promo Pack.
              It is for creators and bloggers who would rather promote practical, honestly-marketed
              guides than hype. And because this whole site is built in public, you can check my
              own results first on{' '}
              <Link href="/numbers" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
                My Numbers
              </Link>{' '}
              — I publish what this business actually earns, including where it stands today.
            </p>
            <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed">
              Straight up: this program pays you to promote my products, so treat it the way the
              FTC requires — if you join and promote the guides, you must disclose that you are
              an affiliate wherever you share your links. Gumroad runs the tracking and the
              payouts; the commission rates and terms are Gumroad&apos;s, shown on the signup page.
            </p>
          </header>

          <div className="page-section">
          {/* How it works */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-5">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {STEPS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                </div>
                <p className="text-base font-extrabold text-white mb-1.5">{title}</p>
                <p className="text-sm text-slate-400 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          </div>

          <div className="page-section">
          {/* What you earn */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-5">What you earn per sale</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {EARNING_EXAMPLES.map((ex) => (
              <span
                key={ex.label}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 rounded-full px-3 py-1.5"
              >
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                {ex.label} → <span className="text-emerald-400">{ex.earns} to you</span>
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 rounded-full px-3 py-1.5">
              <Wallet className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              Paid by Gumroad directly
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed max-w-3xl mb-10">
            You can promote the full catalog — all 22 ebooks in{' '}
            <a href={GUMROAD_STORE_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
              my Gumroad store
            </a>{' '}
            (the same playbooks showcased in{' '}
            <a href="https://the-guide-vault.vercel.app" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
              The Guide Vault
            </a>
            ), from the free First Dollar Online field guide to the $14.99 playbooks. No support
            to handle and no files to deliver — that side stays with me and Gumroad.
          </p>
          </div>

          {/* The one rule */}
          <div className="page-section rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6 mb-10">
            <h2 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest text-slate-300 mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              The one rule
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">
              Promote with disclosure, and promote honestly — no income promises, no fake
              screenshots, no claims the guides themselves don&apos;t make. That is how this site
              markets everything, and it is the standard I ask affiliates to keep. My own
              approach is written up on the{' '}
              <Link href="/editorial-policy" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
                Editorial Policy
              </Link>{' '}
              page.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-sm transition-all shadow-lg shadow-emerald-500/20 touch-manipulation"
              aria-label="Join the affiliate program free on Gumroad"
            >
              <MousePointerClick className="w-4 h-4" aria-hidden="true" />
              Join free on Gumroad
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={RECRUITING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-black text-sm transition-all border border-slate-700 hover:border-emerald-500/40 touch-manipulation"
              aria-label="See the full affiliate program — catalog and earnings"
            >
              See the full program
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            Free to join — request access on Gumroad, grab your links, and promote with disclosure.
          </p>

          {/* Ad: horizontal unit before the footer */}
          <div className="mt-14">
            <AdUnit kind="horizontal" />
          </div>
        </div>
      </div>
    </>
  );
}
