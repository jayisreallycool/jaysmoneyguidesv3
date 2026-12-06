import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/server/JsonLd';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import {
  DollarSign, Youtube, Rocket, Code2, Wrench, ArrowRight,
  BookOpen, BarChart3, TrendingUp,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Start Here — What Are You Trying to Do?',
  description:
    'New to JaysMoneyGuides? Pick your goal: make your first dollar online, grow a faceless channel, promote your game, get a website built, browse the tools, or earn by promoting the guides. One honest route for each.',
  alternates: { canonical: `${SITE}/start-here` },
  openGraph: {
    type: 'website',
    url: `${SITE}/start-here`,
    title: `Start Here — ${SITE_NAME}`,
    description:
      'One question, six honest routes: first dollar online, faceless channel growth, game promotion, a website built for you, the tools library, or earning as an affiliate.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'JaysMoneyGuides — Start Here' }],
  },
};

const startHereSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Start Here — JaysMoneyGuides',
  description:
    'A router page for new visitors: pick a goal and get the one honest next step for it.',
  url: `${SITE}/start-here`,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Start Here', item: `${SITE}/start-here` },
  ],
};

const ROUTES = [
  {
    icon: DollarSign,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    btn: 'bg-emerald-500 text-slate-950 hover:bg-emerald-400',
    title: 'Make your first dollar online',
    description:
      'Start with First Dollar Online, the free 33-page field guide: five realistic paths, a self-assessment to pick just one, free tools only, and a 30-day starter calendar. No hype and no income promises.',
    primary: { label: 'Get the free guide', href: '/free-resources', external: false },
    secondary: { label: 'Browse The Guide Vault', href: 'https://the-guide-vault.vercel.app', external: true },
  },
  {
    icon: Youtube,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10 border-rose-500/20',
    btn: 'bg-rose-500 text-white hover:bg-rose-400',
    title: 'Grow a faceless channel',
    description:
      'Faceless channels live or die on the voiceover. Speechelo turns a script into a studio-style voiceover for a one-time $47 — it is the tool behind my own Shorts workflow, and the page below covers what it does, what it costs, and the bonus I add for buyers.',
    primary: { label: 'See the Speechelo page', href: '/landing/speechelo', external: false },
    secondary: { label: 'Read the honest review', href: '/guide/speechelo-review', external: false },
  },
  {
    icon: Rocket,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    btn: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
    title: 'Promote your game',
    description:
      'The 30-Day Game Promo Pack: 30 ready-to-post templates plus a 30-day calendar, built for indie and mobile game creators who would rather post for five minutes a day than guess at marketing. $19, one time.',
    primary: {
      label: 'See the Game Promo Pack',
      href: 'https://muse.ai/s/game-promo-pack-sales-page-ad69xa2qnuww/XnCnL_ps80pTe12RjeLET7-aQ3jkwq-JwIYGDsoIEgk',
      external: true,
    },
    secondary: { label: 'Free 3D game assets page', href: '/game-assets', external: false },
  },
  {
    icon: Code2,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/20',
    btn: 'bg-violet-500 text-white hover:bg-violet-400',
    title: 'Get a website built',
    description:
      'I build websites for clients — a landing page for a flat $100, business websites and stores through my Fiverr packages, and SaaS builds for bigger projects. The services page lays out what I build, the exact prices, and how working with me goes — options and a price before any work starts.',
    primary: { label: 'See services & prices', href: '/web-development-services', external: false },
    secondary: { label: 'Contact me about a site', href: '/contact', external: false },
  },
  {
    icon: Wrench,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10 border-sky-500/20',
    btn: 'bg-sky-500 text-slate-950 hover:bg-sky-400',
    title: 'Browse the tools',
    description:
      'Every tool and program I use, test, or recommend — 26 of them, each with its logo, how it pays, and a short note on why it earned a spot on the list. Affiliate relationships are disclosed on the page.',
    primary: { label: 'Open Tools I Recommend', href: '/tools', external: false },
    secondary: { label: 'See the offers & reviews', href: '/offers', external: false },
  },
  {
    icon: TrendingUp,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    btn: 'bg-emerald-500 text-slate-950 hover:bg-emerald-400',
    title: 'Earn by promoting the guides',
    description:
      'Already have an audience? Join my affiliate program on Gumroad and keep 40% of every ebook sale you send my way — 30% on the Game Promo Pack. Gumroad tracks every sale through your link and pays you directly.',
    primary: { label: 'See the affiliate program', href: '/affiliate-program', external: false },
    secondary: { label: 'Join free on Gumroad', href: 'https://jaysmoneyguides.gumroad.com/affiliates', external: true },
  },
];

export default function StartHerePage() {
  return (
    <>
      <JsonLd data={startHereSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={personSchema()} />

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="mb-10 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4">
              New here?
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
              What are you trying to do?
            </h1>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-3xl">
              This site is a blog first — 75 free guides — with four more parts around it:
              website building services, the tools I recommend, two bookstores, and an
              affiliate program. Too much to wander. Pick the goal that sounds like you
              and take the one route built for it.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ROUTES.map(({ icon: Icon, color, bg, btn, title, description, primary, secondary }) => (
              <article
                key={title}
                className="flex flex-col bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
              >
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${bg}`}>
                  <Icon className={`w-5 h-5 ${color}`} aria-hidden="true" />
                </div>
                <h2 className="text-lg font-black text-white leading-snug mb-2">{title}</h2>
                <p className="text-sm text-slate-400 leading-relaxed flex-1">{description}</p>
                <div className="flex flex-wrap gap-2.5 mt-5">
                  {primary.external ? (
                    <a
                      href={primary.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-full font-bold px-4 py-2 text-xs transition-colors ${btn}`}
                    >
                      {primary.label} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={primary.href}
                      className={`inline-flex items-center gap-2 rounded-full font-bold px-4 py-2 text-xs transition-colors ${btn}`}
                    >
                      {primary.label} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  )}
                  {secondary.external ? (
                    <a
                      href={secondary.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-4 py-2 text-xs hover:text-white hover:border-slate-600 transition-colors"
                    >
                      {secondary.label}
                    </a>
                  ) : (
                    <Link
                      href={secondary.href}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-4 py-2 text-xs hover:text-white hover:border-slate-600 transition-colors"
                    >
                      {secondary.label}
                    </Link>
                  )}
                </div>
              </article>
            ))}

            {/* Final card: just browsing */}
            <article className="flex flex-col bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/20 border border-emerald-500/20 rounded-2xl p-6">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-black text-white leading-snug mb-2">Just browsing?</h2>
              <p className="text-sm text-slate-400 leading-relaxed flex-1">
                Fair enough. The guides are all free, and if you want to know whether any of this
                actually works before you invest time, the scoreboard is public.
              </p>
              <div className="flex flex-wrap gap-2.5 mt-5">
                <Link
                  href="/#guides"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-slate-950 font-bold px-4 py-2 text-xs hover:bg-emerald-400 transition-colors"
                >
                  Browse all guides <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/numbers"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-4 py-2 text-xs hover:text-white hover:border-slate-600 transition-colors"
                >
                  <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
                  My Numbers
                </Link>
              </div>
            </article>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed mt-8 max-w-3xl">
            Affiliate disclosure: some routes above lead to pages with affiliate links. If you buy
            through one, I may earn a commission at no extra cost to you — it is always disclosed
            on the page itself.
          </p>
        </div>
      </div>
    </>
  );
}
