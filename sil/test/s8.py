"""[S8] '건너간 악보'의 손짓을 진짜 크롬에서 진짜 시각으로 해 봐요. 끝까지 지나가기는 walk.py --hash crossing, 실의 수는 s8_count.mjs, 멈춘 그림은 s8_still.py, 악보와 소리 크기는 s8_sound.py.

  python sil/test/serve.py 8870, python test/mock_hub.py 8871     (먼저 켜 두기)
  SIL_BASE=http://localhost:8870 SIL_HUB=http://localhost:8871/ python sil/test/s8.py          모두
  ... python sil/test/s8.py hang,swap                                                          고른 것만
"""
import itertools, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3_fix import KID, LOG, SIZES, T, WAKE, press, swipe
from s3_hub import BLUR, SHOW

STEPS = ('x-first', 'x-pull', 'x-listen', 'x-hang', 'x-all', 'x-glory', 'x-two', 'x-buy', 'x-thread')
def at(p, id, wait=.9): p.g.goto('about:blank'); p.open(id); p.until(f"sil.all&&sil.c.step.id==='{id}'&&sil.st.mode!=='auto'", 25); time.sleep(wait)
def now(p): return p.js('sil.c.step.id')
def past(p, id, t=6): p.until(f"sil.c.step.id!=='{id}'", t, f'{id} 다음으로')
def text(p): return p.say().replace('\n', ' ').replace('\u2060', '')
def act(p): return p.js("document.querySelector('#act').textContent")
def spot(p): return p.js("({x:sil.hand.x,y:sil.hand.y,...sil.path()})")
def level(p, n=6): return max(p.js("sil.c.S.level?sil.c.S.level():-1") for _ in range(n))
def loud(p, sec=2.2):
    "한순간이 아니라 sec초 동안의 평균 크기. 음 사이의 조용한 순간에 재어 흔들리지 않게"
    return p.js("(async()=>{const S=sil.c.S,t=performance.now();let s=0,n=0;while(performance.now()-t<%d){s+=S.level()**2;n++;await new Promise(r=>setTimeout(r,20))}return Math.sqrt(s/n)})()" % (sec * 1000))
def drag(p, k=1, up=True, sec=.5):
    "매듭을 잡고 알려 준 길의 k만큼 끌어요"
    q = spot(p); go(p, q['x'], q['y'], q['x'] + q['dx'] * k, q['y'] + q['dy'] * k, up, sec); return q
def go(p, x, y, x1, y1, up=True, sec=.5, n=20):
    w, h = p.size; p.finger('down', x, y)
    for i in range(1, n + 1): p.finger('move', min(w - 2, max(2, x + (x1 - x) * i / n)), min(h - 2, max(2, y + (y1 - y) * i / n))); time.sleep(sec / n)
    if up: p.finger('up')
def ends(p):
    "이름표가 붙은 자리로 실 끝과 걸 자리를 찾아요: 이름 → 화면의 점"
    return p.js("""import('/sil/js/scenes/crossing-stage.js').then((m)=>{const s=(P)=>{const v=sil.world.spot(P);return [v[0]*innerWidth,v[1]*innerHeight]};return {r:s(m.hook('r')),l:s(m.hook('l')),f:s(m.hook('f')),'멜로디':s(m.rest(1)),'잔물결':s(m.rest(0)),'되풀이':s(m.rest(2))}})""")
NAME = {'r': '오른손', 'l': '왼손', 'f': '발'}; LINE = ('멜로디', '잔물결', '되풀이')
def tags(p): return p.js("[...document.querySelectorAll('#xl span')].filter(e=>+e.style.opacity>0).map(e=>e.textContent)")
def put(p, a, b, sec=.45): e = ends(p); go(p, *e[a], *e[b], sec=sec); time.sleep(.55)

