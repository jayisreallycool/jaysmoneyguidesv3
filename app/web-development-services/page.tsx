import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/server/JsonLd';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import {
  Code2, MousePointerClick, Store, Rocket, Gauge, LayoutTemplate,
  ArrowRight, MessageSquare, ClipboardList, Hammer, Rocket as LaunchIcon,
  ExternalLink, Mail, Layers, AppWindow, Server, Database,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Website Development Services — Landing Pages, Sites & SaaS',
  description:
    'Jay Lopez builds websites: a landing page for a flat $100, business sites and stores via Fiverr from $80, SaaS from $200, and High End Website Services — Full Stack Services on Next.js, Node.js and Postgres. Price agreed before any work starts.',
  alternates: { canonical: `${SITE}/web-development-services` },
  openGraph: {
    type: 'website',
    url: `${SITE}/web-development-services`,
    title: `Website Development Services — ${SITE_NAME}`,
    description:
      'Landing pages for a flat $100, business websites from $80, SaaS builds from $200. Built by Jay Lopez — options and a price first, before any work starts.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'JaysMoneyGuides — Website Development Services' }],
  },
};

const PAGE_URL = `${SITE}/web-development-services`;

const STRIPE_LANDING_PAGE = 'https://buy.stripe.com/fZu8wPadK67g1zk77a8N202';
const WEBSALES_URL = 'https://websales-chi.vercel.app';
const FIVERR_WORDPRESS_SHOPIFY = 'https://www.fiverr.com/magicfind/build-websites-or-web-applications';
const FIVERR_NEXTJS = 'https://www.fiverr.com/magicfind/build-a-fast-modern-website-with-next-js-and-react';
const FIVERR_SAAS = 'https://www.fiverr.com/magicfind/build-a-saas-website-and-landing-page-that-converts-signups';

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Website Development Services — JaysMoneyGuides',
  description:
    'Website development services by Jay Lopez: landing pages, small-business websites, Shopify and WooCommerce stores, Next.js sites, and SaaS websites and landing pages.',
  url: PAGE_URL,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website Development Services',
  serviceType: 'Website development',
  description:
    'Landing pages, small-business websites, Shopify and WooCommerce stores, fast Next.js websites, and SaaS websites and landing pages, built by Jay Lopez.',
  url: PAGE_URL,
  provider: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  offers: [
    {
      '@type': 'Offer',
      name: 'High-converting landing page',
      price: '100',
      priceCurrency: 'USD',
      url: STRIPE_LANDING_PAGE,
    },
    {
      '@type': 'AggregateOffer',
      name: 'Business website packages (WordPress, Shopify, Next.js)',
      lowPrice: '80',
      highPrice: '500',
      priceCurrency: 'USD',
      url: FIVERR_WORDPRESS_SHOPIFY,
    },
    {
      '@type': 'AggregateOffer',
      name: 'SaaS website and landing page packages',
      lowPrice: '200',
      highPrice: '1200',
      priceCurrency: 'USD',
      url: FIVERR_SAAS,
    },
  ],
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Website Development Services', item: PAGE_URL },
  ],
};

const BUILDS = [
  {
    icon: MousePointerClick,
    title: 'Landing pages',
    description:
      'One page, one job: turn visitors into signups, calls, or sales. Built around your offer, fast on phones, ready to share.',
  },
  {
    icon: LayoutTemplate,
    title: 'Small-business websites',
    description:
      'The pages a real business needs — home, services, about, contact — clean, credible, and easy for customers to use.',
  },
  {
    icon: Store,
    title: 'Shopify & WooCommerce stores',
    description:
      'Online stores set up to actually sell: products, checkout, and the basics configured so you can take orders.',
  },
  {
    icon: Gauge,
    title: 'Fast Next.js sites',
    description:
      'Modern sites on the same stack this website runs on — quick loads, clean structure, built to grow with you.',
  },
  {
    icon: Layers,
    title: 'Full Stack Services',
    description:
      'Complete web applications — the pages your visitors see, the server logic behind them, and the database underneath — planned and built as one system.',
  },
  {
    icon: Rocket,
    title: 'SaaS websites & landing pages',
    description:
      'Marketing sites and landing pages for software products, designed to turn visitors into signups.',
  },
];

