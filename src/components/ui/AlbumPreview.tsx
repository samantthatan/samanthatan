'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import { music, spotifyEmbedUrl } from '@/data/music';

const FADE_MS = 180;
const TARGET_VOLUME = 0.55;

/**
 * The record on the collage. Hovering plays a short clip; leaving fades it out.
 *
 * ── ABOUT AUTOPLAY ───────────────────────────────────────────────────────────
 * Hover is not a user gesture, so browsers block the first `play()` until the
 * visitor has interacted with the page at all. There is no way around this — it's
 * policy, not a bug, and it applies to every player including Spotify's embed.
 *
 * So: we attempt playback on hover, and if the promise rejects we surface a
 * one-time "click for sound" hint. After any click anywhere on the page the
 * document has sticky activation and every later hover plays immediately.
 *
 * Clicking the cover also toggles playback directly, which is what makes this
 * work on touch, where `hover` never fires at all.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function AlbumPreview({ className = '' }: { className?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef<number | null>(null);

  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const unlocked = useRef(false);

  const embed = spotifyEmbedUrl();
  const hasClip = Boolean(music.clip);

  // Any gesture anywhere grants sticky activation, after which hover works.
  useEffect(() => {
    const unlock = () => {
      unlocked.current = true;
      setBlocked(false);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const clearFade = () => {
    if (fadeRef.current !== null) {
      window.clearInterval(fadeRef.current);
      fadeRef.current = null;
    }
  };

  /** Ramp volume to `to`, then optionally pause. Hides the clip's edge clicks. */
  const fadeTo = useCallback((to: number, thenPause: boolean) => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();

    const steps = 12;
    const from = audio.volume;
    let i = 0;
    fadeRef.current = window.setInterval(() => {
      i += 1;
      const next = from + ((to - from) * i) / steps;
      audio.volume = Math.min(1, Math.max(0, next));
      if (i >= steps) {
        clearFade();
        if (thenPause) {
          audio.pause();
          setPlaying(false);
        }
      }
    }, FADE_MS / steps);
  }, []);

  const start = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !hasClip) return;
    clearFade();
    audio.volume = 0;
    try {
      await audio.play();
      setPlaying(true);
      setBlocked(false);
      fadeTo(TARGET_VOLUME, false);
    } catch {
      // Autoplay policy said no. Always surface it — an earlier version only set
      // this when the page hadn't been interacted with yet, so a refusal after a
      // click left the cover silently doing nothing with no explanation.
      setPlaying(false);
      setBlocked(true);
    }
  }, [fadeTo, hasClip]);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      setPlaying(false);
      return;
    }
    fadeTo(0, true);
  }, [fadeTo]);

  useEffect(() => () => clearFade(), []);

  return (
    <div
      className={`relative ${className}`}
      onPointerEnter={(event) => {
        // Touch fires pointerenter immediately before click; let click own it.
        if (event.pointerType === 'touch') return;
        void start();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'touch') return;
        stop();
      }}
    >
      {hasClip && (
        <audio
          ref={audioRef}
          src={music.clip}
          loop
          preload="none"
          aria-hidden
        />
      )}

      <button
        type="button"
        onClick={() => (playing ? stop() : void start())}
        onFocus={() => void start()}
        onBlur={stop}
        aria-label={
          playing
            ? `Pause ${music.title} by ${music.artist}`
            : `Play a clip of ${music.title} by ${music.artist}`
        }
        className="block w-full rounded-[3px] outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-4"
      >
        {/* The cover is an alpha cutout, so no rounded corners or box-shadow —
            the collage applies a drop-shadow filter that follows the alpha. */}
        <Image
          src={music.cover}
          alt={`${music.album} by ${music.artist}`}
          width={1092}
          height={801}
          className="h-auto w-full"
        />
      </button>

      {/* State line, sitting under the sleeve */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-7 text-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={blocked ? 'blocked' : playing ? 'playing' : 'idle'}
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-600"
          >
            {blocked ? 'click once for sound' : playing ? '♪ silver springs' : 'hover to play'}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Fallback: only reachable if `clip` is emptied and an embed id is set. */}
      {!hasClip && embed && (
        <iframe
          title={`${music.title} — Spotify player`}
          src={embed}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
          className="absolute inset-0 h-full w-full rounded-[3px] border-0"
        />
      )}
    </div>
  );
}
