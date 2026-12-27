import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { offerPrimaryImage } from '@/lib/offer-images';

/**
 * Rewards & Earn Apps — Freecash, Triumph Arcade, Packed and Tilt Rips.
 * These are referral/rewards apps, NOT ClickBank programs, so they live in
 * their own section, separate from ClickBank Offers & Reviews. Images are
 * the apps' official screenshots/artwork (lib/offer-images.ts).
 */
const APPS = [
  {
    slug: 'freecash',
    name: 'Freecash',
    href: '/offers/freecash',
    blurb:
      'Play games, try apps and take surveys for rewards. Free to join with my link for a $10 bonus — side rewards, not income.',
  },
  {
    slug: 'triumph',
    name: 'Triumph Arcade',
    href: '/offers/triumph',
    blurb:
      'Skill games on iPhone. Code VJAMOLD spins for $1–$100 in promo cash — in-app play only, never withdrawable. 18+, entry fees are real money.',
  },
  {
    slug: 'packed',
    name: 'Packed',
    href: '/landing/packed',
    blurb:
      'Rip digital packs of real graded trading cards. Code RWURZ9 at signup — pulls are random, entertainment not income. 18+, US, iPhone.',
  },
  {
    slug: 'tilt-rips',
    name: 'Tilt Rips',
    href: '/offers/tilt-rips',
    blurb:
      'Rip digital packs of real Pokémon, One Piece and sports cards — vault, sell back, or ship pulls. Code HMB2SY gets a free Dollar Pack.',
  },
];

export function EarnAppsSection() {
  return (
    <section className="bg-[#F6F8FB] border-y border-[#E9EEF4]" aria-labelledby="earn-apps-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h2
            id="earn-apps-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] leading-tight"
          >
            Rewards &amp; Earn Apps
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Separate from the ClickBank programs above: these are referral and rewards apps I use
            myself. Rewards are promo or referral credit under each app&apos;s terms — Triumph
            promo cash is never withdrawable, pack pulls are random, and this is entertainment
            and side rewards, not income.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {APPS.map((app) => {
            const img = offerPrimaryImage(app.slug);
            return (
              <article
                key={app.slug}
                className="flex flex-col bg-white border border-[#E9EEF4] rounded-2xl p-5 transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/5"
              >
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    className="w-full h-48 object-contain bg-slate-950 rounded-xl border border-slate-200 mb-4"
                  />
                )}
                <h3 className="text-lg font-bold text-[#101827] leading-tight">{app.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">{app.blurb}</p>
                <Link
                  href={app.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#2B66D6] hover:text-[#1F54B8] transition-colors py-2"
                >
                  See the honest overview <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
