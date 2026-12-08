'use client';

import { usePathname } from 'next/navigation';
import { NewsletterModal } from '@/components/ui/NewsletterModal';

/**
 * Sitewide mount for the newsletter popup (restored 2026-12-08 at Jay's
 * request — the 2026-12-07 redesign had disabled it without his
 * agreement). The triggers (exit intent on desktop, deep scroll plus a
 * long dwell on mobile) and the suppression rules (never for known
 * subscribers, at most once per visitor per 7 days, never stacked on
 * the cookie-consent banner) live inside NewsletterModal itself — this
 * wrapper only decides where it may run: everywhere except /admin,
 * matching how the site's own analytics treat the admin pages. The
 * modal records its own subscription and success state, so the
 * callback has nothing extra to do today.
 */
export function NewsletterPopup() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return (
    <NewsletterModal
      onSubscribeSuccess={() => {
        // The modal already stores the subscribed flag and shows its
        // success state; no other component reacts to a popup signup yet.
      }}
    />
  );
}
