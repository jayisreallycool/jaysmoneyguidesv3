// ─────────────────────────────────────────────────────────────────────────────
// EcosystemStrip.tsx — "What JaysMoneyGuides is" map
// ─────────────────────────────────────────────────────────────────────────────
// A compact strip that shows how the site's five pillars connect, in the
// canonical pillar order used across the nav, homepage, and footer:
//   1. The Blog (free guides)        → learn
//   2. Website Building Services     → hire Jay to build it for you
//   3. Tools I Recommend             → use the same stack
//   4. Bookstores (Vault + Gumroad)  → go deeper with a playbook
//   5. Earn With Me (affiliate prog) → earn promoting the guides
// Rendered on the homepage directly under the hero. Server component.
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link';
import { BookOpen, Code2, Wrench, ShoppingBag, TrendingUp, ArrowRight } from 'lucide-react';

const STEPS = [
  {
    icon: BookOpen,
    step: 'Learn',
    title: 'The Blog',
    text: '75 free guides on affiliate marketing, SEO and building income online.',
    href: '#guides',
    cta: 'Read the guides',
    external: false,
  },
  {
    icon: Code2,
    step: 'Build',
    title: 'Services',
    text: 'Hire Jay to build your landing page, store or SaaS site — prices up front.',
    href: '/web-development-services',
    cta: 'See services & prices',
    external: false,
  },
  {
    icon: Wrench,
    step: 'Equip',
    title: 'Tools I Recommend',
    text: 'The programs and tools I use, test or stand behind — with how each one pays.',
    href: '/tools',
    cta: 'Browse the tools',
    external: false,
  },
  {
    icon: ShoppingBag,
    step: 'Go deeper',
    title: 'Bookstores',
    text: 'Step-by-step playbooks in two stores: The Guide Vault and my Gumroad shop.',
    href: 'https://the-guide-vault.vercel.app',
    cta: 'Visit the Guide Vault',
    external: true,
  },
  {
    icon: TrendingUp,
    step: 'Earn',
    title: 'Earn With Me',
    text: 'Promote the guides yourself and keep 40% — my own affiliate program.',
    href: '/affiliate-program',
    cta: 'How it works',
    external: false,
  },
];

export function EcosystemStrip() {
  return (
    <section aria-label="What JaysMoneyGuides is — the five parts of the site" className="mx-auto max-w-7xl px-4 pt-12 pb-12">
      <div className="reveal rounded-3xl border border-slate-800 bg-slate-900/50 px-5 py-8 sm:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
              What JaysMoneyGuides Is
            </p>
            <h2 className="mt-1.5 section-title font-black tracking-tight text-white">
              One online-business project, in five parts
            </h2>
          </div>
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
            Learn it free on the blog, use the tools I recommend, go deeper with a
            playbook, hire me to build your site — or earn by promoting the guides.
          </p>
        </div>

        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map(({ icon: Icon, step, title, text, href, cta, external }, i) => (
            <li
              key={title}
              className="group relative flex flex-col rounded-2xl border border-slate-800 bg-slate-950/60 p-4 transition-colors hover:border-emerald-500/40"
            >
              <div className="mb-2.5 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10">
                  <Icon className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                </span>
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">
                  {i + 1} · {step}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-white">{title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">{text}</p>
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
            </li>
          ))}
        </ol>

        <p className="mt-6 text-sm text-slate-500">
          The Gumroad shop lives at{' '}
          <a
            href="https://jaysmoneyguides.gumroad.com?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-store"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-300 underline-offset-2 hover:text-emerald-300 hover:underline"
          >
            jaysmoneyguides.gumroad.com
          </a>{' '}
          — and the real numbers behind all of it are published on{' '}
          <Link href="/numbers" className="font-semibold text-slate-300 underline-offset-2 hover:text-emerald-300 hover:underline">
            My Numbers
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
