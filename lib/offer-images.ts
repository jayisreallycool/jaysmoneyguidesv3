/**
 * Real product imagery for Offers & Programs.
 *
 * Every image is the vendor's own official product/dashboard/app imagery
 * (or, for Click Wealth System whose official pages are video-only, real
 * screenshots of its actual members area), downloaded and self-hosted under
 * public/images/offers/<slug>/. Never AI-generated, never random stock.
 * Per-file provenance: public/images/offers/<slug>/SOURCES.md.
 */

export interface OfferImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const OFFER_IMAGES: Record<string, OfferImage[]> = {
  speechelo: [
    {
      src: '/images/offers/speechelo/1.svg',
      alt: 'Speechelo software box beside a laptop showing the Speechelo voiceover editor',
      caption: 'Speechelo box and editor, from the official Speechelo site',
      width: 1031,
      height: 427,
    },
    {
      src: '/images/offers/speechelo/2.svg',
      alt: 'Speechelo editor step 1: paste your script text into the online text editor',
      caption: 'Inside Speechelo: paste your script',
      width: 814,
      height: 508,
    },
    {
      src: '/images/offers/speechelo/3.svg',
      alt: 'Speechelo editor step 2: choose a language and voice for the voiceover',
      caption: 'Inside Speechelo: pick a language and voice',
      width: 819,
      height: 528,
    },
  ],
  sqribble: [
    {
      src: '/images/offers/sqribble/1.svg',
      alt: 'Sqribble ebook creator software box',
      caption: 'Sqribble software box, from the official Sqribble sales page',
      width: 694,
      height: 651,
    },
    {
      src: '/images/offers/sqribble/2.svg',
      alt: 'Monitor showing the Sqribble ebook template gallery with finished ebook covers',
      caption: 'Sqribble template gallery',
      width: 909,
      height: 763,
    },
    {
      src: '/images/offers/sqribble/3.svg',
      alt: 'Laptop showing the Sqribble dashboard beside finished ebooks made with Sqribble',
      caption: 'Sqribble dashboard and finished ebooks',
      width: 1280,
      height: 668,
    },
  ],
  prezentar: [
    {
      src: '/images/offers/prezentar/1.svg',
      alt: 'Prezentar presenters with a laptop showing Prezentar presentation editor screens',
      caption: 'Prezentar, from the official Prezentar site',
      width: 1280,
      height: 720,
    },
    {
      src: '/images/offers/prezentar/2.svg',
      alt: 'Tablet showing a grid of Prezentar presentation template designs',
      caption: 'Prezentar template designs',
      width: 765,
      height: 563,
    },
    {
      src: '/images/offers/prezentar/3.svg',
      alt: 'Tablet showing a finished Online Marketing presentation slide made in Prezentar',
      caption: 'A finished slide made with Prezentar',
      width: 779,
      height: 661,
    },
  ],
  instadoodle: [
    {
      src: '/images/offers/instadoodle/1.svg',
      alt: 'InstaDoodle editor generating a doodle character from a text prompt',
      caption: 'Inside InstaDoodle: generate a character from a prompt',
      width: 1000,
      height: 833,
    },
    {
      src: '/images/offers/instadoodle/2.svg',
      alt: 'InstaDoodle scene editor with a composed whiteboard doodle scene',
      caption: 'Inside InstaDoodle: composing a doodle scene',
      width: 1000,
      height: 833,
    },
    {
      src: '/images/offers/instadoodle/3.svg',
      alt: 'InstaDoodle animation, transition and voiceover properties panel',
      caption: 'Inside InstaDoodle: animation and voiceover settings',
      width: 1000,
      height: 833,
    },
  ],
  'click-wealth-system': [
    {
      src: '/images/offers/click-wealth-system/1.svg',
      alt: 'Click Wealth System members dashboard with Profit Pages, Click Tracker and Traffic Source menu',
      caption: 'Click Wealth System members dashboard',
      width: 820,
      height: 458,
    },
    {
      src: '/images/offers/click-wealth-system/2.svg',
      alt: 'Click Wealth System Get Started Right seven-step training checklist',
      caption: 'The 7-step training checklist inside Click Wealth System',
      width: 741,
      height: 579,
    },
    {
      src: '/images/offers/click-wealth-system/3.svg',
      alt: 'Click Wealth System Profit Pages style picker with landing page templates',
      caption: 'Profit Pages templates inside Click Wealth System',
      width: 1024,
      height: 588,
    },
  ],
  freecash: [
    {
      src: '/images/offers/freecash/1.svg',
      alt: 'Official Freecash app screenshot explaining brands pay for attention and Freecash shares it back',
      caption: 'Freecash app, official store screenshot',
      width: 592,
      height: 1280,
    },
    {
      src: '/images/offers/freecash/2.svg',
      alt: 'Freecash app game offer detail screen for Stack Smash',
      caption: 'Inside Freecash: a game offer detail screen',
      width: 354,
      height: 768,
    },
    {
      src: '/images/offers/freecash/3.svg',
      alt: 'Freecash app 13-day streak quest panel',
      caption: 'Inside Freecash: streak quest panel',
      width: 354,
      height: 768,
    },
  ],
  triumph: [
    {
      src: '/images/offers/triumph/2.svg',
      alt: 'Official Triumph Arcade App Store screenshot: many skill games in one app',
      caption: 'Triumph Arcade games, official App Store screenshot',
      width: 720,
      height: 1280,
    },
    {
      src: '/images/offers/triumph/1.svg',
      alt: 'Triumph Arcade peg game gameplay on iPhone',
      caption: 'Triumph Arcade gameplay, official App Store screenshot',
      width: 720,
      height: 1280,
    },
    {
      src: '/images/offers/triumph/3.svg',
      alt: 'Triumph Arcade Platinum League rankings screen',
      caption: 'Triumph Arcade league rankings, official App Store screenshot',
      width: 720,
      height: 1280,
    },
  ],
  packed: [
    {
      src: '/images/offers/packed/3.svg',
      alt: 'Real PSA graded Mario Pikachu card slab beside a Packed shipping box',
      caption: 'A real graded slab shipped by Packed, from playpacked.com',
      width: 600,
      height: 652,
    },
    {
      src: '/images/offers/packed/1.svg',
      alt: 'Packed Pokemon Grail digital pack design',
      caption: 'Packed Pokemon Grail pack, from playpacked.com',
      width: 320,
      height: 508,
    },
    {
      src: '/images/offers/packed/2.svg',
      alt: 'Packed One Piece Diamond digital pack design',
      caption: 'Packed One Piece Diamond pack, from playpacked.com',
      width: 320,
      height: 508,
    },
  ],
  'tilt-rips': [
    {
      src: '/images/offers/tilt-rips/1.svg',
      alt: 'Official Tilt Rips app screenshot showing a graded slab pull from a digital pack',
      caption: 'Tilt Rips graded slab pull, official app screenshot',
      width: 720,
      height: 1280,
    },
    {
      src: '/images/offers/tilt-rips/2.svg',
      alt: 'Tilt Rips marketplace screen inside the app',
      caption: 'Tilt Rips marketplace, official app screenshot',
      width: 720,
      height: 1280,
    },
    {
      src: '/images/offers/tilt-rips/3.svg',
      alt: 'Tilt Rips graded slab in its shipping case',
      caption: 'Tilt Rips slab shipping, official app screenshot',
      width: 720,
      height: 1280,
    },
  ],
};

