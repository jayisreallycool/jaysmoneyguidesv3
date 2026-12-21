/**
 * Guides whose web address was renamed. Old address -> new address.
 * Kept forever: links on other sites, social posts and search results still
 * use the old addresses, and the permanent (308) redirect passes them on.
 */
const SLUG_RENAMES = require('./lib/slug-renames.json');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Remove X-Powered-By header to reduce fingerprinting
  poweredByHeader: false,

  // Compress responses with gzip/brotli
  compress: true,

  images: {
    // Prefer AVIF, fall back to WebP — Next.js Image Optimization picks the best for each browser
    formats: ['image/avif', 'image/webp'],
    unoptimized: false,
    remotePatterns: [
      // Firebase Storage — two hostnames Firebase uses
      { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
      { protocol: 'https', hostname: '*.firebasestorage.app' },
      // Unsplash cover images
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: '*.unsplash.com' },
      // Guide Vault cover assets — a plain Vercel static host (not Firebase
      // Storage), so the image optimizer CAN resize/compress these covers.
      { protocol: 'https', hostname: 'guide-vault-assets.vercel.app' },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    // Cache optimized images for 24h on CDN
    minimumCacheTTL: 2592000,
    // Responsive image sizes for Next.js <Image> srcset generation
    deviceSizes: [480, 640, 828, 1080, 1200, 1536, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  experimental: {
    // Tree-shake icon and animation libraries aggressively
    optimizePackageImports: ['lucide-react', 'motion'],
  },

  async redirects() {
    return [
      {
        // The services page moved to its own site (WebSales) on 2026-12-08.
        // Permanent redirect so old links, bookmarks and search results land
        // on the live packages/pricing/booking page instead of a 404.
        source: '/web-development-services',
        destination: 'https://websales.jaysmoneyguides.com',
        permanent: true,
      },
      // Restored guides (2026-12-20): three guides removed earlier in the year
      // were indexed at root-level addresses. The guides are back at their
      // /guide/ addresses; send the old root addresses straight to them.
      {
        source: '/pray-with-purpose-weekly-prayers-for-strength-healing-and-guidance',
        destination: '/guide/pray-with-purpose-weekly-prayers-for-strength-healing-and-guidance',
        permanent: true,
      },
      {
        source: '/unlocking-financial-freedom',
        destination: '/guide/unlocking-financial-freedom',
        permanent: true,
      },
      {
        source: '/how-to-live-below-your-means-without-feeling-deprived',
        destination: '/guide/how-to-live-below-your-means-without-feeling-deprived',
        permanent: true,
      },
      ...Object.entries(SLUG_RENAMES).map(([from, to]) => ({
        source: `/guide/${from}`,
        destination: `/guide/${to}`,
        permanent: true,
      })),
    ];
  },

  async headers() {
    return [
      {
        // Security + performance headers on all routes
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options',     value: 'nosniff' },
          { key: 'X-Frame-Options',             value: 'SAMEORIGIN' },
          { key: 'X-DNS-Prefetch-Control',      value: 'on' },
          { key: 'Referrer-Policy',             value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy',          value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security',   value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Cross-Origin-Opener-Policy',  value: 'same-origin' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
      {
        // All static HTML/RSC pages — short TTL + fast SWR revalidation.
        // /api is excluded: purchase, entitlement and download responses are
        // per-user and must never be served from a shared CDN cache.
        source: '/((?!api/).*)',
        headers: [{ key: 'Cache-Control', value: 's-maxage=300, stale-while-revalidate=600' }],
      },
      {
        // All images under /images — 7 day browser cache with a long
        // stale-while-revalidate window (PageSpeed cache-lifetime fix).
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
      },
      // ── Hero image set — 7 day cache (these rarely change) ──────────────────
      {
        source: '/jay-affiliate-marketing-guides-hero.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      {
        source: '/jay-affiliate-marketing-guides-hero-1200.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      {
        source: '/jay-affiliate-marketing-guides-hero-800.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      {
        source: '/jay-affiliate-marketing-guides-hero-480.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      // ── Jay character assets ─────────────────────────────────────────────────
      {
        source: '/jay-character-small.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      {
        source: '/jay-character-banner.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
    ];
  },
};
module.exports = nextConfig;
