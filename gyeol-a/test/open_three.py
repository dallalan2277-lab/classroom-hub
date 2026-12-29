"""세 실험을 같은 PC에서 별도 탭으로 연다. Python 3.9 이상, 추가 설치 없음."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
from urllib.request import ProxyHandler, build_opener
import sys
import webbrowser

ROOT = Path(__file__).resolve().parents[2]
SITES = ("gyeol-a", "gyeol-b", "gyeol-c")
HOST, PORT = "127.0.0.1", 18736
TYPES = {
    ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8", ".woff2": "font/woff2", ".m4a": "audio/mp4",
}


class PreviewServer(ThreadingHTTPServer):
    # Windows에서 두 번 눌러도 같은 주소에 두 서버가 번갈아 응답하지 않게 한다.
    allow_reuse_address = False


class Preview(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        parts = unquote(urlsplit(self.path).path).strip("/").split("/")
        if parts[0] not in SITES or any(k in ("", ".", "..") or "\\" in k or ":" in k for k in parts):
            self.send_error(404)
            return
        if len(parts) == 1:
            parts.append("index.html")
        path = ROOT.joinpath(*parts).resolve()
        if not path.is_relative_to(ROOT / parts[0]) or path.suffix not in TYPES or not path.is_file():
            self.send_error(404)
            return
        data = path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", TYPES[path.suffix])
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Gyeol-Preview", "three")
        self.end_headers()
        try:
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass


def open_tabs(base):
    for name in SITES:
        url = base + name + "/"
        print(url, flush=True)
        if "--serve" not in sys.argv:
            webbrowser.open_new_tab(url)


def main():
    if not all((ROOT / name / "index.html").is_file() for name in SITES):
        print("세 폴더를 같은 자리에 두고 다시 열어 주세요.")
        return 1
    base = f"http://{HOST}:{PORT}/"
    try:
        server = PreviewServer((HOST, PORT), Preview)
    except OSError:
        try:
            with build_opener(ProxyHandler({})).open(base + "gyeol-a/", timeout=2) as res:
                if res.headers.get("X-Gyeol-Preview") == "three":
                    open_tabs(base)
                    return 0
        except OSError:
            pass
        print("미리 보기 주소를 이미 쓰고 있어요. 먼저 열어 둔 창을 닫고 다시 열어 주세요.")
        return 1
    with server:
        print("결  ·  가, 나, 다를 엽니다. 세 판을 살펴보는 동안 이 창을 열어 두세요.")
        print("다 보셨으면 이 창을 닫으세요. 작업한 곡은 같은 브라우저에 남아요.")
        open_tabs(base)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
