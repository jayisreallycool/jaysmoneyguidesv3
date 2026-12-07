import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { PostCard, type PostCardPost } from '@/components/server/PostCard';
import { cardCover } from '@/lib/covers';

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return iso;
  }
}

/**
 * Featured Guides & Blog — one large featured guide (the post the data
 * marks featured) plus the latest articles by publication date, rendered
 * with the shared PostCard. No popularity rankings: "latest" is a date
 * sort, and it is labelled as such.
 */
export function FeaturedGuides({
  featured,
  latest,
}: {
  featured: PostCardPost & { excerpt: string };
  latest: PostCardPost[];
}) {
  return (
    <section className="bg-white" aria-labelledby="guides-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h2
              id="guides-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] leading-tight"
            >
              Practical Guides for Building Your Business
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Explore educational articles, detailed tutorials, and actionable strategies
              covering the tools and techniques behind successful online businesses.
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-base font-bold text-[#3478F6] hover:text-[#2b66d6] transition-colors py-2"
          >
            Browse all guides <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Featured guide — deliberately larger than the standard cards */}
        <Link
          href={`/guide/${featured.slug}`}
          className="group mt-10 grid overflow-hidden rounded-2xl border border-[#E9EEF4] bg-[#F6F8FB] transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/5 lg:grid-cols-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
          aria-label={`Featured guide: ${featured.title}`}
        >
          <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[320px] overflow-hidden">
            <Image
              src={cardCover(featured.coverImage)}
              alt={featured.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#18A999]">
              Featured Guide
            </p>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101827] leading-tight group-hover:text-[#3478F6] transition-colors">
              {featured.title}
            </h3>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 line-clamp-3">
              {featured.excerpt}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
              </span>
              {featured.readTimeMinutes > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  {featured.readTimeMinutes} min read
                </span>
              )}
              <span className="font-semibold text-[#172033]">{featured.category}</span>
            </div>
            <span className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-[#3478F6] group-hover:bg-[#2b66d6] text-white font-bold px-6 py-3 text-base transition-colors">
              Read the Full Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
        </Link>

        {/* Latest articles */}
        <h3 className="mt-14 text-xl sm:text-2xl font-extrabold tracking-tight text-[#101827]">
          Latest Articles
        </h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/guides"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#172033]/15 hover:border-[#3478F6] hover:text-[#3478F6] text-[#172033] font-bold px-6 py-3 text-base transition-colors min-h-[48px]"
          >
            Browse all guides <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
