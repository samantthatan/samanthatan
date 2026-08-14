# my-site

Personal site: an interactive collage landing page, dark glossy gallery routes, and
a real WebGL liquid-chrome motif running through all of it.

Next.js (App Router) · TypeScript · Tailwind · React Three Fiber · Framer Motion

---

## Running it

**Node isn't installed on this machine yet.** Install it first — easiest route is the
official macOS installer from <https://nodejs.org> (LTS), or Homebrew if you'd rather:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

```bash
brew install node
```

Then, from this directory:

```bash
npm install
```

```bash
npm run dev
```

Open <http://localhost:3000>. Worth running once before anything else:

```bash
npm run typecheck
```

---

## Routes

| Route       | What it is |
|-------------|-----------|
| `/`         | Collage mood board. Scattered clickable objects, handwritten greeting, 3D blob behind the paper. Reflows to a stacked list under `lg`. |
| `/about`    | A letter, not a bio. First person, no bullets. |
| `/film`     | Scroll-driven fullscreen viewer: one frame fills the viewport, scroll cross-fades to the next. Caption over the image, draggable thumbnail dock. Dark + full-bleed. |
| `/wellness` | "Always finding new ways to move" — practice cards plus a Strava card. |
| `/food`     | Beli-style ranked cards, sorted by score, linking out to the profile. |
| `/travel`   | Boarding-pass cards, data-driven, ready for per-destination posts. |
| `/work`     | Casual timeline + skills + Download Resume (PDF). |

---

## Where the content lives

Everything editable is typed data in `src/data/` — no JSX surgery required.

| File | Drives |
|------|--------|
| `collage.ts` | Landing objects: position (`pos`, in %), size (`width`, in vw), `rotate`, `z`, blurb |
| `about.ts` | The letter |
| `work.ts` | Timeline entries, skills, resume path |
| `trips.ts` | Boarding passes |
| `beli.ts` | Restaurant picks + profile URL |
| `film-photos.ts` | Frames for the /film scroller, in order |
| `wellness.ts` | Practices, Strava handle/embed id |
| `music.ts` | Fleetwood Mac cover + Spotify embed id |

Types are in `src/lib/types.ts`.

### Things still marked as placeholders

- **`trips.ts`** — only the London entry reflects something real (your study-abroad
  semester). Everything else is scaffolding so the grid renders: replace it with your
  actual list. Flight numbers, gates, seats and fares are invented set dressing.
- **`beli.ts`** — hand-curated sample restaurants, no live API. Swap for your real
  top-rated list.
- **`music.ts`** — `spotifyEmbedId` is empty on purpose (I wasn't going to guess an ID
  and hand you a broken iframe). Paste one in and the hover player goes live; until then
  it links to Spotify search.
- **`wellness.ts`** — `stravaEmbedActivityId` is `null`; set it to render Strava's
  official embed instead of just the link card. Also check `stravaProfileUrl` — I guessed
  the slug.
- **`film-photos.ts`** — the three frames are cropped from the strip you gave me, so
  those are yours. `location` / `stock` values are guesses.

### Adding a travel blog post later

Set `postSlug: 'london'` on a trip, then create `src/app/travel/[slug]/page.tsx`. The
card starts linking itself — no layout change.

---

## Previewing without Node

`preview.html` is a disposable static harness (delete it whenever). It exists because
there's no Node here yet: it runs the **real** liquid-chrome GLSL in vanilla WebGL and
mirrors the collage/gallery CSS, so the look could be verified before the app builds.
Serve it from this directory:

```bash
python3 -m http.server 8787
```

Then open <http://127.0.0.1:8787/preview.html>. Its shader and tuning values are kept
identical to `src/components/chrome/`; if you tune one, tune the other or just delete the
harness once `npm run dev` works.

---

## The liquid chrome

`src/components/chrome/`

A **raymarched SDF** rather than marching cubes: the blob is the smooth-minimum union
of N moving spheres, so lobes genuinely merge and split. Shading is a Fresnel-weighted
mix of reflection and refraction against a **procedural high-contrast pink studio
environment generated in the fragment shader** — the spec's custom-shader option, chosen
over `MeshTransmissionMaterial` + an HDRI so there's no external HDRI fetch at runtime
and the whole look is tunable in one file.

Two things that turned out to matter, found by looking at it rather than reasoning:

- **The environment transitions must be hard.** A smooth gradient environment renders as
  matte plastic however low you set the roughness. The hard horizon split and the softbox
  bands in `envSample` are what make it read as polished.
- **The environment itself has to be pink.** Tinting a grey environment afterwards gives
  dusty mauve, not pink chrome.

Tune the colour in `envSample`, the shape in `variants.ts` (`spread` / `baseRadius` /
`blend` — small radii in a tight cluster with a gooey blend gives connected tendrils
rather than one fused mass).

- `liquidChromeShader.ts` — the shader. Ball count and march steps are baked in per tier.
- `LiquidChromeMesh.tsx` — per-frame uniforms: simplex-noise idle drift (`src/lib/noise.ts`),
  cursor-chasing lead metaball, pointer-velocity ripple, pointer bulge in the SDF.
- `LiquidChromeCanvas.tsx` — the R3F canvas. Capped pixel ratio, drei `PerformanceMonitor`
  steps DPR down under load.
- `ChromeStage.tsx` — the only thing pages import. Lazy-loads the canvas via
  `next/dynamic({ ssr: false })`, mounts it on intersection, pauses `frameloop` off-screen,
  and swaps in a static image fallback.
- `useDeviceTier.ts` — `full` / `lite` / `static`. Coarse pointer, narrow viewport, ≤4
  cores or low memory drop to `lite`; `prefers-reduced-motion` or no WebGL gets `static`.
- `variants.ts` — per-use-case tuning: `hero`, `tile`, `transition`.

Used three ways: floating behind the landing collage (excited by object hover), a single
cursor-following accent shared by a whole gallery grid (one WebGL context, not one per
tile), and the route transition in `ui/ChromeTransition.tsx` — which floods the screen,
navigates behind itself, then pulls apart. Reduced-motion visitors get a plain push.

### Performance notes

Pixel ratio is capped per variant, off-screen canvases stop rendering entirely, and the
gallery accent is one shared context. If you want more headroom, drop `maxSteps` in
`variants.ts` first — it's the biggest lever.

---

## Tuning the collage

`src/data/collage.ts`. `pos` is a percentage of the hero canvas and `width` is in `vw`,
so objects scale with the viewport and stay un-gridded.

### About the `-cut.png` files

Your originals were JPGs on white studio backgrounds, and `food.jpg` and
`coffee-ceramics.jpg` had a transparency **checkerboard baked into the pixels**. Both
render as ugly rectangles on the paper. The `-cut.png` versions are real alpha cutouts,
made by flood-filling inward from the border so white *inside* the subject survives.
The original JPGs are untouched in the same folder if you want to redo them.

`fleetwood-cut.png` needed a tighter threshold than the rest: the Rumours sleeve is itself
near-white, so a loose fill would have eaten the artwork along with the background. It
only treats pure white (≥248, within 5 of the sampled border colour) as background, which
stops at the sleeve edge and keeps the vinyl's round silhouette.

(The first pass tried `mix-blend-mode: multiply` instead. It silently does nothing here —
the positioned wrapper and Framer's transforms create a stacking context that the blend
can't escape. Real alpha was the fix.)
