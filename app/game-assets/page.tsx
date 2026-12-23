import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { SITE, SITE_NAME, faqSchema, personSchema } from '@/lib/seo';
import {
  ALL_GAME_ASSETS,
  COMPLETE_LIBRARY,
  GAME_ASSET_FAQS,
  GAME_ASSET_PACKS,
  SEPARATE_TOTAL,
  gameAssetCtaUrl,
} from '@/lib/game-assets';
import {
  AlertTriangle,
  ArrowRight,
  Box,
  CheckCircle2,
  ExternalLink,
  FileText,
  Gamepad2,
  Image as ImageIcon,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Low-Poly 3D Game Assets — 381 Models, 14 Packs',
  description:
    'Low-poly 3D model packs for game developers: 381 models in 14 packs, GLB + OBJ, commercial license included. $99 complete library, packs from $19.',
  alternates: { canonical: `${SITE}/game-assets` },
  openGraph: {
    type: 'website',
    url: `${SITE}/game-assets`,
    title: `Low-Poly 3D Game Assets — ${SITE_NAME}`,
    description:
      '381 low-poly 3D models in 14 packs — GLB + OBJ, commercial license included. Complete library $99, or individual packs from $19.',
    images: [
      {
        url: `${SITE}/images/game-assets/complete-library-cover.webp`,
        width: 1200,
        height: 1200,
        alt: 'Low-Poly 3D Complete Library — 381 models',
      },
    ],
  },
};

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Low-Poly 3D Game Assets — JaysMoneyGuides',
  description:
    'Low-poly 3D model packs for game developers, sold and delivered through Gumroad: 381 models across 14 themed packs, GLB + OBJ files, commercial license included.',
  url: `${SITE}/game-assets`,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
  hasPart: ALL_GAME_ASSETS.map((p) => ({
    '@type': 'Product',
    name: p.name,
    description: p.description,
    image: `${SITE}${p.coverImage}`,
    offers: {
      '@type': 'Offer',
      url: p.gumroadUrl,
      priceCurrency: 'USD',
      price: p.price,
      availability: 'https://schema.org/InStock',
    },
  })),
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Low-Poly 3D Game Assets', item: `${SITE}/game-assets` },
  ],
};

const INCLUDED = [
  {
    icon: Box,
    title: 'GLB + OBJ for every model',
    text: 'Both formats in every ZIP, ready to import — no conversion step.',
  },
  {
    icon: ImageIcon,
    title: 'Preview renders included',
    text: 'See exactly what each model looks like before it goes into a scene.',
  },
  {
    icon: FileText,
    title: 'Commercial license',
    text: 'A LICENSE.txt in every ZIP covers use in commercial games.',
  },
  {
    icon: Gamepad2,
    title: 'Unity, Godot & Unreal',
    text: 'Standard formats that import directly into all three engines.',
  },
];

