import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/server/JsonLd';
import { PackPeek } from '@/components/client/PackPeek';
import { SITE, SITE_NAME, faqSchema, personSchema } from '@/lib/seo';
import { HUB_PROJECT_LINKS } from '@/lib/hub-links';
import {
  Check, ChevronRight, Home, ArrowRight, ArrowDown,
  PenLine, CalendarDays, Pin, Mail, Phone,
} from 'lucide-react';

const PAGE_URL = `${SITE}/game-promo-pack`;
const COVER_URL = 'https://guide-vault-assets.vercel.app/game-promo-pack-portrait.png';
const STRIPE_MAIN = 'https://buy.stripe.com/7sY6oH99GbrA4Lw6368N20q';
const STRIPE_FIRST10 = 'https://buy.stripe.com/8x200jclSanwfqa0IM8N201';
const VAULT_URL = 'https://the-guide-vault.vercel.app';
const RIVALARCADE_URL = HUB_PROJECT_LINKS[0].href;

export const metadata: Metadata = {
  title: '30-Day Game Promo Pack — $19',
  description:
    'Post about your game daily for 30 days: 30 ready-to-post templates with hooks, captions and image ideas, a 30-day calendar and platform how-tos. One-time $19.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: `30-Day Game Promo Pack — $19 | ${SITE_NAME}`,
    description:
      '30 ready-to-post social templates, a day-by-day calendar, and plain-English how-tos for Facebook, Facebook groups, and Pinterest. One-time $19, no subscription.',
    images: [{ url: COVER_URL, width: 1280, height: 1920, alt: '30-Day Game Promo Pack cover — 30 days of game posts, done for you. $19 one-time.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `30-Day Game Promo Pack — $19 | ${SITE_NAME}`,
    description:
      '30 ready-to-post social templates, a day-by-day calendar, and plain-English how-tos for Facebook, Facebook groups, and Pinterest. One-time $19, no subscription.',
    images: [COVER_URL],
  },
};

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: '30-Day Game Promo Pack — $19',
  description:
    'The 30-Day Game Promo Pack: 30 ready-to-post social templates, a 30-day posting calendar, and how-to notes for Facebook, Facebook groups, and Pinterest. One-time $19.',
  url: PAGE_URL,
  isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE },
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  inLanguage: 'en-US',
};

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: '30-Day Game Promo Pack',
  description:
    '30 ready-to-post social media templates — each with a hook, a full caption, and an image idea — plus a 30-day posting calendar and how-to notes for Facebook, Facebook groups, and Pinterest.',
  image: COVER_URL,
  url: PAGE_URL,
  brand: { '@type': 'Brand', name: SITE_NAME },
  offers: {
    '@type': 'Offer',
    url: PAGE_URL,
    priceCurrency: 'USD',
    price: '19.00',
    availability: 'https://schema.org/InStock',
  },
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: '30-Day Game Promo Pack', item: PAGE_URL },
  ],
};

const CALENDAR: { day: number; label: string; tone?: 'filled' | 'accent' | 'green' }[] = [
  { day: 1, label: 'Hook', tone: 'filled' }, { day: 2, label: 'Demo' }, { day: 3, label: 'Score', tone: 'green' },
  { day: 4, label: 'How-to' }, { day: 5, label: 'Poll' }, { day: 6, label: 'Challenge', tone: 'accent' }, { day: 7, label: 'Recap' },
  { day: 8, label: 'Feature' }, { day: 9, label: 'Story', tone: 'filled' }, { day: 10, label: 'Clip' },
  { day: 11, label: 'Rival', tone: 'green' }, { day: 12, label: 'Tips' }, { day: 13, label: 'Live' }, { day: 14, label: 'Milestone', tone: 'accent' },
  { day: 15, label: 'Halfway' }, { day: 16, label: 'FAQ' }, { day: 17, label: 'Rematch', tone: 'filled' },
  { day: 18, label: 'Art' }, { day: 19, label: 'Leader', tone: 'green' }, { day: 20, label: 'Tease' }, { day: 21, label: 'Recap' },
  { day: 22, label: 'Event', tone: 'accent' }, { day: 23, label: 'How-to' }, { day: 24, label: 'Quote' },
  { day: 25, label: 'Challenge', tone: 'filled' }, { day: 26, label: 'Behind' }, { day: 27, label: 'Pin it', tone: 'green' }, { day: 28, label: 'Countdown' },
  { day: 29, label: 'Invite' }, { day: 30, label: 'Finale', tone: 'accent' },
];

