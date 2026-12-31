"""[S9] '혼자 남은 반주자'의 걸음마다 화면 크기를 바꿔 가며 글, 이름표, 단추가 겹치거나 잘리지 않는지, 글자가 4.5:1보다 또렷한지 재요. 재는 법은 s3_size.py의 것 그대로.
멈춘 화면만 재면 눈이 옮겨 가는 동안의 겹침을 놓쳐요. 그래서 처음부터 끝까지 0.05초마다 이름표와 안내가 글이나 단추를 지나가는지도 재요(WATCH).

  SIL_BASE=http://localhost:8900 SIL_HUB=http://localhost:8901/ python sil/test/s9_size.py [390x844,1366x768] [nogl]      그림은 sil/test/out/s9_size
"""
import json, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
import s3_size, s6_size
from s3_fix import T
from s6_size import OLD, one
from s9 import at, grab, hold, now, peek, to

FLAT = 'nogl' in sys.argv; OUT = Path('sil/test/out/s9_size' + ('_nogl' if FLAT else '')); OUT.mkdir(parents=True, exist_ok=True); s6_size.OUT = OUT; SIZES = [*s3_size.SIZES, '844x390', '590x410', '320x568', '360x640', '768x1024']
NOGL = "{const f=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:f.call(this,t,...a)}}"
WATCH = '''addEventListener('DOMContentLoaded', () => { const K = 's9-cross', say = document.querySelector('#say'), seen = (e) => { let o = 1; for (; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return 0; o *= +s.opacity; } return o; };
  const lines = (e) => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()].filter((q) => q.width > 1); }; let t0 = performance.now(); if (!say) return;
  setInterval(() => { const t = performance.now(), dt = Math.min(120, t - t0); t0 = t; const L = [...document.querySelectorAll('#al span,#al p')].filter((e) => +e.style.opacity > 0 || seen(e) > .3).filter((e) => seen(e) > .3); if (!L.length) return; const B = [];
    if (seen(say) > .3) for (const e of say.querySelectorAll('p')) for (const q of lines(e)) B.push(['글', q]); for (const id of ['back', 'act']) { const e = document.getElementById(id); if (e && !e.hidden && seen(e) > .3) B.push([e.textContent, e.getBoundingClientRect()]); }
    L.forEach((e, i) => { const a = e.getBoundingClientRect(), hit = (b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 3; for (const [n, b] of [...B, ...L.slice(i + 1).map((o) => [o.textContent, o.getBoundingClientRect()])]) if (hit(b)) { const k = (window.sil && sil.c.step.id) + ' | ' + e.textContent + ' | ' + n, m = JSON.parse(sessionStorage[K] || '{}'); m[k] = Math.round((m[k] || 0) + dt); sessionStorage[K] = JSON.stringify(m); } }); }, 50); });'''
def job(size):
    w, h = map(int, size.split('x'))
    with sync_playwright() as play:
        p = T(play, mode='touch', size=(w, h), init=WATCH + (NOGL if FLAT else '')); r = s3_size.Run(p, (w, h), OUT)
        def snap(name, wait=.6): time.sleep(wait); r.found[name] = one(p, r, name)
        def town():
            at(p, 'a-first'); snap('00first', 0); at(p, 'a-town'); snap('01town', .3); grab(p); snap('02hold', 1.6); p.finger('up'); snap('03again', .4); grab(p); t = time.time()
            while peek(p)['day'] < 26 and time.time() - t < 12: time.sleep(.1)
            snap('04free', .8); p.finger('up'); snap('05off', .4); to(p, 'a-walk', 6); snap('06walk', 1.4); snap('07walk2', 2)
        def seven():
            at(p, 'a-all'); snap('08all', .4); grab(p); snap('09play', 1.6); snap('10let', 4.4); p.finger('up'); snap('11ask', .8); to(p, 'a-low', 14, 'pull'); snap('12low', .5); snap('13low2', 2.4); grab(p); snap('14hold', .6); p.finger('up'); snap('15ask', .8); p.until("document.querySelector('#say').innerText.includes('나머지 네')", 14); snap('16four', 2)
        def solo():
            to(p, 'a-solo', 14, 'pull'); snap('17solo', .6); grab(p); snap('18hold', 1.8); p.finger('up'); snap('19slip', .4); grab(p); p.until("document.querySelector('#say').innerText.includes('돌아와요')", 10); snap('20back', .5); p.finger('up'); to(p, 'a-back', 9, 'wait'); snap('21seat', 2)
        def tail():
            time.sleep(.4); p.tap('#act'); to(p, 'a-end', 8, 'wait'); snap('22end', .8); p.tap('#act'); to(p, 'a-gold', 9, 'wait'); snap('23gold', 1.2); p.tap('#act'); to(p, 'a-thread', 4); snap('24thread', 2.2)
        for n, f in (('town', town), ('seven', seven), ('solo', solo), ('tail', tail)): r.step(n, f)
        cross = {k: v for k, v in json.loads(p.js("sessionStorage['s9-cross']||'{}'")).items() if v > 120}; errs = p.errs; p.close() # 글이 바뀌며 스치는 두어 장은 봐줘요
    return size, r, errs, cross
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); t = time.time(); bad = 0; s3_size.print = lambda *a, **k: None; want = [a for a in sys.argv[1:] if a != 'nogl']
    with ThreadPoolExecutor(3) as pool:
        for size, r, errs, cross in pool.map(job, want[0].split(',') if want else SIZES):
            f = [(k, {a: b for a, b in x.items() if a not in ('dis',)}) for k, v in r.found.items() for x in v['f'] if not OLD(x)]; bad += len(f) + len(r.fail) + len(errs) + len(cross); print(f'{"통과" if not f and not r.fail and not errs and not cross else "실패"} {size}: 화면 {len(r.found)}개, 찾은 것 {len(f)}, 지나가며 겹친 것(걸음 | 이름표 | 무엇과: 밀리초) {cross}, 못 간 자리 {r.fail}, 화면 오류 {errs}', flush=True); [print('    ', *x) for x in f]
            L = [Image.open(OUT / s).convert('RGB') for s in r.shots]; k = 640 / max(L[0].size); L = [i.resize((int(i.width * k), int(i.height * k))) for i in L]; n = 7 if L[0].width < L[0].height else 5; S = Image.new('RGB', (n * L[0].width, -(-len(L) // n) * L[0].height)); [S.paste(i, (j % n * i.width, j // n * i.height)) for j, i in enumerate(L)]; S.save(OUT / f'sheet-{size}.jpg', quality=88)
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
