"""[S10] '바람을 넣는 사람'의 걸음마다 다섯 화면 크기에서 글과 단추가 겹치거나 잘리지 않는지, 글자가 4.5:1보다 또렷한지 재요. 재는 법은 s3_size.py의 것 그대로.

  SIL_BASE=http://localhost:8910 SIL_HUB=http://localhost:8911/ python sil/test/s10_size.py [390x844,1366x768] [nogl]      그림은 sil/test/out/s10_size. nogl은 3D가 안 되는 기기
"""
import sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
import s3_size
from s3_fix import T
from s10 import at, drag, pipe, tap

STILL = 'nogl' in sys.argv; OUT = Path('sil/test/out/s10_size' + ('_nogl' if STILL else '')); OUT.mkdir(parents=True, exist_ok=True)
def go(size):
    w, h = map(int, size.split('x'))
    with sync_playwright() as play:
        p = T(play, mode='nogl' if STILL else 'touch', size=(w, h)); r = s3_size.Run(p, (w, h), OUT)
        def rest(id): at(p, id, 1.4); r.measure(id, .5)
        def dry(): at(p, 'w-mute'); tap(p, *pipe(p, 2)); time.sleep(.8); r.measure('dry', .4)
        def rung(): at(p, 'w-pull'); drag(p, 0, 90); time.sleep(.9); r.measure('rung', .4)
        def turned(): at(p, 'w-turn'); drag(p, -min(w * .5, 520) * .45, 0, up=False); time.sleep(.9); r.measure('turned', .4); p.finger('up')
        def eleven():
            at(p, 'w-rest')
            for k in p.js("import('/sil/js/scenes/wind-maker.js').then(m=>m.NOTES.slice(6,11).map(n=>[62,66,67,69,70,72,74].indexOf(n.m)))"): tap(p, *pipe(p, k), .3); time.sleep(.1)
            time.sleep(.8); r.measure('eleven', .4)
        for id in ('w-first', 'w-mute', 'w-pull', 'w-play', 'w-again', 'w-rest', 'w-turn', 'w-end', 'w-gold'): r.step(id, lambda id=id: rest(id))
        def thread(): at(p, 'w-gold'); p.js("sil.go(sil.U.findIndex(o=>o.id==='w-thread'),true)"); time.sleep(1.2); r.measure('thread', .3)  # 저절로 푸가의 문으로 넘어가기 전에
        for f in (dry, rung, turned, eleven, thread): r.step(f.__name__, f)
        errs = p.errs; p.close()
    return size, r, errs
OLD = lambda x: x['who'] == '#back' and x['k'] == '약간작음' or 'cr-teacher' in x['who'] # 모든 장면이 함께 쓰는 것: '이전 장면' 단추의 높이 46px, 좁은 화면의 교사 모드 이름표
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); t = time.time(); bad = 0; s3_size.print = lambda *a, **k: None; a = [x for x in sys.argv[1:] if x != 'nogl']
    with ThreadPoolExecutor(3) as pool:
        for size, r, errs in pool.map(go, a[0].split(',') if a else s3_size.SIZES):
            f = [(k, {a: b for a, b in x.items() if a not in ('dis',)}) for k, v in r.found.items() for x in v['f'] if not OLD(x)]; bad += len(f) + len(r.fail) + len(errs); print(f'{"통과" if not f and not r.fail and not errs else "실패"} {size}: 화면 {len(r.found)}개, 찾은 것 {len(f)}, 못 간 자리 {r.fail}, 화면 오류 {errs}', flush=True); [print('    ', *x) for x in f]
            L = [Image.open(OUT / s).convert('RGB') for s in r.shots]; k = 420 / max(L[0].size); L = [i.resize((int(i.width * k), int(i.height * k))) for i in L]; n = 7 if L[0].width < L[0].height else 4; S = Image.new('RGB', (n * L[0].width, -(-len(L) // n) * L[0].height)); [S.paste(i, (j % n * i.width, j // n * i.height)) for j, i in enumerate(L)]; S.save(OUT / f'sheet-{size}.jpg', quality=88)
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
