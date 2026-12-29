import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, BookOpen, TrendingUp, Zap, ShoppingBag,
  Globe, FileText, Mail, ChevronRight, Home, CheckCircle2,
  Gamepad2, Rocket, Code2, Phone, BarChart3, LayoutGrid, Palette,
} from 'lucide-react';
import { JsonLd } from '@/components/server/JsonLd';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import { getAllPosts, getAllCategories } from '@/lib/posts';
import { HUB_PROJECT_LINKS } from '@/lib/hub-links';

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: `About Jay Lopez — Founder of ${SITE_NAME}`,
  description:
    'Meet Jay Lopez, founder of JaysMoneyGuides — building online-income projects from zero and documenting the real results in the open, starting from $0.',
  alternates: { canonical: `${SITE}/about` },
  openGraph: {
    type: 'profile',
    siteName: SITE_NAME,
    url: `${SITE}/about`,
    title: `About Jay Lopez — Founder of ${SITE_NAME}`,
    description:
      'Meet the founder behind JaysMoneyGuides: building online-income projects from zero and publishing the real numbers as they change.',
    images: [
      {
        url: `${SITE}/jay-lopez.jpg`,
        width: 150,
        height: 150,
        alt: 'Jay Lopez — Founder of JaysMoneyGuides',
      },
    ],
  },
  twitter: {
    card: 'summary',
    site: '@jaysmoneyguides',
    creator: '@jaysmoneyguides',
    title: `About Jay Lopez — Founder of ${SITE_NAME}`,
    description: 'Building online-income projects from zero, documented honestly.',
    images: [`${SITE}/jay-lopez.jpg`],
  },
  robots: { index: true, follow: true },
};

// ── What I cover ──────────────────────────────────────────────────────────────

const TOPICS = [
  {
    icon: TrendingUp,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    label: 'Affiliate Marketing',
    description: 'Programs I promote or have signed up for, with honest notes, real traffic numbers, and full disclosure — including what I have not earned from them yet.',
  },
  {
    icon: Globe,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10 border-sky-500/20',
    label: 'SEO',
    description: 'Organic search that brings the right readers without paying for every click.',
  },
  {
    icon: FileText,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/20',
    label: 'Blogging',
    description: 'Content systems, niche selection, and the monetization paths I am actually using.',
  },
  {
    icon: ShoppingBag,
    color: 'text-pink-400',
    bg: 'bg-pink-500/10 border-pink-500/20',
    label: 'E-Commerce',
    description: 'Shopify, headless storefronts, dropshipping, and product-based income.',
  },
  {
    icon: Zap,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    label: 'Entrepreneurship',
    description: 'Business models, tools, and the systems behind independent online businesses.',
  },
  {
    icon: BookOpen,
    color: 'text-teal-400',
    bg: 'bg-teal-500/10 border-teal-500/20',
    label: 'Digital Products',
    description: 'Ebooks, game assets, and turning knowledge into products people can buy.',
  },
];

const PRINCIPLES = [
  'Write from experience, not guesswork',
  'No fake income screenshots or vague promises',
  'Full affiliate disclosure on every monetized page',
  'Say plainly what I have and have not done myself',
  'Show the work — not just the result',
  'Update guides when strategies change',
];

// ── The projects ──────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    icon: BookOpen,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    name: 'The Guide Vault',
    description: 'My ebook bookstore: 22 guides on making money online, from a free first-dollar field guide to deep-dive playbooks.',
    href: 'https://the-guide-vault.vercel.app',
    external: true,
    cta: 'Browse the Vault',
  },
  {
    icon: Rocket,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    name: '30-Day Game Promo Pack',
    description: 'A $19 pack of 30 ready-to-post templates plus a 30-day calendar, made for indie and mobile game creators promoting on a budget.',
    href: '/game-promo-pack',
    external: false,
    cta: 'See the pack',
  },
  {
    icon: Gamepad2,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10 border-sky-500/20',
    name: 'RivalArcade',
    description: 'My free browser games site — skill games you can play right in your browser, no download.',
    href: HUB_PROJECT_LINKS[0].href,
    external: true,
    cta: 'Visit RivalArcade',
  },
  {
    icon: LayoutGrid,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    name: 'Projects Showcase',
    description: 'Every live JaysMoneyGuides project and store in one place — browse what I have built, ask about buying a store, or hire me to build yours.',
    href: HUB_PROJECT_LINKS[1].href,
    external: true,
    cta: 'See all the projects',
  },
  {
    icon: Palette,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    name: 'Coloring Books by Jay Lopez',
    description: 'The home of my kids coloring books for ages 4–8 — big bold lines, fun themes, and a design-your-own page in every volume.',
    href: HUB_PROJECT_LINKS[2].href,
    external: true,
    cta: 'Visit the coloring books site',
  },
  {
    icon: Code2,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/20',
    name: 'Web-Dev Services',
    description: 'I build websites for clients — WordPress, Shopify, and modern Next.js sites like this one. If you need a site built, reach me through the contact page.',
    href: '/contact',
    external: false,
    cta: 'Contact me about a site',
  },
];

