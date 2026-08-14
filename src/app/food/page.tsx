import type { Metadata } from 'next';
import Image from 'next/image';

import PageShell from '@/components/layout/PageShell';
import { pageHeaders } from '@/data/pages';
import BeliCard from '@/components/ui/BeliCard';
import BeliProfileCard from '@/components/ui/BeliProfileCard';
import { beliHandle, beliPicks, beliProfileUrl } from '@/data/beli';

export const metadata: Metadata = {
  title: 'food — samantha tan',
  description: 'Ranked, obviously.',
};

export default function FoodPage() {
  const sorted = [...beliPicks].sort((a, b) => b.score - a.score);

  return (
    <PageShell
      eyebrow={pageHeaders.food.eyebrow}
      intro={pageHeaders.food.intro}
    >
      <a
        href={beliProfileUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="group inline-flex items-center gap-3 rounded-full border border-white/12 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-chrome-mid transition-colors hover:border-white/30 hover:text-chrome-hi"
      >
        <Image
          src="/images/logos/beli.png"
          alt=""
          aria-hidden
          width={20}
          height={25}
          className="h-5 w-auto rounded-[3px] bg-chrome-hi p-0.5"
        />
        {beliHandle} on beli
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
          ↗
        </span>
      </a>

      <div className="mt-10">
        <BeliProfileCard />
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {sorted.map((pick, index) => (
          <BeliCard key={pick.id} pick={pick} rank={index + 1} index={index} />
        ))}
      </div>

      <p className="mt-12 max-w-prose font-mono text-[11px] leading-relaxed text-chrome-lo">
        These cards are curated by hand in{' '}
        <code className="text-chrome-mid">src/data/beli.ts</code> — no live Beli API call,
        so nothing breaks if their endpoints change.
      </p>
    </PageShell>
  );
}
