import Image from 'next/image';

import { beliProfile, beliProfileUrl } from '@/data/beli';

/**
 * The Beli profile, as a dark ticket-shaped card.
 *
 * Ported from a standalone HTML widget. Two deliberate changes from the source:
 *
 *  - Its fonts (Fraunces / Inter / IBM Plex Mono) became the site's own three
 *    (Playfair Display / Inter / IBM Plex Mono), so the card reads as part of
 *    the page rather than an embed, and nothing extra is downloaded.
 *  - Its palette is scoped to `.beli-card` in globals.css instead of `:root`,
 *    so the dark receipt colours can't leak into the surrounding page.
 *
 * Everything is static — Beli has no public API. `beliProfile` in `data/beli.ts`
 * is the single place to update the numbers.
 */
export default function BeliProfileCard() {
  const p = beliProfile;

  return (
    <div className="beli-card relative mx-auto max-w-[420px] overflow-hidden rounded-[14px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]">
      <div className="beli-perf" aria-hidden />

      <div className="px-5 pb-7 pt-1.5 sm:px-[30px]">
        {/* header */}
        <div className="mb-[18px] flex items-center gap-4 pt-2">
          <div className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full border-2 border-[var(--bl-paper-dim)] bg-gradient-to-br from-[var(--bl-amber)] to-[var(--bl-green-dim)] font-display text-[22px] font-semibold text-[var(--bl-ink)]">
            {p.initials}
          </div>
          <div>
            <div className="font-display text-[24px] font-bold leading-[1.05] tracking-[0.2px]">
              {p.name}
            </div>
            <div className="mt-1 font-mono text-[12px] tracking-[0.3px] text-[var(--bl-amber)]">
              {p.handle}
            </div>
            <div className="mt-[3px] text-[11.5px] text-[var(--bl-paper-dim)]">🎓 {p.school}</div>
          </div>
        </div>

        {/* stats */}
        <div className="flex gap-1 text-center">
          {p.stats.map((stat) => (
            <div key={stat.label} className="flex-1">
              <div className="font-mono text-[19px] font-medium text-[var(--bl-paper)]">
                {stat.value}
              </div>
              <div className="mt-[3px] text-[9.5px] uppercase tracking-[0.08em] text-[var(--bl-paper-dim)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* badge */}
        <div className="mt-[18px] flex items-center gap-3 rounded-[10px] border border-[var(--bl-line)] bg-[var(--bl-ink-soft)] px-3.5 py-3">
          <div aria-hidden className="text-[20px] leading-none">
            🏆
          </div>
          <div>
            <div className="font-display text-[14.5px] font-semibold text-[var(--bl-amber)]">
              {p.badge.title}
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-[var(--bl-paper-dim)]">
              {p.badge.sub}
            </div>
          </div>
        </div>

        <SectionLabel>Top ranked</SectionLabel>
        <ol className="flex flex-col">
          {p.topRanked.map((item, i) => (
            <li
              key={item.name}
              className="grid grid-cols-[26px_1fr_auto] items-baseline gap-2.5 border-b border-dashed border-[var(--bl-line)] py-[9px] last:border-b-0"
            >
              <span className="font-mono text-[13px] font-medium text-[var(--bl-amber-soft)]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>
                <span className="block text-[13.8px] font-medium leading-[1.25] text-[var(--bl-paper)]">
                  {item.name}
                </span>
                <span className="mt-px block text-[11px] text-[var(--bl-paper-dim)]">
                  {item.city}
                </span>
              </span>
              <span className="whitespace-nowrap rounded-[20px] border border-[var(--bl-green-dim)] px-2 py-0.5 font-mono text-[13px] font-medium text-[var(--bl-green)]">
                {item.score}
              </span>
            </li>
          ))}
        </ol>

        <SectionLabel>Top cuisines</SectionLabel>
        <div className="mt-1 flex flex-wrap gap-2">
          {p.cuisines.map((c) => (
            <span
              key={c.name}
              className="rounded-[20px] border border-[var(--bl-line)] bg-[var(--bl-ink-soft)] px-[11px] py-[5px] font-mono text-[11px] text-[var(--bl-paper-dim)]"
            >
              <b className="font-medium text-[var(--bl-paper)]">{c.name}</b> · {c.spots} spots ·{' '}
              <span className="text-[var(--bl-green)]">{c.score}</span>
            </span>
          ))}
        </div>

        <div className="my-[18px] border-t border-dashed border-[var(--bl-line)]" />

        <div className="flex items-center justify-between">
          <a
            href={beliProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-display text-[13px] italic text-[var(--bl-paper-dim)] transition-colors hover:text-[var(--bl-paper)]"
          >
            <Image
              src="/images/logos/beli.png"
              alt=""
              aria-hidden
              width={14}
              height={18}
              className="h-[15px] w-auto rounded-[2px] bg-white/90 p-px"
            />
            ranked on <b className="font-sans font-semibold not-italic text-[var(--bl-paper)]">beli</b>
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
          <div className="font-mono text-[10.5px] text-[var(--bl-line)]">{p.memberSince}</div>
        </div>
      </div>

      <div className="beli-perf beli-perf-bottom" aria-hidden />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2.5 mt-[22px] flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--bl-paper-dim)]">
      {children}
      <span aria-hidden className="h-px flex-1 bg-[var(--bl-line)]" />
    </div>
  );
}