export default function GameAssetsPage() {
  const bundle = COMPLETE_LIBRARY;
  const bundleCta = gameAssetCtaUrl(bundle);

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={personSchema()} />
      {GAME_ASSET_FAQS.length >= 2 && <JsonLd data={faqSchema(GAME_ASSET_FAQS)} />}

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="mb-8">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/25 mb-4">
              3D Game Assets
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Low-Poly 3D Game Assets
            </h1>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
              Themed low-poly model packs for indie game developers — props, weapons, tilesets,
              environments and characters' gear, all in one consistent style. Buy a single pack
              for the project in front of you, or take the whole library at once. Checkout and
              downloads are handled by Gumroad.
            </p>
          </header>

          {/* Hero — the Complete Library bundle */}
          <section
            aria-label="Complete Library Bundle"
            className="mb-10 bg-slate-900 border border-emerald-500/25 rounded-2xl overflow-hidden"
          >
            <div className="grid md:grid-cols-2">
              <img
                src={bundle.coverImage}
                alt="Low-Poly 3D Complete Library bundle cover — all 14 packs"
                className="w-full h-full object-cover"
                width={1200}
                height={1200}
              />
              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-3 text-emerald-400 bg-emerald-500/10 border-emerald-500/25 self-start">
                  BEST VALUE
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-3">
                  381 low-poly models, 14 packs, one library — $99
                </h2>
                <p className="text-base text-slate-300 leading-relaxed mb-2">
                  Buying separately: ${SEPARATE_TOTAL}. The Complete Library Bundle puts every
                  pack below into a single download for $99.
                </p>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">{bundle.description}</p>
                <a
                  href={bundleCta}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors self-start"
                >
                  Get the Complete Library on Gumroad — $99
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#packs"
                  className="inline-flex items-center gap-1 text-sm text-emerald-400 font-semibold mt-4 hover:text-emerald-300"
                >
                  Or browse the 14 packs first
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* What you get */}
          <section aria-label="What every pack includes" className="mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {INCLUDED.map((item) => (
                <div key={item.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <item.icon className="w-5 h-5 text-emerald-400 mb-3" aria-hidden="true" />
                  <h2 className="text-sm font-extrabold text-white mb-1.5">{item.title}</h2>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pack grid */}
          <section id="packs" aria-label="All low-poly 3D packs" className="mb-12 scroll-mt-24">
            <h2 className="text-2xl font-extrabold text-white mb-2">The 14 packs</h2>
            <p className="text-base text-slate-400 leading-relaxed mb-6">
              Every pack includes GLB + OBJ files for each model, preview renders, and the
              commercial-use license. Prices are the current Gumroad prices.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {GAME_ASSET_PACKS.map((pack) => (
                <article
                  key={pack.slug}
                  className="flex flex-col bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5"
                >
                  <img
                    src={pack.coverImage}
                    alt={`${pack.name} cover`}
                    className="w-full aspect-square object-cover"
                    width={1200}
                    height={1200}
                    loading="lazy"
                  />
                  <img
                    src={pack.groupImage}
                    alt={`${pack.name} — the models in the pack`}
                    className="w-full aspect-[4/3] object-cover border-t border-slate-800"
                    width={1200}
                    height={900}
                    loading="lazy"
                  />
                  <div className="flex flex-col flex-1 p-5">
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h3 className="text-lg font-extrabold text-white leading-snug">{pack.name}</h3>
                      <span className="text-lg font-extrabold text-emerald-400 shrink-0">${pack.price}</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      {pack.countLabel}
                    </p>
                    <p className="text-sm text-slate-400 leading-relaxed mb-3">{pack.description}</p>
                    {pack.honestNote && (
                      <p className="flex items-start gap-2 text-xs text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-lg px-3 py-2 leading-relaxed mb-3">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        {pack.honestNote}
                      </p>
                    )}
                    <a
                      href={gameAssetCtaUrl(pack)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-white text-sm font-bold rounded-xl px-4 py-2.5 transition-colors"
                    >
                      Get the {pack.name} — ${pack.price}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section aria-label="Low-poly 3D game asset questions" className="mb-12">
            <h2 className="text-2xl font-extrabold text-white mb-4">Frequently asked questions</h2>
            <div className="space-y-4">
              {GAME_ASSET_FAQS.map((f) => (
                <div key={f.question} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">{f.question}</h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Final bundle CTA */}
          <section
            aria-label="Get the Complete Library"
            className="mb-10 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6 sm:p-8 text-center"
          >
            <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
              All 381 models for $99 — instead of ${SEPARATE_TOTAL} separately
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl mx-auto mb-5">
              One download, every pack on this page, GLB + OBJ files, preview renders and the
              commercial license in every ZIP.
            </p>
            <a
              href={bundleCta}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
            >
              Get the Complete Library on Gumroad
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </section>

          {/* Cross-link: the promo pack is the natural next step for game devs */}
          <section aria-label="Promote your game" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
              Got the models? Now get the game seen.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mb-5">
              Assets do not sell a game on their own — promotion does. The 30-Day Game Promo
              Pack gives you 30 ready-to-post promo templates plus a 30-day posting calendar,
              built for indie devs launching on a budget. $19, one time.
            </p>
            <Link
              href="/game-promo-pack"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
            >
              See the 30-Day Game Promo Pack
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-2xl mt-4">
              Working with a zero budget instead? My guide on{' '}
              <Link href="/guide/how-to-promote-your-indie-game-for-free" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
                how to promote your indie game for free
              </Link>{' '}
              covers the no-cost channels in order.
            </p>
          </section>

          <p className="text-sm text-slate-500 leading-relaxed">
            Making the game is half the job — see the rest of what JaysMoneyGuides covers on the{' '}
            <Link href="/tools" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
              Tools & Affiliate Programs
            </Link>{' '}
            page.
          </p>

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
