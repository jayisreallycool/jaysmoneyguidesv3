import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import { formatPrice } from '@/lib/products';
import type { Product } from '@/lib/types';

/**
 * Digital Products — one consolidated showcase (the brief's answer to the
 * old homepage's three overlapping store sections). Four real books with
 * real covers, prices and chapter lists from lib/products; every purchase
 * still happens on the existing /ebooks/[slug] pages, and the Guide Vault
 * + Gumroad stores stay one tap away in the strip below.
 */
export function ProductsShowcase({ products }: { products: Product[] }) {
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

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="group relative flex flex-col bg-white border border-[#E9EEF4] rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-0.5"
            >
              <Link
                href={`/ebooks/${product.slug}`}
                aria-label={`${product.title} — product details`}
                className="absolute inset-0 z-10 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
              />
              <div className="relative aspect-[3/4] max-h-64 w-full overflow-hidden bg-[#F6F8FB]">
                <Image
                  src={product.coverImage}
                  alt={`${product.title} cover`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                {product.isFree && (
                  <span className="absolute top-3 left-3 bg-[#18A999] text-white text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    Free
                  </span>
                )}
              </div>
              <div className="flex flex-col flex-1 p-5">
                <h3 className="text-base font-bold text-[#101827] leading-snug">{product.title}</h3>
                <p className="mt-1 text-sm text-slate-500 leading-snug">{product.subtitle}</p>
                <ul className="mt-4 space-y-1.5 flex-1">
                  {product.previewChapters.slice(0, 3).map((chapter) => (
                    <li key={chapter} className="flex items-start gap-1.5 text-[13px] text-slate-600 leading-snug">
                      <Check className="w-3.5 h-3.5 text-[#18A999] shrink-0 mt-0.5" aria-hidden="true" />
                      {chapter.replace(/^Chapter \d+:\s*/, '')}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 pt-4 border-t border-[#E9EEF4] flex items-center justify-between">
                  <span className="text-lg font-extrabold text-[#101827]">
                    {product.isFree ? 'Free' : formatPrice(product.priceCents)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3478F6]">
                    {product.isFree ? 'Get the free book' : 'View details'}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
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
              href="https://jaysmoneyguides.gumroad.com"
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
