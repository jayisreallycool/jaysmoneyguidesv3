import type { Metadata } from 'next';
import { OfferGallery } from '@/components/server/OfferGallery';
import { offerPrimaryImage } from '@/lib/offer-images';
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
 * Tilt Rips landing page — the long-form, SEO-targeted funnel page for
 * Jay's Tilt Rips referral link and code.
 *
 * Why this is a dedicated page and not an entry in lib/landings.ts /
 * lib/offers.ts: those catalogs are ClickBank-only. Their templates append
 * a ClickBank tracking ID to every CTA (which would corrupt this app's
 * referral link) and hard-code ClickBank checkout copy. The site's
 * established pattern for non-ClickBank app referrals is a dedicated page
 * with a byte-exact referral URL — see app/landing/packed/page.tsx,
 * app/offers/triumph/page.tsx and app/offers/freecash/page.tsx. This page
 * mirrors the /landing layout (breadcrumb, top disclosure, hook, offer
 * block, body sections, honest notes, FAQ, final CTA) at the /landing URL.
 *
 * The referral link and code below must stay byte-exact — Jay's real
 * Tilt Rips account:
 * https://tiltrips.com/r/HMB2SY/
 * Code: HMB2SY
 *
 * Honesty rules for this page: Tilt Rips is chance-based pack opening.
 * Pulls are random. Never promise earnings, wins, profit, or card value
 * appreciation — the free Dollar Pack is the join offer Jay states, and
 * after it, packs cost money at the prices Tilt Rips shows in the app.
 */

const INVITE_URL = 'https://tiltrips.com/r/HMB2SY/';
const PAGE_URL = `${SITE}/landing/tilt-rips`;
const REFERRAL_CODE = 'HMB2SY';

const DISCLOSURE =
  'Affiliate disclosure: this page contains my Tilt Rips referral link and code. If you join through them, I may earn a referral reward at no extra cost to you. Tilt Rips is chance-based entertainment: pulls are random, most packs are worth less than they cost, and card values can fall as well as rise. Adults only.';

const FEATURES = [
  'A free Dollar Pack when you join with code HMB2SY',
  'Digital packs of real physical trading cards — Pokémon, One Piece and sports cards',
  'Every pull is a real card from sealed inventory, stored and insured in your vault',
  'Keep pulls in your vault, sell eligible cards back instantly, or ship them to your door',
  'iPhone, Android and web — rip from your phone or your browser',
  'Adults only — 17+ on the App Store, 18+ on Google Play',
];

const STEPS = [
  {
    title: 'Join through my link and use the code',
    text: 'Tap the button on this page to reach Tilt Rips through my referral link, create your account, and use code HMB2SY — join me on Tilt Rips and get a free Dollar Pack. The app may ask you to install it and verify your identity to claim the promotional pack; it shows you the current terms as you sign up.',
  },
  {
    title: 'Rip your free pack',
    text: 'Open the Dollar Pack in the app and watch the reveal, card by card. Every card in it is a real physical trading card drawn from sealed inventory — which ones you get is random, and that moment of not knowing is the entire product.',
  },
  {
    title: 'Decide what each pull becomes',
    text: 'Your pulls are real cards tied to your account. Keep them in your Tilt Rips vault — the cards are physically stored and insured — sell eligible cards back instantly through the app’s buyback, or have your favorite pulls shipped straight to your door.',
  },
  {
    title: 'Rip more only with hobby money',
    text: 'After the free Dollar Pack, packs cost money, at the prices Tilt Rips shows in the app before you buy. If you keep ripping, set a collecting budget first and treat it as entertainment money — most packs will be worth less than they cost.',
  },
];

const ADVANTAGES = [
  'The first rip is free with the referral code, so you can see exactly how Tilt Rips works before spending anything',
  'Pulls are real physical cards with an exit: vault them, sell eligible ones back in the app, or ship them home — not points that can never leave a screen',
  'No hunting store shelves or paying resale markups for sealed product — the packs are in the app whenever you want one',
];

const CONSIDERATIONS = [
  'Pulls are random: most packs will be worth less than you paid. The rare big pull is a long shot, not a plan',
  'After the free Dollar Pack, packs cost money. This is chance-based spending, not an income method — and card values can fall as well as rise',
  'Selling back is instant credit at the rate the app shows, which is a convenience price — check Tilt Rips’ current terms for buyback and shipping before you count on either',
];