const INSIDE = [
  {
    icon: PenLine,
    title: '30 ready-to-post templates',
    text: 'One for every day, each built the same clear way so you never guess what to write.',
    items: [
      <><strong className="text-slate-100">Hook</strong> — the first line that stops the scroll</>,
      <><strong className="text-slate-100">Caption</strong> — full text with blanks for your game, score &amp; link</>,
      <><strong className="text-slate-100">Image idea</strong> — exactly what screenshot or photo to use</>,
      <><strong className="text-slate-100">Call to action</strong> — play, beat the score, tag a rival, save the Pin</>,
    ],
  },
  {
    icon: CalendarDays,
    title: '30-day posting calendar',
    text: 'See the whole month at once, so promos build on each other instead of repeating.',
    items: [
      <>Day-by-day plan, Days 1–30</>,
      <>Best platform noted for each day</>,
      <>Weekly rhythm: hook → demo → challenge → recap</>,
      <>Space to tick off posts as you go</>,
    ],
  },
  {
    icon: Pin,
    title: 'How-to notes for 3 platforms',
    text: 'Short, specific notes — not generic social media advice.',
    items: [
      <><strong className="text-slate-100">Facebook</strong> — profile &amp; Page posts that get comments</>,
      <><strong className="text-slate-100">Facebook groups</strong> — how to promote without getting flagged as spam</>,
      <><strong className="text-slate-100">Pinterest</strong> — turning one screenshot into a Pin that keeps sending traffic</>,
    ],
  },
];

const WEEKS = [
  {
    span: 'Week 1 · Days 1–7',
    title: 'Get discovered',
    text: 'Launch hook, how-to-play, first challenge, and a recap. People learn what your game is and how a run works.',
  },
  {
    span: 'Week 2 · Days 8–14',
    title: 'Show depth',
    text: 'Feature spotlights, best-score posts, behind-the-scenes, and a milestone. One game starts to feel like a world.',
  },
  {
    span: 'Week 3 · Days 15–21',
    title: 'Create rematches',
    text: 'Halfway challenge, leaderboards, “beat my score” and tag-a-rival posts. This is where comments turn into players.',
  },
  {
    span: 'Week 4 · Days 22–30',
    title: 'Finish strong',
    text: 'Countdown, event push, best-of-the-month recap, and a finale invite that sets up your next 30 days.',
  },
];

const FOR_YOU = [
  'You have a live indie, mobile, browser, or arcade-style game and need players',
  'You post once, go quiet for a week, then don’t know what to say next',
  'You can take screenshots or short clips, but writing captions slows you down',
  'You want to use Facebook, groups, and Pinterest without hiring a marketer',
  'You have 10–15 minutes a day to promote',
];

const NOT_FOR_YOU = [
  'Your game isn’t playable yet — finish a public link or demo first',
  'You want ads management or influencer outreach — this pack is organic posting only',
  'You expect templates alone to go viral — they make you consistent; consistency is the point',
  'You need video scripts — this pack is built around posts, images, and Pins',
];

const STEPS = [
  {
    n: 'Step 1',
    title: 'Open today’s template',
    text: 'Find today’s date on the calendar. It tells you the template number and best platform.',
  },
  {
    n: 'Step 2',
    title: 'Fill in 3 blanks',
    text: 'Your game name, one real score or moment, and your play link. Add the screenshot the template asks for.',
  },
  {
    n: 'Step 3',
    title: 'Post & reply',
    text: 'Post it, then reply to every comment for the first hour. That’s the whole routine — about 10 minutes.',
  },
];

const PRICE_INCLUDES = [
  '30 templates — hook, caption & image idea for each day',
  '30-day posting calendar (day-by-day plan)',
  'How-to notes for Facebook, Facebook groups & Pinterest',
  'Works for any game you can screenshot and link to',
];

const CONTENTS: [string, string][] = [
  ['Social templates', '30'],
  ['Hooks (one per template)', '30'],
  ['Full captions with fill-in blanks', '30'],
  ['Image / screenshot ideas', '30'],
  ['Posting calendar', '30 days'],
  ['Platform how-to notes', '3 guides'],
  ['Platforms', 'FB · Groups · Pinterest'],
  ['Price', '$19 once'],
];

