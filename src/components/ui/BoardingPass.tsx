'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

import type { Trip } from '@/lib/types';

/**
 * Airline-ticket card from the travel-wallet reference: airline wordmark and
 * flight/date on the stub row, big origin → destination codes, then the
 * departure/gate/zone/seat strip and the destination + fare footer.
 *
 * If a trip has a `postSlug`, the whole card becomes a link — that's the hook for
 * per-destination blog posts later, with no layout change needed.
 */
interface Props {
  trip: Trip;
  index: number;
  /**
   * Wrap the card in a link to its trip page. Off on the trip page itself, where
   * the card would otherwise link to the page you're already on.
   */
  asLink?: boolean;
}

export default function BoardingPass({ trip, index, asLink = true }: Props) {
  const card = (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, rotate: index % 2 === 0 ? -0.5 : 0.5 }}
      className="relative flex h-full flex-col overflow-hidden rounded-[14px] p-4 text-white shadow-[0_14px_30px_-18px_rgba(0,0,0,0.35)] sm:p-5"
      style={{ backgroundColor: trip.color }}
    >
      {/* Glossy sheen so the passes sit in the same material world as the chrome */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(150deg,rgba(255,255,255,0.20)_0%,transparent_38%,transparent_72%,rgba(255,255,255,0.07)_100%)]"
      />

      <header className="relative flex items-start justify-between gap-3">
        <p className="max-w-[55%] text-[15px] font-semibold leading-tight tracking-tight sm:text-[17px]">
          {trip.airline}
        </p>
        <div className="flex gap-4 text-right">
          <div>
            <p className="text-[7px] uppercase tracking-[0.16em] text-white/65">flight</p>
            <p className="text-[10px] tabular-nums">{trip.flightNo}</p>
          </div>
          <div>
            <p className="text-[7px] uppercase tracking-[0.16em] text-white/65">date</p>
            <p className="text-[10px] tabular-nums">{trip.date}</p>
          </div>
        </div>
      </header>

      <div className="relative mt-5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[8px] uppercase tracking-[0.14em] text-white/70">
            {trip.from.city}
          </p>
          <p className="text-[8px] uppercase tracking-[0.14em] text-white/70">
            {trip.to.city}
          </p>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="text-[30px] font-light leading-none tracking-tight sm:text-[38px]">
            {trip.from.code}
          </p>
          <PlaneIcon />
          <p className="text-[30px] font-light leading-none tracking-tight sm:text-[38px]">
            {trip.to.code}
          </p>
        </div>
      </div>

      <dl className="relative mt-5 grid grid-cols-5 gap-1.5">
        {[
          ['departure', trip.departure],
          ['gate', trip.gate],
          ['zone', trip.zone],
          ['seat', trip.seat],
          ['carry on', trip.carryOn],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[7px] uppercase leading-tight tracking-[0.12em] text-white/65">
              {label}
            </dt>
            <dd className="text-[10px] tabular-nums sm:text-[11px]">{value}</dd>
          </div>
        ))}
      </dl>

      {/* Perforation */}
      <div aria-hidden className="relative mt-4 border-t border-dashed border-white/25" />

      <footer className="relative mt-3 flex items-end justify-between gap-3 pt-1">
        <div>
          <p className="text-[7px] uppercase tracking-[0.16em] text-white/65">destination</p>
          <p className="text-[17px] font-light uppercase leading-tight tracking-tight sm:text-[20px]">
            {trip.destination}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[7px] uppercase tracking-[0.16em] text-white/65">fare</p>
          <p className="text-[13px]">{trip.fare}</p>
        </div>
      </footer>

      {trip.note && (
        <p className="relative mt-3 text-[11px] italic leading-snug text-white/80">
          {trip.note}
        </p>
      )}

      {trip.postSlug && (
        <p className="relative mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/85">
          read the trip →
        </p>
      )}
    </motion.article>
  );

  if (!trip.postSlug || !asLink) return card;

  return (
    <Link
      href={`/travel/${trip.postSlug}`}
      className="block h-full rounded-[14px] outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)]"
    >
      {card}
    </Link>
  );
}

function PlaneIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      aria-hidden
      fill="currentColor"
      className="shrink-0 opacity-90"
    >
      <path d="M21 16v-2l-8-2.5V6.5a1.5 1.5 0 0 0-3 0v5L2 14v2l8-1.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5L21 16Z" />
    </svg>
  );
}
