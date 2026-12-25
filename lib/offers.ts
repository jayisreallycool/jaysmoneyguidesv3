/**
 * ClickBank offer catalog — the single source of truth for the /offers
 * landing pages. Every fact here (features, prices, links) comes from Jay's
 * verified ClickBank notes: HopLinks were generated inside his ClickBank
 * account (nickname Jaylopez69) and checked live on 2026-12-01.
 *
 * Rules for editing this file:
 * - Only add offers whose HopLink was generated in Jay's account and verified.
 * - Never invent prices, commissions, ratings, testimonials, or earnings claims.
 * - If a price is not documented, priceText must say to check the official page.
 * - Live Chat Jobs and Write App Reviews are intentionally NOT listed: their
 *   vendor sites were down (hosting suspended) when checked on 2026-12-01.
 */

export interface OfferFaq {
  question: string;
  answer: string;
}

export interface Offer {
  slug: string;
  name: string;
  vendor: string;
  category: string;
  tagline: string;
  intro: string;
  features: string[];
  honestNotes: {
    advantages: string[];
    considerations: string[];
  };
  /** Display price. Only states a number where the price is documented. */
  priceText: string;
  /** Documented USD price for Product schema. Omit when not documented. */
  priceUsd?: number;
  /** Optional bonus Jay personally offers buyers who purchase through this page's link. */
  bonusText?: string;
  /** Account-generated ClickBank HopLink (no query string). */
  hopLink: string;
  /** ClickBank tracking ID appended to the HopLink on this site's CTAs. */
  tidBase: string;
  /** Real guide slugs from lib/posts-data, shown as related reading. */
  relatedGuideSlugs: string[];
  faqs: OfferFaq[];
  active: boolean;
}

/** The CTA URL for an offer: its HopLink plus this page's tracking ID. */
export function offerCtaUrl(offer: Offer): string {
  return `${offer.hopLink}?tid=${offer.tidBase}`;
}

