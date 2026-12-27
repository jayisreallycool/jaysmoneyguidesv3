import type { Metadata } from 'next';
import { OfferGallery } from '@/components/server/OfferGallery';
import { offerPrimaryImage } from '@/lib/offer-images';
import Link from 'next/link';
import { getPostBySlug } from '@/lib/posts';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { SITE, SITE_NAME, faqSchema } from '@/lib/seo';
import {
  CheckCircle2, AlertTriangle, ChevronRight, Home,
  ArrowRight, ExternalLink, ShieldCheck,
} from 'lucide-react';

/**
 * Tilt Rips overview page — a static sibling of the Triumph and Freecash
 * overview pages. Tilt Rips is not a ClickBank offer (it is a pack-opening
 * app reached through Jay's referral link), so it cannot use the Offer
 * catalog. This page mirrors the Triumph layout and disclosure pattern
 * with Tilt Rips-accurate, honest copy. The long-form funnel version of
 * this page lives at app/landing/tilt-rips/page.tsx.
 *
 * The referral link below must stay byte-exact:
 * https://tiltrips.com/r/HMB2SY/
 * Code: HMB2SY
 *
 * Honesty rules: pulls are random, most packs are worth less than they
 * cost, and card values can fall as well as rise. Never promise income,
 * profit, or appreciation. The free Dollar Pack is the join offer.
 */

const REFERRAL_URL = 'https://tiltrips.com/r/HMB2SY/';
const PAGE_URL = `${SITE}/offers/tilt-rips`;
const REFERRAL_CODE = 'HMB2SY';

const DISCLOSURE =
  'Affiliate disclosure: this page contains my referral link. If you join Tilt Rips through it, I may earn a referral reward at no extra cost to you. Tilt Rips is chance-based entertainment: pulls are random, most packs are worth less than they cost, and card values can fall as well as rise. Adults only.';

const FEATURES = [
  'A free Dollar Pack when you join with code HMB2SY',
  'Digital packs of real physical trading cards — Pokémon, One Piece and sports cards',
  'Every pull is a real card from sealed inventory, stored and insured in your vault',
  'Keep pulls in your vault, sell eligible cards back instantly, or ship them to your door',
  'iPhone, Android and web — rip from your phone or your browser',
];

const ADVANTAGES = [
  'The first rip is free with the referral code, so you can see exactly how it works before spending anything',
  'Pulls are real physical cards with an exit: vault them, sell eligible ones back in the app, or ship them home',
  'No hunting shelves or paying resale markups for sealed product — packs are in the app whenever you want one',
];

const CONSIDERATIONS = [
  'Pulls are random: most packs will be worth less than you paid. The rare big pull is a long shot, not a plan',
  'After the free Dollar Pack, packs cost money. This is chance-based spending, not an income method — never rip with money you need',
  'Adults only — 17+ on the App Store, 18+ on Google Play — and claiming the free promotional pack may require app installation and identity verification',
];

const FAQS = [
  {
    question: 'What is Tilt Rips?',
    answer:
      'Tilt Rips is a pack-opening app and website from Tilt Rips LLC. You rip digital packs of trading cards — Pokémon, One Piece and sports cards — and every pack reveals real, physical cards from sealed inventory. You can keep pulls in your in-app vault, sell eligible cards back instantly through the app’s buyback, or have cards shipped to your door.',
  },
  {
    question: 'Is the free Dollar Pack really free?',
    answer:
      'Yes — joining Tilt Rips through my link with code HMB2SY comes with a free Dollar Pack as the current join offer, so your first rip costs nothing. Tilt Rips may require installing the app and verifying your identity to claim a promotional pack, and the app shows the current terms at signup. After the free pack, packs cost money at the prices shown in the app.',
  },
  {
    question: 'Can you make money on Tilt Rips?',
    answer:
      'Not as a plan. Pulls are random, most packs return cards worth less than the pack cost, and card values can fall as well as rise. Selling a pull back is instant credit at the rate the app shows — recovering part of the value, not profit. Treat Tilt Rips as collecting entertainment with a hobby budget.',
  },
  {
    question: 'What happens to the cards I pull?',
    answer:
      'They are real physical cards tied to your account. Keep them in your Tilt Rips vault — the cards are physically stored and insured — sell eligible cards back instantly through the buyback, or have them shipped straight to your door. The app shows the current terms for each option.',
  },
  {
    question: 'Is the button on this page a referral link?',
    answer:
      'Yes. If you join through it and use code HMB2SY when you sign up, I may earn a referral reward at no extra cost to you — and the free Dollar Pack offer attaches to your account.',
  },
];

const RELATED_SLUGS = [
  'triumph-arcade-review-skill-games-cash-prizes',
  'freecash-review-get-paid-to-play-games',
  'best-affiliate-programs-for-beginners',
];

