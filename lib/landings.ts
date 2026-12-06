/**
 * ClickBank landing pages — domain versions of the muse.ai funnel pages
 * (see ~/workspace/imagine_media/clickbank/landing-pages-x5/manifest.md).
 *
 * One entry per page: the 5 originals (tid LANDING) plus 4 approach
 * variants per program (COMPARE / HOWTO / FAQ / PERSONA). Facts, FAQs and
 * honest notes come from lib/offers.ts — this file only adds the
 * page-specific hook, body sections and tracking ID. HopLinks are NOT
 * stored here; they are read byte-exact from lib/offers.ts at render time.
 *
 * Rules: never invent prices, ratings, testimonials, or earnings claims.
 * The only price anywhere is Speechelo's documented $47 one-time.
 * Click Wealth System is training only — no income guarantees, ever.
 */

import type { OfferFaq } from './offers';

export type LandingApproach = 'original' | 'comparison' | 'howto' | 'faq' | 'persona';

export interface LandingSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
}

export interface LandingPage {
  slug: string;
  /** Key into lib/offers.ts OFFERS — supplies facts, FAQs, HopLink. */
  programSlug: string;
  approach: LandingApproach;
  /** ClickBank tracking ID appended to the HopLink on this page's CTAs. */
  tid: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  hook: string[];
  sections: LandingSection[];
  /** Extra honest notes appended to the offer's "worth knowing" list. */
  extraNotes?: string[];
  /** Overrides the offer's FAQs on this page when set (FAQ pages). */
  faqs?: OfferFaq[];
  ctaLabel: string;
}

