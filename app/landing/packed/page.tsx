import type { Metadata } from 'next';
import Link from 'next/link';
import { getPostBySlug } from '@/lib/posts';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { CopyCodeButton } from '@/components/client/CopyCodeButton';
import { SITE, SITE_NAME, faqSchema } from '@/lib/seo';
import {
  CheckCircle2, AlertTriangle, ChevronRight, Home,
  ArrowRight, ExternalLink, ShieldCheck,
} from 'lucide-react';

/**
 * Packed (PlayPacked) landing page — the long-form, SEO-targeted funnel
 * page for Jay's Packed referral code.
 *
 * Why this is a dedicated page and not an entry in lib/landings.ts /
 * lib/offers.ts: those catalogs are ClickBank-only. Their templates append
 * a ClickBank tracking ID to every CTA (which would corrupt this app's
 * invite link, which already carries its own query string) and hard-code
 * ClickBank checkout copy. The site's established pattern for non-ClickBank
 * app referrals is a dedicated page with a byte-exact referral URL — see
 * app/offers/triumph/page.tsx and app/offers/freecash/page.tsx. This page
 * mirrors the /landing layout (breadcrumb, top disclosure, hook, offer
 * block, body sections, honest notes, FAQ, final CTA) at the /landing URL.
 *
 * The invite link and code below must stay byte-exact — Jay's real Packed
 * account (an earlier code that circulated came from a guest account and
 * must never be used):
 * https://packz.onelink.me/7b2B/invite?deep_link_sub10=93RRUABJ
 * Code: 93RRUABJ
 *
 * Honesty rules for this page: Packed is chance-based pack opening. Pulls
 * are random. Never promise earnings, wins, or a specific welcome reward —
 * the current signup offer is set by Packed and shown in the app.
 */

const INVITE_URL = 'https://packz.onelink.me/7b2B/invite?deep_link_sub10=93RRUABJ';
const PAGE_URL = `${SITE}/landing/packed`;
const REFERRAL_CODE = '93RRUABJ';

const DISCLOSURE =
  'Affiliate disclosure: this page contains my Packed referral link and code. If you join through them, I may earn a referral commission based on your pack openings, at no extra cost to you. Packed is chance-based entertainment: pulls are random, and most packs are worth less than they cost. 18+, US only, iPhone only.';

const FEATURES = [
  'Open packs of real, professionally graded trading cards',
  'Packs span Pokémon, One Piece, basketball and baseball cards',
  'Referral code 93RRUABJ at signup — the app shows any current welcome offer as you join',
  'Milestone rewards for pack openings, shown in the app',
  'iPhone only, US only, 18+',
];

const STEPS = [
  {
    title: 'Download Packed and enter the code',
    text: 'Packed is an iPhone app (US only, 18+). Create your account and enter referral code 93RRUABJ at signup so any current welcome offer attaches to your account — Packed shows you the offer itself as you sign up.',
  },
  {
    title: 'Pick a pack',
    text: 'Browse the packs in the app and pick one at a price you are comfortable treating as entertainment money. Different packs carry different card pools and price points, all shown in the app before you buy.',
  },
  {
    title: 'Rip it open',
    text: 'Open the pack and the app reveals your cards one by one. Which cards you get is random — that moment of not knowing is the entire product, exactly like tearing open a physical pack.',
  },
  {
    title: 'Your pulls are real graded cards',
    text: 'The cards you pull are real, professionally graded trading cards tied to your account in the app — not points, not a currency that only exists on a screen. Packed explains your options for each pull inside the app.',
  },
];

const ADVANTAGES = [
  'The pulls are real graded trading cards, not in-app points that can never leave the app',
  'The rip itself is the entertainment — the same pull-chase as physical packs, without hunting store shelves or paying resale markups for sealed product',
  'A referral code at signup may attach a welcome offer, and milestone rewards add free-pack moments as you open',
];

const CONSIDERATIONS = [
  'Pulls are random: most packs will be worth less than you paid. The rare big pull is a long shot, not a plan',
  'This is chance-based spending, not an income method — never open packs with money you need for anything else',
  'iPhone only, US only, 18+. Pack prices, card pools and offers are set by Packed and can change — the app shows the current terms',
];

