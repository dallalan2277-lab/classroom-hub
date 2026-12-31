"""[S7] '춤추는 길'의 손짓을 진짜 크롬에서 진짜 시각으로 해 봐요. 끝까지 지나가기는 walk.py --hash dance, 실의 수와 걸음 자리는 s7_count.mjs, 화면 크기는 s7_size.py, 멈춘 그림은 s7_still.py.

  python sil/test/serve.py 8860, python test/mock_hub.py 8861     (먼저 켜 두기)
  SIL_BASE=http://localhost:8860 SIL_HUB=http://localhost:8861/ python sil/test/s7.py          모두
  ... python sil/test/s7.py turn,half                                                          고른 것만
"""
import io, sys, time
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from playwright.sync_api import sync_playwright
from s3_fix import KID, LOG, SIZES, T, WAKE, press, swipe

LEGS = ('d-right', 'd-left', 'd-right2', 'd-left2'); PULLS = ('d-floor', *LEGS, 'd-rise', 'd-shell'); TURN = (0, 3, 7, 11, 16)
def at(p, id, wait=.9): p.g.goto('about:blank'); p.open(id); p.until(f"sil.all&&sil.c.step.id==='{id}'&&sil.st.mode!=='auto'"); time.sleep(wait)
def now(p): return p.js('sil.c.step.id')
def past(p, id, t=9): p.until(f"sil.c.step.id!=='{id}'", t, f'{id} 다음으로')
def text(p): return p.say().replace('\n', ' ').replace('\u2060', '')
def tip(p): return p.js("(e=>getComputedStyle(e).opacity>.5?e.textContent:'')(document.querySelector('#tip'))")
def spot(p): return p.js("({x:sil.hand.x,y:sil.hand.y,...sil.path()})")
def drag(p, k=1, up=True, sec=.5):
    "매듭을 잡고 알려 준 길의 k만큼 끌어요"
    q = spot(p); w, h = p.size; p.finger('down', q['x'], q['y']); n = 20
    for i in range(1, n + 1): p.finger('move', min(w - 2, max(2, q['x'] + q['dx'] * k * i / n)), min(h - 2, max(2, q['y'] + q['dy'] * k * i / n))); time.sleep(sec / n)
    if up: p.finger('up')
    return q
def bar(p): return p.js('sil.c.step.bar?sil.c.step.bar():99')
def loud(p): return max(p.js("sil.c.S.level?sil.c.S.level():0") for _ in range(6))

def turn(p):
    "손을 떼지 않고 오른쪽, 왼쪽, 오른쪽, 왼쪽으로 이어 당겨도 네 번의 자리바꿈이 모두 이어진다"
    at(p, 'd-right'); q = spot(p); w = p.size[0]; p.finger('down', q['x'], q['y']); x = q['x']
    for n, id in enumerate(LEGS):
        p.until(f"sil.c.step.id==='{id}'", 9, id); d = abs(p.js('sil.path()')['dx']) * (-1 if n % 2 else 1); a = x
        for i in range(1, 21): x = min(w - 3, max(3, a + d * i / 20)); p.finger('move', x, q['y'] + 6 * (i % 2)); time.sleep(.05)
        assert p.js('sil.st.held'), f'{id}에서 손이 떨어짐'
    p.shot('turn'); p.finger('up'); past(p, 'd-left2'); time.sleep(1); assert now(p) == 'd-rise' and '맨 아랫자리' in text(p), (now(p), text(p))
def ahead(p):
    "음악보다 앞서 손을 되돌려도(다음 쪽으로 미리 당겨도) 그만큼이 다음 걸음에 이어진다"
    at(p, 'd-right'); q = spot(p); p.finger('down', q['x'], q['y']); [(p.finger('move', q['x'] + q['dx'] * i / 8, q['y']), time.sleep(.02)) for i in range(1, 9)]; e = q['x'] + q['dx']; d = q['dx'] * .9
    [(p.finger('move', max(3, e - d * i / 8), q['y']), time.sleep(.02)) for i in range(1, 9)]; p.finger('up'); assert now(p) == 'd-right', now(p); past(p, 'd-right'); past(p, 'd-left')
