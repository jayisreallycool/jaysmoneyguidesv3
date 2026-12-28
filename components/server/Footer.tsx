import { ConsentLinks } from '@/components/client/ConsentBanner';
import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import {
  Mail, ArrowUp, TrendingUp, Zap, BookOpen, DollarSign,
  ShoppingBag, Shield, FileText, AlertTriangle, Cookie, User, Box,
  Gift, Star, BookMarked, Youtube, Instagram, Facebook, Compass, BarChart3, ScrollText, PenLine, Code2,
  Gamepad2, LayoutGrid, Palette,
} from 'lucide-react';
import { HUB_PROJECT_LINKS } from '@/lib/hub-links';
import { FooterNewsletterStrip } from '@/components/client/FooterNewsletterStrip';

const YEAR = new Date().getFullYear();

const STATS_TEMPLATE = [
  { value: '22',  label: 'eBooks',      icon: BookOpen },
  { value: '26', label: 'Programs Covered', icon: Star },
  { value: '100%', label: 'Free to Read', icon: Gift },
];

// Pillar 1 — The Blog
const GUIDE_LINKS = [
  { label: 'Start Here',          href: '/start-here',                     icon: Compass },
  { label: 'All Guides — The Blog', href: '/guides',                        icon: BookOpen },
  { label: 'Free Resources',      href: '/free-resources',                 icon: Gift },
  { label: 'Affiliate Marketing', href: '/category/Affiliate%20Marketing', icon: TrendingUp },
  { label: 'SEO & Organic',       href: '/category/SEO',                   icon: Zap },
  { label: 'Blogging',            href: '/category/Blogging',              icon: BookOpen },
  { label: 'Entrepreneurship',    href: '/category/Entrepreneurship',      icon: DollarSign },
  { label: 'Tech & AI Tools',     href: '/category/Tech',                  icon: Zap },
  { label: 'SoFi Bank Guides',    href: '/sofi-bank',                      icon: DollarSign },
  { label: 'My Numbers — The Real Scoreboard', href: '/numbers',           icon: BarChart3 },
];

// Pillars 2 + 3 — Services, then Tools I Recommend
const SERVICES_TOOLS_LINKS = [
  { label: 'WebSales — Website Design & Packages', href: 'https://websales.jaysmoneyguides.com',              icon: Code2 },
  { label: 'Hire Jay on Fiverr — All Services',   href: '/fiverr',                                          icon: Code2 },
  { label: 'Website Packages on Fiverr',        href: 'https://www.fiverr.com/magicfind/build-websites-or-web-applications', icon: Code2 },
  { label: 'Tools I Recommend',                 href: '/tools',                                       icon: Zap },
  { label: 'ClickBank Offers & Reviews',        href: '/offers#clickbank',                           icon: Zap },
  { label: 'Rewards & Earn Apps',               href: '/offers#rewards-apps',                        icon: Gift },
];

// Pillar 4 — Bookstores (Guide Vault + Gumroad + the on-site store)
const BOOKSTORE_LINKS = [
  { label: 'The Guide Vault',                   href: 'https://the-guide-vault.vercel.app',           icon: BookOpen },
  { label: 'Gumroad Store',                     href: 'https://jaysmoneyguides.gumroad.com?utm_source=jaysmoneyguides&utm_medium=website&utm_campaign=gumroad-store',          icon: ShoppingBag },
  { label: 'eBook Store',                       href: '/#ebooks',                                     icon: ShoppingBag },
  { label: 'Low-Poly 3D Game Assets',           href: '/game-assets',                                 icon: Box },
  { label: 'Coloring Books by Jay Lopez',       href: '/coloring-books',                              icon: BookOpen },
  { label: 'Free Beginner Ebook',               href: '/ebooks/affiliate-marketing-beginners',        icon: BookOpen },
  { label: 'Affiliate Marketing Blueprint',      href: '/ebooks/affiliate-marketing-blueprint',       icon: BookOpen },
  { label: 'SEO Mastery Guide',                  href: '/ebooks/seo-mastery-guide',                   icon: BookOpen },
];

