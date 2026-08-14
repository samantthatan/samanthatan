'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

import { slotsFor } from '@/data/spread-templates';
import type { TripPhoto } from '@/lib/types';

/**
 * A trip's photos as taped-down prints on a wall.
 *
 * Each card carries a number + place tag, a two-line serif title over the photo,
 * and a handwritten line beneath it. Position comes from a hand-composed
 * template in `spread-templates.ts`, chosen by photo count.
 *
 * Three transforms have to coexist, so each lives on a different property:
 *   • Framer animates `transform` for the entrance
 *   • the resting tilt is the `rotate` property (independent of `transform`)
 *   • `left/top/width` place the card
 * That separation is why the card can straighten on hover without fighting the
 * scroll reveal.
 *
 * Below `sm` it's a single column at full width.
 */
export default function TripSpread({ photos }: { photos: TripPhoto[] }) {
  const reduceMotion = useReducedMotion();

  // Templates cover 4–7. Longer galleries become several spreads down the page.
  const chunks: TripPhoto[][] = [];
  let rest = [...photos];
  while (rest.length > 0) {
    if (rest.length <= 7) {
      chunks.push(rest);
      break;
    }
    chunks.push(rest.slice(0, 6));
    rest = rest.slice(6);
  }

  let running = 0;

  return (
    <div className="flex flex-col gap-12 md:gap-6">
      {chunks.map((group, chunkIndex) => {
        const slots = slotsFor(group.length);

        return (
          <div className="trip-spread" key={chunkIndex}>
            {group.map((photo, i) => {
              const slot = slots[i % slots.length];
              // A photo can override the template's crop when the slot fights it.
              const aspect = photo.layout.aspect ?? slot.aspect;
              const number = String(++running).padStart(2, '0');
              // Alternate which corner the tape sits on.
              const tapeLeft = i % 2 === 0;

              return (
                <motion.div
                  key={photo.src}
                  className="spread-slot"
                  style={
                    {
                      // Column flow: width jitter + a small indent, not x/y.
                      '--sw': `${78 + (slot.w % 22)}%`,
                      '--sx': `${(i % 3) * 4}%`,
                    } as React.CSSProperties
                  }
                  initial={reduceMotion ? false : { opacity: 0, y: 34, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(i, 6) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <figure
                    className="trip-card"
                    style={
                      {
                        '--tilt': `${slot.rotate}deg`,
                        '--photo-aspect': `${aspect}`,
                        '--tape-rot': `${tapeLeft ? -4 : 3.5}deg`,
                        '--tape-left': tapeLeft ? '14px' : 'auto',
                        '--tape-right': tapeLeft ? 'auto' : '14px',
                      } as React.CSSProperties
                    }
                  >
                    <div className="trip-photo">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 768px) 92vw, 34vw"
                        className="object-cover"
                        priority={chunkIndex === 0 && i < 3}
                      />

                      <div className="trip-overlay">
                        <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/85">
                          no. {number}
                          {photo.label && <> · {photo.label}</>}
                        </p>

                        {photo.title && (
                          <p className="mt-1.5 font-display leading-[0.94] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                            <span className="block text-[clamp(1.5rem,2.6vw,2.6rem)]">
                              {photo.title.top}
                            </span>
                            <span className="block text-[clamp(1.5rem,2.6vw,2.6rem)] italic">
                              {photo.title.bottom}
                            </span>
                          </p>
                        )}
                      </div>
                    </div>

                    {photo.caption && (
                      <figcaption className="px-1 py-3 text-center font-hand text-[clamp(0.95rem,1.15vw,1.15rem)] leading-snug text-ink-800">
                        {photo.caption}
                      </figcaption>
                    )}
                  </figure>
                </motion.div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
