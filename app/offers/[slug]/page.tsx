import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ACTIVE_OFFERS, getOfferBySlug, offerCtaUrl, type Offer } from '@/lib/offers';
import { getPostBySlug } from '@/lib/posts';
import { JsonLd } from '@/components/server/JsonLd';
import { ProgramDeepDives } from '@/components/server/ProgramDeepDives';
import { OfferGallery } from '@/components/server/OfferGallery';
import { offerPrimaryImage } from '@/lib/offer-images';
import { AdUnit } from '@/components/client/AdUnit';
import { LandingCta } from '@/components/client/LandingCta';
import { SITE, SITE_NAME, faqSchema } from '@/lib/seo';
import {
  CheckCircle2, AlertTriangle, ChevronRight, Home,
  ArrowRight, ExternalLink, ShieldCheck,
} from 'lucide-react';

export const dynamicParams = false;

export async function generateStaticParams() {
  return ACTIVE_OFFERS.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const offer = getOfferBySlug(slug);
  if (!offer) return {};
  const url = `${SITE}/offers/${offer.slug}`;
  const description = `${offer.name}: ${offer.tagline} Honest overview, features, pricing and FAQs — with an affiliate disclosure.`;
  return {
    title: `${offer.name} — Honest Overview & Pricing`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: `${offer.name} — Honest Overview & Pricing | ${SITE_NAME}`,
      description,
      images: offerPrimaryImage(offer.slug) ? [{ url: `${SITE}${offerPrimaryImage(offer.slug)!.src}`, width: offerPrimaryImage(offer.slug)!.width, height: offerPrimaryImage(offer.slug)!.height, alt: offerPrimaryImage(offer.slug)!.alt }] : [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: `${offer.name} — ${SITE_NAME}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${offer.name} — Honest Overview & Pricing | ${SITE_NAME}`,
      description,
      images: [offerPrimaryImage(offer.slug) ? `${SITE}${offerPrimaryImage(offer.slug)!.src}` : `${SITE}/jay-affiliate-marketing-guides-hero.webp`],
    },
  };
}

