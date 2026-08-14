import type { AboutPhoto, AboutSticker, AboutTexture } from '@/lib/types';

/**
 * The About letter. Prose lives here so you can rewrite it without touching the
 * page component — it's your voice, so treat what's below as a first draft and
 * make it sound like you.
 */
export const letter = {
  salutation: 'Hi, I’m Samantha!',
  paragraphs: [
"I made this website as a way to release my inner creativity. Creating this webiste has also allowed me to get to know myself better too!",

"In a nutshell, I'm an ENFJ-A, someone who finds any opportunity to be active, and a ceramics enthusiast. I'm studying Marketing Analytics and Data Science at Northeastern, and I studied in London my first year of college. First year, brand new city, no idea what I was doing — and it rewired my brain chemistry. Growing up in the Bay Area, my high school was 96% Asian, so when I went abroad, I was definitely shocked. I met people from such diverse backgrounds and while it was hard to acclimate to at first, it made me appreciate the process of putting myself in a new environment and being uncomfortable. I learned that being a little lost is usually the interesting part, and London is where I picked up the habit of saying yes to the weekend trip even when the flight leaves at 6am.",
  
"Outside of work and school, I play around with photography, because it forces me to slow down and only take one shot. I find new ways to stay active: dance, pickleball, boxing, hot pilates, hiking, running... the list goes on. I rank every restaurant I go to, which my friends find either useful or unbearable. And I have an obsession with greek yogurt bowls -- sweet OR savory",

"I'm hoping this website lets you learn a little bit more about me! I'm naturally very curious and always looking for ways to grow, so feel free to reach out!",
  ],
  signoff: 'Anyway — poke around. I hope you find something good.',
  signature: 'Sam Tan',
} as const;


/**
 * Polaroids in the right-hand column.
 *
 * Fixed in place — `rotate` is the only knob, so they sit slightly crooked
 * instead of lining up like a grid.
 *
 * All three are your own photos now, in `public/images/about/`.
 */
export const aboutPhotos: AboutPhoto[] = [
  {
    src: '/images/about/me.jpg',
    alt: 'Samantha standing in a doorway in a floral slip dress, laughing, with karst peaks and a lawn behind her',
    caption: 'me :)',
    rotate: 3.5,
  },
  {
    src: '/images/about/dance.jpg',
    alt: 'Samantha in a one-handed handstand against a pale studio backdrop, legs split wide overhead',
    caption: 'favorite activity',
    rotate: -4,
  },
  {
    src: '/images/about/home.jpg',
    alt: 'The Boston skyline across the Charles River on a clear afternoon, small sailboats scattered on the water',
    caption: 'home right now',
    rotate: -2.5,
  },
];

/**
 * Scrapbook marks scattered behind and between the photos. Purely decorative —
 * they carry `aria-hidden` and no meaning, so nothing is lost without them.
 */
export const aboutStickers: AboutSticker[] = [
  { kind: 'sparkle', x: 47, y: 1, size: 5, rotate: -12 },
  { kind: 'star', x: 88, y: 30, size: 7, rotate: 9, paper: true },
  { kind: 'burst', x: 26, y: 22, size: 4.5, rotate: 0, paper: false },
  { kind: 'flower', x: 2, y: 72, size: 8, rotate: -6 },
  { kind: 'crown', x: 55, y: 88, size: 6.5, rotate: 5 },
  { kind: 'sparkle', x: 12, y: 12, size: 3.5, rotate: 18, paper: false },
  { kind: 'star', x: 80, y: 78, size: 4.5, rotate: -14, paper: false },
];

/**
 * Corner textures — currently off.
 *
 * Removed at your request; the machinery is still here, so re-enabling is adding
 * entries back rather than rebuilding. `ScrapTexture` supports:
 *   'rug' | 'mosaic-green' | 'mosaic-pink' | 'azulejo' | 'lace'
 *
 * e.g.  { kind: 'lace', corner: 'br', size: 30, opacity: 0.66, seed: 5 }
 */
export const aboutTextures: AboutTexture[] = [];
