import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, ChevronRight, Home, ExternalLink, BookOpen, Info } from 'lucide-react';
import { JsonLd } from '@/components/server/JsonLd';
import { SITE, SITE_NAME } from '@/lib/seo';
import { getPostsByCategory } from '@/lib/posts';
import { PostCard } from '@/components/server/PostCard';

// ── Metadata ──────────────────────────────────────────────────────────────────
// Rates/bonus verified against sofi.com terms on 2026-12-27 (rate sheet
// current as of 12/22/2026). Re-check before quoting newer numbers.

export const metadata: Metadata = {
  title: 'SoFi Checking & Savings, Personal Loans & Student Refi — Honest Guide (Dec 2026)',
  description:
    'SoFi Checking and Savings (3.50% savings APY with eligible direct deposit, up to 4.60% with new-member boost, $50–$400 direct deposit bonus — terms as of Dec 22, 2026), personal loans, and student loan refinancing, explained plainly with referral links and full disclosure.',
  keywords: [
    'SoFi Checking and Savings',
    'SoFi APY',
    'SoFi direct deposit bonus',
    'SoFi personal loans',
    'SoFi student loan refinancing',
    'SoFi referral',
  ],
  alternates: { canonical: `${SITE}/sofi-bank` },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    url: `${SITE}/sofi-bank`,
    title: `SoFi Checking & Savings, Loans & Refi — Honest Guide | ${SITE_NAME}`,
    description:
      'Current SoFi rates and bonuses (Dec 2026), what the fine print really says, and referral links clearly marked. Not financial advice.',
    images: [
      {
        url: `${SITE}/images/sofi/2.svg`,
        width: 1280,
        height: 555,
        alt: 'SoFi app showing checking and savings balances next to the SoFi World Debit Mastercard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@jaysmoneyguides',
    creator: '@jaysmoneyguides',
    title: `SoFi Checking & Savings, Loans & Refi | ${SITE_NAME}`,
    description: 'Honest SoFi guide with current Dec 2026 rates, bonuses, and referral disclosure.',
    images: [`${SITE}/images/sofi/2.svg`],
  },
  robots: { index: true, follow: true },
};

// ── Referral link config ──────────────────────────────────────────────────────
// /go/sofi-* redirects to Jay's personal SoFi invite links (app/go/[campaign]).
// UTM params identify the placement; the redirect logs them with the click.

const utm = (placement: string) =>
  `?utm_source=jaysmoneyguides&utm_medium=sofi-bank&utm_campaign=${placement}`;

const SOFI_LINKS = {
  personal: '/go/sofi-personal',
  student: '/go/sofi-student',
  medical: '/go/sofi-medical',
  private: '/go/sofi-private',
  money: '/go/sofi-money',
  rules: 'https://www.sofi.com/referral-program/?hidenav=once#official-rules',
};

// ── Images (official SoFi promotional imagery — see public/images/sofi/SOURCES.md)

const IMAGES = {
  hero: {
    src: '/images/sofi/2.svg',
    width: 1280,
    height: 555,
    alt: 'SoFi mobile app Banking screen showing checking and savings balances beside the SoFi World Debit Mastercard',
  },
  app: {
    src: '/images/sofi/1.svg',
    width: 1100,
    height: 1086,
    alt: 'SoFi app Banking tab with total available balance split between checking and savings, next to the SoFi debit card',
  },
  card: {
    src: '/images/sofi/3.svg',
    width: 1100,
    height: 1100,
    alt: 'White SoFi World Debit Mastercard on a pedestal, official SoFi product photo',
  },
  wallet: {
    src: '/images/sofi/4.svg',
    width: 1280,
    height: 672,
    alt: 'SoFi app debit card controls — freeze card, add to Apple Wallet, reset PIN — beside the physical SoFi debit card',
  },
};

// ── Product card data ─────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    key: 'money',
    href: SOFI_LINKS.money,
    badge: 'Banking · Start Here',
    badgeColor: 'bg-amber-500 text-slate-950',
    icon: '🏦',
    title: 'SoFi Checking and Savings',
    tagline: 'High-yield checking + savings, no account fees',
    description:
      'One account opening gives you both checking and savings through SoFi Bank, N.A., Member FDIC. With eligible direct deposit, savings earns 3.50% APY and checking 0.50% APY (rates current as of Dec 22, 2026; variable). New members can add a limited-time +1.10% APY boost for up to six months, and a first eligible direct deposit can earn a $50 or $400 bonus depending on the amount.',
    bullets: [
      '3.50% savings APY with eligible direct deposit (Dec 22, 2026; variable)',
      'New members: up to 4.60% APY with +1.10% boost for up to 6 months',
      'Direct deposit bonus: $50 ($1,000–$4,999.99) or $400 ($5,000+) in 25 days',
      'No account, service, or maintenance fees; early paycheck up to 2 days',
      'FDIC insured through SoFi Bank, N.A.; debit Mastercard included',
    ],
    cta: 'Open SoFi Checking & Savings',
    note: 'Bonus/boost terms apply — first eligible direct deposit by Dec 31, 2027. Confirm the current offer on SoFi before opening.',
  },
  {
    key: 'personal',
    href: SOFI_LINKS.personal,
    badge: 'Most Popular',
    badgeColor: 'bg-emerald-500 text-slate-950',
    icon: '💳',
    title: 'Personal Loans',
    tagline: 'Consolidate debt or fund a major expense',
    description:
      'A fixed-rate installment loan you can use to consolidate higher-interest debt, cover a major expense, or simplify multiple payments into one. Fixed terms mean you know exactly when you\'ll be done.',
    bullets: [
      '$5,000–$100,000, fixed APRs published at 6.49%–35.49% with discounts (Dec 2026)',
      'No late fees and no prepayment penalty',
      'No-fee option available; optional origination fee (0%–7%) can lower the rate',
      'One monthly payment, one payoff date',
    ],
    cta: 'Check your rate',
    note: 'Rates and terms set by SoFi and subject to credit approval — confirm current details before applying.',
  },
  {
    key: 'student',
    href: SOFI_LINKS.student,
    badge: 'Refinancing',
    badgeColor: 'bg-sky-500 text-white',
    icon: '🎓',
    title: 'Student Loan Refinancing',
    tagline: 'Simplify existing student debt',
    description:
      'Already have student loans and want to explore refinancing? SoFi student loan refi lets you consolidate federal and/or private loans into a single loan with new terms. This is for borrowers who have graduated and are actively repaying.',
    bullets: [
      'Combine multiple student loans into one payment',
      'May lower monthly payment or total cost — run your own math',
      'Refinancing federal loans converts them to private (you lose federal protections)',
      'Best suited for borrowers with stable income and strong credit',
    ],
    cta: 'Explore student refi',
    note: 'Refinancing federal loans means losing income-driven repayment options. Weigh this carefully.',
  },
  {
    key: 'private',
    href: SOFI_LINKS.private,
    badge: 'In-School',
    badgeColor: 'bg-violet-500 text-white',
    icon: '📚',
    title: 'Private Student Loans',
    tagline: 'Funding for current students',
    description:
      'For students currently enrolled who need additional funding beyond federal aid. Private student loans fill gaps when federal loans, grants, and scholarships don\'t fully cover your school costs. Always exhaust federal options first.',
    bullets: [
      'For currently enrolled students (not repayment)',
      'Use only after maxing out federal aid and scholarships',
      'Terms and rates depend on your credit (or a co-signer\'s)',
      'Check SoFi\'s current eligibility requirements before applying',
    ],
    cta: 'See private loan options',
    note: 'Exhaust all federal aid, grants, and scholarships before taking private loans.',
  },
  {
    key: 'medical',
    href: SOFI_LINKS.medical,
    badge: 'Specialty Refi',
    badgeColor: 'bg-teal-500 text-white',
    icon: '🏥',
    title: 'Medical Student Loan Refinancing',
    tagline: 'For healthcare professionals',
    description:
      'Refinancing designed specifically for medical school borrowers. If you\'ve completed medical school and are in residency, fellowship, or active practice, this product is worth exploring as an alternative to standard student loan refi.',
    bullets: [
      'Designed for MD, DO, DDS, DMD, and other health professionals',
      'May include options for residents and fellows still in training',
      'Separate from standard student loan refi — different terms may apply',
      'Confirm current eligibility and terms on SoFi\'s official page',
    ],
    cta: 'Explore medical refi',
    note: 'Available for qualifying healthcare professionals. Verify current terms at SoFi.',
  },
];

