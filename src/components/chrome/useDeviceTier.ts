'use client';

import { useEffect, useState } from 'react';

export type DeviceTier = 'unknown' | 'full' | 'lite' | 'static';

/**
 * Decides how much 3D a visitor gets.
 *
 *  full   — desktop-ish, discrete-GPU-ish: marching-cubes metaballs + transmission
 *  lite   — mobile / low core count: fewer metaballs, coarse grid, cheap material
 *  static — reduced-motion preference or no WebGL: the pre-rendered chrome image
 *
 * Runs client-side only; SSR renders the static fallback and upgrades on mount,
 * which is also what keeps the canvas out of the server bundle.
 */
export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>('unknown');

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setTier('static');
      return;
    }

    if (!hasWebGL()) {
      setTier('static');
      return;
    }

    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const narrow = window.innerWidth < 900;
    const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4;
    const lowMemory =
      typeof (navigator as Navigator & { deviceMemory?: number }).deviceMemory === 'number' &&
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory! <= 4;

    setTier(coarsePointer || narrow || fewCores || lowMemory ? 'lite' : 'full');
  }, []);

  return tier;
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2') ??
        canvas.getContext('webgl') ??
        canvas.getContext('experimental-webgl'),
    );
  } catch {
    return false;
  }
}
