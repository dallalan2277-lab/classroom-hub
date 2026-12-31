"""[S11] 기준 N11의 그림. python between.py a|b|sheet 임시폴더
a, b: 끄는 도중에 손을 멈춘 채로 가운데 모습을 찍어요. sheet: 프롤로그(sil/a)와 나란히 둔 그림과 가운데 모습의 그림을 .project/stages/S11에 만들어요"""
import sys, os, math
from pathlib import Path
from PIL import Image
K, T = sys.argv[1], Path(sys.argv[2]); T.mkdir(exist_ok=True); H = Path(__file__).resolve().parent; W, HH = 640, 360; U = os.environ.get('SIL_URL', 'http://localhost:8940/sil/lab/weaving/')
if K == 'sheet':
    O = H.parents[2] / '.project/stages/S11'; O.mkdir(parents=True, exist_ok=True); A = H.parents[1] / 'a'
    def sheet(L, to):
        S = Image.new('RGB', (W * 3 + 8, (HH + 4) * -(-len(L) // 3) - 4), '#333'); [S.paste(Image.open(f).convert('RGB').resize((W, HH), Image.LANCZOS), (i % 3 * (W + 4), i // 3 * (HH + 4))) for i, f in enumerate(L)]; S.save(to, quality=84, method=6)
    sheet([A / 'f2.jpg', A / 'f4.jpg', A / 'f8.jpg'] + [T / f'{n}.png' for n in ('a-pass-end', 'b-ring', 'a-cloth', 'a-loom', 'b-open', 'b-cord')], O / 'beside.webp')
    sheet([T / f'{n}.png' for n in ('a-un-3', 'a-un-7', 'a-pass-3', 'a-pass-7', 'a-tight-5', 'b-un-7', 'b-turn-3', 'b-turn-7', 'b-open-2', 'b-open-5', 'b-open-8', 'b-cord')], O / 'between.webp'); print(sorted((f.name, f.stat().st_size // 1000) for f in O.iterdir())); sys.exit()
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required']); g = b.new_page(viewport={'width': 1280, 'height': 720}); g.on('pageerror', lambda e: print('오류', e)); pic = lambda n: g.screenshot(path=str(T / f'{K}-{n}.png'))
    g.goto(U + '?who=all'); g.wait_for_function('window.lab&&!document.querySelector("#menu").hidden'); g.click(f'[data-hand={K}]'); g.wait_for_function('lab.G.i>=0'); g.wait_for_timeout(900)
    ready = lambda: (g.wait_for_function('(lab.G.btn||lab.G.x.last)&&!lab.G.auto&&performance.now()-lab.G.t0>520', timeout=15000), g.wait_for_timeout(200))
    def drag(f, stops, name):  # 멈출 곳마다 손을 댄 채로 찍어요
        ready(); a = g.evaluate('lab.hand()'); g.mouse.move(*a); g.mouse.down(); t0 = 0
        for t in stops:
            for i in range(1, 9): g.mouse.move(*f(a, t0 + (t - t0) * i / 8)); g.wait_for_timeout(16)
            t0 = t; g.wait_for_timeout(450); pic(f'{name}-{round(t * 10)}')
        for i in range(1, 9): g.mouse.move(*f(a, t0 + (1.02 - t0) * i / 8)); g.wait_for_timeout(16)
        g.mouse.up()
    R = g.evaluate('Math.min(innerHeight*.26,230)'); down = lambda a, t: (a[0], a[1] + R * t); right = lambda a, t: (a[0] + R * t, a[1])
    drag(down, (.3, .7), 'un'); g.wait_for_function('["weave","turn"].includes(lab.id)', timeout=9000); g.wait_for_timeout(700); pic('loom')
    if K == 'a':
        z = g.evaluate('lab.cloth(1.04,.1)'); drag(lambda a, t: (a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t), (.3, .7), 'pass'); ready(); pic('pass-end')
    else:
        o = g.evaluate('lab.centre()'); spin = lambda a, t: (o[0] + math.hypot(a[0] - o[0], a[1] - o[1]) * .85 * math.sin(t * 6.4), o[1] - math.hypot(a[0] - o[0], a[1] - o[1]) * .85 * math.cos(t * 6.4)); drag(spin, (.3, .7), 'turn'); ready(); pic('ring')
    g.click('#sub'); g.wait_for_function('["tight","open"].includes(lab.id)', timeout=20000)
    if K == 'b': ready(); pic('open')
    drag(down if K == 'a' else right, (.5,) if K == 'a' else (.2, .5, .8), 'tight' if K == 'a' else 'open'); g.wait_for_function('lab.id=="cloth"', timeout=9000); g.wait_for_timeout(1500); pic('cloth')
    for _ in range(2): ready(); g.click('#act'); g.wait_for_timeout(700)
    ready(); a = g.evaluate('lab.hand()'); g.mouse.move(*a); g.mouse.down(); g.mouse.move(a[0] + 20, a[1] + 95, steps=8); g.wait_for_timeout(200); pic('cord'); g.mouse.up(); b.close()
print(K, '찍음')
