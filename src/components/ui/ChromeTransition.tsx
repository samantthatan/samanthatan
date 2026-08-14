'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import ChromeStage from '@/components/chrome/ChromeStage';
import { useDeviceTier } from '@/components/chrome/useDeviceTier';

interface ChromeTransitionValue {
  /** Cover the screen in liquid chrome, then navigate. */
  begin: (href: string) => void;
  busy: boolean;
}

const ChromeTransitionContext = createContext<ChromeTransitionValue>({
  begin: () => {},
  busy: false,
});

export function useChromeTransition() {
  return useContext(ChromeTransitionContext);
}

const COVER_MS = 480;
const REVEAL_MS = 620;

/**
 * Route transitions rendered as the chrome motif: the blob floods the viewport,
 * the navigation happens behind it, then it pulls apart to reveal the new page.
 *
 * Degrades to an ordinary push when the device tier is `static` (reduced motion
 * or no WebGL) — nobody gets stuck behind an animation they opted out of.
 */
export function ChromeTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const tier = useDeviceTier();

  const [target, setTarget] = useState<string | null>(null);
  const [phase, setPhase] = useState<'idle' | 'covering' | 'revealing'>('idle');

  const begin = useCallback(
    (href: string) => {
      if (href === pathname) return;
      if (tier === 'static' || tier === 'unknown') {
        router.push(href);
        return;
      }
      setPhase((current) => (current === 'idle' ? 'covering' : current));
      setTarget(href);
    },
    [pathname, router, tier],
  );

  // Once the cover animation has had time to land, actually navigate.
  useEffect(() => {
    if (phase !== 'covering' || !target) return;
    const timer = setTimeout(() => router.push(target), COVER_MS);
    return () => clearTimeout(timer);
  }, [phase, target, router]);

  // The new route mounted — pull the chrome back off.
  useEffect(() => {
    if (phase !== 'covering' || !target || pathname !== target) return;
    setPhase('revealing');
    const timer = setTimeout(() => {
      setPhase('idle');
      setTarget(null);
    }, REVEAL_MS);
    return () => clearTimeout(timer);
  }, [pathname, phase, target]);

  // Safety valve: never leave the overlay stuck if a push fails or is cancelled.
  useEffect(() => {
    if (phase === 'idle') return;
    const timer = setTimeout(() => {
      setPhase('idle');
      setTarget(null);
    }, COVER_MS + REVEAL_MS + 2500);
    return () => clearTimeout(timer);
  }, [phase]);

  const value = useMemo(() => ({ begin, busy: phase !== 'idle' }), [begin, phase]);

  return (
    <ChromeTransitionContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {phase !== 'idle' && (
          <motion.div
            key="chrome-transition"
            className="pointer-events-none fixed inset-0 z-[90]"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'covering' ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: phase === 'covering' ? 0.34 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="absolute inset-0 bg-ink-950"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'covering' ? 0.92 : 0 }}
              transition={{ duration: 0.4 }}
            />
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 0.55 }}
              animate={{ scale: phase === 'covering' ? 1.9 : 3.4 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <ChromeStage variant="transition" className="h-full w-full" excitement={1.2} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ChromeTransitionContext.Provider>
  );
}
