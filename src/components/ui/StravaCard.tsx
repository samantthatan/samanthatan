'use client';

import { motion } from 'framer-motion';

import { stravaEmbedActivityId, stravaHandle, stravaProfileUrl } from '@/data/wellness';

/**
 * Strava presence. If `stravaEmbedActivityId` is set in the data file we render
 * their official embed iframe; otherwise a styled card links out to the profile.
 * The embed needs a numeric id from an activity's Share menu — see the comment in
 * `src/data/wellness.ts`.
 */
export default function StravaCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glossy-tile p-5 sm:p-6"
    >
      <div className="relative flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-chrome-lo">
            on strava
          </p>
          <p className="mt-1.5 text-[17px] font-medium text-chrome-hi">{stravaHandle}</p>
        </div>
        <span
          aria-hidden
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#fc4c02] text-ink-950"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.8 10.2 11.4 5.4 4.8 18.6h4.3l2.3-4.6 2.3 4.6h4.2l-4.1-8.4Z" />
          </svg>
        </span>
      </div>

      {stravaEmbedActivityId ? (
        <div className="relative mt-5 overflow-hidden rounded-xl">
          <iframe
            title="Recent Strava activity"
            src={`https://strava-embeds.com/activity/${stravaEmbedActivityId}`}
            height="405"
            loading="lazy"
            className="w-full border-0"
          />
        </div>
      ) : (
        <p className="relative mt-4 font-hand text-[19px] leading-snug text-chrome-mid">
          Come find me — most of it is slow miles along the river, and I&apos;m always
          up for company.
        </p>
      )}

      <a
        href={stravaProfileUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="group relative mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-chrome-mid transition-colors hover:text-chrome-hi"
      >
        follow along
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
          ↗
        </span>
      </a>
    </motion.div>
  );
}
