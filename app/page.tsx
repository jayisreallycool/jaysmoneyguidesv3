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
import { ProjectsSection } from '@/components/home/ProjectsSection';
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

  // Homepage teaser shelf (Jay, 2026-12-27): the 2 free ebooks first
  // (animated FREE badge + shake via BookCard), 4 featured paid ebooks,
  // and the Everything Bundle card. The full 22-ebook catalog lives on
  // /ebooks; the section CTA sends visitors there with tracking.
  const teaserPaidSlugs = [
    'affiliate-marketing-blueprint',
    'seo-mastery-guide',
    'sell-your-first-digital-product',
    'ai-tools-small-business',
  ];
  const siteCard = (p: (typeof PRODUCTS)[number]): BookCardProps => ({
    href: `/ebooks/${p.slug}?utm_source=jaysmoneyguides&utm_medium=homepage-teaser&utm_campaign=${p.slug}`,
    coverSrc: p.coverImage,
    title: p.title,
    priceLabel: p.isFree ? 'Free' : formatPrice(p.priceCents),
    isFree: p.isFree,
    linkLabel: `${p.title} — product details`,
  });
  const vaultCard = (b: (typeof VAULT_NEW_BOOKS)[number]): BookCardProps => ({
    href: `https://the-guide-vault.vercel.app/?utm_source=jaysmoneyguides&utm_medium=homepage-teaser&utm_campaign=${b.slug}#book-${b.slug}`,
    external: true,
    coverSrc: `https://guide-vault-assets.vercel.app/${b.slug}.png`,
    coverOptimized: true,
    title: b.title,
    priceLabel: b.free ? 'Free' : formatPrice(b.priceCents),
    isFree: !!b.free,
    gumroadHref: b.gumroad.replace('utm_medium=website&utm_campaign=gumroad-ebooks', `utm_medium=homepage-teaser&utm_campaign=${b.slug}`),
    linkLabel: `${b.title} — ${b.free ? 'Free' : formatPrice(b.priceCents)} in The Guide Vault`,
  });
  const showcase: BookCardProps[] = [
    ...PRODUCTS.filter((p) => p.isFree).map(siteCard),
    ...VAULT_NEW_BOOKS.filter((b) => b.free).map(vaultCard),
    ...teaserPaidSlugs.flatMap((slug) => {
      const site = PRODUCTS.find((p) => p.slug === slug);
      if (site) return [siteCard(site)];
      const vault = VAULT_NEW_BOOKS.find((b) => b.slug === slug);
      return vault ? [vaultCard(vault)] : [];
    }),
    {
      href: '/everything-bundle?utm_source=jaysmoneyguides&utm_medium=homepage-teaser&utm_campaign=everything-bundle',
      coverSrc: '/jay-affiliate-marketing-guides-hero.webp',
      coverAlt: 'The JaysMoneyGuides Everything Bundle — all 20 paid ebooks',
      title: 'The Everything Bundle — All 20 Paid eBooks',
      priceLabel: '$89',
      linkLabel: 'The Everything Bundle — all 20 paid ebooks for $89',
    },
  ];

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
      <ProjectsSection />
      <FounderSection />
      <NewsletterSection />
      <FinalCta />

      {/* Stripe return handling + ebook viewer (renders no page content) */}
      <HomePurchaseHandler products={PRODUCTS} />
    </>
  );
}
