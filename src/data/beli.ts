import type { BeliPick } from '@/lib/types';

export const beliProfileUrl = 'https://beliapp.com/samtan';
export const beliHandle = '@samtan';

/**
 * PLACEHOLDER DATA — curated by hand, no live Beli API call.
 * Replace with your actual top-rated spots and scores. Add `image` paths under
 * `/public/images/food/` when you have photos.
 */
export const beliPicks: BeliPick[] = [
  {
    id: '1',
    name: 'Sarma',
    cuisine: 'Middle Eastern',
    neighborhood: 'Somerville, MA',
    score: 9.6,
    order: 'Whatever comes off the meze cart. Say yes to all of it.',
  },
  {
    id: '2',
    name: 'Mahaniyom',
    cuisine: 'Thai',
    neighborhood: 'Brookline, MA',
    score: 9.3,
    order: 'Crab fried rice, khao soi.',
  },
  {
    id: '3',
    name: 'Bar Enza',
    cuisine: 'Italian',
    neighborhood: 'Cambridge, MA',
    score: 9.1,
    order: 'The cacio e pepe, every single time.',
  },
  {
    id: '4',
    name: 'Dumpling Palace',
    cuisine: 'Chinese',
    neighborhood: 'Chinatown, Boston',
    score: 8.9,
    order: 'Soup dumplings, scallion pancake.',
  },
  {
    id: '5',
    name: 'Kismet',
    cuisine: 'Mediterranean',
    neighborhood: 'London, UK',
    score: 8.8,
    order: 'Found this one on my semester abroad.',
  },
  {
    id: '6',
    name: 'Tatte Bakery',
    cuisine: 'Café',
    neighborhood: 'Everywhere, apparently',
    score: 8.4,
    order: 'Shakshuka on a slow Sunday.',
  },
];


/**
 * The Beli profile card.
 *
 * Numbers are a snapshot, typed by hand — Beli has no public API, so nothing
 * here updates itself. When the profile moves, edit this and the card follows.
 *
 * The design came over from a standalone widget that pulled in Fraunces and
 * Inter. Both map onto faces the site already loads (Playfair Display and
 * Inter), so the card matches without two extra font downloads.
 */
export const beliProfile = {
  name: 'sam tan',
  handle: '@samtan',
  initials: 'ST',
  school: 'Northeastern University ’28',
  memberSince: 'member since aug 2024',
  stats: [
    { value: '272', label: 'Been' },
    { value: '134', label: 'Want to try' },
    { value: '53', label: 'Cities' },
    { value: '🔥1wk', label: 'Streak' },
  ],
  badge: {
    title: 'Top 9% Diner in Boston',
    sub: '6 spots · 13 cuisines this month',
  },
  topRanked: [
    { name: 'Black Ruby: Thai Craft Burger & Dining', city: 'Cambridge, MA', score: '10.0' },
    { name: 'Normah’s', city: 'London, UK', score: '10.0' },
    { name: 'Maruichi Select', city: 'Brookline, MA', score: '9.9' },
    { name: 'Rule of Thirds', city: 'Brooklyn, NY', score: '9.9' },
    { name: 'Tomi Jazz', city: 'Manhattan, NY', score: '9.9' },
    { name: 'Izakaya MEW', city: 'Manhattan, NY', score: '9.9' },
    { name: 'NAYA', city: 'Cambridge, MA', score: '9.9' },
    { name: 'Breakfast by Salt’s Cure', city: 'Manhattan, NY', score: '9.9' },
    { name: 'Bacari Silverlake + Bar Bacari', city: 'Los Angeles, CA', score: '9.8' },
    { name: 'Wright Brothers Battersea Power Station', city: 'London, UK', score: '9.8' },
  ],
  cuisines: [
    { name: 'Chinese', spots: 30, score: '8.1' },
    { name: 'Japanese', spots: 28, score: '7.7' },
    { name: 'Malaysian', spots: 5, score: '9.3' },
  ],
};
