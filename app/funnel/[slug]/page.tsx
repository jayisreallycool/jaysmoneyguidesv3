import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FUNNELS, getFunnelBySlug, FUNNEL_TID, type FunnelPage } from '@/lib/funnels';
import { getOfferBySlug, type Offer } from '@/lib/offers';
import { getPostBySlug } from '@/lib/posts';
import { JsonLd } from '@/components/server/JsonLd';
import { ProgramDeepDives } from '@/components/server/ProgramDeepDives';
import { LandingCta } from '@/components/client/LandingCta';
import { AdUnit } from '@/components/client/AdUnit';
import { SITE, SITE_NAME, faqSchema } from '@/lib/seo';
import {
  CheckCircle2, AlertTriangle, ChevronRight, Home,
  ArrowRight, ExternalLink, ShieldCheck, Volume2, XCircle,
} from 'lucide-react';

export const dynamicParams = false;

export async function generateStaticParams() {
  return FUNNELS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const funnel = getFunnelBySlug(slug);
  if (!funnel) return {};
  const offer = getOfferBySlug(funnel.slug);
  if (!offer) return {};
  const url = `${SITE}/funnel/${funnel.slug}`;
  return {
    title: funnel.metaTitle,
    description: funnel.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: `${funnel.metaTitle} | ${SITE_NAME}`,
      description: funnel.metaDescription,
      images: [{ url: `${SITE}${funnel.image}`, alt: funnel.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${funnel.metaTitle} | ${SITE_NAME}`,
      description: funnel.metaDescription,
      images: [`${SITE}${funnel.image}`],
    },
  };
}

function webPageSchema(funnel: FunnelPage, offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: funnel.metaTitle,
    description: funnel.metaDescription,
    url: `${SITE}/funnel/${funnel.slug}`,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE },
    author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
    about: { '@type': 'Thing', name: offer.name },
    inLanguage: 'en-US',
  };
}

function breadcrumbSchemaFor(funnel: FunnelPage, offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Offers', item: `${SITE}/offers` },
      { '@type': 'ListItem', position: 3, name: `${offer.name} Funnel`, item: `${SITE}/funnel/${funnel.slug}` },
    ],
  };
}

function productSchema(funnel: FunnelPage, offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: offer.name,
    description: offer.intro,
    category: offer.category,
    brand: { '@type': 'Brand', name: offer.vendor },
    image: `${SITE}${funnel.image}`,
    url: `${SITE}/funnel/${funnel.slug}`,
    offers: {
      '@type': 'Offer',
      url: `${offer.hopLink}?tid=${FUNNEL_TID}`,
      availability: 'https://schema.org/InStock',
      ...(offer.priceUsd ? { price: offer.priceUsd.toFixed(2), priceCurrency: 'USD' } : {}),
    },
  };
}

const DISCLOSURE =
  'Affiliate disclosure: this page contains affiliate links. If you buy through them, I may earn a commission at no extra cost to you. The price you pay is the same either way.';

const CTA_CLASS =
  'inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors';

const PACK_URL =
  'https://www.jaysmoneyguides.com/game-promo-pack';
const VAULT_URL = 'https://the-guide-vault.vercel.app';

export default async function FunnelPageView(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const funnel = getFunnelBySlug(slug);
  if (!funnel) notFound();
  const offer = getOfferBySlug(funnel.slug);
  if (!offer) notFound();

  const relatedPosts = (
    await Promise.all(offer.relatedGuideSlugs.map((s) => getPostBySlug(s)))
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd data={webPageSchema(funnel, offer)} />
      <JsonLd data={breadcrumbSchemaFor(funnel, offer)} />
      <JsonLd data={productSchema(funnel, offer)} />
      {funnel.faqs.length >= 2 && <JsonLd data={faqSchema(funnel.faqs)} />}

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

          {/* Disclosure near the top */}
          <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed mb-8">
            {DISCLOSURE}
          </p>

          {/* Hero — problem headline, demo block, real product image, CTA 1 */}
          <header className="mb-10">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/25 mb-4">
              {offer.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-5">
              {funnel.headline}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              {funnel.subhead}
            </p>

            {/* Hear it first — demo block, above the product image and CTA 1 */}
            {funnel.demo && (
              <section
                aria-label={`Hear ${offer.name} before you decide`}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 mb-8"
              >
                <h2 className="flex items-center gap-2 text-xl font-extrabold text-white mb-3">
                  <Volume2 className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                  {funnel.demo.heading}
                </h2>
                {funnel.demo.samples.length > 0 ? (
                  <>
                    <p className="text-base text-slate-300 leading-relaxed mb-5">
                      {funnel.demo.intro}
                    </p>
                    <ul className="space-y-4">
                      {funnel.demo.samples.map((s) => (
                        <li
                          key={s.src}
                          className="bg-slate-950/60 border border-slate-800 rounded-xl p-4"
                        >
                          <p className="text-sm font-bold text-white mb-2">{s.label}</p>
                          <audio controls preload="none" src={s.src} className="w-full mb-2" />
                          <p className="text-xs text-slate-500 leading-relaxed">
                            &ldquo;{s.transcript}&rdquo;
                          </p>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="text-base text-slate-300 leading-relaxed">
                    {funnel.demo.pendingNote}
                  </p>
                )}
              </section>
            )}

            <figure className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-8 mb-8 text-center">
              {/* Official vendor product image, hosted locally — never hotlinked. */}
              <img
                src={funnel.image}
                alt={funnel.imageAlt}
                className="mx-auto max-h-80 w-auto max-w-full rounded-lg"
                loading="eager"
              />
              <figcaption className="text-xs text-slate-500 mt-4">
                {offer.name} — official product image from the vendor.
              </figcaption>
            </figure>
            <div className="text-center">
              <LandingCta hop={offer.hopLink} tid={FUNNEL_TID} className={CTA_CLASS}>
                See {offer.name} on the official site
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </LandingCta>
              <p className="text-xs text-slate-500 mt-3">{offer.priceText}</p>
            </div>
          </header>

          {/* The problem */}
          <section aria-label={funnel.problemHeading} className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">{funnel.problemHeading}</h2>
            {funnel.problem.map((p) => (
              <p key={p.slice(0, 32)} className="text-base text-slate-300 leading-relaxed mb-4">{p}</p>
            ))}
          </section>

          {/* What it is */}
          <section aria-label={`What ${offer.name} is`} className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-3">What {offer.name} is</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-5">{offer.intro}</p>
            <ul className="space-y-3">
              {offer.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* How it works */}
          <section aria-label={`How ${offer.name} works`} className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">How it works</h2>
            <ol className="space-y-4">
              {funnel.howItWorks.map((step, i) => (
                <li key={step.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">
                    <span className="text-emerald-400 mr-2">{i + 1}.</span>{step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Mid-page CTA band — CTA 2 */}
          <section aria-label={`Get ${offer.name}`} className="mb-10 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6 text-center">
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mx-auto mb-4">
              {offer.tagline}
            </p>
            <LandingCta hop={offer.hopLink} tid={FUNNEL_TID} className={CTA_CLASS}>
              See {offer.name} on the official site
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </LandingCta>
            <p className="text-xs text-slate-500 mt-3">{offer.priceText}</p>
          </section>

          {/* Who it is for / not for */}
          <section aria-label={`Who ${offer.name} is for`} className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Who {offer.name} is — and is not — for</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-emerald-400 mb-3">A good fit if you are</h3>
                <ul className="space-y-2.5">
                  {funnel.whoFor.map((a) => (
                    <li key={a.slice(0, 32)} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-slate-300 leading-relaxed">{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-amber-400 mb-3">Not for you if</h3>
                <ul className="space-y-2.5">
                  {funnel.whoNotFor.map((c) => (
                    <li key={c.slice(0, 32)} className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-slate-300 leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Honest notes */}
          <section aria-label={`Honest notes on ${offer.name}`} className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">The honest notes</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-emerald-400 mb-3">What is good</h3>
                <ul className="space-y-2.5">
                  {offer.honestNotes.advantages.map((a) => (
                    <li key={a.slice(0, 32)} className="flex items-start gap-2.5">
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
                    <li key={c.slice(0, 32)} className="flex items-start gap-2.5">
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
              then use the order button on that page to check out through ClickBank — that
              page shows the final price before you pay.
            </p>
          </section>

          {/* Buyer bonus (only rendered on offers that carry one) */}
          {offer.bonusText && (
            <section aria-label="Buyer bonus" className="mb-10 bg-amber-950/30 border border-amber-500/25 rounded-2xl p-6 text-center">
              <p className="text-sm sm:text-base text-amber-200 leading-relaxed max-w-xl mx-auto">
                <strong className="text-amber-300">My bonus:</strong> {offer.bonusText}
              </p>
            </section>
          )}

          {/* FAQ */}
          <section aria-label={`${offer.name} questions`} className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Frequently asked questions</h2>
            <div className="space-y-4">
              {funnel.faqs.map((f) => (
                <div key={f.question} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">{f.question}</h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Final CTA with disclosure directly above it — CTA 3 */}
          <section aria-label={`Get ${offer.name}`} className="mb-12 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6 text-center">
            <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto mb-3" aria-hidden="true" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl mx-auto mb-4">{DISCLOSURE}</p>
            <LandingCta hop={offer.hopLink} tid={FUNNEL_TID} className={CTA_CLASS}>
              See {offer.name} on the official site
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </LandingCta>
            <p className="text-xs text-slate-500 mt-3">{offer.priceText}</p>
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
            </aside>
          )}

          {/* Deep dives for this program */}
          <ProgramDeepDives programSlug={offer.slug} />

          {/* Cross-sell strip */}
          <aside aria-label="More from JaysMoneyGuides" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-5">More from JaysMoneyGuides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href={PACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-all hover:-translate-y-0.5"
              >
                <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug mb-2">
                  30-Day Game Promo Pack
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mb-2">
                  Making a game instead? 30 ready-to-post promo templates plus a 30-day calendar. $19.
                </p>
                <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
                  See the pack
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
              <a
                href={VAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-all hover:-translate-y-0.5"
              >
                <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug mb-2">
                  The Guide Vault
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mb-2">
                  My ebook store — practical guides on affiliate marketing, AI tools and online income, from $7.99 — plus free starter guides.
                </p>
                <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
                  Browse the Vault
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
              <Link
                href="/offers"
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-all hover:-translate-y-0.5"
              >
                <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug mb-2">
                  All offers &amp; programs
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mb-2">
                  Every tool and program I recommend, each with honest notes and an affiliate disclosure.
                </p>
                <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
                  See all offers
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </aside>

          {/* Footer disclosure + full overview link */}
          <footer className="border-t border-slate-800 pt-6 mt-10">
            <p className="text-xs text-slate-500 leading-relaxed mb-3">{DISCLOSURE}</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Full overview of this program:{' '}
              <Link href={`/offers/${offer.slug}`} className="text-slate-300 hover:text-white underline underline-offset-2">
                {offer.name} on JaysMoneyGuides
              </Link>
            </p>
          </footer>

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
