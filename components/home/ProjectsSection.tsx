import { ArrowRight, Gamepad2, LayoutGrid, Palette } from 'lucide-react';
import { HUB_PROJECT_LINKS } from '@/lib/hub-links';

/**
 * Jay's Projects — the hub's ecosystem section. Prominent tracked
 * links out to the other live JaysMoneyGuides projects: RivalArcade,
 * the Projects Showcase, and the Coloring Books site. URLs and UTM
 * tracking come from lib/hub-links.ts (single place to swap domains).
 * BrightNest, Rotor Store, and Reply Console stay out of the hub.
 */

const CARDS = [
  {
    icon: Gamepad2,
    eyebrow: 'Free Games',
    title: 'RivalArcade',
    text: 'Jay’s free competitive skill-games site — quick head-to-head matches you can play right in your browser.',
    cta: 'Play RivalArcade',
    accent: 'text-sky-400',
    iconBg: 'bg-sky-500/10 border-sky-500/25',
    hover: 'hover:border-sky-400/50',
  },
  {
    icon: LayoutGrid,
    eyebrow: 'Everything Jay Is Building',
    title: 'Projects Showcase',
    text: 'Every live JaysMoneyGuides project and store in one place — browse what’s built, and ask about buying a store or hiring Jay to build yours.',
    cta: 'See all the projects',
    accent: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/25',
    hover: 'hover:border-emerald-400/50',
  },
  {
    icon: Palette,
    eyebrow: 'For Kids Ages 4–8',
    title: 'Coloring Books by Jay Lopez',
    text: 'The home of Jay’s kids coloring books — big bold lines, fun themes, and a design-your-own page in every volume.',
    cta: 'Visit the coloring books site',
    accent: 'text-amber-400',
    iconBg: 'bg-amber-500/10 border-amber-500/25',
    hover: 'hover:border-amber-400/50',
  },
];

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-[#101827] scroll-mt-24"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-400 mb-3">
            Jay&rsquo;s Projects
          </p>
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
          >
            More From the JaysMoneyGuides Ecosystem
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            The guides on this site come from real projects Jay is building.
            Play the games, browse everything in the showcase, or check out
            the coloring books.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {CARDS.map(({ icon: Icon, eyebrow, title, text, cta, accent, iconBg, hover }, i) => (
            <a
              key={title}
              href={HUB_PROJECT_LINKS[i].href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:bg-white/10 hover:-translate-y-0.5 ${hover}`}
              aria-label={`${cta} (opens in new tab)`}
            >
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center ${iconBg}`}
              >
                <Icon className={`w-5 h-5 ${accent}`} aria-hidden="true" />
              </div>
              <p className="mt-4 text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                {eyebrow}
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-white leading-snug">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-300">
                {text}
              </p>
              <span
                className={`mt-5 inline-flex items-center gap-1.5 text-sm font-bold ${accent} group-hover:gap-2.5 transition-all`}
              >
                {cta} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
