import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, TrendingUp, Search, PenLine, Lightbulb, Bot, ShoppingBag, type LucideIcon } from 'lucide-react';

export interface TopicCard {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
}

const TOPICS: Omit<TopicCard, 'image' | 'imageAlt'>[] = [
  {
    title: 'Affiliate Marketing',
    description:
      'Discover affiliate programs, promotional strategies, product research, and ways to earn commissions by connecting audiences with useful products.',
    linkLabel: 'Explore Affiliate Marketing',
    href: '/category/Affiliate%20Marketing',
    icon: TrendingUp,
  },
  {
    title: 'SEO & Organic Growth',
    description:
      'Learn how search engines work, discover keyword opportunities, improve website visibility, and attract relevant organic traffic.',
    linkLabel: 'Explore SEO',
    href: '/category/SEO',
    icon: Search,
  },
  {
    title: 'Blogging & Content Creation',
    description:
      'Learn how to create valuable content, build a publishing strategy, and develop a website that attracts and retains readers.',
    linkLabel: 'Explore Blogging',
    href: '/category/Blogging',
    icon: PenLine,
  },
  {
    title: 'Digital Entrepreneurship',
    description:
      'Explore online business models, digital opportunities, business development, and practical strategies for building an online presence.',
    linkLabel: 'Explore Entrepreneurship',
    href: '/category/Entrepreneurship',
    icon: Lightbulb,
  },
  {
    title: 'AI Tools & Automation',
    description:
      'Discover AI-powered tools, automation workflows, and technology that can help simplify and improve digital business operations.',
    linkLabel: 'Explore AI Tools',
    href: '/category/Tech',
    icon: Bot,
  },
  {
    title: 'Digital Products',
    description:
      'Learn about creating, packaging, marketing, and selling digital products such as ebooks, guides, and downloadable resources.',
    linkLabel: 'Explore Products',
    href: '/ebooks',
    icon: ShoppingBag,
  },
];

/**
 * Explore Topics — six cards with Jay's exact titles and descriptions.
 * Card images are real covers from the matching category (passed in from
 * the page), so every card shows genuine site content and links to a
 * category that actually has guides in it.
 */
export function TopicsGrid({ images }: { images: Record<string, string> }) {
  return (
    <section className="bg-[#F6F8FB]" aria-labelledby="topics-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2
            id="topics-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] leading-tight"
          >
            Explore What You Want to Learn
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Whether you&rsquo;re starting your first online business or improving an existing
            one, explore practical resources designed to help you move forward.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => {
            const Icon = topic.icon;
            const image = images[topic.title];
            return (
              <article
                key={topic.title}
                className="group relative flex flex-col bg-white border border-[#E9EEF4] rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-0.5"
              >
                <Link
                  href={topic.href}
                  aria-label={`${topic.linkLabel}: ${topic.title}`}
                  className="absolute inset-0 z-10 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
                />
                {image && (
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#F6F8FB]">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="flex flex-col flex-1 p-5">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="grid place-items-center w-9 h-9 rounded-lg bg-[#3478F6]/10 text-[#3478F6] shrink-0">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-[#101827] leading-snug">{topic.title}</h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-slate-600 flex-1">
                    {topic.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#3478F6]">
                    {topic.linkLabel}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
