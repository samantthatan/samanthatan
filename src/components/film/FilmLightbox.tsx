'use client';

import { AnimatePresence, motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useCallback, useEffect, useRef } from 'react';

import { useDeviceTier } from '@/components/chrome/useDeviceTier';
import { filmPhotos } from '@/data/film-photos';

const CameraCanvas = dynamic(() => import('./CameraCanvas'), {
  ssr: false,
  loading: () => null,
});

interface Props {
  openId: string | null;
  photoIds: string[];
  onClose: () => void;
  onNavigate: (id: string) => void;
}

/**
 * The 3D camera, now the viewer rather than the page's centrepiece.
 *
 * Clicking a print on the spread opens it here and the photo loads *through the
 * lens* — vignette, grain and a shutter wipe on every advance. Keeps the camera
 * that the brief asked for, while letting the photographs lead the page.
 *
 * On reduced-motion / no-WebGL devices it degrades to a plain image lightbox.
 */
export default function FilmLightbox({ openId, photoIds, onClose, onNavigate }: Props) {
  const tier = useDeviceTier();
  const audioRef = useRef<AudioContext | null>(null);

  const index = openId ? photoIds.indexOf(openId) : -1;
  const open = index >= 0;

  const step = useCallback(
    (delta: number) => {
      if (index < 0 || photoIds.length === 0) return;
      const next = (index + delta + photoIds.length) % photoIds.length;
      onNavigate(photoIds[next]);
    },
    [index, photoIds, onNavigate],
  );

  // Keyboard: arrows to move, escape to leave.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, step]);

  // Don't let the page scroll behind the lightbox.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  /** Synthesised shutter click — no audio file, and only ever after a click. */
  const playShutter = useCallback(() => {
    try {
      const Ctor =
        window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      const ctx = (audioRef.current ??= new Ctor());
      if (ctx.state === 'suspended') void ctx.resume();

      const duration = 0.09;
      const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const t = i / data.length;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 7);
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 2600;
      filter.Q.value = 0.9;
      const gain = ctx.createGain();
      gain.gain.value = 0.16;
      source.connect(filter).connect(gain).connect(ctx.destination);
      source.start();
    } catch {
      // Audio is a nicety; never let it break the viewer.
    }
  }, []);

  const photo = index >= 0 ? filmPhotos[index] : null;
  const live = tier === 'full' || tier === 'lite';

  return (
    <AnimatePresence>
      {open && photo && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col bg-ink-950/97 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          {/* Click the backdrop to leave */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="absolute inset-0 cursor-zoom-out"
          />

          <header className="relative z-10 flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chrome-lo">
              {String(index + 1).padStart(2, '0')} / {String(photoIds.length).padStart(2, '0')}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-chrome-mid transition-colors hover:border-white/35 hover:text-chrome-hi"
            >
              close ✕
            </button>
          </header>

          <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 pb-2">
            <div className="pointer-events-none h-full max-h-[68vh] w-full max-w-5xl">
              {live ? (
                <CameraCanvas
                  photos={filmPhotos}
                  index={index}
                  onShutterPeak={playShutter}
                />
              ) : (
                <div className="relative h-full w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                </div>
              )}
            </div>
          </div>

          <footer className="relative z-10 flex items-center justify-between gap-4 px-5 pb-6 sm:px-8">
            <button
              type="button"
              onClick={() => step(-1)}
              className="rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-chrome-mid transition-colors hover:border-white/35 hover:text-chrome-hi"
            >
              ← prev
            </button>

            <div className="min-w-0 text-center">
              {photo.caption && (
                <p className="truncate font-hand text-[1.3rem] leading-tight text-blush">
                  {photo.caption}
                </p>
              )}
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-chrome-lo">
                {[photo.location, photo.stock].filter(Boolean).join(' · ')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              className="rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-chrome-mid transition-colors hover:border-white/35 hover:text-chrome-hi"
            >
              next →
            </button>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
