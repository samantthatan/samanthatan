import type { Metadata } from 'next';
import Image from 'next/image';

import PageShell from '@/components/layout/PageShell';
import { pageHeaders } from '@/data/pages';
import RichText from '@/components/work/RichText';
import WorkSticker from '@/components/work/WorkSticker';
import { linkedinHref, resumeHref, workLead, workSections, workStickers } from '@/data/work';

export const metadata: Metadata = {
  title: 'work — samantha tan',
  description: 'A plain-language summary of what I do, with the résumé a click away.',
};

/**
 * Work, as a summary rather than a CV.
 *
 * The page is deliberately prose: labelled sections of a few sentences each,
 * with companies and roles picked out as inline chips so it stays scannable
 * without turning into bullet soup. Anyone who wants the formal version takes
 * the PDF in the corner — which is why that button sits at the top, before the
 * reader has invested in reading anything.
 */
export default function WorkPage() {
  return (
    <PageShell theme="light" eyebrow={pageHeaders.work.eyebrow}>
      <div className="relative mx-auto max-w-[74ch]">
        {/* Cut-outs in the margins. Hidden below xl, where there is no margin
            to put them in without crowding the text. */}
        {workStickers.map((sticker, i) => (
          <div
            key={`${sticker.kind}-${i}`}
            aria-hidden
            className="pointer-events-none absolute -z-10 hidden xl:block"
            style={{
              left: `${sticker.x}%`,
              top: `${sticker.y}%`,
              width: `${sticker.size}%`,
              rotate: `${sticker.rotate}deg`,
            }}
          >
            <WorkSticker kind={sticker.kind} className="h-auto w-full" />
          </div>
        ))}

        {/* Ways out: the résumé, and the fuller professional record. */}
        <div className="mb-10 flex flex-wrap items-center justify-end gap-2.5">
          <a
            href={linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--paper-edge)] bg-white/60 px-4 py-2 font-mono text-[11px] text-ink-700 transition-colors duration-300 hover:border-ink-600 hover:text-ink-900"
          >
            <Image
              src="/images/logos/linkedin.png"
              alt=""
              aria-hidden
              width={16}
              height={16}
              className="h-[1.15em] w-[1.15em] shrink-0 rounded-[3px] object-contain"
            />
            linkedin
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>

          <a
            href={resumeHref}
            download
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--paper-edge)] bg-white/60 px-4 py-2 font-mono text-[11px] text-ink-700 transition-colors duration-300 hover:border-ink-600 hover:text-ink-900"
          >
            i prefer a pdf
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>

        {/* Both are optional — the copy file can drop them entirely. */}
        {workLead.headline && (
          <p className="font-mono text-[15px] leading-[1.9] text-ink-800 sm:text-[16.5px]">
            <RichText text={workLead.headline} />
          </p>
        )}
        {workLead.body && (
          <p className="mt-4 font-mono text-[13.5px] leading-[2.1] text-ink-800 sm:text-[14.5px]">
            {workLead.body}
          </p>
        )}

        {workSections.map((section) => (
          <section
            key={section.label}
            className="mt-10 border-t border-[var(--paper-edge)] pt-7"
          >
            <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-chrome-lo">
              {section.label}
            </h2>
            <div className="mt-4 space-y-3.5">
              {section.lines.map((line, i) => (
                <p
                  key={i}
                  className="font-mono text-[13.5px] leading-[2.1] text-ink-800 sm:text-[14.5px]"
                >
                  <RichText text={line} />
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
