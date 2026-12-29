import type { MetadataRoute } from 'next';
import { getAllPosts, getAllCategories } from '@/lib/posts';
import { PRODUCTS } from '@/lib/products';
import { ACTIVE_OFFERS } from '@/lib/offers';
import { FUNNELS } from '@/lib/funnels';
import { SITE } from '@/lib/seo';

// P1 AdSense low-value fix (2026-12-28): /fiverr/* and /landing/* are
// noindex,follow and excluded here. URLs stay live for clients/social/UTM
// traffic; only Google indexing is removed so the indexed site reads as
// editorial-first.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([getAllPosts(), getAllCategories()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}`,                priority: 1.0, changeFrequency: 'daily'   },
    { url: `${SITE}/guides`,         priority: 0.9, changeFrequency: 'weekly'  },
    { url: `${SITE}/ebooks`,         priority: 0.9, changeFrequency: 'weekly'  },
    { url: `${SITE}/sofi-bank`,      priority: 0.7, changeFrequency: 'monthly' },
    { url: `${SITE}/about`,          priority: 0.6, changeFrequency: 'monthly' },
    { url: `${SITE}/author/jay-lopez`, priority: 0.6, changeFrequency: 'monthly' },
    { url: `${SITE}/start-here`,     priority: 0.8, changeFrequency: 'monthly' },
    { url: `${SITE}/affiliate-program`, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${SITE}/numbers`,        priority: 0.7, changeFrequency: 'weekly'  },
    { url: `${SITE}/editorial-policy`,   priority: 0.5, changeFrequency: 'monthly' },
    { url: `${SITE}/corrections-policy`, priority: 0.4, changeFrequency: 'yearly' },
    { url: `${SITE}/tools`,          priority: 0.6, changeFrequency: 'monthly' },
    { url: `${SITE}/offers`,         priority: 0.7, changeFrequency: 'monthly' },
    { url: `${SITE}/offers/freecash`, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${SITE}/offers/triumph`, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${SITE}/offers/tilt-rips`, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${SITE}/free-resources`, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${SITE}/game-assets`,    priority: 0.8, changeFrequency: 'monthly' },
    { url: `${SITE}/coloring-books`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${SITE}/game-promo-pack`, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${SITE}/everything-bundle`, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${SITE}/contact`,        priority: 0.5, changeFrequency: 'yearly'  },
    { url: `${SITE}/privacy`,        priority: 0.3, changeFrequency: 'yearly'  },
    { url: `${SITE}/terms`,          priority: 0.3, changeFrequency: 'yearly'  },
    { url: `${SITE}/disclaimer`,     priority: 0.3, changeFrequency: 'yearly'  },
    { url: `${SITE}/cookie-policy`,  priority: 0.3, changeFrequency: 'yearly'  },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${SITE}/category/${encodeURIComponent(cat)}`,
    priority: 0.75,
    changeFrequency: 'weekly',
  }));

  const ebookRoutes: MetadataRoute.Sitemap = PRODUCTS.map((p) => ({
    url: `${SITE}/ebooks/${p.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const offerRoutes: MetadataRoute.Sitemap = ACTIVE_OFFERS.map((o) => ({
    url: `${SITE}/offers/${o.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const funnelRoutes: MetadataRoute.Sitemap = FUNNELS.map((f) => ({
    url: `${SITE}/funnel/${f.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE}/guide/${p.slug}`,
    lastModified: (p as { updatedAt?: string }).updatedAt ?? p.publishedAt,
    changeFrequency: 'monthly',
    priority: p.featured ? 0.9 : 0.8,
  }));

  return [...staticRoutes, ...ebookRoutes, ...offerRoutes, ...funnelRoutes, ...categoryRoutes, ...postRoutes];
}
