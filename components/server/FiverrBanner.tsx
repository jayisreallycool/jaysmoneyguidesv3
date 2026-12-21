import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';

/**
 * Two-button services banner shown inside guides (registered as the
 * 'fiverr-services' offer in lib/affiliate-banners.ts). Unlike the image
 * banners, this one is a real card: Button 1 routes to the /fiverr hub on
 * this site, Button 2 goes straight to Jay's most-ordered Fiverr gig.
 * It is Jay's own services, not an affiliate offer — the small print says so.
 */
const NEXTJS_GIG_URL =
  'https://www.fiverr.com/magicfind/build-a-fast-modern-website-with-next-js-and-react';

export function FiverrBanner() {
  return (
    <aside aria-label="Hire Jay on Fiverr" className="my-10 max-w-[44rem]">
      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
        Work with me
      </p>
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-7">
        <h2 className="text-xl font-extrabold text-white leading-snug mb-2">
          Rather have it built for you? Hire me on Fiverr.
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6">
          These guides teach the do-it-yourself route. I also sell the done-for-you version:
          Next.js and WordPress/Shopify websites, SaaS landing pages, and social media
          management — fixed packages, ordered safely through Fiverr.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/fiverr"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2B66D6] hover:bg-[#1F54B8] text-white font-bold px-5 py-3 text-sm transition-colors min-h-[48px]"
          >
            See my Fiverr packages
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={NEXTJS_GIG_URL}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white font-bold px-5 py-3 text-sm transition-colors min-h-[48px]"
          >
            Hire me on Fiverr
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          My own services — packages from $80. Ordering, payment and support run through Fiverr.
        </p>
      </div>
    </aside>
  );
}