def half(p):
    "조금만 당기고 놓으면 거기서 멈춰 기다리고(틀렸다는 말 없이), 다시 당기면 이어진다. 절반을 넘겨 놓으면 끝까지 간다"
    at(p, 'd-left'); drag(p, .3); time.sleep(2.6); a = bar(p); time.sleep(.6); b = bar(p); assert 3.6 < a < 5.5 and abs(a - b) < .01 and now(p) == 'd-left', (a, b); assert '당겨 보세요' in tip(p), tip(p); t = text(p); assert not any(w in t for w in ('틀', '아니', '잘못', '다시')), t; p.shot('half'); drag(p, .7); past(p, 'd-left')
    at(p, 'd-right2'); drag(p, .66); past(p, 'd-right2')
def wrong(p):
    "반대쪽이나 위아래로 끌면 아무도 움직이지 않고, 가야 할 쪽을 알려 준다"
    at(p, 'd-right'); q = spot(p); p.finger('down', q['x'], q['y']); [(p.finger('move', q['x'] - 9 * i, q['y'] + 8 * i), time.sleep(.03)) for i in range(1, 14)]; time.sleep(.3); assert bar(p) == 0, bar(p); p.finger('up'); time.sleep(.9); assert '상대 쪽으로' in tip(p), tip(p)
def offbeat(p):
    "음악과 어긋나게 끊어 당겨도(짧게 여러 번) 끝까지 가고, 틀렸다고 하지 않는다"
    at(p, 'd-right'); t0 = time.time(); said = set()
    while now(p) in LEGS and time.time() - t0 < 50:
        if p.js("sil.st.mode==='pull'"): drag(p, .3, sec=.12)
        said.add(text(p)); time.sleep(.17)
    assert now(p) == 'd-rise', now(p); assert not any(w in t for t in said for w in ('틀', '아니에', '잘못', '늦', '빨라')), said
def cut(p):
    "당기다가 다른 창으로 가거나 기기가 손가락을 빼앗아 가도, 당긴 만큼은 남고 다시 당기면 이어진다"
    for how in ('blur', 'cancel'):
        for id in ('d-right', 'd-shell'):
            at(p, id); drag(p, .6, up=False)
            if how == 'blur': p.js("window.dispatchEvent(new Event('blur'))")
            else: p.cdp.send('Input.dispatchTouchEvent', {'type': 'touchCancel', 'touchPoints': []})
            time.sleep(.5); assert not p.js('sil.st.held') and now(p) == id, f'{how} {id}: {now(p)}'
            if how == 'blur': p.finger('up')
            time.sleep(2); drag(p, 1); past(p, id)
def open_(p):
    "밖으로 조금 당기고 놓으면 솟던 무도회장이 도로 내려가고, 어느 쪽 밖으로 당겨도 솟는다"
    at(p, 'd-shell'); drag(p, .35); time.sleep(1.6); assert now(p) == 'd-shell' and '무엇이 될까요' in text(p), text(p); q = spot(p); c = p.js("(s=>[s[0]*innerWidth,s[1]*innerHeight])(sil.world.spot([0,0,.5]))"); x, y = q['x'] - c[0], q['y'] - c[1]; r = (x * x + y * y) ** .5; L = abs(q['dx']); up = -.75 * L
    p.finger('down', q['x'], q['y']); [(p.finger('move', min(p.size[0] - 3, q['x'] + x / r * L * i / 12), max(3, q['y'] + up * i / 12)), time.sleep(.03)) for i in range(1, 13)]; p.finger('up'); past(p, 'd-shell')
def short(p):
    "큰 단추를 0.09, 0.3, 0.5, 0.8초 눌렀다 떼도, 스페이스를 0.5초 눌러도 일곱 손짓이 모두 끝까지 간다"
    bad = []
    for id in PULLS[p.half::3]:
        for ms in (90, 300, 500, 800, 'key'):
            at(p, id, .6)
            if ms == 'key': p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(.5); p.g.keyboard.up(' ')
            else: press(p, ms)
            try: p.g.wait_for_function(f"sil.c.step.id!=='{id}'", timeout=9000)
            except Exception: bad.append(f'{id} {ms} (p {p.js("sil.st.p")})')
    assert not bad, f'되돌아감: {bad}'