def gather(p):
    "세 가닥을 조금 당겼다 놓으면 돌아오고, 끝까지 당기면 손을 떼기 전에도 음악이 울리며 넘어간다"
    at(p, 'x-pull'); drag(p, .3); time.sleep(1); assert now(p) == 'x-pull' and p.js('sil.st.p') < .05, p.js('sil.st.p'); drag(p, 1.05, up=False); p.until("sil.c.step.id==='x-listen'", 2, '듣기'); time.sleep(1.6); assert level(p) > .002, f'소리가 안 남 {level(p)}'; p.finger('up'); time.sleep(.3); assert now(p) == 'x-listen' and set(LINE) == set(tags(p)), tags(p)
def flick(p):
    "빠르게(0.1초) 당겨도, 조금 비껴 당겨도 넘어간다. 첫 실은 모든 장면이 함께 쓰는 당기기라 0.25초"
    for id, sec in (('x-first', .25), ('x-pull', .1), ('x-all', .1)):
        for off in (0, .05, -.05): at(p, id, .6); q = spot(p); L = abs(q['dx']) + abs(q['dy']); go(p, q['x'], q['y'], q['x'] + q['dx'] * 1.05 + off * L, q['y'] + q['dy'] * 1.05 + off * L, sec=sec, n=6); past(p, id, 4)
def hang(p):
    "실 끝을 하나씩 끌어 건다. 여섯 가지로 걸어도 모두 되고, 바흐와 다르면 '바흐처럼 걸기', 같으면 '이어서'가 나온다"
    for seats in list(itertools.permutations('rlf'))[p.half::2]:
        at(p, 'x-hang', .7)
        for n, (a, b) in enumerate(zip(LINE, seats)):
            put(p, a, b); s = text(p); assert (NAME[b] in s) if n < 2 else '한 사람이 맡았어요' in s, f'{a}→{b}: {s}'
        want = '이어서' if seats == ('r', 'l', 'f') else '바흐처럼 걸기'; assert act(p) == want and sorted(tags(p)) == sorted(f'{NAME[b]} · {a}' for a, b in zip(LINE, seats)), (seats, act(p), tags(p))
        time.sleep(.5); p.tap('#act')
        if want != '이어서': time.sleep(.5); assert '바흐는 이렇게 맡겼어요' in text(p) and now(p) == 'x-hang' and act(p) == '이어서', (text(p), act(p)); time.sleep(.6); p.tap('#act')
        past(p, 'x-hang', 2); assert now(p) == 'x-all', now(p)
def swap(p):
    "이미 걸린 자리에 걸면 자리를 바꾸거나 먼저 건 실이 풀리고, 걸린 실을 빈 곳에 놓으면 풀린다. 자리가 아닌 곳에 놓으면 제자리로 돌아온다"
    at(p, 'x-hang'); e = ends(p); go(p, *e['멜로디'], e['멜로디'][0] + 90, e['멜로디'][1] + 10); time.sleep(.9); assert '모두 맡아요' in text(p) and not any('·' in t for t in tags(p)), text(p); put(p, '멜로디', 'r'); put(p, '잔물결', 'r'); assert '먼저 건 실은 풀렸어요' in text(p) and '멜로디' in tags(p) and '오른손 · 잔물결' in tags(p), (text(p), tags(p))
    e = ends(p); go(p, *e['r'], *e['f']); time.sleep(.5); assert '발 · 잔물결' in tags(p) and '더 낮은 소리' in text(p), (tags(p), text(p)); go(p, *e['f'], e['f'][0] - 190, e['f'][1] - 60); time.sleep(.6); assert '풀렸어요' in text(p) and '잔물결' in tags(p), (tags(p), text(p))
    put(p, '멜로디', 'r'); put(p, '잔물결', 'l'); put(p, '되풀이', 'f'); assert act(p) == '이어서', act(p); time.sleep(.5); e = ends(p); go(p, *e['r'], *e['l']); time.sleep(.5); assert act(p) == '바흐처럼 걸기' and '왼손 · 멜로디' in tags(p) and '오른손 · 잔물결' in tags(p), (act(p), tags(p)); e = ends(p); go(p, *e['f'], e['f'][0] - 200, e['f'][1] - 60); time.sleep(.6); assert act(p) == '옮겨 걸기' and '한 가닥' in p.js("document.querySelector('#tip').textContent"), (act(p), text(p)); put(p, '되풀이', 'f'); assert act(p) == '바흐처럼 걸기', act(p)
