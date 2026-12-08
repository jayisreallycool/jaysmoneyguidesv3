import { ArrowRight } from 'lucide-react';
import { EbookCover } from '@/components/ui/EbookCover';

/**
 * Compact book card — the shared card for the homepage Digital Products
 * showcase and the /ebooks bookstore grid (Jay's 2026-12-07 compaction:
 * smaller books, four across). Cover, two-line-clamped title and price
 * only; the whole card is the tap target. Covers render through
 * EbookCover, so a missing cover file falls back to a typeset cover and
 * can never show as a broken image. Vault books carry a second, small
 * Gumroad link in the footer (raised above the card-wide link).
 * The Low-Poly 3D packs on /ebooks reuse this card with
 * coverAspect="square" — their covers are square group shots that a
 * portrait crop would cut into.
 */
export type BookCardProps = {
  href: string;
  external?: boolean;
  coverSrc: string;
  /** Cover box shape: 'portrait' (3:4, books) or 'square' (3D pack covers). */
  coverAspect?: 'portrait' | 'square';
  /** Overrides the default cover alt text (e.g. for the 3D packs). */
  coverAlt?: string;
  /** Route the cover through the next/image optimizer (see EbookCover). */
  coverOptimized?: boolean;
  title: string;
  /** Pre-formatted price label, e.g. "$9.99" or "Free" — data stays byte-exact at the call site. */
  priceLabel: string;
  isFree?: boolean;
  gumroadHref?: string;
  linkLabel?: string;
};

export function BookCard({
  href,
  external = false,
  coverSrc,
  coverAspect = 'portrait',
  coverAlt,
  coverOptimized = false,
  title,
  priceLabel,
  isFree = false,
  gumroadHref,
  linkLabel,
}: BookCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E9EEF4] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5">
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        aria-label={linkLabel ?? `${title} — ${priceLabel}`}
        className="absolute inset-0 z-10 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
      />
      <div className={`relative w-full overflow-hidden bg-[#F6F8FB] ${coverAspect === 'square' ? 'aspect-square' : 'aspect-[3/4]'}`}>
        <EbookCover
          src={coverSrc}
          optimized={coverOptimized}
          title={title}
          isFree={isFree}
          alt={coverAlt ?? `${title} ebook cover — by Jay Lopez`}
          className="absolute inset-0 h-full w-full"
        />
        {isFree && (
          <span className="absolute left-2.5 top-2.5 z-20 rounded-full bg-[#18A999] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
            Free
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <h3 className="line-clamp-2 min-h-[2.6em] text-sm font-bold leading-snug text-[#101827]">
          {title}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className={`text-[15px] font-extrabold ${isFree ? 'text-[#18A999]' : 'text-[#101827]'}`}>
            {priceLabel}
          </span>
          {gumroadHref ? (
            <a
              href={gumroadHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} on Gumroad — ${priceLabel}`}
              className="relative z-20 py-1 text-xs font-bold text-[#3478F6] transition-colors hover:text-[#2b66d6]"
            >
              Gumroad →
            </a>
          ) : (
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[#3478F6] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </div>
      </div>
    </article>
  );
}
