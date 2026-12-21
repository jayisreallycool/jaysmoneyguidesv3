/**
 * Affiliate banners shown inside guides.
 *
 * Only offers with a REAL referral/affiliate link are shown. To add a tool
 * (Semrush, Kit, Shopify, …): add its link to app/go/[campaign]/route.ts, add
 * an offer here with `href: '/go/<name>'`, add its two banner images under
 * /public/images/banners, and list it for the categories it fits.
 * An offer with an empty `href` is never rendered.
 *
 * Program offers (Speechelo, Sqribble, …) link to their page on this site
 * (/landing/… or /offers/…) — the funnel-first rule: the HopLink lives on
 * that page, never in the banner itself. Those are `external: false`.
 * SoFi offers go through /go/<campaign> and are `external: true`.
 */
export interface BannerOffer {
  id: string;
  /** Destination: a /go/<campaign> redirect, or the offer's own page here. */
  href: string;
  /** What a screen reader hears, and what shows if the image fails. */
  alt: string;
  /** Wide image for tablets/desktops (1200×300) and tall one for phones (640×480). */
  wide: string;
  tall: string;
  /** Shown as text under the image — the disclosure must not live only inside a picture. */
  disclosure: string;
  /** True when the link leaves this site (opens in a new tab, rel="sponsored"). */
  external?: boolean;
  /** Small label printed above the banner. Defaults to "Referral link". */
  label?: string;
}

const SOFI_NOTE = 'Referral link: I earn a bonus if you sign up through it. SoFi sets the offer and it changes — check the current terms on SoFi’s site.';
const AFFILIATE_NOTE = 'Affiliate link: if you buy through it, I may earn a commission at no extra cost to you.';

