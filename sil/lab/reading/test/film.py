# 시간을 따라 여러 장. py -3.12 film.py a1 from=1 to=2 t=0,.3,.6,1,1.6,2.4 [size=]   from 문단에 머물다가 to 문단으로 넘긴 뒤의 모습. from=0이면 처음 나타날 때, to=5면 한 가닥으로 돌아갈 때
import io, os, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright
from look import OUT, serve
threading.Timer(55, lambda: os._exit(1)).start(); k = dict(a.split('=', 1) for a in sys.argv[1:] if '=' in a); way = [a for a in sys.argv[1:] if '=' not in a][0]; W, H = map(int, k.get('size', '1180x820').split('x')); ts = [float(x) for x in k.get('t', '0,.3,.6,1,1.6,2.4').split(',')]; a, b = int(k.get('from', 1)), int(k.get('to', 2)); s, base = serve()
with sync_playwright() as p:
    br = p.chromium.launch(channel='chrome', args=['--mute-audio']); pg = br.new_page(viewport={'width': W, 'height': H}); pg.on('pageerror', lambda e: print('오류', e)); pg.goto(base + '?' + k.get('q', '') + '#' + way); pg.wait_for_function('window.read&&read.troupe&&read.troupe.ready!==false'); L = []; last = 0
    if a: pg.evaluate('n=>{read.hold();read.turn(n-1,true);read.run(6)}', a)
    pg.evaluate('([a,b])=>{read.hold();if(!a){read.go(read.way,read.at)}read.hold();read.turn(b-1,true)}', [a, b])
    for t in ts: pg.evaluate('d=>read.run(d)', max(t - last, .001)); last = t; pg.wait_for_timeout(40); L.append(Image.open(io.BytesIO(pg.screenshot(animations='disabled'))).convert('RGB'))
    x0 = 0 if W < H else int(W * float(k.get('x', .40))); c = [m.crop((x0, 0, W, H)) for m in L]; n = min(3, len(c)); z = min(1, 2000 / (n * c[0].width)); w, h = int(c[0].width * z), int(H * z); o = Image.new('RGB', (n * w, h * -(-len(c) // n))); [o.paste(m.resize((w, h), Image.LANCZOS), (i % n * w, i // n * h)) for i, m in enumerate(c)]; f = OUT / f"{k.get('name', 'film')}.jpg"; o.save(f, quality=88); print(f, flush=True)
os._exit(0)
