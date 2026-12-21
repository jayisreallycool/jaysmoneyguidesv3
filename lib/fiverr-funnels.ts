/**
 * Fiverr traffic funnels — bridge pages that send this site's readers to
 * Jay's four Fiverr gigs. One hub (/fiverr) plus 40 angle pages at
 * /fiverr/<gig-slug>/<angle-slug>: each angle page frames ONE buyer's
 * problem, what Jay delivers for it, the packages, and a two-button CTA
 * (the gig on Fiverr, or back to the hub).
 *
 * Facts live here and only here: the four gig URLs and package prices are
 * the verified ones from Jay's Fiverr profile (seller: magicfind). Rules:
 * never invent clients, reviews, ratings, delivery counts or earnings.
 * Package tiers are shown by price only — the exact inclusions of each
 * tier are listed on the Fiverr gig page itself, and every page says so,
 * so this copy can never drift from what is actually on offer.
 */

export interface FiverrPackageTier {
  /** Display label — tiers are identified by price, never by invented contents. */
  label: string;
  price: number;
}

export interface FiverrStep {
  title: string;
  text: string;
}

export interface FiverrGig {
  slug: string;
  name: string;
  shortName: string;
  /** Byte-exact Fiverr gig URL — do not edit, shorten or add parameters. */
  url: string;
  tagline: string;
  intro: string;
  packages: FiverrPackageTier[];
  steps: FiverrStep[];
}

export interface FiverrFunnel {
  gigSlug: string;
  angleSlug: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  subhead: string;
  problemHeading: string;
  problem: string[];
  /** What Jay delivers for this specific angle (from the gig's real scope). */
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  /** Slugs of existing guides on this site that genuinely relate. */
  relatedGuides: string[];
}

export const FIVERR_SELLER_URL = 'https://www.fiverr.com/magicfind';

export const FIVERR_GIGS: FiverrGig[] = [
  {
    slug: 'nextjs-website',
    name: 'Next.js Website Development',
    shortName: 'Next.js Websites',
    url: 'https://www.fiverr.com/magicfind/build-a-fast-modern-website-with-next-js-and-react',
    tagline: 'Fast, modern websites and web apps built with Next.js and React.',
    intro:
      'A hand-coded Next.js and React website: quick to load, easy to update, and built to turn visitors into customers, subscribers or users — not a page-builder template with your logo dropped in.',
    packages: [
      { label: 'Tier 1', price: 300 },
      { label: 'Tier 2', price: 750 },
      { label: 'Tier 3', price: 1500 },
    ],
    steps: [
      {
        title: 'Message or order on Fiverr',
        text: 'Send me what you are building — a link, a sketch, a paragraph, whatever you have. If you are not sure which package fits, message first and I will point you at the right tier before you spend anything.',
      },
      {
        title: 'I design and build it',
        text: 'Your site is designed and built in Next.js and React, with progress you can actually look at. You are never guessing where the project stands.',
      },
      {
        title: 'Review, revise and launch',
        text: 'You review the finished site through Fiverr, use the revisions your package includes, and approve delivery when it is right. Ordering, payment and support all stay inside Fiverr.',
      },
    ],
  },
  {
    slug: 'saas-website',
    name: 'SaaS Websites & Landing Pages',
    shortName: 'SaaS Websites',
    url: 'https://www.fiverr.com/magicfind/build-a-saas-website-and-landing-page-that-converts-signups',
    tagline: 'SaaS landing pages and marketing sites built to convert signups.',
    intro:
      'The website side of a SaaS product: landing pages, pricing pages, waitlist pages and app front-ends that explain the product clearly and move visitors toward a signup instead of a shrug.',
    packages: [
      { label: 'Tier 1', price: 200 },
      { label: 'Tier 2', price: 500 },
      { label: 'Tier 3', price: 1200 },
    ],
    steps: [
      {
        title: 'Message or order on Fiverr',
        text: 'Tell me about the product — what it does, who it is for, and what a visitor should do on the page. If the scope is fuzzy, message first and we will pin it down before you order.',
      },
      {
        title: 'I design and build it',
        text: 'Pages are designed around one job — the signup, the waitlist join, the upgrade — and built clean and fast, with progress visible as it comes together.',
      },
      {
        title: 'Review, revise and launch',
        text: 'You review everything through Fiverr, use your package revisions, and approve the delivery when it reads and works the way you wanted. Payment and support stay on Fiverr.',
      },
    ],
  },
  {
    slug: 'social-media-manager',
    name: 'Social Media Management & Shorts',
    shortName: 'Social Media Management',
    url: 'https://www.fiverr.com/magicfind/be-your-social-media-marketing-manager-for-daily-posts-and-shorts',
    tagline: 'Daily posts and short-form videos for your social channels, handled for you.',
    intro:
      'Consistent social media without living in the apps: planned posts, short-form videos and a steady posting rhythm for your business or personal brand, managed month to month.',
    packages: [
      { label: 'Tier 1', price: 100 },
      { label: 'Tier 2', price: 250 },
      { label: 'Tier 3', price: 450 },
    ],
    steps: [
      {
        title: 'Message or order on Fiverr',
        text: 'Tell me which channels you want covered and what you sell or share. If you already post sometimes, send me your profiles so the new content sounds like you, not like a template.',
      },
      {
        title: 'I plan and create the content',
        text: 'Posts and Shorts are planned ahead in a content rhythm you can see — hooks, captions and formats matched to each platform instead of the same post pasted everywhere.',
      },
      {
        title: 'You review, I keep posting',
        text: 'You see the content before it represents your business, and the posting stays consistent week after week. Ordering, payment and support all run through Fiverr.',
      },
    ],
  },
  {
    slug: 'wordpress-shopify',
    name: 'WordPress & Shopify Websites',
    shortName: 'WordPress & Shopify',
    url: 'https://www.fiverr.com/magicfind/build-websites-or-web-applications',
    tagline: 'WordPress business sites and Shopify stores, built or rebuilt properly.',
    intro:
      'WordPress and Shopify builds for people who want to run their own site afterwards: business websites, WooCommerce and Shopify stores, redesigns and fixes — set up clean, without a tangle of random plugins.',
    packages: [
      { label: 'Tier 1', price: 80 },
      { label: 'Tier 2', price: 200 },
      { label: 'Tier 3', price: 500 },
    ],
    steps: [
      {
        title: 'Message or order on Fiverr',
        text: 'Tell me what you need — a new site, a store, a redesign or a fix — and send your current site if you have one. Not sure which tier fits? Message first and I will tell you honestly.',
      },
      {
        title: 'I build or rebuild it',
        text: 'The site or store is built on WordPress or Shopify with a clean setup you can manage yourself afterwards — no mystery plugins, no locked-in page builder you cannot escape.',
      },
      {
        title: 'Review, revise and hand over',
        text: 'You review the work through Fiverr, use your package revisions, and take over a site you actually understand. Ordering, payment and support stay inside Fiverr.',
      },
    ],
  },
];

export function getGigBySlug(slug: string): FiverrGig | undefined {
  return FIVERR_GIGS.find((g) => g.slug === slug);
}

export function formatUsd(n: number): string {
  return `$${n.toLocaleString('en-US')}`;
}

// ─── Next.js funnels ────────────────────────────────────────────────────────

