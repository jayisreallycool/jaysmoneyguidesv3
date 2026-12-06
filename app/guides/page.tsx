import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/server/JsonLd';
import { PostCard } from '@/components/server/PostCard';
import { getPostSummaries } from '@/lib/posts';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import {
  BookOpen, Search, ArrowRight, BarChart3,
  Code2, Wrench, ShoppingBag, TrendingUp,
} from 'lucide-react';

// ── Category display order + blurbs ──────────────────────────────────────────
// Order mirrors the footer Guides column and the nav category list. Blurbs
// reuse the site's established per-category language (same copy as the
// category pages) so the blog speaks with one voice everywhere.
const CATEGORY_ORDER = [
  'Affiliate Marketing',
  'SEO',
  'Blogging',
  'Entrepreneurship',
  'Tech',
  'SoFi Bank',
];

const CATEGORY_BLURBS: Record<string, string> = {
  'Affiliate Marketing':
    'Step-by-step affiliate marketing blueprints. From choosing the right programs to building content that converts.',
  'SEO':
    'Rank higher, get found faster. Practical SEO strategies built for independent content creators and online business owners.',
  'Blogging':
    'Turn your blog into a real income source. Content strategy, monetization, and audience growth — no fluff.',
  'Entrepreneurship':
    'Build something that earns. Business models, growth frameworks, and real strategies from an independent operator.',
  'Tech':
    'The tech stack that runs modern online businesses. No-code tools, AI workflows, and analytics — built for solopreneurs.',
  'SoFi Bank':
    'Make your money work harder. SoFi banking, savings, and loan strategies for independent business owners.',
};

