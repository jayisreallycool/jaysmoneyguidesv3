/**
 * Product Catalog - Updated to match src/types.ts Product interface
 */

import { Product } from './types';

// Covers: every book uses artwork committed to /public/images/ebooks, so the
// store never depends on Firebase Storage for images. If a file is ever
// missing, EbookCover draws a typeset cover instead.

export const PRODUCTS: Product[] = [
  {
    id: 'ebook-affiliate-blueprint-vol1',
    slug: 'affiliate-marketing-blueprint',
    type: 'ebook',
    title: 'Affiliate Marketing Blueprint',
    subtitle: 'Complete guide to building profitable affiliate businesses',
    author: 'Jay',
    coverImage: '/images/ebooks/affiliate-marketing-in-2026-volume-1-ebook-cover.webp',
    priceCents: 999,
    isFree: false,
    category: 'Ebooks',
    description: 'Master affiliate marketing strategies and build a profitable business from scratch.',
    previewChapters: [
      'Chapter 1: Finding Your Niche',
      'Chapter 2: Building Authority',
      'Chapter 3: Monetization Strategies'
    ],
    previewExcerpt: 'Everything you need to know about affiliate marketing...',
    pageCount: 150,
    storagePath: 'ebooks/downloads/1.JaysMoneyGuides_Affiliate_Marketing_For_Beginners_Vol_1.pdf',
    vaultUrl: 'https://the-guide-vault.vercel.app/#book-affiliate-marketing-deluxe',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/affiliatemarketingdeluxeguide?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    featured: true,
  },
  {
    id: 'ebook-seo-mastery-guide',
    slug: 'seo-mastery-guide',
    type: 'ebook',
    title: 'Complete SEO Mastery Guide',
    subtitle: 'Advanced techniques to rank on Google and drive organic traffic',
    author: 'Jay',
    coverImage: '/images/ebooks/seo-a-beginners-guide-ebook-cover.webp',
    priceCents: 999,
    isFree: false,
    category: 'Ebooks',
    description: 'Master search engine optimization and drive consistent organic traffic to your sites.',
    previewChapters: [
      'Chapter 1: Keyword Research',
      'Chapter 2: On-Page SEO',
      'Chapter 3: Link Building'
    ],
    previewExcerpt: 'The complete guide to ranking higher on Google...',
    pageCount: 200,
    storagePath: 'ebooks/downloads/3.Jaysmoneyguides complete seo guide.pdf',
    vaultUrl: 'https://the-guide-vault.vercel.app/#book-seo-guide-beginners',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/seoguideforbeginners?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    featured: true,
  },
  {
    id: 'ebook-affiliate-beginners-free',
    slug: 'affiliate-marketing-beginners',
    type: 'ebook',
    title: 'Affiliate Marketing for Beginners',
    subtitle: 'Your first steps into profitable affiliate marketing',
    author: 'Jay',
    coverImage: '/images/ebooks/affiliate-marketing-for-beginners-ebook-cover.webp',
    priceCents: 0,
    isFree: true,
    category: 'Ebooks',
    description: 'The complete beginner\'s guide to affiliate marketing: how it works, finding your niche, choosing the right programs, building trust, and content that converts — plus a 30-day launch plan. The full book is free — download it and start today.',
    previewChapters: [
      'Chapter 1: Affiliate Marketing 101',
      'Chapter 2: Choosing Products',
      'Chapter 3: First Campaign'
    ],
    previewExcerpt: 'Get started with affiliate marketing today...',
    pageCount: 22,
    storagePath: 'ebooks/free/2.jaysmoneyguides Affiliate_Marketing_for_Beginners_free_book.pdf',
    sampleUrl: '/downloads/affiliate-marketing-beginners.pdf',
    vaultUrl: 'https://the-guide-vault.vercel.app/#book-affiliate-marketing-beginners',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/affiliatemarketingbeginnersguide?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    featured: false,
  },
  {
    id: 'ebook-start-successful-blog',
    slug: 'how-to-start-a-successful-blog',
    type: 'ebook',
    title: 'How to Start a Successful Blog',
    subtitle: 'Launch, grow, and monetize a blog that lasts',
    author: 'Jay',
    coverImage: '/images/ebooks/how-to-build-a-blog-ebook-cover.webp',
    priceCents: 999,
    isFree: false,
    category: 'Ebooks',
    description: 'A step-by-step guide to launching a blog, creating content that ranks, and turning it into a sustainable income stream.',
    previewChapters: [
      'Chapter 1: Choosing Your Niche',
      'Chapter 2: Setting Up Your Blog',
      'Chapter 3: Creating Content That Ranks'
    ],
    previewExcerpt: 'Everything you need to start a blog that actually earns...',
    pageCount: 60,
    storagePath: 'ebooks/downloads/JaysMoneyGuides-How-to-Start-a-Successful-Blog.pdf',
    vaultUrl: 'https://the-guide-vault.vercel.app/#book-build-successful-blog',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/buildasuccessfulblog?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    featured: false,
  },
  {
    id: 'ebook-seo-digital-empire-blueprint',
    slug: 'seo-digital-empire-blueprint',
    type: 'ebook',
    title: 'SEO & Digital Empire Blueprint',
    subtitle: 'Build a scalable, search-driven online business',
    author: 'Jay',
    coverImage: '/images/ebooks/seo-digital-empire-blueprint-ebook-cover.webp',
    priceCents: 999,
    isFree: false,
    category: 'Ebooks',
    description: 'Advanced SEO and business-building strategies for creating a durable digital empire that compounds over time.',
    previewChapters: [
      'Chapter 1: The Empire Mindset',
      'Chapter 2: Search-Driven Growth',
      'Chapter 3: Scaling Systems'
    ],
    previewExcerpt: 'Turn search traffic into a scalable digital business...',
    pageCount: 150,
    storagePath: 'ebooks/downloads/Jaysmoneyguides_SEO & Digital Empire Blueprint.pdf',
    vaultUrl: 'https://the-guide-vault.vercel.app/#book-seo-digital-empire-blueprint',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/seodigitalempireblueprint?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    featured: false,
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug);
}

export function getFreeProducts(): Product[] {
  return PRODUCTS.filter(p => p.isFree);
}

export function getPaidProducts(): Product[] {
  return PRODUCTS.filter(p => !p.isFree);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter(p => p.featured);
}

export function formatPrice(priceCents: number): string {
  if (priceCents === 0) return 'Free';
  return `$${(priceCents / 100).toFixed(2)}`;
}
