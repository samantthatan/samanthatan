import { Fragment } from 'react';

import type { WorkIconName } from '@/lib/types';

import WorkIcon from './WorkIcon';

/**
 * Renders the two inline markers used by the work copy.
 *
 *   [[chip]]            a bordered inline label — companies, roles, named things
 *   [[chip|school]]     the same, with a small icon in front of it
 *   ((muted))           a lighter aside — dates, figures, parentheticals
 *
 * A tiny syntax rather than JSX in the data file, so the copy stays editable by
 * someone who doesn't want to touch components — which is the whole reason the
 * prose lives in `work.ts` in the first place.
 *
 * Anything unmatched falls through as plain text, so a stray bracket is inert
 * rather than a crash. An unknown icon name renders the chip without an icon,
 * which is the same principle: a typo in the copy shouldn't blank the page.
 */

// Split on either marker, keeping the delimiters so we can tell which is which.
const TOKEN = /(\[\[[^\]]+\]\]|\(\([^)]+\)\))/g;

const ICONS = new Set<string>([
  'school', 'plane', 'dance', 'chart', 'spark', 'search',
  'heart', 'trophy', 'store', 'code', 'globe', 'run', 'chef', 'nature',
]);

/**
 * Real brand marks, in `public/images/logos/`. Where an organisation has one it
 * beats a generic icon — a reader recognises the Northeastern N faster than they
 * parse a mortarboard. Everything else falls back to the drawn icon set.
 */
const LOGOS = new Set<string>([
  'northeastern', 'nulondon', 'morse', 'hubspot', 'deca',
  'akpsi', 'bcz', 'python', 'aws', 'tableau', 'canva',
]);

export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          const [label, mark] = part.slice(2, -2).split('|');
          const key = mark?.trim() ?? '';
          const logo = LOGOS.has(key) ? key : null;
          const named = !logo && ICONS.has(key) ? (key as WorkIconName) : null;
          return (
            <span
              key={i}
              className="mx-[1px] inline-flex items-center gap-1.5 whitespace-nowrap rounded-[5px] border border-[var(--paper-edge)] bg-white/70 px-1.5 py-0.5 text-ink-900 shadow-[0_1px_0_rgba(0,0,0,0.03)]"
            >
              {logo && (
                // eslint-disable-next-line @next/next/no-img-element -- tiny fixed-size mark
                <img
                  src={`/images/logos/${logo}.png`}
                  alt=""
                  aria-hidden
                  width={16}
                  height={16}
                  className="h-[1.15em] w-[1.15em] shrink-0 rounded-[3px] object-contain"
                />
              )}
              {named && <WorkIcon name={named} className="text-blush" />}
              {label}
            </span>
          );
        }
        if (part.startsWith('((') && part.endsWith('))')) {
          return (
            <span key={i} className="text-chrome-lo">
              {part.slice(2, -2)}
            </span>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
