import type { Metadata } from 'next';
import Link from 'next/link';
import { getPostBySlug } from '@/lib/posts';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { SITE, SITE_NAME, faqSchema } from '@/lib/seo';
import {
  CheckCircle2, ChevronRight, Home,
  ArrowRight, ExternalLink, ShieldCheck, Download, Library,
} from 'lucide-react';

/**
 * Everything Bundle landing page — Jay's own product: all 20 paid
 * JaysMoneyGuides ebooks in one Gumroad bundle for $89.
 *
 * Why a dedicated page and not an entry in lib/landings.ts / lib/offers.ts:
 * those catalogs are ClickBank-only and append tracking IDs to CTAs. This
 * is Jay's own Gumroad product, so the page follows the dedicated-page
 * pattern used by app/landing/packed/page.tsx, with one byte-exact CTA:
 * https://jaysmoneyguides.gumroad.com/l/cwwxde
 *
 * Honesty rules for this page: the bundle is a set of written guides.
 * No income promises, no earnings claims, no popularity or sales claims.
 * Prices below are the current individual list prices from The Guide
 * Vault; the summed total is simple arithmetic on those prices.
 */

const BUNDLE_URL = 'https://jaysmoneyguides.gumroad.com/l/cwwxde';
const PAGE_URL = `${SITE}/everything-bundle`;
const BUNDLE_PRICE = 89;
const TOTAL_PRICE = 240.8;

const BOOKS: { title: string; price: number }[] = [
  { title: 'Build a Successful Blog', price: 9.99 },
  { title: 'SEO Guide for Beginners', price: 9.99 },
  { title: 'SEO & Digital Empire Blueprint', price: 9.99 },
  { title: 'Affiliate Marketing Deluxe', price: 9.99 },
  { title: 'AI Voiceover Income with Speechelo', price: 9.99 },
  { title: 'Pinterest Traffic for Beginners', price: 9.99 },
  { title: "Debt Payoff & Your First $1,000: A No-Shame Starter Plan", price: 9.99 },
  { title: 'YouTube Shorts Growth: What the Numbers Actually Say', price: 9.99 },
  { title: 'Threads & Instagram Growth for Side Hustlers', price: 7.99 },
  { title: 'AI Side Hustles Playbook', price: 12.99 },
  { title: 'The $0 Email List: Build an Audience You Own, Then Sell to It Kindly', price: 12.99 },
  { title: 'Short-Form Video Income: A 30-Day Challenge', price: 12.99 },
  { title: 'Freelance First Client: Scripts, Prices, and Proof When You Have None', price: 12.99 },
  { title: "Etsy Digital Products: The Beginner's Shop Manual", price: 12.99 },
  { title: 'Copywriting Without Being Salesy: Words That Sell for People Who Hate Selling', price: 12.99 },
  { title: 'Faceless YouTube Channel Guide', price: 14.99 },
  { title: 'Indie Game Promo Playbook', price: 14.99 },
  { title: 'Sell Your First Digital Product: From Blank Page to Listed and Selling', price: 14.99 },
  { title: 'AI Tools for Small Business Owners: Save Hours Without Hiring', price: 14.99 },
  { title: "Your First Online Course in 14 Days: A Builder's Workshop", price: 14.99 },
];

const INCLUDED_NOTES = [
  'All 20 paid JaysMoneyGuides ebooks — the complete library, listed below with their individual prices',
  'Includes both January Reset titles: AI Side Hustles Playbook and Debt Payoff & Your First $1,000',
  'PDF format — read on any phone, tablet, or computer',
  'Instant download through Gumroad as soon as checkout completes',
  'One payment, one download — no subscription and nothing else to buy to get the books',
];

