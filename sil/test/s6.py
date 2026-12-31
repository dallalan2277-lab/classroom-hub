"""[S6] '무대를 바꾸는 줄'의 손짓을 진짜 크롬에서 진짜 시각으로 해 봐요. 끝까지 지나가기는 walk.py --hash ropes, 실의 수는 s6_count.mjs, 멈춘 그림은 s6_still.py.

  python sil/test/serve.py 8788, python test/mock_hub.py 8789     (먼저 켜 두기)
  SIL_BASE=http://localhost:8788 SIL_HUB=http://localhost:8789/ python sil/test/s6.py          모두
  ... python sil/test/s6.py signal,cut                                                         고른 것만
"""
import sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3_fix import KID, LOG, SIZES, T, WAKE, press, swipe

PULLS = ('r-stage', 'r-push', 'r-push2', 'r-lift', 'r-hook', 'r-rope')
def at(p, id, wait=.9): p.g.goto('about:blank'); p.open(id); p.until(f"sil.all&&sil.c.step.id==='{id}'&&sil.st.mode!=='auto'"); time.sleep(wait)
def now(p): return p.js('sil.c.step.id')
def past(p, id, t=6): p.until(f"sil.c.step.id!=='{id}'", t, f'{id} 다음으로')
def text(p): return p.say().replace('\n', ' ').replace('\u2060', '')
def spot(p): return p.js("({x:sil.hand.x,y:sil.hand.y,...sil.path()})")
def drag(p, k=1, up=True, sec=.5):
    "매듭을 잡고 알려 준 길의 k만큼 끌어요"
    q = spot(p); w, h = p.size; p.finger('down', q['x'], q['y']); n = 20
    for i in range(1, n + 1): p.finger('move', min(w - 2, max(2, q['x'] + q['dx'] * k * i / n)), min(h - 2, max(2, q['y'] + q['dy'] * k * i / n))); time.sleep(sec / n)
    if up: p.finger('up')
    return q
def stage(p): return p.js("import('/sil/js/scenes/ropes-stage.js').then(()=>{const w=sil.world;return w?[...w.W.A.slice(0,4)].every(Number.isFinite):null})")

def signal(p):
    "긴 줄을 잡고 있으면 '기다리세요'가 나오고, 신호가 난 뒤에 놓으면 '손을 놓자 궁전이 항구가 됐어요'로 이어진다"
    at(p, 'r-rope'); drag(p, 1, up=False); p.until("document.querySelector('#say').innerText.includes('기다리세요')", 4, '기다리세요'); assert now(p) == 'r-rope'; p.until("document.querySelector('#say').innerText.includes('신호가 났어요')", 5, '신호'); p.shot('signal'); time.sleep(.3); p.finger('up'); time.sleep(.35); assert now(p) == 'r-drop', f'놓자마자 떨어지지 않음 {now(p)}'
    p.until("sil.c.step.id==='r-sail'"); time.sleep(1.2); assert '손을 놓자' in text(p) and '먼저' not in text(p), text(p); p.until("sil.c.step.id==='r-seats'&&sil.st.mode==='wait'", 20, '객석')
def early(p):
    "신호보다 먼저 놓아도 이어지고, 그렇게 적힌다"
    at(p, 'r-rope'); drag(p, 1, up=False); time.sleep(.5); p.finger('up'); past(p, 'r-rope', 1); p.until("sil.c.step.id==='r-sail'"); time.sleep(.8); assert '신호보다 먼저' in text(p), text(p)
def low(p):
    "돌을 조금만 올리고 놓으면 돌이 도로 내려가고, 다시 당기면 된다"
    at(p, 'r-rope'); drag(p, .4); time.sleep(1); assert now(p) == 'r-rope' and '당겨 보세요' in text(p), text(p); drag(p, 1, up=False); time.sleep(.6); p.finger('up'); past(p, 'r-rope', 1)
