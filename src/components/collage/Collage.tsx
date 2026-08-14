'use client';

import { useEffect, useState } from 'react';

import ChromeStage from '@/components/chrome/ChromeStage';
import { collageItems } from '@/data/collage';

import CollageObject from './CollageObject';
import HandwrittenGreeting from './HandwrittenGreeting';
import MobileList from './MobileList';

/**
 * The landing hero: one canvas, objects scattered by percentage rather than laid
 * out on a grid. Hovering any object raises `excitement`, which the 3D blob
 * behind the paper reads — so the whole board feels wired to one another.
 *
 * Desktop and mobile trees are both rendered and swapped with CSS breakpoints
 * (rather than a JS media query) so there's no hydration flash on first paint.
 */
export default function Collage() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [nameHovered, setNameHovered] = useState(false);

  // Keep the body theme light here even after navigating back from a dark route.
  useEffect(() => {
    document.body.dataset.theme = 'light';
  }, []);

  const excitement = hoveredId || nameHovered ? 1 : 0;

  return (
    <main className="paper-grain relative min-h-[100svh] overflow-hidden bg-[var(--paper)]">
      {/*
        Liquid pink chrome behind the collage. Three instances rather than one:
        a big centre blob plus two smaller `tile` ones in the corners, so the
        board reads as sitting *in* something instead of floating on white.

        Each is its own WebGL canvas, so this is the expensive version — see the
        note in the commit message if it needs trimming back. The corner two are
        deliberately dimmer and don't react to hover.
      */}
      <ChromeStage
        variant="tile"
        excitement={excitement * 0.4}
        className="absolute -left-[6%] top-[6%] h-[min(38vh,360px)] w-[min(42vw,480px)] opacity-[0.5]"
      />

      <ChromeStage
        variant="hero"
        excitement={excitement}
        className="absolute left-[56%] top-[46%] h-[min(74vh,760px)] w-[min(96vw,1120px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.9]"
      />

      <ChromeStage
        variant="tile"
        excitement={excitement * 0.4}
        className="absolute -right-[8%] bottom-[4%] h-[min(42vh,400px)] w-[min(46vw,520px)] opacity-[0.45]"
      />

      {/* ── Desktop / tablet: the scattered board ───────────────────────────── */}
      <div className="relative hidden min-h-[100svh] lg:block">
        {collageItems.map((item) => (
          <div
            key={item.id}
            className="absolute"
            style={{
              left: `${item.pos.x}%`,
              top: `${item.pos.y}%`,
              width: `${item.width}vw`,
              zIndex: item.z + (hoveredId === item.id ? 20 : 0),
            }}
          >
            <CollageObject item={item} onHoverChange={setHoveredId} />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-x-0 top-[42%] z-10 flex justify-center">
          <div className="pointer-events-auto">
            <HandwrittenGreeting onHoverChange={setNameHovered} />
          </div>
        </div>
      </div>

      {/* ── Mobile: same entries, stacked ───────────────────────────────────── */}
      <div className="relative lg:hidden">
        <div className="px-5 pb-8 pt-16">
          <HandwrittenGreeting onHoverChange={setNameHovered} className="mx-auto max-w-md" />
        </div>
        <MobileList items={collageItems} />
      </div>
    </main>
  );
}