const PROCESS = [
  {
    icon: MessageSquare,
    title: '1. Reach out',
    description:
      'Tell me what you are building through the contact page, Fiverr, or the $100 landing page checkout — whichever fits.',
  },
  {
    icon: ClipboardList,
    title: '2. Options and a price first',
    description:
      'I reply with honest options and a clear price before any work starts. No surprises, no pressure to say yes.',
  },
  {
    icon: Hammer,
    title: '3. Build',
    description:
      'I build your site and keep you posted as it comes together, with revision rounds included per your package.',
  },
  {
    icon: LaunchIcon,
    title: '4. Launch',
    description:
      'Your site goes live on your own domain, in your name — you own it outright, and I show you how to update it.',
  },
];

const FAQS = [
  {
    q: 'How long does a website take?',
    a: 'It depends on the scope, and your timeline is confirmed in writing before any work starts — you will never pay first and wonder later. A landing page is the simplest and fastest build; multi-page business sites and SaaS builds take longer, and the exact timeline comes with your options and price.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'The basics: what the site is for, who it should reach, and any text, photos, or a logo you already have. Examples of sites you like help too. If you do not have content yet, say so when you reach out and we will plan around it.',
  },
  {
    q: 'Do I get revisions?',
    a: 'Yes — revision rounds are included as described in each package. We confirm the scope up front so you know exactly what is covered, and if you ask for something beyond the agreed scope, you get a price for it first before I do the extra work.',
  },
  {
    q: 'How do payments work?',
    a: 'The $100 landing page is paid through a secure Stripe checkout. The website and SaaS packages run through Fiverr, so your payment is held by the platform and only released when the work is delivered — you are never wiring money on a promise.',
  },
  {
    q: 'Do I own my website?',
    a: 'Yes. Your domain, hosting, and site stay in your name — you own everything outright. If you do not have a domain or hosting yet, I will point you to the same beginner-friendly options I recommend across this site.',
  },
  {
    q: 'What if I am not sure what I need?',
    a: 'That is normal, and it is free to ask. Reach out through the contact page, tell me what you are trying to do, and I will reply with honest options and a price first. If I am not the right fit for your project, I will say so.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function WebDevelopmentServicesPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={faqSchema} />
      <JsonLd data={personSchema()} />

      <div className="bg-[#101827] min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="mb-12 animate-slideUp">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/25 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-300 mb-4">
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Services — by Jay Lopez
                </div>
                <h1 className="page-title font-extrabold tracking-tight text-white mb-5">
                  Website Development Services
                </h1>
                <p className="lead-intro max-w-3xl">
                  I build the sites — including this one. If you need a landing page, a website for
                  your business, an online store, or a SaaS site, here is exactly what I build, what
                  it costs, and how working with me goes. Options and a price first, before any work
                  starts. This page is for small businesses, creators, and founders who need a real
                  site without agency prices or agency runaround — and the site you are reading is
                  one I designed, built, and run myself, so it doubles as the portfolio. The range
                  runs from a quick landing page to High End Website Services: full stack builds
                  with a Next.js front end, a Node.js back end, and a Postgres database.
                </p>
                <ul className="flex flex-wrap gap-2 mt-6" aria-label="The stack I build with">
                  <li className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-bold text-slate-200">Next.js</li>
                  <li className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-bold text-slate-200">Node.js</li>
                  <li className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-bold text-slate-200">Postgres</li>
                  <li className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">Full Stack Services</li>
                </ul>
              </div>
              <figure className="relative">
                <div className="absolute -inset-1 rounded-[1.7rem] bg-gradient-to-br from-violet-500/40 via-transparent to-emerald-500/30 blur-md" aria-hidden="true" />
                <img
                  src="/images/web-dev-laptop.webp"
                  alt="A developer building a website on a laptop, with code and the website's pages on screen"
                  width={1280}
                  height={853}
                  loading="eager"
                  decoding="async"
                  className="relative w-full h-auto rounded-3xl border border-slate-700/70 shadow-2xl shadow-black/50"
                />
              </figure>
            </div>
          </header>

          {/* WebSales banner — the dedicated services site */}
          <section aria-labelledby="websales-heading" className="reveal rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 p-6 sm:p-8 shadow-xl shadow-black/30 mb-14">
            <h2 id="websales-heading" className="font-black text-white text-xl sm:text-2xl mb-2">
              Packages, live pricing and booking — all on WebSales
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-5">
              My dedicated services site has every package with live pricing, a booking
              calendar for a free intro call, and direct checkout.
            </p>
            <a
              href={WEBSALES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-slate-950 font-bold px-5 py-2.5 text-sm hover:bg-emerald-400 transition-colors"
            >
              Visit WebSales <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </section>

          {/* What I build */}
          <section aria-labelledby="builds-heading" className="page-section reveal mb-14">
            <h2 id="builds-heading" className="text-2xl sm:text-3xl font-black text-white mb-6">
              What I build
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 reveal-children">
              {BUILDS.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="group relative flex flex-col bg-gradient-to-b from-slate-900 to-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-5 h-5 text-violet-300" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-black text-white leading-snug mb-1.5">{title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
                </article>
              ))}
              <article className="flex flex-col justify-center bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/30 border border-violet-500/20 rounded-2xl p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10">
                <h3 className="text-base font-black text-white leading-snug mb-1.5">Something else?</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  If your project does not fit a box below, ask. You will get an honest answer and
                  a price before anything starts.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-4 py-2 text-xs hover:text-white hover:border-slate-600 transition-colors w-fit"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Ask about a custom build
                </Link>
              </article>
            </div>
          </section>

          {/* The stack — High End Website Services */}
          <section aria-labelledby="stack-heading" className="page-section reveal mb-14">
            <h2 id="stack-heading" className="text-2xl sm:text-3xl font-black text-white mb-2">
              High End Website Services, built full stack
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-6 max-w-3xl leading-relaxed">
              When a project needs more than pages — accounts, dashboards, payments, data — my
              Full Stack Services cover the whole system, not just the part visitors see: design,
              front end, back end and database, built to work together and handed over in your
              name. Not sure whether your project needs the full stack? Ask — you will get an
              honest answer and a price first.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 reveal-children">
              <article className="group relative flex flex-col bg-gradient-to-b from-slate-900 to-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                  <AppWindow className="w-5 h-5 text-violet-300" aria-hidden="true" />
                </div>
                <h3 className="text-base font-black text-white leading-snug mb-1.5">Next.js — the front end</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Fast, modern pages and interfaces your visitors actually use — the same
                  framework this website runs on.
                </p>
              </article>
              <article className="group relative flex flex-col bg-gradient-to-b from-slate-900 to-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                  <Server className="w-5 h-5 text-violet-300" aria-hidden="true" />
                </div>
                <h3 className="text-base font-black text-white leading-snug mb-1.5">Node.js — the back end</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  The server logic, APIs and integrations behind the pages — the part that makes
                  a site actually do things.
                </p>
              </article>
              <article className="group relative flex flex-col bg-gradient-to-b from-slate-900 to-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                  <Database className="w-5 h-5 text-violet-300" aria-hidden="true" />
                </div>
                <h3 className="text-base font-black text-white leading-snug mb-1.5">Postgres — the database</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Structured, reliable storage for users, orders, content and everything your
                  site needs to remember.
                </p>
              </article>
            </div>
          </section>

          {/* Offers */}
          <section aria-labelledby="offers-heading" className="page-section reveal mb-14">
            <h2 id="offers-heading" className="text-2xl sm:text-3xl font-black text-white mb-2">
              The offers, with real prices
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-6 max-w-3xl leading-relaxed">
              No "book a call to find out." These are the actual prices and the actual places to
              get them.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 reveal-children">
              {/* Landing page — the lowest-priced offer gets the periodic shake
                  (animate-wiggle-notice: a brief shake near the end of each 5s
                  cycle, paused on hover, disabled for reduced-motion). */}
              <article className="animate-wiggle-notice relative flex flex-col rounded-2xl border border-emerald-400/40 bg-gradient-to-b from-emerald-500/[0.08] via-slate-900 to-slate-900 p-6 shadow-xl shadow-emerald-500/10 transition-shadow duration-300 hover:shadow-2xl hover:shadow-emerald-500/25">
                <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Flat price
                </span>
                <h3 className="text-lg font-black text-white leading-snug mb-1">Landing Page</h3>
                <p className="text-4xl font-black text-emerald-400 leading-none mt-2">
                  $100 <span className="text-sm font-bold text-slate-400">flat</span>
                </p>
                <p className="text-sm text-slate-400 leading-relaxed mt-3 flex-1">
                  A high-converting landing page built around one offer and one goal — a launch, a
                  signup, a product. Mobile-friendly and ready to share when it is done.
                </p>
                <a
                  href={STRIPE_LANDING_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 text-slate-950 font-bold px-5 py-2.5 text-sm hover:bg-emerald-400 transition-colors"
                >
                  Get the $100 landing page <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>

              {/* Business websites */}
              <article className="flex flex-col bg-gradient-to-b from-slate-900 to-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/15">
                <h3 className="text-lg font-black text-white leading-snug mb-1">Business Websites</h3>
                <p className="text-4xl font-black text-white leading-none mt-2">
                  $80<span className="text-slate-500 mx-1">/</span>$200<span className="text-slate-500 mx-1">/</span>$500
                </p>
                <p className="text-xs text-slate-500 font-medium mt-1.5">Three packages on Fiverr — pick by scope</p>
                <p className="text-sm text-slate-400 leading-relaxed mt-3 flex-1">
                  A full website for your business or store: WordPress or Shopify if you want to
                  edit it yourself, or a fast Next.js site if you want modern speed.
                </p>
                <a
                  href={FIVERR_WORDPRESS_SHOPIFY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-violet-500 text-white font-bold px-5 py-2.5 text-sm hover:bg-violet-400 transition-colors"
                >
                  See website packages on Fiverr <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={FIVERR_NEXTJS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-5 py-2.5 text-sm hover:text-white hover:border-slate-600 transition-colors"
                >
                  Prefer Next.js? See those packages
                </a>
              </article>

              {/* SaaS & custom */}
              <article className="flex flex-col bg-gradient-to-b from-slate-900 to-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/15">
                <h3 className="text-lg font-black text-white leading-snug mb-1">SaaS &amp; Custom Builds</h3>
                <p className="text-4xl font-black text-white leading-none mt-2">
                  $200<span className="text-slate-500 mx-1">/</span>$500<span className="text-slate-500 mx-1">/</span>$1,200
                </p>
                <p className="text-xs text-slate-500 font-medium mt-1.5">Three packages on Fiverr — pick by scope</p>
                <p className="text-sm text-slate-400 leading-relaxed mt-3 flex-1">
                  A SaaS website and landing page built to convert signups, or a custom build scoped
                  around what your product actually needs.
                </p>
                <a
                  href={FIVERR_SAAS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-violet-500 text-white font-bold px-5 py-2.5 text-sm hover:bg-violet-400 transition-colors"
                >
                  See SaaS packages on Fiverr <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            </div>

            <p className="text-sm text-slate-500 mt-5">
              Not sure which one fits?{' '}
              <Link href="/contact" className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors">
                Ask me first
              </Link>{' '}
              — I will reply with options and a price before any work starts.
            </p>
          </section>

          {/* Process */}
          <section aria-labelledby="process-heading" className="page-section reveal mb-14">
            <h2 id="process-heading" className="text-2xl sm:text-3xl font-black text-white mb-6">
              How it works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal-children">
              {PROCESS.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="group flex flex-col bg-gradient-to-b from-slate-900 to-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/10"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-black text-white leading-snug mb-1.5">{title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq-heading" className="page-section reveal mb-14">
            <h2 id="faq-heading" className="text-2xl sm:text-3xl font-black text-white mb-6">
              Questions, answered straight
            </h2>
            <div className="space-y-3">
              {FAQS.map((f) => (
                <details
                  key={f.q}
                  className="group bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 open:border-slate-600 transition-colors duration-300 hover:border-slate-600"
                >
                  <summary className="cursor-pointer text-sm sm:text-base font-bold text-white leading-snug">
                    {f.q}
                  </summary>
                  <p className="text-sm text-slate-400 leading-relaxed mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Final CTA */}
          <section className="reveal rounded-2xl border border-violet-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/30 p-6 sm:p-8 shadow-xl shadow-black/30">
            <h2 className="font-black text-white text-xl sm:text-2xl mb-2">
              Ready when you are.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-5">
              Start with the flat $100 landing page, pick a package on Fiverr, or just ask — every
              route starts with options and a price, never a surprise bill.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={STRIPE_LANDING_PAGE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-slate-950 font-bold px-5 py-2.5 text-sm hover:bg-emerald-400 transition-colors"
              >
                Get the $100 landing page <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-5 py-2.5 text-sm hover:text-white hover:border-slate-600 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Contact me about a site
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