def cut(p):
    "줄을 잡은 채 다른 창으로 가거나 기기가 손가락을 빼앗아 가면, 놓은 것으로 치지 않는다"
    for how in ('blur', 'cancel'):
        at(p, 'r-rope'); drag(p, 1, up=False); p.until("document.querySelector('#say').innerText.includes('기다리세요')", 4, '기다리세요')
        if how == 'blur': p.js("window.dispatchEvent(new Event('blur'))")
        else: p.cdp.send('Input.dispatchTouchEvent', {'type': 'touchCancel', 'touchPoints': []})
        time.sleep(1.2); assert now(p) == 'r-rope' and not p.js('sil.st.held'), f'{how}: {now(p)}'; assert '당겨 보세요' in text(p), f'{how}: {text(p)}'
        if how == 'blur': p.finger('up'); time.sleep(.3); assert now(p) == 'r-rope', '뗀 뒤 넘어감'
        drag(p, 1, up=False); time.sleep(.6); p.finger('up'); past(p, 'r-rope', 1)
def push(p):
    "그림판을 반만 밀고 놓으면 그 자리에 서 있고, 마저 밀면 끝난다. 빠르게 밀어도 끝까지 간다"
    at(p, 'r-push'); drag(p, .55); time.sleep(1.2); a = p.js('sil.st.p'); assert .3 < a < .8 and now(p) == 'r-push', a; time.sleep(.5); b = p.js('sil.st.p'); assert abs(a - b) < .01, f'{a} → {b}'; drag(p, .7); past(p, 'r-push'); p.until("sil.st.mode==='pull'"); time.sleep(.5); drag(p, 1, sec=.12); past(p, 'r-push2')
def sweep(p):
    "줄을 조금만 쓸고 놓으면 남은 수를 알려 주고, 마저 쓸면 끝난다"
    at(p, 'r-hook'); drag(p, .22); time.sleep(.9); t = p.js("document.querySelector('#tip').textContent"); assert '자리가 남았어요' in t and now(p) == 'r-hook', t; p.shot('left'); time.sleep(.3); q = spot(p); drag(p, 1, sec=1); past(p, 'r-hook', 6)
def fast(p):
    "늘어진 줄을 알려 준 길로 한 번 쓸면, 아주 빠르게(0.1초) 쓸어도 조금 비껴 쓸어도 모두 걸린다"
    for off in (0, .035, -.035):
        at(p, 'r-hook'); q = spot(p); d = off * p.size[1]; p.finger('down', q['x'], q['y'] + d); [(p.finger('move', q['x'] + q['dx'] * i / 6, q['y'] + d + q['dy'] * i / 6), time.sleep(.016)) for i in range(1, 7)]; p.finger('up'); past(p, 'r-hook', 6)
def short(p):
    "큰 단추를 0.09, 0.3, 0.5, 0.8초 눌렀다 떼도, 스페이스를 0.5초 눌러도 여섯 손짓이 모두 끝까지 간다"
    bad = []
    for id in PULLS[p.half::2]:
        for ms in (90, 300, 500, 800, 'key'):
            at(p, id, .6)
            if ms == 'key': p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(.5); p.g.keyboard.up(' ')
            else: press(p, ms)
            try: p.g.wait_for_function(f"sil.c.step.id!=='{id}'", timeout=7000)
            except Exception: bad.append(f'{id} {ms} (p {p.js("sil.st.p")})')
    assert not bad, f'되돌아감: {bad}'
def tap(p):
    "느린 기기(계산을 6, 14배 늦춘 흉내)에서 이 장면을 열고 처음 톡 누른 것이 되돌아가지 않는다"
    bad = []
    for slow in (6, 14):
        p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1}); at(p, 'r-stage'); press(p, 90, slow)
        try: p.g.wait_for_function("sil.c.step.id!=='r-stage'", timeout=9000)
        except Exception: bad.append(slow)
    p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1}); assert not bad, bad
