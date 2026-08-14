'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

import { aboutPhotos, aboutStickers, letter } from '@/data/about';

import Sticker from './Sticker';

/**
 * The about letter, with the polaroids fixed in a column down the right.
 *
 * This replaced a version where the photos lay on top of the text and you dragged
 * them aside to read. That was a nice trick and a bad page: the text was hidden
 * by default, dragging is mouse-and-touch only, and it needed a "tidy them away"
 * escape hatch to be usable at all. Pinning the photos to their own column means
 * the letter is simply readable, and the photos are simply visible — no
 * interaction required from anyone.
 *
 * Because they no longer obstruct anything, the photos are real content now:
 * described alt text, visible captions, no `aria-hidden`. The separate caption
 * list that existed as a fallback is gone with the dragging that made it
 * necessary.
 *
 * On narrow screens the column stacks under the letter — same order, no overlap.
 */
export default function AboutBoard() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_clamp(240px,26vw,320px)] lg:gap-20">
      {/* Letter column — stickers are scattered in its margins, behind the text. */}
      <div className="relative">
        {aboutStickers.map((sticker, i) => (
          <motion.div
            key={`${sticker.kind}-${i}`}
            aria-hidden
            className="pointer-events-none absolute z-0"
            style={{
              left: `${sticker.x}%`,
              top: `${sticker.y}%`,
              width: `${sticker.size}%`,
              rotate: `${sticker.rotate}deg`,
            }}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 0.85, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <Sticker
              kind={sticker.kind}
              paper={sticker.paper}
              seed={i + 2}
              className="h-auto w-full"
            />
          </motion.div>
        ))}

        <article className="relative z-[1] font-mono text-[13.5px] leading-[2.1] text-ink-800 sm:text-[14.5px]">
          <p className="mb-8">{letter.salutation}</p>
          {letter.paragraphs.map((paragraph, i) => (
            <p key={i} className="mb-7">
              {paragraph}
            </p>
          ))}
          <p className="mb-6">{letter.signoff}</p>
          <p className="font-hand text-4xl leading-none text-blush">{letter.signature}</p>
        </article>
      </div>

      {/* Photo column — fixed, not draggable. */}
      <aside className="flex flex-col items-center gap-12 lg:items-stretch">
        {aboutPhotos.map((photo, i) => (
          <motion.figure
            key={photo.src}
            className="m-0 w-full max-w-[280px] bg-white p-2.5 pb-0 shadow-[0_10px_26px_-12px_rgba(0,0,0,0.45)]"
            style={{ rotate: `${photo.rotate}deg` }}
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-800">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 280px, 70vw"
                className="object-cover"
              />
            </div>
            <figcaption className="py-2.5 text-center font-hand text-[17px] leading-none text-ink-700">
              {photo.caption}
            </figcaption>
          </motion.figure>
        ))}
      </aside>
    </div>
  );
}
