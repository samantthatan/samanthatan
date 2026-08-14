import type { DeviceTier } from './useDeviceTier';

export type ChromeVariant = 'hero' | 'tile' | 'transition';

export interface ChromeSettings {
  numBalls: number;
  maxSteps: number;
  aberration: boolean;
  /** Metaball wander extent in world units, per axis. */
  spread: [number, number, number];
  baseRadius: number;
  /** Idle drift speed multiplier. */
  speed: number;
  /** smooth-min radius — higher is gooier. */
  blend: number;
  /** How hard the cursor drags the leading metaball around. */
  pointerPull: number;
  opacity: number;
  tint: [number, number, number];
  /** Max device pixel ratio for this variant's canvas. */
  dpr: [number, number];
}

const HERO: ChromeSettings = {
  numBalls: 7,
  maxSteps: 72,
  aberration: true,
  // Tight cluster + small radii + a gooey blend gives connected tendrils rather
  // than one fused kidney bean. Tuned by eye against the pink chrome reference.
  spread: [1.25, 0.8, 0.6],
  baseRadius: 0.26,
  speed: 1,
  blend: 0.44,
  pointerPull: 1,
  opacity: 1,
  tint: [1.0, 0.62, 0.78],
  dpr: [1, 1.75],
};

const TILE: ChromeSettings = {
  numBalls: 4,
  maxSteps: 48,
  aberration: true,
  spread: [0.7, 0.7, 0.45],
  baseRadius: 0.34,
  speed: 1.5,
  blend: 0.5,
  pointerPull: 1.35,
  opacity: 0.95,
  tint: [1.0, 0.66, 0.82],
  dpr: [1, 1.5],
};

const TRANSITION: ChromeSettings = {
  numBalls: 6,
  maxSteps: 56,
  aberration: true,
  spread: [1.4, 0.95, 0.55],
  baseRadius: 0.42,
  speed: 2.2,
  blend: 0.62,
  pointerPull: 0.4,
  opacity: 1,
  tint: [1.0, 0.64, 0.80],
  dpr: [1, 1.5],
};

const BY_VARIANT: Record<ChromeVariant, ChromeSettings> = {
  hero: HERO,
  tile: TILE,
  transition: TRANSITION,
};

/** Trims ball count, march steps and pixel ratio on weaker hardware. */
export function settingsFor(variant: ChromeVariant, tier: DeviceTier): ChromeSettings {
  const base = BY_VARIANT[variant];
  if (tier !== 'lite') return base;

  return {
    ...base,
    numBalls: Math.max(3, base.numBalls - 3),
    maxSteps: Math.round(base.maxSteps * 0.55),
    aberration: false,
    dpr: [1, 1.25],
  };
}