const FAQS = [
  {
    question: 'Is the Packed app legit?',
    answer:
      'Packed is a real pack-opening app: you buy a pack in the app, open it, and pull real, professionally graded trading cards. I use it myself, and it is listed on my tools page with the same honest notes as here. Legit as entertainment is the right frame — the cards you pull are random, so treat it the way you would treat buying physical packs: fun for collectors, not a financial product.',
  },
  {
    question: 'What is the best Packed referral code?',
    answer:
      'The best Packed referral code is a real, active code from an actual user, entered at signup — a code pasted in later, or one from a guest account, may not attach anything to you. Mine is 93RRUABJ, from my own Packed account. Enter it when you create your account and the app will show you any current welcome offer that comes with it.',
  },
  {
    question: 'Can you get free packs on Packed?',
    answer:
      'Sometimes, in two ways: signing up with a referral code may come with a welcome bonus, and Packed runs milestone rewards tied to pack openings. Both are set by Packed and change over time, so do not count on a specific free pack until the app itself shows it to you — at signup and in the app is where the current offers live.',
  },
  {
    question: 'Can you make money on Packed?',
    answer:
      'Not as a plan, no. Pulls are random, and most packs return cards worth less than the pack cost. A rare, valuable pull happens to somebody, sometimes — that is luck, the same math as a lottery scratcher or a physical booster box, not income. If you open packs, open them because the rip is fun and you collect the cards.',
  },
  {
    question: 'Is Packed available on Android?',
    answer:
      'No. Packed is iPhone only, and it is US only and 18+. If you are on Android, outside the US, or under 18, Packed is not available to you right now.',
  },
  {
    question: 'How do Packed pack openings work?',
    answer:
      'You buy a pack inside the app, open it, and the app reveals the graded trading cards inside one by one. Which cards you pull is random, across the rarity tiers in that pack — most pulls are common cards, and the high-rarity, high-grade cards are the rare chase. The cards are real graded cards tied to your account, and the app explains your options for each pull.',
  },
];

const RELATED_SLUGS = [
  'triumph-arcade-review-skill-games-cash-prizes',
  'freecash-review-get-paid-to-play-games',
  'best-affiliate-programs-for-beginners',
];