def hold(p):
    "'오른쪽으로 당기기'를 누르고만 있어도 두 자리바꿈이 저절로 이어지지 않고, 걸음마다 다시 누르면 이어진다"
    at(p, 'd-right', .6); press(p, 3200); past(p, 'd-right'); time.sleep(.4); assert now(p) == 'd-left', now(p); press(p, 90); past(p, 'd-left'); time.sleep(.4); assert now(p) == 'd-right2', now(p)
def tap(p):
    "느린 기기(계산을 6, 14배 늦춘 흉내)에서 이 장면을 열고 처음 톡 누른 것이 되돌아가지 않는다"
    bad = []
    for slow in (6, 14):
        p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1}); at(p, 'd-floor'); press(p, 90, slow)
        try: p.g.wait_for_function("sil.c.step.id!=='d-floor'", timeout=9000)
        except Exception: bad.append(slow)
    p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1}); assert not bad, bad
def twice(p):
    "'이어서'를 빠르게 두 번 눌러도 앞 걸음으로 되돌아가지 않고 한 걸음만 넘어간다"
    bad = []
    for id, to in (('d-chain', 'd-shell'), ('d-hall', 'd-king'), ('d-king', 'd-thread')):
        for gap in (.06, .16, .3):
            at(p, id); p.until("sil.st.mode==='wait'"); time.sleep(.3); b = p.g.locator('#act').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
            for _ in range(2): p.finger('down', x, y); time.sleep(.04); p.finger('up'); time.sleep(gap)
            time.sleep(.5); w = now(p); w in (to, 'd-hall' if to == 'd-shell' else to) or bad.append(f'{id} {gap}: {w}')
    assert not bad, bad
def eaten(p):
    "빠르게 쓸고 난 바로 다음에 단추를 눌러도 삼키지 않는다"
    bad = []; w, h = p.size
    for id in ('d-right', 'd-left', 'd-shell', 'd-hall'):
        at(p, id); b = p.g.locator('#snd').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
        for dx, dy in ((-200 if w > 500 else -120, 8), (8, -240)):
            for gap in (.05, .2): p.js('void(__e.length=0)'); swipe(p, w * .5, h * .5, w * .5 + dx, h * .5 + dy); time.sleep(gap); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.25); 'snd' in p.js('__e.join()') or bad.append(f'{id} {dx},{dy} {gap}')
    assert not bad, f'삼킴 {bad}'
def back(p):
    "'이전 장면'으로 한 걸음씩 되돌아가도 그 걸음의 춤이 서고, 다시 앞으로 갈 수 있다"
    at(p, 'd-thread'); n = 0
    while now(p) != 'd-floor': b = now(p); p.tap('#back'); time.sleep(.7); n += 1; assert now(p) != b and n < 20, f'{b}에서 막힘'
    assert not p.errs, p.errs; p.pull(); past(p, 'd-floor')
def quiet(p):
    "당기는 동안에만 멜로디가 나고, 사슬 모양부터는 저 혼자 흐르며, 다른 자리로 가면 멎는다"
    at(p, 'd-right'); time.sleep(.3); assert loud(p) < .004, f'당기기 전에 소리 {loud(p)}'; drag(p, 1); time.sleep(.8); lv = loud(p); assert lv > .001, f'당겨도 소리가 안 남 {lv}'
    at(p, 'd-rise'); drag(p, 1); p.until("sil.c.step.id==='d-chain'&&sil.st.mode==='wait'"); time.sleep(2.5); lv = loud(p); assert lv > .001, f'음악이 안 남 {lv}'; p.js("sil.open('dido')"); time.sleep(2); lv = loud(p); assert lv < .004, f'떠난 뒤에도 소리가 남 {lv}'
