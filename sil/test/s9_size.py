"""[S9] '혼자 남은 반주자'의 걸음마다 화면 크기를 바꿔 가며 글, 이름표, 단추가 겹치거나 잘리지 않는지, 글자가 4.5:1보다 또렷한지 재요. 재는 법은 s3_size.py의 것 그대로.

  SIL_BASE=http://localhost:8900 SIL_HUB=http://localhost:8901/ python sil/test/s9_size.py [390x844,1366x768] [nogl]      그림은 sil/test/out/s9_size
"""
import sys, time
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
def job(size):
    w, h = map(int, size.split('x'))
    with sync_playwright() as play:
        p = T(play, mode='touch', size=(w, h), init=NOGL if FLAT else None); r = s3_size.Run(p, (w, h), OUT)
        def snap(name, wait=.6): time.sleep(wait); r.found[name] = one(p, r, name)
        def town():
            at(p, 'a-first'); snap('00first', 0); at(p, 'a-town'); snap('01town', .3); grab(p); snap('02hold', 1.6); p.finger('up'); snap('03again', .4); grab(p); t = time.time()
            while peek(p)['day'] < 26 and time.time() - t < 12: time.sleep(.1)
            snap('04free', .8); p.finger('up'); snap('05off', .4); to(p, 'a-walk', 6); snap('06walk', 1.4); snap('07walk2', 2)
        def seven():
            at(p, 'a-all'); snap('08all', .4); grab(p); snap('09play', 1.6); snap('10let', 3.2); p.finger('up'); snap('11ask', .8); to(p, 'a-low', 14, 'pull'); snap('12low', .5); snap('13low2', 2.4); grab(p); snap('14hold', .6); p.finger('up'); snap('15ask', .8); p.until("document.querySelector('#say').innerText.includes('나머지 네')", 14); snap('16four', 2)
        def solo():
            to(p, 'a-solo', 14, 'pull'); snap('17solo', .6); grab(p); snap('18hold', 1.8); p.finger('up'); snap('19slip', .4); grab(p); p.until("document.querySelector('#say').innerText.includes('돌아와요')", 10); snap('20back', .5); p.finger('up'); to(p, 'a-back', 9, 'wait'); snap('21seat', 2)
        def tail():
            time.sleep(.4); p.tap('#act'); to(p, 'a-end', 8, 'wait'); snap('22end', .8); p.tap('#act'); to(p, 'a-gold', 9, 'wait'); snap('23gold', 1.2); p.tap('#act'); to(p, 'a-thread', 4); snap('24thread', 2.2)
        for n, f in (('town', town), ('seven', seven), ('solo', solo), ('tail', tail)): r.step(n, f)
        errs = p.errs; p.close()
    return size, r, errs
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); t = time.time(); bad = 0; s3_size.print = lambda *a, **k: None; want = [a for a in sys.argv[1:] if a != 'nogl']
    with ThreadPoolExecutor(3) as pool:
        for size, r, errs in pool.map(job, want[0].split(',') if want else SIZES):
            f = [(k, {a: b for a, b in x.items() if a not in ('dis',)}) for k, v in r.found.items() for x in v['f'] if not OLD(x)]; bad += len(f) + len(r.fail) + len(errs); print(f'{"통과" if not f and not r.fail and not errs else "실패"} {size}: 화면 {len(r.found)}개, 찾은 것 {len(f)}, 못 간 자리 {r.fail}, 화면 오류 {errs}', flush=True); [print('    ', *x) for x in f]
            L = [Image.open(OUT / s).convert('RGB') for s in r.shots]; k = 640 / max(L[0].size); L = [i.resize((int(i.width * k), int(i.height * k))) for i in L]; n = 7 if L[0].width < L[0].height else 5; S = Image.new('RGB', (n * L[0].width, -(-len(L) // n) * L[0].height)); [S.paste(i, (j % n * i.width, j // n * i.height)) for j, i in enumerate(L)]; S.save(OUT / f'sheet-{size}.jpg', quality=88)
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
