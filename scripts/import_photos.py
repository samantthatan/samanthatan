#!/usr/bin/env python3
"""
Import film scans into the site.

    python3 scripts/import_photos.py

Takes every image in `incoming/`, resizes it to fit within MAX_EDGE, strips EXIF
(which carries GPS and camera serials you probably don't want on a public site),
writes it to `public/images/film/`, and prints a ready-to-paste data entry for
`src/data/film-photos.ts` with the layout fields already filled in.

Originals in `incoming/` are left alone — delete them yourself once you're happy.
"""

from __future__ import annotations

import os
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is required:  python3 -m pip install Pillow")

INCOMING = "incoming"
OUT_DIR = os.path.join("public", "images", "film")
MAX_EDGE = 2000       # plenty for a full-bleed print on a retina display
QUALITY = 88

SUPPORTED = (".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp")


def next_index() -> int:
    """Continue the frame-NN numbering rather than clobbering what's there."""
    existing = [
        f for f in os.listdir(OUT_DIR)
        if f.startswith("frame-") and f.endswith(".jpg")
    ]
    numbers = []
    for name in existing:
        stem = name[len("frame-"):-len(".jpg")]
        if stem.isdigit():
            numbers.append(int(stem))
    return max(numbers, default=0) + 1


def main() -> None:
    if not os.path.isdir(INCOMING):
        sys.exit(f"No {INCOMING}/ folder. Create it and drop images in.")
    os.makedirs(OUT_DIR, exist_ok=True)

    files = sorted(
        f for f in os.listdir(INCOMING)
        if f.lower().endswith(SUPPORTED)
    )
    skipped = [
        f for f in sorted(os.listdir(INCOMING))
        if f.lower().endswith((".heic", ".heif"))
    ]

    if not files:
        print(f"Nothing importable in {INCOMING}/.")
        if skipped:
            print("\nFound HEIC files that Pillow can't read here:")
            for f in skipped:
                print(f"  - {f}")
            print("Re-export them as JPEG from Photos and run this again.")
        return

    index = next_index()
    entries = []

    for name in files:
        src = os.path.join(INCOMING, name)
        with Image.open(src) as im:
            # Honour the EXIF orientation flag, then drop the metadata entirely.
            im = ImageOps.exif_transpose(im)
            im = im.convert("RGB")
            before = im.size
            im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
            out_name = f"frame-{index:02d}.jpg"
            im.save(os.path.join(OUT_DIR, out_name), "JPEG",
                    quality=QUALITY, optimize=True, progressive=True)
            w, h = im.size

        portrait = h > w
        print(f"  {name}  {before[0]}x{before[1]} -> {w}x{h}  ->  {out_name}")

        entries.append(f"""  {{
    kind: 'photo',
    id: 'f{index}',
    src: '/images/film/{out_name}',
    alt: 'TODO describe this photo',
    caption: 'TODO your caption',
    location: '',
    stock: '',
    // {'portrait' if portrait else 'landscape'} — {w}x{h}
    layout: {{ col: {1 if index % 2 else 7}, span: {5 if portrait else 6}, rotate: {(-2 if index % 2 else 2)} }},
  }},""")
        index += 1

    print(f"\nWrote {len(entries)} file(s) to {OUT_DIR}/")
    if skipped:
        print(f"Skipped {len(skipped)} HEIC file(s) — re-export as JPEG.")

    print("\nPaste into the `filmSpread` array in src/data/film-photos.ts:\n")
    print("\n".join(entries))
    print("\nThen adjust `col` / `span` / `rotate` to taste — see the comments in that file.")


if __name__ == "__main__":
    main()
