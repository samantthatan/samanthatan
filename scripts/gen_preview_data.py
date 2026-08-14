#!/usr/bin/env python3
"""
Generate `preview-data.js` from the real TypeScript data files.

    python3 scripts/gen_preview_data.py

The static preview harness used to hand-mirror `trips.ts` and `trip-galleries.ts`
in each HTML file. With twelve destinations that guarantees drift — edit the TS
and the preview quietly keeps showing the old thing. This reads the actual source
instead, so the preview can only be out of date if you forget to re-run it.

It converts the TS array literals to JSON. That works because these files are
plain data: no expressions, no imports inside the arrays, no template strings.
If that ever stops being true, this will fail loudly rather than emit nonsense.
"""

from __future__ import annotations

import json
import os
import re
import sys


def strip_comments(text: str) -> str:
    """
    Remove // and /* */ comments that sit outside string literals.

    Handles all three JS string forms. Getting this wrong is subtle and nasty:
    an apostrophe in a comment ("don't") opens a bogus string, everything after
    it desyncs, and the `//` in a later https:// URL gets eaten as a comment —
    which is exactly the bug this replaced. Comments are therefore checked
    *before* quotes, so quotes inside a comment can never open a string.
    """
    out = []
    i, n = 0, len(text)
    while i < n:
        # comments first — a quote inside one must not start a string
        if text.startswith("//", i):
            nl = text.find("\n", i)
            if nl == -1:
                break
            i = nl
            continue
        if text.startswith("/*", i):
            end = text.find("*/", i)
            i = n if end == -1 else end + 2
            continue

        ch = text[i]
        if ch in "'\"`":
            j = i + 1
            while j < n:
                if text[j] == "\\":
                    j += 2
                    continue
                if text[j] == ch:
                    break
                j += 1
            out.append(text[i:j + 1])
            i = j + 1
            continue

        out.append(ch)
        i += 1
    return "".join(out)

def ts_object_to_json(text: str, decl: str):
    """Same as ts_array_to_json but for `export const <decl> = { ... }`."""
    m = re.search(r"(?:export )?const " + decl + r"[^=]*=\s*\{", text)
    if not m:
        sys.exit(f"could not find `{decl}` object")
    start = m.end() - 1
    depth, i, n = 0, start, len(text)
    while i < n:
        c = text[i]
        if c == "'":
            i += 1
            while i < n and text[i] != "'":
                i += 2 if text[i] == "\\" else 1
        elif c in "[{":
            depth += 1
        elif c in "]}":
            depth -= 1
            if depth == 0:
                break
        i += 1
    return _to_json(text[start:i + 1], decl)


def _to_json(body: str, decl: str):
    """
    Convert a TS object/array literal to JSON.

    Has to scan character by character rather than regex-replace: the data mixes
    both quote styles, and a naive pass treats the apostrophes inside a
    double-quoted paragraph ("I\'m studying...") as single-quoted string
    delimiters and shreds it.
    """
    out = []
    i, n = 0, len(body)
    while i < n:
        c = body[i]
        if c == '"':                       # already a JSON string; copy verbatim
            j = i + 1
            while j < n:
                if body[j] == "\\":
                    j += 2
                    continue
                if body[j] == '"':
                    break
                j += 1
            out.append(body[i:j + 1])
            i = j + 1
        elif c == "'":                     # single-quoted; re-emit as JSON
            j, buf = i + 1, []
            while j < n:
                if body[j] == "\\":
                    buf.append(body[j + 1])
                    j += 2
                    continue
                if body[j] == "'":
                    break
                buf.append(body[j])
                j += 1
            out.append(json.dumps("".join(buf)))
            i = j + 1
        else:
            out.append(c)
            i += 1

    text = "".join(out)

    # Join `'a ' + 'b'` concatenations — the work copy is written that way so the
    # source stays inside a sane line length.
    joiner = re.compile(r'"((?:[^"\\]|\\.)*)"\s*\+\s*"((?:[^"\\]|\\.)*)"')
    while joiner.search(text):
        text = joiner.sub(lambda m: '"' + m.group(1) + m.group(2) + '"', text)

    text = re.sub(r"([{,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:", r'\1"\2":', text)
    text = re.sub(r",(\s*[}\]])", r"\1", text)
    text = re.sub(r"\}\s*as const", "}", text)
    try:
        return json.loads(text)
    except json.JSONDecodeError as exc:
        sys.exit(f"{decl}: could not parse as JSON — {exc}")


def ts_array_to_json(text: str, decl: str):
    """Extract `export const <decl> ... = [ ... ];` and parse it as JSON."""
    m = re.search(r"(?:export )?const " + decl + r"[^=]*=\s*\[", text)
    if not m:
        sys.exit(f"could not find `{decl}` array")

    start = m.end() - 1
    depth, i, n = 0, start, len(text)
    while i < n:
        c = text[i]
        if c == "'":
            i += 1
            while i < n and text[i] != "'":
                i += 2 if text[i] == "\\" else 1
        elif c in "[{":
            depth += 1
        elif c in "]}":
            depth -= 1
            if depth == 0:
                break
        i += 1
    return _to_json(text[start:i + 1], decl)


