/**
 * Shared content types. Every page reads from `src/data/*` through these, so
 * adding a trip / photo / restaurant is a data edit, never a JSX edit.
 */

export type Route =
  | '/about'
  | '/film'
  | '/wellness'
  | '/food'
  | '/travel'
  | '/work';

/** One clickable object on the landing collage. */
export interface CollageItem {
  id: string;
  /** Where clicking takes you. `null` = non-navigating object (e.g. the album). */
  href: Route | null;
  /**
   * An off-site destination, used instead of `href`. Opens in a new tab, because
   * leaving the site entirely from a decorative object is a surprise otherwise.
   */
  external?: string;
  label: string;
  /** Short line shown on hover + used as the mobile list subtitle. */
  blurb: string;
  src: string;
  alt: string;
  /** Desktop placement, in % of the hero canvas. Deliberately un-gridded. */
  pos: { x: number; y: number };
  /** Width in vw units at desktop; height follows the image aspect ratio. */
  width: number;
  /** Resting rotation in degrees — the hand-pinned-it-there look. */
  rotate: number;
  /** Stacking order within the collage. */
  z: number;
  /** Renders the Spotify preview embed instead of a link (Fleetwood Mac). */
  kind?: 'image' | 'album';
}

export interface GalleryTileData {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  /** Bento footprint. Tiles vary in size to break the grid rhythm. */
  span: 'sm' | 'md' | 'tall' | 'wide' | 'lg';
  /** Optional focal point for object-position cropping. */
  focus?: string;
}

export interface Trip {
  id: string;
  airline: string;
  flightNo: string;
  /** Human-readable month + year, e.g. "SEP 2024". */
  date: string;
  from: { city: string; code: string };
  to: { city: string; code: string };
  destination: string;
  departure: string;
  gate: string;
  zone: string;
  seat: string;
  carryOn: 'Yes' | 'No';
  fare: '$' | '$$' | '$$$';
  /** Boarding-pass colour. Tailwind-safe hex. */
  color: string;
  /** Set later when a per-destination blog post exists: '/travel/london'. */
  postSlug?: string;
  note?: string;
}

/** One photo in a trip's collage. */
export interface TripPhoto {
  src: string;
  alt: string;
  /** Handwritten line under the print. */
  caption?: string;
  /** Small uppercase tag beside the number, e.g. 'HERENGRACHT'. */
  label?: string;
  /**
   * Two-line serif display title laid over the photo. `top` sets in roman,
   * `bottom` in italic — that contrast is what makes it read as editorial
   * rather than as a caption that wandered onto the image.
   */
  title?: { top: string; bottom: string };
  layout: SpreadLayout;
}

/**
 * One photo's place on a scattered magazine spread.
 *
 * `x`/`w` are percentages of the canvas width, `y` a percentage of its height.
 * The canvas has a fixed aspect ratio (SPREAD_ASPECT) so those two axes stay in
 * a predictable relationship and slots can be authored by eye.
 *
 * Each slot also fixes an `aspect` for the crop. That's what makes overlaps
 * controllable: if heights came from the photos' own proportions, a portrait
 * where a landscape was expected would shunt everything below it.
 */
export interface SpreadSlot {
  x: number;
  y: number;
  w: number;
  /** Crop ratio, width / height. 1.5 = landscape, 0.75 = portrait. */
  aspect: number;
  rotate: number;
  /** Stacking order. Higher sits on top of its neighbours. */
  z: number;
}

/** A trip's photo collage, keyed by the trip's `postSlug`. */
export interface TripGallery {
  slug: string;
  /** Shown under the boarding pass, in your voice. */
  intro?: string;
  photos: TripPhoto[];
}

export interface BeliPick {
  id: string;
  name: string;
  cuisine: string;
  neighborhood: string;
  /** Beli-style score out of 10. */
  score: number;
  /** What you actually order. */
  order?: string;
  image?: string;
}

/**
 * Where a print sits on the editorial spread.
 *
 * The spread is a CSS multi-column flow (3 columns on desktop, 2 on tablet, 1 on
 * mobile), so prints pack tightly against whatever is above them instead of
 * being stretched onto grid rows. Items appear in array order, filling down each
 * column.
 *
 * Everything here is optional jitter — the defaults produce a plain column, and
 * varying `width` / `offsetX` / `rotate` is what stops it reading as a grid.
 */