// ── FAQ ───────────────────────────────────────────────────────────────────────

const FAQS = [
  {
    q: 'What APY does SoFi Checking and Savings pay?',
    a: 'As of Dec 22, 2026, members with eligible direct deposit (or $5,000 in qualifying deposits every 31 days) earn 3.50% APY on savings and 0.50% APY on checking. New members can earn up to 4.60% APY for up to six months with the limited-time +1.10% APY boost. Rates are variable and can change — check the current rate sheet on sofi.com.',
  },
  {
    q: 'How does the SoFi direct deposit bonus work?',
    a: 'If you have never set up direct deposit with SoFi, SoFi totals your eligible direct deposits in the 25 days after the first one: $1,000–$4,999.99 earns $50 and $5,000 or more earns $400, paid into checking within 7 business days of completing the requirements. The first eligible direct deposit must arrive by Dec 31, 2027. Peer-to-peer transfers, check deposits, and tax refunds do not count.',
  },
  {
    q: 'Is SoFi a real bank? Is my money FDIC insured?',
    a: 'Yes. SoFi Checking and Savings is offered through SoFi Bank, N.A., Member FDIC, so deposits are FDIC insured up to $250,000 per depositor per ownership category, with additional coverage available through the SoFi Insured Deposit Program.',
  },
  {
    q: 'Does SoFi charge account fees?',
    a: 'SoFi charges no account, service, or maintenance fees for Checking and Savings. Transaction fees do apply to outgoing wire transfers, Instant Transfers, and global remittance transfers — see the SoFi Bank Fee Sheet for details.',
  },
  {
    q: 'What are SoFi personal loan rates and fees?',
    a: 'SoFi publishes fixed APRs of 6.49%–35.49% with all discounts (December 2026) on loans of $5,000–$100,000 over 2–7 years, subject to credit approval. There are no late fees and no prepayment penalty; a no-fee option exists, or you can choose an optional origination fee of 0%–7% in exchange for a lower rate.',
  },
  {
    q: 'Do I pay more if I use Jay\'s referral link?',
    a: 'No. The referral link costs you nothing extra. If you open an eligible SoFi product through it, Jay may receive a referral bonus from SoFi, and some offers include a welcome bonus for you. Eligibility and amounts are set by SoFi\'s referral program rules.',
  },
  {
    q: 'Should I refinance federal student loans with SoFi?',
    a: 'Only with eyes open: refinancing federal loans into a private SoFi loan permanently gives up federal protections like income-driven repayment and loan forgiveness programs. It can make sense for borrowers with stable income who will not use those programs, but run your own math first. This page is not financial advice.',
  },
];