def hold(p):
    "단추로 긴 줄을 0.8~4.5초 당겼다 놓아도 앞 걸음으로 되돌아가지 않고 넘어간다(놓는 순간 단추 자리에 '이전 장면'이 옮겨 오던 것)"
    bad = []
    for ms in (800, 1000, 1300, 2500, 4500):
        at(p, 'r-rope', .6); press(p, ms); past(p, 'r-rope', 8); time.sleep(.3); w = now(p); w in ('r-drop', 'r-sail') or bad.append(f'{ms}: {w}') # 0.8초는 돌이 덜 올라가 저절로 마저 당겨요(신호까지)
    assert not bad, bad
def eaten(p):
    "빠르게 쓸고 난 바로 다음에 단추를 눌러도 삼키지 않는다"
    bad = []; w, h = p.size
    for id in ('r-push', 'r-hook', 'r-rope', 'r-seats'):
        at(p, id); b = p.g.locator('#snd').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
        for dx, dy in ((-200 if w > 500 else -120, 8), (8, -240)):
            for gap in (.05, .2): p.js('void(__e.length=0)'); swipe(p, w * .5, h * .5, w * .5 + dx, h * .5 + dy); time.sleep(gap); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.25); 'snd' in p.js('__e.join()') or bad.append(f'{id} {dx},{dy} {gap}')
    assert not bad, f'삼킴 {bad}'
def back(p):
    "'이전 장면'으로 한 걸음씩 되돌아가도 그 걸음의 무대가 서고, 다시 앞으로 갈 수 있다"
    at(p, 'r-who'); n = 0
    while now(p) != 'r-stage': b = now(p); p.tap('#back'); time.sleep(.7); n += 1; assert now(p) != b and n < 20, f'{b}에서 막힘'
    assert not p.errs, p.errs; p.pull(); past(p, 'r-stage')
def quiet(p):
    "음악이 나오는 걸음에서 다른 자리로 가면 소리가 멎고, 그림판을 미는 동안에는 음악이 멈춘다"
    live = "(()=>{let n=0;for(const x of sil.c.S.live||[])if(!x.dead&&!x.done)n++;return n})()"; at(p, 'r-stage'); drag(p, 1); past(p, 'r-stage'); time.sleep(2.2); lv = p.js("sil.c.S.level?sil.c.S.level():-1"); assert lv > .001, f'음악이 안 남 {lv}'
    p.until("sil.st.mode==='pull'"); drag(p, .4, up=False); time.sleep(1.6); lv = max(p.js("sil.c.S.level()") for _ in range(6)); assert lv < .004, f'미는 동안에도 소리가 남 {lv}'; p.finger('up'); time.sleep(.3)
    at(p, 'r-rope'); drag(p, 1, up=False); time.sleep(1.4); p.finger('up'); time.sleep(2.5); assert p.js("sil.c.S.level()") > .001, '바뀌는 동안 음악이 끊김'; p.js("sil.open('dido')"); time.sleep(1.8); lv = max(p.js("sil.c.S.level()") for _ in range(6)); assert lv < .004, f'떠난 뒤에도 소리가 남 {lv}'
def blink(p):
    "무대가 보이는 중에 그림 장치가 끊겼다 돌아와도 그 걸음에서 이어진다"
    for id in ('r-hook', 'r-rope', 'r-seats'):
        at(p, id); p.blink(); time.sleep(1); assert now(p) == id and p.js('!!sil.world&&!sil.c.still'), f'{id} → {now(p)}'; g = p.js("sil.world.gl.getError()"); assert g == 0, g
    p.tap('#act'); past(p, 'r-seats')
def pupil(p):
    "학생으로 에어에서 이 장면을 지나 디도까지 간다. 점수와 저장 이름은 그대로이고, 문의 글이 이어진다"
    p.open('air'); p.login(); p.js("sil.go(sil.U.findIndex(o=>o.id==='r-stage'),true)"); time.sleep(.8); k = sorted(p.js("Object.keys(localStorage)")); r = p.rec(); t0 = time.time(); seen = []
    while now(p) != 'dido' and time.time() - t0 < 80:
        if p.js('sil.st.mode') in ('pull', 'wait'): seen.append(now(p)); p.pull()
        time.sleep(.2)
    assert now(p) == 'dido', f'{now(p)} {seen}'; time.sleep(1); print('     디도의 문:', text(p), '| 지난 시간', round(time.time() - t0), '초'); a = p.rec(); assert {k: a.get(k) for k in ('ear', 'note', 'sent', 'digits')} == {k: (r or {}).get(k) for k in ('ear', 'note', 'sent', 'digits')} and a['done'] == {'ropes': 1}, (r, a); assert set(p.js("Object.keys(localStorage)")) - set(k) <= {'sil-v1'}, p.js("Object.keys(localStorage)")
