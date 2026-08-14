import type { StravaSummary } from '@/lib/strava';

/**
 * Your Strava numbers, rendered as part of the page.
 *
 * This is what the iframe was meant to be: same information, no sign-in wall,
 * and styled like the rest of the board instead of a grey box in Strava's font.
 *
 * Presentational and server-safe — the fetch happens in the page, so nothing
 * here needs to be a client component.
 */
export default function StravaStats({ stats }: { stats: StravaSummary }) {
  const cells = [
    { label: 'last 4 weeks', value: `${stats.recent.miles} mi`, sub: `${stats.recent.runs} runs` },
    { label: 'this year', value: `${stats.ytd.miles} mi`, sub: `${stats.ytd.hours} hours` },
    { label: 'all time', value: `${stats.allTime.miles} mi`, sub: `${stats.allTime.runs} runs` },
  ];

  return (
    <div className="relative z-[2] mt-16 flex justify-center">
      <div className="rounded-md bg-white/70 px-6 py-5 shadow-[0_10px_26px_-16px_rgba(0,0,0,0.4)]">
        <p className="mb-4 text-center font-mono text-[9px] uppercase tracking-[0.22em] text-chrome-lo">
          running, according to strava
        </p>
        <dl className="grid grid-cols-3 gap-x-8 gap-y-1 text-center sm:gap-x-12">
          {cells.map((cell) => (
            <div key={cell.label}>
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-chrome-lo">
                {cell.label}
              </dt>
              <dd className="mt-1.5 font-mono text-[19px] font-medium leading-none text-[#fc5200]">
                {cell.value}
              </dd>
              <dd className="mt-1 font-mono text-[10px] text-ink-700">{cell.sub}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
