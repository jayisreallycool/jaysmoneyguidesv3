import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/server/JsonLd';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import { GOAL, HIGHLIGHT, SALES, TRAFFIC, AUDIENCE, PORTFOLIO, NUMBERS_AS_OF, type NumberEntry } from '@/lib/numbers';
import { Target, DollarSign, Eye, Users, ArrowRight, TrendingUp, Layers } from 'lucide-react';

export const metadata: Metadata = {
  title: 'My Numbers — The Real Scoreboard',
  description:
    'Building in public: the real numbers behind JaysMoneyGuides — 38K Pinterest impressions in 30 days, about 22 site users a day (GA4, Dec 27, 2026), 47 public YouTube videos, verified sales including the zeros, dated and updated as they change.',
  alternates: { canonical: `${SITE}/numbers` },
  openGraph: {
    type: 'website',
    url: `${SITE}/numbers`,
    title: `My Numbers — ${SITE_NAME}`,
    description:
      'The real numbers behind JaysMoneyGuides: verified sales, traffic, and audience — published from day one, while they are still small.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'JaysMoneyGuides — My Numbers' }],
  },
};

const numbersSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'My Numbers — JaysMoneyGuides',
  description:
    'The real, dated metrics behind JaysMoneyGuides: sales, traffic, and audience, published honestly from the start.',
  url: `${SITE}/numbers`,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/author/jay-lopez` },
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'My Numbers', item: `${SITE}/numbers` },
  ],
};

function NumberGrid({ entries }: { entries: NumberEntry[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {entries.map((e) => (
        <article
          key={e.label}
          className="flex flex-col bg-slate-900 border border-slate-800 rounded-2xl p-5"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{e.label}</p>
          <p className="text-3xl font-black text-white mt-2 leading-none">{e.value}</p>
          <p className="text-sm text-slate-400 leading-relaxed mt-3 flex-1">{e.detail}</p>
          {e.href && e.cta && (
            <a
              href={e.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              {e.cta} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <p className="text-[11px] text-slate-600 font-medium mt-4">As of {e.asOf}</p>
        </article>
      ))}
    </div>
  );
}

export default function NumbersPage() {
  return (
    <>
      <JsonLd data={numbersSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={personSchema()} />

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4">
              Building in public
            </div>
            <h1 className="page-title font-extrabold tracking-tight text-white mb-5">
              My Numbers
            </h1>
            <p className="lead-intro max-w-3xl">
              Most money sites only show numbers once they look impressive. These are mine from
              the start — activity first, then the money exactly as verified, zeros included.
              Every figure below is dated and comes from the platform it belongs to:
              Google Analytics, Search Console, Pinterest, YouTube, Gumroad, ClickBank, and
              Amazon KDP. How I count is spelled out in the{' '}
              <Link href="/editorial-policy" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">Editorial Policy</Link>.
            </p>
            <p className="text-sm text-slate-500 mt-3">Last updated: {NUMBERS_AS_OF}</p>
          </header>

          {/* Highlight: fastest-growing channel */}
          <section aria-labelledby="highlight-heading" className="mb-12 rounded-2xl border border-rose-500/25 bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/25 p-6 sm:p-8">
            <h2 id="highlight-heading" className="flex items-center gap-2 text-xl sm:text-2xl font-black text-white mb-4">
              <TrendingUp className="w-5 h-5 text-rose-400" aria-hidden="true" />
              Fastest-growing channel: Pinterest
            </h2>
            <div className="flex flex-wrap items-end gap-x-10 gap-y-4 mb-4">
              <div>
                <p className="text-5xl sm:text-6xl font-black text-white leading-none">{HIGHLIGHT.value}</p>
                <p className="text-xs text-slate-400 mt-1.5 font-medium uppercase tracking-wider">{HIGHLIGHT.label}</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-black text-emerald-400 leading-none">&gt;999%</p>
                <p className="text-xs text-slate-400 mt-1.5 font-medium uppercase tracking-wider">vs previous 30 days</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-black text-rose-400 leading-none">~6K/day</p>
                <p className="text-xs text-slate-400 mt-1.5 font-medium uppercase tracking-wider">Peak, mid-December</p>
              </div>
            </div>
            <div className="space-y-2 mb-4" aria-hidden="true">
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="w-28 shrink-0">Prior 30 days</span>
                <div className="h-2 rounded-full bg-slate-800 flex-1 overflow-hidden"><div className="h-full bg-slate-600 rounded-full" style={{ width: '5%' }} /></div>
                <span className="w-14 text-right">1,969</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="w-28 shrink-0">Nov 25 – Dec 25</span>
                <div className="h-2 rounded-full bg-slate-800 flex-1 overflow-hidden"><div className="h-full bg-gradient-to-r from-rose-500 to-emerald-400 rounded-full transition-all duration-1000" style={{ width: '100%' }} /></div>
                <span className="w-14 text-right font-bold text-white">38K</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">{HIGHLIGHT.detail}</p>
            <p className="text-[11px] text-slate-600 font-medium mt-3">Source: {HIGHLIGHT.source} · As of {HIGHLIGHT.asOf}</p>
          </section>

          {/* The goal */}
          <section aria-labelledby="goal-heading" className="mb-12 rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/20 p-6 sm:p-8">
            <h2 id="goal-heading" className="flex items-center gap-2 text-xl sm:text-2xl font-black text-white mb-4">
              <Target className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              {GOAL.label}: {GOAL.target} from all projects
            </h2>
            <div className="flex flex-wrap items-end gap-x-10 gap-y-4 mb-4">
              <div>
                <p className="text-4xl sm:text-5xl font-black text-white leading-none">{GOAL.current}</p>
                <p className="text-xs text-slate-400 mt-1.5 font-medium uppercase tracking-wider">Where it stands, Dec 28, 2026</p>
              </div>
              <div>
                <p className="text-4xl sm:text-5xl font-black text-emerald-400 leading-none">{GOAL.target}</p>
                <p className="text-xs text-slate-400 mt-1.5 font-medium uppercase tracking-wider">Monthly target</p>
              </div>
            </div>
            <div
              className="h-2.5 rounded-full bg-slate-800 overflow-hidden mb-4"
              role="progressbar"
              aria-valuenow={0}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progress toward the $1,000 a month goal: no verified monthly income yet"
            >
              <div className="h-full w-0 bg-emerald-500" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">{GOAL.note}</p>
          </section>


          {/* Sales */}
          <section aria-labelledby="sales-heading" className="page-section mb-12">
            <h2 id="sales-heading" className="flex items-center gap-2 text-2xl sm:text-3xl font-black text-white mb-3">
              <DollarSign className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              Sales — verified, not screenshotted
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-6 max-w-3xl leading-relaxed">
              Pulled straight from Gumroad, ClickBank, Amazon KDP, and Freecash. A first KDP
              sale was reported on Dec 25, 2026 with the royalty still unconfirmed, so no
              royalty amount is claimed — and an $8.50 Freecash cashout is a rewards cashout,
              not profit. Both are labeled for exactly what they are.
            </p>
            <NumberGrid entries={SALES} />
          </section>

          {/* Traffic */}
          <section aria-labelledby="traffic-heading" className="page-section mb-12">
            <h2 id="traffic-heading" className="flex items-center gap-2 text-2xl sm:text-3xl font-black text-white mb-3">
              <Eye className="w-5 h-5 text-sky-400" aria-hidden="true" />
              Traffic — where things actually stand
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-6 max-w-3xl leading-relaxed">
              Reach is exploding on Pinterest (38K impressions, Nov 25–Dec 25) and the site
              itself averaged about 22 users a day over the 7 days to Dec 27, 2026 (GA4),
              while Google Search Console still shows 0 clicks and 14 impressions over
              28 days. Turning platform reach into search traffic and sales is the whole
              job right now.
            </p>
            <NumberGrid entries={TRAFFIC} />
          </section>

          {/* Audience */}
          <section aria-labelledby="audience-heading" className="page-section mb-12">
            <h2 id="audience-heading" className="flex items-center gap-2 text-2xl sm:text-3xl font-black text-white mb-6">
              <Users className="w-5 h-5 text-violet-400" aria-hidden="true" />
              Audience &amp; output
            </h2>
            <NumberGrid entries={AUDIENCE} />
          </section>


          {/* Portfolio */}
          <section aria-labelledby="portfolio-heading" className="page-section mb-12">
            <h2 id="portfolio-heading" className="flex items-center gap-2 text-2xl sm:text-3xl font-black text-white mb-3">
              <Layers className="w-5 h-5 text-amber-400" aria-hidden="true" />
              The portfolio being built
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-6 max-w-3xl leading-relaxed">
              Every website and product line in the empire, counted honestly — what exists,
              what it costs, and what stage it is at.
            </p>
            <NumberGrid entries={PORTFOLIO} />
          </section>

          {/* Where to go */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
            <h2 className="font-black text-white text-xl sm:text-2xl mb-2">
              Watching the numbers is free. Starting is too.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-5">
              If you are starting from zero like me, the free field guide is the honest map I
              would hand a friend — five realistic paths, no income promises.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/start-here"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-slate-950 font-bold px-5 py-2.5 text-sm hover:bg-emerald-400 transition-colors"
              >
                Start here <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/author/jay-lopez"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-5 py-2.5 text-sm hover:text-white hover:border-slate-600 transition-colors"
              >
                About Jay Lopez
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
