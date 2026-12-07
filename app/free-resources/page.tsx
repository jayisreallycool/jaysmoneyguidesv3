import type { Metadata } from 'next';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { FreeGuideSignup } from '@/components/client/FreeGuideSignup';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import { BookOpen, Download, FileText, Youtube } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free Resources — Guides & Sample Chapters',
  description:
    'Free downloads from JaysMoneyGuides: First Dollar Online, the free 33-page field guide to earning your first dollar online, the complete Affiliate Marketing for Beginners ebook free in full, and a free sample chapter from the Faceless YouTube ebook.',
  alternates: { canonical: `${SITE}/free-resources` },
  openGraph: {
    type: 'website',
    url: `${SITE}/free-resources`,
    title: `Free Resources — ${SITE_NAME}`,
    description:
      'Free guides and sample chapters from JaysMoneyGuides — download them now, no purchase needed.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'JaysMoneyGuides Free Resources' }],
  },
};

// Only resources that exist as real files are listed here. Do not add a
// card without a working download behind it.
const RESOURCES = [
  {
    name: 'First Dollar Online',
    tagline: 'Your first $100 field guide',
    description:
      'A free 33-page field guide for total beginners: five realistic paths to a first dollar online, a self-assessment to help you pick just ONE, free tools only, and a 30-day starter calendar. No hype and no income promises — just the honest map.',
    format: 'PDF · 33 pages · Free',
    href: 'https://guide-vault-assets.vercel.app/first-dollar-online.pdf',
    icon: BookOpen,
  },
  {
    name: 'Affiliate Marketing for Beginners',
    tagline: 'Your first steps into profitable affiliate marketing',
    description:
      'The complete beginner\'s guide to affiliate marketing: how it works, finding your niche, choosing the right programs, building trust, and content that converts — plus a 30-day launch plan. This is the full book, not a sample — every chapter, free to download.',
    format: 'PDF · 22 pages · Free',
    href: '/downloads/affiliate-marketing-beginners.pdf',
    icon: BookOpen,
  },
  {
    name: 'Faceless YouTube — Sample Chapter',
    tagline: 'Try the ebook before anything else',
    description:
      'A free 7-page sample chapter from the Faceless YouTube ebook in The Guide Vault. Read the opening chapter, see how the guide is written, and decide for yourself whether the full book is worth it — no email needed for the sample.',
    format: 'PDF · 7 pages · Free sample',
    href: 'https://guide-vault-assets.vercel.app/faceless-youtube-sample.pdf',
    icon: Youtube,
  },
];

const freeResourcesSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Free Resources — JaysMoneyGuides',
  description:
    'Free downloadable guides and sample chapters from JaysMoneyGuides.',
  url: `${SITE}/free-resources`,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
  hasPart: RESOURCES.map((r) => ({
    '@type': 'WebPage',
    name: r.name,
    url: r.href,
  })),
};

const freeResourcesBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Free Resources', item: `${SITE}/free-resources` },
  ],
};

export default function FreeResourcesPage() {
  return (
    <>
      <JsonLd data={freeResourcesSchema} />
      <JsonLd data={freeResourcesBreadcrumb} />
      <JsonLd data={personSchema()} />

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="mb-8">
            <h1 className="page-title font-extrabold tracking-tight text-white mb-5">
              Free Resources
            </h1>
            <p className="lead-intro">
              Start here if you are new: every download on this page is genuinely free — real
              files, ready right now. First Dollar Online is the same field guide I give every
              new subscriber, Affiliate Marketing for Beginners is here in full — every chapter
              of the book, free — and the sample chapter lets you read the opening of my Faceless
              YouTube playbook before spending a cent on the full book in the bookstores.
              No hype and no income promises — just the honest map. Join the email list below
              if you want new free guides as they come out.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {RESOURCES.map((r) => (
              <article
                key={r.name}
                className="flex flex-col bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <r.icon className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white leading-snug">{r.name}</h2>
                    <p className="text-xs text-emerald-400 font-semibold mt-0.5">{r.tagline}</p>
                  </div>
                  <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    FREE
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed flex-1">{r.description}</p>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  {r.format}
                </p>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-5 py-3 rounded-xl text-sm transition-all shadow-lg shadow-emerald-500/20"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download free PDF
                </a>
              </article>
            ))}
          </div>

          {/* Email capture — new free guides go to the list first */}
          <section aria-labelledby="free-guides-email-heading" className="mt-10 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-emerald-950/20 border border-emerald-500/20 rounded-2xl p-6 sm:p-8">
            <h2 id="free-guides-email-heading" className="text-2xl sm:text-3xl font-black text-white leading-tight">
              Get new free guides by email
            </h2>
            <p className="text-base sm:text-lg text-slate-300 mt-3 mb-5 max-w-2xl leading-relaxed">
              More free resources are in the works. When a new one is published, subscribers hear
              about it first — join the list and it lands in your inbox.
            </p>
            <FreeGuideSignup />
          </section>
        </div>

        {/* Ad: horizontal unit after the content, before the footer */}
        <div className="bg-slate-950 px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <AdUnit kind="horizontal" />
          </div>
        </div>
      </div>
    </>
  );
}
