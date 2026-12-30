"""시험용 서버. 저장소 맨 위를 그대로 보여 줘요:  python sil/lab/alone/serve.py 8783

`python -m http.server`는 한꺼번에 다섯 개까지만 줄을 세워서, 브라우저를 여럿 띄우면 파일이 '연결 거부'로 빠져요. 여기서는 줄을 길게 하고, 고친 파일이 바로 보이게 저장해 두지 않게 해요.
"""
import functools, http.server, sys
from pathlib import Path


class Quiet(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def log_message(self, *a):
        pass


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 256
    daemon_threads = True


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8783
    root = Path(__file__).resolve().parents[3]
    print(f'http://localhost:{port}/sil/lab/alone/', flush=True)
    Server(('127.0.0.1', port), functools.partial(Quiet, directory=str(root))).serve_forever()