def rest(p):
    "네 쌍이 다 걸은 뒤 아무것도 안 하고 있으면 그리기도 쉰다"
    at(p, 'd-king'); time.sleep(48); n = p.js("new Promise(z=>{const w=sil.world,d=w.draw;let n=0;w.draw=function(...a){n++;return d.apply(this,a)};setTimeout(()=>{w.draw=d;z(n)},1500)})"); assert n < 3, f'기다리는 동안 1.5초에 {n}번 그림'
def blink(p):
    "춤추는 중에 그림 장치가 끊겼다 돌아와도 그 걸음에서 이어진다"
    for id in ('d-left', 'd-chain', 'd-hall'):
        at(p, id); p.blink(); time.sleep(1); assert now(p) == id and p.js('!!sil.world&&!sil.c.still'), f'{id} → {now(p)}'; g = p.js("sil.world.gl.getError()"); assert g == 0, g
    p.tap('#act'); past(p, 'd-hall')
def pupil(p):
    "학생으로 앞 활동에서 이 장면을 지나 캐논까지 간다. 점수와 저장 이름은 그대로이고, 문의 글이 이어진다"
    p.open('canon'); p.login(); p.js("sil.go(sil.U.findIndex(o=>o.id==='d-floor'),true)"); time.sleep(.8); k = sorted(p.js("Object.keys(localStorage)")); r = p.rec(); t0 = time.time(); seen = []
    while now(p) != 'canon' and time.time() - t0 < 90:
        if p.js('sil.st.mode') in ('pull', 'wait'): seen.append(now(p)); p.pull()
        time.sleep(.2)
    assert now(p) == 'canon', f'{now(p)} {seen}'; time.sleep(1.2); p.shot('gate'); print('     캐논의 문:', text(p), '| 지난 시간', round(time.time() - t0), '초'); a = p.rec(); ks = ('ear', 'note', 'sent', 'digits'); assert {k: a.get(k) for k in ks} == {k: (r or {}).get(k) for k in ks} and 'dance' in a['done'], (r, a); assert set(p.js("Object.keys(localStorage)")) - set(k) <= {'sil-v1'}, p.js("Object.keys(localStorage)")
def lighter(p):
    "화면이 느려져 실을 줄여도(2800 → 1700 → 1000) 그 걸음 그대로 이어진다"
    for n in (0, 1, 2): p.url = p.url.split('&light')[0] + f'&light={n}'; at(p, 'd-left2'); assert p.js('sil.world.N') == (2800, 1700, 1000)[n]; drag(p, 1); past(p, 'd-left2'); time.sleep(.6); at(p, 'd-shell'); drag(p, 1); past(p, 'd-shell'); time.sleep(1); p.shot(f'light{n}'); assert p.js('[...sil.world.W.A].every(Number.isFinite)') and not p.errs, p.errs

def paper(p):
    "책의 쪽 왼쪽 여백이 있을 자리의 밝기(0~255)"
    x, y = p.js("(s=>[s[0]*innerWidth,s[1]*innerHeight])(sil.world.spot([-3.784,0,.176]))"); m = Image.open(io.BytesIO(p.g.screenshot(clip={'x': x - 8, 'y': y - 8, 'width': 16, 'height': 16}))).convert('L'); return sum(m.tobytes()) / 256
SAY = "document.querySelector('#say').innerText"
HELD = "Object.keys(sil.world.tx).some(k=>k.includes('dance/page'))"
def page(p):
    "사슬 모양이 된 바닥에 책의 쪽이 올라오고, 밖으로 조금 당기고 놓으면 돌아오고, 끝까지 당기면 내려가고, 왕의 실에서는 그림 장치에서 지워지고, 되돌아오면 다시 올라온다"
    at(p, 'd-chain'); time.sleep(3.6); a = paper(p); assert a > 45 and p.js(HELD), a
    at(p, 'd-shell'); time.sleep(.6); a = paper(p); assert a > 45, a; drag(p, .6, up=False); time.sleep(1); b = paper(p); p.finger('up'); time.sleep(2.6)
    if now(p) == 'd-shell': c = paper(p); assert b < a * .6 and c > a * .9, (a, b, c); drag(p, 1)
    past(p, 'd-shell'); time.sleep(2.5); assert now(p) == 'd-hall'; p.tap('#act'); past(p, 'd-hall'); time.sleep(1); assert not p.js(HELD), '안 지움'
    p.tap('#back'); time.sleep(1.5); a = paper(p); assert now(p) == 'd-shell' and a > 45, (now(p), a)
