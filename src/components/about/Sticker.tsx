import type { StickerKind } from '@/lib/types';

/**
 * Hand-drawn scrapbook stickers, as inline SVG.
 *
 * Drawn rather than sourced: the reference sheet is chunky charcoal marks on torn
 * kraft paper, and that's a few paths — cheaper than shipping a dozen PNGs, and
 * it recolours with the page instead of being baked at one size and one tint.
 *
 * The irregularity is deliberate. Every shape is slightly off-axis and the
 * strokes vary in width, because a mathematically perfect star reads as clip-art.
 * The torn-paper backing sits behind at a different angle to the mark itself.
 */

const STROKE = '#241f1c';

function Backing({ seed }: { seed: number }) {
  // A rough quadrilateral, jittered per sticker so no two backings match.
  const j = (n: number) => 6 + ((seed * n) % 9);
  return (
    <path
      d={`M ${j(3)} ${j(5)}
          L ${100 - j(7)} ${j(2)}
          L ${100 - j(4)} ${100 - j(6)}
          L ${j(8)} ${100 - j(3)} Z`}
      fill="#e8dcc8"
      opacity="0.9"
    />
  );
}

const SHAPES: Record<StickerKind, React.ReactNode> = {
  // Five-point star, drawn with an uneven hand.
  star: (
    <path
      d="M50 14 L61 40 L88 43 L67 61 L74 88 L50 73 L26 88 L33 61 L12 43 L39 40 Z"
      fill={STROKE}
      stroke={STROKE}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  ),
  // Four-point sparkle with concave sides — the classic marker "shine".
  sparkle: (
    <path
      d="M50 8 C54 34 66 46 92 50 C66 54 54 66 50 92 C46 66 34 54 8 50 C34 46 46 34 50 8 Z"
      fill={STROKE}
    />
  ),
  // Many-spoke burst, spokes at slightly uneven lengths.
  burst: (
    <g stroke={STROKE} strokeWidth="5" strokeLinecap="round">
      <line x1="50" y1="6" x2="50" y2="94" />
      <line x1="8" y1="50" x2="92" y2="50" />
      <line x1="18" y1="18" x2="83" y2="81" />
      <line x1="82" y1="17" x2="19" y2="84" />
      <line x1="32" y1="10" x2="69" y2="90" />
      <line x1="90" y1="33" x2="11" y2="68" />
    </g>
  ),
  // Daisy: outline petals, dotted centre.
  flower: (
    <g stroke={STROKE} strokeWidth="4.5" fill="none" strokeLinecap="round">
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (i / 9) * Math.PI * 2;
        const cx = 50 + Math.cos(a) * 26;
        const cy = 50 + Math.sin(a) * 26;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="15"
            ry="9"
            transform={`rotate(${(a * 180) / Math.PI} ${cx} ${cy})`}
          />
        );
      })}
      <circle cx="50" cy="50" r="9" />
      <circle cx="50" cy="50" r="2.5" fill={STROKE} />
    </g>
  ),
  // Crown, sketched in outline like the reference sheet.
  crown: (
    <g stroke={STROKE} strokeWidth="5" fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 74 L26 30 L40 52 L50 24 L60 52 L74 30 L82 74 Z" />
      <line x1="20" y1="80" x2="80" y2="80" />
      <circle cx="26" cy="26" r="4" fill={STROKE} />
      <circle cx="50" cy="20" r="4" fill={STROKE} />
      <circle cx="74" cy="26" r="4" fill={STROKE} />
    </g>
  ),
};

interface Props {
  kind: StickerKind;
  /** Backing paper behind the mark, as on the reference sheet. */
  paper?: boolean;
  className?: string;
  seed?: number;
}

export default function Sticker({ kind, paper = true, className = '', seed = 3 }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      focusable="false"
      className={className}
    >
      {paper && <Backing seed={seed} />}
      {SHAPES[kind]}
    </svg>
  );
}
