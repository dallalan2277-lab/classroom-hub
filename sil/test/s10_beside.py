"""[S10] 기준 N11의 그림 두 장을 만들어요: 프롤로그 셋과 이 장면을 나란히(beside), 움직이는 가운데의 모습(between).

  SIL_BASE=http://localhost:8910 python sil/test/s10_beside.py      .project/stages/S10/에 저장
"""
import io, time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
from s3_fix import T
from s10 import at, drag, pipe, tap, tune

OUT = Path('.project/stages/S10'); OUT.mkdir(parents=True, exist_ok=True); W, H = 1366, 768
def sheet(L, n, name, w=640):
    h = w * H // W; S = Image.new('RGB', (n * w, -(-len(L) // n) * h)); [S.paste(i.resize((w, h), Image.LANCZOS), (j % n * w, j // n * h)) for j, i in enumerate(L)]; S.save(OUT / name, quality=84)
with sync_playwright() as play:
    p = T(play, mode='touch', size=(W, H)); snap = lambda: Image.open(io.BytesIO(p.g.screenshot())).convert('RGB'); a, b = [], []
    p.g.goto('about:blank'); p.open('open'); p.until('window.sil&&sil.all'); ids = p.js('sil.U.slice(0,12).map(o=>o.id)')
    for id in [i for i in ids if i in ('pearl', 'wall', 'light', 'theatre', 'house', 'cembalo')][:3] or ids[2:9:3]: p.js(f"sil.go(sil.U.findIndex(o=>o.id==='{id}'),true)"); time.sleep(3); a.append(snap())
    for id in ('w-play', 'w-turn', 'w-gold'): at(p, id, 2.5); a.append(snap())
    sheet(a, 3, 'beside.webp')
    at(p, 'w-first'); d = p.js('sil.path()')['dx']; drag(p, d * .6, 0, .5, up=False); b.append(snap()); p.finger('up'); at(p, 'w-first'); drag(p, d, 0); time.sleep(.75); b.append(snap())
    at(p, 'w-pull'); drag(p, 0, 90); time.sleep(.55); b.append(snap()); L = tune(p); at(p, 'w-play'); p.finger('down', *pipe(p, L[0])); time.sleep(.35); b.append(snap()); p.finger('up')
    at(p, 'w-turn'); drag(p, -300, 0, .6, up=False); b.append(snap()); p.finger('up'); time.sleep(.7); b.append(snap())
    sheet(b, 3, 'between.webp'); print(ids, p.errs); p.close()
