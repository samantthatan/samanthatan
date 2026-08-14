#!/usr/bin/env python3
"""
Edit the page headers — the small uppercase word and the line under it.

    python3 scripts/pages_text.py export     # write pages.txt
    ...edit pages.txt...
    python3 scripts/pages_text.py apply      # write it back

    eyebrow:  the small uppercase word at the top of the page
    intro:    the line under it — leave blank for none

Apostrophes are handled; type them normally.
"""

from __future__ import annotations

import os
import re
import sys

DATA = "src/data/pages.ts"
TXT = "pages.txt"

HEADER = """# ─────────────────────────────────────────────────────────────────────────────
# PAGE HEADERS
#
# One block per page.
#
#   eyebrow:  the small uppercase word at the very top
#   intro:    the line underneath it — leave blank for no line
#
# Rules:
#   • edit the text after the colon only
#   • don't change the [page] lines
#   • one line each; apostrophes and dashes are fine
#
# When you're done:   python3 scripts/pages_text.py apply
# ─────────────────────────────────────────────────────────────────────────────

"""

BLOCK = re.compile(
    r"(?P<key>\w+): \{\s*eyebrow: '(?P<eyebrow>(?:[^'\\]|\\.)*)',\s*"
    r"intro:\s*(?P<intro>(?:'(?:[^'\\]|\\.)*'\s*\+?\s*)*'(?:[^'\\]|\\.)*'|''),",
    re.S,
)


def esc(v: str) -> str:
    return v.replace("\\", "\\\\").replace("'", "\\'")


def unesc(v: str) -> str:
    return v.replace("\\'", "'").replace("\\\\", "\\")


def join_concat(block: str) -> str:
    return unesc("".join(re.findall(r"'((?:[^'\\]|\\.)*)'", block, re.S)))


def export() -> None:
    src = open(DATA, encoding="utf-8").read()
    out = [HEADER]
    n = 0
    for m in BLOCK.finditer(src):
        out.append(
            f"[{m.group('key')}]\n"
            f"eyebrow: {unesc(m.group('eyebrow'))}\n"
            f"intro: {join_concat(m.group('intro'))}\n\n"
        )
        n += 1
    open(TXT, "w", encoding="utf-8").write("".join(out))
    print(f"wrote {TXT} — {n} pages. Edit it, then: python3 scripts/pages_text.py apply")


def apply(force: bool = False) -> None:
    if not os.path.exists(TXT):
        sys.exit(f"no {TXT} — run `python3 scripts/pages_text.py export` first")
    if not force and os.path.getmtime(DATA) > os.path.getmtime(TXT):
        sys.exit(
            f"{DATA} is newer than {TXT}.\n"
            f"Applying now would overwrite those edits with the older text.\n\n"
            f"  keep them:     python3 scripts/pages_text.py export\n"
            f"  discard them:  python3 scripts/pages_text.py apply --force"
        )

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
            if key.strip() in ("eyebrow", "intro"):
                edits[current][key.strip()] = value.strip()

    if not edits:
        sys.exit(f"{TXT} has no [page] blocks — nothing written")

    src = open(DATA, encoding="utf-8").read()
    changed = 0

    def swap(m: re.Match) -> str:
        nonlocal changed
        e = edits.get(m.group("key"))
        if not e:
            return m.group(0)
        eyebrow = e.get("eyebrow", unesc(m.group("eyebrow")))
        intro = e.get("intro", join_concat(m.group("intro")))
        if eyebrow == unesc(m.group("eyebrow")) and intro == join_concat(m.group("intro")):
            return m.group(0)
        changed += 1
        return f"{m.group('key')}: {{\n    eyebrow: '{esc(eyebrow)}',\n    intro: '{esc(intro)}',"

    open(DATA, "w", encoding="utf-8").write(BLOCK.sub(swap, src))
    print(f"updated {changed} page header(s) in {DATA}")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "export"
    if mode == "export":
        export()
    elif mode == "apply":
        apply(force="--force" in sys.argv)
    else:
        sys.exit(__doc__.strip())