export function offerImages(slug: string): OfferImage[] {
  return OFFER_IMAGES[slug] ?? [];
}

export function offerPrimaryImage(slug: string): OfferImage | undefined {
  return OFFER_IMAGES[slug]?.[0];
}

/**
 * Wide card banners (1200x675) for the Rewards & Earn Apps, composed only
 * from each app's official screenshots/artwork above, shown whole
 * side-by-side on a blurred backdrop. Portrait screenshots must never be
 * object-cover cropped into wide cards — that cuts their headline text
 * off (Jay, 2026-12-30). Provenance: each slug's SOURCES.md.
 */
export const OFFER_CARD_IMAGES: Record<string, OfferImage> = {
  freecash: {
    src: '/images/offers/freecash/card.svg',
    alt: 'Freecash app screens: a game offer, how brands fund rewards, and the streak quest panel',
    caption: 'Freecash app screens, official imagery',
    width: 1200,
    height: 675,
  },
  triumph: {
    src: '/images/offers/triumph/card.svg',
    alt: 'Triumph Arcade app screens: skill-game gameplay, the games library, and league rankings',
    caption: 'Triumph Arcade app screens, official App Store imagery',
    width: 1200,
    height: 675,
  },
  packed: {
    src: '/images/offers/packed/card.svg',
    alt: 'Packed Pokemon Grail pack, a real graded slab with its Packed shipping box, and the One Piece Diamond pack',
    caption: 'Packed packs and a real graded slab, from playpacked.com',
    width: 1200,
    height: 675,
  },
  'tilt-rips': {
    src: '/images/offers/tilt-rips/card.svg',
    alt: 'Tilt Rips app screens: shipping a graded slab, the marketplace, and a digital pack pull',
    caption: 'Tilt Rips app screens, official store imagery',
    width: 1200,
    height: 675,
  },
};

export function offerCardImage(slug: string): OfferImage | undefined {
  return OFFER_CARD_IMAGES[slug] ?? OFFER_IMAGES[slug]?.[0];
}
