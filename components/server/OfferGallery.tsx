import { offerImages } from '@/lib/offer-images';

/**
 * Real product image gallery for an offer. Images are vendor-official
 * product imagery self-hosted under public/images/offers/ (see
 * lib/offer-images.ts) — never generated, never stock.
 *
 * Every image fills its card edge-to-edge (full width, object-cover, no
 * letterbox gaps). Portrait app screenshots (Freecash, Triumph, Tilt
 * Rips, Packed) render as a row of tall full-width cards; landscape
 * product shots render as one wide primary plus a two-up strip.
 */
export function OfferGallery({ slug, name }: { slug: string; name: string }) {
  const images = offerImages(slug);
  if (images.length === 0) return null;
  const [primary, ...rest] = images;
  const portrait = primary.height > primary.width;

  if (portrait) {
    return (
      <section aria-label={`${name} product images`} className="mb-10">
        <h2 className="text-xl font-extrabold text-white mb-4">{name} in pictures</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <figure key={img.src} className="min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading={i === 0 ? undefined : 'lazy'}
                className="block w-full aspect-[9/16] object-cover object-top rounded-2xl border border-slate-800"
              />
              <figcaption className="text-xs text-slate-500 mt-2">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section aria-label={`${name} product images`} className="mb-10">
      <h2 className="text-xl font-extrabold text-white mb-4">{name} in pictures</h2>
      <figure className="mb-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={primary.src}
          alt={primary.alt}
          width={primary.width}
          height={primary.height}
          className="block w-full aspect-[16/9] object-cover object-center rounded-2xl border border-slate-800"
        />
        <figcaption className="text-xs text-slate-500 mt-2">{primary.caption}</figcaption>
      </figure>
      {rest.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {rest.map((img) => (
            <figure key={img.src} className="min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                className="block w-full aspect-[4/3] object-cover object-center rounded-2xl border border-slate-800"
              />
              <figcaption className="text-xs text-slate-500 mt-2">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
