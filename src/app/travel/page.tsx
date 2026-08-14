import type { Metadata } from 'next';

import PageShell from '@/components/layout/PageShell';
import { pageHeaders } from '@/data/pages';
import BoardingPass from '@/components/ui/BoardingPass';
import { trips } from '@/data/trips';

export const metadata: Metadata = {
  title: 'travel — samantha tan',
  description: 'Every boarding pass I never threw away.',
};

/**
 * Light, not dark — correcting an earlier misread.
 *
 * I originally built this on the dark gallery treatment, but the travel-wallet
 * reference is on paper: the passes are saturated blocks of colour, and they only
 * read as a wallet of tickets when the page behind them is white. On black they
 * lose their edges and turn into a dark grid of dark rectangles.
 */
export default function TravelPage() {
  return (
    <PageShell
      theme="light"
      eyebrow={pageHeaders.travel.eyebrow}
      intro={pageHeaders.travel.intro}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {trips.map((trip, index) => (
          <BoardingPass key={trip.id} trip={trip} index={index} />
        ))}
      </div>

      <p className="mt-14 max-w-prose font-mono text-[11px] leading-relaxed text-ink-600">
        Routes and years are real. Airline, flight number, times, gate, zone, seat and
        fare are placeholder set dressing — see the note at the top of{' '}
        <code>src/data/trips.ts</code>. Give a trip a <code>postSlug</code> and its card
        starts linking to its own write-up.
      </p>
    </PageShell>
  );
}
