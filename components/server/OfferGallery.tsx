import { offerImages } from '@/lib/offer-images';

/**
 * Real product image gallery for an offer: one large primary image plus a
 * strip of the remaining real screenshots. Images are vendor-official
 * product imagery self-hosted under public/images/offers/ (see
 * lib/offer-images.ts) — never generated, never stock.
 */
export function OfferGallery({ slug, name }: { slug: string; name: string }) {
  const images = offerImages(slug);
  if (images.length === 0) return null;
  const [primary, ...rest] = images;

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
          className="w-full max-h-[480px] object-contain bg-slate-900 rounded-2xl border border-slate-800"
        />
        <figcaption className="text-xs text-slate-500 mt-2">{primary.caption}</figcaption>
      </figure>
      {rest.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {rest.map((img) => (
            <figure key={img.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                className="w-full h-56 object-contain bg-slate-900 rounded-2xl border border-slate-800"
              />
              <figcaption className="text-xs text-slate-500 mt-2">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
