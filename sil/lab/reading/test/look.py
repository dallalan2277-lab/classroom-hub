# 시안을 찍어 봐요. py -3.12 look.py a1 [n=1,2,3,4] [size=1180x820] [sec=4] [soft] [q=calm] [name=]   결과는 이 폴더의 out/ (저장소에 안 올려요)
import io, os, sys, functools, http.server, threading
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
H = Path(__file__).resolve().parent; ROOT = H.parents[3]; OUT = H / 'out'; OUT.mkdir(exist_ok=True)
SOFT = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
class Q(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript'}
    def log_message(self, *a): pass
def serve():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); threading.Thread(target=s.serve_forever, daemon=True).start(); return s, f'http://127.0.0.1:{s.server_port}/sil/lab/reading/'
if __name__ == '__main__':
    threading.Timer(55, lambda: (print('55초가 지나 멈춰요', flush=True), os._exit(1))).start()
    k = dict(a.split('=', 1) for a in sys.argv[1:] if '=' in a); w = [a for a in sys.argv[1:] if '=' not in a]; ways = [x for x in w if x != 'soft'] or ['a1']
    W, Hh = map(int, k.get('size', '1180x820').split('x')); ns = [int(x) for x in k.get('n', '1,2,3,4').split(',')]; s, base = serve()
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', args=['--mute-audio', *(SOFT if 'soft' in w else [])])
        for way in ways:
            pg = b.new_page(viewport={'width': W, 'height': Hh}, device_scale_factor=float(k.get('dpr', 1))); pg.on('pageerror', lambda e: print('오류', e)); pg.on('console', lambda m: m.type in ('error', 'warning') and print(m.type, m.text[:300]))
            pg.goto(base + '?' + k.get('q', '') + '#' + way); pg.wait_for_function('window.read&&(!read.troupe||read.troupe.ready!==false)'); L = []
            for n in ns:
                pg.evaluate('([n,s])=>{read.hold();read.turn(n-1,true);if(read.troupe)read.run(s,false)}', [n, float(k.get('sec', 5))]) if 'real' not in k else (pg.evaluate('n=>read.turn(n-1,true)', n), pg.wait_for_timeout(int(float(k.get('sec', 5)) * 1000)))
                pg.wait_for_timeout(60); L.append(Image.open(io.BytesIO(pg.screenshot(animations='disabled'))).convert('RGB'))
            c = min(len(L), 2 if W > Hh else 4); z = min(1, 2000 / (W * c)); w2, h2 = int(W * z), int(Hh * z); o = Image.new('RGB', (w2 * c, h2 * -(-len(L) // c)))
            for i, m in enumerate(L): o.paste(m.resize((w2, h2), Image.LANCZOS), (i % c * w2, i // c * h2))
            f = OUT / f"{k.get('name', way)}.jpg"; o.save(f, quality=88); print(f, flush=True); pg.close()
        b.close()
    os._exit(0)
