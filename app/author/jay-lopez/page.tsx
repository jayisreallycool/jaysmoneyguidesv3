import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BarChart3, BookOpen, Mail, Palette, Youtube } from 'lucide-react';
import { JsonLd } from '@/components/server/JsonLd';
import { SITE, SITE_NAME, organizationSchema, personSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: `Jay Lopez — Author & Founder of ${SITE_NAME}`,
  description:
    'Jay Lopez writes JaysMoneyGuides and builds its projects in public: 22 ebooks (2 free), 20 coloring books, games, and 6 pre-launch stores — with the real, dated numbers published on the My Numbers page.',
  alternates: { canonical: `${SITE}/author/jay-lopez` },
  openGraph: {
    type: 'profile',
    siteName: SITE_NAME,
    url: `${SITE}/author/jay-lopez`,
    title: `Jay Lopez — Author & Founder of ${SITE_NAME}`,
    description:
      'The one person behind JaysMoneyGuides: building online-income projects from zero and publishing what actually happens, zeros included.',
    images: [{ url: `${SITE}/jay-lopez.jpg`, width: 150, height: 150, alt: 'Jay Lopez — author and founder of JaysMoneyGuides' }],
  },
  robots: { index: true, follow: true },
};

const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: `Jay Lopez — Author & Founder of ${SITE_NAME}`,
  url: `${SITE}/author/jay-lopez`,
  mainEntity: {
    '@type': 'Person',
    name: 'Jay Lopez',
    url: `${SITE}/author/jay-lopez`,
    image: `${SITE}/jay-lopez.jpg`,
    jobTitle: 'Author and founder, JaysMoneyGuides',
    email: 'jaysmoneyguides@zohomail.com',
    description:
      'Jay Lopez is the person behind JaysMoneyGuides. He builds online-income projects in public — 22 ebooks (2 free, $89 Everything Bundle), 20 coloring books (Circus Animals V1 and V2 live on Amazon at $13), games, and 6 pre-launch stores — and publishes the real, dated numbers, including the zeros.',
    sameAs: [
      'https://www.youtube.com/@Jaysmoneyguideschannel',
      'https://www.pinterest.com/Jaysmoneyguides/',
    ],
    worksFor: { '@type': 'Organization', name: SITE_NAME, url: SITE },
    knowsAbout: ['Affiliate Marketing', 'Search Engine Optimization', 'Blogging', 'E-Commerce', 'Dropshipping', 'Digital Products', 'Online Business'],
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE}/about` },
      { '@type': 'ListItem', position: 3, name: 'Jay Lopez', item: `${SITE}/author/jay-lopez` },
    ],
  },
};

const FACTS = [
  { value: '22', label: 'Ebooks — 2 free, $89 Everything Bundle' },
  { value: '20', label: 'Coloring books built; Circus V1 + V2 live at $13' },
  { value: '38K', label: 'Pinterest impressions, Nov 25–Dec 25, 2026' },
  { value: '47', label: 'Public YouTube videos (Dec 28, 2026)' },
  { value: '6', label: 'Pre-launch stores, checkout not open yet' },
  { value: '0', label: 'Gumroad sales across 41 products — for now' },
];

export default function AuthorPage() {
  return (
    <>
      <JsonLd data={profileSchema} />
      <JsonLd data={personSchema()} />
      <JsonLd data={organizationSchema()} />
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-300">Home</Link>
            {' / '}
            <Link href="/about" className="hover:text-slate-300">About</Link>
            {' / '}
            <span className="text-slate-200 font-medium" aria-current="page">Jay Lopez</span>
          </nav>

          <header className="flex flex-col sm:flex-row items-start gap-7">
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-2xl overflow-hidden border-2 border-emerald-500/30">
              <Image src="/jay-lopez.jpg" alt="Jay Lopez — author and founder of JaysMoneyGuides" fill priority sizes="(max-width: 640px) 96px, 128px" className="object-cover" />
            </div>
            <div>
              <p className="inline-flex rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4">
                Author &amp; founder
              </p>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">Jay Lopez</h1>
              <p className="text-slate-200 text-lg leading-relaxed max-w-2xl">
                I&apos;m Jay, in California, and JaysMoneyGuides is mine — one person, no
                anonymous content team and no ghost bylines. I build online-income projects
                in public and write the guides here. Some come straight from my own projects;
                where I haven&apos;t done something myself, I say so instead of inventing a
                result.
              </p>
            </div>
          </header>

          <section aria-label="Jay Lopez by the numbers" className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {FACTS.map(({ value, label }) => (
              <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                <p className="text-2xl font-black text-emerald-400 leading-none">{value}</p>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{label}</p>
              </div>
            ))}
          </section>

          <section className="mt-12 space-y-4 text-slate-300 leading-relaxed max-w-3xl">
            <h2 className="text-2xl font-black text-white">What I&apos;m actually building</h2>
            <p>
              The ebook library is 22 titles — 2 free, the rest sold individually and as the
              $89 Everything Bundle. The coloring-book series is 20 books built for Amazon
              KDP; Circus Animals Party Time V1 and V2 are live at $13 each, and a first KDP
              sale was reported on Dec 25, 2026, with the royalty still unconfirmed — so I
              don&apos;t claim a royalty figure I haven&apos;t seen.
            </p>
            <p>
              On the traffic side: Pinterest pins reached 38K impressions from Nov 25 to
              Dec 25, 2026, and my YouTube channel (@Jaysmoneyguideschannel) had 47 public
              videos on Dec 28, 2026 — including 22 remake Shorts — with 6 subscribers.
              Small audience, real output. The six niche stores are live as pre-launch
              showcases; checkout stays closed until supplier costs are verified.
            </p>
            <p>
              And the zeros, because they&apos;re part of the record: Gumroad shows 0 sales
              across 41 published products, and ClickBank shows 110 hops with $0 in
              commissions. A Freecash cashout of $8.50 was on its way in late December 2026.
              Every figure like these is dated and sourced on{' '}
              <Link href="/numbers" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">My Numbers</Link>,
              and how I write, review, and disclose affiliate links is spelled out in the{' '}
              <Link href="/editorial-policy" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">Editorial Policy</Link>.
            </p>
          </section>

          <section className="mt-12 grid gap-4 sm:grid-cols-2">
            {[
              { href: '/guides', icon: BookOpen, title: 'Read the guides', text: 'Free guides written under my name, with affiliate links disclosed on the page.' },
              { href: '/numbers', icon: BarChart3, title: 'See the real numbers', text: 'Sales, traffic, and audience — dated, sourced, zeros included.' },
              { href: '/coloring-books', icon: Palette, title: 'Coloring books', text: 'The 20-book kids series; Circus Animals V1 and V2 live on Amazon at $13.' },
              { href: 'https://www.youtube.com/@Jaysmoneyguideschannel', icon: Youtube, title: '@Jaysmoneyguideschannel', text: '47 public videos as of Dec 28, 2026, including 22 remake Shorts.', external: true },
            ].map(({ href, icon: Icon, title, text, external }) => {
              const cls = 'group rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-emerald-500/30 p-5 flex flex-col gap-2 transition-colors';
              const inner = (
                <>
                  <Icon className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                  <p className="font-black text-white text-sm">{title}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{text}</p>
                  <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                    Open <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </>
              );
              return external ? (
                <a key={title} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
              ) : (
                <Link key={title} href={href} className={cls}>{inner}</Link>
              );
            })}
          </section>

          <section className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h2 className="font-black text-white text-xl mb-2">Corrections and contact</h2>
            <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
              Spot an error, a stale price, or a claim that doesn&apos;t match the numbers
              page? Email me at{' '}
              <a href="mailto:jaysmoneyguides@zohomail.com" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
                jaysmoneyguides@zohomail.com
              </a>{' '}
              and I&apos;ll check it against the source and fix what&apos;s wrong.
            </p>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500 text-slate-950 font-bold px-5 py-2.5 text-sm hover:bg-emerald-400 transition-colors">
              <Mail className="w-4 h-4" aria-hidden="true" /> Contact Jay
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
