'use client';

import type { ReactNode } from 'react';

/**
 * Affiliate CTA for /landing pages. The HopLink base and tracking ID are
 * passed as separate props and assembled here, so the full tracked URL
 * exists only in the rendered anchor href — exactly once per CTA.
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
  return (
    <a
      href={`${hop}?tid=${tid}`}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={className}
    >
      {children}
    </a>
  );
}