export const OFFERS: Record<string, BannerOffer> = {
  'sofi-money': {
    id: 'sofi-money',
    href: '/go/sofi-money',
    alt: 'SoFi Checking and Savings — open an account through my referral link. See the current welcome offer on SoFi’s site.',
    wide: '/images/banners/sofi-money-wide.svg',
    tall: '/images/banners/sofi-money-tall.svg',
    disclosure: SOFI_NOTE,
    external: true,
  },
  'sofi-personal': {
    id: 'sofi-personal',
    href: '/go/sofi-personal',
    alt: 'SoFi personal loans — check your rate through my referral link, then compare the APR, fees and total cost.',
    wide: '/images/banners/sofi-personal-wide.svg',
    tall: '/images/banners/sofi-personal-tall.svg',
    disclosure: SOFI_NOTE,
    external: true,
  },
  'sofi-student': {
    id: 'sofi-student',
    href: '/go/sofi-student',
    alt: 'SoFi student loan refinancing — see your options through my referral link. Refinancing federal loans gives up federal protections.',
    wide: '/images/banners/sofi-student-wide.svg',
    tall: '/images/banners/sofi-student-tall.svg',
    disclosure: SOFI_NOTE,
    external: true,
  },
  speechelo: {
    id: 'speechelo',
    href: '/landing/speechelo',
    alt: 'Speechelo — natural-sounding AI voiceovers from a script. $47 one-time, no subscription. See my Speechelo page for the full breakdown.',
    wide: '/images/banners/speechelo-wide.svg',
    tall: '/images/banners/speechelo-tall.svg',
    disclosure: AFFILIATE_NOTE,
  },
  sqribble: {
    id: 'sqribble',
    href: '/offers/sqribble',
    alt: 'Sqribble — turn a draft into a clean, professional ebook you can sell. $67 one-time. See my Sqribble page for details.',
    wide: '/images/banners/sqribble-wide.svg',
    tall: '/images/banners/sqribble-tall.svg',
    disclosure: AFFILIATE_NOTE,
  },
  instadoodle: {
    id: 'instadoodle',
    href: '/offers/instadoodle',
    alt: 'InstaDoodle — whiteboard doodle videos from a script, no drawing skills needed. See my InstaDoodle page for details.',
    wide: '/images/banners/instadoodle-wide.svg',
    tall: '/images/banners/instadoodle-tall.svg',
    disclosure: AFFILIATE_NOTE,
  },
  prezentar: {
    id: 'prezentar',
    href: '/offers/prezentar',
    alt: 'Prezentar — drag-and-drop presentations built for pitches, webinars and sales decks. See my Prezentar page for details.',
    wide: '/images/banners/prezentar-wide.svg',
    tall: '/images/banners/prezentar-tall.svg',
    disclosure: AFFILIATE_NOTE,
  },
  'click-wealth-system': {
    id: 'click-wealth-system',
    href: '/offers/click-wealth-system',
    alt: 'Click Wealth System — step-by-step online marketing training for beginners. Training only, no income promises. See my page for the honest breakdown.',
    wide: '/images/banners/click-wealth-system-wide.svg',
    tall: '/images/banners/click-wealth-system-tall.svg',
    disclosure: AFFILIATE_NOTE,
  },
  freecash: {
    id: 'freecash',
    href: '/offers/freecash',
    alt: 'Freecash — play games, try apps and take surveys for real rewards, with a $10 joining bonus through my link. See my Freecash page for how it works.',
    wide: '/images/banners/freecash-wide.svg',
    tall: '/images/banners/freecash-tall.svg',
    disclosure: 'Referral link: I may earn a commission when you sign up and earn on Freecash — it never costs you extra.',
  },
  triumph: {
    id: 'triumph',
    href: '/offers/triumph',
    alt: 'Triumph Arcade — skill games for real cash prizes on iPhone, 18+. Listed on my Tools page with the honest details, including that promo cash is for in-app play only and is not withdrawable.',
    wide: '/images/banners/triumph-wide.svg',
    tall: '/images/banners/triumph-tall.svg',
    disclosure: 'Referral link: I may earn a referral reward if you join Triumph through my Tools page — promo cash is for in-app play only, not withdrawable. 18+, play responsibly.',
    label: 'App I use',
  },
  'coloring-book-v1': {
    id: 'coloring-book-v1',
    href: 'https://www.amazon.com/dp/B0HVTHWXWG',
    alt: 'Circus Animals Party Time V1 — my own coloring book for kids. 80 pages of circus animals to color, made for ages 4–8. $13 paperback on Amazon.',
    wide: '/images/banners/coloring-book-v1-wide.png',
    tall: '/images/banners/coloring-book-v1-tall.png',
    disclosure: 'My own book — I earn a royalty when you buy it on Amazon.',
    external: true,
    label: 'My book',
  },
  // Jay's own Fiverr services. The guide page renders this one as the
  // two-button FiverrBanner card (hub + gig buttons); the images here are
  // the fallback for any plain banner slot. href is the on-site hub.
  'fiverr-services': {
    id: 'fiverr-services',
    href: '/fiverr',
    alt: 'Hire Jay Lopez on Fiverr — Next.js and WordPress/Shopify websites, SaaS landing pages and social media management. Fixed packages from $80.',
    wide: '/images/banners/fiverr-services-wide.svg',
    tall: '/images/banners/fiverr-services-tall.svg',
    disclosure: 'My own services — I sell these packages on Fiverr as magicfind. Ordering, payment and support run through Fiverr.',
    label: 'Work with me',
  },
};

/** One banner per guide. A specific guide wins over its category. */
const BY_SLUG: Record<string, string> = {
  'sofi-personal-loans-guide': 'sofi-personal',
  'sofi-student-loan-refinancing-guide': 'sofi-student',
  'sofi-medical-dental-student-loan-refinancing': 'sofi-student',
  'sofi-referral-bonus-guide': 'sofi-money',
  // Already about choosing a loan for school — a bank-account banner would be off-topic.
  'sofi-private-student-loans-guide': '',
  // The KDP coloring-book guide gets Jay's own book, not a program banner.
  'how-to-publish-a-coloring-book-on-amazon-kdp': 'coloring-book-v1',
};

const BY_CATEGORY: Record<string, string> = {
  'SoFi Bank': 'sofi-money',
  Entrepreneurship: 'sofi-money',
  'Affiliate Marketing': 'sofi-money',
  SEO: 'sofi-money',
  Blogging: 'sofi-money',
  Tech: 'sofi-money',
};

