'use client';

import { useTexture } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Group, MathUtils, ShaderMaterial, Texture } from 'three';

import type { FilmPhoto } from '@/lib/types';

import { lensFragmentShader, lensVertexShader } from './filmLensShader';

interface Props {
  photos: FilmPhoto[];
  index: number;
  /** Fires when the shutter is fully closed — the moment to count the advance. */
  onShutterPeak?: () => void;
}

/** Closed-then-open timing for one advance, in seconds. */
const CLOSE_S = 0.17;
const OPEN_S = 0.26;

function Lens({ photos, index, onShutterPeak }: Props) {
  const textures = useTexture(photos.map((photo) => photo.src)) as Texture[];
  const materialRef = useRef<ShaderMaterial>(null);

  // Which texture is actually on screen. Lags `index` until the blades shut.
  const shown = useRef(index);
  const phase = useRef<'idle' | 'closing' | 'opening'>('idle');
  const shutter = useRef(0);
  const pending = useRef<number | null>(null);

  const uniforms = useMemo(
    () => ({
      uTex: { value: null as Texture | null },
      uTexAspect: { value: 1 },
      uShutter: { value: 0 },
      uTime: { value: 0 },
      uGrain: { value: 0.085 },
      uVignette: { value: 0.55 },
    }),
    [],
  );

  const applyTexture = (i: number) => {
    const texture = textures[i];
    if (!texture) return;
    uniforms.uTex.value = texture;
    const image = texture.image as { width?: number; height?: number } | undefined;
    if (image?.width && image?.height) {
      uniforms.uTexAspect.value = image.width / image.height;
    }
  };

  // First paint.
  useEffect(() => {
    applyTexture(shown.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [textures]);

  // Requested photo changed → run the shutter.
  useEffect(() => {
    if (index === shown.current) return;
    pending.current = index;
    phase.current = 'closing';
  }, [index]);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    uniforms.uTime.value += dt;

    if (phase.current === 'closing') {
      shutter.current = Math.min(1, shutter.current + dt / CLOSE_S);
      if (shutter.current >= 1) {
        if (pending.current !== null) {
          shown.current = pending.current;
          applyTexture(shown.current);
          pending.current = null;
          onShutterPeak?.();
        }
        phase.current = 'opening';
      }
    } else if (phase.current === 'opening') {
      shutter.current = Math.max(0, shutter.current - dt / OPEN_S);
      if (shutter.current <= 0) phase.current = 'idle';
    }

    uniforms.uShutter.value = shutter.current;
  });

  return (
    <mesh position={[0, 0, 1.075]}>
      <circleGeometry args={[0.62, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={lensVertexShader}
        fragmentShader={lensFragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

/** Stylised 35mm SLR built from primitives — no external model to download. */
function CameraBody({ photos, index, onShutterPeak }: Props) {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 1 / 30);
    // Subtle parallax toward the cursor, plus an idle sway.
    const targetY = state.pointer.x * 0.34 + Math.sin(state.clock.elapsedTime * 0.25) * 0.05;
    const targetX = -state.pointer.y * 0.2 + 0.04;
    group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, targetY, 1 - Math.pow(0.02, dt));
    group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, targetX, 1 - Math.pow(0.02, dt));
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.045;
  });

  return (
    <group ref={group}>
      {/* Body */}
      <mesh castShadow>
        <boxGeometry args={[3.05, 1.85, 1.0]} />
        <meshStandardMaterial color="#14151a" metalness={0.5} roughness={0.55} />
      </mesh>

      {/* Leatherette panels either side of the lens */}
      <mesh position={[-1.12, -0.12, 0.505]}>
        <boxGeometry args={[0.72, 1.3, 0.02]} />
        <meshStandardMaterial color="#0b0c0f" metalness={0.1} roughness={0.95} />
      </mesh>
      <mesh position={[1.12, -0.12, 0.505]}>
        <boxGeometry args={[0.72, 1.3, 0.02]} />
        <meshStandardMaterial color="#0b0c0f" metalness={0.1} roughness={0.95} />
      </mesh>

      {/* Chrome top plate */}
      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[3.08, 0.2, 1.02]} />
        <meshStandardMaterial color="#d3d6dc" metalness={1} roughness={0.16} />
      </mesh>

      {/* Pentaprism hump + eyepiece */}
      <mesh position={[0, 1.28, 0.02]}>
        <boxGeometry args={[0.95, 0.42, 0.82]} />
        <meshStandardMaterial color="#c9ccd3" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.26, -0.44]}>
        <boxGeometry args={[0.52, 0.3, 0.08]} />
        <meshStandardMaterial color="#07080a" metalness={0.2} roughness={0.9} />
      </mesh>

      {/* Shutter release, film advance lever, rewind knob */}
      <mesh position={[1.02, 1.16, 0.16]}>
        <cylinderGeometry args={[0.13, 0.14, 0.12, 24]} />
        <meshStandardMaterial color="#e6e8ec" metalness={1} roughness={0.14} />
      </mesh>
      <mesh position={[1.28, 1.12, -0.1]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.06, 0.5, 0.14]} />
        <meshStandardMaterial color="#cdd0d6" metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[-1.14, 1.18, -0.02]}>
        <cylinderGeometry args={[0.22, 0.22, 0.14, 28]} />
        <meshStandardMaterial color="#d0d3d9" metalness={1} roughness={0.24} />
      </mesh>

      {/* Lens barrel: two stacked rings so it reads as a focus + aperture ring */}
      <mesh position={[0, 0, 0.72]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.86, 0.44, 56]} />
        <meshStandardMaterial color="#1a1b20" metalness={0.75} roughness={0.34} />
      </mesh>
      <mesh position={[0, 0, 0.98]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.76, 0.8, 0.16, 56]} />
        <meshStandardMaterial color="#2a2c33" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Chrome front ring around the glass */}
      <mesh position={[0, 0, 1.06]}>
        <torusGeometry args={[0.66, 0.055, 20, 64]} />
        <meshStandardMaterial color="#e9ebee" metalness={1} roughness={0.12} />
      </mesh>

      {/* The photo, seen through the lens */}
      <Lens photos={photos} index={index} onShutterPeak={onShutterPeak} />
    </group>
  );
}

export default function CameraCanvas({ photos, index, onShutterPeak }: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.25, 5.4], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 6]} intensity={2.1} />
      <directionalLight position={[-5, 2, 3]} intensity={0.8} color="#cfd8ff" />
      <spotLight position={[0, 5, 4]} angle={0.6} penumbra={1} intensity={2.4} />
      {/* useTexture suspends while the photos decode. */}
      <Suspense fallback={null}>
        <CameraBody photos={photos} index={index} onShutterPeak={onShutterPeak} />
      </Suspense>
    </Canvas>
  );
}