const NEXTJS_FUNNELS: FiverrFunnel[] = [
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'startup-landing-page',
    metaTitle: 'Startup Landing Page Built in Next.js — From $300',
    metaDescription:
      'Launching something new? Get a fast Next.js startup landing page that explains your idea in seconds and captures signups. Packages from $300 on Fiverr.',
    headline: 'Your startup gets about eight seconds. Spend them well.',
    subhead:
      'A startup landing page has one job: make a stranger understand what you built and care enough to sign up. I build that page in Next.js — fast, sharp, and written around your one call to action.',
    problemHeading: 'Why most startup landing pages leak signups',
    problem: [
      'Most early landing pages are a template with the logo swapped in. The headline describes the product category instead of the outcome, the page loads slowly on a phone, and the signup button competes with six other links. Visitors are not rejecting your idea — they never actually understood it.',
      'The fix is not more sections. It is a page built around a single decision: one clear promise, proof placed where doubt appears, and a signup path with nothing standing in its way.',
    ],
    deliverables: [
      'A Next.js landing page built around your single call to action',
      'Hero, problem/solution, features, proof and FAQ sections structured to convert',
      'Signup or waitlist form wiring to the tool you already use',
      'Mobile-first build that loads fast on real phones, not just on your office Wi-Fi',
    ],
    faqs: [
      {
        question: 'Do you write the copy, or do I?',
        answer:
          'You bring the raw material — what the product does and who it is for — and I structure and polish the page copy around it. If you already have copy you like, I will build to it instead.',
      },
      {
        question: 'Can the page collect emails or waitlist signups?',
        answer:
          'Yes. The form can be wired to the email or waitlist tool you already use, so signups land where you actually manage them.',
      },
      {
        question: 'Why Next.js instead of a page builder?',
        answer:
          'Speed and control. A hand-built Next.js page loads fast, ranks better, and is not locked into a builder subscription or a template that a hundred other startups are also using.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['validate-a-business-idea', 'write-buyers-guides-that-convert'],
  },
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'slow-website-speed-rebuild',
    metaTitle: 'Slow Website? A Fast Next.js Rebuild — From $300',
    metaDescription:
      'A slow website costs you visitors and rankings. Get it rebuilt in Next.js for fast loads and clean Core Web Vitals. Website rebuild packages from $300.',
    headline: 'Your website is not ugly. It is just slow — and that is worse.',
    subhead:
      'Visitors forgive plain design. They do not forgive a page that hangs for four seconds on a phone. I rebuild slow websites in Next.js so pages load fast and feel instant.',
    problemHeading: 'What a slow website is quietly costing you',
    problem: [
      'Every extra second of load time sheds visitors, and Google measures the same slowness when it ranks you. Bloated themes, page builders stacked on plugins, and unoptimized images compound until the site feels broken — even when everything technically "works".',
      'Patching speed plugins onto a bloated stack rarely fixes the root problem. A clean rebuild on a modern framework removes the weight instead of negotiating with it.',
    ],
    deliverables: [
      'A rebuild of your existing site in Next.js, keeping your content and pages',
      'Fast load times and clean Core Web Vitals as a design requirement, not an afterthought',
      'Images and assets optimized and sized properly for each device',
      'Your URLs and structure preserved wherever possible, so you do not lose your search footing',
    ],
    faqs: [
      {
        question: 'Will I lose my content or pages in a rebuild?',
        answer:
          'No. Your existing content moves across — the rebuild replaces the heavy machinery underneath it, not the words and pages your visitors and Google already know.',
      },
      {
        question: 'Can you just speed up my current site instead?',
        answer:
          'Sometimes a tune-up is enough, and I will say so if it is. But when the slowness comes from the theme and plugin stack itself, a rebuild is the honest fix — message me on Fiverr and I will tell you which one you actually need.',
      },
      {
        question: 'How fast will the new site be?',
        answer:
          'I build for fast, measurable loads — proper image sizing, lean code, no plugin pile-up. I will not quote you a fake guaranteed score; the build is engineered so speed is the default, not a plugin\u2019s promise.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['core-web-vitals-optimization-guide', 'blog-layout-ux-reader-retention'],
  },
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'react-web-app',
    metaTitle: 'React Web App Development — Next.js, From $300',
    metaDescription:
      'Need a real web app, not just a website? I build React and Next.js web apps — dashboards, tools and customer-facing apps. Packages from $300 on Fiverr.',
    headline: 'A website shows information. A web app does the work.',
    subhead:
      'Dashboards, customer portals, internal tools, interactive products — when your idea needs users to log in, click, calculate or create, it needs a real web app. I build them with React and Next.js.',
    problemHeading: 'When a website stops being enough',
    problem: [
      'Spreadsheets, DMs and three disconnected tools will run a young business — briefly. Then the manual work piles up, things fall through cracks, and the "system" is whoever remembers to check the spreadsheet.',
      'A focused web app replaces the patchwork: one place where the work happens, built around how you actually operate instead of how a generic template assumes you do.',
    ],
    deliverables: [
      'A React/Next.js web app scoped to the job it has to do',
      'Clean, responsive interfaces that work on phone and desktop',
      'Pages and flows structured so the app can grow with new features later',
      'A handover you can actually run — no black box you are afraid to touch',
    ],
    faqs: [
      {
        question: 'How do we decide what the app should include?',
        answer:
          'Message me on Fiverr with the problem you are solving. We pin the must-have features to your package tier before you order, so the scope is written down, not vibes.',
      },
      {
        question: 'Can you build on an app that already exists?',
        answer:
          'Often, yes — if the existing code is React or Next.js, I can extend it. Send me what you have through Fiverr and I will tell you honestly whether building on it makes sense.',
      },
      {
        question: 'What do you need from me to start?',
        answer:
          'A clear description of who uses the app and what they need to do in it. Logos, text and any existing accounts or tools it should connect to come after we agree the scope.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['free-tech-stack-one-person-business', 'self-hosting-beginners-cloud-vps-guide'],
  },
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'small-business-website',
    metaTitle: 'Small Business Website Built to Bring Calls — From $300',
    metaDescription:
      'A small business website that loads fast, explains your services clearly and turns local visitors into calls and bookings. Next.js builds from $300.',
    headline: 'Your customers check your website before they call. What does it tell them?',
    subhead:
      'A small business website has to do three things: load instantly on a phone, explain your services in plain words, and make calling or booking effortless. I build exactly that in Next.js.',
    problemHeading: 'The website problems that cost small businesses customers',
    problem: [
      'A dated site, a DIY builder page that loads slowly, or no site at all — each one quietly tells a ready-to-buy visitor to try the next business on the list. Most people will never tell you; they just call someone else.',
      'The other trap is the opposite: an over-built site with animations and pages nobody asked for, that the owner cannot update and quietly stops touching.',
    ],
    deliverables: [
      'A fast Next.js website covering your services, area and contact paths',
      'Click-to-call and contact/booking paths that work properly on phones',
      'Pages structured so Google can understand what you do and where you do it',
      'A site you can actually update, handed over with the basics explained',
    ],
    faqs: [
      {
        question: 'I already have a website. Can you rebuild it?',
        answer:
          'Yes — rebuilds are most of what this gig is for. Your content and pages come across; the slow, dated machinery underneath gets replaced.',
      },
      {
        question: 'Will the site work on phones?',
        answer:
          'It is designed phone-first, because that is where most of your visitors are. Every page is checked on real mobile layouts, not just shrunk from the desktop version.',
      },
      {
        question: 'Can I update the site myself afterwards?',
        answer:
          'That is the goal. You get a handover with the essentials explained, and if you would rather not touch it, you can always come back through Fiverr for updates.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['local-seo-map-pack-mastery-guide', 'how-to-start-a-blog-that-makes-money'],
  },
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'portfolio-website',
    metaTitle: 'Portfolio Website That Makes Your Work Look Serious — From $300',
    metaDescription:
      'Your work is good; your portfolio should prove it in ten seconds. A fast, clean Next.js portfolio website that presents your projects properly. From $300.',
    headline: 'Good work in a weak portfolio reads as average work.',
    subhead:
      'Clients and employers judge the container as much as the contents. I build portfolio websites that present your projects cleanly, load instantly, and make contacting you the obvious next step.',
    problemHeading: 'Why talented people lose work to weaker portfolios',
    problem: [
      'A PDF, a cluttered social profile, or a free template site with stock photos — each one undersells work that deserves better. The visitor cannot tell what you did, for whom, or how to hire you, so they move on to someone whose presentation made the decision easy.',
      'A real portfolio fixes the framing: your best projects up front, each one presented with its story, and one clear way to start a conversation.',
    ],
    deliverables: [
      'A Next.js portfolio site structured around your strongest projects',
      'Project pages that show the work, the problem and your role — not just screenshots',
      'Fast image handling so visual work loads quickly instead of stuttering in',
      'A contact path that is impossible to miss and easy to use',
    ],
    faqs: [
      {
        question: 'How many projects can I show?',
        answer:
          'As many as make sense — though most portfolios land harder with the strongest work first. We will structure the site so adding new projects later is straightforward.',
      },
      {
        question: 'I do not have a logo or brand design. Is that a problem?',
        answer:
          'No. A clean, consistent presentation matters more than a logo. The site will use a tidy visual system that makes the work itself the brand.',
      },
      {
        question: 'Can the site include a blog or articles?',
        answer:
          'Yes — writing about your work is one of the best ways to get found. Say the word when you order and the structure can include it.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['free-blog-graphics-and-photography-guide', 'overcome-imposter-syndrome-creators'],
  },
];

const NEXTJS_FUNNELS_B: FiverrFunnel[] = [
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'saas-landing-page',
    metaTitle: 'SaaS Landing Page Built in Next.js — From $300',
    metaDescription:
      'A SaaS landing page that explains the product in one screen and turns visitors into trials. Built in Next.js for speed. Packages from $300 on Fiverr.',
    headline: 'Your SaaS is good. Your landing page is underselling it.',
    subhead:
      'SaaS buyers decide in one screen: what is it, who is it for, what does it cost to try. I build Next.js landing pages for software products that answer all three before the scroll.',
    problemHeading: 'Why SaaS landing pages lose trial signups',
    problem: [
      'Feature lists written for the founder instead of the buyer, a hero that could belong to any tool in the category, and a free-trial button buried under three screens of screenshots. The product might be excellent — the page never gives it the chance to prove it.',
      'A converting SaaS page is an argument in order: the painful problem, the outcome your product creates, the proof, the price of trying (zero), and the button — repeated at every point where doubt shows up.',
    ],
    deliverables: [
      'A Next.js landing page structured around the free-trial or demo signup',
      'Hero, outcomes, features, social-proof slots, pricing teaser and FAQ sections',
      'Analytics-friendly structure so you can see where visitors drop off',
      'Speed as a feature: fast loads that keep impatient evaluators on the page',
    ],
    faqs: [
      {
        question: 'Can you match my product\u2019s existing branding?',
        answer:
          'Yes — send your logo, colors and product screenshots and the page will look like it shipped with the product, not beside it.',
      },
      {
        question: 'Do you connect the page to my signup flow?',
        answer:
          'The buttons and forms point wherever your trial or app signup lives. Just share the destination when you order.',
      },
      {
        question: 'What if I also need pricing or feature pages?',
        answer:
          'That is exactly what the larger tiers are for — a landing page plus the supporting pages a buyer checks before committing. The SaaS gig on this page covers full marketing sites too.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['saas-affiliate-marketing-recurring-commissions-guide', 'build-automated-affiliate-email-funnel'],
  },
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'ecommerce-storefront-frontend',
    metaTitle: 'Custom Ecommerce Storefront Frontend — Next.js, From $300',
    metaDescription:
      'A fast, custom storefront front-end in Next.js that makes your products look worth their price and checkout feel effortless. Builds from $300 on Fiverr.',
    headline: 'Your products deserve a storefront that does not feel like a template.',
    subhead:
      'Shoppers judge a store by its speed and its polish before they judge the products. I build custom Next.js storefront front-ends that load fast and make buying feel safe and simple.',
    problemHeading: 'Where template storefronts lose sales',
    problem: [
      'Slow category pages, product photos that take seconds to appear, and a checkout journey interrupted by popups and clutter — every friction point shaves off buyers who were already interested.',
      'A custom front-end fixes the experience layer: fast browsing, product pages that answer questions before they become doubts, and a clean path from landing to checkout.',
    ],
    deliverables: [
      'A custom Next.js storefront front-end designed around your products',
      'Fast category and product pages with properly optimized imagery',
      'Clear product-page structure: benefits, details, proof and one obvious buy path',
      'A front-end built to connect to your existing commerce backend or platform',
    ],
    faqs: [
      {
        question: 'Does this replace my Shopify or WooCommerce store?',
        answer:
          'Not necessarily — a custom front-end can sit in front of the platform you already sell on, keeping your products, orders and payments where they are while upgrading what shoppers see. Tell me your setup on Fiverr and I will confirm the right approach before you order.',
      },
      {
        question: 'Can you migrate my existing products?',
        answer:
          'Product content moves as part of the build when it is part of the agreed scope — we will pin down the catalog size in messages before you pick a tier.',
      },
      {
        question: 'Will it work on phones?',
        answer:
          'Most store traffic is mobile, so the storefront is designed phone-first and checked on real mobile layouts at every step.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['how-to-sell-on-gumroad-beginners-guide', 'how-to-price-a-digital-product'],
  },
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'website-redesign',
    metaTitle: 'Website Redesign in Next.js — Modern, Fast, From $300',
    metaDescription:
      'Your website looks like the year it was built. Get a modern Next.js redesign that keeps your content and rankings while fixing the look and speed. From $300.',
    headline: 'Your website still works. It just looks like 2016.',
    subhead:
      'Visitors decide whether your business is current within seconds of landing. I redesign dated websites in Next.js — modern look, fast loads, your content and search presence intact.',
    problemHeading: 'What an outdated website silently says about you',
    problem: [
      'A dated design tells a visitor the business behind it might be dated too — or gone. Small text, broken mobile layouts and slow pages finish the impression. Meanwhile the content you have built up over years is genuinely valuable and worth keeping.',
      'A redesign done right keeps the equity — your pages, your words, your rankings — and replaces everything the visitor actually experiences.',
    ],
    deliverables: [
      'A full visual redesign of your site, rebuilt in Next.js',
      'Your existing content and pages carried across and reorganized where it helps',
      'Modern, mobile-first layouts that make the business look current',
      'URL structure preserved wherever possible to protect your search rankings',
    ],
    faqs: [
      {
        question: 'Will a redesign hurt my Google rankings?',
        answer:
          'Protecting them is part of the job: URLs stay the same wherever possible and content carries across. A faster, better-structured site is normally a ranking positive, not a risk.',
      },
      {
        question: 'Do I need new text and photos?',
        answer:
          'Not unless you want them. Most redesigns reuse your existing content with better structure and presentation. If some pages are weak, I will flag them honestly.',
      },
      {
        question: 'How different will it look?',
        answer:
          'As different as you want within the package scope — from a clean refresh of the same structure to a ground-up new look. We agree the direction in Fiverr messages before the build starts.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['blog-layout-ux-reader-retention', 'diy-seo-audit-1-hour-guide'],
  },
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'startup-mvp',
    metaTitle: 'MVP Website & Web App for Your Startup Idea — From $300',
    metaDescription:
      'Test your idea with a real MVP instead of a pitch deck: a working Next.js website or web app your first users can actually try. Builds from $300 on Fiverr.',
    headline: 'Stop describing the idea. Put a working version in front of people.',
    subhead:
      'An MVP is the smallest real version of your product — enough for actual users to try it and tell you the truth. I build MVPs in Next.js and React, scoped tight so you learn fast.',
    problemHeading: 'Why ideas die in the planning stage',
    problem: [
      'Most startup ideas do not fail — they stall. Months of planning, feature lists that grow weekly, and nothing a real user can touch. Opinions in a meeting are free; behavior from real users is the only data that matters.',
      'A scoped MVP cuts through it: the core flow, working end to end, in front of the people whose reaction decides what deserves building next.',
    ],
    deliverables: [
      'A working MVP website or web app covering your core flow end to end',
      'Scope pinned down together first — the smallest version that tests the idea',
      'Built on Next.js and React, so the MVP can grow into the real product',
      'A handover that explains what you have and what the sensible next steps are',
    ],
    faqs: [
      {
        question: 'How do we decide what goes in the MVP?',
        answer:
          'We start from the one action your user must be able to complete. Everything that does not serve that action waits for version two — that discipline is what keeps an MVP fast and affordable.',
      },
      {
        question: 'I am not technical. Can I still do this?',
        answer:
          'Yes. You bring the idea and the knowledge of your customer; I handle the build and explain decisions in plain language as we go.',
      },
      {
        question: 'What if the MVP needs to become the full product?',
        answer:
          'That is the plan worth having. Because it is built on a real framework instead of a throwaway prototype tool, the full product can grow from the same codebase.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['validate-a-business-idea', 'online-business-first-year-plan'],
  },
  {
    gigSlug: 'nextjs-website',
    angleSlug: 'landing-page-that-converts',
    metaTitle: 'Landing Page That Converts — Next.js Build, From $300',
    metaDescription:
      'Traffic is not your problem — the page is. Get a focused, fast Next.js landing page built around one offer and one action. Landing pages from $300.',
    headline: 'You do not have a traffic problem. You have a page problem.',
    subhead:
      'Sending more visitors to a page that does not convert just wastes the traffic. I build single-purpose landing pages in Next.js where every section exists to move one visitor to one action.',
    problemHeading: 'Why your current page is not converting',
    problem: [
      'Most landing pages are brochures: five offers, nine links, a hero that describes the company instead of the visitor\u2019s problem. Faced with everything, visitors choose nothing — and the click you paid or worked for evaporates.',
      'A converting page is the opposite discipline: one audience, one offer, one action, with objections answered in the order they occur to a skeptical reader.',
    ],
    deliverables: [
      'A single-purpose Next.js landing page built around your offer and one CTA',
      'Structure that follows the reader\u2019s doubts: problem, outcome, proof, offer, FAQ',
      'Fast loads on mobile, where most ad and social clicks actually land',
      'Form or checkout wiring to the tools you already use',
    ],
    faqs: [
      {
        question: 'What do you need from me?',
        answer:
          'The offer, the audience, and where the visitor should end up — a form, a checkout, a booking page. If the offer itself is fuzzy, the page cannot fix that; we will sharpen it in messages first.',
      },
      {
        question: 'Can you match a campaign I am already running?',
        answer:
          'Yes — the page should continue the promise your ad, post or email made. Send me the campaign and the page will pick up exactly where it left off.',
      },
      {
        question: 'Will you guarantee a conversion rate?',
        answer:
          'No — and you should distrust anyone who does. What I guarantee is the discipline: a fast page, one clear action, and every common objection answered on the page.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['write-buyers-guides-that-convert', 'build-automated-affiliate-email-funnel'],
  },
];

// ─── SaaS funnels ───────────────────────────────────────────────────────────

const SAAS_FUNNELS: FiverrFunnel[] = [
  {
    gigSlug: 'saas-website',
    angleSlug: 'saas-landing-page',
    metaTitle: 'SaaS Landing Page That Converts Signups — From $200',
    metaDescription:
      'Your SaaS landing page should sell trials, not describe features. Get a conversion-focused SaaS landing page designed and built for you. From $200.',
    headline: 'Features do not sell SaaS. Outcomes do.',
    subhead:
      'Your landing page is your hardest-working salesperson, and most SaaS pages brief it wrong. I build SaaS landing pages structured around the trial signup: the problem, the outcome, the proof, the button.',
    problemHeading: 'The landing page mistakes that stall SaaS growth',
    problem: [
      'A hero that names the category ("Project management, reimagined"), a feature grid only the founder finds exciting, and pricing hidden three clicks deep. Visitors leave not because the product is wrong, but because the page never connected it to their problem.',
      'The pages that convert read like an argument the buyer is already having in their head — and answer it in order, ending at a trial that feels low-risk.',
    ],
    deliverables: [
      'A SaaS landing page designed and built around trial or demo signups',
      'Outcome-led hero and section flow, with proof placed where doubt appears',
      'Pricing and FAQ sections that handle objections instead of dodging them',
      'Fast, clean build you can keep editing as the product evolves',
    ],
    faqs: [
      {
        question: 'Do you work from my existing copy or write new copy?',
        answer:
          'Either. If you have copy, I will structure and build around it; if you have bullet points and a product, I will shape them into page copy with you approving the direction.',
      },
      {
        question: 'Can the page connect to my app\u2019s signup?',
        answer:
          'Yes — every call to action points at your real signup or demo flow. Share the links when you order and the page is built around them.',
      },
      {
        question: 'What if I need more than the landing page?',
        answer:
          'The larger packages cover the supporting set — pricing, features and marketing pages — so the whole site tells one consistent story.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['saas-affiliate-marketing-recurring-commissions-guide', 'validate-a-business-idea'],
  },
  {
    gigSlug: 'saas-website',
    angleSlug: 'waitlist-page',
    metaTitle: 'Waitlist Page for Your Launch — Built From $200',
    metaDescription:
      'Building in public or launching soon? A focused waitlist page turns interest into an email list you own before launch day. Waitlist pages built from $200.',
    headline: 'Launch day is too late to start collecting emails.',
    subhead:
      'Every week before launch that you are not collecting interested emails is an audience you will have to buy back later. I build waitlist pages that turn "coming soon" into a growing list.',
    problemHeading: 'Why "coming soon" pages waste your launch',
    problem: [
      'A bare "coming soon" with a logo collects nothing and teaches you nothing. Meanwhile every mention, post and conversation about your product sends curious people to a page that gives them nothing to do.',
      'A real waitlist page makes the promise concrete — what is coming, who it is for, why it is worth an email address — and gives visitors a reason to share it, not just join it.',
    ],
    deliverables: [
      'A focused waitlist page with one job: the email signup',
      'Copy structure that makes the upcoming product feel real and worth waiting for',
      'Form wiring to your email tool so the list is yours from day one',
      'A page fast and clean enough to link from every post, bio and pitch',
    ],
    faqs: [
      {
        question: 'Which email tools can the form connect to?',
        answer:
          'Whichever you already use — the form is wired to your provider so signups land in your list, tagged as waitlist members if your tool supports it.',
      },
      {
        question: 'Can the page become my real landing page later?',
        answer:
          'Yes — a good waitlist page is the seed of the launch page. The structure carries over, so the work is not thrown away on launch day.',
      },
      {
        question: 'Should the page show a launch date?',
        answer:
          'Only if the date is real. A vague "launching soon" with a strong promise converts better than a deadline you end up moving.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['build-automated-affiliate-email-funnel', 'how-to-start-a-paid-newsletter'],
  },
  {
    gigSlug: 'saas-website',
    angleSlug: 'onboarding-flow-pages',
    metaTitle: 'SaaS Onboarding Flow Pages That Activate Users — From $200',
    metaDescription:
      'Signups that never activate are wasted signups. Get onboarding flow pages that walk new users to their first win inside your product. Built from $200.',
    headline: 'A signup is not a customer. Activation is where customers are made.',
    subhead:
      'Most SaaS products lose people in the first ten minutes — a blank dashboard, no guidance, no early win. I build the onboarding pages and flow screens that walk a new user to value before doubt sets in.',
    problemHeading: 'Where new users quietly disappear',
    problem: [
      'The trial starts, the user lands on an empty interface, and nothing tells them what to do first. They intend to come back and figure it out; almost none of them do. The product gets blamed, but the onboarding did the damage.',
      'Good onboarding is a path, not a tour: one clear first action, progress the user can see, and the product\u2019s core value experienced in minutes — with empty states that teach instead of stare.',
    ],
    deliverables: [
      'Onboarding flow pages designed around your product\u2019s first-win moment',
      'Welcome, setup and empty-state screens that guide instead of abandon',
      'Progress and checklist patterns that make finishing feel inevitable',
      'Flows built to match your product\u2019s existing look and branding',
    ],
    faqs: [
      {
        question: 'Do you need access to my product?',
        answer:
          'Screenshots or a walkthrough are usually enough to design the flow pages. We will agree exactly what you hand over in Fiverr messages before work starts.',
      },
      {
        question: 'Can you work with my existing design?',
        answer:
          'Yes — onboarding should feel like the same product, not a bolted-on extra. I will match your existing interface style.',
      },
      {
        question: 'What if my product is still being built?',
        answer:
          'Even better timing. Designing the onboarding path early shapes the product itself — you will find gaps in the flow before your users do.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['productized-services-guide', 'online-business-first-year-plan'],
  },
  {
    gigSlug: 'saas-website',
    angleSlug: 'pricing-page',
    metaTitle: 'SaaS Pricing Page Design & Build — From $200',
    metaDescription:
      'Your pricing page is where buyers decide. Get a clear, honest pricing page that makes the right plan obvious and the upgrade painless. Built from $200.',
    headline: 'Nobody ever lost a sale because pricing was too clear.',
    subhead:
      'The pricing page is the highest-intent page on your site — and the one most often designed to confuse. I build pricing pages that make each plan\u2019s value obvious and the choice feel easy.',
    problemHeading: 'How pricing pages talk buyers out of buying',
    problem: [
      'Feature matrices with forty rows, tiers that differ by riddles, and the one question every buyer has — "which one is for someone like me?" — left unanswered. Confusion does not make people choose the middle plan; it makes them leave.',
      'A pricing page that converts leads with the outcome of each tier, highlights the plan most buyers should take, and answers the money questions (billing, switching, cancelling) before they become support tickets.',
    ],
    deliverables: [
      'A pricing page designed and built around your plan structure',
      'Tier presentation that makes the recommended plan obvious without tricks',
      'Comparison and FAQ sections that answer billing and switching questions',
      'Buy and upgrade buttons wired to your real checkout or signup flow',
    ],
    faqs: [
      {
        question: 'Can you help me structure the plans themselves?',
        answer:
          'I can flag confusing structure and suggest clearer packaging based on what buyers need to understand — the final pricing decisions stay yours, as they should.',
      },
      {
        question: 'Do you add fake urgency or dark patterns?',
        answer:
          'No. No countdown timers on nothing, no pre-ticked upsells. Clear pricing converts better over time because it does not train buyers to distrust you.',
      },
      {
        question: 'Can the page support monthly/annual toggling?',
        answer:
          'Yes, if your plans have both — the toggle and both price sets can be built into the page design.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['how-to-price-a-digital-product', 'write-buyers-guides-that-convert'],
  },
  {
    gigSlug: 'saas-website',
    angleSlug: 'dashboard-web-app',
    metaTitle: 'Dashboard Web App Build — Clean, Fast, From $200',
    metaDescription:
      'A dashboard your users can actually read at a glance. I design and build clean, fast dashboard web app interfaces for SaaS products. Builds from $200.',
    headline: 'A dashboard should answer questions, not create them.',
    subhead:
      'Users open a dashboard to see "how is it going?" in five seconds. I design and build dashboard interfaces that surface the numbers that matter, clearly, without the clutter that buries them.',
    problemHeading: 'Why most dashboards fail the five-second test',
    problem: [
      'Every metric the database can produce, dumped on one screen. Twelve charts competing for attention, none of them labelled with what a user should do about them. The data is all there; the understanding is not.',
      'A working dashboard is an act of editing: the few numbers that drive decisions up front, detail one click away, and a layout that stays readable on a laptop and a phone.',
    ],
    deliverables: [
      'A dashboard interface designed around your key numbers',
      'Clean data presentation: cards, tables and charts that read at a glance',
      'Responsive layout that survives real screen sizes, not just the demo one',
      'Structure that can grow — new sections slot in without a redesign',
    ],
    faqs: [
      {
        question: 'Do you connect the dashboard to my data?',
        answer:
          'The scope depends on your setup — the interface and the data wiring are agreed in Fiverr messages before you order, so there are no surprises about what is included.',
      },
      {
        question: 'Can you redesign an existing dashboard?',
        answer:
          'Yes — if your current dashboard works but reads badly, a redesign of the interface layer is often the fastest win.',
      },
      {
        question: 'What do you need from me?',
        answer:
          'The list of numbers your users actually check, and access or screenshots of the current product. We rank them together; that ranking is the design.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['free-tech-stack-one-person-business', 'ai-tools-one-person-business'],
  },
];

const SAAS_FUNNELS_B: FiverrFunnel[] = [
  {
    gigSlug: 'saas-website',
    angleSlug: 'ai-tool-website',
    metaTitle: 'Website for Your AI Tool — Landing Page From $200',
    metaDescription:
      'You built an AI tool; now it needs a website that explains it in plain words and turns curious visitors into users. AI tool websites built from $200.',
    headline: 'Nobody buys an AI tool they cannot understand in ten seconds.',
    subhead:
      'AI products have a special problem: the technology is impressive and the explanation usually is not. I build websites for AI tools that translate capability into plain outcomes a buyer can picture using.',
    problemHeading: 'The AI website trap: impressive tech, unclear product',
    problem: [
      '"Powered by advanced machine learning" tells a visitor nothing about their Tuesday afternoon. AI sites drown in model names and buzzwords while the only question that matters — what does this do for me, concretely? — goes unanswered.',
      'The tools that win explain themselves like a good demo: the input, the output, the time saved, shown in that order — with the AI as the engine, not the headline.',
    ],
    deliverables: [
      'A website for your AI tool written around concrete before/after outcomes',
      'Sections that show the input and the result, not just describe the model',
      'Signup or waitlist wiring to the flow you already run',
      'Fast, credible design that makes a new tool feel established',
    ],
    faqs: [
      {
        question: 'My tool is very technical. Can you still explain it simply?',
        answer:
          'That translation is the job. You explain it to me like an expert; the page explains it to your buyer like a result.',
      },
      {
        question: 'Can the site include examples or a demo section?',
        answer:
          'Yes — real examples of input and output are the strongest section an AI tool page can have. Send your best examples and they get presented properly.',
      },
      {
        question: 'What if the product is not launched yet?',
        answer:
          'Then the site\u2019s job is the waitlist, and it will be built for that — promise, proof of progress, and an email form wired to your list.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['best-ai-tools-for-online-business', 'build-custom-gpt-ai-assistant-for-blog'],
  },
  {
    gigSlug: 'saas-website',
    angleSlug: 'subscription-site',
    metaTitle: 'Subscription Website & Membership Pages — From $200',
    metaDescription:
      'Paid newsletter, membership or subscription product? Get the sales and signup pages that explain the value and make joining feel easy. Built from $200.',
    headline: 'People subscribe to outcomes they can picture, not to "content".',
    subhead:
      'A subscription lives or dies on whether a stranger can picture next month\u2019s value today. I build the pages for subscription products — newsletters, memberships, communities — that make the recurring value concrete.',
    problemHeading: 'Why subscription offers are hard to sell',
    problem: [
      'A one-time purchase is a single decision; a subscription is a decision buyers re-make every month in their head. Vague promises ("exclusive content", "join the community") give them nothing to weigh against the monthly charge, so they postpone — forever.',
      'The pages that convert name the recurring deliverable precisely: what arrives, how often, who it has helped them become — and make cancelling sound as un-scary as joining.',
    ],
    deliverables: [
      'Sales and signup pages built for a recurring offer',
      'Structure that makes the monthly value concrete and specific',
      'Pricing presentation with billing questions answered up front',
      'Signup buttons wired to your existing subscription platform',
    ],
    faqs: [
      {
        question: 'Which platforms can the pages point to?',
        answer:
          'Whichever runs your subscription — the pages are the front door; the checkout stays on the platform you already use. Share it when you order.',
      },
      {
        question: 'Can you include a free-tier or trial angle?',
        answer:
          'If your offer has one, yes — a low-risk first step is often the strongest element on the page, and it will be structured in properly.',
      },
      {
        question: 'Do you write the sales copy?',
        answer:
          'I shape and polish it from your material — what members get, how often, and who it is for. You approve the direction before the build is finished.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['how-to-start-a-paid-newsletter', 'how-to-price-a-digital-product'],
  },
  {
    gigSlug: 'saas-website',
    angleSlug: 'admin-panel',
    metaTitle: 'Admin Panel Design & Build — Manage Everything, From $200',
    metaDescription:
      'Running your product from database tables and support emails? Get a clean admin panel to manage users, content and orders in one place. From $200.',
    headline: 'You should not need a developer to fix a customer\u2019s account.',
    subhead:
      'Every growing product hits the day where running it means digging through databases and inboxes. I design and build admin panels that put the everyday controls in one clear place.',
    problemHeading: 'The hidden cost of having no admin panel',
    problem: [
      'Refunds, account fixes, content updates, user questions — handled one by one through tools never meant for the job. It works until it does not: one wrong click in a database is a very bad day, and none of it scales past you.',
      'An admin panel turns the recurring tasks into buttons: find the user, see the account, make the change, move on — safely, and in seconds.',
    ],
    deliverables: [
      'An admin panel interface covering your everyday management tasks',
      'User, content and order views designed around how you actually work',
      'Clear, safe layouts for actions that change customer data',
      'Structure that can add new controls as the product grows',
    ],
    faqs: [
      {
        question: 'What tasks should go in the panel?',
        answer:
          'The ones you do weekly. List what you currently handle by hand or by asking a developer, and we scope the panel to exactly that list.',
      },
      {
        question: 'Can you add to an admin panel I already have?',
        answer:
          'Often yes — extending a working panel is usually smarter than replacing it. Send screenshots or details through Fiverr and I will confirm.',
      },
      {
        question: 'Is the panel secure by design?',
        answer:
          'Admin areas are built to sit behind your product\u2019s existing login and permissions — the panel is an interface for authorized people only, and we agree the access setup before building.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['no-code-automation-guide-make-zapier', 'free-tech-stack-one-person-business'],
  },
  {
    gigSlug: 'saas-website',
    angleSlug: 'saas-mvp',
    metaTitle: 'SaaS MVP Website & Product Front-End — From $200',
    metaDescription:
      'Validate your SaaS idea with a real MVP: the landing page, signup and core product front-end your first users can actually use. Built from $200.',
    headline: 'Your SaaS idea deserves a test, not another year of planning.',
    subhead:
      'An MVP front-end is the smallest version of your product that real users can sign up for and use. I build SaaS MVPs scoped to the core promise, so you learn from behavior instead of opinions.',
    problemHeading: 'Why SaaS ideas stall before the first user',
    problem: [
      'The plan grows: dashboards, integrations, billing tiers, an app someday. Meanwhile there is nothing a user can touch, and every assumption the business rests on stays untested. The graveyard of SaaS is full of products that were almost ready to show someone.',
      'A disciplined MVP inverts the order: the landing page, the signup, and the one core flow — live, in front of the people who will tell you the truth with their behavior.',
    ],
    deliverables: [
      'Landing page plus signup flow for your SaaS MVP',
      'The core product front-end your first users will actually use',
      'Scope agreed up front: the smallest build that tests the idea',
      'A foundation the real product can grow from, not a throwaway mockup',
    ],
    faqs: [
      {
        question: 'How is this different from the Next.js MVP gig?',
        answer:
          'This gig is the SaaS-specialist route — landing, pricing and product front-end shaped for subscription software. The Next.js gig covers general websites and apps. Either way you are ordering from the same person; pick the framing that matches your project.',
      },
      {
        question: 'What counts as "core flow"?',
        answer:
          'The single path a user must complete to get the product\u2019s main value. Everything else is version two, and writing that down together is step one.',
      },
      {
        question: 'Can the MVP take real signups?',
        answer:
          'Yes — real signups and real users are the entire point. The build is a working front-end, not a picture of one.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['validate-a-business-idea', 'online-business-first-year-plan'],
  },
  {
    gigSlug: 'saas-website',
    angleSlug: 'conversion-marketing-site',
    metaTitle: 'Conversion-Focused SaaS Marketing Site — From $200',
    metaDescription:
      'Your product site gets visitors but not signups? A conversion-focused marketing site rebuild: every page pulling toward the trial. Sites from $200.',
    headline: 'Traffic without signups is just expensive applause.',
    subhead:
      'If people visit your SaaS site and leave, the product is rarely the whole story — the marketing site is failing to make the argument. I rebuild SaaS marketing sites where every page has a job and the job is the signup.',
    problemHeading: 'Diagnosing a marketing site that does not convert',
    problem: [
      'The symptoms are familiar: decent traffic, thin signups, and a site that reads like a brochure — features in the order the team built them, calls to action that appear once and apologize. Visitors are not unconvinced; they are unaddressed.',
      'The rebuild treats the site as a funnel: homepage as argument, feature pages as answers to specific searches, pricing as the close — each page handing the visitor to the next step instead of a dead end.',
    ],
    deliverables: [
      'A marketing site rebuild structured as one connected argument',
      'Homepage, feature and pricing pages each built around the trial signup',
      'Internal linking that moves visitors forward instead of letting them wander off',
      'Copy structure tightened page by page — outcome first, features as evidence',
    ],
    faqs: [
      {
        question: 'Do you audit the current site first?',
        answer:
          'The rebuild starts from what you have: send your current site and analytics access if you have it, and the weakest pages get the most attention.',
      },
      {
        question: 'Will this change my branding?',
        answer:
          'Only if you want it to. Conversion structure and visual identity are separate decisions — most rebuilds keep the brand and fix the argument.',
      },
      {
        question: 'Can you promise more signups?',
        answer:
          'No honest builder can promise a number. What I can promise is the removal of the known conversion killers: unclear heroes, buried CTAs, unanswered objections and slow pages.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['write-buyers-guides-that-convert', 'saas-affiliate-marketing-recurring-commissions-guide'],
  },
];

// ─── Social media funnels ───────────────────────────────────────────────────

const SOCIAL_FUNNELS: FiverrFunnel[] = [
  {
    gigSlug: 'social-media-manager',
    angleSlug: 'daily-posts-service',
    metaTitle: 'Daily Social Media Posts Done For You — From $100/mo',
    metaDescription:
      'Your profiles go quiet every time you get busy. Get daily social media posts planned and posted for you, in your voice. Management packages from $100.',
    headline: 'Your social profiles should not go quiet every time business gets busy.',
    subhead:
      'Consistency is the whole game on social media — and the first thing sacrificed when real work arrives. I plan and post daily content for your channels so the rhythm never depends on your free time.',
    problemHeading: 'The feast-or-famine posting problem',
    problem: [
      'You post three times in an inspired week, then nothing for a month while the business needs you. The algorithm cools, followers forget, and every restart feels like starting from zero — because it nearly is.',
      'The businesses that grow on social are rarely the most talented posters. They are the ones still posting in week twelve. A managed service makes that consistency automatic instead of motivational.',
    ],
    deliverables: [
      'Daily posts planned ahead for your channels, in your voice',
      'Captions and formats matched to each platform, not copy-pasted across all of them',
      'A posting rhythm that survives your busy weeks',
      'Content you can review before it represents your business',
    ],
    faqs: [
      {
        question: 'Which platforms do you cover?',
        answer:
          'The channels your customers actually use — we agree the set (for example Instagram, Facebook, TikTok or YouTube Shorts) when you order, and the content is adapted per platform.',
      },
      {
        question: 'Will it sound like me?',
        answer:
          'That is the point of the setup questions and your existing posts: the content is built from your offers, your topics and your way of talking — not generic motivational filler.',
      },
      {
        question: 'Do I approve posts before they go out?',
        answer:
          'You see the content before it represents your business. The review rhythm is agreed up front so approving never becomes a second job.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['repurpose-blog-posts-social-media', 'annual-blog-content-calendar-guide'],
  },
  {
    gigSlug: 'social-media-manager',
    angleSlug: 'faceless-shorts-service',
    metaTitle: 'Faceless Shorts Service — Videos Without Being on Camera, From $100',
    metaDescription:
      'Want short-form video growth without filming yourself? A faceless Shorts service: scripted, voiced, captioned videos posted for your channel. From $100.',
    headline: 'You do not need to be on camera to grow with short video.',
    subhead:
      'Faceless Shorts — scripted, voiced and captioned videos built around your topic — let a camera-shy owner get the reach of short-form video. I run the whole pipeline for your channel.',
    problemHeading: 'Why "just film yourself" is bad advice for most owners',
    problem: [
      'The standard advice assumes you have time, a quiet room, and a desire to perform on camera. Most business owners have none of the three, so the channel never starts — while competitors with worse offers collect the views.',
      'Faceless formats remove the blocker: strong hooks, clear narration, captions for silent scrollers, and a topic angle viewers actually finish. The face was never the point; the idea is.',
    ],
    deliverables: [
      'Faceless Shorts produced for your channel or business topic',
      'Hooks and scripts written for the first two seconds, not the last',
      'Captions on every video for the majority who scroll on mute',
      'A steady posting schedule so the channel compounds instead of sputtering',
    ],
    faqs: [
      {
        question: 'What topics work as faceless Shorts?',
        answer:
          'Almost any niche with questions to answer: tips, mistakes, comparisons, mini-stories, product demos. If your customers ask you things, those questions are your content list.',
      },
      {
        question: 'Do the videos use AI voices?',
        answer:
          'They can — modern AI narration is the standard faceless route, and it is disclosed where platforms require it. The script and structure are what make a Short work; the voice just delivers them.',
      },
      {
        question: 'Which platforms do the Shorts go to?',
        answer:
          'YouTube Shorts, TikTok, Instagram and Facebook Reels all run on the same vertical format — we agree your channels when you order.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['best-text-to-speech-for-faceless-youtube', 'youtube-shorts-for-beginners-first-30-days'],
  },
  {
    gigSlug: 'social-media-manager',
    angleSlug: 'tiktok-content-manager',
    metaTitle: 'TikTok Content Manager — Post Daily Without Living in the App, From $100',
    metaDescription:
      'TikTok rewards daily presence and punishes absence. Get a content manager who plans and posts your TikTok content so you never miss the rhythm. From $100.',
    headline: 'TikTok is a daily habit. Yours keeps slipping.',
    subhead:
      'The app rewards accounts that show up constantly and forgets the ones that post in bursts. I manage your TikTok content end to end — ideas, production and posting — so the habit holds.',
    problemHeading: 'Why business TikToks die by week three',
    problem: [
      'Week one: five videos, real effort. Week three: the business needed you, the ideas ran dry, and the account went silent — right when the algorithm was starting to test your content with wider audiences.',
      'The other failure is copying trends that do not fit the business. Views from the wrong audience feel like progress and convert like nothing.',
    ],
    deliverables: [
      'A TikTok content plan built around your business and buyers',
      'Videos produced and posted on a consistent schedule',
      'Hooks and formats adapted from what works in your niche — not random trends',
      'Captions and calls to action that point somewhere useful: your offer, your site, your shop',
    ],
    faqs: [
      {
        question: 'Do I have to appear in the videos?',
        answer:
          'No — faceless formats are fully workable on TikTok. If you do want to appear sometimes, the plan can mix both; the schedule will not depend on your camera days.',
      },
      {
        question: 'How many videos per week?',
        answer:
          'That depends on the package tier you pick on the gig page — the tiers spell out the volume. Consistency at a sustainable volume beats a burst you cannot maintain.',
      },
      {
        question: 'Can the same content go to other platforms?',
        answer:
          'Yes — vertical video travels well to Shorts and Reels, and cross-posting is part of how I run my own channels. We will set the platform list when you order.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['youtube-shorts-for-beginners-first-30-days', 'repurpose-blog-posts-social-media'],
  },
  {
    gigSlug: 'social-media-manager',
    angleSlug: 'instagram-manager',
    metaTitle: 'Instagram Manager for Your Business — Posts & Reels, From $100',
    metaDescription:
      'Your Instagram is your shop window and it has gone dusty. Get an Instagram manager for planned posts, Reels and captions in your voice. From $100.',
    headline: 'Customers check your Instagram before they check your prices.',
    subhead:
      'For a lot of buyers, your Instagram profile is the business. A feed that stopped in March says the lights might be off. I manage Instagram posting so your window always looks open for business.',
    problemHeading: 'What a stale Instagram profile costs you',
    problem: [
      'A potential customer hears about you, opens Instagram, and finds four posts from last season and a link that goes nowhere. Nothing is technically wrong — the impression does the damage quietly.',
      'Meanwhile the fix is unglamorous: a steady feed of relevant posts and Reels, captions that sound like a person, and a profile that routes people to the offer. It just has to actually happen, every week.',
    ],
    deliverables: [
      'Planned Instagram posts and Reels on a consistent schedule',
      'Captions written in your voice with calls to action that fit your business',
      'Content built from your products, services and customer questions',
      'A profile presence that looks active to every customer who checks',
    ],
    faqs: [
      {
        question: 'Do you need my Instagram password?',
        answer:
          'No — never share your password with anyone, including me. Access arrangements are made the safe, official way and agreed in Fiverr messages before anything starts.',
      },
      {
        question: 'Can you use my existing photos and videos?',
        answer:
          'Absolutely — your real material is the best starting point. Send what you have and the plan builds around it, with produced content filling the gaps.',
      },
      {
        question: 'Will you reply to comments and DMs?',
        answer:
          'The gig is content management — posting and captions. Customer conversations stay with you, since nobody should answer your customers\u2019 questions but you or your team.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['pinterest-affiliate-marketing-traffic-guide', 'repurpose-blog-posts-social-media'],
  },
  {
    gigSlug: 'social-media-manager',
    angleSlug: 'youtube-shorts-service',
    metaTitle: 'YouTube Shorts Service — Daily Shorts Done For You, From $100',
    metaDescription:
      'Shorts are the fastest way new viewers find a channel. Get a done-for-you YouTube Shorts service: ideas, production and posting handled. From $100.',
    headline: 'Your next thousand subscribers are scrolling Shorts right now.',
    subhead:
      'YouTube Shorts is where new audiences discover channels — and where most channels post twice and quit. I run a daily Shorts pipeline for your channel: angles, scripts, production and posting.',
    problemHeading: 'Why channels stall before Shorts can work',
    problem: [
      'Shorts reward volume and patience: the first dozen rarely travel, and most creators quit during exactly that quiet stretch. The channels that break through are the ones still posting when the compounding starts.',
      'There is also a craft to it — the first two seconds decide everything, captions carry the silent majority, and each Short needs a reason to exist beyond "we post on Tuesdays".',
    ],
    deliverables: [
      'A running pipeline of Shorts for your channel\u2019s topic',
      'Hooks engineered for the first two seconds and captions on every video',
      'Titles and descriptions written so each Short can be found, not just scrolled past',
      'Consistent posting that survives the quiet early stretch',
    ],
    faqs: [
      {
        question: 'I run a faceless channel. Does this fit?',
        answer:
          'Perfectly — faceless is my own format. Scripted, voiced, captioned Shorts on a schedule is exactly what this service was built around.',
      },
      {
        question: 'How many Shorts do I get?',
        answer:
          'It depends on the package tier — the gig page lists the volumes. Pick the rhythm you can sustain; consistency beats intensity.',
      },
      {
        question: 'Can Shorts point to my products or long videos?',
        answer:
          'Yes — Shorts can route viewers to your channel\u2019s long-form videos, your site or your offers. We set the destination strategy when you order.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['youtube-shorts-for-beginners-first-30-days', 'youtube-affiliate-marketing-small-channel-guide'],
  },
];

const SOCIAL_FUNNELS_B: FiverrFunnel[] = [
  {
    gigSlug: 'social-media-manager',
    angleSlug: 'content-calendar-service',
    metaTitle: 'Social Media Content Calendar Service — A Month Planned, From $100',
    metaDescription:
      'Stop deciding what to post every morning. Get a social media content calendar planned for your business — topics, hooks and formats mapped out. From $100.',
    headline: '"What should I post today?" is a question with a monthly answer.',
    subhead:
      'Content gets easier the moment it is decided in advance. I build content calendars for your channels: a month of topics, hooks and formats planned around your offers and your audience\u2019s questions.',
    problemHeading: 'Why improvised posting burns people out',
    problem: [
      'Posting from inspiration means every post starts from a blank screen and a negotiation with yourself. Some days you win; most days the business wins and the channel gets nothing. The stress is not the posting — it is the deciding.',
      'A calendar moves the deciding to one focused session. After that, each day is just execution: the topic, the hook and the format are already chosen.',
    ],
    deliverables: [
      'A content calendar mapped to your channels and posting rhythm',
      'Topics drawn from your offers, customer questions and seasonal moments',
      'Hooks and formats specified per post, not just vague topic labels',
      'A plan you can execute yourself — or hand straight back to me to run',
    ],
    faqs: [
      {
        question: 'Is the calendar the plan, or do you also post?',
        answer:
          'Both routes exist: the calendar alone if you like posting yourself, or full management where I produce and post it. The gig tiers on Fiverr spell out which is which.',
      },
      {
        question: 'How far ahead does the calendar run?',
        answer:
          'A month at a time is the practical rhythm — long enough to feel planned, short enough to react to what your audience responds to.',
      },
      {
        question: 'What do you need from me?',
        answer:
          'Your offers, your audience, and any dates that matter to your business. Customer questions you hear every week are gold — send those too.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['annual-blog-content-calendar-guide', 'repurpose-blog-posts-social-media'],
  },
  {
    gigSlug: 'social-media-manager',
    angleSlug: 'small-business-social-media',
    metaTitle: 'Social Media for Small Businesses — Managed From $100/mo',
    metaDescription:
      'Social media management built for small businesses: consistent posts and Shorts that keep you visible to local and online customers. Packages from $100.',
    headline: 'Your customers are on social media. Your business should be too — visibly.',
    subhead:
      'For a small business, social media is not about going viral. It is about being visibly alive and findable when a customer looks. I manage that presence for you, in your voice, on a rhythm that never slips.',
    problemHeading: 'The small business social media trap',
    problem: [
      'You know it matters. You also run the business. So social becomes the thing you do after everything else — which means sporadically, apologetically, and to an audience that has learned not to expect you.',
      'Agencies price this like you are a brand with a marketing department. What a small business actually needs is simpler: steady, relevant, human posting that keeps the window lit.',
    ],
    deliverables: [
      'Consistent posts and Shorts across your main channels',
      'Content built from your real work: products, services, questions, seasons',
      'Captions in your voice with sensible calls to action',
      'A presence that looks active to every customer who checks before buying',
    ],
    faqs: [
      {
        question: 'Which channels should my business be on?',
        answer:
          'The ones your customers use — for most small businesses that is some mix of Facebook, Instagram, TikTok and YouTube Shorts. We pick based on your customers, not on hype.',
      },
      {
        question: 'I have no content or photos. Can we still start?',
        answer:
          'Yes. Produced and faceless formats can carry a channel, and your everyday business generates more material than you think — we will mine it together at setup.',
      },
      {
        question: 'Do you run ads too?',
        answer:
          'This gig is organic content management. Paid ads are a separate decision with separate money, and I will not quietly blend the two.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['local-seo-map-pack-mastery-guide', 'how-to-promote-your-indie-game-for-free'],
  },
  {
    gigSlug: 'social-media-manager',
    angleSlug: 'product-video-posts',
    metaTitle: 'Product Video Posts & Shorts That Show What You Sell — From $100',
    metaDescription:
      'Your product needs to be seen in motion, not just photographed. Get short product video posts and Shorts produced and posted for your store. From $100.',
    headline: 'A photo shows the product. A video sells it.',
    subhead:
      'Short product videos answer the questions photos cannot: how big is it, how does it move, what does it look like in a real hand. I produce and post product Shorts that put your products in motion.',
    problemHeading: 'Why product pages and feeds underperform with photos alone',
    problem: [
      'Static photos leave buyers guessing about scale, texture and use — and guessing buyers do not buy. Meanwhile your feed, filled with the same product shots, gives followers nothing new to stop for.',
      'Short video fixes both: the product demonstrated, compared, unboxed or used, in the formats the platforms push hardest right now.',
    ],
    deliverables: [
      'Short product videos planned around what buyers hesitate about',
      'Hooks that lead with the product\u2019s best moment, not a logo',
      'Captions and on-screen text that answer the obvious questions',
      'Posting across your channels on a consistent schedule',
    ],
    faqs: [
      {
        question: 'Do you need my physical products?',
        answer:
          'Real footage of your actual product is always the strongest material, and we will talk through what you can send or film simply. Where that is not possible, produced formats built from your product photos can carry the channel.',
      },
      {
        question: 'What kinds of products does this suit?',
        answer:
          'Anything that demos better than it photographs: gadgets, tools, games, kits, apparel in motion, digital products shown on screen.',
      },
      {
        question: 'Can videos point to my store?',
        answer:
          'Yes — captions, profiles and pinned comments route viewers to the product page. We set the destination per platform when you order.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['how-to-sell-on-gumroad-beginners-guide', 'how-to-promote-your-indie-game-for-free'],
  },
  {
    gigSlug: 'social-media-manager',
    angleSlug: '30-day-content-pack',
    metaTitle: '30 Days of Social Media Content, Done — Packs From $100',
    metaDescription:
      'One month of social content planned and produced in a single order: a 30-day content pack for your channels so you can post daily without thinking. From $100.',
    headline: 'Thirty days of content, decided and produced in one order.',
    subhead:
      'The 30-day content pack is for owners who want a month of posting handled in one go: topics, hooks, produced posts and Shorts — a full month of "what do I post?" answered at once.',
    problemHeading: 'Why a pack beats good intentions',
    problem: [
      'Good intentions produce a strong week. Then the month happens. A pack removes the daily decision entirely: the content exists, in order, before the month starts — posting becomes a ten-minute task instead of a creative project.',
      'It is also the honest way to test consistency. One full month of daily posting tells you more about what social can do for your business than six scattered months ever will.',
    ],
    deliverables: [
      'A full 30-day run of content planned as one connected calendar',
      'Posts and Shorts produced and ready to publish',
      'A mix of formats — tips, questions, demos, stories — so the month never feels repetitive',
      'Everything organized by day, so posting takes minutes',
    ],
    faqs: [
      {
        question: 'Do you post it for me, or hand it over?',
        answer:
          'Either — the gig tiers cover produced-and-handed-over and fully managed. The Fiverr gig page spells out what each tier includes; pick the level of involvement you want.',
      },
      {
        question: 'Can I reorder next month?',
        answer:
          'Yes — a monthly rhythm is the natural way to run it, and each new pack builds on what last month\u2019s audience responded to.',
      },
      {
        question: 'What if my business changes mid-month?',
        answer:
          'A calendar is a plan, not a contract with the calendar. Timely posts can jump the queue; the pack keeps the baseline covered either way.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['annual-blog-content-calendar-guide', 'write-blog-posts-faster'],
  },
  {
    gigSlug: 'social-media-manager',
    angleSlug: 'personal-brand-manager',
    metaTitle: 'Personal Brand Social Media Manager — From $100/mo',
    metaDescription:
      'Building a personal brand but posting keeps slipping? A manager for your daily posts and Shorts, in your voice, on your topics. Packages from $100.',
    headline: 'A personal brand still needs a posting department. That can be me.',
    subhead:
      'Your name, your voice, your ideas — with the planning, production and posting handled for you. I manage personal brand accounts so the content ships daily while you do the work the brand is about.',
    problemHeading: 'Why personal brands stall even when the ideas are good',
    problem: [
      'The cruel arithmetic of personal brands: the better the work goes, the less time exists to post about it. The audience grows in the gaps between projects and starves during them — exactly backwards.',
      'The other stall is perfectionism: every post feels like a statement, so most never ship. A manager with a calendar turns posting into a system instead of a mood.',
    ],
    deliverables: [
      'Daily posts and Shorts built from your ideas, work and point of view',
      'A voice-matching process: your existing content sets the tone, not a template',
      'Topics planned ahead so your best material is never wasted on a busy day',
      'Consistency across your channels without you living in the apps',
    ],
    faqs: [
      {
        question: 'How do you capture my voice?',
        answer:
          'From your existing posts, videos and writing, plus a setup conversation about how you actually talk. You review content before it represents you — the voice check is built into the process.',
      },
      {
        question: 'Do I still need to create anything?',
        answer:
          'Your ideas and raw material help, but the system is designed to run from brief inputs — voice notes, rough thoughts, links — not finished posts from you.',
      },
      {
        question: 'Which platforms?',
        answer:
          'Wherever your audience is building — typically some mix of TikTok, YouTube Shorts, Instagram and Facebook. We agree the set when you order.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment and delivery are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['overcome-imposter-syndrome-creators', 'youtube-affiliate-marketing-small-channel-guide'],
  },
];

// ─── WordPress & Shopify funnels ────────────────────────────────────────────

const WP_FUNNELS: FiverrFunnel[] = [
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'shopify-store-build',
    metaTitle: 'Shopify Store Build — Set Up Properly From Day One, From $80',
    metaDescription:
      'Starting a Shopify store? Get it built and set up cleanly — products, pages, payments and the essentials done right the first time. Builds from $80.',
    headline: 'A Shopify store is easy to start and easy to set up wrong.',
    subhead:
      'The platform makes launching look one-click simple — and quietly lets you skip the setup details that decide whether the store actually sells. I build Shopify stores with the foundations done properly.',
    problemHeading: 'The setup mistakes new Shopify stores make',
    problem: [
      'A default theme with placeholder text still live, product pages that are one photo and two lines, checkout settings nobody checked, and legal pages missing entirely. The store is "live" — it just is not finished, and shoppers can tell.',
      'Fixing foundations after launch means fixing them in public, with real visitors watching. Building them right first is cheaper in every currency, including embarrassment.',
    ],
    deliverables: [
      'A Shopify store built and configured end to end',
      'Product and collection pages structured to actually sell, not just list',
      'The essential pages every store needs: about, contact, policies, FAQ',
      'A clean handover so you can add products and run the store yourself',
    ],
    faqs: [
      {
        question: 'Do I need a Shopify account first?',
        answer:
          'You will need your own Shopify subscription — the store must live in your account, never the developer\u2019s. If you have not started, I will tell you exactly what to sign up for.',
      },
      {
        question: 'Can you add my products?',
        answer:
          'Yes, within the package scope we agree — send your product details and images, and say how many products are in the first batch so the tier matches.',
      },
      {
        question: 'Will I be able to run the store myself?',
        answer:
          'That is the point of the handover: a tidy setup, the essentials explained, and nothing hidden behind developer-only tricks.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['how-to-sell-on-gumroad-beginners-guide', 'how-to-price-a-digital-product'],
  },
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'wordpress-business-site',
    metaTitle: 'WordPress Business Website — Clean Build From $80',
    metaDescription:
      'A WordPress website for your business that you can actually update yourself: services, contact paths and a clean setup without plugin chaos. From $80.',
    headline: 'A business website you can update yourself — imagine that.',
    subhead:
      'WordPress powers your site without locking you into a developer for every comma. I build WordPress business websites with a clean, minimal setup — and hand over the keys with the basics explained.',
    problemHeading: 'Where WordPress sites usually go wrong',
    problem: [
      'Thirty plugins deep, a theme that fights every edit, and an owner afraid to update anything in case the site breaks. The site technically exists; practically, nobody dares touch it, so it fossilizes.',
      'A clean build is the opposite: a solid theme, only the plugins the site genuinely needs, and pages structured so the owner can change text, photos and prices without a support ticket.',
    ],
    deliverables: [
      'A WordPress business website: home, services, about and contact done properly',
      'A lean plugin setup — only what the site needs, nothing decorative',
      'Contact forms and click-to-call paths that work on phones',
      'Handover with the everyday updates explained in plain language',
    ],
    faqs: [
      {
        question: 'Do I need hosting and a domain?',
        answer:
          'Yes — the site lives on your hosting, in your name. If you have not bought them yet, I will point you at sensible options before we start; never let a developer own your domain.',
      },
      {
        question: 'Can I really update it myself?',
        answer:
          'Yes — the build uses WordPress\u2019s standard editing experience, and the handover covers the updates owners actually make: text, images, prices and pages.',
      },
      {
        question: 'What about security and updates?',
        answer:
          'A lean setup is the biggest security feature there is — fewer plugins, fewer problems. The handover includes the simple update routine that keeps WordPress healthy.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['how-to-start-a-blog-that-makes-money', 'local-seo-map-pack-mastery-guide'],
  },
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'woocommerce-store',
    metaTitle: 'WooCommerce Store Setup — Sell From Your WordPress Site, From $80',
    metaDescription:
      'Add a real store to your WordPress site with WooCommerce: products, payments and checkout set up cleanly and handed over so you can run it. From $80.',
    headline: 'Your WordPress site has the audience. WooCommerce gives it a checkout.',
    subhead:
      'If your content or community already lives on WordPress, selling from the same home beats renting a second one. I set up WooCommerce stores that are clean, secure and genuinely manageable.',
    problemHeading: 'Why DIY WooCommerce setups get messy',
    problem: [
      'WooCommerce installs in minutes and configures in days: payment gateways, tax and shipping settings, checkout emails, product types — every skipped setting becomes a confused customer or a failed order later.',
      'And because it is WordPress, the plugin pile grows around it until nobody knows which extension does what. A deliberate setup keeps the store lean from day one.',
    ],
    deliverables: [
      'WooCommerce installed and configured on your WordPress site',
      'Products, categories and checkout set up and tested end to end',
      'Payment gateway connection to your own accounts',
      'A store you can run daily without touching code, handed over with the basics covered',
    ],
    faqs: [
      {
        question: 'WooCommerce or Shopify — which is right for me?',
        answer:
          'If your audience and content already live on WordPress, WooCommerce keeps everything in one home. If you want a standalone store with nothing else to maintain, Shopify is usually simpler. Message me and I will give you the honest version for your case.',
      },
      {
        question: 'Can you add my products?',
        answer:
          'Yes, within the agreed package scope — tell me the product count and format (simple, variations, digital) when you order so the tier fits.',
      },
      {
        question: 'Are digital products supported?',
        answer:
          'Yes — WooCommerce handles downloadable products natively, including delivery after payment. Say the word and the setup will be built for them.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['how-to-sell-on-gumroad-beginners-guide', 'how-to-start-a-blog-that-makes-money'],
  },
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'shopify-redesign',
    metaTitle: 'Shopify Store Redesign — A Store That Looks Worth Its Prices, From $80',
    metaDescription:
      'Your Shopify store converts like it looks: dated. Get a redesign that modernizes the look, sharpens product pages and keeps your setup intact. From $80.',
    headline: 'Shoppers decide if your store is legit in about three seconds.',
    subhead:
      'A dated Shopify theme, cluttered product pages and a homepage that buries your best products — the store works, it just does not persuade. I redesign Shopify stores so the presentation matches the products.',
    problemHeading: 'What a tired store design is doing to your sales',
    problem: [
      'Every store owner eventually stops seeing their own store. Visitors do not have that mercy: they see the stretched logo, the five competing banners and the product page where the buy button hides below three paragraphs.',
      'A redesign is not decoration. It is removing every moment where a ready buyer hesitates — unclear navigation, weak product pages, a checkout path with friction in it.',
    ],
    deliverables: [
      'A modern Shopify theme setup customized to your brand',
      'Homepage rebuilt around your best products and clearest offer',
      'Product page layouts that lead with benefits and end at the buy button',
      'Your products, collections and settings carried across intact',
    ],
    faqs: [
      {
        question: 'Will my products and orders be affected?',
        answer:
          'No — a redesign changes the presentation layer. Your catalog, orders and customer data stay exactly where they are.',
      },
      {
        question: 'Do I need to buy a premium theme?',
        answer:
          'Not necessarily. A well-set-up free theme beats a premium theme left on defaults. If a paid theme genuinely fits your store, I will say so and why — the choice and the account are yours.',
      },
      {
        question: 'Can you fix specific pages instead of everything?',
        answer:
          'Yes — sometimes the product page template is the whole problem. Tell me where shoppers drop off and we can scope the redesign to what matters.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['blog-layout-ux-reader-retention', 'diy-seo-audit-1-hour-guide'],
  },
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'wordpress-landing-page',
    metaTitle: 'WordPress Landing Page — One Page, One Job, From $80',
    metaDescription:
      'A landing page on your WordPress site built for one campaign and one action: a launch, a lead magnet, an event or an offer. Landing pages from $80.',
    headline: 'Your homepage has twelve jobs. A landing page has one.',
    subhead:
      'Sending campaign traffic to your homepage wastes it — visitors wander, and wandering visitors leave. I build focused WordPress landing pages where every element serves a single action.',
    problemHeading: 'Why campaigns underperform on regular pages',
    problem: [
      'The ad, post or email makes one promise; the homepage answers with your entire business. The mismatch costs you the click\u2019s value in the first ten seconds, and no amount of traffic fixes a page problem.',
      'A landing page continues the exact conversation the campaign started: same promise, the proof, the objections answered, and one button repeated at every decision point.',
    ],
    deliverables: [
      'A landing page built on your WordPress site for one campaign',
      'Structure matched to your traffic source\u2019s promise — no bait, no switch',
      'Form or checkout connection to the tools you already use',
      'A page you can clone and adapt for the next campaign',
    ],
    faqs: [
      {
        question: 'What can the page collect or sell?',
        answer:
          'Emails, leads, bookings or sales — the page is built around your one action, with the form or button wired to your existing tool or checkout.',
      },
      {
        question: 'Do I need a landing page plugin?',
        answer:
          'No extra plugin pile. The page is built with WordPress\u2019s native tools wherever possible, so it stays fast and you can edit it later.',
      },
      {
        question: 'Can it match my site\u2019s design?',
        answer:
          'Yes — it will look like your site on its best day: same branding, tightened into a single-purpose layout.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['wordpress-vs-ghost-vs-nextjs', 'write-buyers-guides-that-convert'],
  },
];

const WP_FUNNELS_B: FiverrFunnel[] = [
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'store-speed-fix',
    metaTitle: 'Shopify & WordPress Speed Fix — Stop Losing Shoppers, From $80',
    metaDescription:
      'A slow store bleeds buyers on every page. Get your WordPress or Shopify speed problems found and fixed — images, apps and bloat handled. From $80.',
    headline: 'Every second your store takes to load, shoppers leave with money unspent.',
    subhead:
      'Store speed is not a technical nicety — it is the difference between browsing and bouncing. I find what is slowing your WordPress or Shopify store down and fix the causes, not the symptoms.',
    problemHeading: 'What actually makes stores slow',
    problem: [
      'It is rarely one thing. It is the image uploaded straight from a camera, the twelve apps each loading their own scripts, the theme carrying features from three redesigns ago. Each is small; together they make every page feel broken.',
      'Speed tools and scores will happily sell you panic. What works is a methodical pass: measure, remove the weight that should not be there, optimize what must stay, measure again.',
    ],
    deliverables: [
      'A diagnosis of what is actually slowing your store down',
      'Image optimization and proper sizing across the store',
      'App and plugin cleanup — removing or replacing what you do not need',
      'Before-and-after measurements so the improvement is a fact, not a feeling',
    ],
    faqs: [
      {
        question: 'Will removing apps break my store?',
        answer:
          'Cleanup is done carefully and one change at a time — nothing is removed until we know what it does and whether anything depends on it. Stores usually end up simpler and more stable, not less.',
      },
      {
        question: 'Can you promise a specific speed score?',
        answer:
          'No — scores move with hosting, theme and third-party apps, and anyone guaranteeing a number is selling you the number. I promise the work: find the weight, remove what is removable, and show you the before and after.',
      },
      {
        question: 'WordPress or Shopify — both?',
        answer:
          'Both. The causes differ (plugins and hosting on WordPress, apps and theme code on Shopify) but the method is the same.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['core-web-vitals-optimization-guide', 'diy-seo-audit-1-hour-guide'],
  },
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'dropshipping-store-setup',
    metaTitle: 'Dropshipping Store Setup — Shopify Store Ready to Sell, From $80',
    metaDescription:
      'Starting dropshipping? Get your Shopify store set up properly — structure, product pages, policies and the essentials — before you spend on ads. From $80.',
    headline: 'Do not spend a dollar on ads for a store that is not finished.',
    subhead:
      'Dropshipping fails early for boring reasons: an unfinished store, thin product pages and missing policies meeting expensive traffic. I set up Shopify dropshipping stores that are complete before the first visitor arrives.',
    problemHeading: 'The setup gaps that sink new dropshipping stores',
    problem: [
      'Supplier photos and copied descriptions pasted into a default theme, no shipping or returns policy a customer can find, and product pages that answer none of the questions a careful buyer asks. Then ads send strangers to judge it in seconds.',
      'The stores that survive their first month look finished: real product pages with honest detail, policies written down, and a structure that makes the business look like a business.',
    ],
    deliverables: [
      'A Shopify store set up completely: structure, theme and essentials',
      'Product pages built from your supplier material into pages that answer questions',
      'Policy and trust pages every store needs before taking money',
      'A handover covering how to add products and process the basics yourself',
    ],
    faqs: [
      {
        question: 'Do you find products or suppliers for me?',
        answer:
          'No — product selection is your business decision and your risk. I build the store around the products you have chosen; what I will not do is promise any product will sell.',
      },
      {
        question: 'Can you connect my supplier tools?',
        answer:
          'If your setup uses the standard supplier apps, the store can be configured to work with them — tell me your stack when you order so it is part of the scope.',
      },
      {
        question: 'Will this make my store profitable?',
        answer:
          'No setup can promise that, and you should run from anyone who does. What a finished store does is remove "the store looked unfinished" from the list of reasons people do not buy.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['how-to-price-a-digital-product', 'how-to-sell-on-gumroad-beginners-guide'],
  },
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'booking-website',
    metaTitle: 'Booking Website for Your Services — WordPress, From $80',
    metaDescription:
      'Take bookings while you work, sleep and serve other clients: a WordPress website with online booking built in, set up cleanly. Websites from $80.',
    headline: 'Every booking that needs a phone call loses the people who will not call.',
    subhead:
      'A growing share of customers will book the business that lets them book online at 11pm over the one that needs a call at 9am. I build WordPress websites with booking built in, so your calendar fills while you work.',
    problemHeading: 'The cost of phone-only booking',
    problem: [
      'It is not that customers dislike you — it is that booking competes with their day. They mean to call, they get busy, and the business with the online calendar gets the appointment by default.',
      'The DIY version often makes it worse: a booking plugin bolted onto a cluttered site, double-bookings, confirmation emails landing in spam. Set up properly, booking is the calmest part of the business.',
    ],
    deliverables: [
      'A WordPress website with online booking integrated into your services pages',
      'Services, durations and availability set up to match how you actually work',
      'Confirmation flows that keep customers informed without your involvement',
      'A handover covering how to adjust hours, services and prices yourself',
    ],
    faqs: [
      {
        question: 'Which booking system will it use?',
        answer:
          'One that fits your services and budget — we agree it in Fiverr messages based on what you need (appointments, classes, rentals), and the site is built around that choice.',
      },
      {
        question: 'Can customers pay when they book?',
        answer:
          'If your booking setup supports deposits or full payment, it can be part of the build — tell me your preference when you order.',
      },
      {
        question: 'Will it sync with my calendar?',
        answer:
          'Calendar sync is a standard feature of proper booking tools, and avoiding double-bookings is exactly why we set it up carefully rather than quickly.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['local-seo-map-pack-mastery-guide', 'productized-services-guide'],
  },
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'restaurant-website',
    metaTitle: 'Restaurant Website With Menu & Ordering Links — From $80',
    metaDescription:
      'A restaurant website that loads instantly on phones, shows the real menu and routes people to ordering or reservations in one tap. Built from $80.',
    headline: 'Hungry people decide in seconds. Your website is the menu they check first.',
    subhead:
      'Restaurant websites fail in predictable ways: a PDF menu from 2022, hours nobody updated, ordering buried three taps deep. I build restaurant websites that answer the three questions — what, when, how do I order — instantly.',
    problemHeading: 'What diners actually need from your website',
    problem: [
      'Nobody visits a restaurant website for the brand story. They want the menu, the hours, the location and the fastest path to food. Every one of those buried or outdated costs a table or an order, nightly.',
      'Phones make it harsher: the decision happens in a car, in a group chat, on a sidewalk. The site that loads fast and answers first gets the order.',
    ],
    deliverables: [
      'A fast WordPress restaurant website: menu, hours, location and contact up front',
      'A real, readable menu page you can update yourself — not a stale PDF',
      'Ordering and reservation links placed where hungry people look for them',
      'Maps, click-to-call and directions wired properly for mobile',
    ],
    faqs: [
      {
        question: 'Can I update the menu myself?',
        answer:
          'Yes — that is the point. The menu is built as normal editable pages, and the handover shows you how to change a price or a dish in a minute.',
      },
      {
        question: 'Does it connect to our delivery platforms?',
        answer:
          'Yes — your existing delivery and reservation services get linked prominently. The website\u2019s job is to route people to them without friction.',
      },
      {
        question: 'We have no good food photos. Problem?',
        answer:
          'Workable. Clean design and a clear menu carry a restaurant site; if you can take a few honest phone photos of real dishes, they will outperform stock photos anyway.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['local-seo-map-pack-mastery-guide', 'free-blog-graphics-and-photography-guide'],
  },
  {
    gigSlug: 'wordpress-shopify',
    angleSlug: 'service-business-website',
    metaTitle: 'Website for Your Service Business — Leads, Not Brochures, From $80',
    metaDescription:
      'Plumbers, cleaners, coaches, contractors: a website built to turn local searches into quote requests and calls, not just sit there. Built from $80.',
    headline: 'Your website should be your best salesperson, not your most expensive brochure.',
    subhead:
      'A service business website has one economic job: turn local searches into quote requests and calls. I build WordPress sites for service businesses structured around exactly that — services, areas, proof and contact, everywhere a visitor looks.',
    problemHeading: 'Why service business websites underperform',
    problem: [
      'Most were built as online brochures: a paragraph about the company, a stock photo, a contact page with a form from 2015. Nothing speaks to the visitor\u2019s actual emergency, project or budget — and nothing asks for the enquiry.',
      'The fix is structure, not decoration: a page per service, the areas you cover stated plainly, trust signals where doubt appears, and a quote path on every page.',
    ],
    deliverables: [
      'A WordPress website with a page for each core service you sell',
      'Service-area coverage stated clearly for local searchers',
      'Quote-request and click-to-call paths on every page, phone-first',
      'A site you can update yourself — prices, photos, new services — without a developer',
    ],
    faqs: [
      {
        question: 'I get work by referral. Do I even need this?',
        answer:
          'Referrals check you out online before they call — the website\u2019s first job is confirming the good impression. Its second job, local search, is the channel that grows beyond who you already know.',
      },
      {
        question: 'Can each service really get its own page?',
        answer:
          'That is the structure I recommend and build — it is how Google understands what you offer and how a visitor finds exactly their problem on your site.',
      },
      {
        question: 'What do you need from me?',
        answer:
          'Your services, your areas, and how you take enquiries today. Photos of real work help enormously and beat any stock library.',
      },
      {
        question: 'How do ordering and payment work?',
        answer:
          'Everything runs through my Fiverr gig — packages, payment, delivery and revisions are all handled there, so you get Fiverr\u2019s built-in order protection.',
      },
    ],
    relatedGuides: ['productized-services-guide', 'local-seo-map-pack-mastery-guide'],
  },
];

/** All 40 funnel pages: 10 per gig. */
export const FIVERR_FUNNELS: FiverrFunnel[] = [
  ...NEXTJS_FUNNELS,
  ...NEXTJS_FUNNELS_B,
  ...SAAS_FUNNELS,
  ...SAAS_FUNNELS_B,
  ...SOCIAL_FUNNELS,
  ...SOCIAL_FUNNELS_B,
  ...WP_FUNNELS,
  ...WP_FUNNELS_B,
];

export function getFiverrFunnel(gigSlug: string, angleSlug: string): FiverrFunnel | undefined {
  return FIVERR_FUNNELS.find((f) => f.gigSlug === gigSlug && f.angleSlug === angleSlug);
}

export function funnelsForGig(gigSlug: string): FiverrFunnel[] {
  return FIVERR_FUNNELS.filter((f) => f.gigSlug === gigSlug);
}

/** Two sibling funnels of the same gig, for cross-linking (wraps around). */
export function siblingFunnels(funnel: FiverrFunnel): FiverrFunnel[] {
  const siblings = funnelsForGig(funnel.gigSlug);
  const i = siblings.findIndex((s) => s.angleSlug === funnel.angleSlug);
  if (i < 0 || siblings.length < 3) return [];
  return [siblings[(i + 1) % siblings.length], siblings[(i + 2) % siblings.length]];
}
