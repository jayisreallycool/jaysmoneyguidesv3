import type { Metadata } from 'next';
import { JsonLd } from '@/components/server/JsonLd';
import { SITE, SITE_NAME, personSchema } from '@/lib/seo';
import { getPostSummaries } from '@/lib/posts';
import { SearchPage } from '@/components/client/SearchPage';

export const metadata: Metadata = {
  title: 'Search Guides',
  description:
    'Search every free JaysMoneyGuides guide — affiliate marketing, SEO, blogging, tech, entrepreneurship, and personal finance.',
  alternates: { canonical: `${SITE}/search` },
  robots: { index: true, follow: true },
};

const searchSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Search Guides — JaysMoneyGuides',
  description: 'Search every free guide on JaysMoneyGuides.',
  url: `${SITE}/search`,
  publisher: { '@type': 'Organization', name: 'JaysMoneyGuides', url: SITE },
  inLanguage: 'en-US',
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Search', item: `${SITE}/search` },
  ],
};

export default async function SearchRoute({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const posts = await getPostSummaries();

  return (
    <>
      <JsonLd data={searchSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={personSchema()} />

      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-3">
              Search guides
            </h1>
            <p className="text-base text-slate-400 leading-relaxed max-w-2xl">
              Every guide on {SITE_NAME} is free. Search by topic, tool, or problem —
              results update as you type.
            </p>
          </header>

          <SearchPage posts={posts} initialQuery={q ?? ''} />
        </div>
      </div>
    </>
  );
}
