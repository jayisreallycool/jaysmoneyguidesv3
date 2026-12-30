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
 * Triumph Arcade overview page — a static sibling of the Freecash
 * overview page. Triumph is not a ClickBank offer (it is a real-money
 * skill-gaming app reached through Jay's referral link), so it cannot
 * use the Offer catalog. This page mirrors the Freecash layout and
 * disclosure pattern with Triumph-accurate, honest copy.
 *
 * The referral link below must stay byte-exact:
 * https://www.triumphlabs.com/appclip/arcade/ref/VJAMOLD.jay_is_the_best?src=copy
 */

const REFERRAL_URL = 'https://www.triumphlabs.com/appclip/arcade/ref/VJAMOLD.jay_is_the_best?src=copy';
const PAGE_URL = `${SITE}/offers/triumph`;
const REFERRAL_CODE = 'VJAMOLD';

const DISCLOSURE =
  'Affiliate disclosure: this page contains my referral link. If you join Triumph through it, I may earn a referral reward at no extra cost to you. Triumph is real-money gaming: competitions charge entry fees and you can lose money. 18+ only.';

const FEATURES = [
  'Skill-based arcade competitions — your score, not chance, decides the result',
  'Real cash prizes paid to the winning finishers',
  'Signup spin for $1–$100 in promo cash with code VJAMOLD (promo cash is for in-app play only — not withdrawable)',
  'iPhone only, 18+, government ID verification required',
  'Availability varies by state',
];

const ADVANTAGES = [
  'Skill decides: you compete against other players\u2019 scores, not a slot machine',
  'The signup promo-cash spin lets you learn the game formats before you deposit a dollar',
  'ID-verified players keep the competitions real — adults, in eligible states, under their own names',
];

const CONSIDERATIONS = [
  'Entry fees are real money and only the paid finishing spots win — you can lose money, so treat fees as an entertainment budget',
  'Promo cash is NOT withdrawable cash: it can only be spent on play in the app, and unused promo cash is forfeited when you withdraw funds',
  'iPhone only, 18+, ID verification required, and availability varies by state — if any of those does not fit, this is not your app',
];

const FAQS = [
  {
    question: 'What is Triumph Arcade?',
    answer:
      'Triumph Arcade is a skill-gaming app for iPhone. Players pay entry fees to compete in short arcade-style games against other players, and the top finishers win real cash prizes. Because results turn on skill rather than chance, it operates as skill gaming.',
  },
  {
    question: 'Is the $100 signup reward real cash?',
    answer:
      'No. Joining with a referral code gets you a wheel spin worth $1 to $100 in promo cash. Promo cash can only be spent on play inside the app, generally cannot be withdrawn, and unused promo cash is forfeited when you withdraw funds. The real-money part is the cash prizes from winning competitions.',
  },
  {
    question: 'Who can play Triumph?',
    answer:
      'You need an iPhone, to be 18 or older, to complete government ID verification, and to be in a state where Triumph offers competitions. Availability varies by state.',
  },
  {
    question: 'Can you lose money on Triumph?',
    answer:
      'Yes. Competitions charge real entry fees and only the paid spots win prizes. Play only with money you can afford to lose, and treat it as competitive entertainment — never as an income plan.',
  },
  {
    question: 'Is the button on this page a referral link?',
    answer:
      'Yes. If you join through it and enter code VJAMOLD at your first signup, I may earn a referral reward at no extra cost to you — and your signup spin attaches to your account.',
  },
];

const RELATED_SLUGS = [
  'triumph-arcade-review-skill-games-cash-prizes',
  'freecash-review-get-paid-to-play-games',
  'best-affiliate-programs-for-beginners',
];

export const metadata: Metadata = {
  title: 'Triumph Arcade Referral Code VJAMOLD — Honest Overview',
  description:
    'Use Triumph Arcade referral code VJAMOLD for a $1-$100 promo-cash spin. Honest overview: promo cash is in-app only, never withdrawable. 18+ iPhone, ID check, entry fees are real money.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: `Triumph Arcade — Honest Overview & How It Pays | ${SITE_NAME}`,
    description:
      'Triumph Arcade: skill games with real-money entry fees and cash prizes on iPhone. Honest overview, what the signup spin really pays, the 18+ ID check, and FAQs — with a referral disclosure.',
    images: [{ url: `${SITE}${offerPrimaryImage('triumph')!.src}`, width: offerPrimaryImage('triumph')!.width, height: offerPrimaryImage('triumph')!.height, alt: offerPrimaryImage('triumph')!.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Triumph Arcade — Honest Overview & How It Pays | ${SITE_NAME}`,
    description:
      'Triumph Arcade: skill games with real-money entry fees and cash prizes on iPhone. Honest overview, what the signup spin really pays, the 18+ ID check, and FAQs — with a referral disclosure.',
    images: [`${SITE}${offerPrimaryImage('triumph')!.src}`],
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Triumph Arcade — Honest Overview & How It Pays',
  description:
    'Triumph Arcade is a skill-gaming app: real-money entry-fee competitions for cash prizes on iPhone. The signup spin pays promo cash for in-app play only — not withdrawable cash.',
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
    { '@type': 'ListItem', position: 3, name: 'Triumph Arcade', item: PAGE_URL },
  ],
};

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Triumph Arcade',
  description:
    'Triumph Arcade is a skill-gaming app for iPhone: real-money entry-fee competitions in arcade-style games, with cash prizes for the winning finishers. 18+, ID verification required.',
  category: 'Skill Games & Real-Money Play',
  brand: { '@type': 'Brand', name: 'Triumph' },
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
      className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
    >
      {label}
      <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

export default async function TriumphOfferPage() {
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
              <li className="text-slate-300">Triumph Arcade</li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-amber-400 bg-amber-500/10 border-amber-500/25 mb-4">
              Skill Games &amp; Real-Money Play
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Triumph Arcade
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-6">
              Skill games where iPhone players compete in real-money entry-fee competitions for cash
              prizes. Join with my code <span className="font-bold text-amber-300">{REFERRAL_CODE}</span> and
              spin for $1–$100 in promo cash — promo cash plays in the app, it is not withdrawable cash.
            </p>

            {/* Disclosure near the top */}
            <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed mb-6">
              {DISCLOSURE}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <CtaButton label="Join Triumph — enter code VJAMOLD" />
              <span className="inline-flex items-center gap-2 border border-dashed border-amber-400/60 rounded-xl px-4 py-3 text-sm text-slate-300">Referral code: <strong className="text-amber-300 tracking-widest select-all">{REFERRAL_CODE}</strong></span>
            </div>
            <p className="text-xs text-slate-400 mt-3">18+ · iPhone only · ID verification · Entry fees are real money · Promo cash never withdraws</p>
          </header>

          {/* Intro / value proposition */}
          <section aria-label="What Triumph Arcade is" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-3">What Triumph Arcade is</h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Triumph runs head-to-head and tournament-style competitions in quick, score-based
              arcade games. You pay an entry fee, your score decides where you finish, and the paid
              finishing spots win real cash prizes. The field is other players, not the house — and
              because outcomes turn on skill rather than chance, it operates as skill gaming. I play
              on Triumph myself, and one of my referrals has already joined through this page&apos;s
              program.
            </p>
          </section>

          {/* Features */}
          <OfferGallery slug="triumph" name="Triumph Arcade" />

          <section aria-label="Triumph Arcade features" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-4">Features &amp; benefits</h2>
            <ul className="space-y-3">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Honest notes */}
          <section aria-label="Honest notes on Triumph Arcade" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">The honest notes</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-amber-950/30 border border-amber-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-amber-400 mb-3">What is good</h3>
                <ul className="space-y-2.5">
                  {ADVANTAGES.map((a) => (
                    <li key={a} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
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

          {/* How the money works */}
          <section aria-label="How the money works on Triumph" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-2">How the money works</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-1">
              Deposit funds, enter competitions at the entry-fee level you choose, and finish in the
              paid spots to win cash prizes. Finish outside them and the entry fee is gone — skilled,
              practiced players can come out ahead; casual players should expect the entertainment
              to cost money.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              The signup spin pays promo cash, which is different: per Triumph&apos;s own terms it can
              only be spent on play in the app, generally cannot be withdrawn, and unused promo cash
              is forfeited when you withdraw funds. Spend it first to learn the games — it is a
              tutorial budget, not a payday.
            </p>
            <CtaButton label="Play Triumph Arcade" />
          </section>

          {/* FAQ */}
          <section aria-label="Triumph Arcade questions" className="mb-10">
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
          <section aria-label="Get Triumph Arcade" className="mb-12 bg-amber-950/30 border border-amber-500/25 rounded-2xl p-6 text-center">
            <ShieldCheck className="w-6 h-6 text-amber-400 mx-auto mb-3" aria-hidden="true" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl mx-auto mb-4">{DISCLOSURE}</p>
            <CtaButton label="Join Triumph with my link" />
            <p className="text-xs text-slate-500 mt-3">18+ · iPhone only · Entry fees are real money — play responsibly</p>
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
                    <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-2 text-amber-400 bg-amber-500/10 border-amber-500/25">
                      {r.category}
                    </span>
                    <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug line-clamp-2 transition-colors mb-2">
                      {r.title}
                    </p>
                    <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-amber-400 transition-colors font-medium">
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

      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-slate-950/95 backdrop-blur border-t border-amber-500/30 px-4 py-3 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-300">Code <strong className="text-amber-300 tracking-widest">VJAMOLD</strong><br/>18+ · promo cash in-app only</span>
        <a href={REFERRAL_URL} target="_blank" rel="noopener noreferrer sponsored" className="bg-amber-400 text-slate-950 font-extrabold rounded-xl px-4 py-2.5 text-sm">Join Triumph</a>
      </div>
    </>
  );
}
