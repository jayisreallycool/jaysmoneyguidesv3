import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Final call to action — a restrained navy band that closes the page and
 * points visitors at the two primary destinations.
 */
export function FinalCta() {
  return (
    <section
      className="bg-gradient-to-b from-[#101827] to-[#172033] text-white"
      aria-labelledby="final-cta-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
        <h2
          id="final-cta-heading"
          className="text-3xl sm:text-[2.6rem] font-extrabold tracking-tight leading-tight"
        >
          Your Next Online Business Idea <span className="text-[#6EA8FF]">Starts Here.</span>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-slate-300 max-w-2xl mx-auto">
          Explore practical resources, discover useful tools, and take the next step toward
          building your digital business.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href="/guides"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3478F6] hover:bg-[#2b66d6] text-white font-bold px-7 py-3.5 text-base transition-colors min-h-[52px]"
          >
            Explore Guides <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/ebooks"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 hover:border-white/60 hover:bg-white/5 text-white font-bold px-7 py-3.5 text-base transition-colors min-h-[52px]"
          >
            Browse Digital Products <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
