import type { Metadata } from 'next';
import Link from 'next/link';
import { EbookCover } from '@/components/ui/EbookCover';
import { PRODUCTS, formatPrice } from '@/lib/products';
import { SITE, ebookItemListSchema, personSchema } from '@/lib/seo';
import { JsonLd } from '@/components/server/JsonLd';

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
type VaultBook = { slug: string; title: string; hook: string; priceCents: number; free?: boolean };
const VAULT_NEW_BOOKS: VaultBook[] = [
  {
    slug: 'first-dollar-online',
    title: "First Dollar Online: The Beginner's Field Guide to Earning Your First $100 on the Internet",
    hook: 'One honest, complete map of how beginners actually earn their first dollar online — five real paths, a way to pick just one, free tools, a 14-day plan for each path, and a 30-day calendar to follow. No hype, no screenshots, no promises.',
    priceCents: 0,
    free: true,
  },
  {
    slug: 'the-zero-dollar-email-list',
    title: 'The $0 Email List: Build an Audience You Own, Then Sell to It Kindly',
    hook: 'Algorithms rent you an audience. An email list is the one audience nobody can take away — and you can start it today for zero dollars.',
    priceCents: 1299,
  },
  {
    slug: 'short-form-video-income',
    title: 'Short-Form Video Income: A 30-Day Challenge',
    hook: 'One short video a day for 30 days — with a coach beside you, a plan for every day, and the honest truth about how short-form video actually turns into income.',
    priceCents: 1299,
  },
  {
    slug: 'sell-your-first-digital-product',
    title: 'Sell Your First Digital Product: From Blank Page to Listed and Selling',
    hook: 'Watch one beginner go from blank page to a listed, selling digital product in four weeks — then copy her exact system, step by step.',
    priceCents: 1499,
  },
  {
    slug: 'freelance-first-client',
    title: 'Freelance First Client: Scripts, Prices, and Proof When You Have None',
    hook: 'No portfolio, no testimonials, no clients — just copy-paste scripts, honest starter prices, and a plan to land the first paying job.',
    priceCents: 1299,
  },
  {
    slug: 'etsy-digital-products',
    title: "Etsy Digital Products: The Beginner's Shop Manual",
    hook: 'Open your first Etsy digital shop the way a careful shopkeeper opens a real store — shelf by shelf, sign by sign, with nothing left to guesswork.',
    priceCents: 1299,
  },
  {
    slug: 'debt-payoff-first-1000',
    title: 'Debt Payoff & Your First $1,000: A No-Shame Starter Plan',
    hook: 'A calm, judgment-free plan to face your numbers, stop the leaks, pay off debt with a method that fits your brain, and save your first $1,000.',
    priceCents: 999,
  },
  {
    slug: 'ai-tools-small-business',
    title: 'AI Tools for Small Business Owners: Save Hours Without Hiring',
    hook: 'A skeptical, ROI-first guide to using AI in the business you already run — judged by hours saved, not hype.',
    priceCents: 1499,
  },
  {
    slug: 'youtube-shorts-growth',
    title: 'YouTube Shorts Growth: What the Numbers Actually Say',
    hook: "A data analyst's guide to Shorts — no guru secrets, just the metrics that decide who gets watched.",
    priceCents: 999,
  },
  {
    slug: 'copywriting-without-being-salesy',
    title: 'Copywriting Without Being Salesy: Words That Sell for People Who Hate Selling',
    hook: 'Sell more by sounding like a person, not a pitch — calm copy that respects the reader and still gets the click.',
    priceCents: 1299,
  },
  {
    slug: 'your-first-online-course',
    title: "Your First Online Course in 14 Days: A Builder's Workshop",
    hook: 'Fourteen days, one small finished course — built in public-sized steps, with a deliverable due every single day.',
    priceCents: 1499,
  },
];

export default function EbooksPage() {
  return (
    <>
      <JsonLd data={ebookItemListSchema(PRODUCTS)} />
      <JsonLd data={personSchema()} />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-extrabold mb-2 text-white">Ebooks &amp; Digital Guides</h1>
        <p className="text-slate-400 mb-8">
          Practical, downloadable guides you can start using today — by Jay Lopez.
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

        <h2 className="text-2xl font-extrabold text-white mt-12 mb-2">New in The Guide Vault</h2>
        <p className="text-slate-400 mb-8">
          Eleven brand-new guides in The Guide Vault — Jay&apos;s ebook-only store. The first one is completely free.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VAULT_NEW_BOOKS.map((b) => (
            <a
              key={b.slug}
              href={`https://the-guide-vault.vercel.app/#book-${b.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/40 hover:border-emerald-500/50 transition-colors"
              aria-label={`${b.title} — ${b.free ? 'FREE' : formatPrice(b.priceCents)} in The Guide Vault`}
            >
              <div className="relative aspect-[3/4] bg-slate-950">
                <EbookCover src={`https://guide-vault-assets.vercel.app/${b.slug}.png`} title={b.title} alt={`${b.title} ebook cover — by Jay Lopez`} className="absolute inset-0 w-full h-full" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">{b.title}</h3>
                <p className="mt-1 text-sm text-slate-400 line-clamp-2">{b.hook}</p>
                <p className={`mt-2 font-bold ${b.free ? 'text-emerald-400' : 'text-amber-400'}`}>{b.free ? 'FREE' : formatPrice(b.priceCents)}</p>
                <p className="mt-3 text-sm font-semibold text-emerald-400">{b.free ? 'Get it free in The Guide Vault →' : 'View in The Guide Vault →'}</p>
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
      </div>
    </>
  );
}
