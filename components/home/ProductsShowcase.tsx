import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BookCard, type BookCardProps } from '@/components/ui/BookCard';

/**
 * Digital Products — one consolidated showcase (the brief's answer to the
 * old homepage's three overlapping store sections). Compacted 2026-12-07
 * at Jay's order: sixteen books as small cards in a 4×4 grid (4 across on
 * desktop, 3 on medium, 2 on mobile) — cover, title and price only. The
 * site's own books link to their /ebooks/[slug] pages; the Guide Vault
 * books link to their Vault pages (with a Gumroad link on the card), and
 * the Guide Vault + Gumroad stores stay one tap away in the strip below.
 */
export function ProductsShowcase({ books }: { books: BookCardProps[] }) {
  return (
    <section className="bg-white" aria-labelledby="products-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h2
              id="products-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] leading-tight"
            >
              Go Further With Step-by-Step Playbooks
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Take your learning further with practical digital resources designed to help you
              understand online business strategies and put them into action.
            </p>
          </div>
          <Link
            href="/ebooks"
            className="inline-flex items-center gap-1.5 text-base font-bold text-[#3478F6] hover:text-[#2b66d6] transition-colors py-2"
          >
            View all products <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {books.map((book) => (
            <BookCard key={book.href + book.title} {...book} />
          ))}
        </div>

        {/* Cross-store strip — the two other storefronts, preserved */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-[#E9EEF4] bg-[#F6F8FB] px-6 py-5">
          <p className="flex-1 text-[15px] leading-relaxed text-slate-600">
            <span className="font-bold text-[#172033]">Prefer another store?</span> The same
            playbooks are also available at The Guide Vault and in my Gumroad store — same books,
            your choice of checkout.
          </p>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://the-guide-vault.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#172033]/15 hover:border-[#3478F6] hover:text-[#3478F6] text-[#172033] font-bold px-5 py-2.5 text-sm transition-colors min-h-[44px]"
            >
              The Guide Vault
            </a>
            <a
              href="https://jaysmoneyguides.gumroad.com?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#172033]/15 hover:border-[#3478F6] hover:text-[#3478F6] text-[#172033] font-bold px-5 py-2.5 text-sm transition-colors min-h-[44px]"
            >
              Gumroad Store
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
