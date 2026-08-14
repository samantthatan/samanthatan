import type { WorkStickerKind } from '@/lib/types';

/**
 * Scrapbook cut-outs scattered in the work page's margins.
 *
 * Drawn from the mood boards: the London set (routemaster, phone box, Union
 * Jack, Big Ben), the ballet/disco set (pointe shoes, disco ball, bow, Eiffel
 * Tower, champagne, vinyl) and the desk set (laptop, journal, camera), plus the
 * red and chrome stars that hold all three together.
 *
 * These are colour illustrations rather than the line icons in `WorkIcon` — they
 * sit in the margin as decoration, not inside a sentence, so they can be louder.
 * All are `aria-hidden` and inert: nothing here carries meaning.
 */

const SHAPES: Record<WorkStickerKind, React.ReactNode> = {
  // Routemaster, front three-quarter
  bus: (
    <g>
      <rect x="14" y="16" width="72" height="66" rx="8" fill="#b4232b" />
      <rect x="20" y="22" width="60" height="20" rx="3" fill="#dfe7ee" />
      <rect x="20" y="48" width="26" height="18" rx="2" fill="#dfe7ee" />
      <rect x="54" y="48" width="26" height="18" rx="2" fill="#dfe7ee" />
      <rect x="24" y="26" width="52" height="6" rx="2" fill="#8e1a20" />
      <circle cx="32" cy="84" r="7" fill="#26262b" />
      <circle cx="68" cy="84" r="7" fill="#26262b" />
      <circle cx="32" cy="84" r="2.6" fill="#9aa0a8" />
      <circle cx="68" cy="84" r="2.6" fill="#9aa0a8" />
    </g>
  ),
  // K6 telephone box
  phonebox: (
    <g>
      <rect x="24" y="10" width="52" height="80" rx="5" fill="#a81f26" />
      <rect x="30" y="24" width="40" height="52" rx="2" fill="#2f3a3f" />
      {[0, 1, 2].map((c) =>
        [0, 1, 2, 3].map((r) => (
          <rect
            key={`${c}-${r}`}
            x={32 + c * 13}
            y={26 + r * 13}
            width="10"
            height="10"
            rx="1"
            fill="#cfd8dc"
          />
        )),
      )}
      <rect x="24" y="10" width="52" height="10" rx="3" fill="#8e1a20" />
      <rect x="34" y="12" width="32" height="5" rx="2" fill="#e8c76a" />
    </g>
  ),
  unionjack: (
    <g>
      <rect x="8" y="26" width="84" height="50" rx="3" fill="#1d2b57" />
      <path d="M8 26l84 50M92 26L8 76" stroke="#f2f2f2" strokeWidth="11" />
      <path d="M8 26l84 50M92 26L8 76" stroke="#b4232b" strokeWidth="5" />
      <path d="M50 26v50M8 51h84" stroke="#f2f2f2" strokeWidth="17" />
      <path d="M50 26v50M8 51h84" stroke="#b4232b" strokeWidth="9" />
    </g>
  ),
  bigben: (
    <g>
      <rect x="38" y="30" width="24" height="60" fill="#c8b48c" />
      <rect x="35" y="24" width="30" height="8" fill="#b39f79" />
      <circle cx="50" cy="42" r="9" fill="#f4efe2" stroke="#8d7c5b" strokeWidth="2" />
      <path d="M50 42v-5m0 5l3.5 2.5" stroke="#2b2b2b" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M50 6l10 18H40z" fill="#b39f79" />
      {[56, 66, 76].map((y) => (
        <rect key={y} x="41" y={y} width="18" height="7" rx="1" fill="#a08d68" />
      ))}
    </g>
  ),
  // Pointe shoes, crossed, with ribbon
  pointe: (
    <g>
      <path d="M40 44c-6 10-8 22-4 30 4 7 13 8 17 2 4-7 3-20-1-30-3-7-9-8-12-2z" fill="#f2c3cd" />
      <path d="M58 40c-5 11-6 23-1 31 4 7 13 7 16 1 4-8 2-21-3-30-3-7-9-8-12-2z" fill="#e9adba" />
      <path d="M44 76c5 4 12 4 17 0" stroke="#d38fa0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M46 44c-6-12-14-18-22-16 6 4 10 10 12 18M62 40c-2-13-8-21-16-22 5 6 7 13 7 22"
        stroke="#eda9b8" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
  disco: (
    <g>
      <circle cx="50" cy="54" r="32" fill="#b9bec6" />
      {[-24, -12, 0, 12, 24].map((dy) =>
        [-24, -12, 0, 12, 24].map((dx) => (
          <rect
            key={`${dx}-${dy}`}
            x={50 + dx - 5}
            y={54 + dy - 5}
            width="10"
            height="10"
            fill={(dx + dy) % 24 === 0 ? '#e6eaef' : '#8f959d'}
            opacity={Math.hypot(dx, dy) > 30 ? 0 : 1}
          />
        )),
      )}
      <circle cx="50" cy="54" r="32" fill="none" stroke="#7d838b" strokeWidth="2" />
      <path d="M50 22V8" stroke="#9aa0a8" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  eiffel: (
    <g stroke="#eda9b8" strokeWidth="3" fill="none" strokeLinecap="round">
      <path d="M50 8v14M38 92c4-30 8-48 12-70 4 22 8 40 12 70" />
      <path d="M30 92c6-8 12-12 20-12s14 4 20 12" />
      <path d="M41 46h18M37 64h26" />
    </g>
  ),
  champagne: (
    <g>
      <path d="M38 18h24l-3 22a9 9 0 01-18 0z" fill="#f6f1dd" />
      <path d="M38 18h24l-1 8H39z" fill="#eadfae" />
      <path d="M50 49v28M42 79h16" stroke="#c9c3ad" strokeWidth="3" strokeLinecap="round" />
      <circle cx="47" cy="30" r="1.6" fill="#fff" />
      <circle cx="53" cy="35" r="1.2" fill="#fff" />
    </g>
  ),
  vinyl: (
    <g>
      <circle cx="50" cy="50" r="36" fill="#1b1b1e" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#34343a" strokeWidth="1" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="#34343a" strokeWidth="1" />
      <circle cx="50" cy="50" r="18" fill="none" stroke="#34343a" strokeWidth="1" />
      <circle cx="50" cy="50" r="11" fill="#e8e4d8" />
      <circle cx="50" cy="50" r="2.4" fill="#1b1b1e" />
    </g>
  ),
  laptop: (
    <g>
      <rect x="22" y="22" width="56" height="38" rx="3" fill="#3a3f45" />
      <rect x="26" y="26" width="48" height="30" rx="2" fill="#cfd6dd" />
      <path d="M14 62h72l6 10H8z" fill="#9aa1a9" />
      <rect x="42" y="65" width="16" height="3" rx="1.5" fill="#767d85" />
    </g>
  ),
  journal: (
    <g>
      <path d="M14 22h34v58H14z" fill="#f4efe2" stroke="#ded7c4" strokeWidth="1.5" />
      <path d="M52 22h34v58H52z" fill="#faf7ee" stroke="#ded7c4" strokeWidth="1.5" />
      <path d="M48 20h4v62h-4z" fill="#cdd8c4" />
      {[32, 42, 52, 62].map((y) => (
        <path key={y} d={`M20 ${y}h22M58 ${y}h22`} stroke="#c9c2ae" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <path d="M82 18v20l-5-4-5 4V18z" fill="#d98a94" />
    </g>
  ),
  camera: (
    <g>
      <rect x="16" y="32" width="68" height="42" rx="6" fill="#2c2f33" />
      <rect x="34" y="24" width="22" height="10" rx="3" fill="#2c2f33" />
      <circle cx="50" cy="53" r="16" fill="#4a4f56" />
      <circle cx="50" cy="53" r="10" fill="#1b1e21" />
      <circle cx="45" cy="48" r="3" fill="#7f8790" opacity="0.8" />
      <circle cx="73" cy="41" r="3" fill="#d98a94" />
    </g>
  ),
  star: (
    <path
      d="M50 10l11 26 28 2-21 18 6 28-24-15-24 15 6-28-21-18 28-2z"
      fill="#b4232b"
    />
  ),
  starChrome: (
    <path
      d="M50 10l11 26 28 2-21 18 6 28-24-15-24 15 6-28-21-18 28-2z"
      fill="#c3c8cf"
      stroke="#9aa0a8"
      strokeWidth="2"
    />
  ),
};

interface Props {
  kind: WorkStickerKind;
  className?: string;
}

export default function WorkSticker({ kind, className = '' }: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden focusable="false" className={className}>
      {SHAPES[kind]}
    </svg>
  );
}
