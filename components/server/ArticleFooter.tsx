/**
 * Article footer shown at the end of every guide: the standing affiliate
 * disclosure, Jay's thank-you note to the reader, and his signature.
 * One shared component so the wording stays identical (and updatable)
 * across all articles (AdSense readiness campaign, 2026-12-08).
 */
export function ArticleFooter() {
  return (
    <footer className="mt-12 border-t border-slate-800/70 pt-8">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
        <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
          Affiliate Disclosure
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Some of the links in this article are affiliate links. If you click and make a
          purchase, I may earn a commission at no extra cost to you. I only recommend tools
          and programs I believe are genuinely useful — commissions help keep
          JaysMoneyGuides free.
        </p>
      </div>
      <div className="mt-8">
        <h2 className="text-base font-bold text-white">Thanks for reading</h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
          Seriously — thank you for spending a few minutes here. I know your time matters,
          and I don&apos;t take a single reader for granted. If this guide helped you, the
          best thank-you there is is passing it on to one person who&apos;d use it. And if
          you want the next one in your inbox, my free guides are waiting when you join the
          list — no spam, ever.
        </p>
        <p className="mt-5 text-xl font-bold text-white">— Jay Lopez</p>
        <p className="mt-0.5 text-sm text-slate-500">
          Founder, JaysMoneyGuides — Actionable Blueprints for Profitable Online Businesses
        </p>
      </div>
    </footer>
  );
}
