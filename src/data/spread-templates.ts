import type { SpreadSlot } from '@/lib/types';

/**
 * Hand-composed magazine spreads, one per photo count.
 *
 * ── WHY TEMPLATES AND NOT AN ALGORITHM ───────────────────────────────────────
 * A scattered layout only reads as designed if the overlaps look deliberate. A
 * seeded-random scatter produces a different composition per gallery and about
 * one in three lands badly — two big prints colliding, or a hole in the middle.
 * Four fixed compositions applied to twelve galleries is duller in principle and
 * much better in practice.
 *
 * ── HOW TO READ A SLOT ───────────────────────────────────────────────────────
 * `x` and `w` are % of the canvas width, `y` is % of its height. The canvas is a
 * fixed SPREAD_ASPECT box, so a slot's rendered height as a % of that box is:
 *
 *     h% = w * SPREAD_ASPECT / aspect
 *
 * Every slot fixes its own crop `aspect`, so photos are cover-fitted into it.
 * That's the trade: some cropping, in exchange for overlaps that stay exactly
 * where they were put regardless of which photo lands in the slot.
 *
 * To retune: nudge `x`/`y`/`w`, keep neighbours overlapping by roughly 2–6% so
 * the cluster holds together, and keep one clear "hero" per spread.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Canvas width ÷ height. Wide, like a magazine spread across two pages. */
export const SPREAD_ASPECT = 1.45;

const FOUR: SpreadSlot[] = [
  { x: 1, y: 4, w: 36, aspect: 1.4, rotate: -2, z: 3 },
  { x: 30, y: 34, w: 30, aspect: 0.78, rotate: 2.5, z: 6 },
  { x: 56, y: 2, w: 33, aspect: 0.82, rotate: -1.5, z: 2 },
  { x: 2, y: 52, w: 40, aspect: 1.5, rotate: 1.4, z: 4 },
];

const FIVE: SpreadSlot[] = [
  { x: 1, y: 6, w: 31, aspect: 1.42, rotate: -2.4, z: 2 },
  { x: 26, y: 30, w: 27, aspect: 0.74, rotate: 1.8, z: 6 },
  { x: 40, y: 2, w: 34, aspect: 1.45, rotate: -1.2, z: 3 },
  { x: 68, y: 26, w: 30, aspect: 0.72, rotate: 2, z: 4 },
  { x: 1, y: 50, w: 30, aspect: 1.1, rotate: 2.6, z: 5 },
];

const SIX: SpreadSlot[] = [
  { x: 1, y: 4, w: 21, aspect: 1.32, rotate: -3, z: 4 },
  { x: 1, y: 28, w: 30, aspect: 1.45, rotate: 1.5, z: 2 },
  { x: 24, y: 2, w: 24, aspect: 0.72, rotate: -1.8, z: 6 },
  { x: 1, y: 58, w: 32, aspect: 1.2, rotate: 2.4, z: 5 },
  { x: 52, y: 1, w: 40, aspect: 1.42, rotate: -1.4, z: 2 },
  { x: 42, y: 38, w: 42, aspect: 1.35, rotate: 2.1, z: 3 },
];

const SEVEN: SpreadSlot[] = [
  { x: 1, y: 4, w: 19, aspect: 1.3, rotate: -3.2, z: 5 },
  { x: 1, y: 26, w: 28, aspect: 1.5, rotate: 1.4, z: 2 },
  { x: 21, y: 2, w: 22, aspect: 0.7, rotate: -2, z: 6 },
  { x: 1, y: 56, w: 29, aspect: 1.15, rotate: 2.6, z: 4 },
  { x: 44, y: 1, w: 32, aspect: 1.45, rotate: -1.3, z: 2 },
  { x: 32, y: 44, w: 36, aspect: 1.3, rotate: 2.1, z: 3 },
  { x: 70, y: 28, w: 29, aspect: 0.74, rotate: -2.4, z: 5 },
];

const BY_COUNT: Record<number, SpreadSlot[]> = {
  4: FOUR,
  5: FIVE,
  6: SIX,
  7: SEVEN,
};

/**
 * Slots for `count` photos.
 *
 * Counts outside 4–7 fall back to the nearest template and, if there are more
 * photos than slots, the extras are placed on a second pass down the page rather
 * than dropped — see `TripSpread`.
 */
export function slotsFor(count: number): SpreadSlot[] {
  if (BY_COUNT[count]) return BY_COUNT[count];
  if (count < 4) return FOUR.slice(0, Math.max(count, 1));
  return SEVEN;
}
