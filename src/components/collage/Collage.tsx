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
      {/* Liquid pink chrome, floating behind the collage. Nudged off dead-centre
          so it doesn't sit directly under the greeting, and left un-blended —
          `mix-blend-luminosity` over near-white paper just greys it out.

          Tried three canvases here to fill the space; it read worse, not fuller.
          Overlapping instances wash into pale tendrils and their rectangular
          canvas edges become visible against the paper. One blob it is. */}
      <ChromeStage
        variant="hero"
        excitement={excitement}
        className="absolute left-[58%] top-[47%] h-[min(62vh,620px)] w-[min(82vw,920px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.85]"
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
