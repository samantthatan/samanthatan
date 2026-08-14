'use client';

import { motion } from 'framer-motion';

import type { BeliPick } from '@/lib/types';

/** Beli-style ranked card: position, name, cuisine · neighborhood, score chip. */
export default function BeliCard({
  pick,
  rank,
  index,
}: {
  pick: BeliPick;
  rank: number;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="glossy-tile flex flex-col gap-3 p-4 sm:p-5"
    >
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-chrome-lo">
            #{String(rank).padStart(2, '0')}
          </p>
          <h2 className="mt-1.5 truncate text-[17px] font-medium leading-tight text-chrome-hi">
            {pick.name}
          </h2>
          <p className="mt-1 font-mono text-[11px] text-chrome-lo">
            {pick.cuisine} · {pick.neighborhood}
          </p>
        </div>

        <ScoreChip score={pick.score} />
      </div>

      {pick.order && (
        <p className="relative font-hand text-[17px] leading-snug text-chrome-mid">
          {pick.order}
        </p>
      )}
    </motion.article>
  );
}

function ScoreChip({ score }: { score: number }) {
  // Warmer as the score climbs — reads at a glance without needing a legend.
  const hue = 140 - Math.min(10, Math.max(0, score)) * 4;
  return (
    <span
      className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full text-[13px] font-semibold tabular-nums text-ink-950"
      style={{ backgroundColor: `hsl(${hue} 62% 74%)` }}
    >
      {score.toFixed(1)}
    </span>
  );
}
