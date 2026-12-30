# Packed — image sources

Sourced 2026-12-27. Official Packed website imagery (playpacked.com). The previously used generated fantasy-card images in `public/images/landings/` were not reused. Optimized WebP, max dimension 1280, quality 82; pack images keep their transparent background.

| File | Dimensions | Depiction | Source page | Image URL |
|---|---|---|---|---|
| `1.webp` | 320×508 | Official Packed Pokémon Grail pack artwork, as shown on the homepage category row | https://www.playpacked.com/ | https://www.playpacked.com/images/new/sized/grail-pack.webp |
| `2.webp` | 320×508 | Official Packed One Piece Diamond pack artwork, as shown on the homepage category row | https://www.playpacked.com/ | https://www.playpacked.com/images/new/sized/onepiece-diamond-pack.webp |
| `3.webp` | 600×652 | Real PSA 10 Mario Pikachu graded slab in front of its Packed shipping box ("Ship the real card to your door") | https://www.playpacked.com/ | https://www.playpacked.com/images/new/sized/ship-box-pikachu.webp?v=2 |

Notes / shortfalls:
- `1.webp` and `2.webp` are only 320px wide — the largest size the official site publishes for its pack artwork; no larger official pack or App Store screenshot files were accessible (Apple's listing page does not expose screenshot image URLs in text fetch, and screenshot mirrors lazy-load them). The pack images are Packed's actual digital pack designs, not invented cards.
- The other official homepage slab photos (ship-box, auction thumbnail) show the same Mario Pikachu slab, so they were not used to avoid near-duplicates.

- `card.svg` (1200×675, added 2026-12-30): wide card banner composed only from the official images above, shown whole side-by-side on a blurred backdrop — no cropping, no generated imagery.
