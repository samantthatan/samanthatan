#!/usr/bin/env python3
"""
Edit every trip caption in one plain-text file.

    python3 scripts/captions.py export     # write captions.txt
    ...edit captions.txt...
    python3 scripts/captions.py apply      # write them back into the TS

Exists because the captions are the one part of `trip-galleries.ts` you're
actually meant to rewrite, and hunting 67 of them through a TypeScript file is a
worse job than it needs to be. The file round-trips: export, edit, apply.

Apostrophes are handled on the way back in — type them normally.
"""

from __future__ import annotations

import os
import re
import sys

DATA = "src/data/trip-galleries.ts"
TXT = "captions.txt"

HEADER = """# ─────────────────────────────────────────────────────────────────────────────
# Trip captions. Edit the text after "caption:" and nothing else.
#
#   • one line each — they render in the handwriting font, so short reads best
#   • leave it empty to remove the caption from that photo entirely
#   • apostrophes are fine, type them normally
#   • don't change the ID lines (the ones starting with a filename)
#
# When you're done:   python3 scripts/captions.py apply
# ─────────────────────────────────────────────────────────────────────────────

"""

# Matches one photo object, capturing its filename stem and current caption.
PHOTO = re.compile(
    r"src: '(?P<src>/images/travel/(?P<slug>[^/]+)/(?P<stem>[^']+)\.jpg)',"
    r"(?P<between>.*?)"
    r"caption: '(?P<caption>(?:[^'\\]|\\.)*)',",
    re.S,
)


def unescape(value: str) -> str:
    return value.replace("\\'", "'").replace("\\\\", "\\")


def escape(value: str) -> str:
    return value.replace("\\", "\\\\").replace("'", "\\'")


def export() -> None:
    src = open(DATA).read()
    lines = [HEADER]
    current = None
    count = 0

    for m in PHOTO.finditer(src):
        slug, stem = m.group("slug"), m.group("stem")
        if slug != current:
            lines.append(f"\n[{slug}]\n")
            current = slug

        title = re.search(r"title: \{ top: '([^']*)', bottom: '([^']*)' \}", m.group("between"))
        heading = f"{title.group(1)} / {title.group(2)}" if title else ""
        lines.append(f"\n{stem}   {heading}\ncaption: {unescape(m.group('caption'))}\n")
        count += 1

    with open(TXT, "w") as fh:
        fh.write("".join(lines))
    print(f"wrote {TXT} — {count} captions. Edit it, then: python3 scripts/captions.py apply")


def apply(force: bool = False) -> None:
    if not os.path.exists(TXT):
        sys.exit(f"no {TXT} — run `python3 scripts/captions.py export` first")

    # If the TS has been edited since captions.txt was exported, applying a stale
    # file would silently revert those edits. Refuse rather than clobber.
    if not force and os.path.getmtime(DATA) > os.path.getmtime(TXT):
        sys.exit(
            f"{DATA} is newer than {TXT}.\n"
            f"You've edited the captions directly since the last export, and applying\n"
            f"now would overwrite those edits with the older text.\n\n"
            f"  keep the direct edits:  python3 scripts/captions.py export\n"
            f"  discard them:           python3 scripts/captions.py apply --force"
        )

    # stem -> new caption
    edits: dict[str, str] = {}
    stem = None
    for raw in open(TXT):
        line = raw.rstrip("\n")
        if line.startswith("#") or not line.strip() or line.startswith("["):
            continue
        if line.startswith("caption:"):
            if stem:
                edits[stem] = line[len("caption:"):].strip()
                stem = None
        else:
            stem = line.split()[0].strip()

    src = open(DATA).read()
    changed = 0

    def swap(m: re.Match) -> str:
        nonlocal changed
        new = edits.get(m.group("stem"))
        if new is None or new == unescape(m.group("caption")):
            return m.group(0)
        changed += 1
        return (
            f"src: '{m.group('src')}',{m.group('between')}caption: '{escape(new)}',"
        )

    out = PHOTO.sub(swap, src)
    if changed:
        open(DATA, "w").write(out)
    print(f"updated {changed} caption(s) in {DATA}")
    if changed:
        print("run `python3 scripts/gen_preview_data.py` to refresh the preview")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "export"
    if mode == "export":
        export()
    elif mode == "apply":
        apply(force="--force" in sys.argv)
    else:
        sys.exit(__doc__.strip())
