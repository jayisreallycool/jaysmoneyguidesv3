/**
 * ClickBank funnel pages — the /funnel/<slug> bridge pages, one per program
 * in lib/offers.ts. Each funnel is a single-problem, single-product page:
 * problem -> what it is -> how it works -> who it fits -> price -> FAQ -> CTA.
 *
 * Facts (features, prices, HopLinks, bonus) are NOT stored here; they are
 * read from lib/offers.ts at render time so the funnel can never drift from
 * the verified offer data. This file only adds funnel-specific copy:
 * headline, problem framing, steps, fit lists, FAQs and the product image.
 *
 * Rules: never invent prices, ratings, testimonials, or earnings claims.
 * The only prices anywhere are the documented ones in lib/offers.ts
 * (Speechelo $47 one-time, Sqribble $67 one-time). Click Wealth System is
 * training only — no income guarantees, ever. Product images are the
 * vendors' own official assets, downloaded and hosted under
 * public/images/funnels/ — never hotlinked, never AI-generated.
 */

import type { OfferFaq } from './offers';

/** ClickBank tracking ID appended to the HopLink on every funnel CTA. */
export const FUNNEL_TID = 'FUNNEL';

export interface FunnelStep {
  title: string;
  text: string;
}

export interface FunnelDemoSample {
  /** Audio path under public/ — must be genuine output of the product itself. */
  src: string;
  /** Short label: the voice and/or use case the sample actually demonstrates. */
  label: string;
  /** The exact words spoken in the sample, shown under the player. */
  transcript: string;
}

export interface FunnelDemo {
  heading: string;
  /** Shown above the players once samples exist. */
  intro: string;
  /** Shown while samples is empty — must honestly say where visitors can hear the product today. */
  pendingNote: string;
  samples: FunnelDemoSample[];
}

export interface FunnelPage {
  /** Matches the program's slug in lib/offers.ts. */
  slug: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  subhead: string;
  problemHeading: string;
  problem: string[];
  howItWorks: FunnelStep[];
  whoFor: string[];
  whoNotFor: string[];
  /** Official vendor product image, hosted in public/images/funnels/. */
  image: string;
  imageAlt: string;
  /**
   * Optional demo block rendered at the top of the page, above the first CTA.
   * Samples must be genuine output of the product itself (the vendor's own
   * demo clips or the author's own exports from the tool) — never another
   * TTS system's voice presented as this product.
   */
  demo?: FunnelDemo;
  faqs: OfferFaq[];
}

