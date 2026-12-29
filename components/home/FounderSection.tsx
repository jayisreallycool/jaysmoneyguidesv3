import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BarChart3, Mail } from 'lucide-react';

/**
 * Founder & brand authority — Jay's real photo, the brief's transparency
 * framing, and a pointer to /numbers, where the real figures (including
 * $0 in earnings so far) are published. Nothing here claims a result that
 * the numbers page does not back up.
 */
export function FounderSection() {
  return (
    <section className="bg-[#F6F8FB]" aria-labelledby="founder-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="rounded-2xl overflow-hidden border border-[#E9EEF4] shadow-sm max-w-md w-full mx-auto lg:mx-0">
            <Image
              src="/jay-lopez.jpg"
              alt="Jay Lopez, founder of JaysMoneyGuides"
              width={800}
              height={800}
              className="w-full h-auto object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              loading="lazy"
            />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0F766E] mb-3">
              About the Founder
            </p>
            <h2
              id="founder-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] leading-tight"
            >
              Real Projects. Real Numbers. No Highlight Reel.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Everything here comes from projects I&rsquo;m running myself — 22 ebooks,
              coloring books on Amazon, games, and small pre-launch stores. Where a guide
              covers something I haven&rsquo;t done myself, it says so. If something makes no
              money, I say so — my numbers page shows the zeros too.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              I&rsquo;m Jay Lopez, the founder. I document the projects I build — and publish the
              real numbers behind them, good and bad — so you can learn from what actually
              happens, not from a highlight reel.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/author/jay-lopez"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-6 py-3 text-base transition-colors min-h-[48px]"
              >
                About Jay <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/numbers"
                className="inline-flex items-center gap-2 rounded-xl border border-[#172033]/15 hover:border-[#2B66D6] hover:text-[#2B66D6] text-[#172033] font-bold px-6 py-3 text-base transition-colors min-h-[48px]"
              >
                <BarChart3 className="w-4 h-4" aria-hidden="true" /> My Numbers
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#172033]/15 hover:border-[#2B66D6] hover:text-[#2B66D6] text-[#172033] font-bold px-6 py-3 text-base transition-colors min-h-[48px]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" /> Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