/**
 * Topic matching for the program banners. Each rule is scored against the
 * guide's slug + category + tags; the strongest match becomes the primary
 * banner and the next distinct match (or a hero offer) the secondary.
 */
const TOPICS: { id: string; keywords: string[] }[] = [
  { id: 'coloring-book-v1', keywords: ['coloring book', 'coloring books', 'coloring pages', 'coloring'] },
  { id: 'speechelo', keywords: ['voice', 'speechelo', 'text to speech', 'text-to-speech', 'faceless', 'youtube', 'shorts', 'video', 'tiktok', 'reels', 'audio', 'podcast', 'narration', 'voiceover'] },
  { id: 'instadoodle', keywords: ['doodle', 'whiteboard', 'animation', 'explainer', 'cartoon'] },
  { id: 'sqribble', keywords: ['ebook', 'kindle', 'kdp', 'publish', 'book', 'writing', 'author', 'coloring'] },
  { id: 'prezentar', keywords: ['presentation', 'slides', 'webinar', 'pitch', 'powerpoint', 'deck'] },
  { id: 'freecash', keywords: ['game', 'gaming', 'freecash', 'rewards', 'survey', 'play and earn', 'arcade'] },
  { id: 'triumph', keywords: ['triumph', 'skill games', 'skill game', 'cash prizes', 'game app', 'play and earn', 'arcade', 'game', 'gaming', 'play games'] },
  { id: 'click-wealth-system', keywords: ['make money', 'side hustle', 'first dollar', 'passive income', 'online income', 'beginner', 'affiliate'] },
  { id: 'fiverr-services', keywords: ['fiverr', 'virtual assistant', 'freelancer', 'freelance'] },
];

/** Hero offers used when a guide matches nothing in particular. */
const HERO_ROTATION = ['speechelo', 'click-wealth-system', 'freecash', 'sqribble', 'triumph', 'fiverr-services'];

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

/**
 * Up to two banners for a guide: the topic-matched primary at ~45% of the
 * article and a secondary later on. SoFi guides keep their single finance
 * banner — program banners would be off-topic there.
 */
export function bannersFor(post: { slug: string; category: string; tags?: string[] }): BannerOffer[] {
  if (post.slug in BY_SLUG) {
    const id = BY_SLUG[post.slug];
    const offer = id ? OFFERS[id] : undefined;
    return offer && offer.href ? [offer] : [];
  }
  if (post.category === 'SoFi Bank') {
    const offer = OFFERS[BY_CATEGORY[post.category]];
    return offer ? [offer] : [];
  }
  const haystack = [post.slug.replace(/-/g, ' '), post.category, ...(post.tags ?? [])]
    .join(' ')
    .toLowerCase();
  const scored = TOPICS
    .map((t) => ({ id: t.id, score: t.keywords.reduce((n, k) => n + (haystack.includes(k) ? 1 : 0), 0) }))
    .filter((t) => t.score > 0)
    .sort((a, b) => b.score - a.score);
  const picked: string[] = [];
  if (scored[0]) picked.push(scored[0].id);
  if (scored[1]) picked.push(scored[1].id);
  if (picked.length === 0) {
    // No topic match: rotate the hero offers deterministically by slug so
    // the whole library gets covered across the site's guides.
    const start = hashSlug(post.slug) % HERO_ROTATION.length;
    picked.push(HERO_ROTATION[start], HERO_ROTATION[(start + 1) % HERO_ROTATION.length]);
  } else if (picked.length === 1) {
    picked.push(picked[0] === 'speechelo' ? 'click-wealth-system' : 'speechelo');
  }
  return picked
    .map((id) => OFFERS[id])
    .filter((o): o is BannerOffer => Boolean(o && o.href));
}

/** The primary banner for a guide (kept for existing callers). */
export function bannerFor(post: { slug: string; category: string; tags?: string[] }): BannerOffer | null {
  return bannersFor(post)[0] ?? null;
}
