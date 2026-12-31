"""[S8] '건너간 악보'의 걸음마다 화면 크기를 바꿔 가며 글, 이름표, 단추가 겹치거나 잘리지 않는지, 글자가 4.5:1보다 또렷한지 재요. 재는 법은 s3_size.py의 것 그대로.

  SIL_BASE=http://localhost:8870 SIL_HUB=http://localhost:8871/ python sil/test/s8_size.py [390x844,1366x768]      그림은 sil/test/out/s8_size
"""
import sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
import s3_size, s6_size
from s3_fix import T
from s6_size import OLD, one
from s8 import act, at, drag, ends, go, now, put

OUT = Path('sil/test/out/s8_size'); OUT.mkdir(parents=True, exist_ok=True); s6_size.OUT = OUT; SIZES = [*s3_size.SIZES, '844x390', '590x410', '320x568']
def job(size):
    w, h = map(int, size.split('x'))
    with sync_playwright() as play:
        p = T(play, mode='touch', size=(w, h)); r = s3_size.Run(p, (w, h), OUT)
        def snap(name, wait=.6): time.sleep(wait); r.found[name] = one(p, r, name)
        def start():
            at(p, 'x-first'); snap('first', 0); drag(p, 1.05); p.until("sil.c.step.id==='x-pull'&&sil.st.mode==='pull'", 9); snap('pull', 1.2); drag(p, 1.05); p.until("sil.c.step.id==='x-listen'", 3); snap('listen1', 2); p.until("sil.st.mode==='wait'", 9); snap('listen2')
        def hang():
            at(p, 'x-hang'); snap('hang0', 0); put(p, '멜로디', 'f'); snap('hang1'); put(p, '잔물결', 'r'); snap('hang2'); e = ends(p); go(p, *e['되풀이'], *e['l'], up=False); snap('held', .4); p.finger('up'); snap('hang3', .8); time.sleep(.4); p.tap('#act'); snap('bach', .8); put(p, '멜로디', 'r'); time.sleep(.3)
            e = ends(p); go(p, *e['f'], *[(a + b) / 2 for a, b in zip(e['되풀이'], e['f'])]); snap('drop', .8)
        def tail():
            at(p, 'x-all'); snap('all', 0); drag(p, 1.05); p.until("document.querySelector('#say').innerText.includes('큰 소리를 내요')", 6); snap('glory', .4); p.until("sil.st.mode==='wait'", 12); snap('glory2', .4); time.sleep(.8); p.tap('#act'); p.until("sil.c.step.id==='x-two'&&sil.st.mode==='wait'", 9); snap('two', .9); p.tap('#act'); p.until("sil.c.step.id==='x-buy'&&sil.st.mode==='wait'", 9); snap('buy', .9); p.tap('#act'); p.until("sil.c.step.id==='x-thread'", 3); snap('thread', 2.2)
        for n, f in (('start', start), ('hang', hang), ('tail', tail)): r.step(n, f)
        errs = p.errs; p.close()
    return size, r, errs
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); t = time.time(); bad = 0; s3_size.print = lambda *a, **k: None
    with ThreadPoolExecutor(3) as pool:
        for size, r, errs in pool.map(job, sys.argv[1].split(',') if len(sys.argv) > 1 else SIZES):
            f = [(k, {a: b for a, b in x.items() if a not in ('dis',)}) for k, v in r.found.items() for x in v['f'] if not OLD(x)]; bad += len(f) + len(r.fail) + len(errs); print(f'{"통과" if not f and not r.fail and not errs else "실패"} {size}: 화면 {len(r.found)}개, 찾은 것 {len(f)}, 못 간 자리 {r.fail}, 화면 오류 {errs}', flush=True); [print('    ', *x) for x in f]
            L = [Image.open(OUT / s).convert('RGB') for s in r.shots]; k = 640 / max(L[0].size); L = [i.resize((int(i.width * k), int(i.height * k))) for i in L]; n = 6 if L[0].width < L[0].height else 4; S = Image.new('RGB', (n * L[0].width, -(-len(L) // n) * L[0].height)); [S.paste(i, (j % n * i.width, j // n * i.height)) for j, i in enumerate(L)]; S.save(OUT / f'sheet-{size}.jpg', quality=88)
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
