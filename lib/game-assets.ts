/**
 * Low-poly 3D game asset catalog — the single source of truth for the
 * /game-assets funnel page. These are Jay's own products, sold and
 * delivered through his Gumroad store (jaysmoneyguides.gumroad.com).
 *
 * Rules for editing this file:
 * - Prices, model counts and Gumroad permalinks come from Jay's verified
 *   Gumroad listings (checked 2026-12-02). Never invent counts, prices,
 *   ratings, testimonials, or sales claims.
 * - Keep each pack's base Gumroad permalink byte-identical in gumroadUrl;
 *   tracking parameters are appended by gameAssetCtaUrl() only.
 * - The Blocky Animals pack is static models — not rigged, no animations.
 *   That note must stay on the listing.
 */

export interface GameAssetFaq {
  question: string;
  answer: string;
}

export interface GameAssetPack {
  slug: string;
  name: string;
  /** Number of models in the pack (for the bundle: total across all packs). */
  models: number;
  /** Display label for the count, e.g. "25 models" or "24 pairs". */
  countLabel: string;
  /** Documented USD price on Gumroad. */
  price: number;
  description: string;
  /** Plain limitation worth stating up front. Omit when there is none. */
  honestNote?: string;
  /** Base Gumroad permalink (no query string). */
  gumroadUrl: string;
  coverImage: string;
  groupImage: string;
}

/** UTM parameters appended to every Gumroad CTA on the funnel page. */
export const GAME_ASSET_UTM =
  'utm_source=jaysmoneyguides&utm_medium=funnel&utm_campaign=lowpoly3d';

/** The CTA URL for a pack: its Gumroad permalink plus the funnel UTMs. */
export function gameAssetCtaUrl(pack: GameAssetPack): string {
  return `${pack.gumroadUrl}?${GAME_ASSET_UTM}`;
}

export const COMPLETE_LIBRARY: GameAssetPack = {
  slug: 'complete-library',
  name: 'Complete Library Bundle',
  models: 381,
  countLabel: '381 models — all 14 packs',
  price: 99,
  description:
    'Every pack below in one download. Buying the packs separately costs $306.',
  gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolycompletelibrary',
  coverImage: '/images/game-assets/complete-library-cover.webp',
  groupImage: '/images/game-assets/complete-library-cover.webp',
};