def last(p):
    "마지막 글은 저절로 넘어가지 않는다. 금빛 실이 내 실 곁에 남아 기다리고, 단추를 누르면 실이 걷히고 디도의 문이 나온다"
    at(p, 'r-thread', .5); time.sleep(12); assert now(p) == 'r-thread' and not p.js("document.querySelector('#act').hidden"), f'저절로 {now(p)}'; assert '금빛 실' in text(p); b = p.js('sil.world?sil.world.hand:1'); assert b > .99, f'금빛 실의 밝기 {b}'; p.shot('last')
    p.tap('#act'); p.until("sil.c.step.id==='dido'&&sil.st.mode==='pull'", 8, '디도의 문'); time.sleep(.6); p.shot('door')
def lighter(p):
    "화면이 느려져 실을 줄여도(2800 → 1700 → 1000) 그 걸음 그대로 이어진다"
    for n in (0, 1, 2): p.url = p.url.split('&light')[0] + f'&light={n}'; at(p, 'r-rope'); assert p.js('sil.world.N') == (2800, 1700, 1000)[n]; drag(p, 1, up=False); time.sleep(.7); p.finger('up'); past(p, 'r-rope', 1); time.sleep(3); assert stage(p) and not p.errs, p.errs

TOUCH = {'mode': 'touch'}; ALL = {'signal': (signal, TOUCH), 'signal390': (signal, {**TOUCH, 'size': SIZES[390]}), 'early': (early, TOUCH), 'low': (low, TOUCH), 'cut': (cut, TOUCH), 'push': (push, TOUCH), 'push390': (push, {**TOUCH, 'size': SIZES[390]}), 'sweep': (sweep, TOUCH), 'sweep390': (sweep, {**TOUCH, 'size': SIZES[390]}), **{f'fast{k}': (fast, {**TOUCH, 'size': v}) for k, v in SIZES.items()},
       'short0': (short, TOUCH), 'short1': (short, TOUCH), 'tap': (tap, TOUCH), 'hold': (hold, TOUCH), 'hold820': (hold, {**TOUCH, 'size': SIZES[820]}), 'eaten': (eaten, {**TOUCH, 'init': LOG}), 'eaten390': (eaten, {**TOUCH, 'size': SIZES[390], 'init': LOG}), 'back': (back, {}), 'quiet': (quiet, TOUCH), 'blink': (blink, {'init': WAKE}), 'pupil': (pupil, {**KID, **TOUCH}), 'lighter': (lighter, TOUCH), 'last': (last, TOUCH), 'last390': (last, {**TOUCH, 'size': SIZES[390]}), 'lastnogl': (last, {'mode': 'nogl'}), 'lastcalm': (last, {'mode': 'calm'})}
def run(k):
    f, o = ALL[k]
    with sync_playwright() as play:
        p = T(play, **o); p.half = int(k[-1]) if k.startswith('short') else 0; p.shots = 'sil/test/out/s6'; t = time.time()
        try: f(p); return f'{"통과" if not p.errs else "오류"} {k}: {f.__doc__} {p.errs or ""} ({time.time() - t:.0f}초)'
        except Exception as e: return f'실패 {k}: {f.__doc__}\n     {str(e)[:500]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); want = sys.argv[1].split(',') if len(sys.argv) > 1 else list(ALL); bad = 0
    with ThreadPoolExecutor(3) as pool:
        for r in pool.map(run, want): print(r, flush=True); bad += not r.startswith('통과')
    sys.exit(1 if bad else 0)