def poke(p):
    "실 끝이나 걸린 자리를 움직이지 않고 톡 눌러도 풀리거나 넘어가지 않는다"
    at(p, 'x-hang'); put(p, '멜로디', 'r'); e = ends(p)
    for k in ('r', '잔물결', 'f'): p.finger('down', *e[k]); time.sleep(.07); p.finger('up'); time.sleep(.5); assert '오른손 · 멜로디' in tags(p) and now(p) == 'x-hang' and sum('·' in t for t in tags(p)) == 1, (k, tags(p))
def cut(p):
    "잡고 있다가 다른 창으로 가거나 기기가 손가락을 빼앗아 가면, 놓은 것으로 치지 않는다"
    for how in ('blur', 'cancel'):
        for id in ('x-pull', 'x-hang', 'x-all'):
            at(p, id, .6); drag(p, .8 if id != 'x-hang' else 1, up=False); time.sleep(.2); assert now(p) == id
            if how == 'blur': p.js("window.dispatchEvent(new Event('blur'))")
            else: p.cdp.send('Input.dispatchTouchEvent', {'type': 'touchCancel', 'touchPoints': []})
            time.sleep(1); assert now(p) == id and not p.js('sil.st.held'), f'{how} {id}: {now(p)}'; assert not any('·' in t for t in tags(p)) , f'{how}: {tags(p)}'
            if how == 'blur': p.finger('up'); time.sleep(.3); assert now(p) == id, '뗀 뒤 넘어감'
            drag(p, 1.05); time.sleep(.5); assert any('·' in t for t in tags(p)) if id == 'x-hang' else now(p) != id, f'{how} {id} 다시'
def short(p):
    "큰 단추를 0.09, 0.3, 0.5, 0.8초 눌렀다 떼도, 스페이스를 0.5초 눌러도 네 손짓이 모두 끝까지 간다"
    bad = []
    for id in ('x-first', 'x-pull', 'x-hang', 'x-all')[p.half::2]:
        for ms in (90, 300, 500, 800, 'key'):
            at(p, id, .6)
            for n in range(3 if id == 'x-hang' else 1):
                if ms == 'key': p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(.5); p.g.keyboard.up(' ')
                else: press(p, ms)
                if id == 'x-hang': time.sleep(1.1); sum('·' in t for t in tags(p)) == n + 1 or bad.append(f'{id} {ms} {n + 1}번째 {tags(p)}')
            if id == 'x-hang': time.sleep(.6); p.tap('#act') # 셋이 다 걸리고 0.9초 안의 손가락 누름은 일부러 넘기지 않아요(burst). 그보다 뒤에 눌러요
            try: p.g.wait_for_function(f"sil.c.step.id!=='{id}'", timeout=6000)
            except Exception: bad.append(f'{id} {ms} (p {p.js("sil.st.p")})')
    assert not bad, f'되돌아감: {bad}'
def burst(p):
    "단추를 0.15~0.7초 사이로 잇달아 톡톡 눌러도 다 걸린 뒤의 새 글을 못 본 채 넘어가지 않는다"
    bad = []
    for gap in (.15, .3, .5, .7):
        at(p, 'x-hang', .6); b = p.g.locator('#act').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2; t = time.time(); k = 0
        while sum('·' in t for t in tags(p)) < 3 and k < 30: p.finger('down', x, y); time.sleep(.04); p.finger('up'); k += 1; time.sleep(max(0, t + gap * k - time.time()))
        t = time.time(); p.finger('down', x, y); time.sleep(.04); p.finger('up'); time.sleep(.35); now(p) == 'x-hang' or bad.append(f'{gap}: {now(p)} ({k}번)')
    assert not bad, bad
