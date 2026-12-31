"""[S9] '혼자 남은 반주자'의 손짓을 진짜 크롬에서 진짜 시각으로 해 봐요. 끝까지 지나가기는 walk.py --hash alone, 소리와 실의 때는 s9_sync.py, 화면 크기는 s9_size.py, 기억은 s9_mem.py, 멈춘 그림은 s9_still.py.

  python sil/test/serve.py 8900, python test/mock_hub.py 8901     (먼저 켜 두기)
  SIL_BASE=http://localhost:8900 SIL_HUB=http://localhost:8901/ python sil/test/s9.py          모두
  ... python sil/test/s9.py town,solo                                                          고른 것만
"""
import sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3_fix import KID, LOG, SIZES, T, WAKE, press, swipe

STEPS = ('a-first', 'a-town', 'a-walk', 'a-all', 'a-stop1', 'a-low', 'a-stop2', 'a-solo', 'a-back', 'a-end', 'a-gold', 'a-thread')
GRIP = ('a-town', 'a-all', 'a-low', 'a-solo'); WAIT = ('a-back', 'a-end', 'a-gold')
PEEK = "import('/sil/js/scenes/alone.js').then(m=>m.peek())"
def at(p, id, wait=.9): p.g.goto('about:blank'); p.open(id); p.until(f"sil.all&&sil.c.step.id==='{id}'&&sil.st.mode!=='auto'", 25); time.sleep(wait)
def now(p): return p.js('sil.c.step.id')
def past(p, id, t=6): p.until(f"sil.c.step.id!=='{id}'", t, f'{id} 다음으로')
def to(p, id, t=9, mode=''): p.until(f"sil.c.step.id==='{id}'" + (f"&&sil.st.mode==='{mode}'" if mode else ''), t, f'{id}까지')
def text(p): return p.say().replace('\n', ' ').replace('\u2060', '')
def act(p): return p.js("document.querySelector('#act').textContent")
def peek(p): return p.js(PEEK)
def held(p): return p.js('!!sil.st.held')
def level(p, n=6): return max(p.js("sil.c.S.level?sil.c.S.level():-1") for _ in range(n))
def tags(p): return p.js("[...document.querySelectorAll('#al span')].filter(e=>+e.style.opacity>0).map(e=>e.textContent)")
def tip(p): return p.js("(e=>e&&+e.style.opacity?e.textContent:'')(document.querySelector('#al p'))")
def grab(p, id=None): x, y = peek(p)['knot']; p.finger('down', x, y); time.sleep(.05); return x, y
def hold(p, sec): grab(p); time.sleep(sec); p.finger('up')
def drag(p):
    q = p.js("({x:sil.hand.x,y:sil.hand.y,...sil.path()})"); p.finger('down', q['x'], q['y'])
    for i in range(1, 21): p.finger('move', q['x'] + q['dx'] * 1.05 * i / 20, q['y'] + q['dy'] * 1.05 * i / 20); time.sleep(.02)
    p.finger('up')

def town(p):
    "꾹 잡으면 날이 가고, 일찍 놓으면 그 날에서 멈추고, 다시 잡으면 이어진다. 12월 2일에 놓아야 다음으로 간다"
    at(p, 'a-town'); hold(p, 2); time.sleep(.4); a = peek(p)['day']; time.sleep(1.2); assert 4 < a < 11 and peek(p)['day'] == a and now(p) == 'a-town' and '다시' in tip(p), (a, peek(p)['day'], tip(p))
    grab(p); t = time.time()
    while peek(p)['day'] < 26: assert time.time() - t < 8; time.sleep(.1)
    time.sleep(1.5); assert now(p) == 'a-town' and '12월 2일' in tags(p) and '풀려났어요' in text(p) and '놓아' in tip(p), (now(p), tags(p), text(p), tip(p)); p.finger('up'); time.sleep(.2); assert not tip(p); to(p, 'a-walk', 5); to(p, 'a-all', 10, 'pull')
