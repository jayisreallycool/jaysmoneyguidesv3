'use client';

import { usePathname } from 'next/navigation';
import { FooterNewsletter } from '@/components/client/FooterNewsletter';

/**
 * Footer newsletter strip — rendered on every page EXCEPT the homepage.
 * The homepage already has its own big NewsletterSection, so showing the
 * smaller footer strip there too was a duplicate signup (Jay's call,
 * 2026-12-08: keep the big one, hide the smaller one on home only).
 * Markup/styling are byte-identical to the strip that used to live
 * inline in components/server/Footer.tsx.
 */
export function FooterNewsletterStrip() {
  const pathname = usePathname();
  if (pathname === '/') return null;
  return (
    <div className="border-b border-white/10 bg-[#172033]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
            Get new guides by email
          </h2>
          <p className="text-sm text-slate-400 mt-1">Affiliate marketing, SEO, and online business — straight to your inbox.</p>
        </div>
        <FooterNewsletter />
      </div>
    </div>
  );
}
