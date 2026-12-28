import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { LANDINGS, getLandingBySlug, LANDING_GUIDE_BY_PROGRAM, type LandingPage } from '@/lib/landings';
import { getOfferBySlug, type Offer } from '@/lib/offers';
import { JsonLd } from '@/components/server/JsonLd';
import { ProgramDeepDives } from '@/components/server/ProgramDeepDives';
import { LandingCta } from '@/components/client/LandingCta';
import { SITE, SITE_NAME, faqSchema } from '@/lib/seo';
import {
  CheckCircle2, AlertTriangle, ChevronRight, Home,
  ArrowRight, ExternalLink, ShieldCheck, Mail,
} from 'lucide-react';

export const dynamicParams = false;

export async function generateStaticParams() {
  return LANDINGS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const landing = getLandingBySlug(slug);
  if (!landing) return {};
  const url = `${SITE}/landing/${landing.slug}`;
  return {
    title: landing.metaTitle,
    description: landing.metaDescription,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'website',
      url,
      title: `${landing.metaTitle} | ${SITE_NAME}`,
      description: landing.metaDescription,
      images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: `${landing.metaTitle} — ${SITE_NAME}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${landing.metaTitle} | ${SITE_NAME}`,
      description: landing.metaDescription,
      images: [`${SITE}/jay-affiliate-marketing-guides-hero.webp`],
    },
  };
}

function webPageSchema(landing: LandingPage, offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: landing.metaTitle,
    description: landing.metaDescription,
    url: `${SITE}/landing/${landing.slug}`,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE },
    author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
    about: { '@type': 'Thing', name: offer.name },
    inLanguage: 'en-US',
  };
}

function breadcrumbSchemaFor(landing: LandingPage, offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Offers', item: `${SITE}/offers` },
      { '@type': 'ListItem', position: 3, name: offer.name, item: `${SITE}/landing/${landing.slug}` },
    ],
  };
}

const DISCLOSURE =
  'Affiliate disclosure: this page contains affiliate links. If you buy through them, I may earn a commission at no extra cost to you. The price you pay is the same either way.';

const CTA_CLASS =
  'inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors';

const PACK_URL =
  'https://www.jaysmoneyguides.com/game-promo-pack';
const VAULT_URL = 'https://the-guide-vault.vercel.app';