def latch(p):
    "톡 누르면 잡은 채로 있고, 한 번 더 누르면 놓는다. 손가락, 단추, 스페이스가 모두 같다"
    bad = []
    for how in ('knot', 'act', 'key'):
        def one():
            if how == 'knot': grab(p); time.sleep(.05); p.finger('up')
            elif how == 'act': press(p, 90)
            else: p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(.08); p.g.keyboard.up(' ')
        at(p, 'a-all'); one(); time.sleep(2.2); a = (held(p), act(p), '일곱 악기가' in text(p)); a == (True, '놓기', True) or bad.append((how, '잡힘', a)); one()
        try: past(p, 'a-all', 3)
        except Exception as e: bad.append((how, '놓기', str(e)[:80]))
        at(p, 'a-town'); one(); time.sleep(1.5); d = peek(p)['day']; one(); time.sleep(.5); e = peek(p)['day']; time.sleep(1); f = peek(p)['day']; (d > 2 and e == f and not held(p)) or bad.append((how, '성', d, e, f))
    assert not bad, bad
def rest(p):
    "톡 눌러 잡은 채 아무것도 안 해도 읽을 틈을 두고 저절로 놓여서 막히지 않는다"
    at(p, 'a-town'); press(p, 90); t = time.time(); past(p, 'a-town', 20); a = time.time() - t; at(p, 'a-all'); press(p, 90); t = time.time(); past(p, 'a-all', 16); b = time.time() - t; to(p, 'a-low', 14, 'pull'); time.sleep(.5); press(p, 90); past(p, 'a-low', 12); print(f'     성 {a:.1f}초, 모두 {b:.1f}초 뒤 저절로'); assert 10 < a < 18 and 9 < b < 14
def leave(p):
    "놓으면 첼로와 비올로네가 먼저, 다시 놓으면 나머지 넷이 떠난다. 실의 매듭도 그때 풀린다"
    at(p, 'a-all'); hold(p, 2.2); to(p, 'a-low', 14, 'pull'); time.sleep(3.2); a = peek(p); assert [round(a['go'][k]) for k in ('vc', 'vn', 'fl', 'v1', 'v2', 'va')] == [1, 1, 0, 0, 0, 0], a['go']; assert set(tags(p)) <= {'첼로', '비올로네'}, tags(p)
    hold(p, 1.2); to(p, 'a-solo', 20, 'pull'); time.sleep(.8); b = peek(p); assert all(b['go'][k] > .99 for k in b['go']), b['go']; assert '팽팽해요' in text(p) and any('혼자' in t for t in tags(p)), (text(p), tags(p))
def solo(p):
    "마지막 실은 놓아도 떠나지 않고, 버틴 만큼은 남는다. 6초를 버티면 합주가 돌아오는데 플루트의 자리는 끝까지 빈다"
    at(p, 'a-solo'); hold(p, 2.5); time.sleep(1); assert now(p) == 'a-solo' and '떠나지 않아요' in tip(p), (now(p), tip(p)); a = peek(p)['bar']; assert a > 20, a; t = time.time(); grab(p); p.until("document.querySelector('#say').innerText.includes('합주가 돌아와요')", 8, '돌아옴'); s = time.time() - t; assert 2.5 < s < 5, s; time.sleep(.5); p.finger('up'); to(p, 'a-back', 9, 'wait'); mx = 0
    for _ in range(12): time.sleep(.3); q = peek(p); mx = max(mx, q['act'].get('fl', 0)); assert q['go']['fl'] > .99 and max(q['go'][k] for k in ('v1', 'v2', 'va', 'vc', 'vn')) < .01, q['go']
    assert mx < .01 and tags(p) == ['플루트 자리'], (mx, tags(p)); p.tap('#act'); to(p, 'a-end', 3, 'wait'); assert peek(p)['go']['fl'] > .99
