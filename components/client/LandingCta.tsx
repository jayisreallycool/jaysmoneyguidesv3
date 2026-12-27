'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { resolveTid } from '@/lib/tracking';

/**
 * Affiliate CTA for /funnel, /landing and /offers pages. The HopLink base
 * and default tracking ID are passed as separate props and assembled here,
 * so the full tracked URL exists only in the rendered anchor href.
 *
 * Pages are static, so the TID passthrough runs client-side: after mount,
 * if the page URL carries ?tid= or a mapped utm_source (e.g.
 * utm_source=youtube from a Short), the CTA href swaps to that TID
 * (tid=YOUTUBE). Without tracking params the page default stands.
 */
export function LandingCta({
  hop,
  tid,
  className,
  children,
}: {
  hop: string;
  tid: string;
  className?: string;
  children: ReactNode;
}) {
  const [resolvedTid, setResolvedTid] = useState(tid);

  useEffect(() => {
    setResolvedTid(resolveTid(tid, window.location.search));
  }, [tid]);

  return (
    <a
      href={`${hop}?tid=${resolvedTid}`}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={className}
    >
      {children}
    </a>
  );
}
