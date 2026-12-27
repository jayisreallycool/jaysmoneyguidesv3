/**
 * ClickBank TID passthrough.
 *
 * Funnel/landing/offer pages are statically generated with a default TID
 * (FUNNEL / LANDING / OFFERPAGE / ...). When a visitor arrives from a
 * tracked source — e.g. a YouTube Short linking to
 * /funnel/speechelo?utm_source=youtube&utm_medium=shorts&utm_campaign=... —
 * the outbound HopLink CTA swaps its tid so ClickBank reports that traffic
 * separately (tid=YOUTUBE) instead of folding it into FUNNEL.
 *
 * Only the tid parameter varies; canonical HopLink bases never change.
 * An explicit ?tid= param wins over utm_source. Values are sanitized to
 * uppercase alphanumeric/underscore, max 24 chars. Note: FBOOK is a retired
 * TID and must not grow — Facebook maps to FACEBOOK.
 */

const SOURCE_TID_MAP: Record<string, string> = {
  youtube: 'YOUTUBE',
  pinterest: 'PINTEREST',
  facebook: 'FACEBOOK',
  instagram: 'INSTAGRAM',
  threads: 'THREADS',
  tiktok: 'TIKTOK',
  google: 'GOOGLE',
};

const MAX_TID_LENGTH = 24;

/** Sanitize a raw TID value; returns null when nothing usable remains. */
export function sanitizeTid(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw
    .toUpperCase()
    .replace(/[^A-Z0-9_]/g, '')
    .slice(0, MAX_TID_LENGTH);
  return cleaned.length > 0 ? cleaned : null;
}

/**
 * Resolve the TID for an outbound HopLink CTA.
 * Precedence: explicit ?tid= > mapped utm_source > page default.
 */
export function resolveTid(
  defaultTid: string,
  search: string | URLSearchParams,
): string {
  const params =
    typeof search === 'string' ? new URLSearchParams(search) : search;

  const explicit = sanitizeTid(params.get('tid'));
  if (explicit) return explicit === 'FBOOK' ? 'FACEBOOK' : explicit;

  const source = params.get('utm_source')?.trim().toLowerCase();
  if (source && SOURCE_TID_MAP[source]) return SOURCE_TID_MAP[source];

  return defaultTid;
}
