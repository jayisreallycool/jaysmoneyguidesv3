import { getPostSummaries } from '@/lib/posts';
import { PRODUCTS } from '@/lib/products';
import { HomeClient } from '@/components/client/HomeClient';
import { RecommendedOffers } from '@/components/server/RecommendedOffers';
import { JsonLd } from '@/components/server/JsonLd';
import {
  ebookItemListSchema,
  blogItemListSchema,
  personSchema,
} from '@/lib/seo';

export default async function HomePage() {
  // All summaries are static in-memory data — no DB call, no network cost.
  // Pass all of them to the client so it never needs to fetch /api/posts.
  const posts = await getPostSummaries();

  return (
    <>
      {/* Structured data — injected server-side, zero JS cost */}
      <JsonLd data={personSchema()} />
      <JsonLd data={ebookItemListSchema(PRODUCTS)} />
      <JsonLd data={blogItemListSchema(posts.slice(0, 20))} />
      {/*
        Pass all posts: the client starts with 6 visible but has the full list
        pre-loaded — no client-side fetch to /api/posts ever needed.
        initialPostsLoaded=true signals HomeClient to skip the lazy fetch.
      */}
      <HomeClient posts={posts} products={PRODUCTS} />
      {/* Free resources entry point — the free field guide and a free
          sample chapter live on /free-resources. */}
      <div className="section-band section-band--alt">
      <section aria-labelledby="free-resources-heading" className="mx-auto max-w-7xl px-4 pt-14 pb-14">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-emerald-950/20 p-6 sm:p-8">
          <div className="flex-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-1.5">Free downloads</p>
            <h2 id="free-resources-heading" className="text-2xl sm:text-3xl font-black text-white leading-tight">
              Start with the free resources
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mt-3 leading-relaxed max-w-2xl">
              First Dollar Online — the free 33-page field guide to earning your first dollar online —
              plus a free sample chapter from the Faceless YouTube ebook. No purchase, no catch.
            </p>
          </div>
          <a
            href="/free-resources"
            className="inline-flex items-center justify-center gap-2 shrink-0 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-5 py-3 rounded-xl text-sm transition-all shadow-lg shadow-emerald-500/20"
          >
            Browse free resources
          </a>
        </div>
      </section>
      </div>
      {/* Recommended ClickBank offers — same strip the guides carry,
          in the homepage's content width, right before the footer. */}
      <div className="section-band">
        <div className="mx-auto max-w-4xl px-4 pt-14 pb-14">
          <RecommendedOffers />
        </div>
      </div>
    </>
  );
}
