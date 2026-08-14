import type { FilmPhoto, SpreadItem } from '@/lib/types';

/**
 * The film spread — laid out like a magazine photo essay rather than a grid.
 *
 * ── HOW THE LAYOUT WORKS ─────────────────────────────────────────────────────
 * A CSS multi-column flow: 3 columns on desktop, 2 on tablet, 1 on mobile.
 * Prints pack tightly under whatever is above them, so there are no dead rows.
 * Items appear in array order, filling down each column — move an entry up or
 * down the array to move it earlier or later on the page.
 *
 * Each item can set (all optional):
 *   width    % of its column, default 100. THE MAIN LEVER — vary it.
 *   offsetX  % nudge to the right, for horizontal jitter
 *   offsetY  rem nudge up (negative) or down
 *   rotate   degrees of tilt
 *
 * Irregularity is the point. If neighbours share a width it starts looking like
 * a contact sheet; mix 100 / 78 / 62 and let the notes breathe in the gaps.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * CAPTIONS: the ones below are drafts. They describe what's in the frame but
 * they're not your voice and they don't know what actually happened — rewrite
 * them. The handwriting font makes short, offhand lines read best.
 */
export const filmSpread: SpreadItem[] = [
  {
    kind: 'note',
    id: 'intro',
    body: 'one shot per frame, no second try. it’s the only thing that makes me slow down and look at where i actually am.',
    layout: { width: 92, rotate: -1.5 },
  },
  {
    kind: 'photo',
    id: 'f1',
    src: '/images/film/frame-01.jpg',
    alt: 'A narrow alley of stacked apartments and scaffolding, stairs climbing out of frame',
    caption: 'every building leaning into the next one.',
    location: 'Hong Kong',
    stock: 'Portra 400',
    layout: { width: 100, rotate: 1.5 },
  },
  {
    kind: 'photo',
    id: 'f2',
    src: '/images/film/frame-02.jpg',
    alt: 'The Golden Gate Bridge with fog rolling over the headlands',
    caption: 'the fog got there before i did.',
    location: 'San Francisco, CA',
    stock: 'Portra 400',
    layout: { width: 86, offsetX: 8, rotate: -1.5 },
  },
  {
    kind: 'note',
    id: 'note-2',
    body: 'i never remember what i shot until the scans come back. that’s half of why i like it.',
    layout: { width: 88, offsetX: 4, rotate: 1 },
  },
  {
    kind: 'photo',
    id: 'f3',
    src: '/images/film/frame-03.jpg',
    alt: 'Two coconuts with straws on a wooden table against a marble wall',
    caption: 'lunch, mostly.',
    location: 'Somewhere warm',
    stock: 'Gold 200',
    layout: { width: 72, offsetX: 14, rotate: -2.5 },
  },

  /* ───────────────────────────────────────────────────────────────────────────
   * THE THREE YOU SENT — uncomment once the files exist.
   *
   * I can see them in our conversation but can't save chat attachments to disk,
   * and they're inside your Photos library rather than sitting as loose files.
   * To add them:
   *   1. export the three as JPEG into `incoming/`
   *   2. run `python3 scripts/import_photos.py`
   *   3. it prints entries like these with the real filenames — swap them in
   *      below, uncomment, and delete this block
   *
   * The alt text is accurate (written from the images). Captions and locations
   * are guesses — the first two look like Guilin and the Great Wall, but you
   * were there and I wasn't, so fix them.
   *
  {
    kind: 'photo',
    id: 'f4',
    src: '/images/film/frame-04.jpg',
    alt: 'Green gondola cars strung across misty terraced rice fields, ridgelines fading into cloud',
    caption: 'the cable line disappeared into the cloud and just kept going.',
    location: 'Longji rice terraces, Guilin',
    stock: '',
    layout: { width: 100, rotate: -1 },
  },
  {
    kind: 'photo',
    id: 'f5',
    src: '/images/film/frame-05.jpg',
    alt: 'A stone archway on the Great Wall framing green mountains and a watchtower below',
    caption: 'framed by the wall itself.',
    location: 'Mutianyu, Great Wall',
    stock: '',
    layout: { width: 76, offsetX: 10, rotate: 2 },
  },
  {
    kind: 'photo',
    id: 'f6',
    src: '/images/film/frame-06.jpg',
    alt: 'The Golden Gate Bridge in full sun with a bank of fog spilling over the far headland',
    caption: 'same bridge, clearer day.',
    location: 'San Francisco, CA',
    stock: '',
    layout: { width: 90, rotate: -2 },
  },
   * ─────────────────────────────────────────────────────────────────────────── */
];

/** Just the photos, in spread order — drives the lightbox and its prev/next. */
export const filmPhotos: FilmPhoto[] = filmSpread.filter(
  (item): item is FilmPhoto => item.kind === 'photo',
);
