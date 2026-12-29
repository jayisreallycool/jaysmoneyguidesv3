/**
 * The public numbers behind JaysMoneyGuides — the single source for the
 * /numbers page. Every figure here must be traceable to a real check
 * (analytics snapshot, platform dashboard, or API pull) and carry the
 * date it was true. When a number changes, edit it here and bump AS_OF.
 *
 * Sources for the current set (updated 2026-12-28):
 * - GA4: Dec 27, 2026 — 58 users that day, 156 users over 7 days (~22/day).
 * - Google Search Console: 28 days to Dec 28, 2026 — 0 clicks, 14 impressions.
 * - YouTube: Dec 28, 2026 — 47 public videos, 22 remake Shorts, 6 subscribers.
 * - Dropshipping stores: 6 pre-launch stores, GA4 added Dec 28, 2026.
 * - Freecash: $8.50 cashout on its way, late December 2026 (rewards, not profit).
 * - Pinterest: Jay's Pinterest analytics screenshot, 2026-12-26
 *   (30 days Nov 25 – Dec 25, 2026: 38K impressions, >999% vs prior 30d).
 * - Gumroad: live API pull 2026-12-26 (41 published products, 0 paid sales).
 * - Stripe: live check 2026-12-26 (no customer sale yet; FIRST10 unclaimed).
 * - ClickBank: baseline read 2026-12-20 (110 hops, 2 order-form views, $0).
 * - KDP: Jay reported a sale in KDP Reports 2026-12-25; title/units/royalty
 *   not yet confirmed, so no royalty figure is claimed here.
 * - Fiverr: gig impressions read 2026-12-20.
 * - Site/YouTube/RivalArcade traffic + Instagram: GA4/browser pulls
 *   2026-12-01 / 2026-12-03 — labeled with those dates, not current.
 * - Guides count: 65 guides after Dec 28 2026 prune/merge (was 87).
 */

import { HUB_PROJECT_LINKS } from './hub-links';

export const NUMBERS_AS_OF = 'December 28, 2026';

export interface NumberEntry {
  label: string;
  value: string;
  detail: string;
  asOf: string;
  /** Optional tracked outbound link (lib/hub-links.ts) shown on the card. */
  href?: string;
  cta?: string;
}

export const GOAL = {
  label: 'The goal',
  target: '$1,000/month',
  current: 'Building in public',
  note: 'The activity is real and current — 22 ebooks, 47 public YouTube videos, 38K Pinterest impressions in 30 days, and about 22 site users a day in late December 2026. The money is still at the starting line: Gumroad 0 sales, ClickBank $0 on 110 hops, a first Amazon KDP sale reported Dec 25, 2026 with the royalty unconfirmed, and an $8.50 Freecash rewards cashout on its way. The target is $1,000/month from all projects combined, and this page exists so the climb — activity and earnings alike — stays public and dated.',
};

export const HIGHLIGHT = {
  label: 'Pinterest impressions — last 30 days',
  value: '38K',
  detail:
    '38,000 Pin impressions from Nov 25 to Dec 25, 2026 — up more than 999% versus the previous 30 days, peaking around 6K impressions a day in mid-December. A month earlier the same window showed 1,969 impressions. Pinterest is currently the fastest-growing traffic source in the whole portfolio.',
  asOf: 'Dec 25, 2026',
  source: 'Pinterest analytics',
};

export const SALES: NumberEntry[] = [
  {
    label: 'Stripe customer sales',
    value: '$0',
    detail:
      'No customer sale has landed in Stripe yet across the Guide Vault, the Game Promo Pack, and web-dev offers. The FIRST10 first-buyer code ($19 → $9 on the Game Promo Pack) is still unclaimed — verified live.',
    asOf: 'Dec 26, 2026',
  },
  {
    label: 'Gumroad sales',
    value: '0',
    detail:
      '0 paid sales across 41 published products in the Gumroad store — ebooks, low-poly 3D packs, the Game Promo Pack, and services. Verified live via the Gumroad API.',
    asOf: 'Dec 26, 2026',
  },
  {
    label: 'ClickBank commissions',
    value: '$0',
    detail:
      '110 unique hops and 2 order-form views in 30 days across 5 affiliate funnels (Speechelo, Sqribble, Prezentar, InstaDoodle, Click Wealth), no sales yet. The traffic arrives; the conversions have not — that is the problem being worked on. Next funnel read: Dec 28.',
    asOf: 'Dec 20, 2026',
  },
  {
    label: 'Amazon KDP coloring books',
    value: '2 live',
    detail:
      'Circus Animals Coloring Book V1 and V2 are live on Amazon at $13 each, with 20 books built in total. A first KDP sale was reported in KDP Reports on Dec 25, 2026 — title, units, and royalty are still unconfirmed, so no royalty figure is claimed here yet.',
    asOf: 'Dec 25, 2026',
  },
  {
    label: 'Freecash rewards cashout',
    value: '$8.50',
    detail:
      'An $8.50 Freecash cashout was on its way in late December 2026. That is a rewards-app cashout, not customer sales or business profit, and it is labeled that way here and everywhere it is promoted.',
    asOf: 'Dec 2026',
  },
];