def twice(p):
    "'이어서'를 0.15~0.9초 사이로 두 번 톡 눌러도 앞으로 되돌아가지 않고, 새 글을 건너뛰지도 않는다"
    bad = []
    for id in ('x-listen', 'x-glory', 'x-two', 'x-buy')[p.half:][:1]:
        for gap in (.15, .3, .5, .7, .9):
            at(p, id, .1); p.until("sil.st.mode==='wait'&&!document.querySelector('#act').hidden", 12, id); time.sleep(.5); i = p.js('sil.st.i'); b = p.g.locator('#act').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2; t = time.time()
            for k in range(2): p.finger('down', x, y); time.sleep(.04); p.finger('up'); time.sleep(max(0, t + gap - time.time())) if not k else None
            time.sleep(.5); j = p.js('sil.st.i'); j == i + 1 or bad.append(f'{id} {gap}초 → {now(p)}({j - i:+d})')
    assert not bad, bad
def tap(p):
    "느린 기기(계산을 6, 14배 늦춘 흉내)에서 이 장면을 열고 처음 톡 누른 것이 되돌아가지 않는다"
    bad = []
    for slow in (6, 14):
        p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1}); at(p, 'x-first'); press(p, 90, slow)
        try: p.g.wait_for_function("sil.c.step.id!=='x-first'", timeout=9000)
        except Exception: bad.append(slow)
    p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1}); assert not bad, bad
def every(p):
    "모두의 실을 조금 당겼다 놓으면 돌아오고, 끝까지 당기면 다음 마디에서 큰 소리로 바뀌고 글이 바뀐다"
    at(p, 'x-all'); drag(p, .35); time.sleep(1.8); a = loud(p); assert now(p) == 'x-all' and p.js('sil.st.p') < .05, p.js('sil.st.p'); drag(p, 1.05); p.until("sil.c.step.id==='x-glory'", 3); p.until("document.querySelector('#say').innerText.includes('큰 소리를 내요')", 5, '모두의 글'); time.sleep(.6); b = loud(p); print(f'     소리 크기: 세 가닥 {a:.4f}, 모두 {b:.4f}'); assert b > a > .001, (a, b); p.until("sil.st.mode==='wait'", 10); assert act(p) == '이어서'
def back(p):
    "'이전 장면'으로 한 걸음씩 되돌아가도 그 걸음의 무대가 서고, 다시 앞으로 갈 수 있다"
    at(p, 'x-buy'); n = 0
    while now(p) != 'x-first': b = now(p); p.tap('#back'); time.sleep(.7); n += 1; assert now(p) != b and n < 20, f'{b}에서 막힘'
    assert not p.errs and not tags(p), (p.errs, tags(p)); p.pull(); past(p, 'x-first')
def quiet(p):
    "소리가 나는 걸음에서 다른 자리로 가거나 자리를 비우면 멎는다. 돌아와 실을 걸면 다시 울린다"
    at(p, 'x-pull'); drag(p, 1.05); p.until("sil.c.step.id==='x-listen'"); time.sleep(1.5); a = level(p); p.js("sil.open('air')"); time.sleep(1.6); b = level(p); assert a > .002 > b * 2 and not tags(p), ('떠남', a, b, tags(p))
    at(p, 'x-hang'); put(p, '멜로디', 'r'); time.sleep(1.2); a = level(p); p.js("window.dispatchEvent(new CustomEvent('classroom:away'));document.dispatchEvent(new CustomEvent('classroom:away'))"); time.sleep(1.8); b = level(p); assert a > .001 and b < a * .01, ('자리 비움', a, b); put(p, '잔물결', 'l'); time.sleep(1.5); c = level(p); assert c > .001 and len(tags(p)) >= 3, ('다시', c, tags(p))