export const GAME_ASSET_PACKS: GameAssetPack[] = [
  {
    slug: 'arcade-props',
    name: 'Arcade Props Pack',
    models: 25,
    countLabel: '25 models',
    price: 19,
    description: 'Low-poly arcade and game-room props for arcade scenes and mini-games.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolyarcadeprops',
    coverImage: '/images/game-assets/arcade-props-cover.webp',
    groupImage: '/images/game-assets/arcade-props-group.webp',
  },
  {
    slug: 'weapons',
    name: 'Weapons Pack',
    models: 40,
    countLabel: '40 models',
    price: 24,
    description: 'Low-poly weapons for fantasy and adventure games.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolyweaponspack',
    coverImage: '/images/game-assets/weapons-cover.webp',
    groupImage: '/images/game-assets/weapons-group.webp',
  },
  {
    slug: 'map-tileset',
    name: 'Map Tileset',
    models: 38,
    countLabel: '38 models',
    price: 24,
    description: 'Low-poly terrain and map tiles for building game worlds and levels.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolymaptileset',
    coverImage: '/images/game-assets/map-tileset-cover.webp',
    groupImage: '/images/game-assets/map-tileset-group.webp',
  },
  {
    slug: 'nature-terrain',
    name: 'Nature & Terrain Kit',
    models: 30,
    countLabel: '30 models',
    price: 29,
    description: 'Low-poly trees, rocks and outdoor nature pieces for environments.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolynaturekit',
    coverImage: '/images/game-assets/nature-terrain-cover.webp',
    groupImage: '/images/game-assets/nature-terrain-group.webp',
  },
  {
    slug: 'medieval-village',
    name: 'Medieval Village Kit',
    models: 25,
    countLabel: '25 models',
    price: 24,
    description: 'Low-poly medieval buildings and village pieces for fantasy towns.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolyvillagekit',
    coverImage: '/images/game-assets/medieval-village-cover.webp',
    groupImage: '/images/game-assets/medieval-village-group.webp',
  },
  {
    slug: 'city-vehicles',
    name: 'City & Vehicles Pack',
    models: 25,
    countLabel: '25 models',
    price: 24,
    description: 'Low-poly city buildings and vehicles for urban scenes.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolycityvehicles',
    coverImage: '/images/game-assets/city-vehicles-cover.webp',
    groupImage: '/images/game-assets/city-vehicles-group.webp',
  },
  {
    slug: 'dungeon',
    name: 'Dungeon Kit',
    models: 25,
    countLabel: '25 models',
    price: 24,
    description: 'Low-poly dungeon and cave assets for underground levels.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolydungeonkit',
    coverImage: '/images/game-assets/dungeon-cover.webp',
    groupImage: '/images/game-assets/dungeon-group.webp',
  },
  {
    slug: 'furniture',
    name: 'Furniture Pack',
    models: 25,
    countLabel: '25 models',
    price: 19,
    description: 'Low-poly furniture and interior pieces for indoor scenes.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolyfurniture',
    coverImage: '/images/game-assets/furniture-cover.webp',
    groupImage: '/images/game-assets/furniture-group.webp',
  },
  {
    slug: 'food',
    name: 'Food Pack',
    models: 30,
    countLabel: '30 models',
    price: 19,
    description: 'Low-poly food and kitchen items for shops, kitchens and market scenes.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolyfoodpack',
    coverImage: '/images/game-assets/food-cover.webp',
    groupImage: '/images/game-assets/food-group.webp',
  },
  {
    slug: 'blocky-animals',
    name: 'Blocky Animals Pack',
    models: 20,
    countLabel: '20 models',
    price: 19,
    description: 'Blocky low-poly animal models for farms, forests and family games.',
    honestNote: 'Static models — not rigged, no animations.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolyblockyanimals',
    coverImage: '/images/game-assets/blocky-animals-cover.webp',
    groupImage: '/images/game-assets/blocky-animals-group.webp',
  },
  {
    slug: 'space',
    name: 'Space Pack',
    models: 25,
    countLabel: '25 models',
    price: 19,
    description: 'Low-poly space and sci-fi assets for space games.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolyspacepack',
    coverImage: '/images/game-assets/space-cover.webp',
    groupImage: '/images/game-assets/space-group.webp',
  },
  {
    slug: 'wings',
    name: 'Wings Pack',
    models: 24,
    countLabel: '24 pairs',
    price: 19,
    description: 'Low-poly wings for characters and creatures.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolywings',
    coverImage: '/images/game-assets/wings-cover.webp',
    groupImage: '/images/game-assets/wings-group.webp',
  },
  {
    slug: 'backgrounds',
    name: 'Backgrounds Pack',
    models: 25,
    countLabel: '25 models',
    price: 24,
    description: 'Low-poly background and scenery pieces for game environments.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolybackgrounds',
    coverImage: '/images/game-assets/backgrounds-cover.webp',
    groupImage: '/images/game-assets/backgrounds-group.webp',
  },
  {
    slug: 'helmets',
    name: 'Helmets Pack',
    models: 24,
    countLabel: '24 models',
    price: 19,
    description: 'Low-poly helmets and headgear for characters.',
    gumroadUrl: 'https://jaysmoneyguides.gumroad.com/l/lowpolyhelmets',
    coverImage: '/images/game-assets/helmets-cover.webp',
    groupImage: '/images/game-assets/helmets-group.webp',
  },
];

/** All 15 products: the bundle first, then the 14 packs. */
export const ALL_GAME_ASSETS: GameAssetPack[] = [COMPLETE_LIBRARY, ...GAME_ASSET_PACKS];

/** Combined price of the 14 packs bought one at a time. */
export const SEPARATE_TOTAL = 306;

export const GAME_ASSET_FAQS: GameAssetFaq[] = [
  {
    question: 'What file formats do the models come in?',
    answer:
      'Every model ships with both GLB and OBJ files, plus a preview render, packaged in a ZIP download — so you can see exactly what each model looks like before you drop it into a scene.',
  },
  {
    question: 'Which game engines can I use these in?',
    answer:
      'GLB and OBJ are standard 3D formats that import directly into Unity, Godot and Unreal Engine, as well as most other 3D tools. No conversion step is needed.',
  },
  {
    question: 'Can I use these models in a commercial game?',
    answer:
      'Yes. Every ZIP includes a LICENSE.txt covering use in commercial games, so the pack you buy can ship in the game you sell.',
  },
  {
    question: 'How do I get my files after I buy?',
    answer:
      'Checkout and delivery run through Gumroad. Pay on the pack\'s Gumroad page and Gumroad delivers the ZIP download right after checkout — the same Gumroad account keeps your library for re-downloads.',
  },
  {
    question: 'What is the refund policy?',
    answer:
      'Refunds follow Gumroad\'s policy and the terms shown on each pack\'s Gumroad page at checkout. Check the terms on the product page before you buy — the price and terms there are the ones that apply.',
  },
];
