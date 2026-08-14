'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import AlbumPreview from '@/components/ui/AlbumPreview';
import { useChromeTransition } from '@/components/ui/ChromeTransition';
import type { CollageItem } from '@/lib/types';

interface Props {
  item: CollageItem;
  onHoverChange: (id: string | null) => void;
}

/**
 * One pinned object on the mood board.
 *
 * Hover does three things at once: the object lifts and straightens, its surface
 * chromes over (grayscale + crushed contrast, with a specular sheen sweeping
 * across), and it tells the page to excite the 3D blob behind the collage.
 * Clicking hands off to the chrome route transition.
 */
export default function CollageObject({ item, onHoverChange }: Props) {
  const [hovered, setHovered] = useState(false);
  const { begin } = useChromeTransition();

  const enter = () => {
    setHovered(true);
    onHoverChange(item.id);
  };
  const leave = () => {
    setHovered(false);
    onHoverChange(null);
  };

  const body = (
    <motion.div
      className="relative"
      initial={false}
      animate={{
        y: hovered ? -14 : 0,
        scale: hovered ? 1.06 : 1,
        rotate: hovered ? 0 : item.rotate,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.7 }}
      style={{ rotate: item.rotate }}
    >
      {/* The objects are real alpha cutouts (see scripts note in the README), so
          no blend mode is needed to hide a white studio background — which is
          just as well: `mix-blend-mode` can't escape the stacking context that
          the positioned wrapper and Framer's transforms create. */}
      <motion.div
        className="relative"
        animate={{
          filter: hovered
            ? 'drop-shadow(0 22px 30px rgba(0,0,0,0.20)) grayscale(1) contrast(1.75) brightness(1.12) saturate(0.15)'
            : 'drop-shadow(0 14px 22px rgba(0,0,0,0.16)) grayscale(0) contrast(1) brightness(1) saturate(1)',
        }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        {item.kind === 'album' ? (
          <AlbumPreview />
        ) : (
          <Image
            src={item.src}
            alt={item.alt}
            width={900}
            height={900}
            sizes="(max-width: 900px) 60vw, 22vw"
            className="h-auto w-full select-none"
            priority={item.id === 'film' || item.id === 'travel'}
          />
        )}

        {/* Specular sheen — the "liquid" pass over the chromed surface. */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="absolute inset-y-[-40%] w-1/2 bg-[linear-gradient(100deg,transparent_0%,rgba(255,255,255,0.05)_35%,rgba(255,255,255,0.85)_50%,rgba(255,255,255,0.05)_65%,transparent_100%)] mix-blend-overlay blur-[2px]"
            animate={{ x: hovered ? ['-120%', '220%'] : '-120%' }}
            transition={
              hovered
                ? { duration: 1.5, repeat: Infinity, repeatDelay: 0.45, ease: 'easeInOut' }
                : { duration: 0 }
            }
          />
        </motion.div>
      </motion.div>

      {/* Label */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-center"
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : -6 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-ink-800">
          {item.label}
        </span>
        <span className="mt-0.5 block font-hand text-[15px] leading-none text-blush">
          {item.blurb}
        </span>
      </motion.div>
    </motion.div>
  );

  // Off-site: a plain anchor, new tab. No chrome transition — that animation is
  // a promise that we're navigating within the site, and here we aren't.
  if (item.external) {
    return (
      <a
        href={item.external}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.label} — ${item.blurb} (opens in a new tab)`}
        onMouseEnter={enter}
        onMouseLeave={leave}
        onFocus={enter}
        onBlur={leave}
        className="block w-full rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-4"
      >
        {body}
      </a>
    );
  }

  if (!item.href) {
    return (
      <div
        className="w-full"
        onMouseEnter={enter}
        onMouseLeave={leave}
        onFocus={enter}
        onBlur={leave}
      >
        {body}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      aria-label={`${item.label} — ${item.blurb}`}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}
      onClick={(event) => {
        // Let modified clicks (new tab, etc.) behave normally.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        begin(item.href!);
      }}
      className="block w-full rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-4"
    >
      {body}
    </Link>
  );
}
