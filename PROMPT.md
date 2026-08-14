# From-scratch build prompt

Paste everything below the line into a fresh Claude Code session, in an empty folder,
along with the reference screenshot. It assumes no prior knowledge of the project.

(If you're continuing *this* repo instead of starting over, use `BUILD-PROMPT.md`.)

---

## What I want

Build my personal site. I've attached a screenshot of the design I want — match it.

It's a **scattered mood board on off-white paper**. No nav bar, no hero section, no
grid. Just cut-out objects tilted at odd angles, floating in whitespace, with my name
handwritten in pink through the middle. It should read like someone laid photos and
souvenirs on a table, not like a template.

**The core interaction: every object is a link.** Clicking an object navigates to its
own full page about that topic. That's the whole navigation model — there is no menu.
The landing page is the menu.

## The objects, and where each one goes

Eight objects. Seven navigate; one doesn't.

| Object in the screenshot | Topic | Route |
|---|---|---|
| Strip of 35mm negatives (upper left, tilted ~-13°) | film photography | `/film` |
| Pile of boarding passes + folded map (top centre) | travel | `/travel` |
| Small figurine in chunky glasses reading a book (top right) | work / career | `/work` |
| Three people on a mountain summit, arms raised (left, lower) | movement, workouts | `/wellness` |
| Cartoon slice of toast with a face (right) | food and restaurant rankings | `/food` |
| Wavy-rimmed mug of black coffee (bottom right) | about me | `/about` |
| Fleetwood Mac *Rumours* cover + vinyl (bottom centre) | music | **no page** — see below |
| Pink chrome blob behind the name (centre) | decoration | not clickable |

The handwritten **"hi! i'm samantha!"** is itself a link to `/about`. It should feel like
the obvious place to start — on hover, tint the lettering with a chrome/metal gradient.

The **album is the one exception**: it doesn't navigate. Hovering it reveals an inline
Spotify embed for the record, in place. Everything else is a real page.

## Look and feel

- **Paper**: off-white, roughly `#f7f6f4`, with a very faint animated film grain over
  everything. Soft drop shadows under each object so they sit slightly above the page.
- **Type**: a handwriting face for my name (Caveat is right), a monospace for small
  labels and captions, a clean sans for body copy. Nothing else.
- **Pink**: `#e0508f`. The name, focus rings, small accents.
- **The chrome blob** behind my name is the signature motif — a glossy, liquid,
  pink-chrome shape, slowly undulating. Build it as a real WebGL shader (React Three
  Fiber), not an image or a CSS gradient. It should be lazy-loaded and never block first
  paint, and it should pause when off-screen.
- **Hover on an object**: it lifts a little, straightens slightly toward 0°, and shows a
  one-line handwritten blurb. Small, quiet motion — no bounce.

## The seven pages

Each is a real page, not a modal, and each should feel like a different piece of paper
rather than the same template reskinned. Give the light ones (`/about`, `/work`) the same
paper background as the landing page; make `/film`, `/travel`, `/food` and `/wellness`
dark, near-black, so they feel like a different room. Every page needs a way back to the
collage.

- `/film` — a **scroll-driven fullscreen viewer**. One photograph fills the entire
  viewport, edge to edge, and scrolling advances to the next frame in place rather than
  scrolling the photo away:
  - The section is `photos.length × 100svh` tall; its only child is `position: sticky`
    and exactly one viewport tall. Scroll progress across that range picks the active
    frame — `round(progress × (n-1))`, so the crossfade lands at the midpoint between
    two frames.
  - All frames stay mounted and stacked; cross-fade opacity (600ms, plus a slight
    1.04→1 scale on the incoming frame). Don't mount/unmount — you get a decode flash.
  - The caption sits over the photo, centred low: a `01 / 05` counter in pink, the
    handwritten line, then a mono `LOCATION · FILM STOCK` line. It animates in ~200ms
    *behind* the image fade, so the words arrive after the picture.
  - A **thumbnail dock** floats at the bottom: 64px rounded thumbs, inactive ones at 50%
    opacity, the active one ringed in pink. Clicking one jumps to that frame. The dock is
    drag-repositionable, but only by a small handle above it — dragging must never steal
    a scroll or a thumbnail tap.
  - A dark gradient scrim under the caption and dock, since both sit over open
    photograph and the image underneath can be bright.
  - This page is full-bleed, so the header floats over the first frame rather than
    pushing it below the fold.
- `/travel` — trips rendered as **boarding passes**: airline, flight number, origin and
  destination codes, gate, seat, a colour stripe.
- `/food` — restaurant picks as cards with a score out of 10 and what to actually order.
- `/wellness` — workouts and movement, in a Strava-card idiom.
- `/work` — a career timeline in conversational paragraphs, not resume bullets.
- `/about` — the long version, prose.

## Stack

Next.js App Router · TypeScript · Tailwind · React Three Fiber + drei for the chrome ·
Framer Motion for the object hovers and page transitions.

## Rules I want you to follow

1. **All content lives in `src/data/*.ts`, never inline in JSX.** Adding a trip, a photo,
   a restaurant or a job must be a one-file data edit. Put the shared types in
   `src/lib/types.ts`, including a closed `Route` union so a typo in a link fails to
   compile.
2. **Object positions are data too** — each object carries its `x`/`y` as a percentage of
   the viewport, its width in `vw`, its resting rotation, and its z-index. I want to nudge
   the layout by editing numbers, not CSS.
3. **One entry point to the 3D layer.** A single component owns the dynamic import
   (`ssr: false`), device tiering, and off-screen pausing. Nothing else imports the canvas.
4. **Mobile is not an afterthought.** A scattered absolute-positioned collage cannot work
   on a phone — below `md`, reflow it into a stacked list of the same eight items, each
   with its thumbnail, label and blurb, still linking to the same routes. The film spread
   collapses to one column.
5. **Accessibility.** Every object is a real focusable link with meaningful alt text (the
   objects are the only navigation, so keyboard users need all of it). Visible focus rings.
   Honour `prefers-reduced-motion` — kill the float, the grain and the shader animation.

## How I want you to work

- Run `npm install` and `npm run build` before telling me anything works. Don't report
  success from reading the code.
- Say so explicitly when something is unverified.
- Push back if I ask for something that breaks the rules above.
- Don't add dependencies without telling me why.

## Assets

I'll drop my own images in `public/images/`. Until then, use placeholders at the right
aspect ratios so the layout is real. The objects need **transparent backgrounds** — if a
source photo has a white studio background, cut it out to alpha rather than leaving a
white rectangle on the paper; that white box is the single fastest way to make this design
look wrong.

## Build order

1. Landing collage with all eight objects positioned from data, and all seven routes
   navigable as stub pages. Verify every click lands somewhere.
2. The mobile stacked list.
3. The chrome shader.
4. Fill in the seven pages one at a time.
5. Accessibility pass, Lighthouse, deploy.
