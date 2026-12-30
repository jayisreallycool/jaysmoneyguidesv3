import type { Metadata } from 'next';
import Link from 'next/link';
import { ACTIVE_OFFERS } from '@/lib/offers';
import { offerPrimaryImage } from '@/lib/offer-images';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Offers & Programs — Honest Overviews',
  description:
    'Honest overviews of the offers JaysMoneyGuides covers — Speechelo, Sqribble, Prezentar, Click Wealth System, InstaDoodle, Freecash, Triumph Arcade, Packed and Tilt Rips.',
  alternates: { canonical: `${SITE}/offers` },
  openGraph: {
    type: 'website',
    url: `${SITE}/offers`,
    title: `Offers & Programs — ${SITE_NAME}`,
    description:
      'Honest overviews of the ClickBank offers covered on JaysMoneyGuides — features, pricing, and what is worth knowing before you buy.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'JaysMoneyGuides Offers & Programs' }],
  },
};

const offersPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Offers & Programs — JaysMoneyGuides',
  description:
    'Honest overviews of verified ClickBank offers covered by JaysMoneyGuides, with features, pricing and affiliate disclosures.',
  url: `${SITE}/offers`,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
  hasPart: ACTIVE_OFFERS.map((o) => ({
    '@type': 'WebPage',
    name: `${o.name} — Honest Overview & Pricing`,
    url: `${SITE}/offers/${o.slug}`,
  })),
};

const offersBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Offers & Programs', item: `${SITE}/offers` },
  ],
};

