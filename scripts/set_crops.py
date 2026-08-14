#!/usr/bin/env python3
"""
Give every trip photo a crop that matches its own dimensions.

    python3 scripts/set_crops.py

Why this exists: the spread templates assign a crop by *position*, which was
necessary when cards were absolutely positioned and a surprise-tall photo would
collide with its neighbour. The layout is column flow now — columns can't
collide — so predictable heights buy nothing, and the fixed crops were cutting
away up to 60% of a portrait dropped into a landscape slot.

So each photo gets `aspect` set from its real file dimensions, lightly clamped so
a 9:16 phone shot doesn't produce an absurdly tall card. The templates still
drive card *width*, which is where the size variety actually comes from.

Re-run after importing new photos. Idempotent.
"""

from __future__ import annotations

import os
import re
import sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow is required")

DATA = "src/data/trip-galleries.ts"
MIN_ASPECT, MAX_ASPECT = 0.62, 1.85


def main() -> None:
    src = open(DATA).read()
    changed = skipped = 0

    def fix(m: re.Match) -> str:
        nonlocal changed, skipped
        path = "public" + m.group("src")
        if not os.path.exists(path):
            skipped += 1
            return m.group(0)

        with Image.open(path) as im:
            native = im.width / im.height
        aspect = round(max(MIN_ASPECT, min(MAX_ASPECT, native)), 2)

        body = m.group("layout")
        if "aspect:" in body:
            new_body = re.sub(r"aspect: [\d.]+", f"aspect: {aspect}", body)
        else:
            new_body = body.rstrip().rstrip(",") + f", aspect: {aspect}"

        if new_body == body:
            return m.group(0)
        changed += 1
        return f"src: '{m.group('src')}'{m.group('between')}layout: {{{new_body}}}"

    out = re.sub(
        r"src: '(?P<src>/images/travel/[^']+)'(?P<between>.*?)layout: \{(?P<layout>[^}]*)\}",
        fix,
        src,
        flags=re.S,
    )
    open(DATA, "w").write(out)
    print(f"set aspect on {changed} photo(s); {skipped} file(s) missing")
    print("the dev server picks this up on save — no rebuild step")


if __name__ == "__main__":
    main()
