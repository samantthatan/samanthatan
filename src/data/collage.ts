import type { CollageItem } from '@/lib/types';

/**
 * The landing-page mood board. Positions are intentionally irregular — nudge
 * `pos`, `rotate` and `width` freely; nothing else depends on them.
 *
 * The `-cut.png` files are alpha cutouts generated from your originals (the JPGs
 * had white studio backgrounds, and two had a transparency checkerboard baked
 * in). The original JPGs are still in this folder if you want to redo them.
 */
export const collageItems: CollageItem[] = [
  {
    id: 'film',
    href: '/film',
    label: 'film',
    blurb: 'recent shots from the fujifilm xt30 iii',
    src: '/images/collage/filmstrip.jpg',
    alt: 'A strip of 35mm negatives: a Hong Kong alley, the Golden Gate Bridge in fog, two coconuts on a table',
    pos: { x: 15.5, y: 6 },
    width: 9,
    rotate: -13,
    z: 3,
  },
  {
    id: 'travel',
    href: '/travel',
    label: 'travel',
    blurb: 'the world through my eyes',
    src: '/images/collage/travel-cut.png',
    alt: 'A small pile of used boarding passes, ticket stubs and a folded paper map',
    pos: { x: 41.5, y: 5 },
    width: 17,
    rotate: 4,
    z: 4,
  },
  {
    id: 'work',
    href: '/work',
    label: 'work',
    blurb: 'the professional stuff',
    src: '/images/collage/professional-cut.png',
    alt: 'A small pale figurine wearing chunky glasses, sitting cross-legged and reading a green book',
    pos: { x: 73.5, y: 6 },
    width: 13,
    rotate: 7,
    z: 3,
  },
  {
    id: 'wellness',
    href: '/wellness',
    label: 'moving',
    blurb: 'everything ends up on strava',
    src: '/images/collage/fitness.png',
    alt: 'Three people standing on a rocky summit with their arms raised, mountains behind them',
    pos: { x: 13.0, y: 58 },
    width: 14,
    rotate: -6,
    z: 2,
  },
  {
    id: 'food',
    href: '/food',
    label: 'food',
    blurb: 'the phone eats first',
    src: '/images/collage/food-cut.png',
    alt: 'A cartoon slice of toast with a smiling face, arms and legs',
    pos: { x: 72.0, y: 58 },
    width: 16,
    rotate: 3,
    z: 3,
  },
  {
    id: 'fleetwood',
    href: null,
    kind: 'album',
    label: 'rumours',
    blurb: 'FAVORITE ALBUM OF ALL TIME... hover to hear it',
    src: '/images/collage/fleetwood-cut.png',
    alt: 'Fleetwood Mac Rumours album cover beside its vinyl record',
    // Moved up into the gap the style object left behind.
    pos: { x: 42.5, y: 68 },
    width: 15,
    rotate: 6,
    z: 5,
  },
];
