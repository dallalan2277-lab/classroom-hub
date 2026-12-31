"""[S11] 기준 N11의 그림 두 장을 만들어요: 프롤로그 셋과 이 장면을 나란히(beside), 손을 댄 채 멈춘 가운데의 모습(between).

  SIL_BASE=http://localhost:8940 SIL_HUB=http://localhost:8941/ python sil/test/s11_still.py      .project/stages/S11/에 저장
"""
import io, sys, time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
from s3_fix import T
from s11 import at, drag, have, record, spot, to, wait

OUT = Path('.project/stages/S11'); OUT.mkdir(parents=True, exist_ok=True); W, H = 1366, 768; sys.stdout.reconfigure(encoding='utf-8')
def sheet(L, name, n=3, w=640):
    h = w * H // W; S = Image.new('RGB', (n * w, -(-len(L) // n) * h)); [S.paste(i.resize((w, h), Image.LANCZOS), (j % n * w, j // n * h)) for j, i in enumerate(L)]; S.save(OUT / name, quality=84, method=6); print(name, S.size, (OUT / name).stat().st_size // 1000, 'KB')
with sync_playwright() as play:
    p = T(play, mode='touch', size=(W, H)); snap = lambda: Image.open(io.BytesIO(p.g.screenshot())).convert('RGB'); a, b = [], []; have(p, record())
    p.g.goto('about:blank'); p.open('open'); p.until('window.sil&&sil.all')
    for id in ('wall', 'theatre', 'cembalo'):
        i = p.js(f"sil.U.findIndex(o=>o.id==='{id}')")
        if i < 0: print('프롤로그에 없는 걸음', id); continue
        p.js(f'sil.go({i},true)'); time.sleep(3); a.append(snap())
    if len(a) < 3: # 이름이 다르면 앞의 걸음에서 고르게 셋
        a = []
        for i in (2, 5, 8): p.js(f'sil.go({i},true)'); time.sleep(3); a.append(snap())
    for id in ('v-weave3', 'v-cloth'): at(p, id, 2.2); a.append(snap())
    at(p, 'v-enter', 1.2)
    for n in range(1, 9): p.tap('#vpad .e:nth-child(2)'); wait(p, f'q.bands.length==={n}&&q.bands[{n - 1}].D.length===8', 6); time.sleep(.35)
    p.tap('#act'); to(p, 'v-ring', 5); time.sleep(6); a.append(snap()); sheet(a, 'beside.webp')
    for id, part in (('v-first', .35), ('v-first', .8), ('v-weave1', .3), ('v-weave1', .7), ('v-weave4', .5), ('v-tight', .5), ('v-last', .6)): at(p, id, 1.1); drag(p, part, up=False); time.sleep(.7); b.append(snap()); p.finger('up')
    at(p, 'v-first', 1.1); drag(p); time.sleep(.5); b.append(snap()); at(p, 'v-cloth', 1.4); x, y = spot(p, .3, .5), spot(p, .7, .5); p.finger('down', *x); [(p.finger('move', x[0] + (y[0] - x[0]) * i / 10, x[1]), time.sleep(.03)) for i in range(1, 11)]; b.append(snap()); p.finger('up'); sheet(b, 'between.webp'); print('화면 오류', p.errs or '없음'); p.close()
