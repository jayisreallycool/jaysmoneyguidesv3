import type { Metadata } from 'next';
import Link from 'next/link';
import { EbookCover } from '@/components/ui/EbookCover';
import { PRODUCTS, formatPrice } from '@/lib/products';
import { SITE, ebookItemListSchema, personSchema } from '@/lib/seo';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';

export const metadata: Metadata = {
  title: 'Ebooks & Digital Guides — Affiliate Marketing, SEO & Blogging',
  description:
    'Downloadable ebooks on affiliate marketing, SEO, blogging, and building digital income by Jay Lopez. One free guide included.',
  alternates: { canonical: `${SITE}/ebooks` },
  openGraph: {
    type: 'website',
    url: `${SITE}/ebooks`,
    title: 'JaysMoneyGuides eBook Store — Affiliate Marketing, SEO & Blogging Guides',
    description: 'Practical, downloadable ebooks you can start using today. One free guide — no email required.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'JaysMoneyGuides eBook Store' }],
  },
};

// The newest Guide Vault books. They are sold through The Guide Vault
// store, not this site's own checkout, so these are catalog cross-links:
// cover + hook here, purchase on the book's Vault page. First entry is
// the free guide — it downloads free from its Vault page.
type VaultBook = { slug: string; title: string; hook: string; priceCents: number; free?: boolean; gumroad: string };
const VAULT_NEW_BOOKS: VaultBook[] = [
  {
    slug: 'first-dollar-online',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/firstdollaronline',
    title: "First Dollar Online: The Beginner's Field Guide to Earning Your First $100 on the Internet",
    hook: 'One honest, complete map of how beginners actually earn their first dollar online — five real paths, a way to pick just one, free tools, a 14-day plan for each path, and a 30-day calendar to follow. No hype, no screenshots, no promises.',
    priceCents: 0,
    free: true,
  },
  {
    slug: 'the-zero-dollar-email-list',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/cknes',
    title: 'The $0 Email List: Build an Audience You Own, Then Sell to It Kindly',
    hook: 'Algorithms rent you an audience. An email list is the one audience nobody can take away — and you can start it today for zero dollars.',
    priceCents: 1299,
  },
  {
    slug: 'short-form-video-income',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/phlusb',
    title: 'Short-Form Video Income: A 30-Day Challenge',
    hook: 'One short video a day for 30 days — with a coach beside you, a plan for every day, and the honest truth about how short-form video actually turns into income.',
    priceCents: 1299,
  },
  {
    slug: 'sell-your-first-digital-product',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/mlzigr',
    title: 'Sell Your First Digital Product: From Blank Page to Listed and Selling',
    hook: 'Watch one beginner go from blank page to a listed, selling digital product in four weeks — then copy her exact system, step by step.',
    priceCents: 1499,
  },
  {
    slug: 'freelance-first-client',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/lwhhqv',
    title: 'Freelance First Client: Scripts, Prices, and Proof When You Have None',
    hook: 'No portfolio, no testimonials, no clients — just copy-paste scripts, honest starter prices, and a plan to land the first paying job.',
    priceCents: 1299,
  },
  {
    slug: 'etsy-digital-products',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/rydrzl',
    title: "Etsy Digital Products: The Beginner's Shop Manual",
    hook: 'Open your first Etsy digital shop the way a careful shopkeeper opens a real store — shelf by shelf, sign by sign, with nothing left to guesswork.',
    priceCents: 1299,
  },
  {
    slug: 'debt-payoff-first-1000',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/xbepdj',
    title: 'Debt Payoff & Your First $1,000: A No-Shame Starter Plan',
    hook: 'A calm, judgment-free plan to face your numbers, stop the leaks, pay off debt with a method that fits your brain, and save your first $1,000.',
    priceCents: 999,
  },
  {
    slug: 'ai-tools-small-business',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/qaxwyn',
    title: 'AI Tools for Small Business Owners: Save Hours Without Hiring',
    hook: 'A skeptical, ROI-first guide to using AI in the business you already run — judged by hours saved, not hype.',
    priceCents: 1499,
  },
  {
    slug: 'youtube-shorts-growth',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/yihkxu',
    title: 'YouTube Shorts Growth: What the Numbers Actually Say',
    hook: "A data analyst's guide to Shorts — no guru secrets, just the metrics that decide who gets watched.",
    priceCents: 999,
  },
  {
    slug: 'copywriting-without-being-salesy',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/hlbovs',
    title: 'Copywriting Without Being Salesy: Words That Sell for People Who Hate Selling',
    hook: 'Sell more by sounding like a person, not a pitch — calm copy that respects the reader and still gets the click.',
    priceCents: 1299,
  },
  {
    slug: 'your-first-online-course',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/yourfirstonlinecourse',
    title: "Your First Online Course in 14 Days: A Builder's Workshop",
    hook: 'Fourteen days, one small finished course — built in public-sized steps, with a deliverable due every single day.',
    priceCents: 1499,
  },
];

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
    href: `${GUMROAD_STORE}/l/lowpolycompletelibrary`,
    hook: 'Every pack below in one download — the complete low-poly library for your game projects.',
    featured: true,
  },
  {
    img: 'arcade-props',
    title: 'Low-Poly Arcade Props Pack',
    count: '25 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyarcadeprops`,
    hook: 'Arcade & fantasy props — swords, shields, treasure chests, potions, gems and coins, ready to drop into your scene.',
  },
  {
    img: 'weapons',
    title: 'Weapons Pack',
    count: '40 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolyweaponspack`,
    hook: '40 low-poly weapons in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'map-tileset',
    title: 'Map Tileset',
    count: '38 tiles',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolymaptileset`,
    hook: '38 low-poly map tiles in GLB + OBJ for building game worlds — flat-shaded with baked vertex colors.',
  },
  {
    img: 'nature-kit',
    title: 'Nature Kit',
    count: '30 models',
    price: '$29',
    href: `${GUMROAD_STORE}/l/lowpolynaturekit`,
    hook: '30 low-poly nature models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'village-kit',
    title: 'Village Kit',
    count: '25 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolyvillagekit`,
    hook: '25 low-poly village models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'city-vehicles',
    title: 'City & Vehicles',
    count: '25 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolycityvehicles`,
    hook: '25 low-poly city and vehicle models in GLB + OBJ — flat-shaded with baked vertex colors.',
  },
  {
    img: 'dungeon-kit',
    title: 'Dungeon Kit',
    count: '25 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolydungeonkit`,
    hook: '25 low-poly dungeon models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'furniture',
    title: 'Furniture Pack',
    count: '25 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyfurniture`,
    hook: '25 low-poly furniture models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'food',
    title: 'Food Pack',
    count: '30 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyfoodpack`,
    hook: '30 low-poly food models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'blocky-animals',
    title: 'Blocky Animals',
    count: '20 models · static, not rigged',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyblockyanimals`,
    hook: '20 blocky low-poly animal models in GLB + OBJ. Static models — not rigged, no animations.',
  },
  {
    img: 'space',
    title: 'Space Pack',
    count: '25 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyspacepack`,
    hook: '25 low-poly space models in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'wings',
    title: 'Wings Pack',
    count: '24 pairs',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolywings`,
    hook: '24 pairs of low-poly wings in GLB + OBJ — flat-shaded with baked vertex colors, no textures needed.',
  },
  {
    img: 'backgrounds',
    title: 'Backgrounds Pack',
    count: '25 models',
    price: '$24',
    href: `${GUMROAD_STORE}/l/lowpolybackgrounds`,
    hook: '25 low-poly background and scenery models in GLB + OBJ — flat-shaded with baked vertex colors.',
  },
  {
    img: 'helmets',
    title: 'Helmets Pack',
    count: '24 models',
    price: '$19',
    href: `${GUMROAD_STORE}/l/lowpolyhelmets`,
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
          This is the bookstore built into JaysMoneyGuides: my own playbooks on affiliate
          marketing, SEO, blogging and building digital income, sold and delivered right here.
          One catalog, three checkouts — buy on this page, in{' '}
          <a href="https://the-guide-vault.vercel.app" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">The Guide Vault</a>,
          or in my{' '}
          <a href="https://jaysmoneyguides.gumroad.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">Gumroad store</a>{' '}
          — the playbooks are the same.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link
              key={p.id}
              href={`/ebooks/${p.slug}`}
              className="group block rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/40 hover:border-emerald-500/50 transition-colors"
              aria-label={`${p.title} — ${p.isFree ? 'Free' : formatPrice(p.priceCents)}`}
            >
              <div className="relative aspect-[3/4] bg-slate-950">
                <EbookCover src={p.coverImage} title={p.title} subtitle={p.subtitle} isFree={p.isFree} alt={`${p.title} ebook cover — by Jay Lopez`} className="absolute inset-0 w-full h-full" />
              </div>
              <div className="p-4">
                <h2 className="font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">{p.title}</h2>
                <p className="mt-1 text-sm text-slate-400 line-clamp-2">{p.subtitle}</p>
                <p className={`mt-2 font-bold ${p.isFree ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {p.isFree ? 'Free' : formatPrice(p.priceCents)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="section-title font-extrabold text-white border-t border-slate-800 mt-6 pt-12 mb-3">New in The Guide Vault</h2>
        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8">
          Eleven brand-new guides in The Guide Vault — Jay&apos;s ebook-only store. The first one is completely free.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VAULT_NEW_BOOKS.map((b) => (
            <div
              key={b.slug}
              className="group block rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/40 hover:border-emerald-500/50 transition-colors"
            >
              <a
                href={`https://the-guide-vault.vercel.app/#book-${b.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                aria-label={`${b.title} — ${b.free ? 'FREE' : formatPrice(b.priceCents)} in The Guide Vault`}
              >
                <div className="relative aspect-[3/4] bg-slate-950">
                  <EbookCover src={`https://guide-vault-assets.vercel.app/${b.slug}.png`} title={b.title} alt={`${b.title} ebook cover — by Jay Lopez`} className="absolute inset-0 w-full h-full" />
                </div>
              </a>
              <div className="p-4">
                <h3 className="font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">{b.title}</h3>
                <p className="mt-1 text-sm text-slate-400 line-clamp-2">{b.hook}</p>
                <p className={`mt-2 font-bold ${b.free ? 'text-emerald-400' : 'text-amber-400'}`}>{b.free ? 'FREE' : formatPrice(b.priceCents)}</p>
                <p className="mt-3 text-sm font-semibold text-emerald-400">
                  <a href={`https://the-guide-vault.vercel.app/#book-${b.slug}`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">
                    {b.free ? 'Get it free in The Guide Vault →' : 'View in The Guide Vault →'}
                  </a>
                </p>
                <p className="mt-1 text-sm font-semibold text-emerald-400">
                  <a href={b.gumroad} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">
                    {b.free ? 'Also free on Gumroad →' : 'Also on Gumroad →'}
                  </a>
                </p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="section-title font-extrabold text-white border-t border-slate-800 mt-6 pt-12 mb-3">Low-Poly 3D Asset Packs</h2>
        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8">
          Game-ready low-poly 3D model packs by Jay Lopez — flat-shaded GLB + OBJ files with baked vertex colors, no
          textures needed. Commercial use in your games and videos is allowed. Sold and delivered through Gumroad.
        </p>
        {THREE_D_PACKS.filter((p) => p.featured).map((p) => (
          <a
            key={p.img}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid md:grid-cols-[280px_1fr] rounded-2xl overflow-hidden border border-amber-500/40 bg-slate-900/40 hover:border-emerald-500/50 transition-colors mb-6"
            aria-label={`${p.title} — ${p.price} on Gumroad`}
          >
            <div className="relative aspect-square bg-slate-950">
              <EbookCover src={`/images/3d-packs/${p.img}.webp`} title={p.title} alt={`${p.title} — low-poly 3D asset pack cover`} className="absolute inset-0 w-full h-full" compact />
            </div>
            <div className="p-6 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">{p.title}</h3>
              <p className="mt-1 text-sm font-semibold text-slate-300">{p.count}</p>
              <p className="mt-2 text-sm text-slate-400">{p.hook}</p>
              <p className="mt-3 font-bold text-amber-400">{p.price}</p>
              {p.badge && <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-amber-300/80">{p.badge}</p>}
              <p className="mt-3 text-sm font-semibold text-emerald-400">Get it on Gumroad →</p>
            </div>
          </a>
        ))}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {THREE_D_PACKS.filter((p) => !p.featured).map((p) => (
            <a
              key={p.img}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/40 hover:border-emerald-500/50 transition-colors"
              aria-label={`${p.title} — ${p.price} on Gumroad`}
            >
              <div className="relative aspect-square bg-slate-950">
                <EbookCover src={`/images/3d-packs/${p.img}.webp`} title={p.title} alt={`${p.title} — low-poly 3D asset pack cover`} className="absolute inset-0 w-full h-full" compact />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">{p.title}</h3>
                <p className="mt-1 text-sm font-semibold text-slate-300">{p.count}</p>
                <p className="mt-1 text-sm text-slate-400 line-clamp-2">{p.hook}</p>
                <p className="mt-2 font-bold text-amber-400">{p.price}</p>
                {p.badge && <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-amber-300/80">{p.badge}</p>}
                <p className="mt-3 text-sm font-semibold text-emerald-400">Get it on Gumroad →</p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 text-center">
          <h2 className="text-xl font-extrabold text-white mb-2">Want the full shelf?</h2>
          <p className="text-slate-400 mb-4">
            These 5 guides plus 17 more live in The Guide Vault — Jay&apos;s ebook-only store.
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