def tape(p):
    "녹음을 끝까지 들으면(16초쯤) 저절로 다음으로 가고, '이어서'를 누르면 바로 간다"
    at(p, 'x-pull'); drag(p, 1.05); t = time.time(); p.until("sil.c.step.id==='x-hang'", 25, '저절로 다음'); s = time.time() - t; assert 14 < s < 21, s; at(p, 'x-pull'); drag(p, 1.05); p.until("sil.c.step.id==='x-listen'&&sil.st.mode==='wait'", 9); time.sleep(1); p.tap('#act'); p.until("sil.c.step.id==='x-hang'", 1); time.sleep(.6); assert level(p) < .004, level(p)
def late(p):
    "녹음이 20초 넘게 늦으면 조용한 채로 지나가지 않고, 받고 있다고 알리며 기다렸다가 처음부터 들려준다. 기다리는 동안 '이어서'로 먼저 갈 수 있다"
    held = []; wait = lambda: p.g.route('**/crossing/vb.mp3', lambda r: held.append(r)); wait(); at(p, 'x-pull'); drag(p, 1.05); p.until("sil.c.step.id==='x-listen'", 3); t = time.time(); p.until("document.querySelector('#say').innerText.includes('받고 있어요')&&sil.st.mode==='wait'&&!document.querySelector('#act').hidden", 3, '기다린다는 글과 단추'); assert act(p) == '이어서' and set(tags(p)) == set(LINE), (act(p), tags(p))
    p.g.wait_for_timeout(22000); assert now(p) == 'x-listen' and '받고 있어요' in text(p) and level(p) < .002, ('22초 뒤', now(p), text(p), level(p)); p.g.unroute('**/crossing/vb.mp3')
    for r in held:
        try: r.continue_()
        except Exception: pass # 20초가 지나 화면이 먼저 그만둔 것
    p.until("document.querySelector('#say').innerText.includes('다른 일을 하고')", 12, '받은 뒤의 글'); t = time.time(); time.sleep(1.2); assert loud(p, 1.5) > .002, '받은 뒤 소리'; p.until("sil.c.step.id==='x-hang'", 20, '끝까지 들은 뒤 다음'); s = time.time() - t; assert 14 < s < 19, ('처음부터 들려줌', s)
    held.clear(); wait(); at(p, 'x-pull'); drag(p, 1.05); p.until("document.querySelector('#say').innerText.includes('받고 있어요')&&sil.st.mode==='wait'", 4); time.sleep(1); p.tap('#act'); p.until("sil.c.step.id==='x-hang'", 1, "기다리다 '이어서'"); time.sleep(.6); put(p, '멜로디', 'r'); time.sleep(1); assert loud(p, 1) > .001, '오르간은 울림'
    at(p, 'x-pull'); p.tap('#snd'); time.sleep(.4); drag(p, 1.05); p.until("sil.c.step.id==='x-listen'", 3); time.sleep(2.5); assert '받고 있어요' not in text(p), '소리를 끈 기기는 기다리지 않음'; p.tap('#snd'); p.until("document.querySelector('#say').innerText.includes('받고 있어요')", 3, '다시 켜면 기다림'); p.errs[:] = [e for e in p.errs if 'ERR_' not in e]
