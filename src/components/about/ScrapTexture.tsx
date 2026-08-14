import type { TextureKind } from '@/lib/types';

/**
 * Torn-edge texture patches that anchor the corners of a page.
 *
 * Generated rather than sourced. The reference sheet is photographs of a rug,
 * glass mosaic, azulejo tile and lace, torn along an organic edge — but shipping
 * four large photos to decorate a margin is a lot of bytes for something nobody
 * looks at directly, and they'd fight the actual photographs on the page. These
 * are SVG patterns at a few hundred bytes each, tuned to sit *under* content.
 *
 * The torn edge is the important part: a straight-edged patch reads as a UI
 * panel, a ragged one reads as paper. `tornEdge` builds that boundary from
 * alternating cubic curves with a seeded wobble, so no two corners match.
 */

/** Outer corner the patch is anchored to. */
export type Corner = 'tl' | 'tr' | 'bl' | 'br';

/**
 * A ragged boundary across a 100×100 box, running from `start` to `end` along
 * the diagonal side. Deterministic per seed so it doesn't change between renders.
 */
function tornEdge(seed: number): string {
  const wobble = (i: number) => ((seed * (i + 3) * 7919) % 17) - 8;
  const steps = 7;
  let d = `M 100 0`;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = 100 - t * 100 + wobble(i);
    const y = t * 100 + wobble(i + 5) * 0.6;
    const cx = 100 - (t - 0.5 / steps) * 100 + wobble(i + 2) * 1.6;
    const cy = (t - 0.5 / steps) * 100 + wobble(i + 7);
    d += ` Q ${cx} ${cy} ${x} ${y}`;
  }
  return `${d} L 0 100 L 0 0 Z`;
}

function Mosaic({ id, hue }: { id: string; hue: 'green' | 'pink' }) {
  const from = hue === 'green' ? '#2f8f6d' : '#d59ec0';
  const to = hue === 'green' ? '#7fd4b0' : '#f0cfe0';
  return (
    <>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="55%" stopColor={to} />
          <stop offset="100%" stopColor={from} />
        </linearGradient>
        {/* One tile, repeated — the grout gap is what makes it read as mosaic. */}
        <pattern id={`${id}-p`} width="7" height="7" patternUnits="userSpaceOnUse">
          <rect width="7" height="7" fill={`url(#${id}-g)`} />
          <rect width="6" height="6" x="0.5" y="0.5" rx="0.6" fill="#fff" opacity="0.22" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-g)`} />
      <rect width="100" height="100" fill={`url(#${id}-p)`} />
    </>
  );
}

function Azulejo({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-p`} width="25" height="25" patternUnits="userSpaceOnUse">
          <rect width="25" height="25" fill="#f2efe4" />
          <g fill="none" stroke="#2f4d86" strokeWidth="1.4">
            <rect x="1" y="1" width="23" height="23" />
            <circle cx="12.5" cy="12.5" r="5.5" />
            {[0, 90, 180, 270].map((a) => (
              <path
                key={a}
                d="M12.5 4 C15 8 15 10 12.5 12.5 C10 10 10 8 12.5 4 Z"
                transform={`rotate(${a} 12.5 12.5)`}
                fill="#3a5f9e"
                stroke="none"
              />
            ))}
          </g>
          <circle cx="12.5" cy="12.5" r="1.8" fill="#2f4d86" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-p)`} />
    </>
  );
}

function Lace({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-p`} width="20" height="20" patternUnits="userSpaceOnUse">
          {/* net */}
          <g stroke="#a8324a" strokeWidth="0.4" opacity="0.55">
            <path d="M0 10 H20 M10 0 V20 M0 0 L20 20 M20 0 L0 20" />
          </g>
          {/* flower */}
          <g stroke="#a8324a" strokeWidth="1.1" fill="none">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse
                key={a}
                cx="10"
                cy="4.6"
                rx="2.6"
                ry="4.2"
                transform={`rotate(${a} 10 10)`}
              />
            ))}
            <circle cx="10" cy="10" r="1.5" />
          </g>
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-p)`} />
    </>
  );
}

function Rug({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-p`} width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#8d2b2b" />
          <g stroke="#e6c79a" strokeWidth="1" fill="none">
            <path d="M10 2 L18 10 L10 18 L2 10 Z" />
            <path d="M10 6 L14 10 L10 14 L6 10 Z" fill="#1d3461" stroke="none" />
            <circle cx="10" cy="10" r="1.4" fill="#e6c79a" stroke="none" />
          </g>
          <path d="M0 0 H20 M0 20 H20" stroke="#1d3461" strokeWidth="1.6" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-p)`} />
    </>
  );
}

const ROTATION: Record<Corner, number> = { tl: 180, tr: 270, bl: 90, br: 0 };

interface Props {
  kind: TextureKind;
  corner: Corner;
  seed?: number;
  className?: string;
}

export default function ScrapTexture({ kind, corner, seed = 4, className = '' }: Props) {
  const id = `tex-${kind}-${corner}-${seed}`;

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      focusable="false"
      preserveAspectRatio="none"
      className={className}
      style={{ rotate: `${ROTATION[corner]}deg` }}
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={tornEdge(seed)} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        {kind === 'mosaic-green' && <Mosaic id={id} hue="green" />}
        {kind === 'mosaic-pink' && <Mosaic id={id} hue="pink" />}
        {kind === 'azulejo' && <Azulejo id={id} />}
        {kind === 'lace' && <Lace id={id} />}
        {kind === 'rug' && <Rug id={id} />}
      </g>
    </svg>
  );
}
