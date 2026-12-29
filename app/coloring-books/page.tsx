import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/server/JsonLd';
import { AdUnit } from '@/components/client/AdUnit';
import { SITE, SITE_NAME, faqSchema, personSchema } from '@/lib/seo';
import { COLORING_BOOKS, COLORING_BOOK_FAQS, type ColoringBook } from '@/lib/coloring-books';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Hammer,
  Palette,
  Pencil,
  Ruler,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Kids Coloring Books — 80-Page Paperbacks',
  description:
    'A 20-book series of 80-page paperback coloring books for kids ages 4–8 — $13 each on Amazon. Big bold lines and a design-your-own page in every volume.',
  alternates: { canonical: `${SITE}/coloring-books` },
  openGraph: {
    type: 'website',
    url: `${SITE}/coloring-books`,
    title: `Coloring Books by Jay Lopez — ${SITE_NAME}`,
    description:
      'A 20-book series of 80-page coloring books for kids ages 4–8 — $13 paperbacks on Amazon, with a design-your-own activity page in every volume.',
    images: [
      {
        url: `${SITE}/coloring-books/circus-animals-party-time-v1.jpg`,
        width: 600,
        height: 776,
        alt: 'Circus Animals Party Time V1 coloring book cover',
      },
    ],
  },
};

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Coloring Books by Jay Lopez',
  description:
    'A 20-book series of 80-page paperback coloring books for children ages 4 to 8, published on Amazon by Jay Lopez.',
  url: `${SITE}/coloring-books`,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/author/jay-lopez` },
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
  hasPart: COLORING_BOOKS.map((b) => ({
    '@type': 'Book',
    name: b.title,
    description: b.theme,
    author: { '@type': 'Person', name: 'Jay Lopez' },
    ...(b.coverImage ? { image: `${SITE}${b.coverImage}` } : {}),
  })),
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Coloring Books by Jay Lopez', item: `${SITE}/coloring-books` },
  ],
};

const INCLUDED = [
  {
    icon: BookOpen,
    title: '80 pages in every book',
    text: '36 coloring scenes plus activity pages, each design followed by a blank back page so markers do not bleed through.',
  },
  {
    icon: Pencil,
    title: 'Big, bold lines',
    text: 'Thick outlines and wide-open spaces drawn for little hands — crayons, colored pencils, or markers.',
  },
  {
    icon: Sparkles,
    title: 'A design-your-own page',
    text: 'Every volume includes a special activity page where kids design their own hat, rocket, crown, shield, and more.',
  },
  {
    icon: Ruler,
    title: 'Large 8.5 x 11 pages',
    text: 'Full-size paperback pages, easy to color at home, in the classroom, or on a road trip.',
  },
];

const STATUS_BADGE: Record<ColoringBook['status'], { label: string; classes: string }> = {
  live: {
    label: 'Live on Amazon',
    classes: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  },
  'coming-soon': {
    label: 'Coming Soon',
    classes: 'text-sky-400 bg-sky-500/10 border-sky-500/25',
  },
  'in-production': {
    label: 'In Production',
    classes: 'text-amber-400 bg-amber-500/10 border-amber-500/25',
  },
};

function StatusButton({ book }: { book: ColoringBook }) {
  if (book.status === 'live' && book.amazonUrl) {
    return (
      <a
        href={book.amazonUrl}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className="mt-auto inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-extrabold rounded-xl px-4 py-2.5 transition-colors"
      >
        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
        Buy on Amazon
      </a>
    );
  }
  if (book.status === 'live') {
    return (
      <span className="mt-auto inline-flex items-center justify-center gap-2 bg-emerald-500 text-slate-950 text-sm font-extrabold rounded-xl px-4 py-2.5">
        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
        Live on Amazon
      </span>
    );
  }
  if (book.status === 'coming-soon') {
    return (
      <span className="mt-auto inline-flex items-center justify-center gap-2 bg-slate-800 text-white text-sm font-bold rounded-xl px-4 py-2.5">
        <Clock className="w-4 h-4" aria-hidden="true" />
        Coming soon on Amazon
      </span>
    );
  }
  return (
    <span className="mt-auto inline-flex items-center justify-center gap-2 bg-slate-800/60 text-slate-400 text-sm font-bold rounded-xl px-4 py-2.5">
      <Hammer className="w-4 h-4" aria-hidden="true" />
      In production
    </span>
  );
}

function BookCard({ book }: { book: ColoringBook }) {
  const badge = STATUS_BADGE[book.status];
  return (
    <article className="flex flex-col bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5">
      {book.coverImage ? (
        <img
          src={book.coverImage}
          alt={`${book.title} coloring book cover`}
          className="w-full aspect-[600/776] object-cover"
          width={600}
          height={776}
          loading="lazy"
        />
      ) : (
        <div
          className="w-full aspect-[600/776] bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border-b border-slate-800 flex flex-col items-center justify-center text-center px-6"
          role="img"
          aria-label={`${book.title} — cover coming soon`}
        >
          <Palette className="w-8 h-8 text-emerald-400/70 mb-4" aria-hidden="true" />
          <p className="text-lg font-extrabold text-white leading-snug mb-2">{book.title}</p>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">{book.theme}</p>
          <span className="inline-flex items-center border rounded-full px-2.5 py-1 text-[11px] font-bold text-slate-300 bg-slate-800/80 border-slate-700">
            Cover in production
          </span>
        </div>
      )}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="text-lg font-extrabold text-white leading-snug">{book.title}</h3>
          <span
            className={`inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0 ${badge.classes}`}
          >
            {badge.label}
          </span>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed mb-2">{book.theme}</p>
        <p className="text-xs font-semibold text-emerald-400/90 mb-3">
          Special feature: {book.feature}
        </p>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
          80 pages &bull; Ages 4–8 &bull; $13
        </p>
        <StatusButton book={book} />
      </div>
    </article>
  );
}

export default function ColoringBooksPage() {
  const live = COLORING_BOOKS.filter((b) => b.status === 'live');
  const ready = COLORING_BOOKS.filter((b) => b.status === 'coming-soon');
  const inProduction = COLORING_BOOKS.filter((b) => b.status === 'in-production');

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={personSchema()} />
      {COLORING_BOOK_FAQS.length >= 2 && <JsonLd data={faqSchema(COLORING_BOOK_FAQS)} />}

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="mb-10">
            <span className="inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border-emerald-500/25 mb-4">
              Children&rsquo;s Coloring Books
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Coloring Books by Jay Lopez
            </h1>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-3xl">
              A series of 20 coloring books for kids ages 4 to 8 — circus animals, dinosaurs,
              ocean friends, space explorers, and more. Every book is an 80-page paperback with
              big, bold lines little artists can actually finish, a special design-your-own
              activity page, and a blank page behind every design so markers stay put. The books
              are $13 each on Amazon, published one at a time — this page is the full catalog,
              with each book&rsquo;s status kept current.
            </p>
          </header>

          {/* What every book includes */}
          <section aria-label="What every book includes" className="mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {INCLUDED.map((item) => (
                <div key={item.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <item.icon className="w-5 h-5 text-emerald-400 mb-3" aria-hidden="true" />
                  <h2 className="text-sm font-extrabold text-white mb-1.5">{item.title}</h2>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Live on Amazon */}
          <section aria-label="Live on Amazon" className="mb-12">
            <h2 className="text-2xl font-extrabold text-white mb-2">Live on Amazon</h2>
            <p className="text-base text-slate-400 leading-relaxed mb-6">
              The first book in the series is published and available now.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {live.map((book) => (
                <BookCard key={book.slug} book={book} />
              ))}
            </div>
          </section>

          {/* Ready to publish */}
          <section aria-label="Ready to publish" className="mb-12">
            <h2 className="text-2xl font-extrabold text-white mb-2">Finished and coming soon</h2>
            <p className="text-base text-slate-400 leading-relaxed mb-6">
              These books are complete and on their way to Amazon — each one flips to Live
              on Amazon as it publishes.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ready.map((book) => (
                <BookCard key={book.slug} book={book} />
              ))}
            </div>
          </section>

          {/* In production */}
          {inProduction.length > 0 && (
          <section aria-label="In production" className="mb-12">
            <h2 className="text-2xl font-extrabold text-white mb-2">In production</h2>
            <p className="text-base text-slate-400 leading-relaxed mb-6">
              The rest of the series is being drawn now. Covers and release dates land here as
              each book is finished.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {inProduction.map((book) => (
                <BookCard key={book.slug} book={book} />
              ))}
            </div>
          </section>
          )}

          {/* About the author */}
          <section
            aria-label="About the author"
            className="mb-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8"
          >
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">About the Author</h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Jay Lopez creates fun, screen-free activity and coloring books for kids ages 4-8.
              His books use thick, bold lines and big open spaces so little artists can build
              confidence and creativity one page at a time — and every volume includes a special
              design-your-own activity page. Jay is also the founder of JaysMoneyGuides, where he
              publishes free guides and his real project numbers. More about him is on his{' '}
              <Link href="/author/jay-lopez" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">author page</Link>.
            </p>
          </section>

          {/* FAQ */}
          <section aria-label="Coloring book questions" className="mb-12">
            <h2 className="text-2xl font-extrabold text-white mb-4">Frequently asked questions</h2>
            <div className="space-y-4">
              {COLORING_BOOK_FAQS.map((f) => (
                <div key={f.question} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-1.5">{f.question}</h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How these books were made */}
          <section
            aria-label="How these books were made"
            className="mb-10 bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-6 sm:p-8"
          >
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
              Curious how these books get made?
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mb-5">
              The whole series is published through Amazon KDP, one book at a time. Jay wrote up
              the full process — the exact file specs, the real print-cost and royalty math at
              $13, and the mistakes the first book hit — in a free guide.
            </p>
            <Link
              href="/guide/how-to-publish-a-coloring-book-on-amazon-kdp"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl px-6 py-3.5 transition-colors"
            >
              Read how to publish a coloring book on Amazon KDP
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>

          {/* More from JaysMoneyGuides */}
          <aside aria-label="More from JaysMoneyGuides" className="mb-10">
            <h2 className="text-xl font-extrabold text-white mb-5">More from JaysMoneyGuides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href="https://the-guide-vault.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-all hover:-translate-y-0.5"
              >
                <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug mb-2">
                  The Guide Vault
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mb-2">
                  Jay&rsquo;s ebook store — practical guides on making money online, AI tools and publishing, from $7.99 — plus free starter guides.
                </p>
                <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
                  Browse the Vault
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
              <Link
                href="/game-assets"
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-all hover:-translate-y-0.5"
              >
                <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug mb-2">
                  Low-Poly 3D Game Assets
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mb-2">
                  Making a game with the kids — or for them? 381 ready-to-use 3D models with a commercial license.
                </p>
                <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
                  See the models
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
              <Link
                href="/guides"
                className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-all hover:-translate-y-0.5"
              >
                <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug mb-2">
                  Free guides
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mb-2">
                  Every free guide on the site — publishing, affiliate marketing, AI tools and side hustles, written from first-hand work.
                </p>
                <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
                  Read the guides
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </aside>

          {/* Ad: horizontal unit after the main content, before the footer */}
          <AdUnit kind="horizontal" className="mt-10" />
        </div>
      </div>
    </>
  );
}
