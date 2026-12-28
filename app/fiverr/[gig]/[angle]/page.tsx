import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FIVERR_FUNNELS,
  getFiverrFunnel,
  getGigBySlug,
  siblingFunnels,
  formatUsd,
  type FiverrFunnel,
  type FiverrGig,
} from '@/lib/fiverr-funnels';
import { getPostBySlug } from '@/lib/posts';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { SITE, SITE_NAME, faqSchema } from '@/lib/seo';
import {
  CheckCircle2, ChevronRight, Home, ArrowRight, ExternalLink, ShieldCheck,
} from 'lucide-react';

export const dynamicParams = false;

export async function generateStaticParams() {
  return FIVERR_FUNNELS.map((f) => ({ gig: f.gigSlug, angle: f.angleSlug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ gig: string; angle: string }> }
): Promise<Metadata> {
  const { gig, angle } = await params;
  const funnel = getFiverrFunnel(gig, angle);
  const gigData = getGigBySlug(gig);
  if (!funnel || !gigData) return {};
  const url = `${SITE}/fiverr/${gig}/${angle}`;
  return {
    title: funnel.metaTitle,
    description: funnel.metaDescription,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'website',
      url,
      title: `${funnel.metaTitle} | ${SITE_NAME}`,
      description: funnel.metaDescription,
      images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: funnel.metaTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${funnel.metaTitle} | ${SITE_NAME}`,
      description: funnel.metaDescription,
      images: [`${SITE}/jay-affiliate-marketing-guides-hero.webp`],
    },
  };
}

function webPageSchema(funnel: FiverrFunnel, gig: FiverrGig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: funnel.metaTitle,
    description: funnel.metaDescription,
    url: `${SITE}/fiverr/${funnel.gigSlug}/${funnel.angleSlug}`,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE },
    author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
    about: { '@type': 'Service', name: gig.name, provider: { '@type': 'Person', name: 'Jay Lopez' } },
    inLanguage: 'en-US',
  };
}

function breadcrumbSchemaFor(funnel: FiverrFunnel, gig: FiverrGig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Hire Jay on Fiverr', item: `${SITE}/fiverr` },
      { '@type': 'ListItem', position: 3, name: funnel.headline, item: `${SITE}/fiverr/${funnel.gigSlug}/${funnel.angleSlug}` },
    ],
  };
}

function serviceSchema(gig: FiverrGig) {
  const prices = gig.packages.map((p) => p.price);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: gig.name,
    description: gig.intro,
    provider: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
    url: gig.url,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: gig.packages.length,
    },
  };
}

const NOTE =
  'Ordering, payment and support for these services run through Fiverr — that is where the packages, delivery and revisions are handled, with Fiverr\u2019s buyer protection on every order.';

const BTN_PRIMARY =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-6 py-3.5 text-base transition-colors min-h-[52px]';
const BTN_SECONDARY =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-[#C9D4E4] hover:border-[#2B66D6] text-[#172033] hover:text-[#2B66D6] font-bold px-6 py-3.5 text-base transition-colors min-h-[52px] bg-white';

function CtaPair({ gig }: { gig: FiverrGig }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <a href={gig.url} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
        See packages on Fiverr
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
      </a>
      <Link href="/fiverr" className={BTN_SECONDARY}>
        See my other Fiverr services
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

export default async function FiverrFunnelPage(
  { params }: { params: Promise<{ gig: string; angle: string }> }
) {
  const { gig: gigSlug, angle } = await params;
  const funnel = getFiverrFunnel(gigSlug, angle);
  const gig = getGigBySlug(gigSlug);
  if (!funnel || !gig) notFound();

  const fromPrice = Math.min(...gig.packages.map((p) => p.price));
  const siblings = siblingFunnels(funnel);
  const relatedPosts = (
    await Promise.all(funnel.relatedGuides.map((s) => getPostBySlug(s)))
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd data={webPageSchema(funnel, gig)} />
      <JsonLd data={breadcrumbSchemaFor(funnel, gig)} />
      <JsonLd data={serviceSchema(gig)} />
      {funnel.faqs.length >= 2 && <JsonLd data={faqSchema(funnel.faqs)} />}

      <div className="bg-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
              <li>
                <Link href="/" className="hover:text-[#172033] transition-colors flex items-center gap-1">
                  <Home className="w-3 h-3" aria-hidden="true" />
                  Home
                </Link>
              </li>
              <li aria-hidden><ChevronRight className="w-3 h-3 text-slate-300" /></li>
              <li>
                <Link href="/fiverr" className="hover:text-[#172033] transition-colors">Hire Jay on Fiverr</Link>
              </li>
              <li aria-hidden><ChevronRight className="w-3 h-3 text-slate-300" /></li>
              <li className="text-slate-700">{gig.shortName}</li>
            </ol>
          </nav>

          {/* Hero */}
          <header className="mb-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0F766E] mb-3">
              {gig.name} — on Fiverr
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] leading-tight mb-5">
              {funnel.headline}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
              {funnel.subhead}
            </p>
            <CtaPair gig={gig} />
            <p className="text-xs text-slate-500 mt-3">
              Packages from {formatUsd(fromPrice)} · {NOTE}
            </p>
          </header>

          {/* The problem */}
          <section aria-label={funnel.problemHeading} className="mb-10">
            <h2 className="text-xl font-extrabold text-[#101827] mb-4">{funnel.problemHeading}</h2>
            {funnel.problem.map((p) => (
              <p key={p.slice(0, 32)} className="text-base text-slate-600 leading-relaxed mb-4">{p}</p>
            ))}
          </section>

          {/* What you get */}
          <section aria-label="What you get" className="mb-10 bg-[#F6F8FB] border border-[#E9EEF4] rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-[#101827] mb-3">What you get</h2>
            <p className="text-base text-slate-600 leading-relaxed mb-5">{gig.intro}</p>
            <ul className="space-y-3">
              {funnel.deliverables.map((d) => (
                <li key={d.slice(0, 32)} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-600 leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* How it works */}
          <section aria-label="How it works" className="mb-10">
            <h2 className="text-xl font-extrabold text-[#101827] mb-4">How it works</h2>
            <ol className="space-y-4">
              {gig.steps.map((step, i) => (
                <li key={step.title} className="bg-white border border-[#E9EEF4] rounded-2xl p-5 shadow-sm">
                  <h3 className="text-base font-bold text-[#101827] mb-1.5">
                    <span className="text-[#2B66D6] mr-2">{i + 1}.</span>{step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Packages */}
          <section aria-label={`${gig.name} packages`} className="mb-10 bg-[#F6F8FB] border border-[#E9EEF4] rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-[#101827] mb-2">Packages</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Three tiers on Fiverr. Each tier&rsquo;s exact inclusions, delivery time and revision
              count are listed on the gig page itself — that is the page you order from, so what
              you see there is exactly what you get.
            </p>
            <div className="grid gap-4 sm:grid-cols-3 mb-6">
              {gig.packages.map((tier) => (
                <div key={tier.label} className="bg-white border border-[#E9EEF4] rounded-2xl p-5 text-center">
                  <p className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-2">{tier.label}</p>
                  <p className="text-3xl font-extrabold text-[#101827]">{formatUsd(tier.price)}</p>
                  <p className="text-xs text-slate-500 mt-2">Full inclusions on the Fiverr gig page</p>
                </div>
              ))}
            </div>
            <CtaPair gig={gig} />
          </section>

          {/* FAQ */}
          <section aria-label="Frequently asked questions" className="mb-10">
            <h2 className="text-xl font-extrabold text-[#101827] mb-4">Frequently asked questions</h2>
            <div className="space-y-4">
              {funnel.faqs.map((f) => (
                <div key={f.question} className="bg-white border border-[#E9EEF4] rounded-2xl p-5 shadow-sm">
                  <h3 className="text-base font-bold text-[#101827] mb-1.5">{f.question}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Final CTA */}
          <section aria-label={`Hire Jay for ${gig.name}`} className="mb-12 bg-[#101827] rounded-2xl p-6 sm:p-8 text-center">
            <ShieldCheck className="w-6 h-6 text-[#2BD9C7] mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-xl font-extrabold text-white mb-3">Ready when you are</h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl mx-auto mb-6">{NOTE}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={gig.url} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
                See packages on Fiverr
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/fiverr"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 hover:border-white/60 hover:bg-white/5 text-white font-bold px-6 py-3.5 text-base transition-colors min-h-[52px]"
              >
                See my other Fiverr services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* Sibling funnels */}
          {siblings.length > 0 && (
            <aside aria-label={`More ${gig.shortName} pages`} className="mb-10">
              <h2 className="text-xl font-extrabold text-[#101827] mb-5">More ways I can help with {gig.shortName.toLowerCase()}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siblings.map((s) => (
                  <Link
                    key={s.angleSlug}
                    href={`/fiverr/${s.gigSlug}/${s.angleSlug}`}
                    className="group block bg-white border border-[#E9EEF4] hover:border-[#2B66D6]/50 rounded-xl p-4 transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <p className="text-sm font-semibold text-[#172033] group-hover:text-[#2B66D6] leading-snug transition-colors mb-2">
                      {s.headline}
                    </p>
                    <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-[#2B66D6] transition-colors font-medium">
                      See this service
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </aside>
          )}

          {/* Related guides */}
          {relatedPosts.length > 0 && (
            <aside aria-label="Related guides" className="mb-4">
              <h2 className="text-xl font-extrabold text-[#101827] mb-5">Learn it yourself: related free guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedPosts.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/guide/${r.slug}`}
                    className="group block bg-[#F6F8FB] border border-[#E9EEF4] hover:border-[#2B66D6]/50 rounded-xl p-4 transition-all hover:-translate-y-0.5"
                  >
                    <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-2 text-[#0F766E] bg-[#0F766E]/10 border-[#0F766E]/25">
                      {r.category}
                    </span>
                    <p className="text-sm font-semibold text-[#172033] group-hover:text-[#2B66D6] leading-snug line-clamp-2 transition-colors mb-2">
                      {r.title}
                    </p>
                    <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-[#2B66D6] transition-colors font-medium">
                      Read the free guide
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </aside>
          )}

          <footer className="border-t border-[#E9EEF4] pt-6 mt-10">
            <p className="text-xs text-slate-500 leading-relaxed">
              Prefer to compare everything first?{' '}
              <Link href="/fiverr" className="text-[#2B66D6] hover:text-[#1F54B8] underline underline-offset-2">
                See all four Fiverr services on one page
              </Link>
              .
            </p>
          </footer>

          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