export const TRAFFIC: NumberEntry[] = [
  {
    label: 'Pinterest impressions — 30 days',
    value: '38K',
    detail:
      'Nov 25 – Dec 25, 2026: 38K impressions, up >999% vs the previous 30 days, peak ~6K/day around Dec 15–16 (Pinterest analytics). The prior 30-day window (read Dec 1) was 1,969 impressions and 5 outbound clicks — reach exploded; turning it into clicks is the next job.',
    asOf: 'Dec 25, 2026',
  },
  {
    label: 'Site users — jaysmoneyguides.com (GA4)',
    value: '~22/day',
    detail:
      'Google Analytics: 58 users on Dec 27, 2026, and 156 users over the 7 days to Dec 27 — about 22 a day. That is the current baseline; the long-term target is 1,000 visitors a day, so there is a long way to go and this page will show it either way.',
    asOf: 'Dec 27, 2026',
  },
  {
    label: 'Google Search Console — 28 days',
    value: '0 clicks',
    detail:
      'Search Console baseline for the 28 days to Dec 28, 2026: 0 clicks and 14 impressions. Google is barely showing the site in search yet — that is the honest starting point the guides and internal linking have to move.',
    asOf: 'Dec 28, 2026',
  },
  {
    label: 'YouTube videos public',
    value: '47',
    detail:
      '@Jaysmoneyguideschannel had 47 public videos on Dec 28, 2026, including 22 remake Shorts in the current text-and-music style, with 6 subscribers. Output is ahead of audience — the videos exist, the subscribers are still to come.',
    asOf: 'Dec 28, 2026',
  },
  {
    label: 'RivalArcade visitors — 28 days',
    value: '14',
    detail:
      '14 visitors and 263 page views on the RivalArcade games site in 28 days (Google Analytics, read Dec 1). The site went fully public on Dec 21, so this number should move.',
    asOf: 'Dec 1, 2026',
    href: HUB_PROJECT_LINKS[0].href,
    cta: 'Play RivalArcade',
  },
  {
    label: 'Fiverr gig impressions',
    value: '531',
    detail:
      '531 total impressions across 4 web-dev gigs (210 / 153 / 139 / 15 per gig) with 0 orders so far. People are seeing the gigs; the first order is the milestone being chased.',
    asOf: 'Dec 20, 2026',
  },
];

export const AUDIENCE: NumberEntry[] = [
  {
    label: 'Guides published',
    value: '65',
    detail:
      'Free, in-depth guides on this site across affiliate marketing, SEO, blogging, tech, entrepreneurship, and personal finance — counted directly in the site codebase.',
    asOf: 'Dec 26, 2026',
  },
  {
    label: 'Products live on Gumroad',
    value: '41',
    detail:
      '41 published products: the ebook library, 14 low-poly 3D game asset packs, the Game Promo Pack, bundles, and web-dev services — plus the Guide Vault bookstore. Verified live.',
    asOf: 'Dec 26, 2026',
  },
  {
    label: 'Instagram followers',
    value: '33',
    detail: '@mr.moneyguides — the smallest audience and the one with the most room to grow.',
    asOf: 'Dec 3, 2026',
  },
  {
    label: 'YouTube subscribers',
    value: '6',
    detail:
      '@Jaysmoneyguideschannel — 6 subscribers and 47 public videos (22 of them remake Shorts) as of Dec 28, 2026.',
    asOf: 'Dec 28, 2026',
  },
  {
    label: 'Email subscribers',
    value: '8',
    detail:
      '8 people on the JaysMoneyGuides email list. Small, real, and owned — no algorithm can take it away.',
    asOf: 'Dec 17, 2026',
  },
  {
    label: 'Triumph referrals',
    value: '2',
    detail:
      '2 referrals on the Triumph skill-gaming app. Rewards are promo cash for in-app play only — never withdrawable cash — and are labeled that way everywhere they are promoted.',
    asOf: 'Dec 2026',
  },
];

export const PORTFOLIO: NumberEntry[] = [
  {
    label: 'Ebook library',
    value: '22',
    detail:
      '22 ebooks in the Guide Vault (20 paid, 2 free), sold individually and as the Everything Bundle — all 20 paid ebooks for $89.',
    asOf: 'Dec 26, 2026',
  },
  {
    label: 'Low-poly 3D packs',
    value: '14 packs',
    detail:
      '14 game-ready low-poly 3D asset packs, 381 models total (GLB + OBJ for Unity, Godot, Unreal, and Blender), sold individually and as the $99 Complete 3D Library bundle.',
    asOf: 'Dec 26, 2026',
  },
  {
    label: 'Game Promo Pack',
    value: '$19',
    detail:
      'The 30-Day Game Promo Pack: 30 ready-to-post templates and a day-by-day calendar for indie game devs. First buyer gets it for $9 with code FIRST10 — still unclaimed.',
    asOf: 'Dec 26, 2026',
  },
  {
    label: 'Dropshipping stores live',
    value: '6',
    detail:
      '6 niche stores live and showcased for buyers and clients at jaysmoneyguides-projects.vercel.app — BrightNest (home), SantasGift (gifts), PawNest Supply (pet), TorqueBox Auto (car), RecoverLab Home (fitness/recovery), and KitchenForge (kitchen). All 6 are pre-launch with GA4 analytics added on Dec 28, 2026; checkout opens only after supplier costs are verified.',
    asOf: 'Dec 28, 2026',
    href: HUB_PROJECT_LINKS[1].href,
    cta: 'See the Projects Showcase',
  },
  {
    label: 'Affiliate funnels + landing pages',
    value: '5 + 27',
    detail:
      '5 ClickBank funnels (Speechelo $47, Sqribble $67, Prezentar $47, InstaDoodle $37, Click Wealth $9) fed by 27 landing pages on this site, every price checked against the vendor in December 2026.',
    asOf: 'Dec 26, 2026',
  },
  {
    label: 'Coloring books built',
    value: '20',
    detail:
      '20 kids coloring books built for Amazon KDP (80 pages, ages 4–8), 2 live so far at $13, the rest uploading in batches. The series has its own home at jay-lopez-coloring-books.vercel.app.',
    asOf: 'Dec 26, 2026',
    href: HUB_PROJECT_LINKS[2].href,
    cta: 'Visit the coloring books site',
  },
];