function webPageSchema(offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${offer.name} — Honest Overview & Pricing`,
    description: offer.intro,
    url: `${SITE}/offers/${offer.slug}`,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE },
    author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
    inLanguage: 'en-US',
  };
}

function breadcrumbSchemaFor(offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Offers', item: `${SITE}/offers` },
      { '@type': 'ListItem', position: 3, name: offer.name, item: `${SITE}/offers/${offer.slug}` },
    ],
  };
}

function productSchema(offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: offer.name,
    description: offer.intro,
    category: offer.category,
    brand: { '@type': 'Brand', name: offer.vendor },
    ...(offerPrimaryImage(offer.slug) ? { image: `${SITE}${offerPrimaryImage(offer.slug)!.src}` } : {}),
    url: `${SITE}/offers/${offer.slug}`,
    offers: {
      '@type': 'Offer',
      url: offerCtaUrl(offer),
      availability: 'https://schema.org/InStock',
      ...(offer.priceUsd ? { price: offer.priceUsd.toFixed(2), priceCurrency: 'USD' } : {}),
    },
  };
}

const DISCLOSURE =
  'Affiliate disclosure: this page contains an affiliate link. If you buy through it, I may earn a commission at no extra cost to you. The price you pay is the same either way.';

export default async function OfferPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const offer = getOfferBySlug(slug);
  if (!offer) notFound();

  const relatedPosts = (
    await Promise.all(offer.relatedGuideSlugs.map((s) => getPostBySlug(s)))
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd data={webPageSchema(offer)} />
      <JsonLd data={breadcrumbSchemaFor(offer)} />
      <JsonLd data={productSchema(offer)} />
      {offer.faqs.length >= 2 && <JsonLd data={faqSchema(offer.faqs)} />}

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
                  <Home className="w-3 h-3" aria-hidden="true" />
                  Home
                </Link>
              </li>
              <li aria-hidden><ChevronRight className="w-3 h-3 text-slate-600" /></li>
              <li>
                <Link href="/offers" className="hover:text-white transition-colors">Offers</Link>
              </li>
              <li aria-hidden><ChevronRight className="w-3 h-3 text-slate-600" /></li>
              <li className="text-slate-300">{offer.name}</li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/25 mb-4">
              {offer.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
              {offer.name}
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-6">
              {offer.tagline}
            </p>

            {/* Disclosure near the top */}
            <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed mb-6">
              {DISCLOSURE}
            </p>

            <LandingCta
              hop={offer.hopLink}
              tid={offer.tidBase}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
            >
              See {offer.name} on the official site
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </LandingCta>
          </header>

          {/* Intro / value proposition */}
          <section aria-label={`What ${offer.name} is`} className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-3">What {offer.name} is</h2>
            <p className="text-base text-slate-300 leading-relaxed">{offer.intro}</p>
          </section>

          <OfferGallery slug={offer.slug} name={offer.name} />

          {/* Top CTA — expectation note + button repeated under the intro */}
          <section className="mb-10">
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              The button takes you to {offer.name}&rsquo;s official page. Look it over there,
              then use the order button on that page to check out through ClickBank — the
              that page shows the final price before you pay.
            </p>
            <LandingCta
              hop={offer.hopLink}
              tid={offer.tidBase}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
            >
              See {offer.name} on the official site
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </LandingCta>
          </section>

          {/* Features */}
          <section aria-label={`${offer.name} features`} className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-4">Features & benefits</h2>
            <ul className="space-y-3">
              {offer.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Honest notes */}
          <section aria-label={`Honest notes on ${offer.name}`} className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">The honest notes</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-emerald-400 mb-3">What is good</h3>
                <ul className="space-y-2.5">
                  {offer.honestNotes.advantages.map((a) => (
                    <li key={a} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-slate-300 leading-relaxed">{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-amber-400 mb-3">Worth knowing</h3>
                <ul className="space-y-2.5">
                  {offer.honestNotes.considerations.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-slate-300 leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section aria-label={`${offer.name} pricing`} className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-2">Pricing</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-1">{offer.priceText}.</p>
            <p className="text-sm text-slate-400 leading-relaxed">
              The button takes you to {offer.name}&rsquo;s official page. Look it over there,
              then use the order button on that page to check out through ClickBank — the
              that page shows the final price before you pay.
            </p>
          </section>

          {/* FAQ */}
          <section aria-label={`${offer.name} questions`} className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Frequently asked questions</h2>
            <div className="space-y-4">
              {offer.faqs.map((f) => (
                <div key={f.question} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">{f.question}</h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Buyer bonus (only rendered on offers that carry one) */}
          {offer.bonusText && (
            <section aria-label="Buyer bonus" className="mb-10 bg-amber-950/30 border border-amber-500/25 rounded-2xl p-6 text-center">
              <p className="text-sm sm:text-base text-amber-200 leading-relaxed max-w-xl mx-auto">
                <strong className="text-amber-300">My bonus:</strong> {offer.bonusText}
              </p>
            </section>
          )}

          {/* Final CTA with disclosure directly above it */}
          <section aria-label={`Get ${offer.name}`} className="mb-12 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6 text-center">
            <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto mb-3" aria-hidden="true" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl mx-auto mb-4">{DISCLOSURE}</p>
            <LandingCta
              hop={offer.hopLink}
              tid={offer.tidBase}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
            >
              See {offer.name} on the official site
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </LandingCta>
            <p className="text-xs text-slate-500 mt-3">{offer.priceText}</p>
          </section>

          {/* Funnel walkthrough */}
          <section aria-label={`${offer.name} funnel`} className="mb-10 text-center">
            <p className="text-sm text-slate-400 leading-relaxed mb-3">
              Prefer the quick, problem-first version of this page?
            </p>
            <Link
              href={`/funnel/${offer.slug}`}
              className="inline-flex items-center gap-2 text-sm text-emerald-300 hover:text-emerald-200 border border-emerald-500/40 hover:bg-emerald-500/10 font-bold rounded-xl px-4 py-2.5 transition-all"
            >
              See the {offer.name} funnel
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </section>

          {/* Related guides */}
          {relatedPosts.length > 0 && (
            <aside aria-label="Related guides" className="mb-4">
              <h2 className="text-xl font-extrabold text-white mb-5">Related guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedPosts.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/guide/${r.slug}`}
                    className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-all hover:-translate-y-0.5"
                  >
                    <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-2 text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                      {r.category}
                    </span>
                    <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug line-clamp-2 transition-colors mb-2">
                      {r.title}
                    </p>
                    <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
                      Read guide
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link
                  href="/offers"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 rounded-xl px-4 py-2.5 transition-all"
                >
                  All offers & programs
                </Link>
              </div>
            </aside>
          )}

          {/* Deep dives for this program */}
          <ProgramDeepDives programSlug={offer.slug} />

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