def brush(p):
    "빛나는 줄을 쓸면 그 자리가 울리고, 잡은 것으로 치지 않는다"
    at(p, 'a-solo', 2.2); p.js("(()=>{window.__n=0;const c=sil.c,f=c.note;c.note=(...a)=>{__n++;return f(...a)}})()"); w, h = p.size; y = h * (.33 if w > h else .42); p.finger('down', w * .3, y)
    for i in range(1, 30): p.finger('move', w * (.3 + .45 * i / 30), y); time.sleep(.035)
    n, u = p.js('__n'), p.js("import('/sil/js/scenes/alone.js').then(m=>m.hall.touch&&m.hall.touch.v)"); p.finger('up'); time.sleep(.3); assert n >= 3 and u and u > .3 and now(p) == 'a-solo' and '꾹 잡아' in tip(p), (n, u, now(p), tip(p))
def cut(p):
    "잡고 있다가 다른 창으로 가거나 기기가 손가락을 빼앗아 가면, 놓은 것으로 치지 않는다"
    for how in ('blur', 'cancel'):
        for id in ('a-all', 'a-low'):
            at(p, id, 1); grab(p); time.sleep(1.4); assert held(p)
            if how == 'blur': p.js("window.dispatchEvent(new Event('blur'))")
            else: p.cdp.send('Input.dispatchTouchEvent', {'type': 'touchCancel', 'touchPoints': []})
            time.sleep(1.6); assert now(p) == id and not held(p), f'{how} {id}: {now(p)}'
            if how == 'blur': p.finger('up'); time.sleep(.4); assert now(p) == id, '뗀 뒤 넘어감'
            hold(p, 2); past(p, id, 5)
def short(p):
    "큰 단추를 0.09~0.8초 눌렀다 떼도, 스페이스를 0.5초 눌러도 손짓마다 끝까지 간다"
    bad = []
    for id in ('a-first', 'a-all', 'a-low', 'a-town')[p.half::2]:
        for ms in (90, 300, 500, 800, 'key'):
            at(p, id, .6)
            if ms == 'key': p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(.5); p.g.keyboard.up(' ')
            elif id == 'a-town' and ms == 800: continue  # 길게 눌렀다 떼면 놓은 것이라 그 날에서 멈춰요(town)
            else: press(p, ms)
            try: p.g.wait_for_function(f"sil.c.step.id!=='{id}'", timeout=20000)
            except Exception: bad.append(f'{id} {ms}')
    assert not bad, f'되돌아감: {bad}'
def twice(p):
    "'이어서'를 0.15~0.9초 사이로 두 번 톡 눌러도 새 글을 건너뛰지 않는다"
    bad = []
    for id in WAIT[p.half:][:1]:
        for gap in (.15, .3, .5, .7, .9):
            at(p, id, .1); p.until("sil.st.mode==='wait'&&!document.querySelector('#act').hidden", 12, id); time.sleep(.5); i = p.js('sil.st.i'); b = p.g.locator('#act').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2; t = time.time()
            for k in range(2): p.finger('down', x, y); time.sleep(.04); p.finger('up'); time.sleep(max(0, t + gap - time.time())) if not k else None
            time.sleep(.5); j = p.js('sil.st.i'); j == i + 1 or bad.append(f'{id} {gap}초 → {now(p)}({j - i:+d})')
    assert not bad, bad
def tap(p):
    "느린 기기(계산을 6, 14배 늦춘 흉내)에서 첫 실과 매듭을 톡 누른 것이 되돌아가지 않는다"
    bad = []
    for slow in (6, 14):
        for id in ('a-first', 'a-all'):
            p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1}); at(p, id); press(p, 90, slow)
            try: p.g.wait_for_function(f"sil.c.step.id!=='{id}'", timeout=22000)
            except Exception: bad.append((id, slow, held(p), text(p)))
    p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1}); assert not bad, bad