const FAQS = [
  {
    question: 'What exactly is in the Everything Bundle?',
    answer:
      'All 20 of my paid ebooks, listed in full on this page with their individual prices: blogging, SEO, affiliate marketing, AI side hustles and tools, faceless YouTube and Shorts, Pinterest, email lists, freelancing, Etsy, digital products, online courses, copywriting, indie game promotion, and a debt payoff starter plan. Bought one at a time at current list prices they add up to $240.80. The bundle is $89 for the same 20 books.',
  },
  {
    question: 'Are the two January Reset books included?',
    answer:
      'Yes. AI Side Hustles Playbook ($12.99 on its own) and Debt Payoff & Your First $1,000: A No-Shame Starter Plan ($9.99 on its own) are both part of the 20 books in the bundle.',
  },
  {
    question: 'How do I get the books after I buy?',
    answer:
      'Checkout and delivery run through Gumroad. When your payment completes, Gumroad gives you the download right away and emails you a receipt with your download link. The books are PDFs, so they open on any phone, tablet, or computer — no special app needed.',
  },
  {
    question: 'What about your two free ebooks?',
    answer:
      'Affiliate Marketing for Beginners and First Dollar Online are free everywhere, so they are not part of this paid bundle — there is no reason to pay for what is already free. You can grab both at no charge from my ebook store, bundle or no bundle.',
  },
  {
    question: 'I already own one or two of these. Is the bundle still worth it?',
    answer:
      'Do the same math this page does: the 20 books total $240.80 bought separately and the bundle is $89. If you already own a couple and want most of the rest, the bundle is still the cheaper route. If you only want one specific book, buy that one on its own — every title is also sold individually in my ebook store.',
  },
  {
    question: 'Will these ebooks make me money?',
    answer:
      'They are guides, not a guarantee. Each book lays out a method step by step — what to do, in what order, and the mistakes to skip — based on how I run my own projects. What you earn depends on the work you put in and your situation, and no book can promise you an income. Anyone who does promise that is selling you the promise, not a method.',
  },
  {
    question: 'Something went wrong with my download. What do I do?',
    answer:
      'Email me at jaysmoneyguides@zohomail.com with your Gumroad receipt and I will sort it out. Gumroad also keeps your purchases in your Gumroad library, so you can re-download from there anytime with the email you checked out with.',
  },
];

const RELATED_SLUGS = [
  'is-affiliate-marketing-worth-it',
  'how-to-start-a-blog',
  'write-blog-posts-faster',
];

