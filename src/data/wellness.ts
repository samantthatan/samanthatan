export const stravaProfileUrl = 'https://www.strava.com/athletes/samanthatan';
export const stravaHandle = 'Samantha Tan';

/**
 * Optional: Strava's official embed needs a numeric activity or club ID from the
 * share menu of a specific activity. Set one here and the page renders the live
 * widget above the link card; leave it null and you get the styled card only.
 * See: https://developers.strava.com/docs/embeds/
 */
export const stravaEmbedActivityId: string | null = null;

export interface MovementPractice {
  id: string;
  name: string;
  cadence: string;
  body: string;
}

export const practices: MovementPractice[] = [
  {
    id: 'corepower',
    name: 'CorePower Yoga',
    cadence: 'a few mornings a week',
    body: "The C2 class where the room is too hot and the playlist is too loud. I go because it's the one hour where I genuinely cannot think about anything else.",
  },
  {
    id: 'pilates',
    name: 'Hot Pilates',
    cadence: 'when I want to be humbled',
    body: 'Small movements, no momentum, absolutely no hiding. Different kind of hard than running and I like having both.',
  },
  {
    id: 'running',
    name: 'Running',
    cadence: 'the constant',
    body: 'Long slow ones along the river, short angry ones when a query breaks. Most of my thinking happens somewhere in mile three.',
  },
  {
    id: 'dance',
    name: 'Dance',
    cadence: 'the oldest one',
    body: "I've been doing this the longest, and it's the reason I notice how I move at all. Everything else I do is a little bit downstream of it.",
  },
  {
    id: 'hiking',
    name: 'Hiking',
    cadence: 'weekends, seasonally',
    body: 'The excuse to leave the city and the reason my camera roll is 40% trees.',
  },
  {
    id: 'more-running',
    name: 'And More Running',
    cadence: 'yes, again',
    body: "Listed twice on purpose. If I have a free hour and no plan, this is what happens to it.",
  },
];


/**
 * The moving board — the scrapbook page that replaced the old practices list.
 *
 * `practices` above is no longer rendered; it's kept in case you want that
 * section back. Delete it if you don't.
 *
 * The Strava figures are from the London Landmarks Half. Change them here when
 * there's a run you'd rather show.
 */
export const stravaHref = 'https://www.strava.com/athletes/samanthatan';

/**
 * Strava's activity-summary embed. Get a fresh one from Strava → your profile →
 * the embed/share option; the token in the path is what makes it public.
 *
 * ── IF IT SHOWS A LOGIN PANEL ────────────────────────────────────────────────
 * Strava redirects these to /login unless the profile *and* activities are
 * visible to everyone (Settings → Privacy Controls). Until that's set, visitors
 * see a sign-in box instead of your runs. Set this to `null` to hide the card
 * entirely — the page and the follow badge work without it.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const stravaEmbed: {
  src: string;
  width: number;
  height: number;
  title: string;
} | null = null;

/*
 * Turned off because Strava redirects the embed to its login page for anyone not
 * signed in — verified with and without proper iframe headers, so it isn't the
 * browser or the origin. Visitors were seeing a sign-in box where the runs
 * should be.
 *
 * To switch it back on, replace the `null` above with:
 *
 *   {
 *     src: 'https://www.strava.com/athletes/132363827/activity-summary/<token>',
 *     width: 300,
 *     height: 160,
 *     title: 'Samantha Tan’s activity summary on Strava',
 *   }
 *
 * Generate a fresh token from Strava rather than reusing the old one. If a new
 * token still bounces, the durable fix is their API — fetch the numbers
 * server-side and render them as part of this page instead of in an iframe.
 */

export const movingBoard = {
  /** The line under the collage. `link` becomes the Strava link. */
  headline: {
    before: 'I track everything on my holy grail: ',
    link: 'Strava',
    after: '!',
  },
  stamp: {
    src: '/images/moving/run-02.jpg',
    alt: 'Samantha holding up her finisher medal on the course at the London Landmarks Half Marathon, spectators behind the barriers',
    caption:
      'I love spontaneously signing up for races alone OR with friends! This one here was when I miraculously secured a spot in the London half marathon during my time studying abroad!',
  },
  race: {
    src: '/images/moving/run-01.jpg',
    alt: 'Four friends in race bibs with their arms around each other at the start line, trees overhead',
    caption:
      'This is when I ran the Brooklyn half marathon with a few of my friends, definitely a day to remember.',
    stats: [
      { label: 'Distance', value: '13.11 mi' },
      { label: 'Pace', value: '9:33 /mi' },
      { label: 'Time', value: '2h 5m' },
    ],
  },
};
