'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Globe,
  Mail,
  ShoppingCart,
  BarChart3,
  Zap,
  Palette,
  CreditCard,
  Brain,
  Users,
  BookOpen,
  Hammer,
  ExternalLink,
  Check,
  DollarSign,
  TrendingUp,
  ArrowRight,
  Heart,
  RefreshCw,
  Filter,
  Star,
  Smartphone,
} from 'lucide-react';

interface Tool {
  id: string;
  name: string;
  description: string;
  commission: string;
  payout: string;
  category: string;
  link: string;
  logo: string;
  whyRecommend: string;
  features: string[];
  badge?: string;
  badgeColor?: string;
}

const TOOLS_DATA: Tool[] = [
  // Web Hosting & Domains
  {
    id: 'bluehost',
    name: 'Bluehost',
    description: 'Beginner-friendly WordPress hosting platform',
    commission: '$65-75 per sale',
    payout: 'First purchase only',
    category: 'Web Hosting & E-Commerce',
    link: 'https://www.bluehost.com/wordpress/hosting/',
    logo: '/logos/bluehost.png',
    whyRecommend: 'Makes the list because it is the host I point true beginners to — one-click WordPress installs, a free domain for the first year, and support that actually picks up when you are setting up your first site.',
    features: ['WordPress optimized', 'SSL included', 'Free domain', '24/7 support'],
    badge: 'POPULAR',
    badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
  },
  {
    id: 'siteground',
    name: 'SiteGround',
    description: 'Premium WordPress and cloud hosting with excellent support',
    commission: '$50-$100 per sale (tiered by volume)',
    payout: 'One-time per sale',
    category: 'Web Hosting & E-Commerce',
    link: 'https://www.siteground.com/',
    logo: '/logos/siteground.png',
    whyRecommend: 'Earns its spot on speed and support. If your WordPress site is your business and you cannot afford slow pages or downtime, this is the upgrade pick over budget hosting.',
    features: ['Fast performance', 'Expert support', 'Free SSL', 'Auto backups'],
  },
  {
    id: 'namecheap',
    name: 'Namecheap',
    description: 'Affordable domain registration and web hosting',
    commission: '20-38% of sale (tiered)',
    payout: 'Per sale',
    category: 'Web Hosting & E-Commerce',
    link: 'https://www.namecheap.com/',
    logo: '/logos/namecheap.png',
    whyRecommend: 'Where I tell people to buy their domains, full stop — honest pricing, free privacy protection included, and none of the upsell games the big registrars play at checkout.',
    features: ['Cheap domains', 'Whois privacy', 'Free email', 'SSL certificates'],
  },

  // Email Marketing
  {
    id: 'convertkit',
    name: 'Kit (ConvertKit)',
    description: 'Email marketing platform built for creators and writers',
    commission: '50% of referral payments for 12 months',
    payout: 'Recurring for 12 months',
    category: 'Email Marketing',
    link: 'https://partners.kit.com/4gz1mcy8pr3a',
    logo: '/logos/convertkit.png',
    whyRecommend: 'My email platform pick for creators — it is the one wired into this site\'s own signup forms. Clean forms, simple automation, and pricing that does not punish you for growing your list.',
    features: ['Creator-friendly', 'Beautiful templates', 'Automation', 'Subscriber growth'],
    badge: 'RECURRING',
    badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
  },
  {
    id: 'getresponse',
    name: 'GetResponse',
    description: 'All-in-one email marketing and automation platform',
    commission: '40% recurring, up to 60% at volume',
    payout: 'Recurring for 12 months',
    category: 'Email Marketing',
    link: 'https://www.getresponse.com/',
    logo: '/logos/getresponse.png',
    whyRecommend: 'Makes the list because it is more than email — landing pages, webinars, and automation under one bill, which suits a small business that does not want five separate tools.',
    features: ['Email campaigns', 'Webinar hosting', 'Automation', 'CRM integration'],
  },
  {
    id: 'activecampaign',
    name: 'ActiveCampaign',
    description: 'Advanced CRM with email marketing and automation',
    commission: 'Up to 30% recurring',
    payout: 'Recurring for 12 months',
    category: 'Email Marketing',
    link: 'https://www.activecampaign.com/',
    logo: '/logos/activecampaign.png',
    whyRecommend: 'The pick for when you have outgrown basic email blasts. Its automation and built-in CRM are the deepest on this page, so it suits businesses ready to get serious about follow-up.',
    features: ['CRM + email', 'Advanced automation', 'Sales pipeline', 'Deal tracking'],
  },

  // SEO Tools
  {
    id: 'semrush',
    name: 'SEMrush',
    description: 'Complete SEO toolkit for keyword research and competitor analysis',
    commission: '$200 per sale + $10 per trial',
    payout: 'One-time per sale',
    category: 'Analytics & SEO Tools',
    link: 'https://www.semrush.com/',
    logo: '/logos/semrush.png',
    whyRecommend: 'Earns its spot on depth — keyword research, competitor teardowns, and site audits in one place. It is the heavy-duty option and priced like it, so it is for people actively working on SEO.',
    features: ['Keyword research', 'Competitor analysis', 'Rank tracking', 'SEO audit'],
    badge: 'HIGH TICKET',
    badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30'
  },
  {
    id: 'moz',
    name: 'Moz Pro',
    description: 'SEO software for keyword research and rank tracking',
    commission: 'Up to $350 per signup',
    payout: 'One-time per sale',
    category: 'Analytics & SEO Tools',
    link: 'https://moz.com/products/pro',
    logo: '/logos/moz.png',
    whyRecommend: 'A solid pick for learning SEO while you do it. Moz explains its metrics in plain language, and the rank tracking covers the essentials without overwhelming a beginner.',
    features: ['Rank tracking', 'Keyword research', 'Site audits', 'Link research'],
  },
  {
    id: 'surferseo',
    name: 'SurferSEO',
    description: 'Content optimization tool for better rankings',
    commission: 'Up to 75% of first payment',
    payout: 'One-time per sale',
    category: 'Analytics & SEO Tools',
    link: 'https://surferseo.com/',
    logo: '/logos/surferseo.png',
    whyRecommend: 'Makes the list for one job done well: it shows you exactly what a page needs to rank while you are writing it. A great fit for bloggers and content sites.',
    features: ['Content editor', 'SERP analysis', 'Rank tracking', 'Audit tool'],
  },

  // E-Commerce Platforms
  {
    id: 'woocommerce',
    name: 'WooCommerce',
    description: 'Open-source e-commerce plugin for WordPress',
    commission: 'Up to 30% of first purchase',
    payout: 'One-time commission',
    category: 'Web Hosting & E-Commerce',
    link: 'https://woocommerce.com/',
    logo: '/logos/woocommerce.png',
    whyRecommend: 'The store platform I recommend when you already run WordPress — free to start, you own your data, and it scales from a single product to a full catalog.',
    features: ['WordPress integration', 'Free + premium', 'Flexible products', 'Payment gateways'],
  },
  {
    id: 'bigcommerce',
    name: 'BigCommerce',
    description: 'Enterprise-grade e-commerce platform',
    commission: '200% of first monthly payment',
    payout: 'One-time per sale',
    category: 'Web Hosting & E-Commerce',
    link: 'https://www.bigcommerce.com/',
    logo: '/logos/bigcommerce.png',
    whyRecommend: 'Earns its spot for stores that have outgrown plugins — multi-channel selling and serious analytics built in, instead of bolting on a pile of paid add-ons.',
    features: ['Scalable', 'Multi-channel', 'Advanced analytics', 'API access'],
  },
  {
    id: 'gumroad',
    name: 'Gumroad',
    description: 'Digital product marketplace — promote any product on Discover and earn on every sale',
    commission: '10% on Discover sales',
    payout: 'Bi-weekly via Gumroad',
    category: 'Web Hosting & E-Commerce',
    link: 'https://gumroad.com/discover?a=756220307',
    logo: '/logos/gumroad.png',
    whyRecommend: 'This one is personal — my own ebooks sell on Gumroad. There is no upfront cost, they handle checkout and file delivery, and Discover can put your products in front of buyers you have not reached yet.',
    features: ['Any Discover product', '7-day cookie', 'No approval needed', 'Ebooks, courses & templates'],
  },

  // AI Tools
  {
    id: 'jasper',
    name: 'Jasper',
    description: 'Advanced AI content writer for long-form and short-form content',
    commission: '25% recurring, up to 30% at volume',
    payout: 'Recurring for 12 months',
    category: 'AI & Automation Tools',
    link: 'https://www.jasper.ai/',
    logo: '/logos/jasper.png',
    whyRecommend: 'Makes the list for teams and high-volume writers — brand voice controls and templates keep AI drafts sounding consistent instead of generic. It is more than a casual once-a-week blogger needs.',
    features: ['AI writing', 'Brand voice', 'Content templates', 'Plagiarism checker'],
  },
  // Web Design Tools
  {
    id: 'elementor',
    name: 'Elementor',
    description: 'WordPress page builder for professional websites',
    commission: '45% of first purchase',
    payout: 'One-time per sale',
    category: 'Web Design & No-Code',
    link: 'https://elementor.com/',
    logo: '/logos/elementor.png',
    whyRecommend: 'The page builder I point WordPress users to when they want a professional-looking site without hiring a developer or learning code — drag, drop, and publish.',
    features: ['Drag & drop', 'Responsive', '100+ widgets', 'Template library'],
  },
  {
    id: 'webflow',
    name: 'Webflow',
    description: 'Visual web development platform without code',
    commission: '50% of first subscription',
    payout: 'Recurring up to 12 months',
    category: 'Web Design & No-Code',
    link: 'https://webflow.com/',
    logo: '/logos/webflow.png',
    whyRecommend: 'Earns its spot for designers who want pixel-level control without writing code, with hosting and a CMS that do not fight you. Steeper learning curve, cleaner result.',
    features: ['Visual builder', 'Hosting included', 'CMS', 'E-commerce'],
  },
  // Project Management
  {
    id: 'monday',
    name: 'Monday.com',
    description: 'Work OS for project and team management',
    commission: 'Up to 20% per closed deal',
    payout: 'Per deal',
    category: 'Productivity & Management',
    link: 'https://monday.com/',
    logo: '/logos/monday.png',
    whyRecommend: 'A solid pick for small teams drowning in spreadsheets — visual boards make it obvious who owes what by when, and the automations cut the repetitive busywork.',
    features: ['Project tracking', 'Team collaboration', 'Automation', 'Integrations'],
  },
  // Affiliate Networks
  {
    id: 'cjaffiliate',
    name: 'CJ Affiliate',
    description: 'Global affiliate network with 3000+ brands',
    commission: 'Varies by brand',
    payout: 'Monthly',
    category: 'Affiliate Networks',
    link: 'https://www.cj.com/',
    logo: '/logos/cjaffiliate.png',
    whyRecommend: 'Makes the list as the gateway network — thousands of household-name brands in one dashboard, so it is where I send affiliates who want mainstream products to promote.',
    features: ['1000s of brands', 'Real-time tracking', 'Competitive commissions', 'Support'],
    badge: 'GATEWAY',
    badgeColor: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
  },
  {
    id: 'impact',
    name: 'Impact',
    description: 'Performance marketing network for SaaS and tech',
    commission: 'Varies by brand',
    payout: 'Monthly',
    category: 'Affiliate Networks',
    link: 'https://www.impact.com/',
    logo: '/logos/impact.png',
    whyRecommend: 'Earns its spot for SaaS and tech offers — the tracking dashboard is genuinely good, and its brand roster tends to pay better than most networks if you promote software.',
    features: ['500+ SaaS brands', 'High commissions', 'Real-time dashboard', 'Support'],
  },
  {
    id: 'partnerstack',
    name: 'PartnerStack',
    description: 'Modern affiliate platform for SaaS partnerships',
    commission: 'Varies by partner',
    payout: 'Weekly/Monthly',
    category: 'Affiliate Networks',
    link: 'https://www.partnerstack.com/',
    logo: '/logos/partnerstack.png',
    whyRecommend: 'This one is real for me — PartnerStack is the network my Kit partnership runs through. It is built for B2B SaaS referrals, with clean tracking and payouts you do not have to chase.',
    features: ['Curated partners', 'Higher commissions', 'Easy tracking', 'Support'],
  },

  // Apps & Other
  {
    id: 'packed',
    name: 'Packed — Rip Packs, Pull Grails',
    description: 'iPhone app for opening packs of real graded trading cards — Pokémon, One Piece, basketball and baseball. Sign up with Jay\'s code RWURZ9. 18+, US only — Jay may earn a commission when you open packs.',
    commission: '0.5%–2.5% of referrals\' pack openings for 90 days',
    payout: 'Per Packed referral program terms',
    category: 'Apps & Other',
    link: 'https://playpacked.onelink.me/vPDF/RWURZ9',
    logo: '/logos/packed.png',
    whyRecommend: 'I joined Packed myself — ripping packs of real graded cards is genuinely fun, and my code is on the card. It is entertainment spending for collectors: 18+, US only, and worth treating that way.',
    features: ['Free Basic pack after $25 of pack openings', 'Free Bronze pack after $200 of pack openings', 'Real graded trading cards', 'Referral code: RWURZ9'],
  },
  {
    id: 'tilt-rips',
    name: 'Tilt Rips — Rip Packs, Pull Real Cards',
    description: 'Pack-opening app and website for ripping digital packs of real trading cards — Pokémon, One Piece and sports. Join with Jay\'s link and code HMB2SY and get a free Dollar Pack. After that, packs cost money and pulls are random — entertainment for collectors, not income. Jay may earn a referral reward when you join.',
    commission: 'Referral reward per Tilt Rips program terms',
    payout: 'Per Tilt Rips referral program terms',
    category: 'Apps & Other',
    link: 'https://tiltrips.com/r/HMB2SY/',
    logo: '/images/landings/tilt-rips-hero.webp',
    whyRecommend: 'It is on my list because the rip is the fun part — every pack holds real physical cards you can vault, sell back in the app, or ship to your door. My code gets you a free Dollar Pack to try it; after that packs cost money, so treat it as a collecting hobby budget, never an income plan.',
    features: ['Free Dollar Pack when you join with code HMB2SY', 'Real physical cards behind every digital pack', 'Vault, sell back, or ship your pulls', 'Referral code: HMB2SY'],
  },

  {
    id: 'freecash',
    name: 'Freecash — Get Paid to Play Games',
    description: 'Rewards platform that pays you for playing games, trying apps, taking surveys and earning cashback. Join with Jay\'s link and get a $10 bonus. Rewards vary by the offers you complete — honest side money, not income. Jay may earn a referral commission when you sign up.',
    commission: 'Referral commission per Freecash program terms',
    payout: 'Per Freecash referral program terms',
    category: 'Apps & Other',
    link: 'https://freecash.com/r/MulaMoney',
    logo: '/logos/freecash.png',
    whyRecommend: 'I joined Freecash myself, and the deal is simple: play games and try apps, complete offers, get paid in rewards. It is honest side money for time you would spend playing anyway — not a paycheck.',
    features: ['$10 bonus when you join with Jay\'s link', 'Play games and try apps to earn', 'Surveys and cashback offers', 'Earnings vary — side money, not income'],
  },
  {
    id: 'triumph-arcade',
    badge: 'JAY PLAYS THIS',
    badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    name: 'Triumph Arcade — Skill Games for Cash Prizes',
    description: 'Skill-based arcade games for iPhone where players compete in real-money entry-fee competitions for cash prizes. 18+ only, government ID verification required, and availability varies by state. Join with Jay\'s code VJAMOLD at your first signup and spin for up to $100 in promo cash — promo cash is for in-app play only and is NOT withdrawable cash. Real-money competitions charge entry fees and you can lose money, so play responsibly. Referral link — Jay may earn a referral reward if you join, at no extra cost to you.',
    commission: '$1–$100 promo-cash wheel spin per referred user, per Triumph program terms',
    payout: 'Per Triumph referral program terms',
    category: 'Apps & Other',
    link: 'https://www.triumphlabs.com/appclip/arcade/ref/VJAMOLD.jay_is_the_best?src=copy',
    logo: '/logos/triumph-arcade.png',
    whyRecommend: 'I play on Triumph myself — the skill games are properly competitive and the cash prizes are real. My code gives new players a promo-cash spin, but promo cash is not withdrawable and entry fees are real money, so go in with your eyes open.',
    features: ['Referral code: VJAMOLD — enter it at first signup', 'Spin for up to $100 in promo cash (in-app play only, not withdrawable)', 'Real-money competitions — entry fees apply and you can lose money', '18+, iPhone only, ID verification required'],
  },

  // ClickBank Programs (HopLinks generated in Jay's account, verified live 2026-12-01)
  {
    id: 'sqribble',
    name: 'Sqribble',
    description: 'eBook creator software — turn a draft into a formatted, sellable ebook fast',
    commission: 'Paid per sale via ClickBank',
    payout: 'Per ClickBank terms',
    category: 'AI & Automation Tools',
    link: '/offers/sqribble',
    logo: '/logos/sqribble.png',
    whyRecommend: 'Earns its spot because it pairs perfectly with selling on Gumroad — it turns a draft into a formatted, sellable ebook or lead magnet without hiring a designer.',
    features: ['Drag-and-drop editor', 'Templates included', 'Great for lead magnets', 'Pairs with selling on Gumroad'],
  },
  {
    id: 'prezentar',
    name: 'Prezentar',
    description: 'Cloud presentation builder for pitch decks, webinars and sales presentations',
    commission: 'Paid per sale via ClickBank',
    payout: 'Per ClickBank terms',
    category: 'AI & Automation Tools',
    link: '/offers/prezentar',
    logo: '/logos/prezentar.png',
    whyRecommend: 'Makes the list for anyone who pitches — decks, webinars, and sales presentations built from templates right in the browser, without wrestling presentation software for an evening.',
    features: ['Drag-and-drop slides', 'Templates included', 'Cloud-based', 'Built for webinars and pitches'],
  },
  {
    id: 'click-wealth-system',
    name: 'Click Wealth System',
    description: 'Online marketing training program sold via ClickBank. Training only — results vary and no income is guaranteed',
    commission: 'Paid per sale via ClickBank',
    payout: 'Per ClickBank terms',
    category: 'Affiliate Networks',
    link: '/offers/click-wealth-system',
    logo: '/logos/click-wealth-system.png',
    whyRecommend: 'Listed for complete beginners who want a structured walkthrough of how ClickBank affiliate marketing works, start to finish. It is training only — no income is promised or guaranteed, and that warning stays on the card on purpose.',
    features: ['Step-by-step training', 'Beginner oriented', 'Sold via ClickBank', 'No income guaranteed'],
  },
  {
    id: 'instadoodle',
    name: 'InstaDoodle',
    description: 'Cloud whiteboard animation maker — turn a script into hand-drawn doodle videos',
    commission: 'Paid per sale via ClickBank',
    payout: 'Per ClickBank terms',
    category: 'AI & Automation Tools',
    link: '/offers/instadoodle',
    logo: '/logos/instadoodle.png',
    whyRecommend: 'Earns its spot for faceless video creators — whiteboard doodle videos hold attention, and this turns a script into one with no drawing skill and nothing to install.',
    features: ['Doodle-style explainer videos', 'Cloud-based, nothing to install', 'No drawing skills needed', 'Sold via ClickBank'],
  },
];

