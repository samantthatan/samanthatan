# Build prompt

Paste everything below the line into a fresh Claude Code session opened in
`~/Desktop/my-site`. It's written to stand alone — it assumes no memory of how the
project got here.

---

## Context

I'm building my personal portfolio site. The scaffold exists and the design is settled;
I need help finishing it. **Read `README.md` first** — it documents the architecture,
the data files, and every known placeholder.

**Stack:** Next.js (App Router) · TypeScript · Tailwind v3 · React Three Fiber + drei ·
Framer Motion.

### Critical constraint: nothing has ever been built

Node was not installed while this was written. There is no `node_modules`, and
`npm install`, `npm run build` and `tsc` have **never run**. Everything in `src/` is
hand-written and unverified TypeScript.

**Start here, before any feature work:**

```bash
npm install && npm run typecheck
```

Treat the first run as debugging, not validation. Known risk points:

- **Dependency resolution.** The version ranges in `package.json` were chosen without
  being able to resolve them. The risky triple is `@react-three/fiber@^9` +
  `@react-three/drei@^10` + `three@^0.176`. If npm complains about peers, move `three`.
- **`useTexture` in `src/components/film/CameraCanvas.tsx`** — its return is cast to
  `Texture[]`; drei's overloads may disagree.
- **`PerformanceMonitor`** import in `src/components/chrome/LiquidChromeCanvas.tsx`.

Do not tell me something works because it looks correct. Run it.

### What *is* verified

Both GLSL shaders compile, link and render — checked in a real WebGL context via the
static harness (`shader-test.html`, and `preview.html` for the chrome). The design is
also verified visually. Nothing else is.

## Architecture rules — please follow these

1. **All content lives in `src/data/*.ts`, never in JSX.** Adding a trip, photo,
   restaurant or timeline entry must be a data edit. Types are in `src/lib/types.ts`.
2. **`Route` in `src/lib/types.ts` is a closed union.** A new page means adding it there,
   or `collage.ts` won't typecheck.
3. **`ChromeStage` is the only entry point to the 3D layer.** It owns the lazy load
   (`next/dynamic`, `ssr: false`), device tiering, and off-screen pausing. Never import
   `LiquidChromeCanvas` directly.
4. **`PageShell` wraps every route** and sets the light/dark theme.
5. **The liquid chrome is the signature motif — keep it consistent.** Pink, tuned by eye;
   don't re-theme it per page. Colour lives in `envSample` in
   `src/components/chrome/liquidChromeShader.ts`, shape in `variants.ts`.
6. **Mobile matters.** The collage reflows to a stacked list; the film spread collapses to
   one column. Check both.

## Site map

```mermaid
flowchart TD
    L["/ — landing collage<br/><i>light · paper</i>"]

    L --> A["/about<br/><i>light</i>"]
    L --> F["/film<br/><i>light · editorial</i>"]
    L --> W["/work<br/><i>light</i>"]
    L --> T["/travel<br/><i>dark</i>"]
    L --> FD["/food<br/><i>dark</i>"]
    L --> WL["/wellness<br/><i>dark</i>"]
    L -.->|hover, no nav| M["Spotify preview embed"]

    F --> LB["lightbox → 3D camera<br/><i>photo shown through the lens</i>"]
    T -.->|"future: postSlug"| TP["/travel/[slug]"]

    A --- da[("about.ts")]
    F --- df[("film-photos.ts")]
    W --- dw[("work.ts")]
    T --- dt[("trips.ts")]
    FD --- db[("beli.ts")]
    WL --- dv[("wellness.ts")]
    L --- dc[("collage.ts")]
    M --- dm[("music.ts")]

    CH{{"ChromeStage — shared 3D layer"}}
    CH -.->|hero background| L
    CH -.->|route transition| A
    CH -.->|cursor accent| T
```

## Remaining work, roughly in order

1. **Get it building.** `npm install`, `npm run typecheck`, `npm run dev`. Fix what breaks.
   Nothing else matters until the dev server runs.
2. **Verify the two things that have never rendered as React:**
   - the `/film` lightbox 3D camera (`CameraCanvas.tsx` — drei `useTexture`, the shutter
     state machine, the camera built from primitives)
   - the chrome route transition (`src/components/ui/ChromeTransition.tsx`)
3. **Replace the placeholder content.** All flagged in `README.md` and in comments at the
   top of each data file. The big one is `trips.ts` — only the London entry is real;
   everything else is invented set dressing that must go.
4. **Add my real film photos.** Drop JPEGs in `incoming/`, run
   `python3 scripts/import_photos.py`, paste the entries it prints into
   `film-photos.ts`. There's a commented-out block there for three photos I still need
   to export from Photos.
5. **Decide about `src/components/gallery/`.** `GalleryGrid` / `GalleryTile` are the dark
   bento grid — currently **unreferenced**, since `/style` was removed and `/film` became
   an editorial spread. Either wire them into a route or delete them; don't leave dead code.
6. **Then:** accessibility pass (keyboard nav, focus states, reduced motion), Lighthouse,
   and deploy.

## How I want you to work

- Tell me when something is unverified rather than implying it works.
- Push back if I ask for something that conflicts with the architecture rules above.
- Keep the comment density and voice of the existing code — it explains *why*, not *what*.
- Don't add dependencies without saying why.

## Housekeeping

Delete these once `npm run dev` works — they're scaffolding for working without Node, and
they duplicate the shader, so they'll silently drift and start lying to me:

```bash
rm index.html preview.html preview-film.html shader-test.html
```
