import Link from 'next/link';
import { Code2, ArrowRight, ChevronRight } from 'lucide-react';

const OFFERS = [
  {
    title: 'Landing Page',
    price: '$100 flat',
    detail: 'A high-converting landing page built around one offer and one goal.',
  },
  {
    title: 'Business Websites',
    price: '$80 / $200 / $500',
    detail: 'WordPress, Shopify, or a fast Next.js site — packages by scope on Fiverr.',
  },
  {
    title: 'SaaS & Custom Builds',
    price: '$200 / $500 / $1,200',
    detail: 'SaaS websites and landing pages built to turn visitors into signups.',
  },
];

export function WebDevServicesSection() {
  return (
    <section aria-label="Web development services by Jay Lopez" className="scroll-mt-24">
      {/* Section header */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 text-white flex items-center justify-center shadow-lg shadow-violet-500/25 border border-violet-400/40" aria-hidden="true">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Need a Website Built?
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/30">
                Services by Jay
              </span>
            </div>
            <p className="text-base sm:text-lg text-slate-400 mt-1 leading-relaxed">
              I build the sites — including this one. Options and a price before any work starts.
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

      {/* Offer cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {OFFERS.map((offer) => (
          <Link
            key={offer.title}
            href="/web-development-services"
            className="group flex flex-col bg-slate-900/80 border border-slate-800 rounded-2xl p-5 hover:border-violet-500/50 transition-all hover:shadow-xl hover:shadow-violet-500/10"
          >
            <h3 className="text-base font-black text-white group-hover:text-violet-300 transition-colors leading-tight">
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
