import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LANDINGS, type LandingApproach } from '@/lib/landings';
import { getOfferBySlug } from '@/lib/offers';

const APPROACH_LABELS: Record<LandingApproach, string> = {
  original: 'Overview',
  comparison: 'Comparison',
  howto: 'How it works',
  faq: 'Questions answered',
  persona: 'Who it is for',
};

/**
 * "Go deeper" strip: links a program's funnel / review / landing page to
 * that program's focused landing pages (comparison, workflow, FAQ, and
 * who-it-is-for). Before this component existed, each of those landing
 * pages had exactly one inbound link in the whole site (a single guide).
 * Set includeOriginal when the current page is itself a landing page, so
 * sibling landings — including the program overview — cross-link too.
 */
export function ProgramDeepDives({
  programSlug,
  excludeSlug,
  includeOriginal = false,
}: {
  programSlug: string;
  excludeSlug?: string;
  includeOriginal?: boolean;
}) {
  const offer = getOfferBySlug(programSlug);
  if (!offer) return null;
  const pages = LANDINGS.filter(
    (l) =>
      l.programSlug === programSlug &&
      l.slug !== excludeSlug &&
      (includeOriginal || l.approach !== 'original'),
  );
  if (pages.length === 0) return null;
  return (
    <aside aria-label={`More on ${offer.name}`} className="mb-10">
      <h2 className="text-xl font-extrabold text-white mb-5">Go deeper on {offer.name}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {pages.map((l) => (
          <Link
            key={l.slug}
            href={`/landing/${l.slug}`}
            className="group block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-all hover:-translate-y-0.5"
          >
            <span className="inline-flex items-center border rounded-full px-2 py-0.5 text-[10px] font-bold mb-2 text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
              {APPROACH_LABELS[l.approach]}
            </span>
            <p className="text-sm font-semibold text-slate-200 group-hover:text-white leading-snug line-clamp-2 transition-colors mb-2">
              {l.headline}
            </p>
            <span className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-emerald-400 transition-colors font-medium">
              Read more
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
