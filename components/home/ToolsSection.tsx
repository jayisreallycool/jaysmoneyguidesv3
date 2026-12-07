import Link from 'next/link';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';

/**
 * Tools & Honest Reviews — the first four programs from the site's real
 * /tools catalogue (same names, logos, blurbs and outbound links as the
 * tools page), presented as editorial product cards with the affiliate
 * disclosure up front. No ratings are shown: none are published.
 */
const TOOLS = [
  {
    id: 'semrush',
    name: 'SEMrush',
    description: 'Complete SEO toolkit for keyword research and competitor analysis',
    category: 'SEO Tools',
    link: 'https://www.semrush.com/',
    logo: '/logos/semrush.png',
    whyRecommend:
      'Earns its spot on depth — keyword research, competitor teardowns, and site audits in one place. It is the heavy-duty option and priced like it, so it is for people actively working on SEO.',
    features: ['Keyword research', 'Competitor analysis', 'Rank tracking'],
  },
  {
    id: 'convertkit',
    name: 'Kit (ConvertKit)',
    description: 'Email marketing platform built for creators and writers',
    category: 'Email Marketing',
    link: 'https://partners.kit.com/4gz1mcy8pr3a',
    logo: '/logos/convertkit.png',
    whyRecommend:
      "My email platform pick for creators — it is the one wired into this site's own signup forms. Clean forms, simple automation, and pricing that does not punish you for growing your list.",
    features: ['Creator-friendly', 'Beautiful templates', 'Automation'],
  },
  {
    id: 'bluehost',
    name: 'Bluehost',
    description: 'Beginner-friendly WordPress hosting platform',
    category: 'Web Hosting',
    link: 'https://www.bluehost.com/wordpress/hosting/',
    logo: '/logos/bluehost.png',
    whyRecommend:
      'Makes the list because it is the host I point true beginners to — one-click WordPress installs, a free domain for the first year, and support that actually picks up when you are setting up your first site.',
    features: ['WordPress optimized', 'SSL included', 'Free domain'],
  },
  {
    id: 'siteground',
    name: 'SiteGround',
    description: 'Premium WordPress and cloud hosting with excellent support',
    category: 'Web Hosting',
    link: 'https://www.siteground.com/',
    logo: '/logos/siteground.png',
    whyRecommend:
      'Earns its spot on speed and support. If your WordPress site is your business and you cannot afford slow pages or downtime, this is the upgrade pick over budget hosting.',
    features: ['Fast performance', 'Expert support', 'Free SSL'],
  },
];

export function ToolsSection() {
  return (
    <section className="bg-[#F6F8FB]" aria-labelledby="tools-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h2
              id="tools-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] leading-tight"
            >
              Discover Tools Worth Knowing About
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Explore useful platforms, software, and services that can support your online
              business. Find straightforward reviews, comparisons, and recommendations to help
              you make informed decisions.
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 text-base font-bold text-[#3478F6] hover:text-[#2b66d6] transition-colors py-2"
          >
            View all tools &amp; reviews <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <p className="mt-5 text-sm text-slate-500">
          Disclosure: some of the links below are affiliate links. If you buy through them, I may
          earn a commission at no extra cost to you — it helps keep the guides free.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {TOOLS.map((tool) => (
            <article
              key={tool.id}
              className="flex flex-col bg-white border border-[#E9EEF4] rounded-2xl p-6 transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 shrink-0 rounded-xl bg-white border border-[#E9EEF4] p-2 flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tool.logo}
                    alt={`${tool.name} logo`}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-[#101827] leading-tight">{tool.name}</h3>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] bg-[#F6F8FB] border border-[#E9EEF4] px-2 py-0.5 rounded-full">
                      {tool.category}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{tool.description}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                <span className="font-bold text-[#172033]">Why I recommend it: </span>
                {tool.whyRecommend}
              </p>

              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                {tool.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 text-sm text-[#172033]">
                    <Check className="w-3.5 h-3.5 text-[#18A999] shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#E9EEF4] flex flex-wrap items-center gap-3 mt-auto">
                <a
                  href={tool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3478F6] hover:bg-[#2b66d6] text-white font-bold px-5 py-2.5 text-sm transition-colors min-h-[44px]"
                  aria-label={`Visit ${tool.name} (opens in new tab)`}
                >
                  Visit {tool.name} <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3478F6] hover:text-[#2b66d6] transition-colors py-2"
                >
                  Read the reviews <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