const FAQS = [
  {
    question: 'What kind of game does this work for?',
    answer:
      'Any game people can play from a link or download — indie, mobile, browser, and arcade-style games work best because the templates lean on screenshots, scores, short runs, and challenges. If your game has none of those, you’ll adapt a few templates, but the calendar and captions still give you a full month of posts.',
  },
  {
    question: 'Do I need a big following?',
    answer:
      'No. The pack is designed for starting small: profile and Page posts, the right Facebook groups, and Pinterest Pins that keep working after posting day. Several templates are specifically for getting your first comments, challenges, and rematches.',
  },
  {
    question: 'How much time does it take each day?',
    answer:
      'About 10–15 minutes: open the day’s template, swap in your game name, score, and link, attach the screenshot it asks for, post, and reply to early comments. The calendar removes the “what should I post?” time entirely.',
  },
  {
    question: 'Can I reuse it after 30 days?',
    answer:
      'Yes. Run it again next month with new screenshots, new scores, and a new challenge. The hooks and structures stay useful; the specifics come from your latest gameplay, so it doesn’t read as a repeat.',
  },
  {
    question: 'How do I pay?',
    answer:
      'Click any “Get the pack” button to go to secure Stripe checkout. Pay the one-time $19 by card — no subscription, no account needed.',
  },
  {
    question: 'How do I get the pack after I pay?',
    answer:
      'Checkout takes you straight to the download page — no waiting for an email. Save the PDF to your phone or computer and open Day 1. If the download ever gives you trouble, email jaysmoneyguides@zohomail.com and I’ll sort it out.',
  },
  {
    question: 'What if my game is on a platform other than Facebook or Pinterest?',
    answer:
      'The hooks and captions still work anywhere you can post an image and a caption. The how-to notes are specific to Facebook, Facebook groups, and Pinterest, because that’s where this routine was built and tested.',
  },
];

const BUY_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 hover:bg-orange-400 text-white font-extrabold px-7 py-3.5 transition-colors';

function calTone(tone?: string) {
  switch (tone) {
    case 'filled':
      return 'bg-slate-100 text-slate-950 border-slate-100';
    case 'accent':
      return 'bg-orange-500 text-white border-orange-500';
    case 'green':
      return 'bg-emerald-500/10 text-emerald-200 border-emerald-500/30';
    default:
      return 'bg-slate-900 text-slate-200 border-slate-800';
  }
}