def jump(p):
    "걸음마다 주소로 바로 열어도 그 걸음의 무대가 서고 거기서 끝까지 갈 수 있다"
    bad = []
    for id in STEPS[p.half::4]:
        p.g.goto('about:blank'); p.open(id); p.until("sil.all&&sil.c.step.row.id==='alone'", 25); time.sleep(.6); q = peek(p); (q['ok'] and q['n'] > 40) or id in ('a-first', 'a-thread') or bad.append((id, q['ok'], q['n'])); t = time.time()
        while p.js('sil.c.step.row.id') == 'alone' and time.time() - t < 120:
            m, s = p.js('sil.st.mode'), now(p)
            if m == 'pull' and s == 'a-first': p.pull()
            elif m == 'pull' and not held(p): press(p, 90); time.sleep(.3)
            elif m == 'pull' and s != 'a-town' and s != 'a-solo': time.sleep(1.5); press(p, 90) if held(p) and p.js('sil.st.mode') == 'pull' else None
            elif m == 'wait': time.sleep(.6); p.tap('#act')
            time.sleep(.3)
        p.js('sil.c.step.row.id') != 'alone' or bad.append((id, '못 감', now(p)))
    assert not bad, bad
def back(p):
    "'이전 장면'으로 한 걸음씩 되돌아가도 그 걸음의 무대가 서고, 다시 앞으로 갈 수 있다"
    at(p, 'a-gold'); n = 0
    while now(p) != 'a-first': b = now(p); p.tap('#back'); time.sleep(.9); n += 1; assert now(p) != b and n < 24, f'{b}에서 막힘'
    assert not p.errs and not tags(p), (p.errs, tags(p)); drag(p); past(p, 'a-first'); to(p, 'a-town', 3, 'pull'); time.sleep(.6); assert '11월 6일' in tags(p), tags(p)
def quiet(p):
    "음악이 나는 걸음에서 다른 자리로 가거나 자리를 비우면 멎는다. 돌아오면 멎은 자리부터 이어진다"
    at(p, 'a-all'); hold(p, 2.2); to(p, 'a-low', 14, 'pull'); a = level(p); p.js("sil.open('air')"); time.sleep(1.6); b = level(p); assert a > .002 > b * 2 and not tags(p), ('떠남', a, b, tags(p)); assert p.js('sil.c.S.cents') == 0
    at(p, 'a-all'); hold(p, 2.2); to(p, 'a-low', 14, 'pull'); time.sleep(1); a = level(p); p.js("window.dispatchEvent(new CustomEvent('classroom:away'));document.dispatchEvent(new CustomEvent('classroom:away'))"); time.sleep(.9); q = peek(p); hush = level(p); time.sleep(1); r = peek(p); assert hush < a * .02 and abs(q['pos'] - r['pos']) < .01, (a, hush, q['pos'], r['pos']); print(f'     소리 {a:.3f} → {hush:.4f}, 자리 {q["pos"]:.2f} → {r["pos"]:.2f}'); hold(p, 1.2); past(p, 'a-low', 5); to(p, 'a-solo', 20, 'pull'); assert level(p) > .002
def tab(p):
    "화면을 껐다 켜도(다른 앱에 다녀와도) 음악과 실이 같은 자리에서 이어진다"
    at(p, 'a-all'); hold(p, 2.2); to(p, 'a-low', 14, 'pull'); time.sleep(.6); p.js("(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>window.__h});window.__h=true;document.dispatchEvent(new Event('visibilitychange'))})()"); time.sleep(.3); a = peek(p); time.sleep(3); b = peek(p); p.js("window.__h=false;document.dispatchEvent(new Event('visibilitychange'))"); time.sleep(1.5); c = peek(p); print('     자리', [round(x['pos'], 2) for x in (a, b, c)], '녹음 시계', [x['use'] for x in (a, b, c)]); assert abs(b['pos'] - a['pos']) < .5 and c['use'] and level(p) > .001, (a['pos'], b['pos'], c['pos'], c['use'], level(p))
def blink(p):
    "무대가 보이는 중에 그림 장치가 끊겼다 돌아와도 그 걸음에서 이어진다"
    for id in ('a-town', 'a-all', 'a-solo', 'a-gold'):
        at(p, id); p.blink(); time.sleep(1); assert now(p) == id and p.js('!!sil.world&&!sil.c.still'), f'{id} → {now(p)}'; p.js("sil.world.gl.getError()"); time.sleep(.3); g = p.js("sil.world.gl.getError()"); q = peek(p); tx = p.js("import('/sil/js/scenes/alone.js').then(m=>sil.world.gl.isTexture(m.shell.tx))"); assert g == 0 and q['ok'] and tx and q['n'] > (40 if id == 'a-town' else 300), (id, g, q['ok'], tx, q['n'])
