"""[S8] 기준 N11의 견주는 그림. 프롤로그의 휜 벽, 진주, 쳄발로와 '건너간 악보'를 나란히 놓고(beside.jpg), 넘어가는 중간도 뽑아요(between.jpg).

  python sil/test/serve.py 8870 을 켠 뒤   SIL_BASE=http://localhost:8870 python sil/lab/crossing/beside.py
"""
import io, os, time
from PIL import Image
from playwright.sync_api import sync_playwright

W, H = 1280, 720; OUT = 'sil/lab/crossing/'; base, hub = os.environ.get('SIL_BASE', 'http://localhost:8870'), os.environ.get('SIL_HUB', 'http://localhost:8871/')
def sheet(L, n, name): w, h = 640, 360; S = Image.new('RGB', (n * w, -(-len(L) // n) * h)); [S.paste(i.resize((w, h), Image.LANCZOS), (j % n * w, j // n * h)) for j, i in enumerate(L)]; S.save(OUT + name, quality=84)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio']); g = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
    def shot(): return Image.open(io.BytesIO(g.screenshot())).convert('RGB')
    def at(id, wait=2.2): g.goto('about:blank'); g.goto(f'{base}/sil/?teacher&light=0&hub={hub}#{id}'); g.wait_for_function(f"window.sil&&sil.all&&sil.c.step.id==='{id}'", timeout=20000); g.add_style_tag(content='header,#top,#tip,#say,#act,#back,#xl{visibility:hidden!important}'); time.sleep(wait)
    def pull(share, sec=.5):
        "길의 share만큼 끌고 그대로 붙들어요"
        q = g.evaluate('({x:sil.hand.x,y:sil.hand.y,...sil.path()})'); g.mouse.move(q['x'], q['y']); g.mouse.down()
        for i in range(1, 13): g.mouse.move(q['x'] + q['dx'] * share * i / 12, q['y'] + q['dy'] * share * i / 12); time.sleep(sec / 12)
        time.sleep(.8)
    mine = []; at('x-pull'); mine.append(shot()); at('x-hang')
    for _ in range(3): g.keyboard.down('Space'); time.sleep(.25); g.keyboard.up('Space'); time.sleep(1.1)
    time.sleep(1); mine.append(shot()); at('x-glory', 1.6); mine.append(shot())
    sheet([Image.open(f'sil/a/f{k}.jpg').convert('RGB').resize((W, H)) for k in (4, 2, 8)] + mine, 3, 'beside.jpg')
    mid = []; at('x-first')
    for k in (.2, .4, .6, .8): pull(k); mid.append(shot()); g.mouse.up(); time.sleep(.9); at('x-first', 1.2)
    for id, times in (('x-two', (.5, 1.1, 1.7, 2.5)), ('x-thread', (.8, 1.7, 2.6, 3.8))):
        at(id, 0); t0 = time.time()
        for t in times: time.sleep(max(0, t0 + t - time.time())); mid.append(shot())
    sheet(mid, 4, 'between.jpg'); b.close()
