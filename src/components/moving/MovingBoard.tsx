'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

import Sticker from '@/components/about/Sticker';
import { movingBoard, stravaEmbed, stravaHref } from '@/data/wellness';

import MovingSticker from './MovingSticker';

/**
 * The moving page as a scrapbook spread.
 *
 * Two photos — a stamp-framed one of the race, and a Strava activity card taped
 * over the finish-line view — with cut-outs scattered around them and one line
 * of copy underneath. The word "Strava" in that line is the link off-site.
 *
 * Laid out on a grid rather than absolute coordinates so it survives narrow
 * screens: the two photos stack, the cut-outs that would collide are dropped.
 * The mockup this is based on is a fixed-size canvas; a web page isn't.
 */
/**
 * A caption that covers its photo on hover.
 *
 * It's in the DOM at all times rather than injected on hover, so screen readers
 * and search engines get the text either way. On devices that can't hover —
 * phones, tablets — it just stays visible, because a caption you can only reach
 * with a mouse is a caption half your visitors never see.
 *
 * Sits above the Strava stat overlay (`z-10`) so the two don't fight.
 */
function PhotoCaption({ text }: { text: string }) {
  return (
    <div
      className="absolute inset-0 z-10 flex items-center justify-center bg-[rgb(8_8_10_/_0.88)] p-6 opacity-100 transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
    >
      <p className="max-w-[34ch] text-center font-mono text-[12px] leading-[1.85] text-white [text-shadow:0_1px_3px_rgb(0_0_0_/_0.5)] sm:text-[13px]">
        {text}
      </p>
    </div>
  );
}

export default function MovingBoard() {
  const reduceMotion = useReducedMotion();
  const { headline, stamp, race } = movingBoard;

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className="relative isolate mx-auto max-w-[1080px] px-2 pb-40">
      {/* ── cut-outs ─────────────────────────────────────────────────────── */}
      <MovingSticker
        kind="sun"
        className="pointer-events-none absolute -right-2 -top-6 -z-10 hidden w-[15%] sm:block"
      />
      <MovingSticker
        kind="runner"
        className="pointer-events-none absolute -left-2 bottom-1.5 -z-10 hidden w-[14%] lg:block"
      />
      <MovingSticker
        kind="mountain"
        className="pointer-events-none absolute bottom-1.5 left-[77%] -z-10 hidden w-[15%] lg:block"
      />
      <div aria-hidden className="pointer-events-none absolute right-[3%] top-[52%] hidden w-[9%] xl:block">
        <Sticker kind="star" seed={4} className="h-auto w-full" />
      </div>
      <div aria-hidden className="pointer-events-none absolute right-[13%] top-[64%] hidden w-[7%] xl:block">
        <Sticker kind="star" seed={9} className="h-auto w-full" />
      </div>

      {/* ── the two photos ───────────────────────────────────────────────── */}
      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
        <motion.figure
          {...rise(0)}
          className="relative z-[1] m-0 mx-auto w-[78%] max-w-[360px] md:mt-10"
          style={{ rotate: '-1.5deg' }}
        >
          <div className="stamp-frame">
            <div className="group relative aspect-[4/5] overflow-hidden bg-ink-800">
              <Image src={stamp.src} alt={stamp.alt} fill sizes="(min-width:768px) 340px, 78vw" className="object-cover" />
              <PhotoCaption text={stamp.caption} />
            </div>
          </div>
        </motion.figure>

        <motion.figure {...rise(0.12)} className="relative m-0 mx-auto w-[86%] max-w-[420px]">
          {/* tape, holding the card down */}
          <span
            aria-hidden
            className="washi absolute -left-5 -top-4 z-[3] h-8 w-32 -rotate-[8deg]"
          />
          <div className="group relative aspect-square overflow-hidden bg-ink-800 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.45)]">
            <Image src={race.src} alt={race.alt} fill sizes="(min-width:768px) 400px, 86vw" className="object-cover" />

            {/* Strava activity overlay, as the app exports it */}
            <div className="absolute inset-0 flex flex-col justify-start gap-3 p-5 text-white">
              {race.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/75">
                    {stat.label}
                  </p>
                  <p className="font-mono text-[17px] font-medium leading-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
                    {stat.value}
                  </p>
                </div>
              ))}
              <p className="mt-auto font-mono text-[11px] font-semibold tracking-[0.22em] text-[#fc5200]">
                STRAVA
              </p>
            </div>

            <PhotoCaption text={race.caption} />
          </div>
        </motion.figure>
      </div>

      {/* yoga figure, left of the stamp */}
      <MovingSticker
        kind="yoga"
        className="pointer-events-none absolute bottom-[24%] left-[2%] -z-10 hidden w-[9%] xl:block"
      />
      {/* duck and cat down by the line */}
      <MovingSticker
        kind="duck"
        className="pointer-events-none absolute bottom-1.5 left-[22%] -z-10 hidden w-[10%] lg:block"
      />
      <MovingSticker
        kind="cat"
        className="pointer-events-none absolute bottom-1.5 left-[58%] -z-10 hidden w-[9%] lg:block"
      />

      {/* daisies tucked against the second photo */}
      <MovingSticker
        kind="daisies"
        className="pointer-events-none absolute left-[47%] top-[38%] -z-10 hidden w-[11%] md:block"
      />

      {/* ── live widget ──────────────────────────────────────────────────── */}
      {stravaEmbed && (
        <motion.div {...rise(0.18)} className="relative z-[2] mt-16 flex justify-center">
          <div className="rounded-md bg-white/70 p-3 shadow-[0_10px_26px_-16px_rgba(0,0,0,0.4)]">
            <p className="mb-2 text-center font-mono text-[9px] uppercase tracking-[0.22em] text-chrome-lo">
              this week
            </p>
            {/*
              Strava serves these at a fixed size and they can't be made fluid,
              so it gets its own centred card rather than being stretched.
              `loading` keeps a third-party frame off the critical path.
            */}
            <iframe
              src={stravaEmbed.src}
              title={stravaEmbed.title}
              width={stravaEmbed.width}
              height={stravaEmbed.height}
              loading="lazy"
              scrolling="no"
              className="block max-w-full border-0"
            />
          </div>
        </motion.div>
      )}

      {/* ── the line ─────────────────────────────────────────────────────── */}
      <motion.p
        {...rise(0.22)}
        className="relative z-[2] mt-16 text-center font-mono text-[14px] leading-[1.9] text-ink-800 sm:text-[16.5px]"
      >
        {headline.before}
        <a
          href={stravaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#fc5200] underline decoration-[#fc5200]/35 underline-offset-4 transition-colors hover:decoration-[#fc5200]"
        >
          {headline.link}
          <span aria-hidden> ↗</span>
        </a>
        {headline.after}
      </motion.p>

      {/*
        Strava's own follow badge. Their snippet hides an <img> inside the link
        purely to carry the alt text; a labelled anchor does the same job without
        shipping an invisible image, and keeps the sprite as a background where
        the hover state lives.
      */}
      <motion.div {...rise(0.28)} className="relative z-[2] mt-6 flex justify-center">
        <a
          href={stravaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="strava-follow"
          aria-label="Follow Samantha on Strava (opens in a new tab)"
        />
      </motion.div>
    </div>
  );
}
