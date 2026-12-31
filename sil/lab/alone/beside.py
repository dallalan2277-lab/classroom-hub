"""[S9] 기준 N11의 견주는 그림. 프롤로그의 진주, 휜 벽, 쳄발로와 '혼자 남은 반주자'를 나란히 놓고(beside.jpg), 넘어가는 중간도 뽑아요(between.jpg).

  python sil/test/serve.py 8900 을 켠 뒤   SIL_BASE=http://localhost:8900 SIL_HUB=http://localhost:8901/ python sil/lab/alone/beside.py
"""
import io, os, time
from PIL import Image
from playwright.sync_api import sync_playwright

W, H = 1280, 720; OUT = 'sil/lab/alone/'; base, hub = os.environ.get('SIL_BASE', 'http://localhost:8900'), os.environ.get('SIL_HUB', 'http://localhost:8901/')
def sheet(L, n, name): w, h = 640, 360; S = Image.new('RGB', (n * w, -(-len(L) // n) * h)); [S.paste(i.resize((w, h), Image.LANCZOS), (j % n * w, j // n * h)) for j, i in enumerate(L)]; S.save(OUT + name, quality=84)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio']); g = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
    def shot(): return Image.open(io.BytesIO(g.screenshot())).convert('RGB')
    def at(id, wait=2.2): g.goto('about:blank'); g.goto(f'{base}/sil/?teacher&light=0&hub={hub}#{id}'); g.wait_for_function(f"window.sil&&sil.all&&sil.c.step.id==='{id}'", timeout=20000); g.add_style_tag(content='header,#top,#tip,#say,#act,#back,#xl,#al{visibility:hidden!important}'); time.sleep(wait)
    def pull(share, sec=.5):
        "길의 share만큼 끌고 그대로 붙들어요"
        q = g.evaluate('({x:sil.hand.x,y:sil.hand.y,...sil.path()})'); g.mouse.move(q['x'], q['y']); g.mouse.down()
        for i in range(1, 13): g.mouse.move(q['x'] + q['dx'] * share * i / 12, q['y'] + q['dy'] * share * i / 12); time.sleep(sec / 12)
        time.sleep(.8)
    def times(L):
        t0 = time.time(); out = []
        for t in L: time.sleep(max(0, t0 + t - time.time())); out.append(shot())
        return out
    def on(id): g.wait_for_function(f"sil.c.step.id==='{id}'", timeout=20000)
    mine, mid = [], []
    at('a-first')
    for k in (.3, .5, .7, .9): pull(k); mid.append(shot()); g.mouse.up(); time.sleep(.9); at('a-first', 1.2)
    at('a-town'); g.keyboard.down('Space'); time.sleep(4); mine.append(shot()); time.sleep(5); g.keyboard.up('Space'); on('a-walk'); mid += times((.8, 1.6, 2.4, 3.6))
    at('a-low'); g.keyboard.down('Space'); time.sleep(1.2); g.keyboard.up('Space'); on('a-stop2'); g.wait_for_function("document.querySelector('#say').textContent.includes('나머지 네')", timeout=15000); mid += times((.3, .9, 1.6, 2.6))
    at('a-solo'); g.keyboard.down('Space'); time.sleep(3); mine.append(shot()); g.keyboard.up('Space'); at('a-gold', 3.5); mine.append(shot())
    g.wait_for_function("sil.st.mode==='wait'", timeout=15000); time.sleep(.5); g.evaluate("document.querySelector('#act').click()"); on('a-thread'); mid += times((.7, 1.1, 1.5, 2.6))
    sheet([Image.open(f'sil/a/f{k}.jpg').convert('RGB').resize((W, H)) for k in (2, 4, 8)] + mine, 3, 'beside.jpg'); sheet(mid, 4, 'between.jpg'); b.close()
