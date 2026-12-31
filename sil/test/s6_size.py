"""[S6] '무대를 바꾸는 줄'의 걸음마다 다섯 화면 크기에서 글과 단추가 겹치거나 잘리지 않는지, 글자가 4.5:1보다 또렷한지 재요. 재는 법은 s3_size.py의 것 그대로.

  SIL_BASE=http://localhost:8788 SIL_HUB=http://localhost:8789/ python sil/test/s6_size.py [390x844,1366x768]      그림은 sil/test/out/s6_size
"""
import sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
import s3_size
from s3_fix import T
from s6 import at, drag

OUT = Path('sil/test/out/s6_size'); OUT.mkdir(parents=True, exist_ok=True)
def go(size):
    w, h = map(int, size.split('x'))
    with sync_playwright() as play:
        p = T(play, mode='touch', size=(w, h)); r = s3_size.Run(p, (w, h), OUT); say = "document.querySelector('#say').innerText.includes"
        def rest(id): at(p, id, .9); r.measure(id, .5)
        def left(): at(p, 'r-hook'); drag(p, .2); r.measure('hook-left', .7)
        def held(): at(p, 'r-rope'); drag(p, 1, up=False); p.until(f"{say}('기다리세요')", 4); time.sleep(.45); r.found['wait'] = one(p, r, 'wait'); p.until(f"{say}('신호가 났어요')", 5); time.sleep(.5); r.found['now'] = one(p, r, 'now'); p.finger('up'); p.until("sil.c.step.id==='r-sail'"); time.sleep(1.6); r.found['sail'] = one(p, r, 'sail'); p.until("sil.c.step.id==='r-look'"); time.sleep(1.4); r.found['look'] = one(p, r, 'look')
        for id in ('r-stage', 'r-push', 'r-push2', 'r-lift', 'r-hook', 'r-rope', 'r-seats', 'r-who', 'r-thread'): r.step(id, lambda id=id: rest(id))
        r.step('left', left); r.step('held', held); errs = p.errs; p.close()
    return size, r, errs
OLD = lambda x: x['who'] == '#back' and x['k'] == '약간작음' or 'cr-teacher' in x['who'] # 모든 장면이 함께 쓰는 것: '이전 장면' 단추의 높이 46px, 좁은 화면의 교사 모드 이름표
def one(p, r, name):
    "붙들고 있는 동안은 두 번 잴 틈이 없어 한 번에 재요"
    b = p.g.evaluate(s3_size.MEASURE, True); png = f'{r.tag}-{name}.png'; p.g.screenshot(path=str(OUT / png)); r.shots.append(png); return {'png': png, 'f': b['out'] + s3_size.contrast(p.g, b['texts']), 'texts': len(b['texts'])}
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); t = time.time(); bad = 0; s3_size.print = lambda *a, **k: None
    with ThreadPoolExecutor(3) as pool:
        for size, r, errs in pool.map(go, sys.argv[1].split(',') if len(sys.argv) > 1 else s3_size.SIZES):
            f = [(k, {a: b for a, b in x.items() if a not in ('dis',)}) for k, v in r.found.items() for x in v['f'] if not OLD(x)]; bad += len(f) + len(r.fail) + len(errs); print(f'{"통과" if not f and not r.fail and not errs else "실패"} {size}: 화면 {len(r.found)}개, 찾은 것 {len(f)}, 못 간 자리 {r.fail}, 화면 오류 {errs}', flush=True); [print('    ', *x) for x in f]
            L = [Image.open(OUT / s).convert('RGB') for s in r.shots]; k = 420 / max(L[0].size); L = [i.resize((int(i.width * k), int(i.height * k))) for i in L]; n = 6 if L[0].width < L[0].height else 4; S = Image.new('RGB', (n * L[0].width, -(-len(L) // n) * L[0].height)); [S.paste(i, (j % n * i.width, j // n * i.height)) for j, i in enumerate(L)]; S.save(OUT / f'sheet-{size}.jpg', quality=88)
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
