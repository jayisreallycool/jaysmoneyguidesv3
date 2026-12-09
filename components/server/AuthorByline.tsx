/**
 * Personal introduction shown at the top of every guide, right under the
 * title. Written in Jay's first-person voice: who he is, what he builds,
 * and how the site works. One shared component so every article opens
 * with the same introduction (AdSense readiness campaign, 2026-12-08).
 */
export function AuthorByline({ name }: { name: string }) {
  return (
    <section
      aria-label="About the author"
      className="mb-8 flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
    >
      <img
        src="/jay-lopez.jpg"
        alt={`Photo of ${name}`}
        width={48}
        height={48}
        loading="lazy"
        decoding="async"
        className="h-12 w-12 shrink-0 rounded-full border border-emerald-500/30 object-cover"
      />
      <div className="min-w-0">
        <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-500">
          Hi, I&apos;m Jay
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300 sm:text-base">
          I&apos;m <span className="font-bold text-white">{name}, founder of JaysMoneyGuides</span> —
          and I build online income projects in public. Websites for small businesses, ebooks,
          game assets, and the affiliate tools I actually use myself: I launch them, track what
          they cost, and write up what they really earn. Every guide on this site comes from my
          own building and testing, explained the way I&apos;d explain it to a friend — what
          works, what doesn&apos;t, and what I&apos;d skip. The real figures live on{' '}
          <a
            href="/numbers"
            className="text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300"
          >
            My Numbers
          </a>
          , the full story is on the{' '}
          <a
            href="/about"
            className="text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300"
          >
            About page
          </a>
          , and you can always reach me at{' '}
          <a
            href="mailto:jaysmoneyguides@zohomail.com"
            className="text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300"
          >
            jaysmoneyguides@zohomail.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
