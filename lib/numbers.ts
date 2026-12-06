/**
 * The public numbers behind JaysMoneyGuides — the single source for the
 * /numbers page. Every figure here must be traceable to a real check
 * (analytics snapshot, platform dashboard, or API pull) and carry the
 * date it was true. When a number changes, edit it here and bump AS_OF.
 *
 * Sources for the current set:
 * - Sales: ~/workspace/analytics/latest.json (Stripe + Gumroad API pull,
 *   2026-12-05) and the 2026-12-04 ClickBank check ($0).
 * - Site traffic: GA4 property 555700403, pulled 2026-12-01.
 * - YouTube / Pinterest / RivalArcade GA4: browser pulls, 2026-12-01.
 * - Instagram follower count: 2026-12-03.
 */

export const NUMBERS_AS_OF = 'December 5, 2026';

export interface NumberEntry {
  label: string;
  value: string;
  detail: string;
  asOf: string;
}

export const GOAL = {
  label: 'The goal',
  target: '$1,000/month',
  current: '$0/month',
  note: 'Income from all projects combined — ebooks, the Game Promo Pack, affiliate commissions, and web-dev work. Verified sales so far: $0. That is the real starting line, and this page exists so the climb is public.',
};

export const SALES: NumberEntry[] = [
  {
    label: 'Stripe sales',
    value: '$0',
    detail: '0 completed charges across the Guide Vault, the Game Promo Pack, and the $100 web-dev offer. The FIRST10 first-buyer code has never been redeemed.',
    asOf: 'Dec 5, 2026',
  },
  {
    label: 'Gumroad sales',
    value: '0',
    detail: '0 sales and 0 payouts across all 39 products in the Gumroad store.',
    asOf: 'Dec 5, 2026',
  },
  {
    label: 'ClickBank commissions',
    value: '$0',
    detail: '63 hops and 2 order-form views in the last 30 days, no sales yet. The traffic arrives; the conversions have not — that is the problem being worked on.',
    asOf: 'Dec 4, 2026',
  },
];

export const TRAFFIC: NumberEntry[] = [
  {
    label: 'Site visitors — Dec 1',
    value: '2',
    detail: '2 people, 4 page views on jaysmoneyguides.com that day (Google Analytics). The daily target is 1,000 visitors — currently at a fraction of a percent of it.',
    asOf: 'Dec 1, 2026',
  },
  {
    label: 'Site visitors — prior 7 days',
    value: '16',
    detail: '16 visitors and 107 page views across the week before Dec 1 (Google Analytics).',
    asOf: 'Dec 1, 2026',
  },
  {
    label: 'YouTube views — 48 hours',
    value: '1,347',
    detail: 'Views across the @Jaysmoneyguideschannel Shorts in the 48 hours before Dec 1. Shorts are, by a wide margin, the biggest traffic source right now.',
    asOf: 'Dec 1, 2026',
  },
  {
    label: 'Pinterest impressions — 30 days',
    value: '1,969',
    detail: '1,969 impressions and 5 outbound clicks in 30 days. People see the Pins; almost nobody clicks yet.',
    asOf: 'Dec 1, 2026',
  },
  {
    label: 'RivalArcade visitors — 28 days',
    value: '14',
    detail: '14 visitors and 263 page views on the RivalArcade site in 28 days (Google Analytics). The app itself is still behind an "under construction" gate.',
    asOf: 'Dec 1, 2026',
  },
];

export const AUDIENCE: NumberEntry[] = [
  {
    label: 'YouTube subscribers',
    value: '4',
    detail: '@Jaysmoneyguideschannel — daily Shorts about voiceovers, tools, and the projects on this page.',
    asOf: 'Dec 2026',
  },
  {
    label: 'Instagram followers',
    value: '33',
    detail: '@mr.moneyguides — the smallest audience and the one with the most room to grow.',
    asOf: 'Dec 3, 2026',
  },
  {
    label: 'Guides published',
    value: '75',
    detail: 'Free, in-depth guides on this site across affiliate marketing, SEO, blogging, tech, entrepreneurship, and personal finance.',
    asOf: 'Dec 5, 2026',
  },
  {
    label: 'Products live',
    value: '39',
    detail: '39 products in the Gumroad store — ebooks, low-poly 3D game asset packs, and web-dev services — plus the Guide Vault bookstore.',
    asOf: 'Dec 5, 2026',
  },
];