def turn(p):
    "가운데에서 기기를 돌려도(가로와 세로) 매듭과 이름표가 맞게 옮겨 가고 이어서 할 수 있다"
    at(p, 'a-all')
    for size in ((820, 1180), (1180, 820), (820, 1180)): p.g.set_viewport_size({'width': size[0], 'height': size[1]}); p.size = size; time.sleep(1); x, y = peek(p)['knot']; assert abs(x / size[0] - (.5 if size[0] < size[1] else .6)) < .03 and len(tags(p)) >= 5 and not p.errs, (size, x, y, tags(p), p.errs)
    hold(p, 2.2); to(p, 'a-low', 14, 'pull')
def pupil(p):
    "학생으로 앞 활동의 끝에서 이 장면을 지나 다음 자리까지 간다. 점수와 저장 이름은 그대로다"
    p.open('air'); p.login(); p.js("sil.open('alone')"); to(p, 'a-first', 20, 'pull'); L = p.js("import('/sil/js/order.js').then(m=>m.ORDER.filter(r=>r.kind!=='scene'||r.file).map(r=>r.id))"); k = L.index('alone'); a, b = L[k - 1], L[k + 1]; time.sleep(.8); keys = sorted(p.js("Object.keys(localStorage)")); r = p.rec(); t0 = time.time(); seen = []
    while p.js('sil.c.step.row.id') == 'alone' and time.time() - t0 < 150:
        m, s = p.js('sil.st.mode'), now(p)
        if m == 'pull': seen.append(s); drag(p) if s == 'a-first' else hold(p, {'a-town': 7, 'a-all': 2.2, 'a-low': 1.4}.get(s, 7))
        elif m == 'wait': time.sleep(.6); p.tap('#act')
        time.sleep(.25)
    assert p.js('sil.c.step.row.id') == b, f'{now(p)} {seen}'; time.sleep(1); print(f'     앞 {a}, 뒤 {b}:', text(p)[:60], '| 지난 시간', round(time.time() - t0), '초'); n = p.rec(); same = ('ear', 'note', 'sent', 'digits'); assert {x: n.get(x) for x in same} == {x: (r or {}).get(x) for x in same} and n['done'] == {'alone': 1}, (r, n); assert set(p.js("Object.keys(localStorage)")) - set(keys) <= {'sil-v1'}, p.js("Object.keys(localStorage)")
def gone(p):
    "순서 파일에서 이 장면의 file을 빼면 장면만 사라지고 앞뒤가 바로 이어진다"
    from walk import SIL
    raw = (SIL / 'js/order.js').read_text('utf8'); rows = "[...new Set(sil.U.map((o)=>o.row.id))].filter((r)=>['unheard','alone','send4'].includes(r)).join()"
    for t, want in ((raw, 'unheard,alone,send4'), (raw.replace("file: 'alone', ", ''), 'unheard,send4')):
        p.g.unroute_all(); p.g.route('**/js/order.js', lambda r, _, t=t: r.fulfill(body=t, content_type='text/javascript; charset=utf-8')); p.g.goto('about:blank'); p.open('unheard'); p.until("sil.all&&sil.c.step.id==='unheard'", 25); time.sleep(.5); got = p.js(rows); assert got == want and not p.errs, (got, p.errs)
def lighter(p):
    "화면이 느려져 실을 줄여도(2800 → 1700 → 1000) 악기와 이름표, 손짓이 그대로다"
    u = p.url
    for n in (0, 1, 2): p.url = u + f'&light={n}'; at(p, 'a-all'); assert p.js('sil.world.N') == (2800, 1700, 1000)[n]; hold(p, 2.2); to(p, 'a-low', 14, 'pull'); q = peek(p); print('     실', q['n'], '/', q['cap']); assert q['n'] <= q['cap'] and not p.errs, (q['n'], q['cap'], p.errs)
