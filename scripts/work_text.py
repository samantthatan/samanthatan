#!/usr/bin/env python3
"""
Edit all of the work page's copy in one plain-text file.

    python3 scripts/work_text.py export     # write work.txt
    ...edit work.txt...
    python3 scripts/work_text.py apply      # write it back into the TS

Exists so you never have to think about single quotes, escaped apostrophes or
`+` line continuations — the three things that have broken this project's data
files so far. Type apostrophes normally; this handles the escaping.

The [[chip|logo]] and ((muted)) markers are left visible in the text file,
because they're part of the copy: keep them, move them, delete them, add new
ones. Available marks are listed in the file's header.
"""

from __future__ import annotations

import os
import re
import sys

DATA = "src/data/work.ts"
TXT = "work.txt"

HEADER = """# ─────────────────────────────────────────────────────────────────────────────
# WORK PAGE COPY
#
# Edit the text under each heading. Rules:
#
#   • one paragraph per block, separated by a blank line
#   • add a paragraph by adding a block; delete one by deleting its block
#   • don't change the [heading] lines — they're what puts text back in place
#   • apostrophes, dashes, accents: type them normally
#
# INLINE MARKS (optional, keep or drop as you like)
#
#   [[MORSE Corp|morse]]     boxed label with a real logo
#   [[student store|store]]  boxed label with a drawn icon
#   [[HubSpot]]              boxed label, no mark
#   ((Jan – Jul 2026))       greyed-back aside
#
#   logos:  northeastern nulondon morse hubspot deca akpsi bcz python aws tableau canva
#   icons:  school plane dance chart spark search heart trophy store code globe run
#           chef nature
#
# A name that isn't in those lists just drops the mark — it can't break the page.
#
# When you're done:   python3 scripts/work_text.py apply
# ─────────────────────────────────────────────────────────────────────────────

"""


def ts_escape(value: str) -> str:
    """Escape for a single-quoted TS string."""
    return value.replace("\\", "\\\\").replace("'", "\\'")


def ts_unescape(value: str) -> str:
    return value.replace("\\'", "'").replace("\\\\", "\\")


def join_concat(block: str) -> str:
    """Collapse `'a ' +\n 'b'` into one string, then unescape it."""
    parts = re.findall(r"'((?:[^'\\]|\\.)*)'", block, re.S)
    return ts_unescape("".join(parts))


def export() -> None:
    src = open(DATA, encoding="utf-8").read()

    # trailing newline so the final property matches the same `,\n` pattern
    lead = re.search(r"export const workLead = \{(.*?)\n\};", src, re.S).group(1) + "\n"
    headline = join_concat(re.search(r"headline:(.*?),\n", lead, re.S).group(1))
    body = join_concat(re.search(r"body:(.*?),\n", lead, re.S).group(1))

    out = [HEADER, "[headline]\n", headline, "\n\n[body]\n", body, "\n"]

    sections = re.search(
        r"export const workSections: WorkSection\[\] = \[(.*?)\n\];", src, re.S
    ).group(1)
    for block in re.finditer(r"label: '([^']+)',\s*lines: \[(.*?)\n    \],", sections, re.S):
        out.append(f"\n\n[section: {block.group(1)}]\n")
        chunks = re.split(r",\n(?=      ')", block.group(2).strip().rstrip(","))
        for chunk in chunks:
            out.append("\n" + join_concat(chunk) + "\n")

    open(TXT, "w", encoding="utf-8").write("".join(out))
    print(f"wrote {TXT} — edit it, then: python3 scripts/work_text.py apply")


def parse_txt() -> tuple[str, str, list[tuple[str, list[str]]]]:
    headline = body = ""
    sections: list[tuple[str, list[str]]] = []
    current: str | None = None
    buf: list[str] = []

    def flush() -> None:
        nonlocal headline, body, buf
        text = "\n".join(buf).strip()
        blocks = [b.strip() for b in re.split(r"\n\s*\n", text) if b.strip()]
        if current == "headline":
            headline = " ".join(blocks)
        elif current == "body":
            body = " ".join(blocks)
        elif current and current.startswith("section:"):
            sections.append((current.split(":", 1)[1].strip(), blocks))
        buf = []

    for raw in open(TXT, encoding="utf-8"):
        line = raw.rstrip("\n")
        if line.lstrip().startswith("#"):
            continue
        head = re.match(r"^\[(.+)\]\s*$", line.strip())
        if head:
            if current:
                flush()
            current = head.group(1).strip()
            continue
        buf.append(line)
    if current:
        flush()
    return headline, body, sections


def apply(force: bool = False) -> None:
    if not os.path.exists(TXT):
        sys.exit(f"no {TXT} — run `python3 scripts/work_text.py export` first")

    if not force and os.path.getmtime(DATA) > os.path.getmtime(TXT):
        sys.exit(
            f"{DATA} is newer than {TXT}.\n"
            f"You've edited the TypeScript directly since the last export, and applying\n"
            f"now would overwrite those edits with the older text.\n\n"
            f"  keep the direct edits:  python3 scripts/work_text.py export\n"
            f"  discard them:           python3 scripts/work_text.py apply --force"
        )

    headline, body, sections = parse_txt()
    if not sections:
        sys.exit(f"{TXT} has no [section: ...] blocks — nothing written")
    if not headline:
        print("note: no [headline] block — the page will open straight at the first section")

    src = open(DATA, encoding="utf-8").read()

    lead = (
        "export const workLead = {\n"
        f"  headline: '{ts_escape(headline)}',\n"
        f"  body: '{ts_escape(body)}',\n"
        "};"
    )
    src = re.sub(r"export const workLead = \{.*?\n\};", lambda _: lead, src, count=1, flags=re.S)

    body_out = ["export const workSections: WorkSection[] = ["]
    for label, lines in sections:
        body_out.append("  {")
        body_out.append(f"    label: '{ts_escape(label)}',")
        body_out.append("    lines: [")
        for line in lines:
            body_out.append(f"      '{ts_escape(line)}',")
        body_out.append("    ],")
        body_out.append("  },")
    body_out.append("];")
    src = re.sub(
        r"export const workSections: WorkSection\[\] = \[.*?\n\];",
        lambda _: "\n".join(body_out),
        src,
        count=1,
        flags=re.S,
    )

    open(DATA, "w", encoding="utf-8").write(src)
    total = sum(len(l) for _, l in sections)
    print(f"updated {DATA} — {len(sections)} sections, {total} paragraphs")
    print("the dev server picks this up on save — no rebuild step")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "export"
    if mode == "export":
        export()
    elif mode == "apply":
        apply(force="--force" in sys.argv)
    else:
        sys.exit(__doc__.strip())
