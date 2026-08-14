import type { WorkIconName } from '@/lib/types';

/**
 * Small line icons that sit inside the work page's inline chips.
 *
 * Drawn rather than emoji: emoji render differently on every platform and at a
 * different weight to the text around them, which is exactly what you don't want
 * from something sitting mid-sentence. These are 1.5px strokes on a 24px grid,
 * sized in `em` so they scale with the type and inherit the chip's colour.
 *
 * Add one by adding a path here and a name to `WorkIconName`.
 */

const PATHS: Record<WorkIconName, React.ReactNode> = {
  // mortarboard
  school: <path d="M2 8l10-4 10 4-10 4L2 8zm4 3v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />,
  plane: <path d="M2 13l20-7-6 15-3-6-6-2z" />,
  // barre + a leg line, for dance
  dance: <path d="M4 4v16M4 8h6m2 12l3-7 4-2m-4 2l-2-5 3-3" />,
  // bar chart
  chart: <path d="M4 20V10m5 10V4m5 16v-7m5 7V8" />,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />,
  search: <path d="M11 18a7 7 0 100-14 7 7 0 000 14zm5.5-1.5L21 21" />,
  heart: <path d="M12 20s-7-4.4-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.6-7 9-7 9z" />,
  trophy: <path d="M7 4h10v5a5 5 0 01-10 0V4zM5 5h2v3a2 2 0 01-2-2V5zm14 0h-2v3a2 2 0 002-2V5zM9 20h6m-3-4v4" />,
  // awning + counter
  store: <path d="M3 8l1.5-4h15L21 8M3 8h18M3 8v12h18V8M8 20v-6h5v6" />,
  code: <path d="M9 7l-5 5 5 5m6-10l5 5-5 5" />,
  globe: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zm0-18c-3 3.5-3 14.5 0 18M3.5 9h17M3.5 15h17" />,
  run: <path d="M13 4.5a1.2 1.2 0 100-.1M9 21l3-5-2.5-3 1-5m0 0L8 10l-2 1m4.5-3L14 10l1 3 3 1" />,
  // chef's toque
  chef: <path d="M7 13a3.5 3.5 0 01.4-6.9 4 4 0 017.2-1.6 4 4 0 013.9 2.4A3.5 3.5 0 0117 13v0m-10 0v5h10v-5m-10 3h10" />,
  // pine + hill, for outdoors
  nature: <path d="M12 3l4 6h-2.5l3 5H8.5l3-5H9zm0 11v7M4 21c2-3 4-4.5 8-4.5s6 1.5 8 4.5" />,
};

interface Props {
  name: WorkIconName;
  className?: string;
}

export default function WorkIcon({ name, className = '' }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block h-[1.05em] w-[1.05em] shrink-0 align-[-0.15em] ${className}`}
    >
      {PATHS[name]}
    </svg>
  );
}