const FAQS = [
  {
    question: 'What is Tilt Rips?',
    answer:
      'Tilt Rips is a pack-opening app and website from Tilt Rips LLC. You buy digital packs of trading cards — Pokémon, One Piece and sports cards — and rip them open on your phone or in your browser. Every pack reveals real, physical trading cards from sealed inventory: you can keep your pulls in your in-app vault, sell eligible cards back instantly through the app’s buyback, or have cards shipped to your door.',
  },
  {
    question: 'How does the free Dollar Pack work?',
    answer:
      'Join Tilt Rips through my link and use code HMB2SY, and the current join offer is a free Dollar Pack — your first rip costs nothing. Tilt Rips may require installing the app and verifying your identity to claim a promotional pack, and the app shows the current terms as you sign up. After the free pack, packs cost money at the prices shown in the app.',
  },
  {
    question: 'What is the best Tilt Rips referral code?',
    answer:
      'The best Tilt Rips referral code is a real, active code from an actual user, entered when you sign up — a code pasted in later may not attach anything to you. Mine is HMB2SY, from my own Tilt Rips account. Use it when you create your account and the free Dollar Pack offer attaches to your signup.',
  },
  {
    question: 'Can you make money on Tilt Rips?',
    answer:
      'Not as a plan, no. Pulls are random, and most packs return cards worth less than the pack cost. Selling a pull back gives you instant credit at the rate the app shows — that is getting part of the value back, not profit — and card values can fall as well as rise. A rare, valuable pull happens to somebody, sometimes; that is luck, the same math as a physical booster pack, not income. Rip packs because the reveal is fun and you collect the cards.',
  },
  {
    question: 'What can you do with the cards you pull?',
    answer:
      'Three things, per card: keep it in your Tilt Rips vault, where the physical card is stored and insured; sell eligible cards back instantly through the app’s buyback for credit at the rate shown; or have the card shipped to your door so the physical card is in your hand. Tilt Rips shows the current terms for each option in the app.',
  },
  {
    question: 'Is Tilt Rips on iPhone and Android?',
    answer:
      'Yes — Tilt Rips has apps for iPhone and Android, and it also runs on the web. It is an adults-only app: rated 17+ on the App Store and 18+ on Google Play. If you are under the age limit on your platform, Tilt Rips is not available to you.',
  },
];

const RELATED_SLUGS = [
  'triumph-arcade-review-skill-games-cash-prizes',
  'freecash-review-get-paid-to-play-games',
  'best-affiliate-programs-for-beginners',
];

