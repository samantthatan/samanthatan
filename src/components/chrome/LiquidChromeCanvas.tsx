'use client';

import { PerformanceMonitor } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useState } from 'react';

import LiquidChromeMesh from './LiquidChromeMesh';
import type { DeviceTier } from './useDeviceTier';
import { settingsFor, type ChromeVariant } from './variants';

interface Props {
  variant: ChromeVariant;
  tier: DeviceTier;
  excitement?: number;
  /** Off-screen canvases stop rendering entirely. */
  paused?: boolean;
}

/**
 * Client-only R3F canvas. Imported through next/dynamic with `ssr: false` so
 * three.js never reaches the server bundle or the initial HTML payload.
 */
export default function LiquidChromeCanvas({
  variant,
  tier,
  excitement = 0,
  paused = false,
}: Props) {
  const settings = settingsFor(variant, tier);
  const [dpr, setDpr] = useState(settings.dpr[1]);

  return (
    <Canvas
      // No scene lighting or shadow work happens here — the environment lives
      // inside the fragment shader — so the canvas stays cheap.
      frameloop={paused ? 'never' : 'always'}
      dpr={dpr}
      gl={{
        alpha: true,
        antialias: false, // silhouette is feathered in-shader instead
        powerPreference: 'high-performance',
        stencil: false,
      }}
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr((d) => Math.max(settings.dpr[0], d - 0.25))}
        onIncline={() => setDpr((d) => Math.min(settings.dpr[1], d + 0.25))}
      />
      <LiquidChromeMesh settings={settings} excitement={excitement} />
    </Canvas>
  );
}