export const metadata: Metadata = {
  title: 'Tilt Rips — Honest Overview & Free Dollar Pack',
  description:
    'Tilt Rips: rip digital packs of real Pokémon, One Piece and sports cards, then vault, sell back, or ship your pulls. Join with code HMB2SY for a free Dollar Pack — and read the honest odds first.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: `Tilt Rips — Honest Overview & Free Dollar Pack | ${SITE_NAME}`,
    description:
      'Tilt Rips: rip digital packs of real trading cards, then vault, sell back, or ship your pulls. Honest overview, the free Dollar Pack with code HMB2SY, and FAQs — with a referral disclosure.',
    images: [{ url: `${SITE}${offerPrimaryImage('tilt-rips')!.src}`, width: offerPrimaryImage('tilt-rips')!.width, height: offerPrimaryImage('tilt-rips')!.height, alt: offerPrimaryImage('tilt-rips')!.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Tilt Rips — Honest Overview & Free Dollar Pack | ${SITE_NAME}`,
    description:
      'Tilt Rips: rip digital packs of real trading cards, then vault, sell back, or ship your pulls. Honest overview, the free Dollar Pack with code HMB2SY, and FAQs — with a referral disclosure.',
    images: [`${SITE}${offerPrimaryImage('tilt-rips')!.src}`],
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Tilt Rips — Honest Overview & Free Dollar Pack',
  description:
    'Tilt Rips is a pack-opening app: rip digital packs to reveal real physical trading cards you can vault, sell back, or ship home. Pulls are random — entertainment, not income.',
  url: PAGE_URL,
  isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE },
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  inLanguage: 'en-US',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Offers', item: `${SITE}/offers` },
    { '@type': 'ListItem', position: 3, name: 'Tilt Rips', item: PAGE_URL },
  ],
};

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Tilt Rips',
  description:
    'Tilt Rips is a pack-opening app: rip digital packs of Pokémon, One Piece and sports cards to reveal real physical cards, then vault them, sell eligible cards back, or ship them home. Pulls are random. Adults only.',
  category: 'Pack-Opening App & Collecting',
  brand: { '@type': 'Brand', name: 'Tilt Rips' },
  url: PAGE_URL,
  offers: {
    '@type': 'Offer',
    url: REFERRAL_URL,
    availability: 'https://schema.org/InStock',
  },
};

function CtaButton({ label }: { label: string }) {
  return (
    <a
      href={REFERRAL_URL}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
    >
      {label}
      <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

export default async function TiltRipsOfferPage() {
  const relatedPosts = (
    await Promise.all(RELATED_SLUGS.map((s) => getPostBySlug(s)))
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd data={webPageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={productSchema} />
      <JsonLd data={faqSchema(FAQS)} />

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
              <li className="text-slate-300">Tilt Rips</li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-sky-400 bg-sky-500/10 border-sky-500/25 mb-4">
              Pack-Opening App &amp; Collecting
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Tilt Rips
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-6">
              Rip digital packs of real trading cards — Pokémon, One Piece and sports. Join with
              my code <span className="font-bold text-sky-300">{REFERRAL_CODE}</span> and get a
              free Dollar Pack — after that first free rip, packs cost money and pulls are
              random, so read the honest notes below before you spend.
            </p>

            {/* Disclosure near the top */}
            <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed mb-6">
              {DISCLOSURE}
            </p>

            <CtaButton label="Join Tilt Rips — enter code HMB2SY" />
          </header>

          {/* Intro / value proposition */}
          <section aria-label="What Tilt Rips is" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-3">What Tilt Rips is</h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Tilt Rips is a pack-opening app and website. You rip a digital pack on your phone
              or in your browser, and every pack reveals real, physical trading cards drawn from
              sealed inventory — not digital pictures that exist only on a screen. Each pull is
              yours to manage: keep it in your vault, sell eligible cards back instantly, or
              ship them to your door. I joined Tilt Rips myself, and the full walkthrough — how
              a rip works, the rarity chase, and the honest odds — is on my{' '}
              <Link href="/landing/tilt-rips" className="text-sky-400 hover:text-sky-300 underline underline-offset-2">
                Tilt Rips landing page
              </Link>
              .
            </p>
          </section>

          {/* Features */}
          <OfferGallery slug="tilt-rips" name="Tilt Rips" />

          <section aria-label="Tilt Rips features" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-4">Features &amp; benefits</h2>
            <ul className="space-y-3">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Honest notes */}
          <section aria-label="Honest notes on Tilt Rips" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">The honest notes</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-sky-950/30 border border-sky-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-sky-400 mb-3">What is good</h3>
                <ul className="space-y-2.5">
                  {ADVANTAGES.map((a) => (
                    <li key={a} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-slate-300 leading-relaxed">{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-amber-400 mb-3">Worth knowing</h3>
                <ul className="space-y-2.5">
                  {CONSIDERATIONS.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-slate-300 leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* How a rip works */}
          <section aria-label="How a rip works on Tilt Rips" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-2">How a rip works</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-1">
              Join through my link, use code HMB2SY, and rip your free Dollar Pack. Every card
              it reveals is a real physical card from sealed inventory — which cards you get is
              random. Keep pulls in your vault, where Tilt Rips says the cards are physically
              stored and insured; sell eligible cards back instantly through the buyback; or
              have your favorites shipped to your door.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              After the free pack, packs cost money at the prices shown in the app. The buyback
              pays instant credit at the rate the app shows — a convenience price for getting
              out of a card on the spot, not a guarantee of value. Set a collecting budget and
              treat every pack as entertainment money.
            </p>
            <CtaButton label="Rip your free Dollar Pack" />
          </section>

          {/* FAQ */}
          <section aria-label="Tilt Rips questions" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Frequently asked questions</h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <div key={f.question} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">{f.question}</h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Final CTA with disclosure directly above it */}
          <section aria-label="Get Tilt Rips" className="mb-12 bg-sky-950/30 border border-sky-500/25 rounded-2xl p-6 text-center">
            <ShieldCheck className="w-6 h-6 text-sky-400 mx-auto mb-3" aria-hidden="true" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl mx-auto mb-4">{DISCLOSURE}</p>
            <CtaButton label="Join Tilt Rips with my link" />
            <p className="text-xs text-slate-500 mt-3">Adults only · iPhone, Android &amp; web · Pulls are random — play for the fun of the rip</p>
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
                    <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-2 text-sky-400 bg-sky-500/10 border-sky-500/25">
                      {r.category}
                    </span>
                    <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug line-clamp-2 transition-colors mb-2">
                      {r.title}
                    </p>
                    <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-sky-400 transition-colors font-medium">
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
                  All offers &amp; programs
                </Link>
              </div>
            </aside>
          )}

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
