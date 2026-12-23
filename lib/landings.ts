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
  /** Overrides the pricing note next to the price on this page when set. */
  pricingNote?: string;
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
    pricingNote:
      "Clicking takes you to Speechelo's official page, where the Founders Special is $47 one-time (regular $97). Use the Buy Now button on that page to check out — no monthly subscription is added.",
    ctaLabel: 'See Speechelo on the official site — $47 one-time',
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
    ctaLabel: 'See Sqribble on the official site',
  },

  // ─── Prezentar — original ─────────────────────────────────────────────
  {
    slug: 'prezentar',
    programSlug: 'prezentar',
    approach: 'original',
    tid: 'LANDING',
    metaTitle: 'Prezentar — Drag-and-Drop Presentation Maker',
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
    ctaLabel: 'See Prezentar on the official site',
  },

  // ─── Click Wealth System — original (TRAINING ONLY) ───────────────────
  {
    slug: 'click-wealth-system',
    programSlug: 'click-wealth-system',
    approach: 'original',
    tid: 'LANDING',
    metaTitle: 'Click Wealth System — Beginner Training, Honestly Framed',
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
    ctaLabel: 'See Click Wealth System on the official site',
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
    ctaLabel: 'See InstaDoodle on the official site',
  },
  // ─── Speechelo — Comparison ───────────────────────────────────────────
  {
    slug: 'speechelo-vs-the-old-way-comparison',
    programSlug: 'speechelo',
    approach: 'comparison',
    tid: 'COMPARE',
    metaTitle: 'Speechelo vs. the Old Way — Recording, Hiring, or Subscribing',
    metaDescription:
      'Recording your own voiceovers, hiring voice artists, or renting text-to-speech by the month — compared honestly with Speechelo\u2019s one-time $47 approach.',
    headline: 'Recording it yourself, hiring it out, or renting software forever? There is a fourth option.',
    hook: [
      'Every creator who needs voiceovers picks one of three old ways, and each one charges you in a different currency: your time, your money, or a monthly bill that never ends.',
      'Speechelo is the fourth option — AI voices you buy once. This page compares all four honestly, including where the old ways still win.',
    ],
    sections: [
      {
        heading: 'The old ways, honestly',
        bullets: [
          'Record it yourself: free, and sometimes the most authentic — but retakes, room noise and editing eat hours, and fixing one word means a new take',
          'Hire a voice artist: the quality ceiling is real, but you pay per project, wait on someone else\u2019s schedule, and pay again for every revision',
          'Monthly text-to-speech subscriptions: convenient, but the meter runs forever and your archive of voices disappears the month you stop paying',
          'Speechelo: 30+ voices in multiple languages, exported in minutes, for a one-time $47 payment — no mic, no scheduling, no subscription',
        ],
      },
      {
        heading: 'Where the old ways still win',
        paragraphs: [
          'Honesty matters more than a sale here: if you are producing flagship brand content and your own voice is the brand, record it yourself. If a project justifies a professional voice actor\u2019s budget, hire one. Speechelo wins the everyday middle — regular videos, courses, explainers and ads where good narration delivered today beats perfect narration delivered next month.',
        ],
      },
    ],
    ctaLabel: 'See Speechelo on the official site',
  },

  // ─── Speechelo — How-to ───────────────────────────────────────────────
  {
    slug: 'from-script-to-voiceover-speechelo-workflow',
    programSlug: 'speechelo',
    approach: 'howto',
    tid: 'HOWTO',
    metaTitle: 'From Script to Voiceover — The Speechelo Workflow in 6 Steps',
    metaDescription:
      'The exact workflow for turning a written script into a finished AI voiceover with Speechelo: write for the ear, pick a voice, export, publish.',
    headline: 'From script to finished voiceover in six steps.',
    hook: [
      'A voiceover workflow should be boring in the best way: same steps, every video, no surprises. This is the script-to-voiceover workflow I recommend with Speechelo — built around one truth most people learn the hard way: the script does most of the work.',
    ],
    sections: [
      {
        heading: 'The workflow',
        steps: [
          {
            title: 'Write for the ear, not the eye',
            text: 'Short sentences. Contractions. Read every line aloud as you write it — if you stumble reading it, the AI voice will sound stiff delivering it.',
          },
          {
            title: 'Break the script into sections',
            text: 'Split long scripts at natural pauses — intro, each main point, the close. Short sections are easier to preview, fix and re-export.',
          },
          {
            title: 'Paste it into Speechelo',
            text: 'Drop each section in. No microphone, no recording booth, no quiet-room scheduling.',
          },
          {
            title: 'Pick the voice and preview',
            text: 'Choose from 30+ voices in multiple languages and listen to a section before generating the whole thing. Match the voice to the channel, not your mood.',
          },
          {
            title: 'Export the audio',
            text: 'Generate and export the finished voiceover. Spot a typo afterwards? Fix the text and re-export that section — no re-recording.',
          },
          {
            title: 'Edit the video around the narration',
            text: 'Lay the voiceover down first in your editor and cut visuals to it. Narration-first editing is faster and keeps pacing tight.',
          },
        ],
      },
    ],
    ctaLabel: 'Try the workflow with Speechelo',
  },

  // ─── Speechelo — FAQ ──────────────────────────────────────────────────
  {
    slug: 'speechelo-questions-answered-honestly-faq',
    programSlug: 'speechelo',
    approach: 'faq',
    tid: 'FAQ',
    metaTitle: 'Speechelo Questions, Answered Honestly — Price & Voices',
    metaDescription:
      'Eight straight answers about Speechelo: what it does, the $47 one-time price, 30+ voices, what it cannot do, and who should skip it.',
    headline: 'Speechelo questions, answered honestly.',
    hook: [
      'Most product pages dodge the awkward questions. This one leads with them — what Speechelo does, what it costs, where its limits are, and who should honestly skip it.',
    ],
    sections: [],
    faqs: [
      {
        question: 'What does Speechelo actually do?',
        answer:
          'You paste or type a script, pick from 30+ AI voices in multiple languages, and Speechelo turns it into a natural-sounding voiceover in minutes — no microphone or recording required.',
      },
      {
        question: 'How much does Speechelo cost?',
        answer:
          'It is a one-time payment of $47 (the Founders Special price verified on the official page), not a monthly subscription. Prices can change, so confirm the current price on the official page before you buy.',
      },
      {
        question: 'Do I need a microphone or recording gear?',
        answer:
          'No. There is nothing to record — the voiceover is generated from your text, which is the entire point of the tool.',
      },
      {
        question: 'How many voices and languages are there?',
        answer:
          '30+ voices across multiple languages, so one tool can cover different channels and audiences.',
      },
      {
        question: 'How long does it take to make a voiceover?',
        answer:
          'Minutes, once your script is ready. Writing a good script takes longer than generating the audio — and the voiceover is only as good as the script you feed it.',
      },
      {
        question: 'Will it replace a professional voice actor?',
        answer:
          'For everyday content — videos, courses, explainers, ads — it is the practical choice. For flagship brand content where a specific human performance is the point, a real voice actor may still fit better. That is an honest limit, not a flaw.',
      },
      {
        question: 'Who is Speechelo for?',
        answer:
          'Creators who make faceless videos, course creators, audiobook narrators, and anyone who needs a voiceover but does not want to record their own voice.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
    ],
    ctaLabel: 'See Speechelo on the official site',
  },

  // ─── Speechelo — Persona ──────────────────────────────────────────────
  {
    slug: 'speechelo-for-course-creators-audiobook-narrators',
    programSlug: 'speechelo',
    approach: 'persona',
    tid: 'PERSONA',
    metaTitle: 'Speechelo for Course Creators & Audiobook Narrators',
    metaDescription:
      'Lessons and chapters punish recording: pickups never match, and every fix is a new session. How Speechelo fits long-form narration work — honestly.',
    headline: 'Course creators and audiobook narrators: your voice is not a recording schedule.',
    hook: [
      'Long-form narration is where recording yourself breaks down. A course is forty lessons; an audiobook is fifteen chapters. Record across three weeks and your voice, your room and your energy change between sessions — pickups recorded later never quite match, and every correction means booking yourself another session.',
      'Speechelo was practically built for this workload: paste each lesson or chapter script, use the same voice throughout, and your narration sounds like it was recorded in one sitting — because for the listener, it was.',
    ],
    sections: [
      {
        heading: 'Why long-form work fits AI narration',
        bullets: [
          'Consistency: the same voice, same tone, lesson one through lesson forty',
          'Fixes are edits, not sessions: correct a sentence in the text and re-export that section',
          'Volume: hours of script become hours of audio in a fraction of the recording time',
          'One-time $47 payment instead of studio time or a monthly subscription across a long production',
        ],
      },
    ],
    extraNotes: [
      'Long projects still live or die on the script — and on you listening back chapter by chapter before publishing',
    ],
    ctaLabel: 'See Speechelo on the official site',
  },

  // ─── Sqribble — Comparison ────────────────────────────────────────────
  {
    slug: 'sqribble-vs-hiring-a-designer-comparison',
    programSlug: 'sqribble',
    approach: 'comparison',
    tid: 'COMPARE',
    metaTitle: 'Sqribble vs. Hiring a Designer vs. DIY Formatting',
    metaDescription:
      'Three ways to turn a draft into a sellable ebook — a hired designer, wrestling a word processor, or Sqribble — compared honestly on cost, time and control.',
    headline: 'Hire a designer, fight your word processor, or just format the book?',
    hook: [
      'A finished draft becomes a sellable ebook three ways. Each has a real cost — in money, in time, or in how much of the process you control. Here is the honest comparison.',
    ],
    sections: [
      {
        heading: 'The three routes, honestly',
        bullets: [
          'Hire a designer or formatter: professional results, but you pay per book, wait on their schedule, and pay again when you revise the content',
          'DIY in a word processor: free, and fine for a simple document — but margins, page breaks and covers fight back, and the result often looks homemade',
          'Sqribble: software built for this one job — it formats your draft into a clean, professional ebook you can list for sale, on your schedule, for every book you write',
        ],
      },
      {
        heading: 'The honest limit',
        paragraphs: [
          'No formatting tool fixes a weak draft — Sqribble formats your content, it does not write it. And for a prestige print edition, a human designer still earns their fee. For digital ebooks sold online, the software route is the one that gets books listed instead of drafts stalled.',
        ],
      },
    ],
    ctaLabel: 'See Sqribble on the official site',
  },

  // ─── Sqribble — How-to ────────────────────────────────────────────────
  {
    slug: 'draft-to-listed-ebook-sqribble-workflow',
    programSlug: 'sqribble',
    approach: 'howto',
    tid: 'HOWTO',
    metaTitle: 'Draft to Listed — The Sqribble Ebook Workflow in 6 Steps',
    metaDescription:
      'From finished draft to a live Gumroad listing: the six-step workflow for formatting and listing an ebook with Sqribble.',
    headline: 'From finished draft to a live listing in six steps.',
    hook: [
      'The gap between "I wrote it" and "it is for sale" is where most ebooks quietly die. This workflow closes that gap — the same write-it, list-it, sell-it path I teach across this site, with Sqribble handling the step that stalls everyone.',
    ],
    sections: [
      {
        heading: 'The workflow',
        steps: [
          {
            title: 'Finish the draft first',
            text: 'Sqribble formats content; it does not write it. A complete, edited draft is the entry ticket — do not start formatting a half-written book.',
          },
          {
            title: 'Clean up the structure',
            text: 'Clear chapter breaks and consistent headings make formatting fast and the finished book easy to read.',
          },
          {
            title: 'Bring the draft into Sqribble',
            text: 'Import your content into the ebook creator instead of fighting a word processor into behaving like design software.',
          },
          {
            title: 'Format it into a professional book',
            text: 'Turn the draft into a clean layout that looks like a book a stranger would pay for — because that is the test.',
          },
          {
            title: 'Export the finished ebook',
            text: 'Produce the final file you will deliver to buyers. Check it end to end before it goes anywhere near a listing.',
          },
          {
            title: 'List it for sale',
            text: 'Put it on a marketplace like Gumroad with an honest description and a fair price — listed today beats perfect next month.',
          },
        ],
      },
    ],
    ctaLabel: 'Start the workflow with Sqribble',
  },

  // ─── Sqribble — FAQ ───────────────────────────────────────────────────
  {
    slug: 'sqribble-questions-answered-honestly-faq',
    programSlug: 'sqribble',
    approach: 'faq',
    tid: 'FAQ',
    metaTitle: 'Sqribble Questions, Answered Honestly — What It Does',
    metaDescription:
      'Seven straight answers about Sqribble: it formats, it does not write; where to sell the book; pricing; and what you need before you start.',
    headline: 'Sqribble questions, answered honestly.',
    hook: [
      'The most important answer is the first one people get wrong: Sqribble formats ebooks — it does not write them. Everything else on this page follows from that.',
    ],
    sections: [],
    faqs: [
      {
        question: 'What is Sqribble?',
        answer:
          'Sqribble is ebook creator software that formats your draft into a clean, professional ebook you can sell.',
      },
      {
        question: 'Does Sqribble write the book for me?',
        answer:
          'No. It formats your content — it does not write it. You bring a solid draft; Sqribble turns it into a professional-looking book.',
      },
      {
        question: 'What do I need before I start?',
        answer:
          'A finished draft. The better and cleaner the draft — clear chapters, consistent headings — the better the finished book.',
      },
      {
        question: 'Where can I sell the finished ebook?',
        answer:
          'The formatted book can be listed on marketplaces like Gumroad — that is the workflow I use, and my full Sqribble review on this site walks through it.',
      },
      {
        question: 'Do I need design skills?',
        answer:
          'No. Formatting into a clean, professional layout is the job the software exists to do — that is the alternative to hiring a designer.',
      },
      {
        question: 'How much does Sqribble cost?',
        answer:
          'See the current price on the official page. Pricing and any special offers are set by the vendor and can change.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
    ],
    ctaLabel: 'See Sqribble on the official site',
  },

  // ─── Sqribble — Persona (teachers) ────────────────────────────────────
  {
    slug: 'sqribble-for-teachers-classroom-books-lead-magnets',
    programSlug: 'sqribble',
    approach: 'persona',
    tid: 'PERSONA',
    metaTitle: 'Sqribble for Teachers — Classroom Books & Lead Magnets',
    metaDescription:
      'Teachers already write book drafts every week: lesson plans, units, study guides. How Sqribble turns that material into classroom books and lead magnets.',
    headline: 'Teachers: you have been drafting books for years. They are called lesson plans.',
    hook: [
      'Every unit plan, study guide and worksheet pack you have written is a book draft wearing a different name. The material exists — what it has never had is book formatting, a cover, and a listing.',
      'Sqribble is the step between your teaching material and a finished ebook: format it into a clean, professional book, then use it as a classroom resource, a lead magnet that grows your list, or a paid product other teachers buy.',
    ],
    sections: [
      {
        heading: 'Material you already have that becomes a book',
        bullets: [
          'Unit plans and lesson sequences — a structured book by design',
          'Study guides and revision packs students and parents ask for',
          'Worksheet collections organized by topic or grade',
          'Your how-to guides for other teachers — the audience that buys classroom resources year-round',
        ],
      },
    ],
    ctaLabel: 'See Sqribble on the official site',
  },

  // ─── Prezentar — Comparison ───────────────────────────────────────────
  {
    slug: 'prezentar-vs-traditional-slide-software-comparison',
    programSlug: 'prezentar',
    approach: 'comparison',
    tid: 'COMPARE',
    metaTitle: 'Prezentar vs. Traditional Slide Software, Compared',
    metaDescription:
      'General slide tools were built for office documents. Prezentar was built for pitches, webinars and sales decks. An honest comparison.',
    headline: 'One tool was built for documents. The other was built to sell.',
    hook: [
      'Traditional slide software is genuinely good software — for reports, lectures and internal documents. A pitch deck is none of those things. It has one job: move a specific audience to a specific decision. Using a document tool for it means fighting the tool\u2019s defaults the whole way.',
    ],
    sections: [
      {
        heading: 'The comparison, honestly',
        bullets: [
          'Purpose: general slide tools serve every document type; Prezentar is built specifically for pitches, webinars and sales decks',
          'Workflow: traditional tools mean files, versions and exports; Prezentar is cloud-based — build, present and share online, nothing to install',
          'Editor: both drag and drop, but Prezentar\u2019s is aimed at selling presentations rather than formatted documents',
          'Where the old way wins: if you only make basic slides once in a while, free slide tools may already cover you — do not buy software for a twice-a-year job',
        ],
      },
    ],
    ctaLabel: 'See Prezentar on the official site',
  },

  // ─── Prezentar — How-to ───────────────────────────────────────────────
  {
    slug: 'build-a-sales-deck-that-sells-prezentar-workflow',
    programSlug: 'prezentar',
    approach: 'howto',
    tid: 'HOWTO',
    metaTitle: 'Build a Sales Deck That Sells — A 6-Step Prezentar Workflow',
    metaDescription:
      'A deck that sells is written before it is designed. Six steps: one decision, a selling outline, building in Prezentar, and cutting every slide that does not earn its place.',
    headline: 'Build the deck backwards: decision first, slides second.',
    hook: [
      'Weak sales decks share a cause: they were designed before they were written. Pretty slides, no argument. This workflow reverses the order — the pitch gets built as an argument first, then Prezentar turns it into a deck fast.',
    ],
    sections: [
      {
        heading: 'The workflow',
        steps: [
          {
            title: 'Name the one decision',
            text: 'A sales deck exists to produce one decision — book the call, join the program, buy the thing. Write that decision at the top of your notes; every slide serves it or gets cut.',
          },
          {
            title: 'Outline the argument',
            text: 'Problem, cost of the problem, your solution, how it works, proof you can show honestly, the offer, the ask. Seven beats, in that order.',
          },
          {
            title: 'Build it in Prezentar',
            text: 'Turn the outline into slides with the drag-and-drop editor — a tool built for pitches and webinars, in the cloud, nothing to install.',
          },
          {
            title: 'Cut ruthlessly',
            text: 'Read the deck as a skeptic. Any slide that does not move the decision gets deleted or merged. Short decks that land beat long decks that wander.',
          },
          {
            title: 'Rehearse out loud',
            text: 'Present it once, out loud, timed. Awkward transitions and overloaded slides announce themselves immediately.',
          },
          {
            title: 'Present or share the link',
            text: 'Your deck lives online — present live or send the link. No export roulette, no "final_v7_REAL.pptx".',
          },
        ],
      },
    ],
    ctaLabel: 'Build your deck with Prezentar',
  },
  // ─── Prezentar — FAQ ──────────────────────────────────────────────────
  {
    slug: 'prezentar-questions-answered-honestly-faq',
    programSlug: 'prezentar',
    approach: 'faq',
    tid: 'FAQ',
    metaTitle: 'Prezentar Questions, Answered Honestly — Cloud, Pricing, Fit',
    metaDescription:
      'Seven straight answers about Prezentar: what it is, no installation, who it fits, who should stick with free slide tools, and pricing.',
    headline: 'Prezentar questions, answered honestly.',
    hook: [
      'Including the one most pages skip: if you only make basic slides once in a while, you probably do not need this. Here is the full picture.',
    ],
    sections: [],
    faqs: [
      {
        question: 'What is Prezentar?',
        answer:
          'Prezentar is a cloud presentation builder for pitches, webinars and sales decks. You build slides with drag and drop, then present or share them online.',
      },
      {
        question: 'Do I need to install anything?',
        answer:
          'No. Prezentar is cloud software, so it runs in your browser and your decks live online.',
      },
      {
        question: 'Who is Prezentar for?',
        answer:
          'Creators, coaches and marketers who sell with presentations — pitches, webinars and sales decks — and want to build them faster than in traditional slide software.',
      },
      {
        question: 'How is it different from regular slide software?',
        answer:
          'Traditional slide tools were built for general documents. Prezentar is purpose-built for selling presentations — pitches, webinars and sales decks.',
      },
      {
        question: 'Who should NOT buy Prezentar?',
        answer:
          'If you only make basic slides once in a while, free slide tools may already cover you. Purpose-built software earns its price when decks are a regular part of how you sell.',
      },
      {
        question: 'How much does Prezentar cost?',
        answer:
          'Check the current price and plan details on the official page before paying — pricing is set by the vendor and can change.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
    ],
    ctaLabel: 'See Prezentar on the official site',
  },

  // ─── Prezentar — Persona (coaches & consultants) ──────────────────────
  {
    slug: 'prezentar-for-coaches-consultants-who-pitch',
    programSlug: 'prezentar',
    approach: 'persona',
    tid: 'PERSONA',
    metaTitle: 'Prezentar for Coaches & Consultants Who Pitch',
    metaDescription:
      'Prospects judge a coach by the pitch before they ever experience the coaching. How Prezentar helps coaches and consultants build decks that match their expertise.',
    headline: 'Coaches and consultants: prospects judge the pitch before they ever see the coaching.',
    hook: [
      'When you sell expertise, your deck is evidence. A sharp, structured presentation tells a prospect "this is how organized their thinking is" before you have said a word about results. A clumsy deck built in a document tool argues the opposite — unfairly, but it argues it.',
      'Prezentar is built for exactly this moment: pitches, webinars and sales decks, in the cloud, with a drag-and-drop editor — so the deck you present finally matches the expertise you are selling.',
    ],
    sections: [
      {
        heading: 'Where coaches and consultants use it',
        bullets: [
          'Discovery-call decks that walk a prospect from problem to your program',
          'Webinars that teach first and sell second — the format coaching offers run on',
          'Proposal decks sent after a call, when the prospect is comparing you with two competitors',
          'Workshop and speaking decks that double as lead generators',
        ],
      },
    ],
    ctaLabel: 'See Prezentar on the official site',
  },

  // ─── InstaDoodle — Comparison ─────────────────────────────────────────
  {
    slug: 'instadoodle-vs-drawing-it-yourself-comparison',
    programSlug: 'instadoodle',
    approach: 'comparison',
    tid: 'COMPARE',
    metaTitle: 'InstaDoodle vs. Drawing It Yourself vs. Hiring an Animator',
    metaDescription:
      'Whiteboard videos three ways: film your own hand, hire an animator, or generate the doodle style in the cloud with InstaDoodle. Honest comparison.',
    headline: 'Film your own hand, hire an animator, or generate the whiteboard?',
    hook: [
      'The whiteboard style works — a hand draws, the voiceover explains, viewers stay to see what appears next. Getting that style has traditionally meant a camera rig and drawing talent, or an animator\u2019s invoice. InstaDoodle is the third route.',
    ],
    sections: [
      {
        heading: 'The three routes, honestly',
        bullets: [
          'Film yourself drawing: the most authentic version — if you can draw, own a rig, and have the patience for retakes every time a line goes wrong',
          'Hire an animator: professional results at professional prices, on their schedule, with revision rounds billed along the way',
          'InstaDoodle: your script becomes a hand-drawn whiteboard video in the cloud — no drawing skills, no camera, nothing to install',
          'Where the old ways win: a signature hand-drawn style that IS your brand deserves a real hand. For explainers, lessons and offers, the generated version does the job',
        ],
      },
    ],
    ctaLabel: 'See InstaDoodle on the official site',
  },

  // ─── InstaDoodle — How-to ─────────────────────────────────────────────
  {
    slug: 'script-to-whiteboard-video-instadoodle-workflow',
    programSlug: 'instadoodle',
    approach: 'howto',
    tid: 'HOWTO',
    metaTitle: 'Script to Whiteboard Video — The InstaDoodle Workflow',
    metaDescription:
      'Six steps from idea to published whiteboard video with InstaDoodle: script first, scenes, generation, voiceover, pacing, publish.',
    headline: 'Script first. Doodle second. Publish third.',
    hook: [
      'Whiteboard videos look effortless because the format hides the work — and the work is the script. This workflow puts the effort where it belongs, then lets InstaDoodle handle the part that used to need a camera and a steady hand.',
    ],
    sections: [
      {
        heading: 'The workflow',
        steps: [
          {
            title: 'Write the script',
            text: 'One idea per video, spoken language, short lines. A two-minute whiteboard video is roughly 260 words — write to the clock.',
          },
          {
            title: 'Break it into scenes',
            text: 'Each new point in the script is a new drawing moment. Mark the breaks; they become the rhythm of the video.',
          },
          {
            title: 'Generate the doodle video',
            text: 'Feed the script to InstaDoodle and let the cloud generate the hand-drawn whiteboard animation — no drawing skills required.',
          },
          {
            title: 'Add the voiceover',
            text: 'Record your narration or pair the video with a generated voiceover. The voice explains; the hand keeps eyes on the screen.',
          },
          {
            title: 'Check the pacing',
            text: 'Watch it once at full speed. If a drawing finishes long before the sentence does — or the reverse — adjust the scene breaks.',
          },
          {
            title: 'Export and publish',
            text: 'Post it where explainers win: lessons, product pages, social feeds, ads. Simple and visual beats long and talking-head for cold audiences.',
          },
        ],
      },
    ],
    ctaLabel: 'Make your first video with InstaDoodle',
  },

  // ─── InstaDoodle — FAQ ────────────────────────────────────────────────
  {
    slug: 'instadoodle-questions-answered-honestly-faq',
    programSlug: 'instadoodle',
    approach: 'faq',
    tid: 'FAQ',
    metaTitle: 'InstaDoodle Questions, Answered Honestly — Pricing & Style',
    metaDescription:
      'Seven straight answers about InstaDoodle: no drawing skills needed, what the videos are good for, where the style does not fit, and pricing.',
    headline: 'InstaDoodle questions, answered honestly.',
    hook: [
      'Yes, the drawing is generated. No, you do not need talent. And no, the whiteboard style does not suit everything — this page covers all three.',
    ],
    sections: [],
    faqs: [
      {
        question: 'What is InstaDoodle?',
        answer:
          'InstaDoodle is cloud software that turns a script into a whiteboard doodle video — a hand draws the elements on screen while your voiceover plays.',
      },
      {
        question: 'Do I need to be able to draw?',
        answer:
          'No. The doodle animation is generated for you from your script, so no drawing skills are needed.',
      },
      {
        question: 'What are whiteboard doodle videos good for?',
        answer:
          'Explaining an idea, a lesson or an offer in a simple, visual way — the drawing hand keeps viewers watching while the voiceover makes the point.',
      },
      {
        question: 'Do I need to install anything?',
        answer:
          'No — it is cloud software. The videos are generated online from your script.',
      },
      {
        question: 'Where does the whiteboard style NOT fit?',
        answer:
          'It suits explainers, lessons and simple offers. It will not suit every brand — luxury, cinematic or highly technical content usually needs a different visual language.',
      },
      {
        question: 'How much does InstaDoodle cost?',
        answer:
          'Check the current price and plan details on the official page before paying — pricing is set by the vendor and can change.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
    ],
    ctaLabel: 'See InstaDoodle on the official site',
  },

  // ─── InstaDoodle — Persona (affiliate marketers & SMMs) ───────────────
  {
    slug: 'instadoodle-for-affiliate-marketers-social-media-managers',
    programSlug: 'instadoodle',
    approach: 'persona',
    tid: 'PERSONA',
    metaTitle: 'InstaDoodle for Affiliate Marketers & Social Media Managers',
    metaDescription:
      'Explain offers without going on camera: how affiliate marketers and social media managers use whiteboard doodle videos — with an honesty rule attached.',
    headline: 'Explain offers all day without ever pointing a camera at yourself.',
    hook: [
      'Affiliate content runs on explanations: what the product does, who it fits, why it beats the alternative. Most marketers either film themselves reluctantly or post static images and hope. Whiteboard videos are the middle path — a hand draws the explanation while the voiceover makes the case.',
      'InstaDoodle generates that format from a script, in the cloud. For social media managers, it is a repeatable content format: one script template, endless topics, no shoot days.',
    ],
    sections: [
      {
        heading: 'An ethics note, because it matters in this niche',
        paragraphs: [
          'A doodle video can make anything sound simple and certain — which is exactly why affiliate marketers have to be careful with it. Use the format to explain honestly: real features, real limits, disclosed affiliate links. A whiteboard video that overpromises burns the audience trust your whole business runs on, and no tool is worth that trade.',
        ],
      },
      {
        heading: 'Formats that work',
        bullets: [
          '60-second offer explainers for social feeds',
          '"How it works" videos for products that need a visual walkthrough',
          'List-style teaching clips that end with one honest recommendation',
          'Ad creatives that explain before they pitch',
        ],
      },
    ],
    ctaLabel: 'See InstaDoodle on the official site',
  },

  // ─── Click Wealth System — Comparison (TRAINING ONLY) ─────────────────
  {
    slug: 'click-wealth-system-vs-piecing-it-together-free-comparison',
    programSlug: 'click-wealth-system',
    approach: 'comparison',
    tid: 'COMPARE',
    metaTitle: 'Click Wealth System vs. DIY Free — Training, Compared Honestly',
    metaDescription:
      'Scattered free videos versus one structured training program for beginners. What each route really costs — and a clear line: no training guarantees income.',
    headline: 'Free and scattered, or structured and sequenced? An honest comparison.',
    hook: [
      'Every beginner chooses between two curriculums: the free one assembled from a thousand videos, or a paid program that teaches the basics in order. Neither one guarantees income — anyone who tells you otherwise is selling you something. Here is what actually differs.',
    ],
    sections: [
      {
        heading: 'The comparison, honestly',
        bullets: [
          'Order: free content teaches tactics in whatever order the algorithm serves them; a structured program sequences the basics so each lesson builds on the last',
          'Contradictions: free videos disagree with each other constantly; one program gives you one coherent method to actually test',
          'Cost: free content costs time and confusion instead of money — for some beginners that trade is right, and this page will not pretend otherwise',
          'Results: identical honesty rules apply to both routes — training informs the work, it does not replace it, and no income is guaranteed or typical on either path',
        ],
      },
    ],
    ctaLabel: 'See Click Wealth System on the official site',
  },

  // ─── Click Wealth System — How-to (TRAINING ONLY) ─────────────────────
  {
    slug: 'a-beginner-s-first-4-weeks-click-wealth-workflow',
    programSlug: 'click-wealth-system',
    approach: 'howto',
    tid: 'HOWTO',
    metaTitle: 'A Beginner\u2019s First 4 Weeks With Click Wealth System',
    metaDescription:
      'How to actually study a beginner marketing program over four weeks: schedule, sequence, notes, application — and measuring effort, not income.',
    headline: 'Your first four weeks: a study workflow, not a lottery ticket.',
    hook: [
      'Buying training changes nothing; studying it in order, and applying each piece, is the entire game. This is a realistic four-week workflow for working through Click Wealth System as a complete beginner — with the honest ground rule up front: it is training only, and no income is promised at week four or any week.',
    ],
    sections: [
      {
        heading: 'The workflow',
        steps: [
          {
            title: 'Week 1 — Set the schedule and start at lesson one',
            text: 'Pick a daily study slot you can actually keep — thirty focused minutes beats a heroic weekend binge. Start at the beginning; the sequence is the point of a structured program.',
          },
          {
            title: 'Week 2 — Notes you will actually use',
            text: 'For every lesson, write down the one action it implies. A notebook of actions beats a head full of concepts.',
          },
          {
            title: 'Week 3 — Apply as you go',
            text: 'Do the small, real version of each step as you reach it — set up the thing, write the page, make the list. Watching is not progress; applying is.',
          },
          {
            title: 'Week 4 — Review and find your gaps',
            text: 'Revisit your notes. Mark what you skipped or did not understand — those gaps are your week five, six and seven.',
          },
          {
            title: 'Ongoing — Measure effort, not income',
            text: 'Track sessions studied and actions completed. Income follows work over time and is never guaranteed; effort is the metric you control.',
          },
        ],
      },
    ],
    ctaLabel: 'See Click Wealth System on the official site',
  },

  // ─── Click Wealth System — FAQ (TRAINING ONLY) ────────────────────────
  {
    slug: 'click-wealth-system-questions-answered-honestly-faq',
    programSlug: 'click-wealth-system',
    approach: 'faq',
    tid: 'FAQ',
    metaTitle: 'Click Wealth System Questions, Answered Honestly',
    metaDescription:
      'Seven straight answers about Click Wealth System — starting with a flat No to "will it guarantee I make money?" It is training only.',
    headline: 'Click Wealth System questions — starting with the one that matters.',
    hook: [
      'Question one gets a one-word answer, and it is the reason this page exists. If a program\u2019s own marketing ever blurs this line, trust this page\u2019s version: training teaches; it never guarantees.',
    ],
    sections: [],
    faqs: [
      {
        question: 'Will Click Wealth System guarantee I make money?',
        answer:
          'No. Flatly, completely no. It is training only. No income is promised, guaranteed, or typical, and your results depend entirely on the work you put in. Be skeptical of any program — or any page — that tells you otherwise.',
      },
      {
        question: 'What is Click Wealth System?',
        answer:
          'It is a step-by-step online marketing training program sold through ClickBank, aimed at people who are starting from zero.',
      },
      {
        question: 'Who is it for?',
        answer:
          'Total beginners who want online marketing basics taught in one structured, step-by-step program instead of piecing together random free videos.',
      },
      {
        question: 'Who should NOT buy it?',
        answer:
          'Anyone looking for guaranteed income, a done-for-you business, or a shortcut around doing the work. Also anyone spending money they cannot afford to spend on education.',
      },
      {
        question: 'How is it different from free videos?',
        answer:
          'Sequence and coherence: one program teaching the basics in order, instead of hundreds of disconnected tactics that contradict each other. Free content costs time instead of money — for some people that trade is right.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'See the current price on the official page. Pricing is set by the vendor and can change.',
      },
      {
        question: 'Is the button on this page an affiliate link?',
        answer:
          'Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.',
      },
    ],
    ctaLabel: 'See Click Wealth System on the official site',
  },

  // ─── Click Wealth System — Persona / Roadmap (TRAINING ONLY) ──────────
  {
    slug: 'click-wealth-system-roadmap-for-complete-beginners',
    programSlug: 'click-wealth-system',
    approach: 'persona',
    tid: 'PERSONA',
    metaTitle: 'Click Wealth System Roadmap for Beginners (Training Only)',
    metaDescription:
      'Starting online marketing from absolute zero: what a beginner roadmap looks like, where structured training fits, and who this is honestly NOT for.',
    headline: 'Starting from absolute zero? Here is the honest roadmap.',
    hook: [
      'Complete beginners do not lack information — the internet has drowned them in it. They lack an order to learn things in. A beginner roadmap is mostly a sequence: understand the landscape, learn how offers and audiences work, build one simple thing, then improve it. Click Wealth System is one structured way to walk that sequence, and this page shows where it fits — and who should walk a different road entirely.',
    ],
    sections: [
      {
        heading: 'The roadmap, in plain order',
        bullets: [
          'Learn the landscape first: how online marketing actually makes money, in plain language',
          'Learn the core skills in sequence instead of chasing whichever tactic is trending this week',
          'Build one simple thing — a page, a list, a small funnel — and finish it before starting another',
          'Review what happened honestly, fix the weakest step, and repeat',
        ],
      },
      {
        heading: 'Who this is NOT for',
        bullets: [
          'Anyone who needs income guaranteed — no training can offer that, and this one does not',
          'Anyone unwilling to study and apply lessons consistently over weeks',
          'Anyone planning to spend money they cannot afford on education',
          'Experienced marketers — this is beginner material, and you are past it',
        ],
      },
    ],
    ctaLabel: 'See Click Wealth System on the official site',
  },
];

export function getLandingBySlug(slug: string): LandingPage | undefined {
  return LANDINGS.find((l) => l.slug === slug);
}

/**
 * The full review guide for each program — used by the landing template's
 * "Go deeper" block so every landing page links onward to its review and
 * its funnel walkthrough, not just to the vendor CTA.
 */
export const LANDING_GUIDE_BY_PROGRAM: Record<string, string> = {
  speechelo: 'speechelo-review',
  sqribble: 'sqribble-ebook-creator-review',
  prezentar: 'prezentar-review',
  instadoodle: 'instadoodle-review',
  'click-wealth-system': 'click-wealth-system-review',
};
