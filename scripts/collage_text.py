#!/usr/bin/env python3
"""
Edit the landing page's object labels and hover lines in one text file.

    python3 scripts/collage_text.py export     # write collage.txt
    ...edit collage.txt...
    python3 scripts/collage_text.py apply      # write it back

These are the words on the landing collage: the big label under each object and
the handwritten line beneath it. Apostrophes are handled — type them normally.

`apply` updates `src/data/collage.ts` *and* the copy inside `preview.html`, so
the static preview doesn't drift from the real page.
"""

from __future__ import annotations

import os
import re
import sys

DATA = "src/data/collage.ts"
PREVIEW = "preview.html"
TXT = "collage.txt"

HEADER = """# ─────────────────────────────────────────────────────────────────────────────
# LANDING PAGE COPY
#
# Each block is one object on the collage.
#
#   label:  the big word under the object
#   blurb:  the handwritten line under the label
#
# Rules:
#   • edit the text after `label:` and `blurb:` only
#   • don't change the [id] lines — they're what puts the text back in place
#   • apostrophes, dashes, accents: type them normally
#
# When you're done:   python3 scripts/collage_text.py apply
# ─────────────────────────────────────────────────────────────────────────────

"""


def ts_escape(value: str) -> str:
    return value.replace("\\", "\\\\").replace("'", "\\'")


def ts_unescape(value: str) -> str:
    return value.replace("\\'", "'").replace("\\\\", "\\")


ENTRY = re.compile(
    r"id: '(?P<id>[^']+)',(?P<between>.*?)"
    r"label: '(?P<label>(?:[^'\\]|\\.)*)',\s*"
    r"blurb: '(?P<blurb>(?:[^'\\]|\\.)*)',",
    re.S,
)


def export() -> None:
    src = open(DATA, encoding="utf-8").read()
    out = [HEADER]
    n = 0
    for m in ENTRY.finditer(src):
        out.append(
            f"[{m.group('id')}]\n"
            f"label: {ts_unescape(m.group('label'))}\n"
            f"blurb: {ts_unescape(m.group('blurb'))}\n\n"
        )
        n += 1
    open(TXT, "w", encoding="utf-8").write("".join(out))
    print(f"wrote {TXT} — {n} objects. Edit it, then: python3 scripts/collage_text.py apply")


def parse_txt() -> dict[str, dict[str, str]]:
    edits: dict[str, dict[str, str]] = {}
    current: str | None = None
    for raw in open(TXT, encoding="utf-8"):
        line = raw.rstrip("\n")
        if line.lstrip().startswith("#") or not line.strip():
            continue
        head = re.match(r"^\[(.+)\]\s*$", line.strip())
        if head:
            current = head.group(1).strip()
            edits[current] = {}
            continue
        if current and ":" in line:
            key, _, value = line.partition(":")
            key = key.strip()
            if key in ("label", "blurb"):
                edits[current][key] = value.strip()
    return edits


def apply(force: bool = False) -> None:
    if not os.path.exists(TXT):
        sys.exit(f"no {TXT} — run `python3 scripts/collage_text.py export` first")

    if not force and os.path.getmtime(DATA) > os.path.getmtime(TXT):
        sys.exit(
            f"{DATA} is newer than {TXT}.\n"
            f"You've edited the TypeScript directly since the last export, and applying\n"
            f"now would overwrite those edits with the older text.\n\n"
            f"  keep the direct edits:  python3 scripts/collage_text.py export\n"
            f"  discard them:           python3 scripts/collage_text.py apply --force"
        )

    edits = parse_txt()
    if not edits:
        sys.exit(f"{TXT} has no [id] blocks — nothing written")

    src = open(DATA, encoding="utf-8").read()
    changed = 0

    def swap(m: re.Match) -> str:
        nonlocal changed
        e = edits.get(m.group("id"))
        if not e:
            return m.group(0)
        label = e.get("label", ts_unescape(m.group("label")))
        blurb = e.get("blurb", ts_unescape(m.group("blurb")))
        if label == ts_unescape(m.group("label")) and blurb == ts_unescape(m.group("blurb")):
            return m.group(0)
        changed += 1
        return (
            f"id: '{m.group('id')}',{m.group('between')}"
            f"label: '{ts_escape(label)}',\n    blurb: '{ts_escape(blurb)}',"
        )

    open(DATA, "w", encoding="utf-8").write(ENTRY.sub(swap, src))

    # keep the static preview in step
    prev = open(PREVIEW, encoding="utf-8").read()
    for oid, e in edits.items():
        if "label" in e:
            prev = re.sub(
                rf"(\{{ id:'{oid}',\s*label:')(?:[^'\\]|\\.)*(')",
                lambda mm, v=e["label"]: mm.group(1) + ts_escape(v) + mm.group(2),
                prev,
            )
        if "blurb" in e:
            prev = re.sub(
                rf"(\{{ id:'{oid}',.*?blurb:')(?:[^'\\]|\\.)*(')",
                lambda mm, v=e["blurb"]: mm.group(1) + ts_escape(v) + mm.group(2),
                prev,
            )
    open(PREVIEW, "w", encoding="utf-8").write(prev)

    print(f"updated {changed} object(s) in {DATA} and synced {PREVIEW}")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "export"
    if mode == "export":
        export()
    elif mode == "apply":
        apply(force="--force" in sys.argv)
    else:
        sys.exit(__doc__.strip())
