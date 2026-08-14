import type { Metadata } from 'next';

import PageShell from '@/components/layout/PageShell';
import { pageHeaders } from '@/data/pages';
import MovingBoard from '@/components/moving/MovingBoard';
import StravaStats from '@/components/moving/StravaStats';
import { getStravaStats } from '@/lib/strava';

export const metadata: Metadata = {
  title: 'moving — samantha tan',
  description: 'Running, dancing, and everything that ends up on Strava.',
};

/**
 * Moving, as a scrapbook page rather than a stats dashboard.
 *
 * The old version listed six practices; this is the collage the mockup asked
 * for. `practices` is still exported from `data/wellness.ts` if that section
 * is ever wanted back.
 */
export default async function WellnessPage() {
  // Returns null until the Strava credentials are in .env.local — the panel is
  // additive, so the board renders exactly as it does now without it.
  const stats = await getStravaStats();

  return (
    <PageShell theme="light" eyebrow={pageHeaders.moving.eyebrow}>
      <MovingBoard />
      {stats && <StravaStats stats={stats} />}
    </PageShell>
  );
}
