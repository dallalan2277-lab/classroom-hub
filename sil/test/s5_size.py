"""[S5] 3차시(와 4차시)가 다섯 화면 크기에서 겹치거나 잘리지 않는지, 글자가 잘 보이는지, 자판(Tab)으로 다 닿는지 재요. 재는 법과 읽는 법은 s3_size.py 맨 위와 같아요.

  python sil/test/serve.py 8810 · python test/mock_hub.py 8811     (화면과 시험용 허브)
  python sil/test/s5_size.py --out 결과폴더                          3차시 모두(크롬은 한 번에 넷)
  python sil/test/s5_size.py --out 결과폴더 --size 390x844 --part marks,fugue
  python sil/test/s5_size.py --out 결과폴더 --lesson 4               4차시(화면과 학생이 생긴 뒤에)
  python sil/test/s5_size.py --out 결과폴더 --report                 다시 재지 않고 모아 둔 결과만
s5.py의 학생이 차시를 지나가다가 그림을 찍을 자리마다 재요. 노래의 시계만 앞으로 옮겨요.
휴대폰 크기(390x844)는 몇 자리에서 옆으로 돌려(844x390) 한 번 더 재요. keys는 자판만 쓰는 학생으로 지나가며 멈춘 자리마다 Tab을 돌려요.
"""
import argparse, json, sys, time, traceback
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
import s3_size as Z
from s5 import BASE, HUB, SPY, Pupil3

# 빈칸 안에 숨겨 둔 글자(투명한 글자)는 읽으라고 둔 것이 아니라 대비를 재지 않아요
contrast = Z.contrast; Z.contrast = lambda g, texts: contrast(g, [q for q in texts if q['c'][3] > 0])

SIZES = Z.SIZES
PARTS = {3: ['marks', 'mine', 'friend', 'fugue', 'send', 'keys'], 4: ['spring', 'tutti', 'four', 'unheard', 'send', 'keys']}
STEPS = {'marks': ['marks/0'], 'mine': ['mine/0'], 'friend': ['friend/0'], 'fugue': ['fugue/0', 'fugue/1', 'fugue/2'], 'send3': ['send3/0'],
         'spring': ['spring/0'], 'tutti': ['tutti/0'], 'four': ['four/0'], 'unheard': ['unheard/0'], 'send4': ['send4/0']}
TURN = {'m1', 'm3', 'a1', 'a2', 'n1', 'n3', 'r2', 'r4', 'r5', 'u2', 'u5', 'u7', 'u8', 'u10', 'sent'} # 옆으로 돌려 다시 재는 자리
WALK = {'m1', 'm3', 'a1', 'a2', 'n1', 'n3', 'r1', 'r3', 'r4', 'r5', 'u2', 'u5', 'u7', 'u8', 'u10', 'send', 'sent'} # 자판: Tab을 돌리는 자리
NOTE = '맨 아래 베이스가 여덟 박마다 똑같이 되풀이되고 그 위에서 화음이 맞아서 서로 어울렸어요'
TOP = "(()=>{document.activeElement&&document.activeElement.blur();const s=document.createElement('span');s.tabIndex=-1;document.body.prepend(s);s.focus();s.remove()})()"

