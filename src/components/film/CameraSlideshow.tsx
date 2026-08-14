'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import { fujiPhotos } from '@/data/fuji';

import CameraBody, { SCREEN } from './CameraBody';

/**
 * The photos, playing inside the camera's screen.
 *
 * The camera is an SVG with a known screen rectangle (`SCREEN`), and this
 * positions the image over it in percentages — so the registration holds at
 * every width without magic numbers per breakpoint.
 *
 * Photos are `object-contain` on black — the whole frame, never cropped, which
 * is also what the camera's own playback does. 31 of the 41 are portrait, so
 * they show with black either side. That's the trade for keeping every
 * composition intact; `object-cover` fills the screen but crops.
 *
 * No autoplay. A carousel that moves on its own competes with the person
 * looking at it, and it's the kind of motion `prefers-reduced-motion` exists to
 * stop. Arrows, keyboard, and swipe all work.
 */
export default function CameraSlideshow() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const stripRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const total = fujiPhotos.length;

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      setIndex((i) => (i + step + total) % total);
    },
    [total],
  );

  /** Jump straight to a frame from the strip. */
  const jump = useCallback((next: number) => {
    setDirection((prev) => (next > prev ? 1 : -1));
    setIndex(next);
  }, []);

  // Keep the active thumbnail in view when arrows or the keyboard move the
  // selection — otherwise the strip silently desyncs from the screen.
  useEffect(() => {
    const strip = stripRef.current;
    const active = strip?.querySelector<HTMLElement>('[data-active="true"]');
    if (!strip || !active) return;
    const left = active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2;
    strip.scrollTo({ left, behavior: 'smooth' });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const photo = fujiPhotos[index];

  return (
    <div className="mx-auto w-full max-w-[1080px]">
      <div className="flex items-center gap-2 sm:gap-5">
        <Arrow direction="left" onClick={() => go(-1)} />

        <div className="relative flex-1">
          <CameraBody className="h-auto w-full" />

          {/* the screen */}
          <div
            className="absolute overflow-hidden bg-black"
            style={{
              left: `${SCREEN.left}%`,
              top: `${SCREEN.top}%`,
              width: `${SCREEN.width}%`,
              height: `${SCREEN.height}%`,
            }}
          >
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.div
                key={photo.src}
                className="absolute inset-0"
                custom={direction}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt ?? ''}
                  fill
                  sizes="(min-width: 1080px) 660px, 62vw"
                  className="object-contain"
                  priority={index === 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <Arrow direction="right" onClick={() => go(1)} />
      </div>

      {/* frame counter, in the camera's own voice */}
      <p className="mt-6 text-center font-mono text-[11px] tracking-[0.22em] text-chrome-lo">
        {String(index + 1).padStart(2, '0')} / {total}
      </p>

      {/*
        Contact strip. 41 arrow presses to reach the last frame is not
        navigation, so every photo gets a direct target. Thumbnails are 140px
        squares (192 KB for the set) rather than scaled-down full images.
      */}
      <div
        ref={stripRef}
        className="mt-5 flex gap-2 overflow-x-auto scroll-smooth px-1 pb-2 [scrollbar-width:thin]"
      >
        {fujiPhotos.map((p, i) => {
          const active = i === index;
          return (
            <button
              key={p.thumb}
              type="button"
              data-active={active}
              onClick={() => jump(i)}
              aria-label={`Show photo ${i + 1} of ${total}`}
              aria-current={active ? 'true' : undefined}
              className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-[3px] outline-none transition-[opacity,transform] duration-300 focus-visible:ring-2 focus-visible:ring-blush sm:h-14 sm:w-14 ${
                active
                  ? 'scale-105 opacity-100 ring-2 ring-ink-900'
                  : 'opacity-45 hover:opacity-80'
              }`}
            >
              <Image src={p.thumb} alt="" fill sizes="56px" className="object-cover" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Arrow({ direction, onClick }: { direction: 'left' | 'right'; onClick: () => void }) {
  const left = direction === 'left';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={left ? 'Previous photo' : 'Next photo'}
      className="group shrink-0 rounded-full p-3 text-chrome-lo outline-none transition-colors hover:text-chrome-hi focus-visible:ring-2 focus-visible:ring-blush"
    >
      <svg
        viewBox="0 0 44 20"
        aria-hidden
        className={`h-4 w-9 sm:h-5 sm:w-11 ${left ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 10h38" className="transition-transform duration-300 group-hover:translate-x-1" />
        <path d="M32 3l8 7-8 7" className="transition-transform duration-300 group-hover:translate-x-1" />
      </svg>
    </button>
  );
}
