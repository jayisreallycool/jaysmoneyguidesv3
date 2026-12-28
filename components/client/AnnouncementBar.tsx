'use client';
import { usePathname } from 'next/navigation';

/**
 * Sticky announcement bar — infinite CSS marquee, iOS-safe.
 *
 * iOS Safari stutters on translateX animations unless the element is
 * promoted to its own GPU layer. We force this with translate3d in the
 * keyframe and -webkit-transform on the element, plus transform: translateZ(0)
 * on the container to create a stacking context that Safari respects.
 *
 * Two identical track copies sit side-by-side; animation moves left by
 * exactly -50% then snaps — seamless loop at any viewport width.
 */

const MESSAGES = [
  '💸 SoFi runs a refer-a-friend bonus on its money products — see our SoFi guides for how it works and the current terms',
  '📚 FREE EBOOK: Affiliate Marketing for Beginners — the complete book, free to download!',
  '💰 IN THE EBOOK STORE: Affiliate Marketing Blueprint Vol. 1 — $9.99, instant access!',
];

const SEP = '     •     ';
const TRACK = MESSAGES.join(SEP) + SEP;

export function AnnouncementBar() {
  const pathname = usePathname();
  // P2 AdSense low-value fix (2026-12-28): guide pages open with content,
  // not sales pitches. Same 36px bar (no layout shift), plain editorial
  // line instead of the SoFi/ebook promo ticker. Promo stays on home,
  // offers, funnels and other commercial pages.
  if (pathname?.startsWith('/guide/') || pathname === '/guides') {
    return (
      <div
        style={{
          height: '36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#101827',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          color: '#cbd5e1',
          fontSize: '12.5px',
          fontWeight: 600,
          letterSpacing: '0.02em',
          padding: '0 1rem',
          textAlign: 'center',
        }}
      >
        Guides by Jay Lopez — I build these projects in public and write up what actually happens.
      </div>
    );
  }
  // The bar's lead offer is the free beginners book — clicking anywhere on
  // the bar takes the visitor straight to the hero email opt-in (smooth
  // scroll + focus on the home page; on other pages, go home to the form).
  // The bar keeps its fixed 36px height, so this adds no layout shift.
  const goToOptIn = () => {
    const input = document.getElementById('hero-email-input');
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => input.focus({ preventScroll: true }), 450);
    } else {
      window.location.assign('/#hero-email-input');
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Site announcements — get Affiliate Marketing for Beginners free: go to the email signup"
      title="Get Affiliate Marketing for Beginners free"
      onClick={goToOptIn}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goToOptIn();
        }
      }}
      style={{
        height: '36px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        background:
          'linear-gradient(90deg, #064e3b 0%, #065f46 40%, #047857 60%, #065f46 80%, #064e3b 100%)',
        borderBottom: '1px solid rgba(6,95,70,0.4)',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        cursor: 'pointer',
        /* Force GPU layer on iOS so the child animation composites smoothly */
        transform: 'translateZ(0)',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Screen-reader: static text, visually hidden */}
      <span className="sr-only">{MESSAGES.join(' — ')}</span>

      <span
        aria-hidden="true"
        className="ann-track"
        style={{
          display: 'inline-flex',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          /* willChange promotes to compositor thread — critical on iOS */
          willChange: 'transform',
          WebkitBackfaceVisibility: 'hidden',
          backfaceVisibility: 'hidden',
        }}
      >
        <span className="ann-text">{TRACK}</span>
        <span className="ann-text">{TRACK}</span>
      </span>

      <style>{`
        /* iOS-safe keyframe: use translate3d (not translateX) to force GPU layer */
        @keyframes annScroll {
          0%   { transform: translate3d(0, 0, 0); -webkit-transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); -webkit-transform: translate3d(-50%, 0, 0); }
        }

        .ann-track {
          animation: annScroll 38s linear infinite;
          -webkit-animation: annScroll 38s linear infinite;
        }

        .ann-text {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.02em;
          line-height: 1;
          padding-right: 2rem;
        }

        /* Larger screens: bigger text, faster scroll */
        @media (min-width: 640px) {
          .ann-track {
            animation-duration: 42s;
            -webkit-animation-duration: 42s;
          }
          .ann-text {
            font-size: 12.5px;
            letter-spacing: 0.025em;
          }
        }

        /* Keep scrolling even when the phone has Reduce Motion / battery saver on.
           The site-wide reduced-motion rule (globals.css) cuts every animation to
           a single 0.001ms run, which left this bar frozen on those phones. It is
           a slow, constant, sideways text scroll, so it runs at a gentler speed
           instead of stopping. */
        @media (prefers-reduced-motion: reduce) {
          .ann-track {
            animation-duration: 60s !important;
            -webkit-animation-duration: 60s !important;
            animation-iteration-count: infinite !important;
            -webkit-animation-iteration-count: infinite !important;
          }
        }
      `}</style>
    </div>
  );
}