// Pillar 5 — Earn With Me (Jay's own affiliate program)
const EARN_LINKS = [
  { label: 'Affiliate Program — How It Works',  href: '/affiliate-program',                             icon: DollarSign },
  { label: 'Join Free on Gumroad',              href: 'https://jaysmoneyguides.gumroad.com/affiliates', icon: DollarSign },
  { label: 'Full Program Details',              href: '/affiliate-program', icon: DollarSign },
];

// Jay's other live projects — tracked hub links from lib/hub-links.ts
// (BrightNest / Rotor Store / Reply Console stay out of the hub).
const PROJECT_ICONS = [Gamepad2, LayoutGrid, Palette];
const PROJECT_LINKS = HUB_PROJECT_LINKS.map((link, i) => ({
  label:
    link.campaign === 'rivalarcade'
      ? 'RivalArcade — Free Games'
      : link.campaign === 'projects-showcase'
        ? 'Projects Showcase — All My Stores & Projects'
        : 'Coloring Books by Jay Lopez',
  href: link.href,
  icon: PROJECT_ICONS[i],
}));

const LEGAL_LINKS = [
  { label: 'Privacy Policy',      href: '/privacy',       icon: Shield,        iconColor: 'text-blue-500/60' },
  { label: 'Terms of Service',    href: '/terms',         icon: FileText,      iconColor: 'text-slate-500/60' },
  { label: 'Disclaimer & FTC',   href: '/disclaimer',    icon: AlertTriangle, iconColor: 'text-amber-500/60' },
  { label: 'Editorial Policy',   href: '/editorial-policy',   icon: PenLine,       iconColor: 'text-emerald-500/60' },
  { label: 'Corrections Policy', href: '/corrections-policy', icon: ScrollText,    iconColor: 'text-sky-500/60' },
  { label: 'Cookie Policy',       href: '/cookie-policy', icon: Cookie,        iconColor: 'text-violet-500/60' },
  { label: 'About Jay Lopez',     href: '/about',         icon: User,          iconColor: 'text-slate-500/60' },
  { label: 'Contact',             href: '/contact',       icon: Mail,          iconColor: 'text-emerald-500/60' },
];

