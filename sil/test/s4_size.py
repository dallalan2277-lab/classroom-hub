"""[S4] 2차시가 다섯 화면 크기에서 겹치거나 잘리지 않는지, 글자가 잘 보이는지, 자판(Tab)으로 다 닿는지 재요. 재는 법과 읽는 법은 s3_size.py 맨 위와 같아요.

  python sil/test/serve.py 8796 · python test/mock_hub.py 8797     (화면과 시험용 허브)
  python sil/test/s4_size.py --out 결과폴더                          모두(크롬은 한 번에 셋)
  python sil/test/s4_size.py --out 결과폴더 --size 390x844 --part seam,canon
  python sil/test/s4_size.py --out 결과폴더 --report                 다시 재지 않고 모아 둔 결과만
s4.py의 학생이 2차시를 지나가다가 그림을 찍을 자리마다 재요. 노래의 시계만 앞으로 옮겨요.
"""
import argparse, json, os, sys, time, traceback
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
import s3_size as Z
from s4 import BASE, HUB, SPY, Pupil2

# 빈칸 안에 숨겨 둔 숫자(투명한 글자)는 읽으라고 둔 것이 아니라 대비를 재지 않아요
contrast = Z.contrast; Z.contrast = lambda g, texts: contrast(g, [q for q in texts if q['c'][3] > 0])

SIZES, PARTS = Z.SIZES, ['fill1', 'fill2', 'seam', 'canon', 'send', 'keys']

def one(size, part, outdir):
    w, h = map(int, size.split('x')); t0 = time.time(); key = part == 'keys'
    with sync_playwright() as play:
        p = Pupil2(play, BASE, HUB, 'key' if key else 'touch' if w <= 1180 else 'mouse', (w, h), num=(2, 1 + SIZES.index(size), 1 + PARTS.index(part)), name='크기'); p.fast = True; g = p.g; g.add_init_script(SPY)
        r = Z.Run(p, (w, h), outdir); r.n = PARTS.index(part) * 20; tab = {}; fresh = lambda hash='': Z.fresh(p, hash)
        p.shot = lambda n: r.measure(n, .25)
        def door(id, back=None): fresh(id); r.measure(f'door-{id}', 2.6)
        def turn(id):
            if w != 390: return
            fresh(id); g.set_viewport_size({'width': 844, 'height': 390}); r.measure(f'turn-{id.replace("/", "-")}', 3); g.set_viewport_size({'width': w, 'height': h})
        def walk(id): # Tab으로 다 닿는지, 초점이 보이는지
            name = id.replace('/', '-'); fresh(id); time.sleep(2.4); top = "(()=>{document.activeElement&&document.activeElement.blur();const s=document.createElement('span');s.tabIndex=-1;document.body.prepend(s);s.focus();s.remove()})()"; g.evaluate(top); want = g.evaluate(Z.WANT); seq = []
            for _ in range(30):
                g.keyboard.press('Tab'); f = g.evaluate(Z.FOCUS)
                if f is None or (seq and (f['who'], f['t']) == (seq[0]['who'], seq[0]['t'])): break
                seq.append(f)
            got = {f"{f['who']}|{f['t']}" for f in seq}
            for what, bad in (('Tab으로 다 닿음', [x for x in want if x not in got]), ('초점 표시', [f['who'] for f in seq if not f['ring']]), ('초점이 보이는 곳에만', [f['who'] for f in seq if not f['seen']])): tab[f'{name}: {what}({len(seq)}곳)'] = bad
        try:
            fresh('fill'); p.login()
            if part == 'fill1': r.step('door', lambda: door('fill')); r.step('fill1', lambda: (fresh('fill/0'), p.fill1())); r.step('turn', lambda: turn('fill/0'))
            if part == 'fill2': r.step('fill2', lambda: (fresh('fill/1'), p.fill2())); r.step('turn', lambda: turn('fill/1'))
            if part == 'seam': r.step('door', lambda: door('seam')); r.step('seam', lambda: (fresh('seam'), p.seam())); r.step('turn', lambda: turn('seam/0'))
            if part == 'canon': r.step('door', lambda: door('canon')); r.step('canon', lambda: (fresh('canon'), p.canon())); r.step('turn', lambda: turn('canon/0'))
            if part == 'send':
                r.step('door', lambda: door('send2')); r.step('send', lambda: (fresh('send2'), p.send2('조금 전의 내가 부른 멜로디와 지금의 멜로디가 같은 베이스 위에 있어서 어울려요')))
                def words(): g.locator('.met summary').click(); r.measure('words', .8)
                r.step('words', words); r.step('index', lambda: (fresh('canon/0'), time.sleep(1.5), p.tap('#btIndex'), r.measure('index', 1.5))); r.step('turn', lambda: turn('send2/0'))
            if key:
                for id in ('fill', 'fill/0', 'fill/1', 'seam/0', 'canon/0', 'canon/1', 'send2/0'): r.step(id, lambda id=id: walk(id))
        except Exception as e: r.fail.append(f'{part}: {str(e)[:300]}')
        finally:
            print(f'  [{size}] {part} 끝 ({time.time() - t0:.0f}초)', flush=True); (outdir / f'{size}~{part}.json').write_text(json.dumps({'found': r.found, 'fail': r.fail, 'errs': p.errs, 'tab': tab}, ensure_ascii=False, indent=1), encoding='utf-8'); p.close()

def report(outdir):
    ok = True
    for size in SIZES: # 나눠 잰 것을 크기별로 모아요
        L = [json.loads(f.read_text(encoding='utf-8')) for f in sorted(outdir.glob(f'{size}~*.json'), key=lambda f: PARTS.index(f.stem.split('~')[1]))]
        if not L: continue
        found = {k: v for d in L for k, v in d['found'].items()}; (outdir / f'{size}.json').write_text(json.dumps({'found': found, 'fail': sum((d['fail'] for d in L), []), 'errs': sum((d['errs'] for d in L), [])}, ensure_ascii=False), encoding='utf-8'); Z.sheet(outdir, size, [v['png'] for v in found.values()])
        tab = {k: v for d in L for k, v in d['tab'].items()}; bad = {k: v for k, v in tab.items() if v}; ok = ok and not bad
        if tab: print(f'== 자판 {size}: 통과 {len(tab) - len(bad)} / 걸림 {len(bad)} {bad or ""}')
    return Z.report(outdir) and ok

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--out', default='out/s4_size'); a.add_argument('--size', default=','.join(SIZES)); a.add_argument('--part', default=','.join(PARTS)); a.add_argument('--jobs', type=int, default=3); a.add_argument('--report', action='store_true'); o = a.parse_args(); out = Path(o.out); out.mkdir(parents=True, exist_ok=True)
    def go(j):
        try: one(*j, out)
        except Exception: traceback.print_exc()
    if not o.report:
        with ThreadPoolExecutor(o.jobs) as ex: list(ex.map(go, [(s, q) for q in o.part.split(',') for s in o.size.split(',')]))
    sys.exit(0 if report(out) else 1)
