import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FIVERR_GIGS,
  FIVERR_SELLER_URL,
  funnelsForGig,
  formatUsd,
} from '@/lib/fiverr-funnels';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import { ArrowRight, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hire Jay on Fiverr — Websites, SaaS Pages & Social Media',
  description:
    'Work with Jay Lopez directly on Fiverr: Next.js websites, SaaS pages, WordPress & Shopify builds and social media management. Packages from $80.',
  alternates: { canonical: `${SITE}/fiverr` },
    robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    url: `${SITE}/fiverr`,
    title: `Hire Jay on Fiverr | ${SITE_NAME}`,
    description:
      'Jay Lopez\u2019s four Fiverr services: Next.js websites, SaaS landing pages, WordPress & Shopify sites, and social media management — with packages and honest scope notes.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'Hire Jay Lopez on Fiverr' }],
  },
};

const hubSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Hire Jay on Fiverr — JaysMoneyGuides',
  description:
    'The four services Jay Lopez sells on Fiverr: Next.js website development, SaaS websites and landing pages, social media management, and WordPress & Shopify websites.',
  url: `${SITE}/fiverr`,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
  hasPart: FIVERR_GIGS.map((g) => ({
    '@type': 'Service',
    name: g.name,
    url: g.url,
    provider: { '@type': 'Person', name: 'Jay Lopez' },
  })),
};

const hubBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Hire Jay on Fiverr', item: `${SITE}/fiverr` },
  ],
};

const BTN_PRIMARY =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-6 py-3.5 text-base transition-colors min-h-[52px]';
const BTN_PRIMARY_SM =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-4 py-3 text-sm transition-colors min-h-[46px]';

export default function FiverrHubPage() {
  return (
    <>
      <JsonLd data={hubSchema} />
      <JsonLd data={hubBreadcrumb} />
      <JsonLd data={personSchema()} />

      <div className="bg-white min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

          <header className="mb-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0F766E] mb-3">
              Work With Me
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#101827] leading-tight mb-5">
              Hire Jay on Fiverr
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mb-6">
              Everything on this site teaches you to build it yourself. If you would rather have it
              built for you, these are the four services I sell on Fiverr — the same work I write
              about here, done for your business instead: websites, SaaS pages, stores and social
              media. Ordering, payment and support all run through Fiverr, so every order carries
              Fiverr&rsquo;s buyer protection.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={FIVERR_SELLER_URL} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
                See my Fiverr profile
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/guides"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C9D4E4] hover:border-[#2B66D6] text-[#172033] hover:text-[#2B66D6] font-bold px-6 py-3.5 text-base transition-colors min-h-[52px] bg-white"
              >
                Or learn it free in the guides
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </header>

          {/* One card per gig */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
            {FIVERR_GIGS.map((gig) => (
              <article
                key={gig.slug}
                className="bg-[#F6F8FB] border border-[#E9EEF4] rounded-2xl p-6 flex flex-col"
              >
                <h2 className="text-xl font-extrabold text-[#101827] leading-snug mb-2">{gig.name}</h2>
                <p className="text-sm font-semibold text-[#0F766E] mb-3">{gig.tagline}</p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">{gig.intro}</p>
                <ul className="space-y-2 mb-6">
                  {gig.packages.map((tier) => (
                    <li key={tier.label} className="flex items-center justify-between bg-white border border-[#E9EEF4] rounded-xl px-4 py-2.5">
                      <span className="text-sm font-semibold text-slate-600">{tier.label} package</span>
                      <span className="text-base font-extrabold text-[#101827]">{formatUsd(tier.price)}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-500 leading-relaxed mb-5">
                  Each tier&rsquo;s exact inclusions, delivery time and revisions are listed on the
                  gig page — that is the page you order from.
                </p>
                <div className="mt-auto flex flex-col sm:flex-row gap-3">
                  <a href={gig.url} target="_blank" rel="noopener noreferrer" className={`${BTN_PRIMARY_SM} flex-1`}>
                    See packages on Fiverr
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`#${gig.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C9D4E4] hover:border-[#2B66D6] text-[#172033] hover:text-[#2B66D6] font-bold px-4 py-3 text-sm transition-colors min-h-[46px] bg-white"
                  >
                    See its 10 service pages
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* All 40 angle pages, grouped by gig */}
          {FIVERR_GIGS.map((gig) => (
            <section key={gig.slug} id={gig.slug} aria-label={`${gig.name} service pages`} className="mb-12 scroll-mt-24">
              <h2 className="text-2xl font-extrabold text-[#101827] mb-2">{gig.name}</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5 max-w-3xl">
                Ten focused pages, one per job people hire this gig for. Find the one that matches
                your situation — each explains the problem, what you get, the packages and the
                honest answers.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {funnelsForGig(gig.slug).map((f) => (
                  <li key={f.angleSlug}>
                    <Link
                      href={`/fiverr/${f.gigSlug}/${f.angleSlug}`}
                      className="group flex items-start gap-3 bg-white border border-[#E9EEF4] hover:border-[#2B66D6]/50 rounded-xl p-4 transition-all hover:-translate-y-0.5 shadow-sm h-full"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <span className="block text-sm font-semibold text-[#172033] group-hover:text-[#2B66D6] leading-snug transition-colors">
                          {f.headline}
                        </span>
                        <span className="mt-1 flex items-center gap-1 text-xs text-slate-500 group-hover:text-[#2B66D6] transition-colors font-medium">
                          See this service
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* How ordering works */}
          <section aria-label="How ordering works" className="bg-[#101827] rounded-2xl p-6 sm:p-8 text-center mb-10">
            <ShieldCheck className="w-6 h-6 text-[#2BD9C7] mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-xl font-extrabold text-white mb-3">How ordering works</h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto mb-6">
              Pick a service, check the packages on Fiverr, and order there — or message me on
              Fiverr first if you are not sure which tier fits. Payment, delivery, revisions and
              support all stay inside Fiverr, and I never take payment for these services anywhere
              else. Not sure whether to hire it out or learn it? The{' '}
              <Link href="/guides" className="text-white underline underline-offset-2">free guides</Link>{' '}
              are the same knowledge, written down.
            </p>
            <a href={FIVERR_SELLER_URL} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
              Go to my Fiverr profile
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </section>

          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
