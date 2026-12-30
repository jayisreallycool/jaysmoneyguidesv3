import type { Metadata } from 'next';
import { PRODUCTS, formatPrice } from '@/lib/products';
import { VAULT_NEW_BOOKS } from '@/lib/vault-books';
import { BookCard } from '@/components/ui/BookCard';
import { SITE, ebookItemListSchema, personSchema } from '@/lib/seo';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { HomeNewsletterForm } from '@/components/home/HomeNewsletterForm';

export const metadata: Metadata = {
  title: 'Ebooks & Digital Guides — Affiliate Marketing, SEO & Blogging',
  description:
    'Downloadable ebooks on affiliate marketing, SEO, blogging, and building digital income by Jay Lopez. Two free guides included — listed first.',
  alternates: { canonical: `${SITE}/ebooks` },
  openGraph: {
    type: 'website',
    url: `${SITE}/ebooks`,
    title: 'JaysMoneyGuides eBook Store — Affiliate Marketing, SEO & Blogging Guides',
    description: 'Practical, downloadable ebooks you can start using today. Two free guides first — no email required.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'JaysMoneyGuides eBook Store' }],
  },
};

// Low-poly 3D asset packs. Sold and delivered through Gumroad, so these
// are showcase cards linking out. All 15 packs (Arcade Props, Weapons,
// Map Tileset, the Dec 1 packs and the Dec 2 packs) are listed on
// Gumroad and link to their product pages.
const GUMROAD_STORE = 'https://jaysmoneyguides.gumroad.com';
type ThreeDPack = { img: string; title: string; count: string; price: string; href: string; badge?: string; hook: string; featured?: boolean };
const THREE_D_PACKS: ThreeDPack[] = [
  {
    img: 'complete-library',
    title: 'Complete Library Bundle',
    count: 'All 14 packs · 381 models',
    price: '$99',
    href: `${GUMROAD_STORE}/l/lowpolycompletelibrary?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: 'Every pack below in one download — the complete low-poly library for your game projects.',
    featured: true,
  },
  {
    img: 'arcade-props',
    title: 'Low-Poly Arcade Props Pack',
    count: '25 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyarcadeprops?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: 'Arcade & fantasy props — swords, shields, treasure chests, potions, gems and coins, ready to drop into your scene.',
  },
  {
    img: 'weapons',
    title: 'Weapons Pack',
    count: '40 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolyweaponspack?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '40 low-poly weapons in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'map-tileset',
    title: 'Map Tileset',
    count: '38 tiles',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolymaptileset?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '38 low-poly map tiles in GLB + OBJ for building game worlds — flat-shaded with baked vertex colors.',
  },
  {
    img: 'nature-kit',
    title: 'Nature Kit',
    count: '30 models',
    price: '$29',
    href: `${GUMROAD_STORE}/l/lowpolynaturekit?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '30 low-poly nature models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'village-kit',
    title: 'Village Kit',
    count: '25 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolyvillagekit?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '25 low-poly village models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'city-vehicles',
    title: 'City & Vehicles',
    count: '25 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolycityvehicles?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '25 low-poly city and vehicle models in GLB + OBJ — flat-shaded with baked vertex colors.',
  },
  {
    img: 'dungeon-kit',
    title: 'Dungeon Kit',
    count: '25 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolydungeonkit?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '25 low-poly dungeon models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'furniture',
    title: 'Furniture Pack',
    count: '25 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyfurniture?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '25 low-poly furniture models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'food',
    title: 'Food Pack',
    count: '30 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyfoodpack?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '30 low-poly food models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'blocky-animals',
    title: 'Blocky Animals',
    count: '20 models · static, not rigged',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyblockyanimals?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '20 blocky low-poly animal models in GLB + OBJ. Static models — not rigged, no animations.',
  },
  {
    img: 'space',
    title: 'Space Pack',
    count: '25 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyspacepack?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '25 low-poly space models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'wings',
    title: 'Wings Pack',
    count: '24 pairs',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolywings?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '24 pairs of low-poly wings in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'backgrounds',
    title: 'Backgrounds Pack',
    count: '25 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolybackgrounds?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '25 low-poly background and scenery models in GLB + OBJ — flat-shaded with baked vertex colors.',
  },
  {
    img: 'helmets',
    title: 'Helmets Pack',
    count: '24 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyhelmets?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=lowpoly3d`,
    hook: '24 low-poly helmets and hats in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
];

export default function EbooksPage() {
  return (
    <>
      <JsonLd data={ebookItemListSchema(PRODUCTS)} />
      <JsonLd data={personSchema()} />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="page-title font-extrabold mb-3 text-white">Ebooks &amp; Digital Guides</h1>
        <p className="lead-intro mb-10 max-w-4xl">
          My own playbooks on affiliate marketing, SEO, blogging and building digital
          income. Two are free — start there. Paid books are $9.99–$14.99, delivered
          instantly. (Also in The Guide Vault and Gumroad if you prefer those checkouts.)
        </p>
        <section aria-label="Start here" className="mb-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-500/10 p-6">
            <h2 className="text-xl font-extrabold text-white mb-2">Start free: First Dollar Online</h2>
            <p className="text-slate-300 mb-4">The field guide to earning your first dollar online.
              Join the newsletter and it&rsquo;s in your welcome email — plus new guides as I publish them.</p>
            <HomeNewsletterForm />
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-xl font-extrabold text-white mb-2">Want everything? $89</h2>
            <p className="text-slate-300 mb-4">The Everything Bundle: all 20 paid ebooks in one download.
              The 2 free guides stay free either way.</p>
            <a href="/everything-bundle?utm_source=jaysmoneyguides&utm_medium=ebooks-section&utm_campaign=everything-bundle" className="inline-flex items-center justify-center rounded-xl bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-6 py-3.5 min-h-[52px]">
              See the Everything Bundle — $89
            </a>
          </div>
        </section>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {/* Free ebooks first (Jay 2026-12-27): both $0 guides lead the
              shelf with animated FREE badges + shake; then every paid
              ebook. All 22 ebooks listed; coloring books live in their
              own section and are not here. */}
          {PRODUCTS.filter((p) => p.isFree).map((p) => (
            <BookCard
              key={p.id}
              href={`/ebooks/${p.slug}`}
              coverSrc={p.coverImage}
              title={p.title}
              priceLabel="FREE"
              isFree
              linkLabel={`${p.title} — FREE ebook`}
            />
          ))}
          {VAULT_NEW_BOOKS.filter((b) => b.free).map((b) => (
            <BookCard
              key={b.slug}
              href={`https://the-guide-vault.vercel.app/?utm_source=jaysmoneyguides&utm_medium=ebooks-section&utm_campaign=${b.slug}#book-${b.slug}`}
              external
              coverSrc={`https://guide-vault-assets.vercel.app/${b.slug}.png`}
              coverOptimized
              title={b.title}
              priceLabel="FREE"
              isFree
              gumroadHref={b.gumroad.replace('utm_medium=website&utm_campaign=gumroad-ebooks', `utm_medium=ebooks-section&utm_campaign=${b.slug}`)}
              linkLabel={`${b.title} — FREE ebook in The Guide Vault`}
            />
          ))}
          {PRODUCTS.filter((p) => !p.isFree).map((p) => (
            <BookCard
              key={p.id}
              href={`/ebooks/${p.slug}`}
              coverSrc={p.coverImage}
              title={p.title}
              priceLabel={formatPrice(p.priceCents)}
              linkLabel={`${p.title} — ${formatPrice(p.priceCents)}`}
            />
          ))}
          {VAULT_NEW_BOOKS.filter((b) => !b.free).map((b) => (
            <BookCard
              key={b.slug}
              href={`https://the-guide-vault.vercel.app/?utm_source=jaysmoneyguides&utm_medium=ebooks-section&utm_campaign=${b.slug}#book-${b.slug}`}
              external
              coverSrc={`https://guide-vault-assets.vercel.app/${b.slug}.png`}
              coverOptimized
              title={b.title}
              priceLabel={formatPrice(b.priceCents)}
              gumroadHref={b.gumroad.replace('utm_medium=website&utm_campaign=gumroad-ebooks', `utm_medium=ebooks-section&utm_campaign=${b.slug}`)}
              linkLabel={`${b.title} — ${formatPrice(b.priceCents)} in The Guide Vault`}
            />
          ))}
        </div>

        <h2 className="section-title font-extrabold text-white border-t border-slate-800 mt-6 pt-12 mb-3">Low-Poly 3D Asset Packs</h2>
        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8">
          Game-ready low-poly 3D model packs by Jay Lopez — flat-shaded GLB + OBJ files with baked vertex colors, no
          textures needed. Commercial use in your games and videos is allowed. Sold and delivered through Gumroad.
        </p>
        {/* Compact grid matching the book grids above (Jay 2026-12-07):
            same BookCard pattern — cover, title, price, whole-card tap
            target — with square cover boxes for the packs' square art.
            All 15 packs, bundle first, same order as before. */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {THREE_D_PACKS.map((p) => (
            <BookCard
              key={p.img}
              href={p.href}
              external
              coverSrc={`/images/3d-packs/${p.img}.webp`}
              coverAspect="square"
              coverAlt={`${p.title} — low-poly 3D asset pack cover`}
              title={p.title}
              priceLabel={p.price}
              linkLabel={`${p.title} — ${p.count} — ${p.price} on Gumroad`}
            />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 text-center">
          <h2 className="text-xl font-extrabold text-white mb-2">Want the full shelf?</h2>
          <p className="text-slate-400 mb-4">
            Every playbook above is also in The Guide Vault — Jay&apos;s ebook-only store.
          </p>
          <a
            href="https://the-guide-vault.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm border border-slate-700 hover:border-emerald-500/40 text-slate-300 hover:text-white px-5 py-2.5 rounded-xl transition-colors"
          >
            Browse The Guide Vault
          </a>
        </div>

        {/* Ad: horizontal unit after the main content, before the footer */}
        <AdUnit kind="horizontal" className="mt-10" />
      </div>
    </>
  );
}