export const metadata: Metadata = {
  title: 'Packed App Referral Code 93RRUABJ — Rip Packs, Pull Graded Cards',
  description:
    'Packed app referral code 93RRUABJ: open packs of graded trading cards, how pack openings work, and the honest odds. 18+, US only, iPhone only.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: `Packed App Referral Code 93RRUABJ — Rip Packs, Pull Graded Cards | ${SITE_NAME}`,
    description:
      'Packed app referral code 93RRUABJ: open packs of graded trading cards, how pack openings work, and the honest odds. 18+, US only, iPhone only.',
    images: [{ url: `${SITE}/images/landings/packed-hero.webp`, width: 2288, height: 1088, alt: `Packed pack-opening app — ${SITE_NAME}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Packed App Referral Code 93RRUABJ — Rip Packs, Pull Graded Cards | ${SITE_NAME}`,
    description:
      'Packed app referral code 93RRUABJ: open packs of graded trading cards, how pack openings work, and the honest odds. 18+, US only, iPhone only.',
    images: [`${SITE}/images/landings/packed-hero.webp`],
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Packed App Referral Code 93RRUABJ — Rip Packs, Pull Graded Cards',
  description:
    'Packed is a pack-opening app for iPhone: buy a pack, open it, and pull real graded trading cards. Pulls are random and chance-based — entertainment, not income.',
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
    { '@type': 'ListItem', position: 3, name: 'Packed', item: PAGE_URL },
  ],
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Packed',
  operatingSystem: 'iOS',
  applicationCategory: 'EntertainmentApplication',
  description:
    'Packed is a pack-opening app: users buy digital packs and open them to reveal real, professionally graded trading cards. Pulls are random. US only, 18+, iPhone only.',
  url: PAGE_URL,
  offers: {
    '@type': 'Offer',
    url: INVITE_URL,
    availability: 'https://schema.org/InStock',
  },
};

function CtaButton({ label }: { label: string }) {
  return (
    <a
      href={INVITE_URL}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
    >
      {label}
      <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

export default async function PackedLandingPage() {
  const relatedPosts = (
    await Promise.all(RELATED_SLUGS.map((s) => getPostBySlug(s)))
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd data={webPageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={appSchema} />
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
              <li className="text-slate-300">Packed</li>
            </ol>
          </nav>

          {/* Disclosure at the top */}
          <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed mb-8">
            {DISCLOSURE}
          </p>

          {/* Cinematic hero */}
          <header className="mb-10">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/25 mb-4">
              Pack-Opening App · Graded Trading Cards
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-5">
              The pack is sealed. One of the cards inside might be the one.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-4">
              There is a specific three seconds every card collector knows: the pack is open, the
              cards are face down, and one of them might be the card. Packed is an iPhone app built
              entirely around those three seconds — you buy a pack, rip it open in the app, and pull
              real, professionally graded trading cards.
            </p>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
              This page is the honest tour: how Packed pack openings work, what the rarity chase
              actually looks like, what my Packed referral code does at signup, and the part most
              promo pages skip — why this is entertainment spending with random outcomes, not a way
              to make money. Go in with that straight, and Packed is genuinely fun.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/landings/packed-hero.webp"
              alt="Promotional artwork of a trading card pack bursting open with holographic cards flying out"
              width={2288}
              height={1088}
              className="w-full rounded-2xl border border-slate-800 mb-3"
            />
            <p className="text-xs text-slate-500 mb-8">Promotional artwork — not an app screenshot.</p>

            <div className="flex flex-wrap items-center gap-4">
              <CopyCodeButton code={REFERRAL_CODE} label="My Packed referral code" />
              <CtaButton label="Get Packed with code 93RRUABJ" />
            </div>
          </header>

          {/* What Packed is — offer block */}
          <section aria-label="What Packed is" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-3">What Packed is</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-5">
              Packed (also styled PlayPacked) is a pack-opening app for collectors. Instead of
              hunting store shelves for sealed product, you buy a pack inside the app and open it
              digitally — and what comes out is not a picture of a card, it is a real, professionally
              graded trading card tied to your account. Packs span Pokémon, One Piece, basketball
              and baseball. I joined Packed myself; it is on my tools page with these same notes.
            </p>
            <ul className="space-y-3 mb-6">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              <strong className="text-slate-200">Pricing:</strong> packs are bought inside the app,
              at the prices Packed shows there — there is no checkout on this page. The button takes
              you to Packed through my referral link; download the app, and enter code{' '}
              {REFERRAL_CODE} at signup.
            </p>
            <CtaButton label="Download Packed — enter code 93RRUABJ" />
          </section>

          {/* How Packed works */}
          <section aria-label="How Packed works" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">How Packed works</h2>
            <ol className="space-y-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">
                    <span className="text-emerald-400 mr-2">{i + 1}.</span>{step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/landings/packed-graded.webp"
              alt="Promotional artwork of hands holding a graded trading card in a clear protective slab"
              width={2288}
              height={1088}
              loading="lazy"
              className="w-full rounded-2xl border border-slate-800 mt-6 mb-3"
            />
            <p className="text-xs text-slate-500">Promotional artwork — not an app screenshot.</p>
          </section>

          {/* Why people play */}
          <section aria-label="Why people play Packed" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Why people play</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Nobody opens packs because it is a sensible investment strategy. People open packs
              because the rip is a rush, because a graded card in a slab is a beautiful object,
              and because building a collection one pull at a time is its own hobby. Packed takes
              the parts of that hobby that are getting harder in the physical world — finding
              sealed product at all, at prices that are not pure resale markup — and puts them in
              an app you can open from the couch.
            </p>
            <p className="text-base text-slate-300 leading-relaxed mb-6">
              The collectors I know who enjoy it most treat it exactly like a hobby budget: a set
              amount that buys entertainment and cardboard, where a big pull is a story, not a
              salary. That framing is the difference between Packed being fun and Packed being a
              problem, and it is why this page keeps repeating it.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/landings/packed-collection.webp"
              alt="Promotional artwork of a collector shelf with sealed packs and graded cards under a spotlight"
              width={2288}
              height={1088}
              loading="lazy"
              className="w-full rounded-2xl border border-slate-800 mb-3"
            />
            <p className="text-xs text-slate-500">Promotional artwork — not an app screenshot.</p>
          </section>

          {/* Rarity tiers */}
          <section aria-label="Packed rarity tiers" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Rarity tiers: the chase, honestly</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Every pack holds cards across rarity tiers — common cards at the base, rarer and
              higher-grade cards further up, and at the top the chase cards that make people film
              their openings. That spread is not a flaw in the product; it is the product. If every
              pack paid out a grail, the grail would not be a grail.
            </p>
            <p className="text-base text-slate-300 leading-relaxed mb-6">
              So set your expectations at the base of the pyramid: most of what you pull will be
              common cards, worth less than the pack cost. The fun is the reveal, the collection,
              and the occasional climb up the tiers — enjoyed as luck when it happens, never
              budgeted as income.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/landings/packed-rarity.webp"
              alt="Promotional artwork of a radiant golden rare card levitating above a fan of other trading cards"
              width={2288}
              height={1088}
              loading="lazy"
              className="w-full rounded-2xl border border-slate-800 mb-3"
            />
            <p className="text-xs text-slate-500">Promotional artwork — not an app screenshot.</p>
          </section>

          {/* Referral code section */}
          <section aria-label="Packed referral code" className="mb-10 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6">
            <h2 className="text-xl font-extrabold text-white mb-4">Packed referral code: what 93RRUABJ does</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              People search for a Packed referral code because the code field appears once, at
              signup, and blowing past it is easy to regret. A referral code tells Packed which
              existing user sent you, and signing up with one may come with a welcome bonus —
              Packed sets the current offer and shows it in the app during signup, so check what
              the app shows you rather than trusting a specific number on any web page, including
              this one.
            </p>
            <p className="text-base text-slate-300 leading-relaxed mb-6">
              Full honesty, because this is the part disclosure exists for: the code is mine. When
              you join with it and open packs, I may earn a referral commission — a small
              percentage of pack openings for a limited period, per the program terms listed on
              my tools page. It costs you nothing extra, and the code only works if you enter it
              when you create your account.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <CopyCodeButton code={REFERRAL_CODE} label="My Packed referral code" />
              <CtaButton label="Join Packed with my link" />
            </div>
          </section>

          {/* Read this before you spend */}
          <section aria-label="Read this before you spend on Packed" className="mb-10 bg-slate-900 border border-amber-500/25 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-4">Read this before you spend</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-sm sm:text-base text-slate-300 leading-relaxed">Pulls are random. No code, pack choice, or timing trick changes your odds — anyone who tells you otherwise is selling something.</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-sm sm:text-base text-slate-300 leading-relaxed">Expect most packs to return cards worth less than the pack price. That is how pack opening works everywhere, physical or digital.</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-sm sm:text-base text-slate-300 leading-relaxed">Set a budget you would be fine spending on a movie or a game, and stop when it is spent. Money you need is never pack money.</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-sm sm:text-base text-slate-300 leading-relaxed">Packed is 18+, US only, and iPhone only. If any of those is not you, Packed is not available to you.</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-sm sm:text-base text-slate-300 leading-relaxed">And the simplest test of all: if opening packs stops being fun, stop opening packs.</span>
              </li>
            </ul>
          </section>

          {/* Honest notes */}
          <section aria-label="Honest notes on Packed" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">The honest notes</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-emerald-400 mb-3">What is good</h3>
                <ul className="space-y-2.5">
                  {ADVANTAGES.map((a) => (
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
                  {CONSIDERATIONS.map((c) => (
                    <li key={c.slice(0, 32)} className="flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-slate-300 leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Skill vs chance pointer */}
          <p className="mb-10 text-sm sm:text-base text-slate-400 leading-relaxed">
            Prefer skill over chance? Packed pulls are random — nothing you do changes the pull.
            If you would rather play where the better player wins, see my{' '}
            <Link href="/offers/triumph" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">honest notes on Triumph</Link>
            {' '}— skill games against other players instead of a random pull. It is a different
            kind of spending: real-money entry fees, 18+, iPhone only, so read the fine print there too.
          </p>

          {/* FAQ */}
          <section aria-label="Packed questions" className="mb-10">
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
          <section aria-label="Get Packed" className="mb-12 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6 text-center">
            <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto mb-3" aria-hidden="true" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl mx-auto mb-4">{DISCLOSURE}</p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
              <CopyCodeButton code={REFERRAL_CODE} label="My Packed referral code" />
            </div>
            <CtaButton label="Get Packed — enter code 93RRUABJ" />
            <p className="text-xs text-slate-500 mt-3">18+ · US only · iPhone only · Pulls are random — play for the fun of the rip</p>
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
                  All offers &amp; programs
                </Link>
              </div>
            </aside>
          )}

          {/* Footer disclosure */}
          <footer className="border-t border-slate-800 pt-6 mt-10">
            <p className="text-xs text-slate-500 leading-relaxed mb-3">{DISCLOSURE}</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Packed is also listed on my{' '}
              <Link href="/tools" className="text-slate-300 hover:text-white underline underline-offset-2">tools and programs page</Link>
              {' '}with the same code and notes in short form.
            </p>
          </footer>

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