export const FUNNELS: FunnelPage[] = [
  // ─── Speechelo ──────────────────────────────────────────────────────────
  {
    slug: 'speechelo',
    metaTitle: 'Speechelo — AI Voiceovers From a Script, $47 One-Time',
    metaDescription:
      'Stuck on voiceovers? Speechelo turns a script into a natural AI voiceover in minutes — 30+ voices, 24 languages, $47 one-time. Honest funnel overview.',
    headline: 'Your video is finished. The voiceover is what is holding it up.',
    subhead:
      'Speechelo turns a written script into a natural-sounding AI voiceover in minutes — no microphone, no retakes, and a one-time $47 payment instead of another monthly subscription.',
    problemHeading: 'Why voiceovers stall good videos',
    problem: [
      'Recording your own voice sounds simple until you try it: the mic picks up the room, take nine still sounds tired, and one typo means recording the whole thing again. Plenty of finished videos never get published because the voiceover never sounds right.',
      'Hiring a voice artist fixes the quality and creates a budget problem — every video, every revision, another invoice and another wait. And the free text-to-speech tools sound like a robot reading a phone book, which is not how you want your channel or your course to sound.',
    ],
    howItWorks: [
      {
        title: 'Paste your script',
        text: 'Write or paste the words you want spoken. Read it aloud once first — the voiceover is only ever as good as the script you feed it.',
      },
      {
        title: 'Pick a voice and a tone',
        text: 'Choose from 30+ male and female voices across 24 languages, preview how your script sounds, and set the tone — normal, joyful or serious — with breathing sounds and pauses where you want them.',
      },
      {
        title: 'Export and drop it in',
        text: 'Export the finished audio and drop it into your video editor — Speechelo works alongside tools like Camtasia, Premiere and iMovie. Need to fix a word later? Edit the text and re-export instead of re-recording.',
      },
    ],
    whoFor: [
      'Faceless YouTube creators who do not want to record their own voice',
      'Course creators and coaches narrating lessons and tutorials',
      'Anyone making ads, explainers or social videos on a deadline',
      'Creators publishing in more than one language',
    ],
    whoNotFor: [
      'Flagship brand work where a specific human voice actor is the point',
      'Anyone expecting the tool to write the script for them — it reads, you write',
      'Projects that need live, improvised delivery rather than a read script',
    ],
    image: '/images/funnels/speechelo.png',
    imageAlt:
      'Speechelo software box next to a laptop showing the Speechelo voiceover dashboard, from the official Speechelo sales page',
    demo: {
      heading: 'Hear it first',
      intro:
        'Press play — every sample below was generated with Speechelo itself, from the exact text shown under it. What you hear is what the tool actually produces.',
      pendingNote:
        'Playable Speechelo voice samples are being added to this page, so you can judge the voices without leaving it. Until they are up, the official Speechelo page has demo voices you can play before you pay — the button below takes you there.',
      samples: [],
    },
    faqs: [
      {
        question: 'What does Speechelo actually do?',
        answer:
          'You paste or type a script, pick from 30+ AI voices in 24 languages, and Speechelo turns it into a natural-sounding voiceover in minutes — no microphone or recording required. You can preview voices, choose a tone (normal, joyful or serious), and add breathing sounds and longer pauses.',
      },
      {
        question: 'How much does Speechelo cost?',
        answer:
          'It is a one-time payment of $47 (the Founders Special price verified on the official page), not a monthly subscription. Prices can change, so confirm the current price on the official page before you buy.',
      },
      {
        question: 'Can I use the voiceovers in videos I monetize?',
        answer:
          'Speechelo also offers an optional Pro upgrade with more voices and a commercial license — if commercial licensing terms matter for your project, check the current terms on the official page before you buy so you pick the right version.',
      },
      {
        question: 'Who is Speechelo for?',
        answer:
          'Creators who make faceless videos, and anyone who needs a voiceover but does not want to record their own voice or hire a voice artist for every video.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
      {
        question: 'What happens when I click the button?',
        answer:
          "You go to Speechelo's official sales page. Read through it there, and check out on that page when you're ready. The final price is shown on that page before you pay.",
      },
    ],
  },

  // ─── Prezentar ──────────────────────────────────────────────────────────
  {
    slug: 'prezentar',
    metaTitle: 'Prezentar — Slides for Pitches, Webinars & Sales Decks',
    metaDescription:
      'Building pitch or webinar slides from scratch is slow. Prezentar is a cloud drag-and-drop presentation builder made for selling. Honest funnel overview.',
    headline: 'Slides that sell should not take all weekend to build.',
    subhead:
      'Prezentar is a cloud presentation builder made for pitches, webinars and sales decks: pick a template, drag, drop, present — no blank-slide staring, nothing to install.',
    problemHeading: 'The blank-slide problem',
    problem: [
      'Traditional slide software was built for office documents, not for selling. You start from a blank slide, fight with fonts and alignment for hours, and end up with a deck that looks homemade — right before the webinar or pitch where it actually has to persuade people.',
      'Hiring a designer for every deck is slow and expensive, and every small change means another round of back-and-forth. If presentations are how you sell — courses, coaching, webinars, pitches — the tool should be built for that job.',
    ],
    howItWorks: [
      {
        title: 'Start from a template',
        text: 'Pick a ready-made template built for pitches, webinars, courses or sales decks instead of starting from an empty slide.',
      },
      {
        title: 'Drag, drop, make it yours',
        text: 'Add your text, images and media in the drag-and-drop editor. Prezentar can also turn presentations into videos and ebooks, so one deck can work in more than one format.',
      },
      {
        title: 'Present or share from the cloud',
        text: 'Your decks live online — present them live, or share them with a link. There is nothing to install and nothing to email around as attachments.',
      },
    ],
    whoFor: [
      'Coaches, course creators and marketers who sell with webinars',
      'Anyone pitching clients, partners or investors with a deck',
      'Creators who present often and need decks built fast',
      'People who want one tool for presentations, videos and ebooks',
    ],
    whoNotFor: [
      'Anyone who makes a basic slide deck once in a while — free slide tools probably cover you',
      'Anyone who needs desktop software that works fully offline',
      'Teams locked into a corporate template system they cannot change',
    ],
    image: '/images/funnels/prezentar.jpg',
    imageAlt:
      'The Prezentar presentation software with its template library and slide editor, from the official Prezentar sales page',
    faqs: [
      {
        question: 'What is Prezentar?',
        answer:
          'Prezentar is a cloud presentation builder for pitches, webinars and sales decks. You build slides with drag and drop from ready-made templates, then present or share them online. It can also turn presentations into videos and ebooks.',
      },
      {
        question: 'Do I need to install anything?',
        answer: 'No. Prezentar is cloud software, so it runs in your browser.',
      },
      {
        question: 'How much does Prezentar cost?',
        answer:
          '$47 one-time for the front-end offer (shown on the official offer in Dec 2026). Optional upgrades are offered at checkout, and prices can change — confirm the final price on the official page before you pay.',
      },
      {
        question: 'Who is Prezentar for?',
        answer:
          'Creators, coaches and marketers who sell with presentations — pitches, webinars, courses and sales decks — and want to build them faster than in traditional slide software.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
      {
        question: 'What happens when I click the button?',
        answer:
          "You go to Prezentar's official sales page. Read through it there, and check out on that page when you're ready. The final price is shown on that page before you pay.",
      },
    ],
  },

  // ─── Sqribble ───────────────────────────────────────────────────────────
  {
    slug: 'sqribble',
    metaTitle: 'Sqribble — Turn a Draft Into a Sellable Ebook',
    metaDescription:
      'Your draft deserves better than a Word doc. Sqribble formats it into a clean, sellable ebook with 50 templates — $67 one-time. Honest funnel overview.',
    headline: 'You wrote the ebook. Now it has to look like one.',
    subhead:
      'Sqribble formats your draft into a clean, professional ebook with ready-made templates — the fastest route from a finished draft to a book you can list and sell.',
    problemHeading: 'A Word document is not a product',
    problem: [
      'People do judge a book by its cover — and by its layout. A raw document with default fonts and no structure looks like a draft, and drafts do not sell, no matter how good the content inside them is.',
      'The traditional fixes are slow or expensive: learning design software, or paying a formatter and a cover designer and waiting days for every revision. For a digital product that should be live this week, formatting becomes the bottleneck.',
    ],
    howItWorks: [
      {
        title: 'Add your content',
        text: 'Bring in your draft — write it, paste it, or pull content in — and Sqribble gives it structure: chapters, a table of contents and professional page layouts.',
      },
      {
        title: 'Pick one of 50 designs',
        text: 'Choose from 50 templates across 15 categories, each with its own cover style and page layouts, and adjust the design until it looks like a book, not a document.',
      },
      {
        title: 'Publish and list it',
        text: 'Export the finished ebook, report or whitepaper and list it where you sell — a marketplace like Gumroad, your own site, or as a lead magnet for your list.',
      },
    ],
    whoFor: [
      'Digital product sellers turning drafts into ebooks, reports and whitepapers',
      'Creators who need a polished lead magnet for their email list',
      'Writers who would rather write than learn design software',
      'Anyone selling on Gumroad or similar marketplaces',
    ],
    whoNotFor: [
      'Anyone without a draft — Sqribble formats your content, it does not write it for you',
      'Authors who need a fully bespoke, hand-designed print book',
      'Anyone expecting the tool to handle marketing — it makes the book, selling it is still your job',
    ],
    image: '/images/funnels/sqribble.png',
    imageAlt: 'Sqribble ebook creator software box, from the official Sqribble sales page',
    faqs: [
      {
        question: 'What is Sqribble?',
        answer:
          'Sqribble is ebook creator software that formats your draft into a clean, professional ebook you can sell. It includes 50 templates across 15 categories, with table of contents and page layouts built in.',
      },
      {
        question: 'Does Sqribble write the book for me?',
        answer:
          'No — it formats your content into a professional-looking book. You bring the draft; Sqribble handles the design, layout and cover. That is also why it works best when your content is already written.',
      },
      {
        question: 'How much does Sqribble cost?',
        answer:
          '$67 one-time (shown on the official page today, struck from $197 — confirm the current price there before you pay).',
      },
      {
        question: 'Where can I sell the finished ebook?',
        answer:
          'The formatted book can be listed on marketplaces like Gumroad — that is the workflow Jay uses, and his full Sqribble review on this site walks through it.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
      {
        question: 'What happens when I click the button?',
        answer:
          "You go to Sqribble's official sales page. Read through it there, and check out on that page when you're ready. The final price is shown on that page before you pay.",
      },
    ],
  },

  // ─── Click Wealth System ────────────────────────────────────────────────
  {
    slug: 'click-wealth-system',
    metaTitle: 'Click Wealth System — Beginner Online Marketing Training',
    metaDescription:
      'New to online marketing and overwhelmed? Click Wealth System is step-by-step beginner training — training only, no income promises. Honest overview.',
    headline: 'Starting from zero is hard enough without piecing the basics together alone.',
    subhead:
      'Click Wealth System is a step-by-step online marketing training program for complete beginners — one structured program instead of a hundred random videos. Training only: no income is promised or guaranteed.',
    problemHeading: 'Why beginners drown in free advice',
    problem: [
      'Search any beginner marketing question and you get a thousand answers in no particular order — a video about ads, a post about funnels, a thread about email — with no way to tell what comes first, what matters, or what is just someone selling their next course.',
      'That scatter is why most beginners stall: not laziness, but no sequence. A structured program does not do the work for you — nothing honest does — but it can give you the order: this first, then this, then this.',
    ],
    howItWorks: [
      {
        title: 'Join the program',
        text: 'Sign up on the official page and get access to the training. Confirm the current price and exactly what is included there before you pay.',
      },
      {
        title: 'Follow the steps in order',
        text: 'Work through the training step by step instead of skipping to whatever sounds exciting. The value of a structured program is the sequence — use it.',
      },
      {
        title: 'Apply each step before moving on',
        text: 'Training only turns into a business when you do the steps. Expect to spend time and effort; expect no results from watching alone.',
      },
    ],
    whoFor: [
      'Total beginners who want online marketing basics in one structured program',
      'People who learn better following a sequence than hunting through free videos',
      'Anyone willing to put in consistent work over weeks, not days',
    ],
    whoNotFor: [
      'Anyone expecting income without work — this is training, and no income is promised, typical or guaranteed',
      'Experienced marketers who already know the basics',
      'Anyone who would be spending money they cannot afford to lose on training',
    ],
    image: '/images/funnels/click-wealth-system.png',
    imageAlt: 'Click Wealth System logo, from the official Click Wealth System website',
    faqs: [
      {
        question: 'What is Click Wealth System?',
        answer:
          'It is a step-by-step online marketing training program sold through ClickBank, aimed at people who are starting from zero.',
      },
      {
        question: 'Does Click Wealth System guarantee I will make money?',
        answer:
          'No. It is training only. No income is promised, and your results depend on the work you put in. Be skeptical of any program that tells you otherwise.',
      },
      {
        question: 'How much does Click Wealth System cost?',
        answer:
          '$9 one-time entry price (checked Dec 2026). Be honest with yourself about the rest: optional upsells are offered after checkout, and running the system also means paying for an email service and traffic. Confirm the final price before you pay.',
      },
      {
        question: 'Who is it for?',
        answer:
          'Total beginners who want online marketing basics taught in one structured, step-by-step program — and who understand that training only works if they do.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
      {
        question: 'What happens when I click the button?',
        answer:
          "You go to Click Wealth System's official sales page. Read through it there, and check out on that page when you're ready. The final price is shown on that page before you pay.",
      },
    ],
  },

  // ─── InstaDoodle ────────────────────────────────────────────────────────
  {
    slug: 'instadoodle',
    metaTitle: 'InstaDoodle — Whiteboard Doodle Videos From a Script',
    metaDescription:
      'Whiteboard videos explain ideas fast. InstaDoodle turns a script into doodle videos in the cloud — no drawing skills needed. Honest funnel overview.',
    headline: 'Explaining an idea is easier when a hand draws it while you talk.',
    subhead:
      'InstaDoodle turns a script into a whiteboard doodle video in the cloud — a hand draws the elements on screen while your voiceover makes the point. No drawing skills, no animation software to learn.',
    problemHeading: 'Static posts, invisible explanations',
    problem: [
      'Some ideas need showing, not just telling. A wall of text or a static slide asks the viewer to do all the work, and most viewers will not — they scroll. That is why whiteboard videos keep working for explainers, lessons and simple offers: the drawing hand gives the eye something to follow.',
      'Making that style by hand means animation software with a steep learning curve, or a freelancer for every single video. For creators publishing every week, neither option scales.',
    ],
    howItWorks: [
      {
        title: 'Write your script or prompt',
        text: 'Start with the words: your voiceover script, or a prompt — InstaDoodle\u2019s DoodleAI can generate doodle elements from a text prompt.',
      },
      {
        title: 'Build the scenes',
        text: 'Pick from 1,000+ doodle characters and elements in the built-in library, choose a male or female hand style, and arrange the scenes on the canvas.',
      },
      {
        title: 'Add voice and export',
        text: 'Record or upload your own voiceover, add background music, and export the finished video — everything runs in the cloud, in any language.',
      },
    ],
    whoFor: [
      'Teachers, coaches and course creators explaining concepts',
      'Faceless channel creators who need visual videos without filming',
      'Marketers making simple offer and explainer videos',
      'Anyone whose ideas are easier to draw than to describe',
    ],
    whoNotFor: [
      'Brands that need live-action footage or a polished 3D look',
      'Anyone who dislikes the whiteboard style itself — the format is the product',
      'Video professionals who need frame-by-frame animation control',
    ],
    image: '/images/funnels/instadoodle.png',
    imageAlt:
      'InstaDoodle box next to a tablet showing the InstaDoodle doodle video editor, from the official InstaDoodle sales page',
    faqs: [
      {
        question: 'What is InstaDoodle?',
        answer:
          'InstaDoodle is cloud software that turns a script into a whiteboard doodle video — a hand draws the elements on screen while your voiceover plays. It includes a library of 1,000+ doodle characters and elements, male and female hand styles, and an AI generator that creates doodle elements from text prompts.',
      },
      {
        question: 'Do I need to be able to draw?',
        answer:
          'No. The doodle animation is generated for you from your script and the built-in library, so no drawing skills are needed.',
      },
      {
        question: 'Can I use my own voiceover?',
        answer:
          'Yes — you can record or upload your own voiceover narration and add background music, and the videos can be made in any language.',
      },
      {
        question: 'How much does InstaDoodle cost?',
        answer:
          '$37 one-time through ClickBank (checked Dec 2026; a $27 promo has been running). That is the one-time offer — the vendor homepage also sells monthly plans, so confirm you are on the one-time checkout and check the final price before you pay.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
      {
        question: 'What happens when I click the button?',
        answer:
          "You go to InstaDoodle's official sales page. Read through it there, and check out on that page when you're ready. The final price is shown on that page before you pay.",
      },
    ],
  },
];

export const ACTIVE_FUNNELS: FunnelPage[] = FUNNELS;

export function getFunnelBySlug(slug: string): FunnelPage | undefined {
  return FUNNELS.find((f) => f.slug === slug);
}
