#!/usr/bin/env python3
"""
Edit the travel page's words in one text file.

    python3 scripts/travel_text.py export     # write travel.txt
    ...edit travel.txt...
    python3 scripts/travel_text.py apply      # write it back

Covers the three bits of prose per trip:

    destination   the big word on the boarding pass
    note          the italic line under it (blank = no line)
    intro         the sentence at the top of that trip's photo page

Photo captions are a different file — `scripts/captions.py`.

Apostrophes are handled; type them normally.
"""

from __future__ import annotations

import os
import re
import sys

TRIPS = "src/data/trips.ts"
GALLERIES = "src/data/trip-galleries.ts"
TXT = "travel.txt"

HEADER = """# ─────────────────────────────────────────────────────────────────────────────
# TRAVEL PAGE COPY
#
# One block per trip.
#
#   destination:  the big word on the boarding-pass card
#   note:         the italic line under it — leave blank for none
#   intro:        the sentence at the top of that trip's photo page
#
# Rules:
#   • edit the text after the colon only
#   • don't change the [id] lines — they're what puts the text back in place
#   • one line each; apostrophes and dashes are fine, type them normally
#
# Photo captions live in captions.txt (scripts/captions.py).
#
# When you're done:   python3 scripts/travel_text.py apply
# ─────────────────────────────────────────────────────────────────────────────

"""


def esc(v: str) -> str:
    return v.replace("\\", "\\\\").replace("'", "\\'")


def unesc(v: str) -> str:
    return v.replace("\\'", "'").replace("\\\\", "\\")


def join_concat(block: str) -> str:
    """Collapse `'a ' + 'b'` into one string."""
    return unesc("".join(re.findall(r"'((?:[^'\\]|\\.)*)'", block, re.S)))


def read_intros() -> dict[str, str]:
    src = open(GALLERIES, encoding="utf-8").read()
    out = {}
    for m in re.finditer(r"slug: '([^']+)',\s*intro:\s*((?:'(?:[^'\\]|\\.)*'\s*\+?\s*)+),", src):
        out[m.group(1)] = join_concat(m.group(2))
    return out


def export() -> None:
    trips = open(TRIPS, encoding="utf-8").read()
    intros = read_intros()
    out = [HEADER]
    n = 0
    for m in re.finditer(r"id: '([^']+)',(.*?)\n  \},", trips, re.S):
        tid, body = m.group(1), m.group(2)
        dest = re.search(r"destination: '((?:[^'\\]|\\.)*)'", body)
        note = re.search(r"note: '((?:[^'\\]|\\.)*)'", body)
        slug = re.search(r"postSlug: '([^']+)'", body)
        key = slug.group(1) if slug else tid
        out.append(
            f"[{tid}]\n"
            f"destination: {unesc(dest.group(1)) if dest else ''}\n"
            f"note: {unesc(note.group(1)) if note else ''}\n"
            f"intro: {intros.get(key, '')}\n\n"
        )
        n += 1
    open(TXT, "w", encoding="utf-8").write("".join(out))
    print(f"wrote {TXT} — {n} trips. Edit it, then: python3 scripts/travel_text.py apply")


def parse_txt() -> dict[str, dict[str, str]]:
    edits: dict[str, dict[str, str]] = {}
    current = None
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
            if key in ("destination", "note", "intro"):
                edits[current][key] = value.strip()
    return edits


def apply(force: bool = False) -> None:
    if not os.path.exists(TXT):
        sys.exit(f"no {TXT} — run `python3 scripts/travel_text.py export` first")
    if not force and max(os.path.getmtime(TRIPS), os.path.getmtime(GALLERIES)) > os.path.getmtime(TXT):
        sys.exit(
            f"The data files are newer than {TXT}.\n"
            f"Applying now would overwrite those edits with the older text.\n\n"
            f"  keep them:     python3 scripts/travel_text.py export\n"
            f"  discard them:  python3 scripts/travel_text.py apply --force"
        )

    edits = parse_txt()
    if not edits:
        sys.exit(f"{TXT} has no [id] blocks — nothing written")

    trips = open(TRIPS, encoding="utf-8").read()
    changed = 0
    slug_for: dict[str, str] = {}

    def per_trip(m: re.Match) -> str:
        nonlocal changed
        tid, body = m.group(1), m.group(2)
        e = edits.get(tid)
        slug = re.search(r"postSlug: '([^']+)'", body)
        slug_for[tid] = slug.group(1) if slug else tid
        if not e:
            return m.group(0)
        new = body
        if "destination" in e:
            new = re.sub(r"(destination: ')(?:[^'\\]|\\.)*(')",
                         lambda mm: mm.group(1) + esc(e["destination"]) + mm.group(2), new)
        if "note" in e:
            if e["note"]:
                if re.search(r"note: '", new):
                    new = re.sub(r"(note: ')(?:[^'\\]|\\.)*(')",
                                 lambda mm: mm.group(1) + esc(e["note"]) + mm.group(2), new)
                else:  # add one where there wasn't a note before
                    new = re.sub(r"(\n    postSlug:)", f"\n    note: '{esc(e['note'])}',\\1", new)
            else:
                new = re.sub(r"\n    note: '(?:[^'\\]|\\.)*',", "", new)
        if new != body:
            changed += 1
        return f"id: '{tid}',{new}\n  }},"

    trips = re.sub(r"id: '([^']+)',(.*?)\n  \},", per_trip, trips, flags=re.S)
    open(TRIPS, "w", encoding="utf-8").write(trips)

    # intros live with the galleries
    gal = open(GALLERIES, encoding="utf-8").read()
    gal_changed = 0

    def per_gallery(m: re.Match) -> str:
        nonlocal gal_changed
        slug = m.group(1)
        tid = next((t for t, s in slug_for.items() if s == slug), slug)
        e = edits.get(tid) or edits.get(slug)
        if not e or "intro" not in e or not e["intro"]:
            return m.group(0)
        gal_changed += 1
        return f"slug: '{slug}',\n    intro:\n      '{esc(e['intro'])}',"

    gal = re.sub(r"slug: '([^']+)',\s*intro:\s*(?:'(?:[^'\\]|\\.)*'\s*\+?\s*)+,",
                 per_gallery, gal)
    open(GALLERIES, "w", encoding="utf-8").write(gal)

    print(f"updated {changed} trip card(s) and {gal_changed} intro(s)")
    print("the dev server picks this up on save — no rebuild step")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "export"
    if mode == "export":
        export()
    elif mode == "apply":
        apply(force="--force" in sys.argv)
    else:
        sys.exit(__doc__.strip())