def main() -> None:
    trips_src = strip_comments(open("src/data/trips.ts").read())
    gal_src = strip_comments(open("src/data/trip-galleries.ts").read())

    trips = ts_array_to_json(trips_src, "trips")
    galleries = ts_array_to_json(gal_src, "tripGalleries")

    # Spread templates, so the preview positions prints exactly like the app.
    tpl_src = strip_comments(open("src/data/spread-templates.ts").read())
    templates = {
        str(n): ts_array_to_json(tpl_src, name)
        for n, name in ((4, "FOUR"), (5, "FIVE"), (6, "SIX"), (7, "SEVEN"))
    }
    m = re.search(r"export const SPREAD_ASPECT\s*=\s*([0-9.]+)", tpl_src)
    aspect = float(m.group(1)) if m else 1.45

    # About page: the letter and its polaroids, so edits to about.ts show up in
    # the harness instead of silently diverging from it.
    # Work page: lead + sections, so the harness shows the real copy.
    work_src = strip_comments(open("src/data/work.ts", encoding="utf-8").read())
    work = {
        "lead": ts_object_to_json(work_src, "workLead"),
        "sections": ts_array_to_json(work_src, "workSections"),
        "resumeHref": re.search(r"resumeHref = '([^']+)'", work_src).group(1),
        "stickers": ts_array_to_json(work_src, "workStickers"),
        "linkedinHref": re.search(r"linkedinHref = '([^']+)'", work_src).group(1),
    }

    # Moving board.
    well_src = strip_comments(open("src/data/wellness.ts", encoding="utf-8").read())
    moving = ts_object_to_json(well_src, "movingBoard")
    moving["stravaHref"] = re.search(r"stravaHref = '([^']+)'", well_src).group(1)
    # The embed can be switched off by setting it to null in the data file.
    moving["embed"] = (
        None
        if re.search(r"stravaEmbed[^=]*=\s*null", well_src)
        else ts_object_to_json(well_src, "stravaEmbed")
    )

    # Food: the Beli profile card.
    # Fuji photos for the camera slideshow.
    # Page eyebrows + intros, so the harnesses stop hard-coding them.
    pages = ts_object_to_json(
        strip_comments(open("src/data/pages.ts", encoding="utf-8").read()), "pageHeaders"
    )

    fuji_src = strip_comments(open("src/data/fuji.ts", encoding="utf-8").read())
    fuji = {
        "intro": ts_object_to_json(fuji_src, "fujiIntro"),
        "photos": ts_array_to_json(fuji_src, "fujiPhotos"),
    }
    for ph in fuji["photos"]:
        # both paths need the harness prefix — missing one leaves a silent 404
        ph["src"] = "public" + ph["src"]
        ph["thumb"] = "public" + ph["thumb"]

    beli_src = strip_comments(open("src/data/beli.ts", encoding="utf-8").read())
    beli = ts_object_to_json(beli_src, "beliProfile")
    beli["url"] = re.search(r"beliProfileUrl = '([^']+)'", beli_src).group(1)

    about_src = strip_comments(open("src/data/about.ts").read())
    about_photos = ts_array_to_json(about_src, "aboutPhotos")
    about_stickers = ts_array_to_json(about_src, "aboutStickers")
    for photo in about_photos:
        photo["src"] = "public" + photo["src"]
    letter = ts_object_to_json(about_src, "letter")

    # The preview serves from the project root, so public/ stays in the path.
    for gallery in galleries:
        for photo in gallery["photos"]:
            photo["src"] = "public" + photo["src"]

    by_slug = {g["slug"]: g for g in galleries}

    payload = (
        "/* GENERATED by scripts/gen_preview_data.py — do not edit.\n"
        "   Re-run after changing src/data/trips.ts or trip-galleries.ts. */\n"
        "window.PREVIEW = {\n"
        f"  trips: {json.dumps(trips, indent=2, ensure_ascii=False)},\n"
        f"  galleries: {json.dumps(by_slug, indent=2, ensure_ascii=False)},\n"
        f"  spreadAspect: {aspect},\n"
        f"  pages: {json.dumps(pages, indent=2, ensure_ascii=False)},\n"
        f"  fuji: {json.dumps(fuji, indent=2, ensure_ascii=False)},\n"
        f"  beli: {json.dumps(beli, indent=2, ensure_ascii=False)},\n"
        f"  moving: {json.dumps(moving, indent=2, ensure_ascii=False)},\n"
        f"  work: {json.dumps(work, indent=2, ensure_ascii=False)},\n"
        f"  about: {json.dumps({'letter': letter, 'photos': about_photos, 'stickers': about_stickers}, indent=2, ensure_ascii=False)},\n"
        f"  templates: {json.dumps(templates, indent=2)}\n"
        "};\n"
    )
    with open("preview-data.js", "w") as fh:
        fh.write(payload)

    linked = sum(1 for t in trips if t.get("postSlug") in by_slug)
    photos = sum(len(g["photos"]) for g in galleries)
    print(f"wrote preview-data.js — {len(trips)} trips, {len(galleries)} galleries, "
          f"{photos} photos, {linked} cards link to a gallery")


if __name__ == "__main__":
    main()