def latepage(p):
    "책의 쪽이 늦게 오면(3초쯤) 먼저 쪽을 말하지 않다가, 쪽이 올라올 때 글도 바뀐다"
    got = []; p.g.route('**/dance/page.webp', got.append); at(p, 'd-chain', .2); p.g.wait_for_timeout(2500); t = p.js(SAY); assert got and '1706년' in t and '맨 위' not in t, t; [r.continue_() for r in got]; p.until(SAY + ".includes('맨 위의 악보')", 9, '바뀐 글'); time.sleep(3); assert p.js(HELD) and paper(p) > 45, paper(p)
def nopage(p):
    "책의 쪽 그림을 못 받아도 쪽 없이 끝까지 가고, 글도 쪽의 어디라고 하지 않는다"
    p.g.route('**/dance/page.webp', lambda r: r.abort()); at(p, 'd-chain'); time.sleep(3.6); assert not p.js(HELD) and paper(p) < 40, paper(p); t = p.js(SAY); assert '여덟 마디마다' in t and '맨 위' not in t, t; p.tap('#act'); time.sleep(1); drag(p, 1); past(p, 'd-shell'); time.sleep(2); p.tap('#act'); past(p, 'd-hall'); p.errs[:] = [e for e in p.errs if 'ERR_FAILED' not in str(e)]

TOUCH = {'mode': 'touch'}; ALL = {'turn': (turn, TOUCH), 'turn390': (turn, {**TOUCH, 'size': SIZES[390]}), 'turn820': (turn, {**TOUCH, 'size': SIZES[820]}), 'ahead': (ahead, TOUCH), 'half': (half, TOUCH), 'half390': (half, {**TOUCH, 'size': SIZES[390]}), 'wrong': (wrong, TOUCH), 'offbeat': (offbeat, TOUCH), 'cut': (cut, TOUCH), 'open': (open_, TOUCH), 'open390': (open_, {**TOUCH, 'size': SIZES[390]}), 'open820': (open_, {**TOUCH, 'size': SIZES[820]}),
       'short0': (short, TOUCH), 'short1': (short, TOUCH), 'short2': (short, TOUCH), 'hold': (hold, TOUCH), 'tap': (tap, TOUCH), 'twice': (twice, TOUCH), 'twice390': (twice, {**TOUCH, 'size': SIZES[390]}), 'eaten': (eaten, {**TOUCH, 'init': LOG}), 'back': (back, {}), 'quiet': (quiet, TOUCH), 'rest': (rest, TOUCH), 'blink': (blink, {'init': WAKE}), 'pupil': (pupil, {**KID, **TOUCH}), 'lighter': (lighter, TOUCH), 'page': (page, TOUCH), 'page390': (page, {**TOUCH, 'size': SIZES[390]}), 'nopage': (nopage, TOUCH), 'latepage': (latepage, TOUCH)}
def run(k):
    f, o = ALL[k]
    with sync_playwright() as play:
        p = T(play, **o); p.half = int(k[-1]) if k.startswith('short') else 0; p.shots = 'sil/test/out/s7'; t = time.time()
        try: f(p); return f'{"통과" if not p.errs else "오류"} {k}: {f.__doc__} {p.errs or ""} ({time.time() - t:.0f}초)'
        except Exception as e: return f'실패 {k}: {f.__doc__}\n     {str(e)[:500]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); want = sys.argv[1].split(',') if len(sys.argv) > 1 else list(ALL); bad = 0
    with ThreadPoolExecutor(4) as pool:
        for r in pool.map(run, want): print(r, flush=True); bad += not r.startswith('통과')
    sys.exit(1 if bad else 0)