def again(p):
    "학생이 녹음을 듣다가 자리를 비우면 멎고, 돌아와 경고를 닫아도 저절로 울리지 않는다. 큰 단추가 '다시 듣기'가 되고, 누르면 처음부터 울린다"
    p.open('air'); p.login(); p.until('sil.all', 25); p.js("sil.open('x-pull')"); p.until("sil.c.step.id==='x-pull'&&sil.st.mode==='pull'", 20); time.sleep(.9); drag(p, 1.05); p.until("sil.c.step.id==='x-listen'", 3); time.sleep(2); assert loud(p, 1) > .002, '비우기 전 소리'
    p.js(BLUR); time.sleep(3.6); assert level(p) < .002 and p.g.locator('.cr-warn').count() == 1, ('비운 동안', level(p)); p.js(SHOW); p.g.click('.cr-warn button'); time.sleep(1.5); assert p.g.locator('.cr-veil').count() == 0 and loud(p, 1) < .001 and now(p) == 'x-listen', '저절로 울리지 않음'
    p.until("sil.st.mode==='wait'&&document.querySelector('#act').textContent==='다시 듣기'", 6, '다시 듣기'); time.sleep(1); p.tap('#act'); time.sleep(1.2); assert now(p) == 'x-listen' and act(p) == '이어서' and loud(p, 1.2) > .002, (now(p), act(p)); p.tap('#act'); p.until("sil.c.step.id==='x-hang'", 1)
def still(p):
    "'움직임 줄이기'에서는 '이어서'와 함께 '모두가 함께 연주하던 대목'이라는 글이 바로 나온다"
    at(p, 'x-all', .5); p.pull(); p.until("sil.c.step.id==='x-glory'", 4); time.sleep(.45); assert '큰 소리를 내요' in text(p), text(p); p.until("sil.st.mode==='wait'", 3); assert '큰 소리를 내요' in text(p)
def blink(p):
    "무대가 보이는 중에 그림 장치가 끊겼다 돌아와도 그 걸음에서 이어진다"
    for id in ('x-pull', 'x-hang', 'x-buy'):
        at(p, id); p.blink(); time.sleep(1); assert now(p) == id and p.js('!!sil.world&&!sil.c.still'), f'{id} → {now(p)}'; g = p.js("sil.world.gl.getError()"); assert g == 0, g
    p.tap('#act'); past(p, 'x-buy')
def turn(p):
    "가운데에서 기기를 돌려도(가로와 세로) 실 끝과 자리가 맞게 옮겨 가고 이어서 할 수 있다"
    at(p, 'x-hang'); put(p, '멜로디', 'r')
    for size in ((820, 1180), (1180, 820)): p.g.set_viewport_size({'width': size[0], 'height': size[1]}); p.size = size; time.sleep(1.2); put(p, '잔물결' if size[0] < size[1] else '되풀이', 'l' if size[0] < size[1] else 'f'); assert not p.errs, p.errs
    assert act(p) == '이어서', (act(p), tags(p)); time.sleep(.6); p.tap('#act'); past(p, 'x-hang', 2)
def pupil(p):
    "학생으로 '모두'(tutti)에서 이 장면을 지나 '넷'(four)까지 간다. 점수와 저장 이름은 그대로이고, 앞뒤의 글이 이어진다"
    p.open('air'); p.login(); p.js("sil.open('crossing')"); p.until("sil.c.step.id==='x-first'&&sil.st.mode==='pull'", 20, 'x-first'); L = p.js("import('/sil/js/order.js').then(m=>m.ORDER.filter(r=>r.kind!=='scene'||r.file).map(r=>r.id))"); k = L.index('crossing'); a, b = L[k - 1], L[k + 1]; time.sleep(.8); keys = sorted(p.js("Object.keys(localStorage)")); r = p.rec(); t0 = time.time(); seen = []
    while p.js('sil.c.step.row.id') == 'crossing' and time.time() - t0 < 120:
        if p.js('sil.st.mode') in ('pull', 'wait'): seen.append(now(p)); p.pull() if p.js('sil.st.mode') == 'pull' else p.tap('#act')
        time.sleep(.25)
    assert p.js('sil.c.step.row.id') == b, f'{now(p)} {seen}'; time.sleep(1); print(f'     앞 {a}, 뒤 {b}의 문:', text(p), '| 지난 시간', round(time.time() - t0), '초'); n = p.rec(); same = ('ear', 'note', 'sent', 'digits'); assert {x: n.get(x) for x in same} == {x: (r or {}).get(x) for x in same} and n['done'] == {'crossing': 1}, (r, n); assert set(p.js("Object.keys(localStorage)")) - set(keys) <= {'sil-v1'}, p.js("Object.keys(localStorage)")