export default function GamePromoPackPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd data={personSchema()} />

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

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
              <li className="text-slate-300">30-Day Game Promo Pack</li>
            </ol>
          </nav>

          {/* HERO */}
          <header className="mb-14">
            <div className="grid gap-10 lg:grid-cols-2 items-start">
              <div>
                <span className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  For indie &amp; mobile game creators
                </span>
                <h1 className="page-title font-extrabold tracking-tight text-white mb-5">
                  Post about your game every day. <span className="text-orange-400">For 30 days.</span> Without staring at a blank caption.
                </h1>
                <p className="lead-intro max-w-xl mb-6">
                  The 30-Day Game Promo Pack gives you a ready-to-post plan: 30 social templates —
                  each with a hook, a full caption, and an image idea — plus a day-by-day calendar
                  and plain-English how-tos for Facebook, Facebook groups, and Pinterest.
                </p>
                <div className="flex flex-wrap gap-3 items-center">
                  <a href={STRIPE_FIRST10} target="_blank" rel="noopener noreferrer" className={BUY_CLASS}>
                    First buyer: get the pack — $9 with FIRST10
                  </a>
                  <a
                    href="#inside"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-600 text-slate-100 font-bold px-6 py-3.5 hover:border-slate-400 transition-colors"
                  >
                    See what’s inside <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
                <p className="text-sm text-slate-400 mt-4">
                  <strong className="text-slate-200">Regular price $19 one-time, no subscription.</strong>{' '}
                  The FIRST10 checkout above is $9 for the first buyer only — once it&rsquo;s claimed, it&rsquo;s gone.
                  Secure checkout via Stripe, instant download after payment.
                </p>
                <div className="grid grid-cols-4 mt-8 border border-slate-800 rounded-2xl bg-slate-900 overflow-hidden" aria-label="Pack at a glance">
                  {[
                    ['30', 'templates, one per day'],
                    ['3', 'platforms covered'],
                    ['30 days', 'calendar included'],
                    ['$19', 'one-time price'],
                  ].map(([b, s], i) => (
                    <div key={s} className={`p-3.5 ${i > 0 ? 'border-l border-slate-800' : ''}`}>
                      <b className="block text-xl sm:text-2xl font-black text-white leading-none">{b}</b>
                      <span className="text-[11px] sm:text-xs text-slate-400 font-semibold">{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calendar visual */}
              <div aria-hidden="true">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                  <div className="flex justify-between items-center mb-4">
                    <b className="text-xs font-bold tracking-widest uppercase text-slate-200">Your 30 days</b>
                    <span className="text-[11px] font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-300 px-2 py-0.5 rounded-full">
                      Days 1–30 planned
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {CALENDAR.map((c) => (
                      <div
                        key={c.day}
                        className={`aspect-square rounded-lg border flex flex-col items-start justify-between p-1.5 text-[11px] font-bold leading-none ${calTone(c.tone)}`}
                      >
                        {c.day}
                        <small className="hidden sm:block text-[8px] font-medium uppercase tracking-wide opacity-70">{c.label}</small>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 border border-dashed border-orange-500/40 bg-orange-500/10 rounded-xl p-4">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-orange-300">
                      Day 6 · Challenge post — template
                    </span>
                    <h3 className="text-base font-bold text-white leading-snug mt-1.5">
                      “60 seconds. How many can you get?”
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mt-1">
                      <strong className="text-slate-100">Hook + caption + image idea</strong> are written
                      for you. Swap in your game name, score, and screenshot — post in under 10 minutes.
                    </p>
                  </div>
                </div>
                <div className="mt-3 bg-slate-100 text-slate-950 rounded-xl px-4 py-3">
                  <b className="text-sm block">Made from a real promo routine</b>
                  <span className="text-sm opacity-80 leading-snug block mt-0.5">
                    Built around the kind of daily posts that drive clicks for a live game — hooks,
                    challenges, recaps, and rematches.
                  </span>
                </div>
              </div>
            </div>
          </header>

          {/* WHAT'S INSIDE */}
          <section id="inside" aria-labelledby="inside-heading" className="page-section mb-14 scroll-mt-24">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">What’s inside</p>
            <h2 id="inside-heading" className="section-title font-black text-white mb-3">
              Everything is written. You just customize and post.
            </h2>
            <p className="lead-intro max-w-2xl mb-8">
              No course to watch. No 80-page ebook. Three practical files you can open on your phone
              and use the same day.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {INSIDE.map(({ icon: Icon, title, text, items }) => (
                <article key={title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-orange-300" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-black text-white leading-snug mb-1.5">{title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{text}</p>
                  <ul className="mt-3">
                    {items.map((item, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-300 py-2 border-t border-slate-800">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* PEEK INSIDE */}
          <section aria-labelledby="peek-heading" className="page-section mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">Peek inside</p>
            <h2 id="peek-heading" className="section-title font-black text-white mb-3">
              Four real templates from the pack
            </h2>
            <p className="lead-intro max-w-2xl mb-8">
              Tap a day to see its hook, caption structure, and image idea. The full pack has all 30,
              written in this same format.
            </p>
            <PackPeek />
          </section>

          {/* THE MONTH AT A GLANCE */}
          <section aria-labelledby="weeks-heading" className="page-section mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">The month at a glance</p>
            <h2 id="weeks-heading" className="section-title font-black text-white mb-3">
              Each week has a job to do
            </h2>
            <p className="lead-intro max-w-2xl mb-8">
              You’re not posting randomly. The calendar is sequenced so new people discover you, try
              the game, come back, and bring someone with them.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WEEKS.map((w) => (
                <div key={w.span} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-orange-300">{w.span}</span>
                  <h3 className="text-base font-black text-white mt-2 mb-1.5">{w.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{w.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* WHO IT'S FOR */}
          <section aria-labelledby="who-heading" className="page-section mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">Who it’s for</p>
            <h2 id="who-heading" className="section-title font-black text-white mb-8">
              Built for solo creators and tiny teams
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6">
                <h3 className="text-base font-black text-white mb-2">✓ This is for you if…</h3>
                <ul>
                  {FOR_YOU.map((item) => (
                    <li key={item} className="text-sm sm:text-base text-slate-300 leading-relaxed py-2.5 border-t border-slate-800">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-base font-black text-white mb-2">It’s not for you if…</h3>
                <ul>
                  {NOT_FOR_YOU.map((item) => (
                    <li key={item} className="text-sm sm:text-base text-slate-300 leading-relaxed py-2.5 border-t border-slate-800">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3 mt-4">
              {STEPS.map((s, i) => (
                <div
                  key={s.n}
                  className={`rounded-2xl p-5 ${i === 0 ? 'bg-slate-100 text-slate-950' : i === 1 ? 'bg-orange-500 text-white' : 'bg-emerald-600 text-white'}`}
                >
                  <b className="text-xs font-bold uppercase tracking-widest opacity-85">{s.n}</b>
                  <h3 className="text-lg font-black mt-1.5 mb-1">{s.title}</h3>
                  <p className="text-sm leading-relaxed opacity-90">{s.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* PRICING */}
          <section id="buy" aria-labelledby="buy-heading" className="page-section mb-14 scroll-mt-24">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">Pricing</p>
            <h2 id="buy-heading" className="section-title font-black text-white mb-3">
              One pack. One price. No subscription.
            </h2>
            <p className="lead-intro max-w-2xl mb-8">
              Less than the cost of boosting a single post — and you can reuse the 30 days again next
              month with new screenshots and scores.
            </p>
            <div className="grid gap-5 lg:grid-cols-5 items-start">
              <div className="lg:col-span-3 bg-slate-900 border border-slate-700 rounded-3xl p-7 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-amber-400/20" aria-hidden="true" />
                <div className="relative">
                  <div className="text-xs font-bold tracking-widest uppercase text-slate-400">
                    30-Day Game Promo Pack
                  </div>
                  <div className="text-6xl font-black text-white leading-none tracking-tight mt-3">
                    <sup className="text-2xl align-top relative top-3">$</sup>19
                  </div>
                  <p className="text-slate-300 mt-2">One-time payment · Yours to keep · Reuse every month</p>
                  <ul className="mt-5">
                    {PRICE_INCLUDES.map((item) => (
                      <li key={item} className="flex gap-2.5 text-base text-slate-200 py-2.5 border-t border-slate-800">
                        <Check className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={STRIPE_MAIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-7 py-4 text-base transition-colors"
                  >
                    Get the pack — $19
                  </a>
                  <p className="text-sm text-slate-400 text-center mt-3 leading-relaxed">
                    Secure checkout via Stripe. One-time payment — no subscription. Right after
                    checkout you’ll land on the download page and save the PDF straight to your device.
                  </p>
                  <p className="text-xs text-slate-500 text-center mt-2">
                    <a href={STRIPE_FIRST10} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-slate-300">
                      First buyer? Get $10 off with code FIRST10 — use this checkout →
                    </a>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={COVER_URL}
                  alt="30-Day Game Promo Pack cover — 30 days of game posts, done for you. $19 one-time."
                  width={1280}
                  height={1920}
                  className="w-full h-auto block rounded-xl border border-slate-800 mb-5"
                />
                <h3 className="text-lg font-black text-white mb-2">Exactly what you get</h3>
                <table className="w-full text-sm sm:text-base" aria-label="Pack contents">
                  <tbody>
                    {CONTENTS.map(([k, v]) => (
                      <tr key={k} className="border-b border-slate-800 last:border-b-0">
                        <th scope="row" className="text-left font-medium text-slate-300 py-2.5 pr-3 align-top">{k}</th>
                        <td className="text-right font-semibold text-slate-100 whitespace-nowrap py-2.5">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-sm text-slate-400 leading-relaxed mt-4">
                  Delivered as easy-to-open files you can read on phone or computer, copy captions
                  straight from, and print the calendar if you want it on your wall.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq-heading" className="page-section mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">Questions</p>
            <h2 id="faq-heading" className="section-title font-black text-white mb-8">Before you buy</h2>
            <div className="space-y-4 max-w-3xl">
              {FAQS.map((f) => (
                <div key={f.question} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">{f.question}</h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                    {f.question === 'How do I get the pack after I pay?' ? (
                      <>
                        Checkout takes you straight to the download page — no waiting for an email.
                        Save the PDF to your phone or computer and open Day 1. If the download ever
                        gives you trouble, email{' '}
                        <a href="mailto:jaysmoneyguides@zohomail.com" className="text-slate-200 underline underline-offset-2">
                          jaysmoneyguides@zohomail.com
                        </a>{' '}
                        and I’ll sort it out.
                      </>
                    ) : (
                      f.answer
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* CONTACT */}
          <section aria-labelledby="contact-heading" className="page-section mb-14">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">Get in touch</p>
              <h2 id="contact-heading" className="text-2xl sm:text-3xl font-black text-white mb-2">
                Questions about the pack? Reach me directly.
              </h2>
              <p className="text-slate-300 leading-relaxed max-w-xl mx-auto mb-6">
                Email or call — I read every message and I’m happy to help you figure out if the pack
                fits your game.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a href="mailto:jaysmoneyguides@zohomail.com" className={BUY_CLASS}>
                  <Mail className="w-4 h-4" aria-hidden="true" /> jaysmoneyguides@zohomail.com
                </a>
                <a
                  href="tel:+18189196631"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-600 text-slate-100 font-bold px-6 py-3.5 hover:border-slate-400 transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" /> (818) 919-6631
                </a>
              </div>
            </div>
          </section>

          {/* FINAL CTA */}
          <section aria-label="Get the pack" className="mb-14 bg-orange-500 rounded-3xl p-8 text-center">
            <h2 className="text-3xl font-black text-white leading-tight mb-2.5">
              Your next 30 posts are already written.
            </h2>
            <p className="text-white/90 leading-relaxed max-w-xl mx-auto mb-6">
              Open the calendar, fill in today’s blanks, and post. Do that for 30 days and your game
              stops being invisible.
            </p>
            <a
              href={STRIPE_MAIN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-slate-950 font-extrabold px-8 py-4 min-w-60 hover:bg-slate-100 transition-colors"
            >
              Get the pack — $19
            </a>
            <p className="text-sm text-white/90 mt-3">
              One-time $19, no subscription. Secure checkout via Stripe.
            </p>
          </section>

          {/* KEEP BUILDING */}
          <section aria-labelledby="keep-heading" className="page-section">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">Keep building</p>
            <h2 id="keep-heading" className="section-title font-black text-white mb-3">Keep building</h2>
            <p className="lead-intro max-w-2xl mb-8">
              Three natural next steps: the full playbook behind these templates, the game they were
              written to promote, and the models to build your next one with.
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <a
                href={VAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
              >
                <h3 className="text-lg font-black text-orange-300 leading-snug mb-2">
                  Indie Game Promo Playbook — the ebook in The Guide Vault
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  The full playbook version of these templates — the complete strategy behind the 30
                  days, in book form, in The Guide Vault ebook store.
                </p>
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 group-hover:text-orange-300 transition-colors mt-4">
                  Read the playbook <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
              <a
                href={RIVALARCADE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
              >
                <h3 className="text-lg font-black text-orange-300 leading-snug mb-2">
                  RivalArcade — free competitive skill games
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  The game these templates were built promoting — free competitive skill games you
                  can play right now, no download needed.
                </p>
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 group-hover:text-orange-300 transition-colors mt-4">
                  Play RivalArcade <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
              <Link
                href="/game-assets"
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
              >
                <h3 className="text-lg font-black text-orange-300 leading-snug mb-2">
                  Low-Poly 3D Asset Library — 381 models for your game
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  Need something to promote? 381 game-ready low-poly models in GLB + OBJ with a
                  commercial license — single packs from $19, or the complete library for $99.
                </p>
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 group-hover:text-orange-300 transition-colors mt-4">
                  Browse the models <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </section>

        </div>
      </div>
      {/* Sticky mobile buy bar — FIRST10 first-buyer checkout (verified unclaimed 2026-12-30) */}
      <div className="fixed inset-x-0 bottom-0 z-40 sm:hidden bg-slate-950/95 backdrop-blur border-t border-slate-800 px-4 py-3">
        <a href={STRIPE_FIRST10} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded-full bg-orange-500 text-white font-bold px-6 py-3.5 min-h-[52px]">
          Get the pack — $9 first buyer (FIRST10)
        </a>
      </div>
    </>
  );
}
