import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ACTIVE_OFFERS } from '@/lib/offers';
import { FUNNELS } from '@/lib/funnels';

/**
 * Quick Starts — the five ClickBank programs, each as a short bridge page:
 * the problem it solves, how it works, the real price and who should skip
 * it. Names and taglines come from lib/offers.ts so the wording always
 * matches the offer pages; the card order follows lib/funnels.ts. The
 * sixth card routes to /offers#clickbank. Freecash, Triumph Arcade,
 * Packed and Tilt Rips are not ClickBank programs — they live in the
 * separate Rewards & Earn Apps section (EarnAppsSection).
 */
export function QuickStartSection() {
  const cards = FUNNELS.flatMap((funnel) => {
    const offer = ACTIVE_OFFERS.find((o) => o.slug === funnel.slug);
    return offer ? [{ funnel, offer }] : [];
  });
  if (cards.length === 0) return null;

  return (
    <section className="bg-white border-y border-[#E9EEF4]" aria-labelledby="quick-starts-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h2
              id="quick-starts-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] leading-tight"
            >
              Quick Starts for the Tools I Recommend
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Every program below has a full review on this site. These quick-start pages are the
              short version: the problem it solves, how it works, the real price, and who should
              skip it — then the official site, if you want it.
            </p>
          </div>
          <Link
            href="/offers"
            className="inline-flex items-center gap-1.5 text-base font-bold text-[#2B66D6] hover:text-[#2b66d6] transition-colors py-2"
          >
            See all offers &amp; programs <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <p className="mt-5 text-sm text-slate-600">
          Disclosure: the quick-start pages carry affiliate links. If you buy through them, I may
          earn a commission at no extra cost to you — it helps keep the guides free.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ funnel, offer }) => (
            <article
              key={funnel.slug}
              className="flex flex-col bg-white border border-[#E9EEF4] rounded-2xl p-6 transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <h3 className="text-lg font-bold text-[#101827] leading-tight">{offer.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">{offer.tagline}</p>
              <div className="mt-6 pt-5 border-t border-[#E9EEF4] flex flex-wrap items-center gap-3">
                <Link
                  href={`/funnel/${funnel.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-5 py-2.5 text-sm transition-colors min-h-[44px]"
                >
                  Quick-start walkthrough
                </Link>
                <Link
                  href={`/offers/${offer.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2B66D6] hover:text-[#2b66d6] transition-colors py-2"
                >
                  Full review <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}

          <article className="flex flex-col bg-[#F6F8FB] border border-[#E9EEF4] rounded-2xl p-6 transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/5">
            <h3 className="text-lg font-bold text-[#101827] leading-tight">
              Every program, one page
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">
              The five ClickBank programs above, each with honest notes, pricing and the affiliate
              disclosure up front. Rewards apps live in their own section below.
            </p>
            <div className="mt-6 pt-5 border-t border-[#E9EEF4] flex flex-wrap items-center gap-3">
              <Link
                href="/offers"
                className="inline-flex items-center gap-2 rounded-xl border border-[#172033]/15 hover:border-[#2B66D6] hover:text-[#2B66D6] text-[#172033] font-bold px-5 py-2.5 text-sm transition-colors min-h-[44px]"
              >
                Browse all offers <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
