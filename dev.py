"""Serve the product studio locally. Run with python3 dev.py."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class DevelopmentHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8744)
    options = parser.parse_args()
    directory = Path(__file__).resolve().parent / "dist"
    handler = partial(DevelopmentHandler, directory=str(directory))
    with ThreadingHTTPServer(("127.0.0.1", options.port), handler) as server:
        print(f"Neurasense studio at http://127.0.0.1:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
