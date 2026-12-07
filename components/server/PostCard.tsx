import Link from 'next/link';
import Image from 'next/image';
import { Clock, ArrowRight, Calendar } from 'lucide-react';
import type { BlogPost } from '@/lib/types';
import { cardCover } from '@/lib/covers';

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch { return iso; }
}

/* Light editorial pills — tinted backgrounds with deep text so they stay
   readable on white cards (WCAG AA for small text). */
const CATEGORY_COLORS: Record<string, string> = {
  'Affiliate Marketing': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'SEO':                 'bg-sky-50    text-sky-700    border-sky-200',
  'Blogging':            'bg-violet-50 text-violet-700 border-violet-200',
  'Entrepreneurship':    'bg-amber-50  text-amber-700  border-amber-200',
  'E-Commerce':          'bg-pink-50   text-pink-700   border-pink-200',
  'Tech':                'bg-cyan-50   text-cyan-700   border-cyan-200',
  'SoFi Bank':           'bg-blue-50   text-blue-700   border-blue-200',
};

const DIFFICULTY_COLORS: Record<string, string> = {
  Beginner:     'text-emerald-600',
  Intermediate: 'text-amber-600',
  Advanced:     'text-rose-600',
};

function catColor(cat: string) {
  return CATEGORY_COLORS[cat] ?? 'bg-slate-100 text-slate-600 border-slate-200';
}

/**
 * The fields a card actually renders. Full posts and summaries both satisfy
 * this; lighter listings (e.g. the search index) can pass just these fields
 * instead of serializing every post property into the page.
 */
export type PostCardPost = Pick<
  BlogPost,
  'slug' | 'title' | 'excerpt' | 'category' | 'coverImage' | 'difficulty' | 'readTimeMinutes' | 'publishedAt'
>;

export function PostCard({
  post,
  priority = false,
}: {
  post: PostCardPost;
  priority?: boolean;
}) {
  const diffColor = DIFFICULTY_COLORS[post.difficulty] ?? 'text-slate-500';

  return (
    <Link
      href={`/guide/${post.slug}`}
      className="group flex flex-col bg-white hover:bg-white border border-[#E9EEF4] hover:border-[#3478F6]/40 rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
    >
      {/* Cover image */}
      <div className="relative aspect-[16/9] bg-[#F6F8FB] shrink-0 overflow-hidden">
        <Image
          src={cardCover(post.coverImage)}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" aria-hidden="true" />

        {/* Category pill */}
        <div className="absolute top-3 left-3">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${catColor(post.category)}`}>
            {post.category}
          </span>
        </div>

        {/* Bottom meta */}
        <div className="absolute bottom-0 left-0 right-0 px-3 pb-2.5 pt-4 flex items-end justify-between">
          {post.difficulty && (
            <span className={`text-[10px] font-semibold tracking-wide bg-white/85 rounded px-1.5 py-0.5 ${diffColor}`}>
              {post.difficulty}
            </span>
          )}
          {post.readTimeMinutes > 0 && (
            <span className="flex items-center gap-1 text-[11px] font-medium text-white drop-shadow">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {post.readTimeMinutes} min read
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 px-4 pt-4 pb-4 gap-2">
        <h2 className="text-[15px] sm:text-base font-bold text-[#101827] group-hover:text-[#3478F6] transition-colors leading-snug line-clamp-2">
          {post.title}
        </h2>
        <p className="text-[13px] text-slate-600 leading-relaxed line-clamp-2 flex-1">
          {post.excerpt}
        </p>

        {/* Footer row — always visible */}
        <div className="flex items-center justify-between pt-2 mt-auto border-t border-[#E9EEF4]">
          <time
            dateTime={post.publishedAt}
            className="flex items-center gap-1 text-[11px] text-slate-500"
          >
            <Calendar className="w-3 h-3" aria-hidden="true" />
            {formatDate(post.publishedAt)}
          </time>
          <span className="flex items-center gap-1 text-[12px] font-semibold text-[#3478F6]">
            Read
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
