/**
 * "About the author" block shown under the title of every guide.
 * Driven by the article's author field; the bio is Jay's standing
 * description of himself and his projects (kept factual on purpose).
 * It doubles as the site's authority block: a real photo, the
 * build-in-public positioning, and links to /about and /numbers.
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
          About the author
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300 sm:text-base">
          <span className="font-bold text-white">Written by {name} — founder of JaysMoneyGuides.</span>{' '}
          Jay is building his online income in public and documenting it as he goes: what he
          launches, what it costs, and what it actually earns. The real figures live on{' '}
          <a
            href="/numbers"
            className="text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300"
          >
            My Numbers
          </a>
          , and the full story is on the{' '}
          <a
            href="/about"
            className="text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300"
          >
            About page
          </a>
          . Say hello:{' '}
          <a
            href="mailto:jaysmoneyguides@zohomail.com"
            className="text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300"
          >
            jaysmoneyguides@zohomail.com
          </a>
        </p>
      </div>
    </section>
  );
}
