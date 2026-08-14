'use client';

import { motion, useSpring } from 'framer-motion';
import { useCallback, useRef, useState } from 'react';

import ChromeStage from '@/components/chrome/ChromeStage';
import type { GalleryTileData } from '@/lib/types';

import GalleryTile from './GalleryTile';

/**
 * Dark bento gallery (reference screenshot 3). Tiles vary in footprint and every
 * third one is nudged off the baseline so the grid crops and overlaps instead of
 * marching in even rows.
 *
 * The chrome accent is a single cursor-following canvas owned by the grid — one
 * WebGL context for the whole page, rather than one per tile.
 */
export default function GalleryGrid({ tiles }: { tiles: GalleryTileData[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  const x = useSpring(0, { stiffness: 180, damping: 26, mass: 0.6 });
  const y = useSpring(0, { stiffness: 180, damping: 26, mass: 0.6 });

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      x.set(event.clientX);
      y.set(event.clientY);
    },
    [x, y],
  );

  return (
    <div
      ref={containerRef}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setHovering(false)}
    >
      <div className="grid auto-rows-[54px] grid-cols-4 gap-3 sm:gap-4 lg:grid-cols-6">
        {tiles.map((tile, index) => (
          <GalleryTile
            key={tile.id}
            tile={tile}
            index={index}
            onHoverChange={setHovering}
          />
        ))}
      </div>

      {/* Cursor-follow chrome accent */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 lg:block"
        style={{ x, y }}
        animate={{ opacity: hovering ? 0.85 : 0, scale: hovering ? 1 : 0.7 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <ChromeStage
          variant="tile"
          excitement={hovering ? 0.8 : 0}
          className="h-full w-full mix-blend-screen"
        />
      </motion.div>
    </div>
  );
}
