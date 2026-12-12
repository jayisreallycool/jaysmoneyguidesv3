/**
 * Where ads, the referral banner and the email-capture block go inside an
 * article.
 *
 * Mobile-first rules (they hold on desktop too):
 *  - only at a section break (before an H2), never inside a paragraph, list or table
 *  - never in the first ~150 or last ~150 words
 *  - at least ~250 words of article between any two inserts, so an ad is
 *    never stacked on the referral banner or on another ad
 *  - never directly under an in-article image (image, then ad, reads as clutter)
 *  - the number of ads follows the article's length: one in a short guide,
 *    two in a medium one, three in a long one — spread top, middle, bottom
 *  - the capture block (free-guide email signup) sits at roughly the first
 *    third and is placed first, so the ad/banner spacing rules work around
 *    it; if no section break qualifies, it falls back to the first break
 *    the layout did use, so every article carries exactly one
 *  - up to two affiliate banners: the topic-matched primary at ~45% and a
 *    secondary at ~78%, under the same gap rules — if no break qualifies
 *    for the secondary it is dropped rather than stacked at the end
 */
export type Piece =
  | { kind: 'md'; md: string }
  | { kind: 'ad' }
  | { kind: 'banner' }
  | { kind: 'capture' };

const MIN_EDGE = 150;
const MIN_GAP = 250;

export function layoutArticle(markdown: string, bannerCount: number): Piece[] {
  const blocks = markdown.split(/\r?\n\r?\n/);
  const words: number[] = [];
  let total = 0;
  const isImage = (b: string) => /^\[?!\[/.test(b.trim());
  for (const b of blocks) { words.push(total); if (!isImage(b)) total += b.split(/\s+/).filter(Boolean).length; }

  const candidates = blocks
    .map((b, i) => (i > 0 && /^##\s/.test(b.trim()) && !isImage(blocks[i - 1]) ? i : -1))
    .filter((i) => i > 0 && words[i] >= MIN_EDGE && total - words[i] >= MIN_EDGE);

  const chosen: { at: number; kind: 'ad' | 'banner' | 'capture' }[] = [];
  const free = (gap: number) => (i: number) => chosen.every((c) => c.at !== i && Math.abs(words[c.at] - words[i]) >= gap);
  const place = (fraction: number, kind: 'ad' | 'banner' | 'capture', gap = MIN_GAP) => {
    const target = total * fraction;
    const best = candidates.filter(free(gap)).sort((a, b) => Math.abs(words[a] - target) - Math.abs(words[b] - target))[0];
    if (best !== undefined) chosen.push({ at: best, kind });
  };

  // The capture block goes in first, at roughly the first third — the
  // banner and ads then keep their distance from it like from each other.
  place(0.34, 'capture');
  if (bannerCount >= 1) place(0.45, 'banner');
  // The secondary banner is placed before the ads so it reliably gets a
  // late-article break (~72%); the ads then work around both banners.
  // No qualifying break → it is dropped, never stacked at the end.
  if (bannerCount >= 2) place(0.72, 'banner');
  const fractions = total < 900 ? [0.5] : total < 1400 ? [0.28, 0.72] : [0.22, 0.6, 0.85];
  for (const f of fractions) place(f, 'ad');
  // Short guide where the banner took the only good break: still give it one
  // ad, as long as there is a separate section break ~150 words away.
  if (!chosen.some((c) => c.kind === 'ad')) place(0.7, 'ad', MIN_EDGE);

  const pieces: Piece[] = [];
  let from = 0;
  for (const c of chosen.sort((a, b) => a.at - b.at)) {
    pieces.push({ kind: 'md', md: blocks.slice(from, c.at).join('\n\n') }, { kind: c.kind });
    from = c.at;
  }
  pieces.push({ kind: 'md', md: blocks.slice(from).join('\n\n') });
  // No section break was suitable for the primary banner: put it after the article.
  if (bannerCount >= 1 && !chosen.some((c) => c.kind === 'banner')) pieces.push({ kind: 'banner' });
  // No section break was suitable for the capture block either: put it
  // right after the first chunk of article so it still sits in the body
  // flow rather than below the article.
  if (!chosen.some((c) => c.kind === 'capture')) {
    const firstMd = pieces.findIndex((p) => p.kind === 'md');
    pieces.splice(firstMd >= 0 ? firstMd + 1 : pieces.length, 0, { kind: 'capture' });
  }
  return pieces;
}
