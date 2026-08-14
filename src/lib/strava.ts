/**
 * Strava stats, fetched server-side.
 *
 * This exists because the iframe embed can't work: Strava renders it on their
 * side and redirects anyone who isn't signed in to /login. There's no way to
 * skip that — it's the authorisation check, not a UI step.
 *
 * The API does what the embed was supposed to: your numbers come back as JSON,
 * and the page renders them as its own HTML. Visitors never touch Strava.
 *
 * ── SETUP (one time, ~5 minutes) ─────────────────────────────────────────────
 * 1. Create an app at https://www.strava.com/settings/api
 *    Authorization Callback Domain: localhost
 *    → note the Client ID and Client Secret.
 *
 * 2. Authorise your own account. Open this, swapping in your client id:
 *    https://www.strava.com/oauth/authorize
 *      ?client_id=YOUR_ID&response_type=code
 *      &redirect_uri=http://localhost/exchange_token
 *      &approval_prompt=force&scope=read,activity:read
 *    Approve; the browser lands on a dead localhost page — copy the `code`
 *    parameter out of the URL bar.
 *
 * 3. Trade that code for a refresh token:
 *    curl -X POST https://www.strava.com/oauth/token \
 *      -d client_id=YOUR_ID -d client_secret=YOUR_SECRET \
 *      -d code=THE_CODE -d grant_type=authorization_code
 *    Keep `refresh_token` from the response. It doesn't expire.
 *
 * 4. Put all three in `.env.local` (see `.env.local.example`). That file is
 *    gitignored — the secret must never be committed, and it never needs to
 *    pass through anyone else's hands.
 *
 * Until those are set, `getStravaStats()` returns null and the page simply
 * doesn't render the panel. Nothing breaks if you never do this.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const TOKEN_URL = 'https://www.strava.com/oauth/token';
const API = 'https://www.strava.com/api/v3';

/** One row of totals as Strava returns it. */
interface Totals {
  count: number;
  distance: number; // metres
  moving_time: number; // seconds
  elevation_gain: number; // metres
}

interface StatsResponse {
  recent_run_totals: Totals;
  ytd_run_totals: Totals;
  all_run_totals: Totals;
}

/** What the page actually renders — units already converted. */
export interface StravaSummary {
  recent: { runs: number; miles: number; hours: number };
  ytd: { runs: number; miles: number; hours: number };
  allTime: { runs: number; miles: number };
}

const toMiles = (metres: number) => Math.round((metres / 1609.344) * 10) / 10;
const toHours = (seconds: number) => Math.round((seconds / 3600) * 10) / 10;

function shape(t: Totals) {
  return { runs: t.count, miles: toMiles(t.distance), hours: toHours(t.moving_time) };
}

/**
 * Exchange the long-lived refresh token for a short-lived access token.
 * Strava access tokens last six hours, so this runs on each revalidation
 * rather than being cached alongside the stats.
 */
async function getAccessToken(): Promise<string | null> {
  const { STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, STRAVA_REFRESH_TOKEN } = process.env;
  if (!STRAVA_CLIENT_ID || !STRAVA_CLIENT_SECRET || !STRAVA_REFRESH_TOKEN) return null;

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: STRAVA_CLIENT_ID,
      client_secret: STRAVA_CLIENT_SECRET,
      refresh_token: STRAVA_REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
    cache: 'no-store',
  });
  if (!res.ok) return null;

  const json = (await res.json()) as { access_token?: string };
  return json.access_token ?? null;
}

/**
 * Returns null on any failure — missing credentials, a rate limit, Strava being
 * down. The panel is a nice-to-have; it should never take the page with it.
 */
export async function getStravaStats(): Promise<StravaSummary | null> {
  const athleteId = process.env.STRAVA_ATHLETE_ID;
  if (!athleteId) return null;

  try {
    const token = await getAccessToken();
    if (!token) return null;

    const res = await fetch(`${API}/athletes/${athleteId}/stats`, {
      headers: { Authorization: `Bearer ${token}` },
      // Strava allows 200 requests per 15 min; hourly is plenty for a summary.
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;

    const data = (await res.json()) as StatsResponse;
    return {
      recent: shape(data.recent_run_totals),
      ytd: shape(data.ytd_run_totals),
      allTime: {
        runs: data.all_run_totals.count,
        miles: toMiles(data.all_run_totals.distance),
      },
    };
  } catch {
    return null;
  }
}
