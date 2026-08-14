/**
 * The work page, written as a summary rather than a résumé.
 *
 * The PDF is the résumé; this is the version you'd get if someone asked what you
 * do over coffee. Keep it in first person, keep the numbers (they're the part
 * that's actually interesting), and cut anything that sounds like a job posting.
 *
 * ── INLINE MARKUP ────────────────────────────────────────────────────────────
 * Two markers, handled by `RichText`:
 *
 *   [[like this]]         a chip — companies, roles, named things
 *   [[like this|school]]   the same, with a small icon in front
 *   ((like this))          muted — dates, figures, asides
 *
 * Icons:  school plane dance chart spark search heart trophy store code globe run
 * Logos:  northeastern nulondon morse hubspot deca akpsi bcz python aws tableau
 *         (real brand marks in public/images/logos — these win over an icon)
 * An unknown name just drops the mark, so a typo can't break the page.
 *
 * Everything else renders as plain text. Nothing else is parsed, so brackets in
 * ordinary prose are fine as long as they aren't doubled.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { WorkSection, WorkStickerPlacement } from '@/lib/types';

export const resumeHref = '/resume/samantha-tan-resume.pdf';
export const linkedinHref = 'https://www.linkedin.com/in/samanthatan304';

/** The opening two lines, above the first divider. */
export const workLead = {
  headline: '',
  body: '',
};

export const workSections: WorkSection[] = [
  {
    label: 'study',
    lines: [
      'Currently pursuing a [[B.S. Marketing Analytics & Data Science|school]] candidate at [[Northeastern|northeastern]] ((D’Amore-McKim, Class of 2028)), with a minor in Artificial Intelligence ((3.9 GPA, Dean’s List)) AND a [[M.S. Data Science|northeastern]] through the PlusOne Program (Class of 2029).',
      'I spent Spring 2025 at [[Northeastern University London|nulondon]] — my first semester abroad, and the thing that rearranged how I think about most things.',
      'On campus I dance with the [[Northeastern Dance Team|dance]] and sit on [[Alpha Kappa Psi|akpsi]] ((as VP of DEI)).',
    ],
  },
  {
    label: 'experience',
    lines: [
      'I recently wrapped up my first co-op as a [[Business Data Analyst|chart]] at [[MORSE Corp|morse]] ((Jan – Jul 2026)), a private defense contractor, where I automated financial reports for the operations team wired through ((Python, AWS S3, Power BI)) for 12+ project managers.',
      'Before that, I was a [[DATA Research Analyst|northeastern]] ((Aug – Dec 2025)), where I wrote Python scripts of market research for [[HubSpot|hubspot]], customer segmentation and presented to technical and non-technical audiences.',
    ],
  },
  {
    label: 'etc.',
    lines: [
      'Some of my favorite tools to use are [[Canva|canva]], [[Python|python]], [[SQL|code]], [[R|code]], Excel, and increasingly [[LLM tooling|spark]].',
      'I speak [[Mandarin & Cantonese|globe]].',
      'I recharge with [[long-distance running|run]], [[dance|dance]], [[being outdoors|nature]], [[culinary crafting|chef]], and an unreasonable enthusiasm for Trader Joe’s.',
    ],
  },
];

/**
 * Cut-outs scattered down the margins, drawn from the mood boards.
 *
 * Negative `x` pushes a sticker left of the text column; anything over 100 puts
 * it in the right margin. They're decoration only — `aria-hidden` and inert — so
 * deleting a line here costs nothing but the look.
 *
 * Roughly matched to what's beside them: London by the study section, pointe
 * shoes by the dance line, laptop and journal by the analyst work.
 */
export const workStickers: WorkStickerPlacement[] = [
  { kind: 'star',       x: -14, y: 2,  size: 7,  rotate: -12 },
  { kind: 'bus',        x: 103, y: 12, size: 13, rotate: 6 },
  { kind: 'unionjack',  x: -17, y: 20, size: 12, rotate: -8 },
  { kind: 'bigben',     x: 104, y: 27, size: 9,  rotate: 4 },
  { kind: 'pointe',     x: -16, y: 33, size: 11, rotate: 10 },
  { kind: 'starChrome', x: 102, y: 40, size: 6,  rotate: 14 },
  { kind: 'laptop',     x: -18, y: 47, size: 13, rotate: -5 },
  { kind: 'journal',    x: 103, y: 55, size: 12, rotate: 7 },
  { kind: 'camera',     x: -15, y: 63, size: 10, rotate: 8 },
  { kind: 'disco',      x: 104, y: 70, size: 10, rotate: -4 },
  { kind: 'vinyl',      x: -14, y: 78, size: 9,  rotate: 12 },
  { kind: 'champagne',  x: 103, y: 84, size: 8,  rotate: -9 },
  { kind: 'eiffel',     x: -15, y: 90, size: 9,  rotate: 5 },
  { kind: 'phonebox',   x: 104, y: 94, size: 9,  rotate: -6 },
];
