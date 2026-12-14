"""Serve the product studio locally. Run with python3 dev.py."""
import argparse
import json
from urllib.error import HTTPError, URLError
from urllib.parse import unquote, urlsplit
from urllib.request import Request, urlopen
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class DevelopmentHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        path = Path(unquote(urlsplit(self.path).path))
        if any(part.startswith(".") and part != ".well-known" for part in path.parts):
            self.send_error(404)
            return None
        return super().send_head()

    def do_POST(self):
        if self.path != "/api/contact":
            self.send_error(404)
            return
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 32768 or self.headers.get_content_type() != "application/json":
                self.send_error(400)
                return
            payload = json.loads(self.rfile.read(size))
            if not isinstance(payload, dict) or not all(
                isinstance(payload.get(key), str) and payload[key].strip()
                for key in ("name", "email", "subject", "message")
            ):
                self.send_error(400)
                return
            request = Request("https://www.neurasense.io/api/contact",
                              data=json.dumps(payload).encode(),
                              headers={"Content-Type": "application/json"})
            with urlopen(request, timeout=15) as response:
                data = response.read()
                code = response.status
        except (ValueError, UnicodeError):
            self.send_error(400)
            return
        except HTTPError as error:
            code, data = error.code, error.read()
        except (URLError, TimeoutError):
            code, data = 502, b'{"error":"Contact service unavailable"}'
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(data)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8744)
    options = parser.parse_args()
    directory = Path(__file__).resolve().parent
    handler = partial(DevelopmentHandler, directory=str(directory))
    with ThreadingHTTPServer(("127.0.0.1", options.port), handler) as server:
        print(f"Neurasense studio at http://127.0.0.1:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