function categoryAnchor(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPostSummaries();
  const description = `All ${posts.length} free guides from the JaysMoneyGuides blog — affiliate marketing, SEO, blogging, tech and entrepreneurship, written in plain English from a build documented in public.`;
  return {
    title: 'The Blog — Free Guides',
    description,
    alternates: { canonical: `${SITE}/guides` },
    openGraph: {
      type: 'website',
      url: `${SITE}/guides`,
      title: `The Blog — Free Guides — ${SITE_NAME}`,
      description,
      images: [{ url: `${SITE}/jay-affiliate-marketing-guides-hero.webp`, width: 1536, height: 1024, alt: 'JaysMoneyGuides — The Blog' }],
    },
  };
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}/guides` },
  ],
};

// Onward in pillar order — the blog is Pillar 1; these are Pillars 2–5,
// mirroring the homepage ecosystem strip.
const NEXT_PILLARS = [
  {
    icon: Code2,
    title: 'Services',
    text: 'Hire Jay to build your landing page, store or SaaS site — prices up front.',
    href: '/web-development-services',
    cta: 'See services & prices',
    external: false,
  },
  {
    icon: Wrench,
    title: 'Tools I Recommend',
    text: 'The programs and tools I use, test or stand behind — with how each one pays.',
    href: '/tools',
    cta: 'Browse the tools',
    external: false,
  },
  {
    icon: ShoppingBag,
    title: 'Bookstores',
    text: 'Step-by-step playbooks in two stores: The Guide Vault and my Gumroad shop.',
    href: 'https://the-guide-vault.vercel.app',
    cta: 'Visit the Guide Vault',
    external: true,
  },
  {
    icon: TrendingUp,
    title: 'Earn With Me',
    text: 'Promote the guides yourself and keep 40% — my own affiliate program.',
    href: '/affiliate-program',
    cta: 'How it works',
    external: false,
  },
];

// How many cards each category shows on this index. The full list lives on
// the category hub (/category/<name>) — rendering all ~75 cards here made
// the page ~850 KB of HTML. Five cards + a "view all" tile keeps every
// guide within two clicks (index → category hub → guide).
const PREVIEW_PER_CATEGORY = 5;

export default async function GuidesPage() {
  const posts = await getPostSummaries();

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'The Blog — Free Guides — JaysMoneyGuides',
    description: `All ${posts.length} free guides from the JaysMoneyGuides blog, grouped by topic.`,
    url: `${SITE}/guides`,
    author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/about` },
    publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
    inLanguage: 'en-US',
  };

  // Group by category in the site's display order; newest first in each group.
  const byCategory = new Map<string, typeof posts>();
  for (const post of posts) {
    const list = byCategory.get(post.category) ?? [];
    list.push(post);
    byCategory.set(post.category, list);
  }
  const categories = [
    ...CATEGORY_ORDER.filter((c) => byCategory.has(c)),
    ...Array.from(byCategory.keys()).filter((c) => !CATEGORY_ORDER.includes(c)),
  ].map((name) => ({
    name,
    anchor: categoryAnchor(name),
    blurb: CATEGORY_BLURBS[name] ?? `In-depth ${name} guides — practical, actionable, and completely free.`,
    posts: [...(byCategory.get(name) ?? [])].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt),
    ),
  }));

  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={personSchema()} />

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

          {/* ── Intro — Pillar 1: The Blog ── */}
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/25 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Pillar 1 — The Blog
            </div>
            <h1 className="page-title font-extrabold tracking-tight text-white mb-5">
              The Blog — Free Guides
            </h1>
            <p className="lead-intro max-w-3xl">
              Every guide on JaysMoneyGuides, in one place. {posts.length} free guides on
              affiliate marketing, SEO, blogging, tech and building income online — written
              in plain English, step by step, from a build documented in public. No hype and
              no income promises: what worked, what didn&apos;t, and the real numbers behind
              it are published on{' '}
              <Link href="/numbers" className="font-semibold text-emerald-400 underline-offset-2 hover:text-emerald-300 hover:underline">
                My Numbers
              </Link>
              .
            </p>

            {/* Category jump links + search */}
            <nav aria-label="Browse guides by category" className="mt-7 flex flex-wrap items-center gap-2">
              {categories.map(({ name, anchor, posts: catPosts }) => (
                <a
                  key={name}
                  href={`#${anchor}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-white"
                >
                  {name}
                  <span className="text-[10px] font-bold text-emerald-400">{catPosts.length}</span>
                </a>
              ))}
              <Link
                href="/search"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                Search every guide
              </Link>
            </nav>
          </header>

          {/* ── The full catalog, grouped by category ── */}
          {categories.map(({ name, anchor, blurb, posts: catPosts }) => (
            <section key={name} id={anchor} aria-label={`${name} guides`} className="page-section mb-14 scroll-mt-24">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-slate-800 pb-4">
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                    {name}
                    <span className="ml-2.5 align-middle text-xs font-bold uppercase tracking-wider text-emerald-400">
                      {catPosts.length} guides
                    </span>
                  </h2>
                  <p className="mt-2 text-base sm:text-lg leading-relaxed text-slate-300">{blurb}</p>
                </div>
                <Link
                  href={`/category/${encodeURIComponent(name)}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  Open the {name} hub <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {catPosts.slice(0, PREVIEW_PER_CATEGORY).map((post, i) => (
                  <PostCard key={post.slug} post={post} priority={i < 3} />
                ))}
                {catPosts.length > PREVIEW_PER_CATEGORY && (
                  <Link
                    href={`/category/${encodeURIComponent(name)}`}
                    className="group flex flex-col items-start justify-center gap-2 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-5 py-6 transition-all duration-200 hover:border-emerald-500/40 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <span className="text-3xl font-black tracking-tight text-white">
                      {catPosts.length} guides
                    </span>
                    <span className="text-sm leading-relaxed text-slate-400">
                      Showing the {PREVIEW_PER_CATEGORY} newest here — the full {name} list,
                      newest first, lives on the category hub.
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-emerald-400 transition-colors group-hover:text-emerald-300">
                      View all {name} guides
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                )}
              </div>
            </section>
          ))}

          {/* ── Onward, in pillar order ── */}
          <section aria-label="Where to go next" className="rounded-3xl border border-slate-800 bg-slate-900/50 px-5 py-6 sm:px-7">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
                  Keep Going
                </p>
                <h2 className="mt-1.5 section-title font-black tracking-tight text-white">
                  The blog is step one — here are the other four parts
                </h2>
              </div>
              <p className="flex max-w-md items-center gap-1.5 text-base leading-relaxed text-slate-300">
                <BarChart3 className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                And the scoreboard for all of it stays public on My Numbers.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {NEXT_PILLARS.map(({ icon: Icon, title, text, href, cta, external }, i) => (
                <div
                  key={title}
                  className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-950/60 p-4 transition-colors hover:border-emerald-500/40"
                >
                  <div className="mb-2.5 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10">
                      <Icon className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                      Pillar {i + 2}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-white">{title}</h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-slate-400">{text}</p>
                  {external ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                      {cta} <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={href}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                      {cta} <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