const CATEGORIES = [
  'All Programs',
  'Web Hosting & E-Commerce',
  'Email Marketing',
  'Analytics & SEO Tools',
  'AI & Automation Tools',
  'Web Design & No-Code',
  'Productivity & Management',
  'Affiliate Networks',
  'Apps & Other',
];

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  'Web Hosting & E-Commerce': ShoppingCart,
  'Email Marketing': Mail,
  'Analytics & SEO Tools': BarChart3,
  'AI & Automation Tools': Brain,
  'Web Design & No-Code': Palette,
  'Productivity & Management': Hammer,
  'Affiliate Networks': Globe,
  'Apps & Other': Smartphone,
};

export function ToolsContent() {
  const [selectedCategory, setSelectedCategory] = useState('All Programs');

  const filteredTools = useMemo(() =>
    selectedCategory === 'All Programs'
      ? TOOLS_DATA
      : TOOLS_DATA.filter((t) => t.category === selectedCategory),
    [selectedCategory]
  );

  const highTicketCount = TOOLS_DATA.filter((t) => t.badge === 'HIGH TICKET').length;
  const recurringCount = TOOLS_DATA.filter((t) => t.badge === 'RECURRING').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">

      {/* ── Hero ── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 pb-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/25 rounded-full text-xs font-bold text-emerald-400 uppercase tracking-wider">
            <Heart className="w-3 h-3" aria-hidden="true" />
            Personally Recommended
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4 leading-tight">
          Tools I Recommend
        </h1>
        <p className="lead-intro max-w-3xl mb-8">
          {TOOLS_DATA.length} affiliate programs and tools, organised the way I would hand them to a
          friend starting an online business: what each one is, why it earned a spot here, and exactly
          how it pays. Some of these I use myself — Kit runs this site&apos;s own email signup — and
          every card says so plainly in its &ldquo;Why I recommend it&rdquo; note. Commission rates are
          set by each program and change — confirm the current terms on the program&apos;s own page
          before you rely on them.
        </p>

        {/* Quick stats */}
        <div className="flex flex-wrap gap-3 mb-6">
          {[
            { icon: Star,       label: `${TOOLS_DATA.length} Programs`,     color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
            { icon: TrendingUp, label: `${highTicketCount} High-Ticket`,    color: 'text-amber-400  bg-amber-500/10  border-amber-500/20' },
            { icon: RefreshCw,  label: `${recurringCount} Recurring`,       color: 'text-sky-400    bg-sky-500/10    border-sky-500/20' },
          ].map(({ icon: Icon, label, color }) => (
            <span key={label} className={`inline-flex items-center gap-1.5 text-xs font-bold border rounded-full px-3 py-1 ${color}`}>
              <Icon className="w-3 h-3" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        {/* FTC Disclosure */}
        <div className="bg-amber-950/30 border border-amber-500/20 rounded-xl px-4 py-3 text-sm text-amber-200/80 flex items-start gap-2">
          <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong className="text-amber-300">FTC Disclosure:</strong> Some links are affiliate links — I earn a small commission at no extra cost to you. I only list programs I&apos;d genuinely recommend.
          </span>
        </div>
      </section>

      {/* ── Category filter ── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Filter by category</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const Icon = cat === 'All Programs' ? Zap : (CATEGORY_ICONS[cat] ?? Globe);
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  active
                    ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
                }`}
              >
                <Icon className="w-3 h-3" aria-hidden="true" />
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Tools grid ── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
        {filteredTools.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <p className="text-lg font-semibold">No programs in this category yet.</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-slate-500 mb-5 font-medium">
              {filteredTools.length} program{filteredTools.length !== 1 ? 's' : ''}
              {selectedCategory !== 'All Programs' ? ` in ${selectedCategory}` : ''}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTools.map((tool) => (
                <div
                  key={tool.id}
                  id={tool.id}
                  className="group relative flex flex-col scroll-mt-24 bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl overflow-hidden transition-all hover:shadow-lg hover:shadow-emerald-500/5"
                >
                  {/* Badge */}
                  {tool.badge && (
                    <span className={`absolute top-4 right-4 text-[10px] font-black px-2 py-0.5 rounded-full border ${tool.badgeColor}`}>
                      {tool.badge}
                    </span>
                  )}

                  <div className="p-5 flex flex-col flex-1">
                    {/* Header */}
                    <div className="flex items-start gap-3 mb-4 pr-16">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden">
                        <img src={tool.logo} alt={`${tool.name} logo`} className="max-w-full max-h-full object-contain" loading="lazy" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-extrabold text-white group-hover:text-emerald-300 transition-colors mb-1">
                          {tool.name}
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed">{tool.description}</p>
                      </div>
                    </div>

                    {/* Commission row */}
                    <div className="flex gap-3 mb-4 bg-slate-800/50 rounded-xl p-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">Commission</p>
                        <p className="text-xs font-bold text-emerald-400 truncate">{tool.commission}</p>
                      </div>
                      <div className="w-px bg-slate-700 shrink-0" aria-hidden="true" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">Payout</p>
                        <p className="text-xs font-bold text-teal-400 truncate">{tool.payout}</p>
                      </div>
                    </div>

                    {/* Why I recommend it */}
                    <div className="mb-4 bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-3">
                      <p className="text-xs text-slate-300 leading-relaxed">
                        <span className="font-bold text-emerald-400">Why I recommend it: </span>
                        {tool.whyRecommend}
                      </p>
                    </div>

                    {/* Features */}
                    <ul className="space-y-1.5 mb-5 flex-1">
                      {tool.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="w-3 h-3 text-emerald-400 shrink-0" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-bold text-sm py-2.5 rounded-xl transition-colors"
                    >
                      Get Started
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* ── Hire me strip ── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h2 className="text-lg font-extrabold text-white mb-1">Rather have it built for you?</h2>
            <p className="text-sm text-slate-400">I sell website, store and social media packages on Fiverr — fixed prices, ordered safely through Fiverr.</p>
          </div>
          <Link
            href="/fiverr"
            className="inline-flex items-center gap-2 bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-colors shrink-0"
          >
            Hire Jay on Fiverr
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-extrabold text-white mb-1">Want in-depth guides on these tools?</h2>
            <p className="text-sm text-slate-400">I&apos;ve written step-by-step tutorials for the most popular programs above.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/category/Affiliate%20Marketing"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition-colors"
            >
              Browse Affiliate Guides
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/ebooks"
              className="inline-flex items-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
            >
              Browse eBooks
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
