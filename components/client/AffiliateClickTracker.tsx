'use client';

import { useEffect } from 'react';

/**
 * Listens for clicks on affiliate links anywhere on the site and records
 * them two ways:
 *
 *   1. GA4 custom event: affiliate_link_click — only fires when GA is
 *      loaded, i.e. after the visitor grants analytics consent.
 *   2. A first-party aggregate count posted to /api/analytics/hit
 *      (type: "click"), which lands in the same Firestore traffic_daily
 *      docs the admin dashboard reads — so clicks are counted even when
 *      GA consent was never granted. Only daily totals per program are
 *      stored; nothing identifies the visitor.
 *
 * Event parameters:
 *   link_url   — the full href of the clicked link
 *   link_text  — the visible anchor text
 *   program    — inferred from the hostname (e.g. "semrush", "clickbank")
 *
 * Mounted sitewide in app/layout.tsx. Guide pages also mount an instance
 * inside the article, so the effect is guarded: only the first mounted
 * instance attaches the document listener, the rest no-op — no double
 * counting.
 */

const AFFILIATE_DOMAINS = [
  'semrush.com',
  'ahrefs.com',
  'surferseo.com',
  'convertkit.com',
  'activecampaign.com',
  'getresponse.com',
  'shopify.com',
  'bluehost.com',
  'kinsta.com',
  'siteground.com',
  'namecheap.com',
  'jasper.ai',
  'copy.ai',
  'zapier.com',
  'monday.com',
  'cj.com',
  'impact.com',
  'partnerstack.com',
  'jvzoo.com',
  'clickbank.com',
  'hop.clickbank.net',
  'partners.kit.com',
  'gumroad.com',
  'onelink.me',
  'shareasale.com',
  'freecash.com',
];

function inferProgram(hostname: string): string {
  // Multi-part hosts the generic rule below would mangle.
  if (hostname.includes('clickbank')) return 'clickbank';
  if (hostname.includes('kit.com')) return 'kit';
  if (hostname.includes('onelink.me')) return 'packed';
  for (const domain of AFFILIATE_DOMAINS) {
    if (hostname.includes(domain)) {
      // Return the root name, e.g. "semrush" from "www.semrush.com"
      return domain.replace(/\.com$|\.ai$|\.io$/, '').replace(/^www\./, '');
    }
  }
  return hostname.replace(/^www\./, '').split('.')[0];
}

function reportFirstParty(program: string): void {
  try {
    fetch('/api/analytics/hit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'click', program, page: window.location.pathname }),
      keepalive: true,
    }).catch(() => { /* fire-and-forget */ });
  } catch {
    // Silently ignore — never break a click
  }
}

function fireEvent(url: string, text: string): void {
  try {
    const hostname = new URL(url).hostname;
    const program = inferProgram(hostname);

    // GA4 custom event (present only after analytics consent)
    const g = (window as unknown as Record<string, unknown>).gtag;
    if (typeof g === 'function') {
      (g as (...args: unknown[]) => void)('event', 'affiliate_link_click', {
        link_url: url,
        link_text: text.trim().slice(0, 100),
        program,
      });
    }

    // First-party count for the admin dashboard (consent-independent)
    reportFirstParty(program);

    // Console log in dev for easy verification
    if (process.env.NODE_ENV === 'development') {
      console.log('[AffiliateTracker]', { program, url, text: text.trim().slice(0, 60) });
    }
  } catch {
    // Silently ignore — never break a click
  }
}

export function AffiliateClickTracker() {
  useEffect(() => {
    // Idempotency guard: this component is mounted in the root layout AND
    // inside guide articles. Only the first instance listens.
    const w = window as unknown as Record<string, unknown>;
    if (w.__jmgAffiliateClickTracker) return;
    w.__jmgAffiliateClickTracker = true;

    function handleClick(e: Event) {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (!href) return;

      // Only track external affiliate links
      let url: URL;
      try {
        url = new URL(href);
      } catch {
        return; // relative URL — internal link, skip
      }

      const hostname = url.hostname;
      const isAffiliate =
        AFFILIATE_DOMAINS.some((d) => hostname.includes(d)) ||
        href.includes('ref=jaysmoneyguides');

      if (!isAffiliate) return;

      const linkText = target.textContent ?? '';
      fireEvent(href, linkText);
    }

    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', handleClick);
      w.__jmgAffiliateClickTracker = false;
    };
  }, []);

  return null; // renders nothing
}