export const LANDINGS: LandingPage[] = [
  // ─── Speechelo — original ─────────────────────────────────────────────
  {
    slug: 'speechelo',
    programSlug: 'speechelo',
    approach: 'original',
    tid: 'LANDING',
    metaTitle: 'Speechelo — AI Voiceovers From a Script, $47 One-Time',
    metaDescription:
      'Speechelo turns a script into a natural-sounding AI voiceover in minutes — 30+ voices, multiple languages, no recording, one-time $47 payment. Honest overview from JaysMoneyGuides.',
    headline: 'Your script already knows what to say. Speechelo gives it a voice.',
    hook: [
      'Recording your own voiceover is where good videos go to stall: the mic picks up the room, take nine still sounds tired, and every typo means recording the whole thing again. Hiring a voice artist fixes the quality problem and creates a budget problem instead.',
      'Speechelo is the tool a lot of faceless-channel creators use to skip both problems. Paste a script, pick from 30+ voices in multiple languages, and export a natural-sounding voiceover in minutes — for a one-time $47 payment instead of another monthly subscription.',
    ],
    sections: [
      {
        heading: 'How it works',
        steps: [
          {
            title: 'Paste your script',
            text: 'Write or paste the words you want spoken. The voiceover is only as good as the script, so read it aloud once and fix anything that sounds stiff on paper.',
          },
          {
            title: 'Pick a voice',
            text: 'Choose from 30+ AI voices across multiple languages and preview how your script sounds before you commit to one.',
          },
          {
            title: 'Export and publish',
            text: 'Export the finished audio and drop it into your video editor. Fix a word later? Edit the text and re-export instead of re-recording a whole take.',
          },
        ],
      },
      {
        heading: 'Who this fits',
        bullets: [
          'Faceless YouTube creators who do not want their own voice on the channel',
          'Course creators and audiobook narrators with hours of script to get through',
          'Marketers who need quick voiceovers for ads, explainers and social clips',
          'Anyone tired of paying a monthly subscription for text-to-speech',
        ],
      },
    ],
    ctaLabel: 'See Speechelo on the official order form',
  },

  // ─── Sqribble — original ──────────────────────────────────────────────
  {
    slug: 'sqribble',
    programSlug: 'sqribble',
    approach: 'original',
    tid: 'LANDING',
    metaTitle: 'Sqribble — Turn a Draft Into an Ebook You Can Sell',
    metaDescription:
      'Sqribble formats your finished draft into a clean, professional ebook you can list for sale the same day. Honest overview, features and FAQs from JaysMoneyGuides.',
    headline: 'Your draft is done. Sqribble turns it into a book you can actually sell.',
    hook: [
      'Most ebooks do not die in the writing — they die in the formatting. The draft sits in a document while its author fights with margins, page breaks and a cover that never looks right, and the listing never goes up.',
      'Sqribble is ebook creator software built for exactly that last step: it formats your draft into a clean, professional book you can list for sale — the fastest route I know from a finished draft to a sellable ebook on a marketplace like Gumroad.',
    ],
    sections: [
      {
        heading: 'How it works',
        steps: [
          {
            title: 'Bring a finished draft',
            text: 'Sqribble formats your content — it does not write it. Start with the best draft you have; the better the draft, the better the book.',
          },
          {
            title: 'Format it into a book',
            text: 'Turn the draft into a clean, professional layout instead of wrestling a word processor into behaving like design software.',
          },
          {
            title: 'List it for sale',
            text: 'Export the finished ebook and list it on a marketplace like Gumroad — the write-it, list-it, sell-it workflow this site teaches.',
          },
        ],
      },
      {
        heading: 'Who this fits',
        bullets: [
          'Writers and bloggers sitting on drafts that never became products',
          'Coaches and teachers turning existing material into lead magnets or paid books',
          'Digital product sellers who want a book listed this week, not this quarter',
        ],
      },
    ],
    ctaLabel: 'See Sqribble on the official order form',
  },

  // ─── Prezentar — original ─────────────────────────────────────────────
  {
    slug: 'prezentar',
    programSlug: 'prezentar',
    approach: 'original',
    tid: 'LANDING',
    metaTitle: 'Prezentar — Drag-and-Drop Presentations for Pitches & Webinars',
    metaDescription:
      'Prezentar is a cloud presentation builder made for pitches, webinars and sales decks: drag, drop, present. Honest overview, features and FAQs from JaysMoneyGuides.',
    headline: 'Your next pitch deck should take an afternoon, not a week.',
    hook: [
      'Traditional slide software was built for office documents, and it shows every time you try to build a deck that has to sell something. You end up fighting alignment grids and bland templates while the actual pitch — the words — waits.',
      'Prezentar is a cloud presentation builder made specifically for pitches, webinars and sales decks: drag, drop, present. Nothing to install, and the decks live online where you can present or share them from anywhere.',
    ],
    sections: [
      {
        heading: 'How it works',
        steps: [
          {
            title: 'Start from a selling structure',
            text: 'Build your deck in a tool designed for pitches and webinars rather than adapting a general-purpose document tool.',
          },
          {
            title: 'Drag, drop, make it yours',
            text: 'Arrange your slides with the drag-and-drop editor and put your time into the message instead of the formatting.',
          },
          {
            title: 'Present or share online',
            text: 'Your deck lives in the cloud, so presenting live or sending a link takes seconds — no file exports to wrangle.',
          },
        ],
      },
      {
        heading: 'Who this fits',
        bullets: [
          'Coaches and consultants whose deck is half the pitch',
          'Creators selling with webinars and sales presentations',
          'Marketers who build decks often enough that the old way costs real hours',
        ],
      },
    ],
    ctaLabel: 'See Prezentar on the official order form',
  },

  // ─── Click Wealth System — original (TRAINING ONLY) ───────────────────
  {
    slug: 'click-wealth-system',
    programSlug: 'click-wealth-system',
    approach: 'original',
    tid: 'LANDING',
    metaTitle: 'Click Wealth System — Beginner Marketing Training, Honestly Framed',
    metaDescription:
      'Click Wealth System is step-by-step online marketing training for complete beginners. Training only — no income is promised or guaranteed. Honest overview from JaysMoneyGuides.',
    headline: 'Starting from zero is easier with a map. This is training — not a promise.',
    hook: [
      'Complete beginners usually drown in free content: hundreds of videos, each teaching one tactic, none of them in order, most of them contradicting the last one. A structured program exists to fix the order problem — learn this, then this, then this.',
      'Click Wealth System is a step-by-step training program covering online marketing basics for people starting from zero. To be completely clear before anything else: it is training, not a done-for-you business, and no income is guaranteed or promised. What anyone earns depends on the work they put in.',
    ],
    sections: [
      {
        heading: 'What structured training actually gives you',
        bullets: [
          'One sequence to follow instead of a hundred disconnected tactics',
          'Online marketing basics covered in a single program',
          'A beginner-friendly pace aimed at people starting from zero',
        ],
      },
      {
        heading: 'What it does not give you',
        bullets: [
          'It does not do the work for you — you still have to apply what you learn',
          'It does not guarantee income, sales, or any specific result',
          'It is not a shortcut around consistency; treat any program that promises one as a warning sign',
        ],
      },
    ],
    ctaLabel: 'See Click Wealth System on the official order form',
  },

  // ─── InstaDoodle — original ───────────────────────────────────────────
  {
    slug: 'instadoodle',
    programSlug: 'instadoodle',
    approach: 'original',
    tid: 'LANDING',
    metaTitle: 'InstaDoodle — Whiteboard Doodle Videos From a Script',
    metaDescription:
      'InstaDoodle turns a script into a whiteboard doodle video in the cloud — a hand draws while the voiceover talks, no drawing skills needed. Honest overview from JaysMoneyGuides.',
    headline: 'Explain anything with a hand, a whiteboard, and your script.',
    hook: [
      'Whiteboard videos hold attention for a simple reason: viewers keep watching to see what the hand draws next. Filming one yourself means a camera rig, a steady hand, and actual drawing ability — which is where most people give up on the format.',
      'InstaDoodle generates that style in the cloud. Give it a script and it produces a whiteboard doodle video — a hand draws the elements on screen while the voiceover talks — with no drawing skills required from you.',
    ],
    sections: [
      {
        heading: 'How it works',
        steps: [
          {
            title: 'Write the script first',
            text: 'The script carries a whiteboard video. Write what the voiceover will say before you think about a single drawing.',
          },
          {
            title: 'Generate the doodle video',
            text: 'InstaDoodle turns the script into a hand-drawn whiteboard animation in the cloud — no camera, no drawing, nothing to install.',
          },
          {
            title: 'Publish it anywhere',
            text: 'Use the finished video for explainers, lessons, ads and social posts — anywhere a simple visual explanation beats a talking head.',
          },
        ],
      },
      {
        heading: 'Who this fits',
        bullets: [
          'Teachers and course creators explaining concepts visually',
          'Affiliate marketers and social media managers explaining offers without going on camera',
          'Small businesses that need explainer videos without an animator\u2019s invoice',
        ],
      },
    ],
    ctaLabel: 'See InstaDoodle on the official order form',
  },
];

export function getLandingBySlug(slug: string): LandingPage | undefined {
  return LANDINGS.find((l) => l.slug === slug);
}
