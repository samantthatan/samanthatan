#!/usr/bin/env python3
"""
Static server for the preview harness (see .claude/launch.json → "preview").

Serves the *project root*, not just `public/`, because `shader-test.html` fetches
`/src/components/film/filmLensShader.ts` over HTTP to compile the real shader
source rather than a copy that can drift.

Two reasons this exists instead of a plain `python3 -m http.server`:

  1. PORT. `http.server` only takes a port as a positional argument, so the port
     was hardcoded to 8787 — which collided with another session holding it.
     Reading $PORT lets the harness assign a free one. The 4183 fallback is only
     for running this by hand; the harness always supplies PORT.
  2. Caching. The preview pane serves from cache aggressively; during this
     project's earlier sessions that made edited files look like no-ops until a
     query string was appended. `Cache-Control: no-store` removes that trap.
"""

from __future__ import annotations

import functools
import http.server
import os
import socketserver
import sys

# __file__ is absolute because launch.json passes an absolute path, so this never
# needs os.getcwd() — which the Xcode CLT python is denied when spawned here.
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

HOST = "127.0.0.1"
PORT = int(os.environ.get("PORT") or 4183)


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store, max-age=0")
        super().end_headers()

    def log_message(self, fmt: str, *args) -> None:
        sys.stderr.write("%s %s\n" % (self.address_string(), fmt % args))


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main() -> None:
    handler = functools.partial(Handler, directory=ROOT)
    try:
        with Server((HOST, PORT), handler) as httpd:
            print(f"preview: serving {ROOT} on http://{HOST}:{PORT}", flush=True)
            httpd.serve_forever()
    except OSError as exc:
        sys.exit(f"preview: could not bind {HOST}:{PORT} — {exc}")


if __name__ == "__main__":
    main()
