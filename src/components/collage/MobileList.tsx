'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

import AlbumPreview from '@/components/ui/AlbumPreview';
import { useChromeTransition } from '@/components/ui/ChromeTransition';
import type { CollageItem } from '@/lib/types';

/**
 * Mobile reflow of the collage: the same entries, same order, as a stacked
 * scrollable list. No absolute positioning, no 3D hover states to fight with a
 * touch screen — but the chrome route transition still fires on tap.
 */
export default function MobileList({ items }: { items: CollageItem[] }) {
  const { begin } = useChromeTransition();

  return (
    <ul className="mx-auto flex w-full max-w-md flex-col gap-3 px-5 pb-20">
      {items.map((item, index) => {
        const inner = (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4 rounded-2xl border border-[var(--paper-edge)] bg-white/70 p-3 active:scale-[0.99]"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[var(--paper-edge)]">
              {item.kind === 'album' ? (
                <Image src={item.src} alt={item.alt} fill sizes="64px" className="object-cover" />
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-800">
                {item.label}
              </p>
              <p className="mt-0.5 truncate font-hand text-lg leading-tight text-blush">
                {item.blurb}
              </p>
            </div>
            {item.href && (
              <span aria-hidden className="ml-auto pr-1 font-mono text-ink-600">
                →
              </span>
            )}
          </motion.div>
        );

        return (
          <li key={item.id}>
            {item.href ? (
              <Link
                href={item.href}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                  event.preventDefault();
                  begin(item.href!);
                }}
                className="block"
              >
                {inner}
              </Link>
            ) : (
              <div className="rounded-2xl border border-[var(--paper-edge)] bg-white/70 p-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-800">
                  {item.label}
                </p>
                <div className="mt-3 w-40">
                  <AlbumPreview />
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
