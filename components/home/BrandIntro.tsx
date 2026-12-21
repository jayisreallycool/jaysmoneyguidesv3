import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

/**
 * Brand introduction — what JaysMoneyGuides is, who it is for, and why the
 * content is valuable. Copy is Jay's, verbatim from the redesign brief.
 */
export function BrandIntro() {
  return (
    <section className="bg-white" aria-labelledby="brand-intro-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="rounded-2xl overflow-hidden border border-[#E9EEF4] shadow-sm order-2 lg:order-1">
            <Image
              src="/images/home/brand-notebook.webp"
              alt="An open notebook with a hand-drawn checklist and small charts, a pen, and a plant on a desk"
              width={960}
              height={640}
              className="w-full h-auto object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
              loading="lazy"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0F766E] mb-3">
              A Smarter Way to Learn and Build Online
            </p>
            <h2
              id="brand-intro-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] leading-tight"
            >
              A Smarter Way to Learn and Build Online
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Building an online business requires more than motivation. It takes the right
              knowledge, useful tools, and strategies that work in the real world.
              JaysMoneyGuides brings together educational resources to help you understand
              digital business, make informed decisions, and build something of your own.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="What you can learn here">
              {['Affiliate marketing', 'SEO', 'Blogging', 'AI tools', 'Digital products', 'Online business strategy'].map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-[#F6F8FB] border border-[#E9EEF4] px-3.5 py-1.5 text-sm font-semibold text-[#172033]"
                >
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-6 py-3 text-base transition-colors min-h-[48px]"
            >
              Learn more about JaysMoneyGuides <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
