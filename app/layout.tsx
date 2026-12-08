import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SITE, SITE_NAME, organizationSchema, websiteSchema, personSchema } from '@/lib/seo';
import { FixedHeader } from '@/components/client/FixedHeader';
import { Footer } from '@/components/server/Footer';
import { ConsentBanner } from '@/components/client/ConsentBanner';
import { NewsletterPopup } from '@/components/client/NewsletterPopup';
import { TrafficTracker } from '@/components/client/TrafficTracker';
import { AffiliateClickTracker } from '@/components/client/AffiliateClickTracker';
import { ADSENSE_CLIENT, ADSENSE_PUBLISHER, CONSENT_BOOTSTRAP } from '@/lib/consent';
import { AuthProvider } from '@/components/client/AuthProvider';
import { AuthModals } from '@/components/client/AuthModals';
import { JsonLd } from '@/components/server/JsonLd';
import { getAllPosts } from '@/lib/posts';

/**
 * One typeface for the whole site: Manrope (variable, self-hosted, ~25 KB).
 * Self-hosting means no request to Google Fonts, and next/font sizes the
 * fallback so text doesn't jump when the real font arrives.
 */
const manrope = localFont({
  src: './fonts/manrope-latin-var.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-manrope',
  fallback: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: `${SITE_NAME} — Affiliate Marketing, SEO & Blogging Guides`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Actionable guides on affiliate marketing, SEO, blogging, e-commerce, and building profitable online businesses. Free ebooks, tools & affiliate program reviews by Jay Lopez.',
  keywords: [
    'affiliate marketing guides',
    'SEO tips for beginners',
    'blogging income',
    'make money online',
    'Shopify dropshipping',
    'high ticket affiliate programs',
    'WordPress blogging',
    'online business blueprints',
    'JaysMoneyGuides',
    'Jay Lopez',
  ],
  authors: [{ name: 'Jay Lopez', url: SITE }],
  creator: 'Jay Lopez',
  publisher: SITE_NAME,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    url: SITE,
    title: `${SITE_NAME} — Affiliate Marketing, SEO & Blogging Guides`,
    description:
      'Step-by-step blueprints for building profitable online businesses. Free ebooks, affiliate program breakdowns, and practical guides by Jay Lopez.',
    images: [
      {
        url: '/jay-affiliate-marketing-guides-hero.webp',
        width: 1536,
        height: 1024,
        alt: 'JaysMoneyGuides — Affiliate Marketing, Blogging Guides, Headless Shopify Stores, SaaS Solutions by Jay Lopez',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@jaysmoneyguides',
    creator: '@jaysmoneyguides',
    title: `${SITE_NAME} — Affiliate Marketing, SEO & Blogging Guides`,
    description: 'Step-by-step blueprints for building profitable online businesses.',
    images: ['/jay-affiliate-marketing-guides-hero.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    // Google Search Console — HTML-tag verification for jaysmoneyguides.com
    google: 'zGEHQI-uhin2egMbTfyFD6MHNAzXX-kVKPPhzfqet1Y',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#101827',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Real published-guide count, computed from the posts data so the nav
  // badge can never drift stale again.
  const totalPostsCount = (await getAllPosts()).length;
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        {/* The hero image is not preloaded here: this layout wraps every page, so a
            preload made guide/legal pages download a hero they never show. On the
            home page the <picture> is in the server HTML with fetchPriority="high". */}
        {/* Preload character avatar used in navbar */}
        <link rel="preload" as="image" href="/jay-character-small.webp" type="image/webp" />
        {/* Preconnect Firebase Storage for ebook covers */}
        <link rel="preconnect" href="https://firebasestorage.googleapis.com" />
        <link rel="preconnect" href="https://firestore.googleapis.com" />
        <link rel="preconnect" href="https://identitytoolkit.googleapis.com" />
        {/* dns-prefetch fallback */}
        <link rel="dns-prefetch" href="https://firebasestorage.googleapis.com" />
        <link rel="dns-prefetch" href="https://firestore.googleapis.com" />
        {/* AdSense site ownership — lets AdSense verify the site and match ads.txt */}
        <meta name="google-adsense-account" content={ADSENSE_PUBLISHER} />
        {/* RSS feed discovery — feed readers and aggregators find /feed.xml from any page */}
        <link rel="alternate" type="application/rss+xml" title={`${SITE_NAME} — Guides RSS Feed`} href="/feed.xml" />
        {/*
          Consent first. This inline script must stay ABOVE every Google tag: it
          sets Consent Mode v2 defaults from the visitor's stored choice, pauses
          or de-personalises AdSense requests, and only downloads Google
          Analytics once analytics is allowed. See lib/consent.ts.
        */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_BOOTSTRAP }} />
        {/*
          AdSense loader. It stays in the static HTML so AdSense can verify the
          site; whether it may request ads, and whether they are personalised,
          is controlled by the consent script above.
        */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {/* Sitewide structured data — server-rendered, zero JS cost */}
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        {/*
          Person schema is also injected per-page (homepage, ebooks, tools, guides)
          for richer entity signals. Injecting here means it's present on every page
          including legal/category pages that don't have their own injection.
        */}
        <JsonLd data={personSchema()} />

        <AuthProvider>
          <AuthModals>
            <a href="#main-content" className="skip-link">Skip to content</a>
            <FixedHeader totalPostsCount={totalPostsCount} />
            {/* Spacer: announcement 36px + nav 56px mobile / 64px desktop = 92px / 98px */}
            <main id="main-content" className="min-h-[70vh] pt-[92px] sm:pt-[98px]">
              {children}
            </main>
            <Footer />
            <ConsentBanner />
            <TrafficTracker />
            <AffiliateClickTracker />
            {/* Exit-intent/timed newsletter popup restored 2026-12-08 at Jay's request (the 2026-12-07 redesign disabled it without his agreement). Honest copy only — no subscriber counts or income claims — and polite triggers/suppression live in the modal itself. */}
            <NewsletterPopup />
          </AuthModals>
        </AuthProvider>
      </body>
    </html>
  );
}
