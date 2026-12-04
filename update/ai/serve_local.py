#!/usr/bin/env python3
"""Local test server for the AI mirror (update/ai/).

Serves the repo root on 127.0.0.1 like the production Caddy (see /Caddyfile) does for the
mirror: the mirror pages (*.html) as "text/html; charset=utf-8", llms.txt/robots.txt as
"text/plain; charset=utf-8", so a chatbot or browser pointed at
http://127.0.0.1:<port>/ai/index.html decodes UTF-8 correctly. For links that stay local, build
with --base-url http://127.0.0.1:<port>/ (see update/ai/README.md).

Usage:  python update/ai/serve_local.py [port]      (default port 8765; Ctrl+C stops it)

Standard library only. For local testing, not for production.
"""
import functools
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_PORT = 8765

TYPES = {
    ".md": "text/markdown; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".xml": "text/xml; charset=utf-8",
    ".css": "text/css; charset=utf-8",
}


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, **TYPES}

    def guess_type(self, path):
        suffix = Path(str(path)).suffix.lower()
        return TYPES.get(suffix) or super().guess_type(path)

    def end_headers(self):
        # Always fetch the freshly generated files while testing.
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def main(argv):
    port = int(argv[1]) if len(argv) > 1 else DEFAULT_PORT
    handler = functools.partial(Handler, directory=str(REPO_ROOT))
    with ThreadingHTTPServer(("127.0.0.1", port), handler) as httpd:
        print(f"Serving {REPO_ROOT} at http://127.0.0.1:{port}/ai/index.html (Ctrl+C to stop)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