export default function OffersPage() {
  return (
    <>
      <JsonLd data={offersPageSchema} />
      <JsonLd data={offersBreadcrumb} />
      <JsonLd data={personSchema()} />

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="mb-8">
            <h1 className="page-title font-extrabold tracking-tight text-white mb-5">
              Offers & Programs
            </h1>
            <p className="lead-intro mb-6">
              Two separate sections below: ClickBank Offers &amp; Reviews — the five ClickBank programs — and Rewards &amp; Earn Apps — Freecash, Triumph Arcade, Packed and Tilt Rips, which are not ClickBank programs. Each offer gets one page: what it is, what it
              does, what it costs, and the honest notes worth knowing before you buy — no hype and no
              invented claims. These are the offers I actually promote with my own tracked links,
              and my own results — hops, order-form views and all — are published on{' '}
              <Link href="/numbers" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
                My Numbers
              </Link>
              .
            </p>
            <p className="text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed">
              Affiliate disclosure: the offer pages contain affiliate links. If you buy through one, I
              may earn a commission at no extra cost to you. The price you pay is the same either way.
            </p>
          </header>

          <section aria-labelledby="clickbank-heading" id="clickbank" className="scroll-mt-24">
            <h2 id="clickbank-heading" className="text-2xl font-extrabold text-white mb-2">ClickBank Offers &amp; Reviews</h2>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              The five ClickBank programs I promote with tracked HopLinks — creator tools and
              beginner marketing training, each with honest notes and the real price.
            </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ACTIVE_OFFERS.map((o) => (
              <Link
                key={o.slug}
                href={`/offers/${o.slug}`}
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
              >
                {offerPrimaryImage(o.slug) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={offerPrimaryImage(o.slug)!.src}
                    alt={offerPrimaryImage(o.slug)!.alt}
                    width={offerPrimaryImage(o.slug)!.width}
                    height={offerPrimaryImage(o.slug)!.height}
                    loading="lazy"
                    className="block w-full h-44 object-cover object-top rounded-xl border border-slate-800 mb-4"
                  />
                )}
                <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-3 text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                  {o.category}
                </span>
                <p className="text-lg font-extrabold text-white leading-snug mb-1.5">{o.name}</p>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{o.tagline}</p>
                <p className="text-xs text-slate-500 mb-4">{o.priceText}</p>
                <span className="flex items-center gap-1 text-sm text-emerald-400 font-semibold">
                  See the honest overview
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          </section>

          <section aria-labelledby="rewards-apps-heading" id="rewards-apps" className="scroll-mt-24 mt-12">
            <h2 id="rewards-apps-heading" className="text-2xl font-extrabold text-white mb-2">Rewards &amp; Earn Apps</h2>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Not ClickBank programs — these are referral and rewards apps. Rewards are promo or
              referral credit under each app&apos;s terms: Triumph promo cash is for in-app play
              only and is never withdrawable, pack pulls are random, and Triumph/Packed are 18+.
              Entertainment and side rewards, not income.
            </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/offers/freecash"
              className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              {offerPrimaryImage('freecash') && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={offerPrimaryImage('freecash')!.src} alt={offerPrimaryImage('freecash')!.alt} width={offerPrimaryImage('freecash')!.width} height={offerPrimaryImage('freecash')!.height} loading="lazy" className="block w-full h-44 object-cover object-top rounded-xl border border-slate-800 mb-4" />
                )}
                <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-3 text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                Rewards &amp; Side Money
              </span>
              <p className="text-lg font-extrabold text-white leading-snug mb-1.5">Freecash</p>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Join Freecash with my link and get a $10 bonus. Play games you love and get rewarded — plus apps, surveys and cashback.
              </p>
              <p className="text-xs text-slate-500 mb-4">Free to join — rewards vary by the offers you complete</p>
              <span className="flex items-center gap-1 text-sm text-emerald-400 font-semibold">
                See the honest overview
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="/offers/triumph"
              className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              {offerPrimaryImage('triumph') && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={offerPrimaryImage('triumph')!.src} alt={offerPrimaryImage('triumph')!.alt} width={offerPrimaryImage('triumph')!.width} height={offerPrimaryImage('triumph')!.height} loading="lazy" className="block w-full h-44 object-cover object-top rounded-xl border border-slate-800 mb-4" />
                )}
                <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-3 text-amber-400 bg-amber-500/10 border-amber-500/25">
                Skill Games &amp; Real-Money Play
              </span>
              <p className="text-lg font-extrabold text-white leading-snug mb-1.5">Triumph Arcade</p>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Skill games for real cash prizes on iPhone. Join with code VJAMOLD and spin for $1–$100 in promo cash — promo cash is for in-app play only, not withdrawable.
              </p>
              <p className="text-xs text-slate-500 mb-4">18+ — entry fees are real money, play responsibly</p>
              <span className="flex items-center gap-1 text-sm text-amber-400 font-semibold">
                See the honest overview
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="/landing/packed"
              className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              {offerPrimaryImage('packed') && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={offerPrimaryImage('packed')!.src} alt={offerPrimaryImage('packed')!.alt} width={offerPrimaryImage('packed')!.width} height={offerPrimaryImage('packed')!.height} loading="lazy" className="block w-full h-44 object-cover object-top rounded-xl border border-slate-800 mb-4" />
                )}
                <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-3 text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                Pack-Opening App &amp; Collecting
              </span>
              <p className="text-lg font-extrabold text-white leading-snug mb-1.5">Packed</p>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Rip packs of real graded trading cards in the Packed app. Join with my referral code RWURZ9 — the app shows any current welcome offer at signup.
              </p>
              <p className="text-xs text-slate-500 mb-4">18+ · US only · iPhone only — pulls are random, entertainment not income</p>
              <span className="flex items-center gap-1 text-sm text-emerald-400 font-semibold">
                See the honest overview
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="/offers/tilt-rips"
              className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              {offerPrimaryImage('tilt-rips') && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={offerPrimaryImage('tilt-rips')!.src} alt={offerPrimaryImage('tilt-rips')!.alt} width={offerPrimaryImage('tilt-rips')!.width} height={offerPrimaryImage('tilt-rips')!.height} loading="lazy" className="block w-full h-44 object-cover object-top rounded-xl border border-slate-800 mb-4" />
                )}
                <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-3 text-sky-400 bg-sky-500/10 border-sky-500/25">
                Pack-Opening App &amp; Collecting
              </span>
              <p className="text-lg font-extrabold text-white leading-snug mb-1.5">Tilt Rips</p>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Rip digital packs of real trading cards — Pokémon, One Piece and sports — then vault, sell back, or ship your pulls. Join with my link and code HMB2SY and get a free Dollar Pack.
              </p>
              <p className="text-xs text-slate-500 mb-4">Free Dollar Pack when you join — packs cost money after that · Pulls are random, entertainment not income</p>
              <span className="flex items-center gap-1 text-sm text-sky-400 font-semibold">
                See the honest overview
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
            </Link>
          </div>
          </section>

          <section aria-label="Quick-start funnels" className="mt-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-lg font-extrabold text-white mb-2">New: the quick-start funnels</h2>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Each ClickBank program also has a short funnel page: the problem it solves, how it
              works, who it fits — and the official product image — on one page.
            </p>
            <ul className="flex flex-wrap gap-2">
              {ACTIVE_OFFERS.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/funnel/${o.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm text-emerald-300 hover:text-emerald-200 border border-emerald-500/40 hover:bg-emerald-500/10 font-semibold rounded-full px-3.5 py-1.5 transition-all"
                  >
                    {o.name} funnel
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <p className="text-sm text-slate-500 leading-relaxed mt-8">
            Looking for the full tools list — hosting, SEO software, email platforms and more? See{' '}
            <Link href="/tools" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
              Tools I Recommend
            </Link>
            .
          </p>

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
