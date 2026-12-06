import Link from 'next/link';
import { Code2, ArrowRight, ChevronRight } from 'lucide-react';

const OFFERS = [
  {
    title: 'Landing Page',
    price: '$100 flat',
    sticker: '$100 Flat',
    stickerClass: 'from-emerald-400 to-teal-500 text-slate-950',
    cardClass: 'premium-card premium-card-emerald',
    detail: 'A high-converting landing page built around one offer and one goal.',
  },
  {
    title: 'Business Websites',
    price: '$80 / $200 / $500',
    sticker: 'From $80',
    stickerClass: 'from-violet-400 to-fuchsia-500 text-white',
    cardClass: 'premium-card',
    detail: 'WordPress, Shopify, or a fast Next.js site — packages by scope on Fiverr.',
  },
  {
    title: 'SaaS & Custom Builds',
    price: '$200 / $500 / $1,200',
    sticker: 'From $200',
    stickerClass: 'from-violet-400 to-fuchsia-500 text-white',
    cardClass: 'premium-card',
    detail: 'SaaS websites and landing pages built to turn visitors into signups.',
  },
];

const STACK_TERMS = ['High-End', 'Next.js', 'Cloud-Based', 'Self-Hosted', 'Postgres', 'SaaS'];

export function WebDevServicesSection() {
  return (
    <section aria-label="Web development services by Jay Lopez" className="scroll-mt-24">
      {/* Section header */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 text-white flex items-center justify-center shadow-lg shadow-violet-500/25 border border-violet-400/40" aria-hidden="true">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Need a Website{' '}
                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-emerald-300 bg-clip-text text-transparent">
                  Built?
                </span>
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/30">
                Services by Jay
              </span>
            </div>
            <p className="text-sm text-slate-300 mt-1.5">
              Premium sites, honestly priced — I build them, including this one. Options and a price before any work starts.
            </p>
          </div>
        </div>
        <Link
          href="/web-development-services"
          className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-violet-300 hover:text-violet-200 transition-colors"
          aria-label="See web development services and prices"
        >
          Services &amp; prices <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Stack terminology chips — the toolkit for client builds */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 mr-1">
          The stack I build with
        </span>
        {STACK_TERMS.map((term) => (
          <span
            key={term}
            className="inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-bold text-violet-200"
          >
            {term}
          </span>
        ))}
      </div>

      {/* Offer cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {OFFERS.map((offer) => (
          <Link
            key={offer.title}
            href="/web-development-services"
            className={`group flex flex-col rounded-2xl p-5 ${offer.cardClass}`}
          >
            <span className={`price-sticker absolute -top-3 -right-2 rounded-lg bg-gradient-to-br px-3 py-1.5 text-xs font-black uppercase tracking-wide ${offer.stickerClass}`}>
              {offer.sticker}
            </span>
            <h3 className="text-base font-black text-white group-hover:text-violet-200 transition-colors leading-tight">
              {offer.title}
            </h3>
            <p className="text-lg font-black text-violet-300 mt-1.5 leading-none">{offer.price}</p>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed flex-1">{offer.detail}</p>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-300 group-hover:text-violet-200 transition-colors mt-3">
              See details <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <Link
        href="/web-development-services"
        className="sm:hidden mt-3 flex items-center justify-center gap-1.5 min-h-[44px] text-xs font-bold text-violet-300 hover:text-violet-200 transition-colors"
        aria-label="See web development services and prices"
      >
        See services &amp; prices <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </section>
  );
}
