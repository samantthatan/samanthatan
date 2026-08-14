'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

import { useChromeTransition } from '@/components/ui/ChromeTransition';

interface Props {
  onHoverChange?: (hovered: boolean) => void;
  className?: string;
}

/**
 * The centre of the collage. The name itself is the link to /about — hovering it
 * chromes the lettering with a metal gradient before the transition takes over.
 */
export default function HandwrittenGreeting({ onHoverChange, className = '' }: Props) {
  const [hovered, setHovered] = useState(false);
  const { begin } = useChromeTransition();

  return (
    <div className={`text-center ${className}`}>
      <Link
        href="/about"
        onMouseEnter={() => {
          setHovered(true);
          onHoverChange?.(true);
        }}
        onMouseLeave={() => {
          setHovered(false);
          onHoverChange?.(false);
        }}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
          event.preventDefault();
          begin('/about');
        }}
        className="inline-block rounded-md outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-4"
      >
        <motion.span
          className={`block font-hand text-[clamp(2.4rem,6.5vw,4.6rem)] font-bold leading-[0.95] ${
            hovered ? 'chrome-text' : 'text-blush'
          }`}
          animate={{ scale: hovered ? 1.03 : 1, rotate: hovered ? -0.6 : 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 20 }}
        >
          hi! i&apos;m samantha!
        </motion.span>
      </Link>

      <p className="mt-2 font-mono text-[clamp(0.6rem,1.15vw,0.82rem)] tracking-[0.06em] text-ink-700">
        welcome! click around to learn about me :)
      </p>

      <motion.p
        className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-600"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      >
        ↑ start here
      </motion.p>
    </div>
  );
}
