'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { useDeviceTier } from './useDeviceTier';
import type { ChromeVariant } from './variants';

/** ssr: false keeps three.js out of the server bundle and the first paint. */
const LiquidChromeCanvas = dynamic(() => import('./LiquidChromeCanvas'), {
  ssr: false,
  loading: () => null,
});

interface Props {
  variant: ChromeVariant;
  excitement?: number;
  className?: string;
  /** Rendered behind the canvas; also the reduced-motion / no-WebGL fallback. */
  fallbackClassName?: string;
}

/**
 * The single entry point for the chrome motif. Decides between the live canvas
 * and the static image, and only mounts the canvas once it scrolls into view.
 */
export default function ChromeStage({
  variant,
  excitement = 0,
  className = '',
  fallbackClassName = '',
}: Props) {
  const tier = useDeviceTier();
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [everVisible, setEverVisible] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setEverVisible(true);
      },
      { rootMargin: '200px' },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  const useCanvas = (tier === 'full' || tier === 'lite') && everVisible;

  /*
   * Only supply `relative` when the caller hasn't positioned this itself.
   * Emitting both `relative` and `absolute` doesn't let the last class in the
   * attribute win — CSS order decides, and Tailwind emits `.relative` after
   * `.absolute`, so a hardcoded `relative` silently beat every caller's
   * `absolute` and left the chrome in normal flow.
   */
  const positioned = /(?:^|\s)(?:absolute|fixed|sticky|static|relative)(?:\s|$)/.test(className);

  return (
    <div
      ref={hostRef}
      className={`pointer-events-none ${positioned ? '' : 'relative'} ${className}`}
    >
      {useCanvas ? (
        <LiquidChromeCanvas
          variant={variant}
          tier={tier}
          excitement={excitement}
          paused={!visible}
        />
      ) : (
        <div className={`relative h-full w-full ${fallbackClassName}`}>
          {/* Pre-rendered chrome still: shown on reduced-motion, missing WebGL,
              and for the moment before the canvas chunk lands. */}
          <Image
            src="/images/chrome-fallback.jpg"
            alt=""
            aria-hidden
            fill
            priority={variant === 'hero'}
            sizes="100vw"
            className="object-contain opacity-90 mix-blend-screen"
          />
        </div>
      )}
    </div>
  );
}
