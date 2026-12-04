'use client';

import { usePathname } from 'next/navigation';
import { NewsletterModal } from '@/components/ui/NewsletterModal';

/**
 * Sitewide mount for the newsletter popup. The triggers (30 seconds on
 * site, or exit intent) and the suppression rules (never for known
 * subscribers, 7-day cooldown after a dismissal) live inside
 * NewsletterModal itself — this wrapper only decides where it may run:
 * everywhere except /admin, matching how the site's own analytics treat
 * the admin pages. The modal records its own subscription and success
 * state, so the callback has nothing extra to do today.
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
