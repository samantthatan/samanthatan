/**
 * The Fleetwood Mac object on the collage.
 *
 * ── LICENSING NOTE ───────────────────────────────────────────────────────────
 * This now plays a self-hosted clip cut from a commercial master, at your
 * explicit request. That is a licensing risk you're choosing to take, and it's
 * worth knowing what it is: a 2004 remaster is protected both as a composition
 * and as a sound recording, and hosting it on a public site is distribution
 * regardless of clip length. Short clips are not automatically fair use.
 *
 * Two things reduce the exposure without changing the effect:
 *   - only `clip` ships. The full 4:49 track is gitignored (`/*.mp3` at the repo
 *     root), so it never reaches the deployed bundle.
 *   - `fullTrackUrl` sends anyone who wants the whole song to a licensed player.
 *
 * If you'd rather be fully clear, delete `clip`, restore `spotifyEmbedId`, and
 * the component falls back to Spotify's own preview player.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const music = {
  title: 'Silver Springs',
  album: 'Rumours (2004 remaster)',
  artist: 'Fleetwood Mac',
  cover: '/images/collage/fleetwood-cut.png',

  /**
   * 20-second clip starting 14s into the track, cut frame-accurately by
   * `scripts/make_audio_clip.py` (no re-encode). To move the excerpt:
   *
   *   python3 scripts/make_audio_clip.py \
   *     "Fleetwood Mac - Silver Springs - 2004 Remaster.mp3" \
   *     public/audio/silver-springs-clip.mp3 <START_SEC> <LENGTH_SEC>
   *
   * I picked 14s unheard — it should clear the intro and land on the vocal, but
   * you know the song, so move it to the part you actually want.
   */
  clip: '/audio/silver-springs-clip.mp3',
  clipSeconds: 20,

  /** Where to send someone who wants the whole thing, legitimately. */
  fullTrackUrl: 'https://open.spotify.com/search/Fleetwood%20Mac%20Silver%20Springs',

  /** Optional Spotify embed, used only if `clip` is emptied out. See the note above. */
  spotifyEmbedId: '',
  kind: 'track' as 'album' | 'track',
} as const;

export function spotifyEmbedUrl(): string | null {
  if (!music.spotifyEmbedId) return null;
  return `https://open.spotify.com/embed/${music.kind}/${music.spotifyEmbedId}?utm_source=generator&theme=0`;
}
