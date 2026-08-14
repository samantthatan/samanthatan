#!/usr/bin/env python3
"""
Report photos whose card crop fights the photo.

    python3 scripts/check_crops.py            # list the bad ones
    python3 scripts/check_crops.py --all      # list every photo

Templates in `spread-templates.ts` assign a crop by *position* on the spread, not
by what's actually in the slot. So a portrait dropped into a landscape slot loses
half its height, and vice versa — the photo is still there, it's just cropped past
the point where the subject survives.

This replicates the slot assignment from TripSpread (chunk into ≤7, template by
count, slot = index % len) and compares each slot's crop against the photo's real
dimensions. Fix anything it flags by adding `aspect: <ratio>` to that photo's
`layout` in trip-galleries.ts.
"""

from __future__ import annotations

import json
import os
import re
import sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow is required")

DATA = "src/data/trip-galleries.ts"
TEMPLATES = "src/data/spread-templates.ts"
# Below this fraction of the photo surviving the crop, it's worth a look.
THRESHOLD = 0.70


def parse_templates() -> dict[int, list[float]]:
    src = open(TEMPLATES).read()
    out = {}
    for count, name in ((4, "FOUR"), (5, "FIVE"), (6, "SIX"), (7, "SEVEN")):
        block = re.search(name + r": SpreadSlot\[\] = \[(.*?)\];", src, re.S).group(1)
        out[count] = [float(a) for a in re.findall(r"aspect: ([\d.]+)", block)]
    return out


def parse_galleries() -> list[tuple[str, list[tuple[str, float | None]]]]:
    src = open(DATA).read()
    galleries = []
    for gm in re.finditer(r"slug: '([^']+)',(.*?)\n  \},", src, re.S):
        slug, body = gm.group(1), gm.group(2)
        photos = []
        for pm in re.finditer(
            r"src: '(/images/travel/[^']+)'(.*?)layout: \{([^}]*)\}", body, re.S
        ):
            override = re.search(r"aspect: ([\d.]+)", pm.group(3))
            photos.append((pm.group(1), float(override.group(1)) if override else None))
        if photos:
            galleries.append((slug, photos))
    return galleries


def main() -> None:
    show_all = "--all" in sys.argv
    templates = parse_templates()
    flagged = 0
    total = 0

    for slug, photos in parse_galleries():
        # Same chunking as TripSpread.
        chunks, rest = [], list(photos)
        while rest:
            if len(rest) <= 7:
                chunks.append(rest)
                break
            chunks.append(rest[:6])
            rest = rest[6:]

        rows = []
        for chunk in chunks:
            slots = templates.get(len(chunk)) or templates[7 if len(chunk) > 4 else 4]
            for i, (src, override) in enumerate(chunk):
                total += 1
                crop = override if override is not None else slots[i % len(slots)]
                path = "public" + src
                if not os.path.exists(path):
                    continue
                with Image.open(path) as im:
                    native = im.width / im.height
                kept = native / crop if crop > native else crop / native
                lost = "height" if crop > native else "width"
                if show_all or kept < THRESHOLD:
                    rows.append((os.path.basename(src), crop, native, kept, lost, override))
                if kept < THRESHOLD:
                    flagged += 1

        if rows:
            print(f"\n[{slug}]")
            for name, crop, native, kept, lost, override in rows:
                mark = "  " if kept >= THRESHOLD else "!!"
                tag = " (override)" if override is not None else ""
                print(
                    f" {mark} {name:22s} crop {crop:.2f}  photo {native:.2f}  "
                    f"{kept * 100:3.0f}% visible, loses {lost}{tag}"
                )

    print(f"\n{flagged} of {total} photos below {THRESHOLD:.0%} visible.")
    if flagged:
        print("Fix by adding `aspect: <ratio>` to that photo's `layout` in trip-galleries.ts.")


if __name__ == "__main__":
    main()
