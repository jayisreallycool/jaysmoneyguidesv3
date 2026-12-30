import { offerCardImage } from '@/lib/offer-images';

/**
 * Card image for an offer. Rewards apps use a 1200x675 banner composed
 * from their official screenshots shown whole; other offers show their
 * primary official image whole (object-contain) on a dark backdrop.
 * Nothing is ever object-cover cropped — portrait screenshots in wide
 * cards lose their headline text that way (Jay, 2026-12-30).
 */
export function OfferCardImage({
  slug,
  className = 'mb-4',
}: {
  slug: string;
  className?: string;
}) {
  const img = offerCardImage(slug);
  if (!img) return null;
  const isBanner = img.width === 1200 && img.height === 675;
  return (
    <span
      className={`relative block w-full aspect-[16/9] overflow-hidden rounded-xl border border-slate-800 bg-slate-950 ${className}`}
    >
      {!isBanner && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={img.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading="lazy"
        className={
          isBanner
            ? 'relative block h-full w-full object-cover'
            : 'relative block h-full w-full object-contain p-2'
        }
      />
    </span>
  );
}
