'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

import type { SpreadItem } from '@/lib/types';

import FilmLightbox from './FilmLightbox';

interface Props {
  items: SpreadItem[];
  /** Photos in spread order, for the lightbox's prev/next. */
  photoIds: string[];
}

/**
 * Editorial photo spread — a magazine essay, not a gallery grid.
 *
 * Multi-column flow (see `.film-spread` in globals.css) so prints pack tightly
 * under their neighbours; a grid inflates rows to the tallest item and leaves
 * voids beside the short handwritten notes. Below `md` it flattens to a single
 * column and the jitter is dropped, because a hand-composed spread doesn't
 * survive being squeezed to 375px — it just becomes a list.
 *
 * The jitter values arrive as CSS custom properties rather than Tailwind classes
 * because they come from data, and Tailwind can only generate classes it can see
 * written out as literals.
 */
export default function FilmSpread({ items, photoIds }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      <div className="film-spread">
        {items.map((item, index) => {
          const { width = 100, offsetX = 0, offsetY = 0, rotate = 0 } = item.layout;

          return (
            <motion.div
              key={item.id}
              className="spread-item"
              style={
                {
                  // `.spread-item` in globals.css consumes these from `md` up.
                  '--w': `${width}%`,
                  '--x': `${offsetX}%`,
                  '--y': `${offsetY}rem`,
                } as React.CSSProperties
              }
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.6,
                delay: Math.min(index, 4) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {item.kind === 'note' ? (
                <p
                  className="font-hand text-[clamp(1.35rem,2.1vw,1.85rem)] leading-[1.35] text-blush"
                  style={{ rotate: `${rotate}deg` }}
                >
                  {item.body}
                </p>
              ) : (
                <figure className="m-0" style={{ rotate: `${rotate}deg` }}>
                  <button
                    type="button"
                    onClick={() => setOpenId(item.id)}
                    aria-label={`Open ${item.alt}`}
                    className="group block w-full cursor-zoom-in overflow-hidden rounded-[2px] bg-white p-[3px] shadow-[0_14px_30px_-18px_rgba(0,0,0,0.45)] outline-none transition-transform duration-500 ease-liquid hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2"
                  >
                    <span className="relative block overflow-hidden">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={1600}
                        height={1067}
                        sizes="(max-width: 768px) 92vw, 45vw"
                        className="h-auto w-full transition-transform duration-[900ms] ease-liquid group-hover:scale-[1.03]"
                        priority={index < 3}
                      />
                    </span>
                  </button>

                  {(item.caption || item.location) && (
                    <figcaption className="mt-3">
                      {item.caption && (
                        <span
                          className="block font-hand text-[clamp(1.15rem,1.7vw,1.5rem)] leading-tight text-blush"
                          style={{ rotate: `${-rotate * 0.6}deg` }}
                        >
                          {item.caption}
                        </span>
                      )}
                      {(item.location || item.stock) && (
                        <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-600">
                          {[item.location, item.stock].filter(Boolean).join(' · ')}
                        </span>
                      )}
                    </figcaption>
                  )}
                </figure>
              )}
            </motion.div>
          );
        })}
      </div>

      <FilmLightbox
        openId={openId}
        photoIds={photoIds}
        onClose={() => setOpenId(null)}
        onNavigate={setOpenId}
      />
    </>
  );
}