def one(lesson, size, part, outdir):
    w, h = map(int, size.split('x')); t0 = time.time(); key = part == 'keys'; P = PARTS[lesson]
    with sync_playwright() as play:
        p = Pupil3(play, BASE, HUB, 'key' if key else 'touch' if w <= 1180 else 'mouse', (w, h), num=(lesson - 1, 1 + SIZES.index(size), 11 + P.index(part)), name='크기'); p.fast = True; g = p.g; g.add_init_script(SPY)
        r = Z.Run(p, (w, h), outdir); r.n = P.index(part) * 30; tab = {}; fresh = lambda hash='': Z.fresh(p, hash)
        def turned(name, wait=2.5):
            g.set_viewport_size({'width': 844, 'height': 390}); r.measure(f'turn-{name}', wait); g.set_viewport_size({'width': w, 'height': h}); time.sleep(.8)
        def shot(n):
            r.measure(n, .25)
            if w == 390 and n in TURN: turned(n)
        def walk(name): # Tab으로 다 닿는지, 초점이 보이는지
            g.evaluate(TOP); want = g.evaluate(Z.WANT); seq = []
            for _ in range(45): # 다 닿으면 멈춰요. 마지막에서 Tab을 더 누르면 초점이 화면 밖(주소창)으로 나가 '자리 비움'이 돼요
                if set(want) <= {f"{f['who']}|{f['t']}" for f in seq}: break
                g.keyboard.press('Tab'); f = g.evaluate(Z.FOCUS)
                for _ in range(4): # 유튜브 창을 지날 때는 초점이 0.05~0.2초 비었다가 다음 단추로 가요
                    if f or not g.evaluate('document.hasFocus()'): break
                    time.sleep(.1); f = g.evaluate(Z.FOCUS)
                if f is None or (seq and (f['who'], f['t']) == (seq[0]['who'], seq[0]['t'])): break
                seq.append(f)
            got = {f"{f['who']}|{f['t']}" for f in seq}; now = g.evaluate(Z.WANT); want = [x for x in want if x in now]
            for what, bad in (('Tab으로 다 닿음', [x for x in want if x not in got]), ('초점 표시', [f"{f['who']} {f['t']}" for f in seq if not f['ring']]), ('초점이 보이는 곳에만', [f"{f['who']} {f['t']}" for f in seq if not f['seen']])): tab[f'{name}: {what}({len(seq)}곳)'] = bad
            if any(tab[k] for k in tab if k.startswith(name + ':')): g.screenshot(path=str(outdir / f'keys-{size}-{name}.png'))
        def keyshot(n):
            if n in WALK: time.sleep(1.2); walk(n)
        def run(id):
            fn = getattr(p, id, None)
            if not fn: raise AssertionError(f'{id}: s5.py의 학생(Pupil3)에 아직 없어요')
            fresh(id); fn(extra=True) if id == 'marks' else fn()
        p.shot = lambda n: None
        try:
            fresh(); p.login()
            if key:
                p.shot = keyshot
                for id in [f'send{lesson}' if x == 'send' else x for x in P if x != 'keys']:
                    def door(id=id): fresh(id); time.sleep(2.6); walk(f'door-{id}')
                    r.step(f'door-{id}', door)
                    for s in STEPS[id]:
                        def first(s=s): fresh(s); time.sleep(2.4); walk(s.replace('/', '-'))
                        r.step(s, first)
                    r.step(id, lambda id=id: run(id))
            else:
                id = f'send{lesson}' if part == 'send' else part
                def door(): fresh(id); r.measure(f'door-{id}', 2.6); w == 390 and turned(f'door-{id}', 3)
                r.step('door', door)
                for s in STEPS[id]:
                    def first(s=s):
                        n = s.replace('/', '-'); fresh(s); r.measure(f'first-{n}', 2.4); w == 390 and turned(f'first-{n}', 3)
                    r.step(s, first)
                if part == 'friend': # 내 멜로디를 지은 학생으로도 지나가요(짓는 동안은 재지 않아요)
                    r.step('mine-first', lambda: run('mine'))
                    p.shot = shot; r.step(id, p.friend)
                else:
                    p.shot = shot
                    r.step(id, (lambda: (fresh(id), p.give(id, NOTE))) if part == 'send' else (lambda: run(id)))
                if part == 'send':
                    def words(): fresh(STEPS[id][0]); g.locator('.met summary').click(); r.measure('words', .8)
                    r.step('words', words)
                    def index(): fresh(STEPS[PARTS[lesson][0]][0]); time.sleep(1.5); p.tap('#btIndex'); r.measure('index', 1.5)
                    r.step('index', index)
        except Exception as e: r.fail.append(f'{part}: {str(e)[:300]}')
        finally:
            print(f'  [{size}] {part} 끝 ({time.time() - t0:.0f}초) 실패 {len(r.fail)}', flush=True); (outdir / f'{size}~{part}.json').write_text(json.dumps({'found': r.found, 'fail': r.fail, 'errs': p.errs, 'tab': tab}, ensure_ascii=False, indent=1), encoding='utf-8'); p.close()

def report(lesson, outdir):
    ok = True
    for size in SIZES: # 나눠 잰 것을 크기별로 모아요
        L = [json.loads(f.read_text(encoding='utf-8')) for f in sorted(outdir.glob(f'{size}~*.json'), key=lambda f: PARTS[lesson].index(f.stem.split('~')[1]))]
        if not L: continue
        found = {k: v for d in L for k, v in d['found'].items()}; (outdir / f'{size}.json').write_text(json.dumps({'found': found, 'fail': sum((d['fail'] for d in L), []), 'errs': sum((d['errs'] for d in L), [])}, ensure_ascii=False), encoding='utf-8'); Z.sheet(outdir, size, [v['png'] for v in found.values()])
        tab = {k: v for d in L for k, v in d['tab'].items()}; bad = {k: v for k, v in tab.items() if v}; ok = ok and not bad
        if tab: print(f'== 자판 {size}: 통과 {len(tab) - len(bad)} / 걸림 {len(bad)} {bad or ""}')
    return Z.report(outdir) and ok

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--out', default='out/s5_size'); a.add_argument('--lesson', type=int, choices=[3, 4], default=3); a.add_argument('--size', default=','.join(SIZES)); a.add_argument('--part'); a.add_argument('--jobs', type=int, default=4); a.add_argument('--report', action='store_true'); o = a.parse_args(); out = Path(o.out); out.mkdir(parents=True, exist_ok=True)
    def go(j):
        try: one(o.lesson, *j, out)
        except Exception: traceback.print_exc()
    if not o.report:
        with ThreadPoolExecutor(min(o.jobs, 4)) as ex: list(ex.map(go, [(s, q) for q in (o.part.split(',') if o.part else PARTS[o.lesson]) for s in o.size.split(',')]))
    sys.exit(0 if report(o.lesson, out) else 1)