def lack(p):
    "판화 그림을 못 받아도, 녹음을 못 받아도 막히지 않고 끝까지 간다"
    for what in ('**/alone/print.webp', '**/alone/bb5.mp3'):
        p.g.unroute_all(); p.g.route(what, lambda r: r.abort()); at(p, 'a-first'); drag(p); t = time.time()
        while p.js('sil.c.step.row.id') == 'alone' and time.time() - t < 150:
            m, s = p.js('sil.st.mode'), now(p)
            if m == 'pull': drag(p) if s == 'a-first' else hold(p, {'a-town': 7, 'a-all': 2.2, 'a-low': 1.4}.get(s, 7))
            elif m == 'wait': s == 'a-gold' and p.g.screenshot(path=f'sil/test/out/s9-lack-{what[-4:]}.png'.replace('.webp', '')); time.sleep(.6); p.tap('#act')
            time.sleep(.25)
        assert p.js('sil.c.step.row.id') != 'alone', (what, now(p))
    p.errs[:] = [e for e in p.errs if 'ERR_FAILED' not in str(e) and 'Failed to load' not in str(e)]
def eaten(p):
    "빠르게 쓸고 난 바로 다음에 단추를 눌러도 삼키지 않는다"
    bad = []; w, h = p.size
    for id in ('a-town', 'a-all', 'a-solo', 'a-gold'):
        at(p, id); b = p.g.locator('#snd').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
        for dx, dy in ((-120, 8), (8, -200)):
            for gap in (.05, .2): p.js('void(__e.length=0)'); swipe(p, w * .5, h * .5, w * .5 + dx, h * .5 + dy); time.sleep(gap); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.25); 'snd' in p.js('__e.join()') or bad.append(f'{id} {dx},{dy} {gap}')
    assert not bad, f'삼킴 {bad}'

TOUCH = {'mode': 'touch'}; S = lambda k: {**TOUCH, 'size': SIZES[k]}
ALL = {'gone': (gone, TOUCH), 'town': (town, TOUCH), 'town390': (town, S(390)), 'latch': (latch, TOUCH), 'rest': (rest, S(390)), 'leave': (leave, TOUCH), 'solo': (solo, TOUCH), 'solo390': (solo, S(390)), 'brush': (brush, TOUCH), 'brush820': (brush, S(820)), 'cut': (cut, TOUCH), 'short0': (short, TOUCH), 'short1': (short, S(390)), 'twice0': (twice, TOUCH), 'twice1': (twice, S(390)), 'twice2': (twice, TOUCH), 'tap': (tap, TOUCH), 'jump0': (jump, TOUCH), 'jump1': (jump, TOUCH), 'jump2': (jump, TOUCH), 'jump3': (jump, TOUCH), 'back': (back, TOUCH), 'quiet': (quiet, TOUCH), 'tab': (tab, TOUCH), 'blink': (blink, {**TOUCH, 'init': WAKE}), 'turn': (turn, TOUCH), 'pupil': (pupil, {**KID, 'mode': 'touch'}), 'lighter': (lighter, TOUCH), 'lack': (lack, TOUCH), 'eaten': (eaten, {**TOUCH, 'init': LOG})}
def run(k):
    f, o = ALL[k]
    with sync_playwright() as play:
        p = T(play, **o); p.half = int(k[-1]) if k[-1] in '0123' and k[:-1] in ('short', 'twice', 'jump') else 0; p.shots = 'sil/test/out/s9'; t = time.time()
        try: f(p); return f'{"통과" if not p.errs else "오류"} {k}: {f.__doc__} {p.errs or ""} ({time.time() - t:.0f}초)'
        except Exception as e: return f'실패 {k}: {f.__doc__}\n     {type(e).__name__} {str(e)[:600]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); want = sys.argv[1].split(',') if len(sys.argv) > 1 else list(ALL); bad = 0; t = time.time()
    with ThreadPoolExecutor(4) as pool:
        for r in pool.map(run, want): print(r, flush=True); bad += not r.startswith('통과')
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
