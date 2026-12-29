/**
 * Coloring Books by Jay Lopez — the 20-book children's coloring series.
 *
 * Status meanings:
 *  - live:           published on Amazon (link added once the live Amazon
 *                    URL is confirmed — never guess an ASIN or product URL)
 *  - coming-soon:    finished book, ready to upload to KDP
 *  - in-production:  still being made; no cover yet, so the page renders a
 *                    branded placeholder card instead of cover art
 *
 * Every book: 80 pages, 8.5 x 11 in paperback, ages 4-8, $13 on Amazon.
 */
export type ColoringBookStatus = 'live' | 'coming-soon' | 'in-production';

export interface ColoringBook {
  slug: string;
  title: string;
  theme: string;
  feature: string;
  status: ColoringBookStatus;
  /** Path under /public — only set once a real finished cover exists. */
  coverImage?: string;
  /** Live Amazon product URL — only set once the listing is confirmed live. */
  amazonUrl?: string;
}

export const COLORING_BOOKS: ColoringBook[] = [
  {
    slug: 'circus-animals-party-time-v1',
    title: 'Circus Animals Party Time V1',
    theme: 'Circus animals throwing a joyful party under the big top.',
    feature: '“Design Your Own Party Hat” page',
    status: 'live',
    coverImage: '/coloring-books/circus-animals-party-time-v1.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0HVTHWXWG',
  },
  {
    slug: 'circus-animals-party-time-v2',
    title: 'Circus Animals Party Time V2',
    theme: '36 all-new circus scenes — a fresh party with new tricks and friends.',
    feature: '“Draw Your Favorite Animal” page',
    status: 'live',
    coverImage: '/coloring-books/circus-animals-party-time-v2.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0HWVJ2J3P',
  },
  {
    slug: 'circus-animals-party-time-v3',
    title: 'Circus Animals Party Time V3',
    theme: 'A circus parade with music, marching animals and celebration.',
    feature: 'Design-Your-Own Hat + Draw-Your-Favorite pages',
    status: 'coming-soon',
    coverImage: '/coloring-books/circus-animals-party-time-v3.jpg',
  },
  {
    slug: 'dinosaur-birthday-party',
    title: 'Dinosaur Birthday Party',
    theme: 'Friendly dinosaurs celebrating with cake, balloons and presents.',
    feature: '“Design Your Own Dino Egg”',
    status: 'coming-soon',
    coverImage: '/coloring-books/dinosaur-birthday-party.jpg',
  },
  {
    slug: 'ocean-friends-under-the-sea',
    title: 'Ocean Friends Under the Sea',
    theme: 'Sea animals hosting a bubbly party beneath the waves.',
    feature: '“Draw Your Favorite Sea Creature”',
    status: 'coming-soon',
    coverImage: '/coloring-books/ocean-friends-under-the-sea.jpg',
  },
  {
    slug: 'farm-friends-barnyard-party',
    title: 'Farm Friends Barnyard Party',
    theme: 'Farm animals gathering for a cheerful day in the barnyard.',
    feature: '“Design Your Own Barn”',
    status: 'coming-soon',
    coverImage: '/coloring-books/farm-friends-barnyard-party.jpg',
  },
  {
    slug: 'space-explorers-animals-in-space',
    title: 'Space Explorers',
    theme: 'Brave astronaut animals exploring planets, stars and rockets.',
    feature: '“Design Your Own Planet”',
    status: 'coming-soon',
    coverImage: '/coloring-books/space-explorers-animals-in-space.jpg',
  },
  {
    slug: 'unicorn-magic-and-rainbows',
    title: 'Unicorn Magic & Rainbows',
    theme: 'Unicorns, rainbows and magical sparkles in every scene.',
    feature: '“Design Your Own Rainbow”',
    status: 'coming-soon',
    coverImage: '/coloring-books/unicorn-magic-and-rainbows.jpg',
  },
  {
    slug: 'trucks-diggers-and-construction',
    title: 'Trucks, Diggers & Construction',
    theme: 'Big trucks, diggers and busy construction sites to color.',
    feature: '“Design Your Own Truck”',
    status: 'coming-soon',
    coverImage: '/coloring-books/trucks-diggers-and-construction.jpg',
  },
  {
    slug: 'kitten-and-puppy-playtime',
    title: 'Kitten & Puppy Playtime',
    theme: 'Cute kittens and puppies playing, napping and making friends.',
    feature: '“Design Your Own Dog House”',
    status: 'coming-soon',
    coverImage: '/coloring-books/kitten-and-puppy-playtime.jpg',
  },
  {
    slug: 'jungle-safari-adventure',
    title: 'Jungle Safari Adventure',
    theme: 'Jungle animals on a wild, friendly safari adventure.',
    feature: '“Design Your Own Safari Jeep”',
    status: 'coming-soon',
    coverImage: '/coloring-books/jungle-safari-adventure.jpg',
  },
  {
    slug: 'princess-tea-party',
    title: 'Princess Tea Party',
    theme: 'Princesses, castles and a delightful tea party to decorate.',
    feature: '“Design Your Own Teapot”',
    status: 'coming-soon',
    coverImage: '/coloring-books/princess-tea-party.jpg',
  },
  {
    slug: 'superhero-animals-to-the-rescue',
    title: 'Superhero Animals',
    theme: 'Animal superheroes saving the day with capes and courage.',
    feature: '“Design Your Own Hero Mask”',
    status: 'coming-soon',
    coverImage: '/coloring-books/superhero-animals-to-the-rescue.jpg',
  },
  {
    slug: 'baby-animals-my-first-coloring-book',
    title: 'Baby Animals',
    theme: 'Extra-big, simple baby animals — perfect first coloring pages.',
    feature: '“Design Your Own Cozy Blanket”',
    status: 'coming-soon',
    coverImage: '/coloring-books/baby-animals-my-first-coloring-book.jpg',
  },
  {
    slug: 'halloween-costume-party',
    title: 'Halloween Costume Party',
    theme: 'Cute, not scary — friendly friends in fun Halloween costumes.',
    feature: '“Design Your Own Pumpkin”',
    status: 'coming-soon',
    coverImage: '/coloring-books/halloween-costume-party.jpg',
  },
  {
    slug: 'christmas-animals-celebration',
    title: 'Christmas Animals',
    theme: 'Holiday animals celebrating Christmas with trees and treats.',
    feature: '“Design Your Own Christmas Tree”',
    status: 'coming-soon',
    coverImage: '/coloring-books/christmas-animals-celebration.jpg',
  },
  {
    slug: 'fairy-garden-friends',
    title: 'Fairy Garden Friends',
    theme: 'Fairies and garden friends among flowers, mushrooms and butterflies.',
    feature: '“Design Your Own Fairy House”',
    status: 'coming-soon',
    coverImage: '/coloring-books/fairy-garden-friends.jpg',
  },
  {
    slug: 'helpers-on-wheels',
    title: 'Helpers on Wheels',
    theme: 'Fire trucks, police cars and rescue vehicles that help every day.',
    feature: '“Design Your Own Fire Truck”',
    status: 'coming-soon',
    coverImage: '/coloring-books/helpers-on-wheels.jpg',
  },
  {
    slug: 'sweet-treats-cupcake-and-donut-friends',
    title: 'Sweet Treats',
    theme: 'Smiling cupcake, donut and sweet-treat characters to color.',
    feature: '“Design Your Own Cupcake”',
    status: 'coming-soon',
    coverImage: '/coloring-books/sweet-treats-cupcake-and-donut-friends.jpg',
  },
  {
    slug: 'friendly-dragons-and-knights',
    title: 'Friendly Dragons & Knights',
    theme: 'Friendly dragons and brave knights on a kind-hearted adventure.',
    feature: '“Design Your Own Dragon Egg”',
    status: 'coming-soon',
    coverImage: '/coloring-books/friendly-dragons-and-knights.jpg',
  },
];

export const COLORING_BOOK_FAQS = [
  {
    question: 'Where can I buy these coloring books?',
    answer:
      'They are paperbacks sold on Amazon. Circus Animals Party Time V1 and V2 are both live on Amazon now at $13 each, and each book below shows its status — as the other finished volumes publish, this page is updated.',
  },
  {
    question: 'What ages are the books for?',
    answer:
      'Ages 4 to 8. Every page uses big, bold outlines and wide-open spaces drawn for little hands, so young artists can color with crayons, colored pencils, or markers without tiny fiddly detail.',
  },
  {
    question: 'What is inside each book?',
    answer:
      'Each book is 80 pages at 8.5 x 11 inches: 36 coloring scenes, a special design-your-own activity page, a draw-your-favorite page, and front matter — with a blank page behind every design so markers do not bleed through onto the next picture.',
  },
  {
    question: 'When do the rest of the books come out?',
    answer:
      'All 20 volumes are finished and being published one at a time. This page is the catalog of record — when a book goes live on Amazon, its card here flips to Live on Amazon.',
  },
];
