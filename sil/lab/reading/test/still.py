# 3D가 안 되는 기기에 보일 멈춘 그림: still/<시안><자리><문단>.webp (문단 0은 한 가닥으로 돌아간 끝). py -3.12 test/still.py [a|b]
import io, os, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright
from look import serve, OUT
threading.Timer(58, lambda: (print('58초가 지나 멈춰요', flush=True), os._exit(1))).start(); D = OUT.parents[1] / 'still'; D.mkdir(exist_ok=True); s, base = serve(); tot = 0
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio']); pg = b.new_page(viewport={'width': 1180, 'height': 820}, device_scale_factor=1.25)
    for w in sys.argv[1:] or ['a', 'b']:
        for at in (1, 2, 3):
            pg.goto('about:blank'); pg.goto(f'{base}?calm&level=0#{w}{at}'); pg.wait_for_function('window.read&&read.troupe&&read.troupe.ready!==false'); pg.add_style_tag(content='#page,#lab,#from{display:none!important}')
            for n in (1, 2, 3, 4, 0):
                pg.evaluate('n=>{read.hold();read.turn(n?n-1:4,true);read.run(.1,true)}', n); pg.wait_for_timeout(30); m = Image.open(io.BytesIO(pg.screenshot(clip={'x': 484, 'y': 0, 'width': 696, 'height': 820}, animations='disabled'))).convert('RGB'); f = D / f'{w}{at}{n}.webp'; m.save(f, quality=72, method=6); tot += f.stat().st_size
    b.close()
print('멈춘 그림', tot // 1024, 'KB', flush=True); os._exit(0)