export const metadata: Metadata = {
    robots: { index: false, follow: true },
  title: 'Tilt Rips Referral Code HMB2SY — Free Dollar Pack, Rip Real Cards',
  description:
    'Tilt Rips referral code HMB2SY: join and get a free Dollar Pack, how ripping digital packs of real Pokémon, One Piece and sports cards works, and the honest odds. Adults only.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: `Tilt Rips Referral Code HMB2SY — Free Dollar Pack, Rip Real Cards | ${SITE_NAME}`,
    description:
      'Tilt Rips referral code HMB2SY: join and get a free Dollar Pack, how ripping digital packs of real trading cards works, and the honest odds. Adults only.',
    images: [{ url: `${SITE}${offerPrimaryImage('tilt-rips')!.src}`, width: offerPrimaryImage('tilt-rips')!.width, height: offerPrimaryImage('tilt-rips')!.height, alt: offerPrimaryImage('tilt-rips')!.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Tilt Rips Referral Code HMB2SY — Free Dollar Pack, Rip Real Cards | ${SITE_NAME}`,
    description:
      'Tilt Rips referral code HMB2SY: join and get a free Dollar Pack, how ripping digital packs of real trading cards works, and the honest odds. Adults only.',
    images: [`${SITE}${offerPrimaryImage('tilt-rips')!.src}`],
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Tilt Rips Referral Code HMB2SY — Free Dollar Pack, Rip Real Cards',
  description:
    'Tilt Rips is a pack-opening app: rip digital packs to reveal real physical trading cards you can vault, sell back, or ship home. Pulls are random and chance-based — entertainment, not income.',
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

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Tilt Rips',
  operatingSystem: 'Android, iOS',
  applicationCategory: 'EntertainmentApplication',
  description:
    'Tilt Rips is a pack-opening app: users rip digital packs to reveal real physical trading cards, then vault them, sell eligible cards back, or ship them home. Pulls are random. Adults only.',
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
      className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
    >
      {label}
      <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

export default async function TiltRipsLandingPage() {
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
              <li className="text-slate-300">Tilt Rips</li>
            </ol>
          </nav>

          {/* Disclosure at the top */}
          <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed mb-8">
            {DISCLOSURE}
          </p>

          {/* Cinematic hero */}
          <header className="mb-10">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-sky-400 bg-sky-500/10 border-sky-500/25 mb-4">
              Pack-Opening App · Real Trading Cards
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-5">
              The pack is digital. The cards inside are real.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-4">
              Tilt Rips takes the best three seconds in collecting — the rip, the reveal, the
              not-knowing — and puts it in an app. You open digital packs of Pokémon, One Piece
              and sports cards, and what comes out is not a picture of a card: it is a real
              physical trading card, drawn from sealed inventory and held for you.
            </p>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
              This page is the honest tour: how a Tilt Rips rip works, what you can do with your
              pulls, what my referral code does at signup — join me on Tilt Rips and get a free
              Dollar Pack — and the part most promo pages skip: after that free pack, packs cost
              money and pulls are random, so this is entertainment spending, not a way to make
              money. Go in with that straight, and the rip is genuinely fun.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={offerPrimaryImage('tilt-rips')!.src}
              alt={offerPrimaryImage('tilt-rips')!.alt}
              width={offerPrimaryImage('tilt-rips')!.width}
              height={offerPrimaryImage('tilt-rips')!.height}
              className="block w-full aspect-[4/3] sm:aspect-[16/9] object-cover object-top rounded-2xl border border-slate-800 mb-3"
            />
            <p className="text-xs text-slate-500 mb-8">{offerPrimaryImage('tilt-rips')!.caption}</p>

            <div className="flex flex-wrap items-center gap-4">
              <CopyCodeButton code={REFERRAL_CODE} label="My Tilt Rips referral code" />
              <CtaButton label="Get Tilt Rips with code HMB2SY" />
            </div>
          </header>

          {/* What Tilt Rips is — offer block */}
          <section aria-label="What Tilt Rips is" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-3">What Tilt Rips is</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-5">
              Tilt Rips is a pack-opening app and website for collectors. Instead of hunting
              store shelves for sealed product, you rip a digital pack on your phone or in your
              browser — and every pack contains real trading cards. Keep your pulls in your
              vault, sell eligible cards back instantly, or ship your favorites straight to
              your door. I joined Tilt Rips myself; it is on my tools page with these same notes.
            </p>
            <ul className="space-y-3 mb-6">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              <strong className="text-slate-200">Pricing:</strong> your first Dollar Pack is
              free when you join with code {REFERRAL_CODE}. After that, packs are bought inside
              the app, at the prices Tilt Rips shows there — there is no checkout on this page.
              The button takes you to Tilt Rips through my referral link.
            </p>
            <CtaButton label="Join Tilt Rips — free Dollar Pack" />
          </section>

          {/* How Tilt Rips works */}
          <OfferGallery slug="tilt-rips" name="Tilt Rips" />

          <section aria-label="How Tilt Rips works" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">How Tilt Rips works</h2>
            <ol className="space-y-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">
                    <span className="text-sky-400 mr-2">{i + 1}.</span>{step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Why people rip */}
          <section aria-label="Why people rip on Tilt Rips" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Why people rip</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Nobody opens packs because it is a sensible investment strategy. People open packs
              because the reveal is a rush, because a card you have been chasing is a beautiful
              thing to hold, and because building a collection one pull at a time is its own
              hobby. Tilt Rips takes the parts of that hobby that are getting harder in the
              physical world — finding sealed product at all, at prices that are not pure resale
              markup — and puts them behind one button.
            </p>
            <p className="text-base text-slate-300 leading-relaxed mb-6">
              And it adds one thing the physical world cannot: every pull comes with an instant
              decision. Vault it, sell it back on the spot, or ship it home. The collectors I
              know who enjoy it most treat it exactly like a hobby budget — a set amount that
              buys entertainment and cardboard, where a big pull is a story, not a salary. That
              framing is the difference between Tilt Rips being fun and Tilt Rips being a
              problem, and it is why this page keeps repeating it.
            </p>
          </section>

          {/* Vault, sell back, or ship */}
          <section aria-label="What happens to your pulls on Tilt Rips" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Vault, sell back, or ship: your pulls, your call</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              A pull on Tilt Rips is a real physical card, held in sealed inventory and tied to
              your account — while it sits in your vault, Tilt Rips says the cards are physically
              stored and insured. When you want out of a card, eligible cards can be sold back
              instantly through the app’s buyback, for credit at the rate the app shows. When
              you want the card itself, you can have it shipped straight to your door.
            </p>
            <p className="text-base text-slate-300 leading-relaxed mb-6">
              Read that buyback line honestly: instant credit at the app’s rate is a convenience
              price, not a promise that a card holds its value. Card values move with the
              market — down as well as up — and most packs will be worth less than they cost.
              The vault, the buyback and shipping are tools for collectors, not an exit that
              turns pack opening into profit.
            </p>
          </section>

          {/* Referral code section */}
          <section aria-label="Tilt Rips referral code" className="mb-10 bg-sky-950/30 border border-sky-500/25 rounded-2xl p-6">
            <h2 className="text-xl font-extrabold text-white mb-4">Tilt Rips referral code: what HMB2SY does</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Join me on Tilt Rips and get a free Dollar Pack. Use code HMB2SY. That is the
              whole deal, in my own words: the code tells Tilt Rips which existing user sent
              you, and signing up with it attaches the current free-pack join offer to your
              account. The app may ask you to install it and verify your identity to claim the
              promotional pack — check what the app shows you during signup rather than trusting
              any web page, including this one, for the fine print.
            </p>
            <p className="text-base text-slate-300 leading-relaxed mb-6">
              Full honesty, because this is the part disclosure exists for: the code is mine.
              When you join through my link, I may earn a referral reward at no extra cost to
              you. The free Dollar Pack is a first rip, not a bankroll — after it, every pack
              costs money, and the honest way to enjoy Tilt Rips is with a collecting budget
              you would be fine spending on the fun alone.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <CopyCodeButton code={REFERRAL_CODE} label="My Tilt Rips referral code" />
              <CtaButton label="Join Tilt Rips with my link" />
            </div>
          </section>

          {/* Read this before you spend */}
          <section aria-label="Read this before you spend on Tilt Rips" className="mb-10 bg-slate-900 border border-amber-500/25 rounded-2xl p-5 sm:p-6">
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
                <span className="text-sm sm:text-base text-slate-300 leading-relaxed">Tilt Rips is adults only — 17+ on the App Store, 18+ on Google Play. If that is not you, Tilt Rips is not available to you.</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-sm sm:text-base text-slate-300 leading-relaxed">And the simplest test of all: if opening packs stops being fun, stop opening packs.</span>
              </li>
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
                    <li key={a.slice(0, 32)} className="flex items-start gap-2.5">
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
                    <li key={c.slice(0, 32)} className="flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-slate-300 leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Packed pointer */}
          <p className="mb-10 text-sm sm:text-base text-slate-400 leading-relaxed">
            Ripping packs on more than one app? Tilt Rips pulls are raw real cards you vault,
            sell back, or ship. If you would rather pull professionally graded cards in slabs,
            see my{' '}
            <Link href="/landing/packed" className="text-sky-400 hover:text-sky-300 underline underline-offset-2">honest notes on Packed</Link>
            {' '}— the other pack-opening app I use, iPhone only, with my code there too. Both
            are chance-based collecting: read the fine print on either before you spend.
          </p>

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
            <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
              <CopyCodeButton code={REFERRAL_CODE} label="My Tilt Rips referral code" />
            </div>
            <CtaButton label="Get Tilt Rips — enter code HMB2SY" />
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

          {/* Footer disclosure */}
          <footer className="border-t border-slate-800 pt-6 mt-10">
            <p className="text-xs text-slate-500 leading-relaxed mb-3">{DISCLOSURE}</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Tilt Rips is also listed on my{' '}
              <Link href="/tools" className="text-slate-300 hover:text-white underline underline-offset-2">tools and programs page</Link>
              {' '}with the same code and notes in short form, and in short form on my{' '}
              <Link href="/offers/tilt-rips" className="text-slate-300 hover:text-white underline underline-offset-2">Tilt Rips overview page</Link>
              .
            </p>
          </footer>

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
