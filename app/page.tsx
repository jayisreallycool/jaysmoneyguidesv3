import { getPostSummaries } from '@/lib/posts';
import { PRODUCTS, formatPrice } from '@/lib/products';
import { VAULT_NEW_BOOKS } from '@/lib/vault-books';
import type { BookCardProps } from '@/components/ui/BookCard';
import { JsonLd } from '@/components/server/JsonLd';
import { ebookItemListSchema, blogItemListSchema, personSchema } from '@/lib/seo';
import { HomePurchaseHandler } from '@/components/client/HomePurchaseHandler';
import { Hero } from '@/components/home/Hero';
import { BrandIntro } from '@/components/home/BrandIntro';
import { TopicsGrid } from '@/components/home/TopicsGrid';
import { FeaturedGuides } from '@/components/home/FeaturedGuides';
import { ToolsSection } from '@/components/home/ToolsSection';
import { QuickStartSection } from '@/components/home/QuickStartSection';
import { EarnAppsSection } from '@/components/home/EarnAppsSection';
import { ProductsShowcase } from '@/components/home/ProductsShowcase';
import { FounderSection } from '@/components/home/FounderSection';
import { NewsletterSection } from '@/components/home/NewsletterSection';
import { FinalCta } from '@/components/home/FinalCta';
import { cardCover } from '@/lib/covers';

/** Topic card imagery: a real cover from the topic's own category. */
const TOPIC_CATEGORY: Record<string, string> = {
  'Affiliate Marketing': 'Affiliate Marketing',
  'SEO & Organic Growth': 'SEO',
  'Blogging & Content Creation': 'Blogging',
  'Digital Entrepreneurship': 'Entrepreneurship',
  'AI Tools & Automation': 'Tech',
};

export default async function HomePage() {
  // All summaries are static in-memory data — no DB call, no network cost.
  const posts = await getPostSummaries();

  const featured = posts.find((p) => p.featured) ?? posts[0];
  const byDateDesc = [...posts].sort(
    (a, b) => (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0)
  );
  const latest = byDateDesc.filter((p) => p.id !== featured?.id).slice(0, 6);

  const topicImages: Record<string, string> = {};
  for (const [topic, category] of Object.entries(TOPIC_CATEGORY)) {
    const post = posts.find((p) => p.category === category && p.coverImage);
    if (post) topicImages[topic] = cardCover(post.coverImage);
  }
  // Digital Products card shows a real book cover.
  const firstBook = PRODUCTS.find((p) => p.featured) ?? PRODUCTS[0];
  if (firstBook) topicImages['Digital Products'] = firstBook.coverImage;

  // Showcase (compacted 2026-12-07): sixteen books in a 4x4 grid. The
  // site's own five come first in the old showcase order — the two
  // featured books, the free beginner book and the blog book stay in the
  // first row — then the first eleven Guide Vault books.
  const showcaseProducts = [
    ...PRODUCTS.filter((p) => p.isFree),
    ...PRODUCTS.filter((p) => !p.isFree),
  ];
  const showcase: BookCardProps[] = [
    ...showcaseProducts.map((p) => ({
      href: `/ebooks/${p.slug}`,
      coverSrc: p.coverImage,
      title: p.title,
      priceLabel: p.isFree ? 'Free' : formatPrice(p.priceCents),
      isFree: p.isFree,
      linkLabel: `${p.title} — product details`,
    })),
    ...[...VAULT_NEW_BOOKS].sort((a, b) => Number(!!b.free) - Number(!!a.free)).map((b) => ({
      href: `https://the-guide-vault.vercel.app/?utm_source=jaysmoneyguides&utm_medium=ebooks-section&utm_campaign=${b.slug}#book-${b.slug}`,
      external: true,
      coverSrc: `https://guide-vault-assets.vercel.app/${b.slug}.png`,
      coverOptimized: true,
      title: b.title,
      priceLabel: b.free ? 'Free' : formatPrice(b.priceCents),
      isFree: !!b.free,
      gumroadHref: b.gumroad.replace('utm_medium=website&utm_campaign=gumroad-ebooks', `utm_medium=ebooks-section&utm_campaign=${b.slug}`),
      linkLabel: `${b.title} — ${b.free ? 'Free' : formatPrice(b.priceCents)} in The Guide Vault`,
    })),
  ];

  showcase.sort((a, b) => Number(!!b.isFree) - Number(!!a.isFree));

  return (
    <>
      {/* Structured data — injected server-side, zero JS cost */}
      <JsonLd data={personSchema()} />
      <JsonLd data={ebookItemListSchema(PRODUCTS)} />
      <JsonLd data={blogItemListSchema(posts.slice(0, 20))} />

      <Hero />
      <BrandIntro />
      <TopicsGrid images={topicImages} />
      {featured && <FeaturedGuides featured={featured} latest={latest} />}
      <ToolsSection />
      <QuickStartSection />
      <EarnAppsSection />
      <ProductsShowcase books={showcase} />
      <FounderSection />
      <NewsletterSection />
      <FinalCta />

      {/* Stripe return handling + ebook viewer (renders no page content) */}
      <HomePurchaseHandler products={PRODUCTS} />
    </>
  );
}
