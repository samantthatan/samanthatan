import type { MovingStickerKind } from '@/lib/types';

/**
 * Cut-outs for the moving board, drawn from the mockup: a spiky sun, daisies, a
 * mountain and the little blue runner.
 *
 * Same reasoning as the other sticker sets — these are a few hundred bytes of
 * SVG each, they scale, and they recolour with the page. The hand-drawn stars in
 * the mockup are the ones already in `about/Sticker`, so they're reused rather
 * than redrawn.
 */

const SHAPES: Record<MovingStickerKind, React.ReactNode> = {
  // Spiky sun — long and short rays alternating, like a cut-paper one.
  sun: (
    <g>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const len = i % 2 === 0 ? 46 : 37;
        return (
          <line
            key={i}
            x1={50 + Math.cos(a) * 26}
            y1={50 + Math.sin(a) * 26}
            x2={50 + Math.cos(a) * len}
            y2={50 + Math.sin(a) * len}
            stroke="#e8a020"
            strokeWidth={i % 2 === 0 ? 7 : 5}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="50" cy="50" r="24" fill="#efa92a" />
      <circle cx="50" cy="50" r="24" fill="none" stroke="#d78f14" strokeWidth="1.5" />
    </g>
  ),
  // Three daisies on stems.
  daisies: (
    <g>
      <path
        d="M30 96c2-22 6-34 12-44M50 96c0-24-2-36-4-48M70 96c-2-20-6-30-12-40"
        stroke="#6f8f4a"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M38 66c-7 2-12 0-14-4M62 60c7 1 11-2 12-7" stroke="#6f8f4a" strokeWidth="3" fill="none" strokeLinecap="round" />
      {[
        [42, 50, 1],
        [46, 24, 0.86],
        [66, 42, 0.78],
      ].map(([cx, cy, s], n) => (
        <g key={n} transform={`translate(${cx} ${cy}) scale(${s})`}>
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <ellipse
                key={i}
                cx={Math.cos(a) * 11}
                cy={Math.sin(a) * 11}
                rx="7"
                ry="4.6"
                transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 11} ${Math.sin(a) * 11})`}
                fill="#fdfbf2"
                stroke="#e2ddc9"
                strokeWidth="1"
              />
            );
          })}
          <circle r="6" fill="#f0c33c" />
        </g>
      ))}
    </g>
  ),
  // Green peak with a rocky cap.
  mountain: (
    <g>
      <path d="M6 88L36 30l16 26 10-16 26 48z" fill="#6f8f5e" />
      <path d="M36 30l10 18-10 16-12-14z" fill="#8aa678" />
      <path d="M36 30l7 13-13 6z" fill="#e8eef0" />
      <path d="M62 40l8 13-14 5z" fill="#e8eef0" />
      <path d="M6 88h88" stroke="#5b7a4c" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  /*
   * Tree pose, in the same single-weight ink line as the reference. Drawn as one
   * continuous outline rather than limbs-on-a-body, which is what gives that
   * style its character — the silhouette is the drawing.
   */
  yoga: (
    <g fill="none" stroke="#1c1c1c" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 8c-3 6-3 10 0 14" />
      <path d="M50 22c-9 0-14 5-15 12-1 6 1 10 5 12" />
      <path d="M50 22c9 0 14 5 15 12 1 6-1 10-5 12" />
      <path d="M35 34c-6-2-11 1-13 7-2 7 0 13 4 17" />
      <path d="M65 34c6-2 11 1 13 7 2 7 0 13-4 17" />
      <circle cx="50" cy="36" r="9" />
      <path d="M45 34c1 1.5 2.5 1.5 3.5 0M53 34c1 1.5 2.5 1.5 3.5 0" strokeWidth="3" />
      <path d="M46 41c2 2 5 2 7 0" strokeWidth="3" />
      <path d="M50 45v45M50 90h9" />
      <path d="M50 58l-14 12 5 8 9-8" />
    </g>
  ),
  // A duck, mid-waddle.
  duck: (
    <g fill="none" stroke="#6f8f5e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M42 22c-9 0-15 6-15 14 0 6-6 8-10 14-6 9-4 22 6 28 9 5 24 6 36 2 10-3 20-9 26-16" />
      <path d="M85 64c-6-2-14-4-22-4" />
      <path d="M27 36c-6 1-11 3-13 6 2 3 7 4 13 4" />
      <path d="M40 78l-4 12M38 90l-5-3M38 90l-1-6M56 78l-3 12M55 90l-5-3M55 90l-1-6" />
      <circle cx="44" cy="27" r="2.2" fill="#6f8f5e" stroke="none" />
    </g>
  ),
  // A cat, unimpressed.
  cat: (
    <g>
      <path
        d="M28 34l-4-18 16 10a34 34 0 0120 0l16-10-4 18c5 6 8 14 8 22 0 20-13 34-30 34S18 76 18 56c0-8 3-16 10-22z"
        fill="#fbfaf6"
        stroke="#1c1c1c"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M38 52c3-3 8-3 11 0-1 5-4 8-6 8s-5-3-5-8zM51 52c3-3 8-3 11 0-1 5-4 8-6 8s-5-3-5-8z" fill="#1c1c1c" />
      <path d="M46 44v6M54 44v6" stroke="#1c1c1c" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M45 72c3-2 7-2 10 0" stroke="#1c1c1c" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M18 58l-10-3M18 64l-10 2M82 58l10-3M82 64l10 2" stroke="#1c1c1c" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  // The blue running figure.
  runner: (
    <g stroke="#3aa5e0" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="52" cy="22" r="13" fill="#3aa5e0" />
      <path d="M48 36l-4 22 12 10 4 20" />
      <path d="M44 58l-14 12-4 18" />
      <path d="M50 44l16 6 8-10" />
      <path d="M46 46l-16 4-6 10" />
      <path d="M8 30h12M4 44h10M12 58h10" strokeWidth="4" />
    </g>
  ),
};

interface Props {
  kind: MovingStickerKind;
  className?: string;
}

export default function MovingSticker({ kind, className = '' }: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden focusable="false" className={className}>
      {SHAPES[kind]}
    </svg>
  );
}
