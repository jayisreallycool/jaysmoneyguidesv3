import Link from 'next/link';
import { ACTIVE_OFFERS } from '@/lib/offers';

/**
 * "Recommended tools & offers" strip shown at the end of every guide,
 * right after the article body. One line per active ClickBank offer,
 * linking internally to its /funnel page (the one primary page per
 * offer, which carries the tracked HopLink onward). Names and
 * descriptors come from lib/offers.ts
 * so the wording always matches the offer pages. Display order is fixed
 * here: Speechelo first, Click Wealth System last.
 */
const ORDER = ['speechelo', 'sqribble', 'prezentar', 'instadoodle', 'click-wealth-system'];

export function RecommendedOffers() {
  const offers = ORDER.flatMap((slug) => {
    const offer = ACTIVE_OFFERS.find((o) => o.slug === slug);
    return offer ? [offer] : [];
  });
  if (offers.length === 0) return null;
  return (
    <section aria-label="Recommended tools and offers" className="mt-12">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
        <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
          Recommended tools &amp; offers
        </h2>
        <ul className="mt-4 space-y-3">
          {offers.map((offer) => (
            <li key={offer.slug} className="text-sm leading-relaxed">
              <Link
                href={`/funnel/${offer.slug}`}
                className="font-semibold text-emerald-400 underline decoration-emerald-400/30 underline-offset-4 hover:text-emerald-300"
              >
                {offer.name}
              </Link>
              <span className="text-slate-400"> — {offer.tagline}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-slate-800 pt-4 text-sm leading-relaxed">
          <span className="font-semibold text-slate-300">More programs I recommend:</span>{' '}
          <Link
            href="/guide/kit-email-marketing-for-creators"
            className="font-semibold text-emerald-400 underline decoration-emerald-400/30 underline-offset-4 hover:text-emerald-300"
          >
            Kit — email marketing for creators
          </Link>
          <span className="text-slate-500"> · </span>
          <Link
            href="/tools"
            className="font-semibold text-emerald-400 underline decoration-emerald-400/30 underline-offset-4 hover:text-emerald-300"
          >
            See all 24 affiliate programs I use
          </Link>
        </p>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Full details, honest pros and cons, and current pricing for each tool are on its review page.
        </p>
      </div>
    </section>
  );
}
