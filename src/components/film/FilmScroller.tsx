'use client';

import { motion, useDragControls, useReducedMotion, useScroll } from 'framer-motion';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { FilmPhoto } from '@/lib/types';

interface Props {
  photos: FilmPhoto[];
}

/**
 * Scroll-driven fullscreen viewer — one frame at a time, edge to edge.
 *
 * ── HOW IT WORKS ─────────────────────────────────────────────────────────────
 * The section is `photos.length × 100svh` tall but its only child is `sticky`
 * and exactly one viewport tall. So the page scrolls while the image stays
 * pinned, and scroll progress picks which frame is on top. Every frame is
 * mounted and stacked; we cross-fade opacity rather than mount/unmount, because
 * swapping <Image> elements mid-scroll shows a decode flash.
 *
 * Progress → index is `round(p × (n-1))`, so frame i is active for a window
 * centred on its own screenful and the crossfade lands at the midpoint between
 * two frames. That also makes the dock's scroll target exact: frame i sits at
 * `top + i × viewportHeight`.
 *
 * The dock is drag-repositionable from its handle only (`dragListener={false}`
 * + `dragControls`), so dragging it never steals a scroll or a thumbnail tap.
 * It's a mouse affordance, hence the handle isn't focusable — keyboard users get
 * the thumbnails, which are real buttons.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function FilmScroller({ photos }: Props) {
  const containerRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState(0);
  const count = photos.length;

  // `start start → end end` spans exactly the range where the sticky child is
  // pinned, i.e. the (n-1) screenfuls of scroll between first and last frame.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    if (count < 2) return;

    const unsubscribe = scrollYProgress.on('change', (progress) => {
      const next = Math.round(progress * (count - 1));
      setActive((current) => (current === next ? current : Math.min(Math.max(next, 0), count - 1)));
    });

    return unsubscribe;
  }, [scrollYProgress, count]);

  /** Jump to a frame by scrolling the window — the scroll listener does the rest. */
  const scrollToIndex = useCallback((index: number) => {
    const container = containerRef.current;
    if (!container) return;

    const top = container.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + index * window.innerHeight,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }, []);

  if (count === 0) {
    return (
      <p className="px-5 font-mono text-[13px] text-chrome-mid">
        No frames yet — add entries to <code>src/data/film-photos.ts</code>.
      </p>
    );
  }

  const current = photos[active];
  const fade = reduceMotion ? { duration: 0 } : { duration: 0.6, ease: 'easeInOut' as const };

  return (
    <section
      ref={containerRef}
      // One screenful of scroll per frame. `svh` so mobile browser chrome
      // collapsing doesn't shift the frame boundaries mid-scroll.
      style={{ height: `${count * 100}svh` }}
      className="relative w-full"
      aria-roledescription="photo scroller"
      aria-label="Film photographs"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] w-full overflow-hidden bg-ink-950">
        {photos.map((photo, index) => {
          const isActive = index === active;

          return (
            <motion.div
              key={photo.id}
              className="absolute inset-0"
              // Hidden frames are inert to AT — only the visible one is announced.
              aria-hidden={!isActive}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: reduceMotion || isActive ? 1 : 1.04,
              }}
              transition={fade}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="100vw"
                priority={index === 0}
                className="object-cover"
              />
            </motion.div>
          );
        })}

        {/* Legibility scrim: the caption and dock both sit over open photograph. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/5 to-ink-950/35"
        />

        {/* Caption. Keyed on the frame so it re-runs, and delayed behind the
            image fade so the words arrive after the picture, not with it. */}
        <motion.figcaption
          key={current.id}
          className="pointer-events-none absolute inset-x-0 bottom-32 px-6 text-center [text-shadow:0_1px_12px_rgba(0,0,0,0.75)] sm:bottom-36 sm:px-10"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.2, ease: 'easeOut' }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-blush">
            {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </p>

          {current.caption && (
            <p className="mx-auto mt-3 max-w-3xl font-hand text-[clamp(1.6rem,3.4vw,2.9rem)] leading-[1.15] text-chrome-hi">
              {current.caption}
            </p>
          )}

          {(current.location || current.stock) && (
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-chrome-mid">
              {[current.location, current.stock].filter(Boolean).join(' · ')}
            </p>
          )}
        </motion.figcaption>

        {/* Scroll hint — only on the first frame, and only if there's more. */}
        {count > 1 && (
          <motion.p
            aria-hidden
            // Right-aligned: the PageShell header floats over the top-left on
            // this route, so a centred hint would sit under the intro line.
            className="pointer-events-none absolute right-6 top-8 font-mono text-[10px] uppercase tracking-[0.3em] text-chrome-mid sm:right-10"
            animate={{ opacity: active === 0 ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          >
            scroll ↓
          </motion.p>
        )}

        {/* The dock. Outer wrapper owns the centring so framer-motion's drag
            transform has the element's `x`/`y` to itself. */}
        <div className="absolute inset-x-0 bottom-6 flex justify-center px-4">
          <motion.div
            drag
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={stickyRef}
            dragMomentum={false}
            dragElastic={0.05}
            className="relative rounded-2xl bg-ink-900/55 p-2 shadow-[0_20px_45px_-25px_rgba(0,0,0,0.9)] backdrop-blur-md"
          >
            {/* Drag handle. Mouse-only affordance, so not in the tab order. */}
            <div
              aria-hidden
              onPointerDown={(event) => dragControls.start(event)}
              className="absolute -top-4 left-1/2 hidden h-3 w-9 -translate-x-1/2 cursor-grab touch-none items-center justify-center rounded-md bg-chrome-mid/25 backdrop-blur-sm active:cursor-grabbing sm:flex"
            >
              <span className="h-1 w-5 rounded-sm bg-chrome-mid/80" />
            </div>

            <ul className="flex items-center gap-2">
              {photos.map((photo, index) => {
                const isActive = index === active;

                return (
                  <li key={photo.id}>
                    <button
                      type="button"
                      onClick={() => scrollToIndex(index)}
                      aria-current={isActive ? 'true' : undefined}
                      aria-label={`Frame ${index + 1}${photo.location ? ` — ${photo.location}` : ''}`}
                      className={`relative block h-16 w-16 overflow-hidden rounded-xl outline-none transition-all duration-300 ease-liquid focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900 ${
                        isActive
                          ? 'ring-2 ring-blush ring-offset-2 ring-offset-ink-900'
                          : 'opacity-50 hover:opacity-90'
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
