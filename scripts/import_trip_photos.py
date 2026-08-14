#!/usr/bin/env python3
"""
Import a folder of trip photos into the site.

    python3 scripts/import_trip_photos.py <folder> <slug>
    python3 scripts/import_trip_photos.py china china

Handles HEIC (what iPhone exports) and camera RAW (.CR3/.CR2/.NEF/.ARW/.DNG),
neither of which Pillow reads. macOS decodes both through ImageIO, so `sips`
converts them to JPEG first and Pillow resizes from there.

Writes to `public/images/travel/<slug>/` and prints ready-to-paste entries for
`src/data/trip-galleries.ts`. EXIF is dropped — it carries GPS coordinates, and
those have no business in a public directory.

Originals are left untouched.
"""

from __future__ import annotations

import os
import subprocess
import sys
import tempfile

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is required:  python3 -m pip install Pillow")

MAX_EDGE = 1800
QUALITY = 86
RASTER = (".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp")
HEIC = (".heic", ".heif")
RAW = (".cr3", ".cr2", ".nef", ".arw", ".dng", ".raf", ".orf")
# Anything sips has to decode before Pillow can touch it.
VIA_SIPS = HEIC + RAW


def to_jpeg_via_sips(src: str, tmpdir: str) -> str | None:
    """Convert HEIC/RAW to JPEG using macOS sips. Returns the new path, or None."""
    out = os.path.join(tmpdir, os.path.basename(src) + ".jpg")
    result = subprocess.run(
        ["sips", "-s", "format", "jpeg", src, "--out", out],
        capture_output=True,
        text=True,
    )
    if result.returncode != 0 or not os.path.exists(out):
        print(f"  !! sips failed on {os.path.basename(src)}: {result.stderr.strip()}")
        return None
    return out


def main() -> None:
    if len(sys.argv) < 3:
        sys.exit(__doc__.strip())

    folder, slug = sys.argv[1], sys.argv[2]
    if not os.path.isdir(folder):
        sys.exit(f"no such folder: {folder}")

    out_dir = os.path.join("public", "images", "travel", slug)
    os.makedirs(out_dir, exist_ok=True)

    names = sorted(
        f for f in os.listdir(folder)
        if f.lower().endswith(RASTER + VIA_SIPS) and not f.startswith(".")
    )
    if not names:
        sys.exit(f"nothing importable in {folder}/")

    entries = []
    index = 0

    with tempfile.TemporaryDirectory() as tmpdir:
        for name in names:
            src = os.path.join(folder, name)
            working = src

            if name.lower().endswith(VIA_SIPS):
                converted = to_jpeg_via_sips(src, tmpdir)
                if converted is None:
                    continue
                working = converted

            with Image.open(working) as im:
                im = ImageOps.exif_transpose(im)  # honour rotation, then drop EXIF
                im = im.convert("RGB")
                before = im.size
                im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
                index += 1
                out_name = f"{slug}-{index:02d}.jpg"
                im.save(
                    os.path.join(out_dir, out_name),
                    "JPEG",
                    quality=QUALITY,
                    optimize=True,
                    progressive=True,
                )
                w, h = im.size

            orientation = "portrait" if h > w else "landscape"
            # Crop matches the photo, so nothing is cut away by default.
            aspect = round(max(0.62, min(1.85, w / h)), 2)
            print(f"  {name}  {before[0]}x{before[1]} -> {w}x{h}  ->  {out_name}")

            # Alternate the tilt and vary the widths so the collage doesn't line up
            # into a grid. Adjust by hand afterwards — that's the fun part.
            entries.append(
                f"""    {{
      src: '/images/travel/{slug}/{out_name}',
      alt: 'TODO describe this photo',
      caption: '',
      layout: {{ width: {88 if orientation == 'portrait' else 100}, """
                f"""rotate: {round(-2.5 + (index % 4) * 1.6, 1)}, aspect: {aspect} }},
    }},"""
            )

    print(f"\nWrote {index} file(s) to {out_dir}/")
    print(f"\nPaste into `tripGalleries` in src/data/trip-galleries.ts under '{slug}':\n")
    print("\n".join(entries))


if __name__ == "__main__":
    main()