export const OFFERS: Offer[] = [
  {
    slug: 'speechelo',
    name: 'Speechelo',
    vendor: 'Speechelo',
    category: 'AI Voice Tools',
    tagline: 'Natural-sounding AI voiceovers from a script — one-time price, no recording.',
    intro:
      "Speechelo turns written text into natural-sounding AI voiceovers in minutes. It is the tool a lot of faceless-channel creators use when they don't want to record their own voice: paste a script, pick a voice, and export the audio. It is also priced as a one-time payment instead of another monthly subscription.",
    features: [
      'Turns text into natural-sounding AI voiceovers in minutes',
      '30+ voices to choose from',
      'Multiple languages',
      'No microphone or recording needed',
      'One-time payment — no monthly subscription',
    ],
    honestNotes: {
      advantages: [
        'One-time $47 payment instead of a monthly subscription',
        '30+ voices across multiple languages, so one tool can cover different channels and audiences',
        'No recording gear, treated room, or voice acting required',
      ],
      considerations: [
        'It is AI narration — for flagship brand content, a real human voice may still fit better',
        'The voiceover is only as good as the script you feed it',
        'Sold through ClickBank — confirm the current price and terms on the official page before paying',
      ],
    },
    priceText: '$47 one-time (Founders Special)',
    priceUsd: 47,
    bonusText:
      'Order through the link on this page and I will send you my ebook AI Voiceover Income free — just forward your ClickBank receipt to jaysmoneyguides@zohomail.com after you buy and I will email it to you.',
    hopLink: 'https://2f130fqmt81353dfu4j5v8ti41.hop.clickbank.net',
    tidBase: 'OFFERPAGE',
    relatedGuideSlugs: [
      'youtube-affiliate-marketing-small-channel-guide',
      'ai-tools-one-person-business',
      'repurpose-blog-posts-social-media',
    ],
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
        question: 'Who is Speechelo for?',
        answer:
          "Creators who make faceless videos, and anyone who needs a voiceover but doesn't want to record their own voice.",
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
    active: true,
  },
  {
    slug: 'sqribble',
    name: 'Sqribble',
    vendor: 'Sqribble',
    category: 'Creator Tools',
    tagline: 'Turn a draft into a clean, professional ebook you can sell.',
    intro:
      'Sqribble is ebook creator software that formats your draft into a clean, professional book you can list for sale — the fastest route Jay knows from a finished draft to a sellable ebook on a marketplace like Gumroad. Jay has also published a full, hands-on Sqribble review on this site, linked below.',
    features: [
      'Formats your draft into a clean, professional ebook',
      'Built to get a book ready to list and sell the same day',
      'Fits the Gumroad digital-product workflow covered on this site',
    ],
    honestNotes: {
      advantages: [
        'Turns an existing draft into a formatted, sellable ebook without hiring a designer or formatter',
        'Made for the write-it, list-it, sell-it digital product workflow',
      ],
      considerations: [
        'It formats your content — it does not write it; you still need a solid draft first',
        'The final price and any current offers are set by the vendor on the official page',
      ],
    },
    priceText: '$67 one-time (shown on the official page today, struck from $197 — confirm the current price there before you pay)',
    hopLink: 'https://82d97idpwcrd9vji2cm-rkti8x.hop.clickbank.net',
    tidBase: 'OFFERPAGE',
    relatedGuideSlugs: [
      'sqribble-ebook-creator-review',
      'how-to-price-a-digital-product',
      'how-to-start-a-paid-newsletter',
    ],
    faqs: [
      {
        question: 'What is Sqribble?',
        answer:
          'Sqribble is ebook creator software that formats your draft into a clean, professional ebook you can sell.',
      },
      {
        question: 'Where can I sell the finished ebook?',
        answer:
          'The formatted book can be listed on marketplaces like Gumroad — that is the workflow Jay uses, and his full Sqribble review on this site walks through it.',
      },
      {
        question: 'How much does Sqribble cost?',
        answer:
          '$67 one-time (shown on the official page today, struck from $197 — confirm the current price there before you pay).',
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
    active: true,
  },
  {
    slug: 'prezentar',
    name: 'Prezentar',
    vendor: 'Prezentar',
    category: 'Creator Tools',
    tagline: 'Drag-and-drop presentations built for pitches, webinars and sales decks.',
    intro:
      'Prezentar is a cloud presentation builder made for pitches, webinars and sales decks: drag, drop, present. It is in the tools Jay recommends for creators who sell with presentations, as an alternative to fighting with traditional slide software.',
    features: [
      'Cloud presentation builder — runs online, nothing to install',
      'Drag-and-drop editor',
      'Made for pitches, webinars and sales decks',
    ],
    honestNotes: {
      advantages: [
        'Cloud-based, so decks live online and there is nothing to install',
        'Built specifically for selling with presentations — pitches, webinars, sales decks — rather than general documents',
      ],
      considerations: [
        'If you only make basic slides once in a while, free slide tools may already cover you',
        'Check the current price and plan details on the official page before paying',
      ],
    },
    priceText: '$47 one-time (front-end price shown on the official offer in Dec 2026 — confirm the current price there before you pay)',
    priceUsd: 47,
    hopLink: 'https://804506lvw84020ob38d6rrng6n.hop.clickbank.net',
    tidBase: 'OFFERPAGE',
    relatedGuideSlugs: [
      'write-buyers-guides-that-convert',
      'productized-services-guide',
      'build-automated-affiliate-email-funnel',
    ],
    faqs: [
      {
        question: 'What is Prezentar?',
        answer:
          'Prezentar is a cloud presentation builder for pitches, webinars and sales decks. You build slides with drag and drop, then present or share them online.',
      },
      {
        question: 'Do I need to install anything?',
        answer:
          'No. Prezentar is cloud software, so it runs in your browser.',
      },
      {
        question: 'Who is Prezentar for?',
        answer:
          'Creators, coaches and marketers who sell with presentations — pitches, webinars and sales decks — and want to build them faster than in traditional slide software.',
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
    active: true,
  },
  {
    slug: 'click-wealth-system',
    name: 'Click Wealth System',
    vendor: 'Click Wealth System',
    category: 'Marketing Training',
    tagline: 'Step-by-step online marketing training for beginners — training only, no income promises.',
    intro:
      'Click Wealth System is a step-by-step training program covering online marketing basics, and it is one of the programs in Jay\'s ClickBank list for total beginners. To be completely clear: it is training, not a done-for-you business. No income is guaranteed or promised — what anyone earns depends on the work they put in.',
    features: [
      'Step-by-step online marketing training',
      'Aimed at complete beginners',
      'Covers the basics in one structured program',
    ],
    honestNotes: {
      advantages: [
        'Structured, step-by-step format aimed at total beginners',
        'Covers online marketing basics in one program instead of piecing together random free videos',
      ],
      considerations: [
        'Training only — it does not do the work for you, and no income is guaranteed or typical',
        'Your results depend entirely on the effort and consistency you put in',
      ],
    },
    priceText: '$9 one-time entry price (checked Dec 2026 — optional upsells and extra costs like an email service and traffic apply; confirm the final price at checkout)',
    priceUsd: 9,
    hopLink: 'https://c82d53lszbw-8vg2zbh68waq9w.hop.clickbank.net',
    tidBase: 'OFFERPAGE',
    relatedGuideSlugs: [
      'is-affiliate-marketing-worth-it',
      '5-affiliate-marketing-mistakes-to-avoid',
      'high-ticket-vs-low-ticket-affiliate-marketing',
    ],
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
        question: 'Who is it for?',
        answer:
          'Total beginners who want online marketing basics taught in one structured, step-by-step program.',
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
    active: true,
  },
  {
    slug: 'instadoodle',
    name: 'InstaDoodle',
    vendor: 'InstaDoodle',
    category: 'Creator Tools',
    tagline: 'Whiteboard doodle videos from a script — no drawing skills needed.',
    intro:
      'InstaDoodle turns a script into a whiteboard doodle video in the cloud: a hand draws the elements on screen while the voiceover talks. Whiteboard videos remain one of the easiest ways to explain an idea on camera, and InstaDoodle creates that style without any drawing skills.',
    features: [
      'Turns a script into a whiteboard doodle video',
      'Hand-drawn animation style generated in the cloud',
      'No drawing skills required',
    ],
    honestNotes: {
      advantages: [
        'The doodle format is a proven explainer style — a hand draws while the voiceover talks, which holds attention',
        'Cloud-based and needs no drawing skills, so it suits creators who are not illustrators',
      ],
      considerations: [
        'The whiteboard style fits explainers, lessons and simple offers — it will not suit every brand',
        'Check the current price and plan details on the official page before paying',
      ],
    },
    priceText: '$37 one-time through ClickBank (checked Dec 2026; a $27 promo has been running — confirm the current price at checkout)',
    priceUsd: 37,
    hopLink: 'https://c89738ewqaz24rd4sly4nar-uk.hop.clickbank.net',
    tidBase: 'OFFERPAGE',
    relatedGuideSlugs: [
      'youtube-affiliate-marketing-small-channel-guide',
      'repurpose-blog-posts-social-media',
      'free-blog-graphics-and-photography-guide',
    ],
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
    active: true,
  },
];

export const ACTIVE_OFFERS: Offer[] = OFFERS.filter((o) => o.active);

export function getOfferBySlug(slug: string): Offer | undefined {
  return OFFERS.find((o) => o.slug === slug && o.active);
}
