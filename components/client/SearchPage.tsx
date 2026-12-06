'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { PostCard } from '@/components/server/PostCard';
import type { Category, DifficultyLevel } from '@/lib/types';

/**
 * The slim per-guide record the search page ships to the browser: only the
 * fields filtering and the result cards use. The full summaries also carry
 * author objects, key takeaways, view/like counts and meta descriptions —
 * serializing all of that for ~75 guides made /search ~600 KB of HTML.
 */
export interface SearchPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  tags: string[];
  seoKeywords: string[];
  coverImage: string;
  difficulty: DifficultyLevel;
  readTimeMinutes: number;
  publishedAt: string;
}

// Cards rendered before the reader asks for more. The full result set is
// already on the client for filtering; capping the initial render is what
// keeps the server-rendered HTML light.
const INITIAL_RESULTS = 12;

/**
 * Client-side search over the guides index (title, excerpt, category, tags).
 * The index is the post summaries only — article bodies never ship to the
 * browser. The query lives in the URL (?q=) so searches are shareable and
 * the nav search boxes can hand off here.
 */
export function SearchPage({ posts, initialQuery }: { posts: SearchPost[]; initialQuery: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(INITIAL_RESULTS);

  // A new query starts over from the first page of results.
  useEffect(() => {
    setVisibleCount(INITIAL_RESULTS);
  }, [query]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    const terms = q.split(/\s+/);
    return posts.filter((p) => {
      const hay = [p.title, p.excerpt, p.category, ...(p.tags ?? []), ...(p.seoKeywords ?? [])]
        .join(' ')
        .toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [posts, query]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.replace(q ? `/search?q=${encodeURIComponent(q)}` : '/search', { scroll: false });
  };

  return (
    <div>
      <form onSubmit={onSubmit} className="relative max-w-xl mb-8" role="search">
        <label htmlFor="site-search-input" className="sr-only">Search guides</label>
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          id="site-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 75 guides — try “faceless”, “SEO audit”, “email funnel”…"
          className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      <p className="text-sm text-slate-500 mb-6" aria-live="polite">
        {query.trim()
          ? `${results.length} ${results.length === 1 ? 'guide matches' : 'guides match'} “${query.trim()}”`
          : `${posts.length} guides — start typing to filter, or browse them all below.`}
      </p>

      {results.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.slice(0, visibleCount).map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
          {results.length > visibleCount && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount(results.length)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white border border-slate-700 hover:border-emerald-500/50 bg-slate-900 rounded-xl px-5 py-3 transition-all cursor-pointer"
              >
                Show all {results.length} guides
              </button>
              <p className="mt-3 text-xs text-slate-500">
                Showing {visibleCount} of {results.length} — or keep typing to narrow it down.
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 text-center">
          <p className="text-white font-bold mb-1.5">No guides match that yet</p>
          <p className="text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
            Try fewer words, or a broader term like “affiliate”, “SEO”, or “blog”. Every guide on
            the site is free — if the topic matters, it is probably on the list under a different name.
          </p>
        </div>
      )}
    </div>
  );
}
