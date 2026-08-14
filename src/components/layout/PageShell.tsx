'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect } from 'react';

import { useChromeTransition } from '@/components/ui/ChromeTransition';

interface Props {
  /** Small uppercase eyebrow, e.g. "TRAVEL". */
  eyebrow: string;
  /** One monospace line under the eyebrow, in the reference's voice. */
  intro?: string;
  children: React.ReactNode;
  /** Light routes (/about, /work) opt out of the dark gallery treatment. */
  theme?: 'dark' | 'light';
  /**
   * Render `children` full-bleed, outside the padded max-width column — for
   * routes whose content is edge-to-edge (/film's scroller). The header stays
   * inside the column so it lines up with every other page.
   */
  bleed?: boolean;
  /**
   * Override the light-theme background. The trip pages sit on a warmer cream
   * than the rest of the paper routes, so the taped prints read as pinned to a
   * wall rather than floating on white.
   */
  surface?: string;
  /** Where the back affordance goes. Sub-pages point at their parent, not home. */
  backHref?: string;
  /** Label beside the arrow. Defaults to the href with the slash stripped. */
  backLabel?: string;
}

/**
 * Chrome shared by every detail route: the `← home` affordance from reference
 * screenshot 3, the eyebrow/intro block, and the dark body theme toggle.
 */
export default function PageShell({
  eyebrow,
  intro,
  children,
  theme = 'dark',
  bleed = false,
  backHref = '/',
  backLabel = 'home',
  surface,
}: Props) {
  const { begin } = useChromeTransition();

  useEffect(() => {
    document.body.dataset.theme = theme;
    return () => {
      document.body.dataset.theme = 'light';
    };
  }, [theme]);

  const dark = theme === 'dark';

  return (
    <main
      className={`relative min-h-[100svh] ${
        dark ? 'bg-ink-950 text-chrome-hi' : `${surface ?? 'bg-[var(--paper)]'} text-ink-900`
      }`}
    >
      {/* Bleed routes give their content the whole viewport, so the header floats
          over the first frame instead of pushing it below the fold. */}
      <div
        className={`mx-auto max-w-[1400px] px-5 pt-7 sm:px-8 lg:px-12 ${
          bleed ? 'pointer-events-none absolute inset-x-0 top-0 z-20 pb-0' : 'pb-24'
        }`}
      >
        <header className={bleed ? 'pointer-events-auto' : undefined}>
          <Link
            href={backHref}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return;
              event.preventDefault();
              begin(backHref);
            }}
            className={`group inline-flex items-center gap-2 font-mono text-[13px] outline-none focus-visible:underline ${
              dark ? 'text-chrome-mid hover:text-chrome-hi' : 'text-ink-700 hover:text-ink-900'
            }`}
          >
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            {backLabel}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5"
          >
            <p
              className={`font-mono text-[11px] uppercase tracking-[0.28em] ${
                dark ? 'text-chrome-lo' : 'text-ink-600'
              }`}
            >
              {eyebrow}
            </p>
            {intro && (
              <p
                className={`mt-3 max-w-2xl font-mono text-[13px] leading-relaxed sm:text-[14px] ${
                  dark ? 'text-chrome-mid' : 'text-ink-800'
                }`}
              >
                {intro}
              </p>
            )}
          </motion.div>
        </header>

        {!bleed && <div className="mt-10">{children}</div>}
      </div>

      {bleed && children}
    </main>
  );
}
