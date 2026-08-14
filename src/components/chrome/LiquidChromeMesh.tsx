'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { MathUtils, ShaderMaterial, Vector2, Vector3, Vector4 } from 'three';

import { sharedNoise } from '@/lib/noise';
import {
  WORLD_HALF_EXTENT,
  buildFragmentShader,
  vertexShader,
} from './liquidChromeShader';
import type { ChromeSettings } from './variants';

interface Props {
  settings: ChromeSettings;
  /** Extra kick to the ripple/blend, e.g. while a collage object is hovered. */
  excitement?: number;
}

/**
 * Owns the fullscreen raymarch quad and the per-frame uniform updates: metaball
 * centres from the simplex field, pointer-follow for the leading ball, and a
 * ripple amplitude driven by pointer velocity.
 *
 * Pointer position is read off `window` rather than R3F's own pointer state, so
 * the canvas can stay `pointer-events: none` and never swallow clicks on the
 * collage underneath it.
 */
export default function LiquidChromeMesh({ settings, excitement = 0 }: Props) {
  const { viewport, size, gl } = useThree();

  const materialRef = useRef<ShaderMaterial>(null);

  // Smoothed pointer in NDC (-1..1) relative to this canvas, plus velocity.
  const pointer = useRef(new Vector2(0, 0));
  const pointerTarget = useRef(new Vector2(0, 0));
  const pointerSpeed = useRef(0);
  const ripple = useRef(0);

  const fragmentShader = useMemo(
    () =>
      buildFragmentShader({
        numBalls: settings.numBalls,
        maxSteps: settings.maxSteps,
        aberration: settings.aberration,
      }),
    [settings.numBalls, settings.maxSteps, settings.aberration],
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uRipple: { value: 0 },
      uBlend: { value: settings.blend },
      uOpacity: { value: settings.opacity },
      uPointer: { value: new Vector2(0, 0) },
      uTint: { value: new Vector3(...settings.tint) },
      uBalls: {
        value: Array.from(
          { length: settings.numBalls },
          () => new Vector4(0, 0, 0, settings.baseRadius),
        ),
      },
    }),
    // Rebuilt alongside the shader when the ball count changes.
    [settings.numBalls, settings.blend, settings.opacity, settings.baseRadius, settings.tint],
  );

  useEffect(() => {
    uniforms.uAspect.value = size.width / Math.max(size.height, 1);
  }, [size.width, size.height, uniforms]);

  useEffect(() => {
    const canvas = gl.domElement;

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);

      const prev = pointerTarget.current;
      pointerSpeed.current = Math.hypot(nx - prev.x, ny - prev.y);
      prev.set(nx, ny);
    };

    // Listen on the window: the canvas itself is click-through.
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [gl]);

  useFrame((_state, delta) => {
    // Guard against tab-switch delta spikes.
    const dt = Math.min(delta, 1 / 30);
    const material = materialRef.current;
    if (!material) return;

    const time = (uniforms.uTime.value += dt * settings.speed);

    // Ease the pointer, then decay the ripple it kicked up.
    pointer.current.lerp(pointerTarget.current, 1 - Math.pow(0.001, dt));
    uniforms.uPointer.value.copy(pointer.current);

    const kick = Math.min(1, pointerSpeed.current * 14) + excitement;
    ripple.current = MathUtils.lerp(
      ripple.current,
      Math.min(1.6, kick),
      1 - Math.pow(0.02, dt),
    );
    pointerSpeed.current *= 0.86;
    uniforms.uRipple.value = ripple.current;

    // Hovering thickens the merges a little — the "morphs into liquid chrome"
    // moment on the collage objects.
    uniforms.uBlend.value = MathUtils.lerp(
      uniforms.uBlend.value,
      settings.blend * (1 + 0.35 * Math.min(1, excitement)),
      1 - Math.pow(0.05, dt),
    );

    const aspect = uniforms.uAspect.value;
    const pointerWorld = {
      x: pointer.current.x * WORLD_HALF_EXTENT * aspect,
      y: pointer.current.y * WORLD_HALF_EXTENT,
    };

    const balls = uniforms.uBalls.value;
    const [sx, sy, sz] = settings.spread;

    for (let i = 0; i < balls.length; i++) {
      const ball = balls[i];

      if (i === 0) {
        // Leading ball chases the cursor — this is the raycast-free equivalent
        // of pointer → surface displacement.
        const pull = settings.pointerPull;
        ball.x = MathUtils.lerp(ball.x, pointerWorld.x * pull, 1 - Math.pow(0.006, dt));
        ball.y = MathUtils.lerp(ball.y, pointerWorld.y * pull, 1 - Math.pow(0.006, dt));
        ball.z = Math.sin(time * 0.7) * 0.18;
        ball.w = settings.baseRadius * (1.12 + 0.06 * Math.sin(time * 2.3));
        continue;
      }

      const seed = i * 4.73;
      // Idle breathing: each centre walks its own slice of the noise field.
      const nx = sharedNoise.noise3D(time * 0.16 + seed, seed * 0.31, 0.0);
      const ny = sharedNoise.noise3D(seed * 0.77, time * 0.14 + seed, 3.11);
      const nz = sharedNoise.noise3D(seed + 7.7, 1.9, time * 0.12);
      const nr = sharedNoise.noise3D(time * 0.29 + seed, 1.73, 2.31);

      // Everything drifts gently toward the cursor as well, so the whole mass
      // leans rather than only the lead lobe reacting.
      const lean = 0.22 * settings.pointerPull;
      ball.x = nx * sx + pointerWorld.x * lean;
      ball.y = ny * sy + pointerWorld.y * lean;
      ball.z = nz * sz;
      ball.w = settings.baseRadius * (1 + 0.18 * nr);
    }
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        key={fragmentShader}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