export default async function LandingPageView(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const landing = getLandingBySlug(slug);
  if (!landing) notFound();
  const offer = getOfferBySlug(landing.programSlug);
  if (!offer) notFound();

  const faqs = landing.faqs ?? offer.faqs;
  const considerations = [...offer.honestNotes.considerations, ...(landing.extraNotes ?? [])];

  return (
    <>
      <JsonLd data={webPageSchema(landing, offer)} />
      <JsonLd data={breadcrumbSchemaFor(landing, offer)} />
      {faqs.length >= 2 && <JsonLd data={faqSchema(faqs)} />}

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

          {/* Disclosure at the top */}
          <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed mb-8">
            {DISCLOSURE}
          </p>

          {/* Hook */}
          <header className="mb-10">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/25 mb-4">
              {offer.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-5">
              {landing.headline}
            </h1>
            {landing.hook.map((p) => (
              <p key={p.slice(0, 32)} className="text-base sm:text-lg text-slate-300 leading-relaxed mb-4">
                {p}
              </p>
            ))}
          </header>

          {/* Free guide email capture */}
          <section aria-label="Free guide" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
            <Mail className="w-6 h-6 text-emerald-400 mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-white mb-2">Not ready yet? Start free.</h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto mb-4">
              Get my free 33-page guide, <strong className="text-white">First Dollar Online</strong> — the
              beginner roadmap I wish I had started with. Enter your email on the homepage and it is yours.
            </p>
            <a
              href={`${SITE}/#hero-email-input`}
              className="inline-flex items-center gap-2 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 font-bold rounded-xl px-5 py-3 transition-colors"
            >
              Get the free guide
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </section>

          {/* Offer block — CTA 1 */}
          <section aria-label={`About ${offer.name}`} className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-3">What {offer.name} is</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-5">{offer.intro}</p>
            <ul className="space-y-3 mb-6">
              {offer.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              <strong className="text-slate-200">Pricing:</strong> {offer.priceText}.{' '}
              {landing.pricingNote ?? (
                <>
                  The button takes you to {offer.name}&rsquo;s official page. Look it over
                  there, then use the order button on that page to check out through
                  ClickBank — that page shows the final price before you pay.
                </>
              )}
            </p>
            <LandingCta hop={offer.hopLink} tid={landing.tid} className={CTA_CLASS}>
              {landing.ctaLabel}
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </LandingCta>
            {offer.bonusText && (
              <p className="text-sm text-amber-200 leading-relaxed bg-amber-950/30 border border-amber-500/25 rounded-xl px-4 py-3 mt-5">
                <strong className="text-amber-300">My bonus:</strong> {offer.bonusText}
              </p>
            )}
          </section>

          {/* Go deeper — the full review and the walkthrough for this program */}
          {LANDING_GUIDE_BY_PROGRAM[landing.programSlug] && (
            <section aria-label={`Go deeper on ${offer.name}`} className="mb-10">
              <h2 className="text-xl font-extrabold text-white mb-4">Go deeper</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Link
                  href={`/guide/${LANDING_GUIDE_BY_PROGRAM[landing.programSlug]}`}
                  className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
                >
                  <p className="text-base font-bold text-white mb-1.5">Read the full review</p>
                  <p className="text-sm text-slate-400 leading-relaxed mb-3">
                    My complete, honest review of {offer.name}, including who should skip it.
                  </p>
                  <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
                    Read the review
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </Link>
                <Link
                  href={`/funnel/${landing.programSlug}`}
                  className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
                >
                  <p className="text-base font-bold text-white mb-1.5">See the walkthrough</p>
                  <p className="text-sm text-slate-400 leading-relaxed mb-3">
                    The step-by-step version: how it works, what it costs, and the order to do things in.
                  </p>
                  <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
                    See the walkthrough
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </section>
          )}

          {/* Page-specific body sections */}
          {landing.sections.map((section) => (
            <section key={section.heading} aria-label={section.heading} className="mb-10">
              <h2 className="text-xl font-extrabold text-white mb-4">{section.heading}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p.slice(0, 32)} className="text-base text-slate-300 leading-relaxed mb-4">{p}</p>
              ))}
              {section.bullets && (
                <ul className="space-y-3">
                  {section.bullets.map((b) => (
                    <li key={b.slice(0, 32)} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                      <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.steps && (
                <ol className="space-y-4">
                  {section.steps.map((step, i) => (
                    <li key={step.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                      <h3 className="text-base font-bold text-white mb-1.5">
                        <span className="text-emerald-400 mr-2">{i + 1}.</span>{step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{step.text}</p>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}

          {/* Mid-page CTA band — CTA 2 */}
          <section aria-label={`Get ${offer.name}`} className="mb-10 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6 text-center">
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mx-auto mb-4">
              {offer.tagline}
            </p>
            <LandingCta hop={offer.hopLink} tid={landing.tid} className={CTA_CLASS}>
              {landing.ctaLabel}
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </LandingCta>
            <p className="text-xs text-slate-500 mt-3">{offer.priceText}</p>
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
                  {considerations.map((c) => (
                    <li key={c.slice(0, 32)} className="flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-slate-300 leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section aria-label={`${offer.name} questions`} className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Frequently asked questions</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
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
            <LandingCta hop={offer.hopLink} tid={landing.tid} className={CTA_CLASS}>
              See {offer.name} on the official site
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </LandingCta>
            <p className="text-xs text-slate-500 mt-3">{offer.priceText}</p>
          </section>

          {/* Primary next step — the funnel walkthrough for this program */}
          <section aria-label={`${offer.name} walkthrough`} className="mb-10 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6 text-center">
            <h2 className="text-xl font-extrabold text-white mb-2">Want the whole thing in one walkthrough?</h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto mb-5">
              This page covers one angle on {offer.name}. The walkthrough page lays out the
              full picture in order — the problem it solves, how it works, who it fits and
              the honest notes — in a single read.
            </p>
            <Link
              href={`/funnel/${offer.slug}`}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
            >
              See the {offer.name} walkthrough
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>

          {/* Sibling deep dives for this program */}
          <ProgramDeepDives programSlug={offer.slug} excludeSlug={landing.slug} includeOriginal />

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

          {/* Footer disclosure */}
          <footer className="border-t border-slate-800 pt-6">
            <p className="text-xs text-slate-500 leading-relaxed mb-3">{DISCLOSURE}</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Full overview of this program: <Link href={`/offers/${offer.slug}`} className="text-slate-300 hover:text-white underline underline-offset-2">{offer.name} on JaysMoneyGuides</Link>
            </p>
          </footer>

        </div>
      </div>
    </>
  );
}
