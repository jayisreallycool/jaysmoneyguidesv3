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
 * Freecash overview page — a static sibling of the data-driven
 * /offers/[slug] pages. Freecash is not a ClickBank offer (it is a free
 * rewards platform reached through Jay's referral link), so it cannot use
 * the Offer catalog, whose CTAs append ClickBank tracking IDs and whose
 * template copy refers to a ClickBank order form. This page mirrors the
 * same layout and disclosure pattern with Freecash-accurate copy.
 *
 * The referral link below must stay byte-exact: https://freecash.com/r/MulaMoney
 */

const REFERRAL_URL = 'https://freecash.com/r/MulaMoney';
const PAGE_URL = `${SITE}/offers/freecash`;

const DISCLOSURE =
  'Affiliate disclosure: this page contains a referral link. If you sign up through it, I may earn a commission at no extra cost to you. Freecash is free to join either way.';

const FEATURES = [
  'Play games and try apps to earn rewards',
  'Take surveys and earn cashback on shopping',
  'Free to join — no product to buy',
  '$10 bonus when you join with the link on this page',
  'Each offer states its reward and conditions up front',
];

const ADVANTAGES = [
  'Free to join, so the only investment is your time',
  'It bolts small rewards onto gaming and spare time you were probably spending anyway',
  'The model is transparent: companies pay for trials, surveys and attention, and you get a share',
];

const CONSIDERATIONS = [
  'This is not a get-rich scheme and it is not income — in my experience it took over 2 hours to earn $5',
  'Even after I earned the minimum to cash out, my cashout took 5 days to arrive',
  'Long game offers can be a poor trade for your hours; read each offer\u2019s conditions before you start it',
  'Cashout options and thresholds are set by Freecash and can change — check them in your account before grinding an offer',
];

const FAQS = [
  {
    question: 'What is Freecash?',
    answer:
      'Freecash is a free rewards platform: play games, try apps, take surveys and earn cashback. Companies pay for that attention and activity, and Freecash shares part of it with you as rewards when you complete offers.',
  },
  {
    question: 'How much can I earn on Freecash?',
    answer:
      'Slowly. In my own experience it took over 2 hours to earn $5. This is not a get-rich scheme and it is not income — it is slow side cash at best, and your time is the real price. Results vary by the offers you complete and which offers are available to you, so be skeptical of anyone who quotes you a guaranteed amount.',
  },
  {
    question: 'How do I cash out, and how long does it take?',
    answer:
      'Freecash shows its current cashout options inside your account once you have a balance. In my case, after I earned the minimum to cash out, it still took 5 days for the cashout to arrive — so do not count on this money being instant. Options and thresholds are set by Freecash and can change, so check them in your account before you start a long offer.',
  },
  {
    question: 'Is the button on this page a referral link?',
    answer:
      'Yes. If you sign up through it, I may earn a referral commission at no extra cost to you — Freecash is free to join either way, and joining through my link comes with a $10 bonus.',
  },
];

const RELATED_SLUGS = [
  'freecash-review-get-paid-to-play-games',
  'best-affiliate-programs-for-beginners',
  'is-affiliate-marketing-worth-it',
];

export const metadata: Metadata = {
  title: 'Freecash — Honest Overview & How It Pays',
  description:
    'Freecash: get paid for playing games, trying apps, surveys and cashback. Honest overview, how it pays, realistic expectations and FAQs — with a referral disclosure.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: `Freecash — Honest Overview & How It Pays | ${SITE_NAME}`,
    description:
      'Freecash: get paid for playing games, trying apps, surveys and cashback. Honest overview, how it pays, realistic expectations and FAQs — with a referral disclosure.',
    images: [{ url: `${SITE}${offerPrimaryImage('freecash')!.src}`, width: offerPrimaryImage('freecash')!.width, height: offerPrimaryImage('freecash')!.height, alt: offerPrimaryImage('freecash')!.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Freecash — Honest Overview & How It Pays | ${SITE_NAME}`,
    description:
      'Freecash: get paid for playing games, trying apps, surveys and cashback. Honest overview, how it pays, realistic expectations and FAQs — with a referral disclosure.',
    images: [`${SITE}${offerPrimaryImage('freecash')!.src}`],
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Freecash — Honest Overview & How It Pays',
  description:
    'Freecash is a rewards platform: play games, try apps, take surveys and earn cashback. Not life-changing money, but real — and joining with the link on this page comes with a $10 bonus.',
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
    { '@type': 'ListItem', position: 3, name: 'Freecash', item: PAGE_URL },
  ],
};

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Freecash',
  description:
    'Freecash is a rewards platform: play games, try apps, take surveys and earn cashback. Free to join; rewards vary by the offers you complete.',
  category: 'Rewards & Side Money',
  brand: { '@type': 'Brand', name: 'Freecash' },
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
      className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
    >
      {label}
      <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

export default async function FreecashOfferPage() {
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
              <li className="text-slate-300">Freecash</li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/25 mb-4">
              Rewards &amp; Side Money
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Freecash
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-6">
              Join Freecash with my link and get a $10 bonus. Play games you love and get rewarded.
            </p>

            {/* Disclosure near the top */}
            <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed mb-6">
              {DISCLOSURE}
            </p>

            <CtaButton label="Join Freecash — get the $10 bonus" />
          </header>

          {/* Intro / value proposition */}
          <section aria-label="What Freecash is" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-3">What Freecash is</h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Freecash is a rewards platform: play games, try apps, take surveys and earn cashback,
              and the platform pays you a share of what companies spend to get that attention. Its
              own framing is the honest one — not life-changing money, but real. There is no product
              to buy and no course to sell you later; the money comes from the companies behind the
              offers.
            </p>
          </section>

          {/* Jay's real experience — read this before you start */}
          <section aria-label="My real Freecash experience" className="mb-10 bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-3">My real experience — read this first</h2>
            <div className="space-y-3 text-base text-slate-300 leading-relaxed">
              <p>
                I use Freecash myself, so here is the part the ads skip:{' '}
                <strong className="text-white">it took me over 2 hours to earn $5.</strong>{' '}
                This is <strong className="text-white">not a get-rich scheme</strong>, and it is
                not income. It is slow side cash at best, and your time is the real price you pay.
              </p>
              <p>
                And earning it is only half the wait. After I earned the minimum to cash out,{' '}
                <strong className="text-white">my cashout took 5 days to arrive.</strong> So even
                when you do everything right, do not expect the money in your account the same day.
              </p>
              <p>
                Who it can make sense for: you were going to play the game or kill the spare time
                anyway, and a few slow dollars on top feels like a bonus. Who should skip it: if
                you need real money, or you need it fast, this is the wrong tool — your hours are
                worth more somewhere else. My results are just my experience; yours will vary by
                the offers you complete.
              </p>
            </div>
          </section>

          {/* Features */}
          <OfferGallery slug="freecash" name="Freecash" />

          <section aria-label="Freecash features" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-4">Features &amp; benefits</h2>
            <ul className="space-y-3">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Honest notes */}
          <section aria-label="Honest notes on Freecash" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">The honest notes</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-emerald-400 mb-3">What is good</h3>
                <ul className="space-y-2.5">
                  {ADVANTAGES.map((a) => (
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

          {/* How it pays */}
          <section aria-label="How Freecash pays" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-2">How it pays</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-1">
              Freecash is free to join. You earn by completing offers — reaching levels in games,
              trying apps, finishing surveys, or shopping with cashback — and each offer states its
              reward and its conditions up front.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Cashout options are shown inside your Freecash account once you have a balance. They
              are set by Freecash and can change, so check them there rather than trusting any
              summary — including this one.
            </p>
            <CtaButton label="Start earning on Freecash" />
          </section>

          {/* Another way people play in apps */}
          <p className="mb-10 text-sm sm:text-base text-slate-400 leading-relaxed">
            A different model entirely: instead of earning small rewards for free, some players
            compete in skill games with real entry fees. If that is more your speed, read my{' '}
            <Link href="/offers/triumph" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">honest notes on Triumph</Link>
            {' '}first — it is 18+, iPhone only, and your own money is on the line in every match,
            which is exactly why the fine print matters.
          </p>

          {/* FAQ */}
          <section aria-label="Freecash questions" className="mb-10">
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
          <section aria-label="Get Freecash" className="mb-12 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6 text-center">
            <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto mb-3" aria-hidden="true" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl mx-auto mb-4">{DISCLOSURE}</p>
            <CtaButton label="Join Freecash with my link" />
            <p className="text-xs text-slate-500 mt-3">Free to join — rewards vary by the offers you complete</p>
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

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