export async function Footer() {
  // Real published-guide count from the posts data — same source as the
  // nav badge, so the two can never disagree or drift stale.
  const STATS = [
    { value: String((await getAllPosts()).length), label: 'Free Guides', icon: BookMarked },
    ...STATS_TEMPLATE,
  ];
  return (
    <footer className="bg-[#101827] border-t border-white/10 text-slate-300 pb-[env(safe-area-inset-bottom)]" role="contentinfo">

      {/* ── Stats strip ── */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base font-black text-white leading-none">{value}</p>
                  <p className="text-[11px] text-slate-400 font-medium mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Newsletter strip (client wrapper: hidden on the homepage, where the big NewsletterSection covers signup) ── */}
      <FooterNewsletterStrip />

      {/* ── Main footer grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-10 lg:gap-10">

        {/* Brand column */}
        <div className="col-span-2 lg:col-span-1 space-y-4">
          <Link href="/" className="flex items-center gap-3 group w-fit">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-emerald-500/40 shadow-lg group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/jay-character-small.webp"
                alt="JaysMoneyGuides"
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <p className="font-extrabold text-white text-lg tracking-tight leading-none">
                Jays<span className="text-emerald-400">Money</span>Guides
              </p>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">By Jay Lopez</p>
            </div>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
            Practical guides, honest reviews, and digital business education — affiliate marketing, SEO, blogging, AI tools, and online entrepreneurship, built in public by Jay Lopez.
          </p>
          {/* Social links */}
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href="https://www.tiktok.com/@jaysmoneyguides"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-300/50 text-slate-300 hover:text-white px-3 py-2.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs font-bold transition-all"
              aria-label="JaysMoneyGuides on TikTok (opens in new tab)"
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.07 8.07 0 004.73 1.52V6.75a4.85 4.85 0 01-.97-.06z"/>
              </svg>
              TikTok
            </a>
            <a href="https://www.youtube.com/@Jaysmoneyguideschannel" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-300/50 text-slate-300 hover:text-white px-3 py-2.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs font-bold transition-all" aria-label="JaysMoneyGuides on YouTube (opens in new tab)">
              <Youtube className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              YouTube
            </a>
            <a href="https://www.instagram.com/mr.moneyguides/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-300/50 text-slate-300 hover:text-white px-3 py-2.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs font-bold transition-all" aria-label="JaysMoneyGuides on Instagram (opens in new tab)">
              <Instagram className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Instagram
            </a>
            <a href="https://www.threads.com/@mr.moneyguides" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-300/50 text-slate-300 hover:text-white px-3 py-2.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs font-bold transition-all" aria-label="JaysMoneyGuides on Threads (opens in new tab)">
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.98 3.193 3.68 5.38a.513.513 0 01-.643.573c-.31-.07-.652-.274-.77-.57-.532-1.627-1.558-2.944-2.932-3.83-1.378-.89-3.087-1.328-4.93-1.302-2.14.03-3.98.794-5.192 2.155C6.997 5.79 6.33 8.14 6.303 12.006c.027 3.87.693 6.216 1.925 7.502 1.214 1.362 3.052 2.128 5.193 2.155 2.142.028 3.985-.787 5.203-2.15 1.037-1.163 1.66-2.797 1.878-4.83-.55.264-1.222.44-1.947.44-2.287 0-3.83-1.62-3.83-3.638v-.015c0-2.04 1.606-3.677 3.83-3.677 1.242 0 2.155.38 2.83 1.026-.052-.57-.207-1.077-.466-1.51-.487-.803-1.32-1.245-2.402-1.27h-.063c-.63 0-1.43.24-2.03.603a.514.514 0 01-.738-.676c.735-1.024 2.05-1.626 3.297-1.626h.072c1.685.038 3.034.833 3.802 2.245.44.803.652 1.777.63 2.902.026.165.04.333.04.502 0 2.96-.928 5.438-2.687 7.162-1.83 1.79-4.27 2.698-7.257 2.717zM15.05 10.146c-1.375 0-2.245.93-2.245 1.976 0 1.025.847 1.933 2.245 1.933 1.375 0 2.245-.93 2.245-1.976 0-1.026-.847-1.933-2.245-1.933z"/></svg>
              Threads
            </a>
            <a href="https://www.pinterest.com/Jaysmoneyguides/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-300/50 text-slate-300 hover:text-white px-3 py-2.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs font-bold transition-all" aria-label="JaysMoneyGuides on Pinterest (opens in new tab)">
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.08 2.46 7.58 5.96 9.1-.08-.78-.16-1.98.03-2.83.17-.73 1.1-4.65 1.1-4.65s-.28-.56-.28-1.39c0-1.3.75-2.27 1.69-2.27.8 0 1.18.6 1.18 1.31 0 .8-.51 2-.77 3.11-.22.93.46 1.68 1.37 1.68 1.65 0 2.92-1.74 2.92-4.25 0-2.22-1.6-3.78-3.88-3.78-2.64 0-4.2 1.98-4.2 4.03 0 .8.31 1.66.69 2.12.08.09.09.17.07.27-.07.31-.24.97-.27 1.1-.04.18-.14.22-.33.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.04 6.6-6.04 3.46 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.22-5.19 6.22-1.01 0-1.97-.53-2.29-1.15l-.62 2.37c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.97.45 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
              Pinterest
            </a>
            <a href="https://www.facebook.com/JaysMoneyGuides" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-300/50 text-slate-300 hover:text-white px-3 py-2.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs font-bold transition-all" aria-label="Jay Lopez on Facebook (opens in new tab)">
              <Facebook className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Facebook
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-300/50 text-slate-300 hover:text-white px-3 py-2.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs font-bold transition-all"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Contact
            </a>
          </div>

          {/* Free ebook promo */}
          <Link
            href="/ebooks/affiliate-marketing-beginners"
            className="group flex items-start gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-300/40 rounded-xl p-3 transition-all"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
              <Gift className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-extrabold text-teal-300 uppercase tracking-wider leading-none mb-0.5">Free Download</p>
              <p className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug">Affiliate Marketing Beginner&rsquo;s Guide PDF</p>
            </div>
          </Link>
        </div>

        {/* Guides column — Pillar 1: The Blog */}
        <nav aria-label="Guides — the blog">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-teal-300 mb-3">Guides</h3>
          <ul className="space-y-1 sm:space-y-2">
            {GUIDE_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="flex items-center gap-2 py-2.5 sm:py-0 text-sm text-slate-400 hover:text-emerald-300 transition-colors group"
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-500/50 group-hover:text-emerald-400 shrink-0 transition-colors" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services & Tools column — Pillars 2 + 3 */}
        <nav aria-label="Services and tools I recommend">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-teal-300 mb-3">Services &amp; Tools</h3>
          <ul className="space-y-1 sm:space-y-2">
            {SERVICES_TOOLS_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="flex items-center gap-2 py-2.5 sm:py-0 text-sm text-slate-400 hover:text-emerald-300 transition-colors group"
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-500/50 group-hover:text-emerald-400 shrink-0 transition-colors" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bookstores & Earn column — Pillars 4 + 5 */}
        <nav aria-label="Bookstores and the affiliate program">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-teal-300 mb-3">Bookstores</h3>
          <ul className="space-y-1 sm:space-y-2">
            {BOOKSTORE_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="flex items-center gap-2 py-2.5 sm:py-0 text-sm text-slate-400 hover:text-emerald-300 transition-colors group"
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-500/50 group-hover:text-emerald-400 shrink-0 transition-colors" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-teal-300 mt-6 mb-3">Earn With Me</h3>
          <ul className="space-y-1 sm:space-y-2">
            {EARN_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="flex items-center gap-2 py-2.5 sm:py-0 text-sm text-slate-400 hover:text-emerald-300 transition-colors group"
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-500/50 group-hover:text-emerald-400 shrink-0 transition-colors" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Jay's Projects column — RivalArcade, showcase, coloring books */}
        <nav aria-label="Jay's other projects">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-teal-300 mb-3">Jay&rsquo;s Projects</h3>
          <ul className="space-y-1 sm:space-y-2">
            {PROJECT_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-2.5 sm:py-0 text-sm text-slate-400 hover:text-emerald-300 transition-colors group"
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-500/50 group-hover:text-emerald-400 shrink-0 transition-colors" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Legal column */}
        <nav aria-label="Legal and policies">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 mb-3">Legal & Policy</h3>
          <ul className="space-y-1 sm:space-y-2">
            {LEGAL_LINKS.map(({ label, href, icon: Icon, iconColor }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="flex items-center gap-2 py-2.5 sm:py-0 text-sm text-slate-400 hover:text-slate-200 transition-colors group"
                >
                  <Icon className={`w-3.5 h-3.5 ${iconColor} group-hover:text-slate-400 shrink-0 transition-colors`} aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ── Privacy choices: always one tap away, on every page ── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs text-slate-400 text-center sm:text-left">
          <ConsentLinks />
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center sm:text-left">
            <span>© {YEAR} JaysMoneyGuides · Jay Lopez</span>
            <span className="hidden sm:inline text-slate-700">·</span>
            <span>
              <span className="text-amber-400/70">FTC Disclosure:</span>{' '}
              Some links earn commissions at no cost to you.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#top"
              className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-300/50 text-slate-300 hover:text-white flex items-center justify-center transition-all"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