def gone(p):
    "순서 파일에서 이 장면의 file을 빼면 장면만 사라지고, '모두' 다음에 바로 '넷'이 온다. 넣으면 '모두' → 이 장면 → '넷'이다"
    from walk import SIL
    raw = (SIL / 'js/order.js').read_text('utf8'); rows = "[...new Set(sil.U.map((o)=>o.row.id))].filter((r)=>['tutti','crossing','four'].includes(r)).join()"
    for text, want in ((raw, 'tutti,crossing,four'), (raw.replace("file: 'crossing', ", ''), 'tutti,four')):
        p.g.unroute_all(); p.g.route('**/js/order.js', lambda r, _, text=text: r.fulfill(body=text, content_type='text/javascript; charset=utf-8')); p.g.goto('about:blank'); p.open('four'); p.until("sil.all&&sil.c.step.id==='four'", 25); time.sleep(.5); got = p.js(rows); assert got == want and not p.errs, (got, p.errs)
def lighter(p):
    "화면이 느려져 실을 줄여도(2800 → 1700 → 1000) 그 걸음 그대로 이어진다"
    for n in (0, 1, 2): p.url = p.url.split('&light')[0] + f'&light={n}'; at(p, 'x-hang'); assert p.js('sil.world.N') == (2800, 1700, 1000)[n]; put(p, '멜로디', 'r'); assert '오른손 · 멜로디' in tags(p) and not p.errs, (tags(p), p.errs)
    p.url = p.url.split('&light')[0] + '&light=2'; at(p, 'x-pull'); drag(p, 1.05); past(p, 'x-pull', 2); time.sleep(1.5); assert not p.errs, p.errs
def eaten(p):
    "빠르게 쓸고 난 바로 다음에 단추를 눌러도 삼키지 않는다"
    bad = []; w, h = p.size
    for id in ('x-pull', 'x-hang', 'x-all', 'x-buy'):
        at(p, id); b = p.g.locator('#snd').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
        for dx, dy in ((-120, 8), (8, -200)):
            for gap in (.05, .2): p.js('void(__e.length=0)'); swipe(p, w * .5, h * .5, w * .5 + dx, h * .5 + dy); time.sleep(gap); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.25); 'snd' in p.js('__e.join()') or bad.append(f'{id} {dx},{dy} {gap}')
    assert not bad, f'삼킴 {bad}'

def paper(p):
    "악보가 있어야 할 자리에서 종이만큼 밝은 점의 몫"
    import io
    from PIL import Image
    x, y = p.js("(()=>{const s=sil.world.spot([0,1.17,.35]);return [s[0]*innerWidth,s[1]*innerHeight]})()"); im = Image.open(io.BytesIO(p.g.screenshot())).convert('L').crop((int(x - 45), int(y - 18), int(x + 45), int(y + 18))); return sum(im.histogram()[130:]) / (im.width * im.height)