// ── Structured data ───────────────────────────────────────────────────────────

function aboutPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About Jay Lopez — Founder of ${SITE_NAME}`,
    description:
      'Jay Lopez is the founder of JaysMoneyGuides, building online-income projects from zero and documenting the real results in the open.',
    url: `${SITE}/about`,
    mainEntity: {
      '@type': 'Person',
      name: 'Jay Lopez',
      url: `${SITE}/author/jay-lopez`,
      image: `${SITE}/jay-lopez.jpg`,
      jobTitle: 'Founder, JaysMoneyGuides',
      description:
        'Jay Lopez is the founder of JaysMoneyGuides — an independent publication covering affiliate marketing, SEO, blogging, e-commerce, and online business building, written from his own projects.',
      sameAs: [
        'https://www.youtube.com/@Jaysmoneyguideschannel',
        'https://www.pinterest.com/Jaysmoneyguides/',
        `${SITE}`,
      ],
      worksFor: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE,
      },
      knowsAbout: [
        'Affiliate Marketing',
        'Search Engine Optimization',
        'Blogging',
        'E-Commerce',
        'Dropshipping',
        'Headless Shopify',
        'Online Business',
        'Digital Products',
      ],
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE}/about` },
      ],
    },
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function AboutPage() {
  const [allPosts, categories] = await Promise.all([getAllPosts(), getAllCategories()]);
  const postCount = allPosts.length;
  const categoryCount = categories.length;

  return (
    <>
      <JsonLd data={aboutPageSchema()} />
      <JsonLd data={personSchema()} />

      <div className="min-h-screen bg-slate-950 text-white">

        {/* ── Breadcrumb ── */}
        <nav
          aria-label="Breadcrumb"
          className="border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-sm sticky top-[98px] z-20"
        >
          <ol className="mx-auto max-w-5xl px-4 py-2.5 flex items-center gap-1.5 text-xs text-slate-500 flex-wrap">
            <li>
              <Link href="/" className="hover:text-slate-300 transition-colors flex items-center gap-1">
                <Home className="w-3 h-3" aria-hidden="true" />
                Home
              </Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="w-3 h-3 text-slate-700" /></li>
            <li className="text-slate-200 font-medium" aria-current="page">About</li>
          </ol>
        </nav>

        {/* ── Hero / Author card ── */}
        <header className="relative border-b border-slate-800/50 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.08),_transparent_55%)] pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,rgba(15,23,42,0.95))] pointer-events-none" aria-hidden="true" />

          <div className="relative mx-auto max-w-5xl px-4 py-10 sm:py-14">
            <div className="flex flex-col sm:flex-row items-start gap-7 sm:gap-10">

              {/* Photo */}
              <div className="shrink-0">
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-emerald-500/30 shadow-xl shadow-emerald-500/10">
                  <Image
                    src="/jay-lopez.jpg"
                    alt="Jay Lopez — Founder of JaysMoneyGuides"
                    fill
                    priority
                    sizes="(max-width: 640px) 96px, 128px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Bio */}
              <div className="flex-1 min-w-0">
                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4">
                  Founder & Author
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                  Jay Lopez
                </h1>
                <p className="text-slate-200 text-lg sm:text-xl leading-relaxed max-w-2xl mb-6">
                  I&apos;m building online-income projects from zero — ebooks, a game promo pack,
                  a free skill-games site, and affiliate content — and documenting what actually
                  happens here, in the open. No rented Lamborghini, no screenshot income claims:
                  the current scoreboard is on the <Link href="/numbers" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">My Numbers</Link> page —
                  activity first, earnings exactly as verified, zeros included.
                </p>

                {/* Stats row */}
                <div className="flex flex-wrap gap-4">
                  {[
                    { num: postCount.toString(), label: 'Free Guides' },
                    { num: String(categoryCount), label: 'Topics Covered' },
                    { num: '22', label: 'Ebooks in the Vault' },
                    { num: '38K', label: 'Pinterest Impressions (Nov 25–Dec 25)' },
                    { num: '47', label: 'Public YouTube Videos (Dec 28)' },
                  ].map(({ num, label }) => (
                    <div key={label} className="text-center min-w-[60px]">
                      <p className="text-lg sm:text-xl font-black text-emerald-400 leading-none">{num}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-tight">{label}</p>
                    </div>
                  ))}
                </div>

                {/* Social / CTA row */}
                <div className="flex flex-wrap gap-2.5 mt-6">
                  <a
                    href="https://www.tiktok.com/@jaysmoneyguides"
                    rel="noopener noreferrer"
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-4 py-2 text-xs hover:border-slate-600 hover:text-white transition-colors"
                    aria-label="Follow @jaysmoneyguides on TikTok"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.19 8.19 0 004.79 1.53V6.78a4.85 4.85 0 01-1.03-.09z"/>
                    </svg>
                    TikTok @jaysmoneyguides
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-slate-950 font-bold px-4 py-2 text-xs hover:bg-emerald-400 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    Get in touch
                  </Link>
                  <Link
                    href="/author/jay-lopez"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-4 py-2 text-xs hover:border-slate-600 hover:text-white transition-colors"
                  >
                    Author page
                  </Link>
                  <Link
                    href="/editorial-policy"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-4 py-2 text-xs hover:border-slate-600 hover:text-white transition-colors"
                  >
                    Editorial policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ── Main content ── */}
        <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12 space-y-14">

          {/* Story */}
          <section aria-labelledby="story-heading" className="page-section">
            <h2 id="story-heading" className="text-2xl sm:text-3xl font-black text-white mb-6">
              The story behind JaysMoneyGuides
            </h2>
            <div className="prose-custom space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base max-w-3xl">
              <p>
                I started JaysMoneyGuides because I kept running into the same problem: most online
                business content is either surface-level inspiration or a course upsell in disguise.
                I wanted the opposite — a place where the actual playbook is the product, and the
                results get published whether they flatter me or not.
              </p>
              <p>
                So I&apos;m building in public. The projects are real: 22 ebooks (2 free, an
                $89 Everything Bundle), 20 coloring books with Circus Animals V1 and V2 live on
                Amazon at $13, a free skill-games site, 41 products on Gumroad, 6 pre-launch
                stores, and affiliate programs I send my own traffic to. Many guides come out
                of that work; where I have not done something myself, the guide says so rather
                than borrowing someone else&apos;s results.
              </p>
              <p>
                The honest starting point, as of late December 2026: Gumroad shows 0 sales
                across 41 products, ClickBank shows 110 hops and $0 in commissions, and a first
                Amazon KDP sale was reported on Dec 25 with the royalty still unconfirmed. The
                audience is small too — 6 YouTube subscribers on Dec 28, even with 47 public
                videos. That&apos;s not a secret to bury — it&apos;s the whole premise.
                The <Link href="/numbers" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">My Numbers page</Link> tracks
                sales, traffic, and audience as they change, so anyone starting from zero can watch
                a real attempt unfold instead of a highlight reel.
              </p>
              <p>
                Everything published here is free to read. Some guides link to products I have an
                affiliate relationship with — disclosed on the page — and where my own experience
                with a product is limited, the guide says that instead of inventing a review.
                The <Link href="/editorial-policy" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">Editorial Policy</Link> spells
                out exactly how that works.
              </p>
            </div>
          </section>

          {/* The projects */}
          <section aria-labelledby="projects-heading" className="page-section">
            <h2 id="projects-heading" className="text-2xl sm:text-3xl font-black text-white mb-3">
              What I&apos;m building
            </h2>
            <p className="text-sm text-slate-400 mb-6">
              The live projects — the guides are what I learn from running them.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {PROJECTS.map(({ icon: Icon, color, bg, name, description, href, external, cta }) => {
                const cls = 'group rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-slate-600 hover:bg-slate-900/70 p-5 transition-all duration-200 flex flex-col gap-3';
                const inner = (
                  <>
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${bg}`}>
                      <Icon className={`w-5 h-5 ${color}`} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-black text-white text-sm mb-1">{name}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{description}</p>
                    </div>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 group-hover:gap-2 transition-all">
                      {cta} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </>
                );
                return external ? (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                ) : (
                  <Link key={name} href={href} className={cls}>{inner}</Link>
                );
              })}
            </div>
          </section>

          {/* What I cover */}
          <section aria-labelledby="topics-heading" className="page-section">
            <h2 id="topics-heading" className="text-2xl sm:text-3xl font-black text-white mb-3">
              What I cover
            </h2>
            <p className="text-sm text-slate-400 mb-6">
              Six core topics, all aimed at a first dollar online — then a steadier one.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TOPICS.map(({ icon: Icon, color, bg, label, description }) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 hover:border-slate-700 transition-colors"
                >
                  <div className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${bg} ${color} mb-3`}>
                    <Icon className="w-3 h-3" aria-hidden="true" />
                    {label}
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Editorial principles */}
          <section aria-labelledby="principles-heading" className="page-section">
            <h2 id="principles-heading" className="text-2xl sm:text-3xl font-black text-white mb-6">
              How I approach this
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 max-w-3xl">
              {PRINCIPLES.map((principle) => (
                <div key={principle} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                  {principle}
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-400 mt-5 max-w-3xl leading-relaxed">
              The full version lives on the <Link href="/editorial-policy" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">Editorial Policy</Link> page,
              and if you spot an error anywhere, the <Link href="/corrections-policy" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">Corrections Policy</Link> explains
              how it gets fixed.
            </p>
          </section>

          {/* What's on the site */}
          <section aria-labelledby="site-heading" className="page-section">
            <h2 id="site-heading" className="text-2xl sm:text-3xl font-black text-white mb-6">
              What&apos;s on JaysMoneyGuides
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {/* Guides */}
              <Link
                href="/#guides"
                className="group rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-emerald-500/30 hover:bg-slate-900/70 p-5 transition-all duration-200 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-black text-white text-sm mb-1">
                    {postCount} Free Guides
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    In-depth blueprints across affiliate marketing, SEO, blogging, and more. No paywall.
                  </p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 group-hover:gap-2 transition-all">
                  Browse guides <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>

              {/* Ebooks */}
              <Link
                href="/ebooks"
                className="group rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-amber-500/30 hover:bg-slate-900/70 p-5 transition-all duration-200 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-amber-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-black text-white text-sm mb-1">eBook Store</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Downloadable guides that go deeper than the blog posts — including a free beginner ebook.
                  </p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-amber-400 group-hover:gap-2 transition-all">
                  Browse ebooks <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>

              {/* Tools */}
              <Link
                href="/tools"
                className="group rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-sky-500/30 hover:bg-slate-900/70 p-5 transition-all duration-200 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-sky-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-black text-white text-sm mb-1">Tools & Programs</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    26 tools and programs covered, with a logo, an honest recommendation note, and how each one pays.
                  </p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-sky-400 group-hover:gap-2 transition-all">
                  See tools <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </section>

          {/* Numbers strip */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h2 className="flex items-center gap-2 font-black text-white text-xl sm:text-2xl mb-2">
                <BarChart3 className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                Don&apos;t take my word for any of it
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                Sales, traffic, and audience counts — verified, dated, and published while they
                are still small.
              </p>
            </div>
            <Link
              href="/numbers"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-5 py-2.5 text-sm hover:text-white hover:border-slate-600 transition-colors shrink-0"
            >
              See My Numbers <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>

          {/* Contact CTA */}
          <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/20 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <h2 className="font-black text-white text-xl sm:text-2xl mb-2">
                  Questions, partnerships, or feedback?
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                  I read every message. Whether it&apos;s a question about a guide, a collaboration idea,
                  or feedback on the site — reach out and I&apos;ll get back to you.
                </p>
                <p className="text-sm text-slate-300 leading-relaxed max-w-xl mt-3">
                  Email: <a href="mailto:jaysmoneyguides@zohomail.com" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">jaysmoneyguides@zohomail.com</a>
                  <br />
                  Phone: <a href="tel:+18189196631" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">818-919-6631</a>
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-slate-950 font-bold px-5 py-2.5 text-sm hover:bg-emerald-400 transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Contact me
                </Link>
                <a
                  href="tel:+18189196631"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-300 font-semibold px-5 py-2.5 text-sm hover:text-white hover:border-slate-600 transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call or text
                </a>
                <Link
                  href="/disclaimer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-300 font-semibold px-5 py-2.5 text-sm hover:text-white hover:border-slate-600 transition-colors text-xs"
                >
                  FTC Disclosure
                </Link>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