// ── Structured data ───────────────────────────────────────────────────────────

function sofiSchemas() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'SoFi Checking & Savings, Personal Loans & Student Refi — Honest Guide',
      description:
        'Honest SoFi guide by Jay Lopez: Checking and Savings APY and direct deposit bonus (Dec 2026 terms), personal loans, and student loan refinancing, with full referral disclosure.',
      url: `${SITE}/sofi-bank`,
      dateModified: '2026-12-27',
      primaryImageOfPage: `${SITE}${IMAGES.hero.src}`,
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE },
      author: { '@type': 'Person', name: 'Jay Lopez', url: SITE },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'SoFi Bank', item: `${SITE}/sofi-bank` },
        ],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function SofiBankPage() {
  const sofiPosts = await getPostsByCategory('SoFi Bank');

  return (
    <>
      {sofiSchemas().map((schema, i) => (
        <JsonLd key={i} data={schema} />
      ))}

      <div className="min-h-screen bg-slate-950 text-white pb-20 sm:pb-0">

        {/* ── Breadcrumb ── */}
        <nav
          aria-label="Breadcrumb"
          className="border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-sm sticky top-[98px] z-20"
        >
          <ol className="mx-auto max-w-6xl px-4 py-2.5 flex items-center gap-1.5 text-xs text-slate-500 flex-wrap">
            <li>
              <Link href="/" className="hover:text-slate-300 transition-colors flex items-center gap-1">
                <Home className="w-3 h-3" aria-hidden="true" />
                Home
              </Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="w-3 h-3 text-slate-700" /></li>
            <li className="text-slate-200 font-medium" aria-current="page">SoFi Bank</li>
          </ol>
        </nav>

        {/* ── FTC Disclosure banner ── */}
        <div className="bg-blue-950/60 border-b border-blue-800/40">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-start gap-2.5 text-xs text-blue-200/80">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-blue-300 font-semibold">Advertising disclosure:</strong>{' '}
              This page contains SoFi referral links. If you open an eligible SoFi product through one of them,
              I may receive a referral bonus at no extra cost to you — and in some cases you may receive a welcome
              bonus too. I&apos;m not a financial advisor and nothing here is financial advice. Rates, fees, and
              terms are set by SoFi and change over time — always confirm current details on{' '}
              <a
                href="https://www.sofi.com"
                rel="nofollow sponsored noopener noreferrer"
                target="_blank"
                className="underline hover:text-blue-100 transition-colors"
              >
                SoFi&apos;s official site
              </a>
              {' '}before applying.{' '}
              <a
                href={SOFI_LINKS.rules}
                rel="nofollow sponsored noopener noreferrer"
                target="_blank"
                className="underline hover:text-blue-100 transition-colors"
              >
                See official referral program rules
              </a>.
            </p>
          </div>
        </div>

        {/* ── Hero ── */}
        <header className="relative border-b border-slate-800/60 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.07),_transparent_60%)] pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(59,130,246,0.06),_transparent_60%)] pointer-events-none" aria-hidden="true" />

          <div className="relative mx-auto max-w-6xl px-4 py-10 sm:py-14 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/25 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-400 mb-5">
                🏦 SoFi Bank Products · Updated Dec 27, 2026
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                SoFi Checking, Savings & Loans —{' '}
                <span className="bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">
                  What to Know Before You Apply
                </span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Current rates and bonuses, the fine print in plain English, and referral links clearly
                marked. Savings at <strong className="text-white">3.50% APY</strong> with eligible direct
                deposit (up to <strong className="text-white">4.60% APY</strong> for new members), a{' '}
                <strong className="text-white">$50–$400 direct deposit bonus</strong>, and no account fees —
                terms as of Dec 22, 2026.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`${SOFI_LINKS.money}${utm('hero')}`}
                  rel="nofollow sponsored noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black rounded-xl px-6 py-3.5 text-sm transition-colors min-h-[48px]"
                >
                  Open SoFi Checking & Savings
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-6 py-3.5 text-sm hover:border-emerald-500/50 hover:text-white transition-colors min-h-[48px]"
                >
                  Compare all SoFi products
                </a>
              </div>
              <p className="mt-3 text-[11px] text-slate-500">
                Referral link — I may earn a bonus if you open an account. Rates variable; confirm the current offer at SoFi.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  SoFi Bank, N.A., Member FDIC
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <BookOpen className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  {sofiPosts.length} in-depth guides
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Info className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  Not financial advice
                </div>
              </div>
            </div>

            <figure className="relative">
              <Image
                src={IMAGES.hero.src}
                width={IMAGES.hero.width}
                height={IMAGES.hero.height}
                alt={IMAGES.hero.alt}
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="w-full h-auto rounded-3xl border border-slate-800 shadow-2xl shadow-blue-950/40"
              />
              <figcaption className="mt-2 text-[11px] text-slate-500">
                Official SoFi imagery. Balances shown are illustrative, not a promise of earnings.
              </figcaption>
            </figure>
          </div>
        </header>

        {/* ── Checking & Savings spotlight ── */}
        <section className="mx-auto max-w-6xl px-4 py-10 sm:py-12" aria-labelledby="banking-heading">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center rounded-3xl border border-slate-800 bg-slate-900/40 p-5 sm:p-8">
            <figure>
              <Image
                src={IMAGES.app.src}
                width={IMAGES.app.width}
                height={IMAGES.app.height}
                alt={IMAGES.app.alt}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 520px"
                className="w-full h-auto rounded-2xl"
              />
            </figure>
            <div>
              <h2 id="banking-heading" className="text-xl sm:text-2xl font-black text-white mb-3">
                SoFi Checking and Savings, in one account
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                Open once and you get both checking and savings through SoFi Bank, N.A., Member FDIC —
                no account, service, or maintenance fees, a debit Mastercard, and paycheck access up to
                two days early with direct deposit.
              </p>
              <dl className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Savings APY</dt>
                  <dd className="text-2xl font-black text-emerald-300">3.50%</dd>
                  <dd className="text-[11px] text-slate-500">with eligible direct deposit · Dec 22, 2026</dd>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">New-member boost</dt>
                  <dd className="text-2xl font-black text-emerald-300">Up to 4.60%</dd>
                  <dd className="text-[11px] text-slate-500">+1.10% APY for up to 6 months, terms apply</dd>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Direct deposit bonus</dt>
                  <dd className="text-2xl font-black text-emerald-300">$50–$400</dd>
                  <dd className="text-[11px] text-slate-500">based on deposits in your first 25 days</dd>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Account fees</dt>
                  <dd className="text-2xl font-black text-emerald-300">$0</dd>
                  <dd className="text-[11px] text-slate-500">no account, service, or maintenance fees</dd>
                </div>
              </dl>
              <a
                href={`${SOFI_LINKS.money}${utm('banking-spotlight')}`}
                rel="nofollow sponsored noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black rounded-xl px-6 py-3.5 text-sm transition-colors min-h-[48px]"
              >
                Check the current SoFi offer
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
                Rates are variable and subject to change. Bonus: first eligible direct deposit by Dec 31, 2027;
                $50 for $1,000–$4,999.99 or $400 for $5,000+ in eligible direct deposits within 25 days.
                Referral link — I may earn a bonus at no extra cost to you.
              </p>
            </div>
          </div>
        </section>

        {/* ── Product cards ── */}
        <section id="products" className="mx-auto max-w-6xl px-4 py-4 sm:py-6" aria-labelledby="products-heading">
          <h2 id="products-heading" className="text-lg sm:text-xl font-black text-white mb-2">
            All SoFi Products
          </h2>
          <p className="text-sm text-slate-400 mb-8">
            Banking, personal loans, and student lending — each button uses my referral link and goes straight to SoFi.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <article
                key={product.key}
                className="group relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-200 overflow-hidden"
              >
                <div className="h-0.5 w-full bg-gradient-to-r from-blue-500/40 via-emerald-500/40 to-teal-500/40" />

                <div className="flex flex-col flex-1 p-5 gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl" role="img" aria-label={product.title}>{product.icon}</span>
                      <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${product.badgeColor}`}>
                        {product.badge}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-white leading-tight mb-1">
                      {product.title}
                    </h3>
                    <p className="text-xs text-emerald-400 font-semibold">{product.tagline}</p>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed flex-1">
                    {product.description}
                  </p>

                  <ul className="space-y-1.5">
                    {product.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <p className="text-[11px] text-slate-600 italic border-t border-slate-800 pt-3">
                    {product.note}
                  </p>

                  <a
                    href={`${product.href}${utm(`card-${product.key}`)}`}
                    rel="nofollow sponsored noopener noreferrer"
                    className="mt-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold rounded-xl px-4 py-3 text-sm transition-colors duration-150 touch-manipulation min-h-[48px] sm:min-h-[44px]"
                  >
                    {product.cta}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Card & app imagery ── */}
        <section className="mx-auto max-w-6xl px-4 py-10" aria-labelledby="app-heading">
          <h2 id="app-heading" className="text-lg sm:text-xl font-black text-white mb-2">
            The SoFi App & Debit Card
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            Manage checking and savings, freeze your card, and add it to Apple Wallet — all from the SoFi app.
          </p>
          <div className="grid gap-5 md:grid-cols-5">
            <figure className="md:col-span-3">
              <Image
                src={IMAGES.wallet.src}
                width={IMAGES.wallet.width}
                height={IMAGES.wallet.height}
                alt={IMAGES.wallet.alt}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 680px"
                className="w-full h-auto rounded-3xl border border-slate-800"
              />
              <figcaption className="mt-2 text-[11px] text-slate-500">
                Official SoFi imagery: in-app debit card controls and digital wallet setup.
              </figcaption>
            </figure>
            <figure className="md:col-span-2">
              <Image
                src={IMAGES.card.src}
                width={IMAGES.card.width}
                height={IMAGES.card.height}
                alt={IMAGES.card.alt}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 440px"
                className="w-full h-auto rounded-3xl border border-slate-800 bg-white"
              />
              <figcaption className="mt-2 text-[11px] text-slate-500">
                The SoFi World Debit Mastercard, issued by SoFi Bank, N.A.
              </figcaption>
            </figure>
          </div>
          <div className="mt-6">
            <a
              href={`${SOFI_LINKS.money}${utm('app-section')}`}
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black rounded-xl px-6 py-3.5 text-sm transition-colors min-h-[48px]"
            >
              Open your SoFi account
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="mx-auto max-w-6xl px-4 pb-10" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-lg sm:text-xl font-black text-white mb-6">
            SoFi Questions, Answered Straight
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {FAQS.map((f) => (
              <article key={f.q} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
                <h3 className="text-sm font-black text-white mb-2">{f.q}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.a}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── "How these links work" explainer ── */}
        <section className="mx-auto max-w-6xl px-4 pb-10">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6">
            <h2 className="text-sm font-black text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              How the referral links on this page work
            </h2>
            <div className="grid sm:grid-cols-3 gap-4 text-sm text-slate-400 leading-relaxed">
              <div>
                <p className="font-semibold text-slate-200 mb-1.5">What happens when you click</p>
                <p>
                  The buttons go through a redirect (/go/sofi-*) that routes to my personal SoFi referral link.
                  SoFi tracks that you came from my referral so they can credit both of us per their program rules.
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-200 mb-1.5">What I earn</p>
                <p>
                  If you open an eligible product, SoFi may pay me a referral bonus. The specific amount, eligibility,
                  and rules are set by SoFi and change over time — see the{' '}
                  <a
                    href={SOFI_LINKS.rules}
                    rel="nofollow sponsored noopener noreferrer"
                    target="_blank"
                    className="text-blue-400 underline hover:text-blue-300 transition-colors"
                  >
                    official program rules
                  </a>.
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-200 mb-1.5">What this doesn&apos;t change</p>
                <p>
                  The referral relationship doesn&apos;t change what I write. I include the same caveats and
                  the same warnings I&apos;d give a friend. The links cost you nothing extra and in
                  some cases include a welcome bonus for you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── In-depth guides ── */}
        {sofiPosts.length > 0 && (
          <section
            className="mx-auto max-w-6xl px-4 pb-14"
            aria-labelledby="guides-heading"
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 id="guides-heading" className="text-lg sm:text-xl font-black text-white">
                  In-Depth SoFi Guides
                </h2>
                <p className="text-sm text-slate-400 mt-0.5">
                  Full articles that dig deeper into each product
                </p>
              </div>
              <Link
                href="/category/SoFi%20Bank"
                className="shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                All guides
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sofiPosts.slice(0, 6).map((post, i) => (
                <PostCard key={post.id} post={post} priority={i < 2} />
              ))}
            </div>
          </section>
        )}

        {/* ── Bottom CTA ── */}
        <section className="border-t border-slate-800/60 bg-slate-900/30">
          <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <p className="font-black text-white text-base">More honest money guides</p>
              <p className="text-slate-400 text-sm mt-0.5">
                Offers and programs, real numbers, and free ebooks — all on JaysMoneyGuides.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/offers"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-5 py-2.5 text-sm hover:border-emerald-500/50 hover:text-white transition-colors"
              >
                Offers & Programs
              </Link>
              <Link
                href="/numbers"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 text-slate-200 font-semibold px-5 py-2.5 text-sm hover:border-emerald-500/50 hover:text-white transition-colors"
              >
                My Numbers
              </Link>
              <Link
                href="/ebooks"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-slate-950 font-bold px-5 py-2.5 text-sm hover:bg-emerald-400 transition-colors"
              >
                Browse Free eBooks
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Sticky mobile referral CTA ── */}
        <div className="fixed inset-x-0 bottom-0 z-30 sm:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur px-4 py-3">
          <a
            href={`${SOFI_LINKS.money}${utm('sticky-mobile')}`}
            rel="nofollow sponsored noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-emerald-500 active:bg-emerald-600 text-slate-950 font-black rounded-xl px-4 py-3.5 text-sm min-h-[48px]"
          >
            Open SoFi Checking & Savings
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
          <p className="mt-1.5 text-center text-[10px] text-slate-500">
            Referral link · 3.50% savings APY w/ direct deposit (Dec 2026, variable)
          </p>
        </div>

      </div>
    </>
  );
}