export interface SpreadLayout {
  /** Width as a % of its column. Default 100. Vary it — this is the main lever. */
  width?: number;
  /** Nudge right as a % of the column, for horizontal jitter. Default 0. */
  offsetX?: number;
  /** Vertical nudge in rem. Negative pulls up toward the item above. */
  offsetY?: number;
  /** Tilt in degrees, like a print taped down slightly crooked. */
  rotate?: number;
  /**
   * Crop ratio (width / height) for this photo, overriding the template slot.
   * Set it when the slot's crop fights the photo — a portrait dropped into a
   * landscape slot loses half its height. Omit it to use the template's.
   */
  aspect?: number;
}

export interface FilmPhoto {
  kind: 'photo';
  id: string;
  src: string;
  alt: string;
  /** The handwritten line beside the print. This is the editorial layer. */
  caption?: string;
  location?: string;
  /** Free-text stock note, e.g. "Portra 400". */
  stock?: string;
  layout: SpreadLayout;
}

/** A standalone handwritten block sitting in the whitespace between prints. */
export interface FilmNote {
  kind: 'note';
  id: string;
  body: string;
  layout: SpreadLayout;
}

export type SpreadItem = FilmPhoto | FilmNote;

/** Torn-edge texture patches that anchor a page's corners. */
export type TextureKind =
  | 'mosaic-green'
  | 'mosaic-pink'
  | 'azulejo'
  | 'lace'
  | 'rug';

/** Where a texture patch sits, and how big. `size` is % of the board width. */
export interface AboutTexture {
  kind: TextureKind;
  corner: 'tl' | 'tr' | 'bl' | 'br';
  size: number;
  opacity?: number;
  seed?: number;
}

/** Hand-drawn scrapbook marks available to the about board. */
export type StickerKind = 'star' | 'sparkle' | 'burst' | 'flower' | 'crown';

/**
 * A polaroid in the about page's right-hand column.
 *
 * Fixed position, not draggable — `rotate` is the only placement knob, so the
 * prints sit slightly crooked rather than lining up like a grid.
 */
export interface AboutPhoto {
  src: string;
  alt: string;
  /** Handwritten line under the print, e.g. 'me :)'. */
  caption: string;
  /** Tilt in degrees. */
  rotate: number;
}

/** A sticker's resting place on the board. */
export interface AboutSticker {
  kind: StickerKind;
  x: number;
  y: number;
  /** Size in % of the board width. */
  size: number;
  rotate: number;
  paper?: boolean;
}

/** Cut-outs for the moving board. See `MovingSticker`. */
export type MovingStickerKind =
  | 'sun'
  | 'daisies'
  | 'mountain'
  | 'runner'
  | 'yoga'
  | 'duck'
  | 'cat';

/** One Strava figure on the activity card. */
export interface MovingStat {
  label: string;
  value: string;
}

/** Scrapbook cut-outs for the work page margins. See `WorkSticker`. */
export type WorkStickerKind =
  | 'bus'
  | 'phonebox'
  | 'unionjack'
  | 'bigben'
  | 'pointe'
  | 'disco'
  | 'eiffel'
  | 'champagne'
  | 'vinyl'
  | 'laptop'
  | 'journal'
  | 'camera'
  | 'star'
  | 'starChrome';

/**
 * Where a cut-out sits. `x`/`y` are percentages of the page column, so they can
 * be negative to push a sticker out into the margin beside the text.
 */
export interface WorkStickerPlacement {
  kind: WorkStickerKind;
  x: number;
  y: number;
  /** Width as a % of the column. */
  size: number;
  rotate: number;
}

/** Icons available to the work page's inline chips. See `WorkIcon`. */
export type WorkIconName =
  | 'school'
  | 'plane'
  | 'dance'
  | 'chart'
  | 'spark'
  | 'search'
  | 'heart'
  | 'trophy'
  | 'store'
  | 'code'
  | 'globe'
  | 'run'
  | 'chef'
  | 'nature';

/**
 * One labelled block on the work page — a small uppercase heading and a few
 * conversational lines. See `work.ts` for the inline `[[chip]]` / `((muted))`
 * markup the lines may contain.
 */
export interface WorkSection {
  /** Small uppercase label, e.g. "experience". */
  label: string;
  lines: string[];
}

