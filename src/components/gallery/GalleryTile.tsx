'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

import type { GalleryTileData } from '@/lib/types';

/** Bento footprints. Literal strings so Tailwind's scanner keeps them. */
const SPAN_CLASS: Record<GalleryTileData['span'], string> = {
  sm: 'col-span-2 row-span-3',
  md: 'col-span-2 row-span-4',
  tall: 'col-span-2 row-span-6',
  wide: 'col-span-4 row-span-4',
  lg: 'col-span-4 row-span-6',
};

interface Props {
  tile: GalleryTileData;
  index: number;
  onHoverChange: (hovering: boolean) => void;
}

export default function GalleryTile({ tile, index, onHoverChange }: Props) {
  const [hovered, setHovered] = useState(false);

  // Break the baseline: every third tile rides a little high, every fourth low.
  const offset = index % 3 === 0 ? '-2.25rem' : index % 4 === 0 ? '1.5rem' : '0rem';

  return (
    <motion.figure
      className={`glossy-tile group ${SPAN_CLASS[tile.span]}`}
      style={{ marginTop: offset, zIndex: hovered ? 30 : 1 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => {
        setHovered(true);
        onHoverChange(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
        onHoverChange(false);
      }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ scale: hovered ? 1.06 : 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={tile.src}
          alt={tile.alt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 33vw"
          className="object-cover"
          style={{ objectPosition: tile.focus ?? 'center' }}
        />
      </motion.div>

      {/* Darken toward the bottom so captions stay legible on any photo. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />

      {tile.caption && (
        <motion.figcaption
          className="absolute inset-x-0 bottom-0 z-10 p-3 font-mono text-[11px] leading-snug text-chrome-hi sm:p-4"
          animate={{ opacity: hovered ? 1 : 0.72, y: hovered ? 0 : 4 }}
          transition={{ duration: 0.3 }}
        >
          {tile.caption}
        </motion.figcaption>
      )}
    </motion.figure>
  );
}