export const metadata: Metadata = {
  title: 'The Everything Bundle — All 20 JaysMoneyGuides eBooks for $89',
  description:
    'Every paid JaysMoneyGuides ebook in one bundle: 20 books that total $240.80 bought separately, for $89. Blogging, SEO, AI side hustles, YouTube, digital products and more. Instant PDF download via Gumroad.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: `The Everything Bundle — All 20 JaysMoneyGuides eBooks for $89 | ${SITE_NAME}`,
    description:
      'All 20 paid JaysMoneyGuides ebooks in one bundle: $240.80 worth of guides for $89. Instant PDF download via Gumroad.',
    images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, alt: `The JaysMoneyGuides Everything Bundle — ${SITE_NAME}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `The Everything Bundle — All 20 JaysMoneyGuides eBooks for $89 | ${SITE_NAME}`,
    description:
      'All 20 paid JaysMoneyGuides ebooks in one bundle: $240.80 worth of guides for $89. Instant PDF download via Gumroad.',
    images: [`${SITE}/jay-affiliate-marketing-guides-hero.webp`],
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'The Everything Bundle — All 20 JaysMoneyGuides eBooks for $89',
  description:
    'The Everything Bundle collects all 20 paid JaysMoneyGuides ebooks — $240.80 at individual list prices — into one $89 Gumroad bundle with instant PDF download.',
  url: PAGE_URL,
  isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE },
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
  inLanguage: 'en-US',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'eBooks', item: `${SITE}/ebooks` },
    { '@type': 'ListItem', position: 3, name: 'Everything Bundle', item: PAGE_URL },
  ],
};

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'JaysMoneyGuides Everything Bundle — All 20 eBooks',
  description:
    'All 20 paid JaysMoneyGuides ebooks in one bundle: blogging, SEO, affiliate marketing, AI side hustles, faceless YouTube, Pinterest, email marketing, freelancing, Etsy, digital products, online courses, copywriting, and debt payoff. PDF format, instant download via Gumroad.',
  url: PAGE_URL,
  brand: { '@type': 'Brand', name: SITE_NAME },
  offers: {
    '@type': 'Offer',
    url: BUNDLE_URL,
    priceCurrency: 'USD',
    price: BUNDLE_PRICE,
    availability: 'https://schema.org/InStock',
    seller: { '@type': 'Organization', name: SITE_NAME },
  },
};

function CtaButton({ label }: { label: string }) {
  return (
    <a
      href={BUNDLE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-extrabold rounded-xl px-6 py-3.5 transition-colors"
    >
      {label}
      <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

export default async function EverythingBundlePage() {
  const relatedPosts = (
    await Promise.all(RELATED_SLUGS.map((s) => getPostBySlug(s)))
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd data={webPageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={productSchema} />
      <JsonLd data={faqSchema(FAQS)} />

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
                  <Home className="w-3 h-3" aria-hidden="true" />
                  Home
                </Link>
              </li>
              <li aria-hidden><ChevronRight className="w-3 h-3 text-slate-600" /></li>
              <li>
                <Link href="/ebooks" className="hover:text-white transition-colors">eBooks</Link>
              </li>
              <li aria-hidden><ChevronRight className="w-3 h-3 text-slate-600" /></li>
              <li className="text-slate-300">Everything Bundle</li>
            </ol>
          </nav>

          {/* Hero */}
          <header className="mb-10">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-[#7FB0FF] bg-[#2B66D6]/10 border-[#2B66D6]/30 mb-4">
              <Library className="w-3.5 h-3.5" aria-hidden="true" />
              The Complete Library · 20 eBooks · One Bundle
            </span>
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-5">
                  Every JaysMoneyGuides eBook. One bundle. $89.
                </h1>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-4">
                  I sell 20 paid ebooks in my store, one topic at a time: starting a blog, SEO,
                  affiliate marketing, AI side hustles, faceless YouTube, selling digital products,
                  freelancing, getting out of debt. The Everything Bundle is exactly what it sounds
                  like — all 20 of them, in one download, for one price.
                </p>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
                  Bought one at a time at their current list prices, the 20 books add up to{' '}
                  <strong className="text-white">$240.80</strong>. The bundle is{' '}
                  <strong className="text-white">$89</strong> — you save{' '}
                  <strong className="text-white">$151.80</strong>, and you get the whole shelf
                  today instead of picking it up a book at a time.
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/jay-character-small.webp"
                alt="Jay, the JaysMoneyGuides mascot"
                width={160}
                height={160}
                className="hidden sm:block w-32 h-32 lg:w-40 lg:h-40 object-contain shrink-0"
              />
            </div>

            {/* Price math strip */}
            <div className="grid grid-cols-3 gap-3 mb-8 text-center">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl px-3 py-4">
                <p className="text-xl sm:text-2xl font-extrabold text-white">20</p>
                <p className="text-xs text-slate-400 mt-1">paid ebooks included</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl px-3 py-4">
                <p className="text-xl sm:text-2xl font-extrabold text-white">$240.80</p>
                <p className="text-xs text-slate-400 mt-1">total if bought separately</p>
              </div>
              <div className="bg-[#0F766E]/15 border border-[#0F766E]/40 rounded-2xl px-3 py-4">
                <p className="text-xl sm:text-2xl font-extrabold text-white">$89</p>
                <p className="text-xs text-slate-400 mt-1">bundle price — save $151.80</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <CtaButton label="Get the Everything Bundle — $89" />
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-400">
                <Download className="w-4 h-4" aria-hidden="true" />
                Instant PDF download via Gumroad
              </span>
            </div>
          </header>

          {/* What's inside */}
          <section aria-label="What is in the Everything Bundle" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-3">What&apos;s inside</h2>
            <ul className="space-y-3 mb-6">
              {INCLUDED_NOTES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#2B66D6] shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
            <h3 className="text-base font-bold text-white mb-3">All 20 books, with their individual prices</h3>
            <ol className="divide-y divide-slate-800 border border-slate-800 rounded-xl overflow-hidden">
              {BOOKS.map((b, i) => (
                <li key={b.title} className="flex items-baseline justify-between gap-4 bg-slate-950/40 px-4 py-3">
                  <span className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    <span className="text-slate-500 mr-2">{i + 1}.</span>{b.title}
                  </span>
                  <span className="text-sm font-semibold text-slate-400 whitespace-nowrap">${b.price.toFixed(2)}</span>
                </li>
              ))}
              <li className="flex items-baseline justify-between gap-4 bg-slate-900 px-4 py-3">
                <span className="text-sm sm:text-base font-bold text-white">Total, bought separately</span>
                <span className="text-sm font-bold text-white whitespace-nowrap">${TOTAL_PRICE.toFixed(2)}</span>
              </li>
              <li className="flex items-baseline justify-between gap-4 bg-[#0F766E]/15 px-4 py-3">
                <span className="text-sm sm:text-base font-bold text-white">Everything Bundle price</span>
                <span className="text-sm font-bold text-white whitespace-nowrap">$89.00</span>
              </li>
            </ol>
            <p className="text-sm text-slate-400 leading-relaxed mt-5">
              Individual prices are the current list prices in{' '}
              <Link href="/ebooks" className="text-[#7FB0FF] hover:text-white underline underline-offset-2">my ebook store</Link>
              {' '}and on Gumroad. Every book on this list is also sold on its own — the bundle
              simply costs less than the shelf.
            </p>
          </section>

          {/* Who it's for */}
          <section aria-label="Who the Everything Bundle is for" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Who this bundle is for</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              It is for the person starting an online income project who keeps hitting the same
              wall: the blog post answers one question, and the next question is in a different
              book. If you are building a blog, a channel, or a small digital product business
              and you want the whole set of playbooks on your shelf from day one — the traffic
              books next to the product books next to the money-management book — this is the
              cheapest way I sell them.
            </p>
            <p className="text-base text-slate-300 leading-relaxed mb-6">
              It is also for readers who already picked up one or two of my books and came back
              for more. And to be straight about who it is <em>not</em> for: if you only need one
              topic, buy that one book. The bundle makes sense when you want most of the shelf,
              not a single title.
            </p>
          </section>

          {/* How it works */}
          <section aria-label="How the Everything Bundle works" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">How it works</h2>
            <ol className="space-y-4">
              <li className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-base font-bold text-white mb-1.5">
                  <span className="text-[#2B66D6] mr-2">1.</span>Click through to Gumroad
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  The button on this page takes you to the Everything Bundle on my Gumroad store,
                  where checkout happens. Gumroad handles the payment — I never see your card details.
                </p>
              </li>
              <li className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-base font-bold text-white mb-1.5">
                  <span className="text-[#2B66D6] mr-2">2.</span>Download your books
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  As soon as checkout completes, Gumroad gives you the download and emails your
                  receipt with the link. All 20 books are PDFs — they open on any phone, tablet,
                  or computer, and they stay in your Gumroad library for re-download.
                </p>
              </li>
              <li className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-base font-bold text-white mb-1.5">
                  <span className="text-[#2B66D6] mr-2">3.</span>Start with the book that matches your next step
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  No required order. Starting from zero, pick up First Dollar Online free from
                  the store first, then open Build a Successful Blog or AI Side Hustles Playbook.
                  Already selling something? Go straight to the traffic and copywriting books.
                </p>
              </li>
            </ol>
          </section>

          {/* Honest note */}
          <section aria-label="The honest note" className="mb-10 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white mb-3">The honest note</h2>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              These are written guides — step-by-step methods from the projects I actually run,
              with the order to do things in and the mistakes to skip. They are not a promise of
              income, and I will not dress them up as one: what any method earns depends on the
              work put in. What the bundle honestly is: my complete library, at less than half
              the price of buying it book by book, delivered instantly.
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              And the two books I give away free — Affiliate Marketing for Beginners and First
              Dollar Online — stay free. They are not counted in the 20, and you never need this
              bundle to get them.
            </p>
          </section>

          {/* FAQ */}
          <section aria-label="Everything Bundle questions" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-4">Frequently asked questions</h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <div key={f.question} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">{f.question}</h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Final CTA */}
          <section aria-label="Get the Everything Bundle" className="mb-12 bg-[#2B66D6]/10 border border-[#2B66D6]/30 rounded-2xl p-6 text-center">
            <ShieldCheck className="w-6 h-6 text-[#2B66D6] mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-xl font-extrabold text-white mb-2">The whole library, one download</h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto mb-5">
              All 20 paid JaysMoneyGuides ebooks — $240.80 bought separately — for $89.
              Checkout and instant delivery through Gumroad.
            </p>
            <CtaButton label="Get the Everything Bundle — $89" />
            <p className="text-xs text-slate-500 mt-3">PDF format · Instant download · One payment, no subscription</p>
          </section>

          {/* Related guides */}
          {relatedPosts.length > 0 && (
            <aside aria-label="Related guides" className="mb-4">
              <h2 className="text-xl font-extrabold text-white mb-5">Related guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedPosts.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/guide/${r.slug}`}
                    className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-all hover:-translate-y-0.5"
                  >
                    <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-2 text-[#7FB0FF] bg-[#2B66D6]/10 border-[#2B66D6]/30">
                      {r.category}
                    </span>
                    <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug line-clamp-2 transition-colors mb-2">
                      {r.title}
                    </p>
                    <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-[#7FB0FF] transition-colors font-medium">
                      Read guide
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link
                  href="/ebooks"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 rounded-xl px-4 py-2.5 transition-all"
                >
                  Browse the ebook store instead
                </Link>
              </div>
            </aside>
          )}

          {/* Footer note */}
          <footer className="border-t border-slate-800 pt-6 mt-10">
            <p className="text-xs text-slate-500 leading-relaxed">
              The Everything Bundle is my own product, sold through my Gumroad store. Questions
              before or after you buy: jaysmoneyguides@zohomail.com. Individual ebook prices on
              this page are the current list prices and can change; the bundle price is what
              Gumroad shows at checkout.
            </p>
          </footer>

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