def sheet(p):
    "옛 악보가 비발디와 바흐 사이에 올라와 있고, 끝에서는 내려간다. 앞뒤로 오가고, 그림 장치가 끊기고, 가장 가벼운 화면이어도 같다. 악보 그림을 못 받아도 막히지 않는다"
    on = lambda t: (lambda v: v > .4 or (_ for _ in ()).throw(AssertionError(f'{t}: 악보가 안 보임 {v:.2f}')))(paper(p)); off = lambda t: (lambda v: v < .1 or (_ for _ in ()).throw(AssertionError(f'{t}: 악보가 남음 {v:.2f}')))(paper(p))
    at(p, 'x-glory'); time.sleep(.5); p.tap('#act'); p.until("sil.c.step.id==='x-two'&&sil.st.mode==='wait'", 9); time.sleep(1.2); on('x-two'); p.tap('#act'); p.until("sil.c.step.id==='x-buy'&&sil.st.mode==='wait'", 9); on('x-buy'); p.blink(); time.sleep(1.5); on('끊긴 뒤'); g = p.js('sil.world.gl.getError()'); assert g == 0, ('끊긴 뒤 그림 장치 오류', g); p.tap('#act'); p.until("sil.c.step.id==='x-thread'", 3); time.sleep(3); assert not p.js("import('/sil/js/scenes/crossing-print.js').then(m=>m.print.p)"), 'x-thread: 악보가 남음'
    at(p, 'x-buy'); on('바로 열기'); p.tap('#back'); time.sleep(1.2); assert now(p) == 'x-all' and not p.js("import('/sil/js/scenes/crossing-print.js').then(m=>m.print.p)") and not p.errs, (now(p), p.errs)
    u = p.url; p.url = u.split('&light')[0] + '&light=2'; at(p, 'x-buy'); on('가장 가벼운 화면'); p.url = u; assert not p.errs, p.errs
    p.g.route('**/print.webp', lambda r: r.abort()); at(p, 'x-two'); time.sleep(1.5); off('그림 없이'); p.tap('#act'); p.until("sil.c.step.id==='x-buy'&&sil.st.mode==='wait'", 9); p.tap('#act'); p.until("sil.c.step.row.id!=='crossing'||sil.st.mode==='wait'&&sil.c.step.id==='x-thread'", 12); p.errs[:] = [e for e in p.errs if 'ERR_FAILED' not in e]

TOUCH = {'mode': 'touch'}; S = lambda k: {**TOUCH, 'size': SIZES[k]}
ALL = {'gone': (gone, TOUCH), 'twice0': (twice, TOUCH), 'twice1': (twice, S(390)), 'twice2': (twice, TOUCH), 'twice3': (twice, S(390)), 'gather': (gather, TOUCH), 'gather390': (gather, S(390)), 'flick': (flick, TOUCH), 'flick390': (flick, S(390)), 'hang0': (hang, TOUCH), 'hang1': (hang, S(390)), 'swap': (swap, TOUCH), 'swap820': (swap, S(820)), 'poke': (poke, TOUCH), 'poke390': (poke, S(390)), 'cut': (cut, TOUCH), 'short0': (short, TOUCH), 'short1': (short, TOUCH), 'burst': (burst, TOUCH), 'tap': (tap, TOUCH), 'every': (every, TOUCH), 'every390': (every, S(390)), 'back': (back, {}), 'quiet': (quiet, TOUCH), 'tape': (tape, TOUCH), 'late': (late, TOUCH), 'again': (again, {**KID, **TOUCH}), 'still': (still, {'mode': 'calm'}), 'blink': (blink, {'init': WAKE}), 'turn': (turn, TOUCH), 'pupil': (pupil, {**KID, **TOUCH}), 'lighter': (lighter, TOUCH), 'sheet': (sheet, {**TOUCH, 'init': WAKE}), 'sheet390': (sheet, {**S(390), 'init': WAKE}), 'eaten': (eaten, {**TOUCH, 'init': LOG}), 'eaten390': (eaten, {**S(390), 'init': LOG})}
def run(k):
    f, o = ALL[k]
    with sync_playwright() as play:
        p = T(play, **o); p.half = int(k[-1]) if k[-1] in '0123' and k[:-1] in ('short', 'hang', 'twice') else 0; p.shots = 'sil/test/out/s8'; t = time.time()
        try: f(p); return f'{"통과" if not p.errs else "오류"} {k}: {f.__doc__} {p.errs or ""} ({time.time() - t:.0f}초)'
        except Exception as e: return f'실패 {k}: {f.__doc__}\n     {type(e).__name__} {str(e)[:600]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); want = sys.argv[1].split(',') if len(sys.argv) > 1 else list(ALL); bad = 0; t = time.time()
    with ThreadPoolExecutor(4) as pool:
        for r in pool.map(run, want): print(r, flush=True); bad += not r.startswith('통과')
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
