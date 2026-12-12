/**
 * The Guide Vault books that are cross-linked from this site's bookstore.
 * They are sold through The Guide Vault store, not this site's own
 * checkout, so these are catalog entries: cover + hook here, purchase on
 * the book's Vault page (or its Gumroad page). First entry is the free
 * guide — it downloads free from its Vault page.
 *
 * The last six entries were added 2026-12-07 so the /ebooks grid carries
 * the full 22-book shelf (5 site books + 17 Vault books); their titles,
 * prices and Gumroad links come from The Guide Vault's own catalog data.
 */
export type VaultBook = { slug: string; title: string; hook: string; priceCents: number; free?: boolean; gumroad: string };

export const VAULT_NEW_BOOKS: VaultBook[] = [
  {
    slug: 'first-dollar-online',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/firstdollaronline?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: "First Dollar Online: The Beginner's Field Guide to Earning Your First $100 on the Internet",
    hook: 'One honest, complete map of how beginners actually earn their first dollar online — five real paths, a way to pick just one, free tools, a 14-day plan for each path, and a 30-day calendar to follow. No hype, no screenshots, no promises.',
    priceCents: 0,
    free: true,
  },
  {
    slug: 'the-zero-dollar-email-list',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/cknes?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'The $0 Email List: Build an Audience You Own, Then Sell to It Kindly',
    hook: 'Algorithms rent you an audience. An email list is the one audience nobody can take away — and you can start it today for zero dollars.',
    priceCents: 1299,
  },
  {
    slug: 'short-form-video-income',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/phlusb?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'Short-Form Video Income: A 30-Day Challenge',
    hook: 'One short video a day for 30 days — with a coach beside you, a plan for every day, and the honest truth about how short-form video actually turns into income.',
    priceCents: 1299,
  },
  {
    slug: 'sell-your-first-digital-product',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/mlzigr?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'Sell Your First Digital Product: From Blank Page to Listed and Selling',
    hook: 'Watch one beginner go from blank page to a listed, selling digital product in four weeks — then copy her exact system, step by step.',
    priceCents: 1499,
  },
  {
    slug: 'freelance-first-client',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/lwhhqv?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'Freelance First Client: Scripts, Prices, and Proof When You Have None',
    hook: 'No portfolio, no testimonials, no clients — just copy-paste scripts, honest starter prices, and a plan to land the first paying job.',
    priceCents: 1299,
  },
  {
    slug: 'etsy-digital-products',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/rydrzl?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: "Etsy Digital Products: The Beginner's Shop Manual",
    hook: 'Open your first Etsy digital shop the way a careful shopkeeper opens a real store — shelf by shelf, sign by sign, with nothing left to guesswork.',
    priceCents: 1299,
  },
  {
    slug: 'debt-payoff-first-1000',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/xbepdj?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'Debt Payoff & Your First $1,000: A No-Shame Starter Plan',
    hook: 'A calm, judgment-free plan to face your numbers, stop the leaks, pay off debt with a method that fits your brain, and save your first $1,000.',
    priceCents: 999,
  },
  {
    slug: 'ai-tools-small-business',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/qaxwyn?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'AI Tools for Small Business Owners: Save Hours Without Hiring',
    hook: 'A skeptical, ROI-first guide to using AI in the business you already run — judged by hours saved, not hype.',
    priceCents: 1499,
  },
  {
    slug: 'youtube-shorts-growth',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/yihkxu?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'YouTube Shorts Growth: What the Numbers Actually Say',
    hook: "A data analyst's guide to Shorts — no guru secrets, just the metrics that decide who gets watched.",
    priceCents: 999,
  },
  {
    slug: 'copywriting-without-being-salesy',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/hlbovs?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'Copywriting Without Being Salesy: Words That Sell for People Who Hate Selling',
    hook: 'Sell more by sounding like a person, not a pitch — calm copy that respects the reader and still gets the click.',
    priceCents: 1299,
  },
  {
    slug: 'your-first-online-course',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/yourfirstonlinecourse?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: "Your First Online Course in 14 Days: A Builder's Workshop",
    hook: 'Fourteen days, one small finished course — built in public-sized steps, with a deliverable due every single day.',
    priceCents: 1499,
  },
  {
    slug: 'faceless-youtube',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/facelessyoutubechannelguide?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'Faceless YouTube Channel Guide',
    hook: 'Build a YouTube channel that pays — without ever showing your face.',
    priceCents: 1499,
  },
  {
    slug: 'indie-game-promo-playbook',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/indiegamepromoplaybook?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'Indie Game Promo Playbook',
    hook: 'Market the game you already built, with the budget you already have: $0 and a phone.',
    priceCents: 1499,
  },
  {
    slug: 'ai-side-hustles-playbook',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/aisidehustlesplaybook?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'AI Side Hustles Playbook',
    hook: 'Five real AI side hustles. Real prices. Real first clients. No hype.',
    priceCents: 1299,
  },
  {
    slug: 'ai-voiceover-income-speechelo',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/aivoiceoverincomespeechelo?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'AI Voiceover Income with Speechelo',
    hook: "Turn a $47 tool into paid voiceover work — even if you've never recorded a thing.",
    priceCents: 999,
  },
  {
    slug: 'pinterest-traffic-beginners',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/pinteresttrafficbeginners?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'Pinterest Traffic for Beginners',
    hook: 'Slow, steady, and compounding — get clicks from Pinterest without ads, without followers, and without posting all day.',
    priceCents: 999,
  },
  {
    slug: 'threads-instagram-growth',
    gumroad: 'https://jaysmoneyguides.gumroad.com/l/threads-instagram-growth-side-hustlers?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-ebooks',
    title: 'Threads & Instagram Growth for Side Hustlers',
    hook: 'One post a day, real conversations, 1,000 real people. No buying followers. No dancing for the algorithm.',
    priceCents: 799,
  },
];
