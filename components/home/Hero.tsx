import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, ShieldCheck, GraduationCap } from 'lucide-react';

/**
 * Homepage hero — the most important section on the site. Navy publication
 * chrome, one H1, Jay's exact headline and subtitle, two clear routes in,
 * and three factual trust indicators (no counts, no revenue claims).
 */
export function Hero() {
  return (
    <section className="bg-[#101827] text-white" aria-labelledby="home-hero-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Copy — first on mobile, left on desktop */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#2BD9C7] mb-4">
              Hi, I&rsquo;m Jay Lopez
            </p>
            <h1
              id="home-hero-heading"
              className="text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight"
            >
              Build Your Online Income. One <span className="text-[#6EA8FF]">Practical Guide</span> at a Time.
            </h1>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed text-slate-300 max-w-xl">
              I build online projects in public — ebooks, coloring books, games, small stores —
              and write down what works and what doesn&rsquo;t. No guru talk. Just the real
              numbers and the steps I actually took.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/free-resources?utm_source=jaysmoneyguides&utm_medium=homepage-hero&utm_campaign=first-dollar-free"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-6 py-3.5 text-base transition-colors min-h-[52px]"
              >
                Get First Dollar Online — Free <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/game-promo-pack?utm_source=jaysmoneyguides&utm_medium=homepage-hero&utm_campaign=game-promo-first10"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 hover:border-white/60 hover:bg-white/5 text-white font-bold px-6 py-3.5 text-base transition-colors min-h-[52px]"
              >
                Game Promo Pack $19 (first buyer $9) <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Free field guide, no card required. Or browse{' '}
              <Link href="/guides" className="underline underline-offset-2 hover:text-white">free guides</Link>
              {' '}and{' '}<Link href="/ebooks" className="underline underline-offset-2 hover:text-white">all 22 ebooks</Link>.
            </p>
            {/* Trust indicators — factual descriptions only */}
            <ul className="mt-9 flex flex-col sm:flex-row gap-4 sm:gap-0 text-sm font-semibold text-slate-200">
              <li className="flex items-center gap-2 sm:pr-5">
                <BookOpen className="w-4.5 h-4.5 text-[#2BD9C7] shrink-0" aria-hidden="true" />
                Practical Business Guides
              </li>
              <li className="flex items-center gap-2 sm:px-5 sm:border-x sm:border-white/15">
                <ShieldCheck className="w-4.5 h-4.5 text-[#2BD9C7] shrink-0" aria-hidden="true" />
                Honest Product Reviews
              </li>
              <li className="flex items-center gap-2 sm:pl-5">
                <GraduationCap className="w-4.5 h-4.5 text-[#2BD9C7] shrink-0" aria-hidden="true" />
                Built in Public, Real Numbers
              </li>
            </ul>
          </div>

          {/* Visual — generated workspace photo; charts only, no readable stats */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden ring-1 ring-white/15 shadow-2xl shadow-black/40">
              <Image
                src="/images/home/hero-workspace.webp"
                alt="A laptop on a desk showing simple growth charts, beside a notebook and a coffee mug"
                width={1280}
                height={853}
                priority
                className="w-full h-auto object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div
              className="pointer-events-none absolute -inset-3 rounded-[1.4rem] border border-white/5 -z-10"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
