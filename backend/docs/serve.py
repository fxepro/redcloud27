"""Serve the docs folder with caching turned off, so edits show on the next load.

Usage:  python backend/docs/serve.py [port]
"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class NoCache(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


port = int(sys.argv[1]) if len(sys.argv) > 1 else 4200
handler = partial(NoCache, directory=str(Path(__file__).resolve().parent))
print(f"Serving docs on http://localhost:{port}")
ThreadingHTTPServer(("", port), handler).serve_forever()
