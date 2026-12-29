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
          I&apos;m{' '}
          <a href="/author/jay-lopez" className="font-bold text-white underline decoration-emerald-500/50 underline-offset-2 hover:text-emerald-300">
            {name}, founder of JaysMoneyGuides
          </a>{' '}
          — and I build online income projects in public: ebooks, coloring books, games, and
          small stores. Some guides come straight from those projects; where I have not done
          something myself, the guide says so instead of pretending otherwise. The real,
          dated figures — including the zeros — live on{' '}
          <a
            href="/numbers"
            className="text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300"
          >
            My Numbers
          </a>
, how I write and review is on the{' '}
          <a
            href="/editorial-policy"
            className="text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300"
          >
            Editorial Policy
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
