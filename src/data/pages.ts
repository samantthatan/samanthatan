/**
 * Page headers — the small uppercase eyebrow and the line under it.
 *
 * These used to be typed straight into each page component, which meant the
 * words on the site lived in two different kinds of file. They're here so all
 * copy is editable in one place, and so `scripts/pages_text.py` can round-trip
 * them through a plain text file.
 *
 * An empty `intro` renders no line at all.
 */
export interface PageHeader {
  eyebrow: string;
  intro: string;
}

export const pageHeaders: Record<string, PageHeader> = {
  travel: {
    eyebrow: 'travel',
    intro: 'Everyone has a different median of happiness and traveling and meeting people from all backgrounds has allowed me to understand this concept a little better. I love exploring new cultures to gain new perspectives on different ways of living by connecting with locals and trying new foods/local specialities, learning about the history of the area, and meeting fellow tourists. This is learning you can\'t get from a textbook ;)',
  },
  food: {
    eyebrow: 'food',
    intro:
      'I rank everything I eat. My friends find this either useful or unbearable — here’s the top of the list.',
  },
  photos: {
    eyebrow: 'photos',
    intro: '',
  },
  moving: {
    eyebrow: 'moving',
    intro: '',
  },
  work: {
    eyebrow: 'professional',
    intro: '',
  },
  about: {
    eyebrow: 'about',
    intro: '',
  },
};
