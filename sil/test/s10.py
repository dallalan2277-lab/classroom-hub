"""[S10] '바람을 넣는 사람'의 손짓을 진짜 크롬에서 진짜 시각으로 해 봐요. 끝까지 지나가기는 walk.py --hash wind-maker, 화면 크기는 s10_size.py, 멈춘 그림은 s10_still.py.

  python sil/test/serve.py 8910, python test/mock_hub.py 8911     (먼저 켜 두기)
  SIL_BASE=http://localhost:8910 SIL_HUB=http://localhost:8911/ python sil/test/s10.py          모두
  ... python sil/test/s10.py play,spin                                                          고른 것만
"""
import sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3_fix import KID, LOG, SIZES, T, WAKE, press, swipe

PULLS = ('w-first', 'w-mute', 'w-pull', 'w-play', 'w-again', 'w-rest', 'w-turn')
PEEK = "import('/sil/js/scenes/wind-maker.js').then(m=>m.peek())"
def at(p, id, wait=.9): p.g.goto('about:blank'); p.open('wind-maker'); p.until("window.sil&&sil.all&&sil.c.step.id==='w-first'"); time.sleep(.5); p.js(f"sil.go(sil.U.findIndex(o=>o.id==='{id}'),true)"); p.until(f"sil.c.step.id==='{id}'&&sil.st.mode!=='auto'", 15, id); time.sleep(wait)
def now(p): return p.js('sil.c.step.id')
def past(p, id, t=12): p.until(f"sil.c.step.id!=='{id}'", t, f'{id} 다음으로')
def text(p): return p.say().replace('\n', ' ').replace('\u2060', '')
def tip(p): return p.js("(e=>getComputedStyle(e).opacity>.5?e.textContent:'')(document.querySelector('#tip'))")
def loud(p): return max(p.js("sil.c.S.level?sil.c.S.level():0") for _ in range(6))
def pipe(p, k): x, y = p.js(PEEK)['pipes'][k]; return x, y - 30
def tap(p, x, y, sec=.12): p.finger('down', x, y); time.sleep(sec); p.finger('up')
def tune(p): return p.js("import('/sil/js/scenes/wind-maker.js').then(m=>m.NOTES.slice(0,11).map(n=>[62,66,67,69,70,72,74].indexOf(n.m)))")
def drag(p, dx, dy, sec=.4, up=True):
    x, y = p.js('[sil.hand.x,sil.hand.y]'); w, h = p.size; p.finger('down', x, y)
    for i in range(1, 17): p.finger('move', min(w - 2, max(2, x + dx * i / 16)), min(h - 2, max(2, y + dy * i / 16))); time.sleep(sec / 16)
    if up: p.finger('up')

def first(p):
    "첫 걸음에서 어느 쪽으로 당기는지 글과 단추가 알려 주고, 반대로 당기면 넘어가지 않고, 오른쪽으로 당기면 오르간이 나온다"
    at(p, 'w-first'); w = p.js('sil.path()')['dx']; assert w > 40 and '오른쪽' in tip(p).replace('\u2060', '') and '오른쪽' in p.js("document.querySelector('#act').textContent"), (w, tip(p)); drag(p, -w * .7, 0); time.sleep(1.4); assert now(p) == 'w-first'; drag(p, w, 0); past(p, 'w-first'); time.sleep(1.2); q = p.js(PEEK); assert now(p) == 'w-mute' and q['one'] == 0 and q['dim']['org'] > .9, q
def mute(p):
    "종을 울리기 전에는 어느 관을 눌러도 소리가 없고, 왜 그런지 알려 준 뒤 종으로 넘어간다"
    at(p, 'w-mute'); tap(p, *pipe(p, 5), .5); lv = loud(p); time.sleep(.3); assert '소리가 나지 않아요' in text(p), text(p); assert p.js(PEEK)['p'] < .02; past(p, 'w-mute'); assert now(p) == 'w-pull'; time.sleep(.6); x, y = pipe(p, 2); tap(p, x, y); time.sleep(.5); assert now(p) == 'w-pull'
def play(p):
    "빛나는 관을 차례로 누르면 여섯째 음 뒤에 바람이 다해 소리가 끊기고, 종을 다시 울리면 남은 다섯 음을 마저 누를 수 있다"
    at(p, 'w-play'); L = tune(p)
    for n in range(6): tap(p, *pipe(p, L[n]), .4); time.sleep(.12); assert p.js(PEEK)['i'] == n + 1, (n, p.js(PEEK)['i']); n == 1 and (lambda lv: lv > .001 or (_ for _ in ()).throw(AssertionError(f'소리가 안 남 {lv}')))(loud(p))
    past(p, 'w-play'); time.sleep(.8); assert now(p) == 'w-again' and '끊겼어요' in text(p); time.sleep(1.2); p.finger('down', *pipe(p, 3)); time.sleep(1.7); lv = loud(p); p.finger('up'); assert lv < .008, lv; time.sleep(.3); p.shot('spent'); drag(p, 0, 90); past(p, 'w-again'); time.sleep(.5)
    for n in range(6, 11): tap(p, *pipe(p, L[n]), .4); time.sleep(.12)
    time.sleep(.4); assert '열한 음을 연주' in text(p), text(p); past(p, 'w-rest'); past(p, 'w-see'); assert now(p) == 'w-turn'
def other(p):
    "다른 관을 눌러도 그 관의 소리가 날 뿐 틀렸다고 하지 않고, 미끄러뜨리면 옆 관으로 옮겨 가고, 빈 곳을 누르면 아무 일도 없다"
    at(p, 'w-play'); L = tune(p); k = 6 if L[0] != 6 else 0; tap(p, *pipe(p, k), .4); assert p.js(PEEK)['i'] == 0; t = text(p); assert not any(w in t for w in ('틀', '아니', '잘못', '다시')), t; tap(p, p.size[0] * .5, 76, .2); assert p.js(PEEK)['i'] == 0 and p.js(PEEK)['live'] == 0
    a, b = pipe(p, k), pipe(p, L[0]); p.finger('down', *a); [(p.finger('move', a[0] + (b[0] - a[0]) * i / 12, a[1]), time.sleep(.03)) for i in range(1, 13)]; p.finger('up'); time.sleep(.5); assert p.js(PEEK)['i'] >= 1 and p.js(PEEK)['live'] == 0, p.js(PEEK)
def long(p):
    "한 음을 오래 누르고 있으면 바람이 먼저 다하고, 그래도 종을 울려 이어 갈 수 있다"
    at(p, 'w-play'); L = tune(p); p.finger('down', *pipe(p, L[0])); time.sleep(6.2); p.finger('up'); time.sleep(.6); assert now(p) == 'w-again', now(p); drag(p, 0, 90); past(p, 'w-again'); time.sleep(.5); i = p.js(PEEK)['i']; assert i == 1, i; tap(p, *pipe(p, L[1]), .4); time.sleep(.2); assert p.js(PEEK)['i'] == 2
def bell(p):
    "손잡이는 어느 쪽으로 당겨도, 톡 눌러도 종이 울리고, 아주 조금만 움직이면 되돌아온다"
    for dx, dy, ok in ((0, 90, 1), (-80, 30, 1), (0, -90, 1), (0, 0, 1), (0, 16, 0)):
        at(p, 'w-pull', .6); (drag(p, dx, dy, .3) if ok == 0 or dx or dy else tap(p, *p.js('[sil.hand.x,sil.hand.y]'), .08)); time.sleep(1); assert (p.js('sil.st.mode') == 'hold') == bool(ok), (dx, dy, p.js('sil.st.mode'))
        if ok: past(p, 'w-pull')
def elsewhere(p):
    "종을 울릴 차례에 관이나 빈 곳을 톡 누르거나 관을 누른 채 미끄러뜨려도 종이 울리지 않고, 관은 소리 없이 흔들리기만 하고, 손잡이를 당기면 이어진다"
    for id in ('w-pull', 'w-again'):
        at(p, id, 1.6); w, h = p.size
        for k in (0, 3, 6): tap(p, *pipe(p, k), .12); time.sleep(.5); assert p.js('sil.st.mode') == 'pull' and now(p) == id, (id, k, p.js('sil.st.mode'))
        p.finger('down', *pipe(p, 2)); time.sleep(1.7); lv = loud(p); p.finger('up'); time.sleep(.4); assert lv < .008 and p.js('sil.st.mode') == 'pull', (id, lv) # 누르는 순간의 나무 소리가 가라앉은 뒤
        a, b = pipe(p, 1), pipe(p, 5); p.finger('down', *a); [(p.finger('move', a[0] + (b[0] - a[0]) * i / 12, a[1]), time.sleep(.03)) for i in range(1, 13)]; assert p.js(PEEK)['live'] == 1; p.finger('up'); time.sleep(.6); assert p.js('sil.st.mode') == 'pull' and p.js(PEEK)['live'] == 0, (id, p.js(PEEK))
        for x, y in ((w * .5, 84), (w * .12, h * .4)): tap(p, x, y, .1); time.sleep(.6); assert p.js('sil.st.mode') == 'pull', (id, x, y)
        drag(p, 0, 90, .3); time.sleep(.3); assert p.js('sil.st.mode') == 'hold', id; past(p, id)
def nosound(p):
    "오르간 소리가 늦으면 받고 있다고, 못 받으면 못 받았다고 알려 주고, 그대로 이어 갈 수 있고, 다 받으면 원래 글로 돌아와 소리가 난다"
    slow = [True]; p.g.route('**/baroque/a/o8.*', lambda r: r.abort() if slow[0] else r.continue_()); at(p, 'w-play'); L = tune(p); tap(p, *pipe(p, L[0]), .4); p.until("document.querySelector('#say').innerText.includes('받지 못했어요')", 8, '못 받았다는 말'); assert p.js(PEEK)['i'] == 1; tap(p, *pipe(p, L[1]), .4); time.sleep(.2); assert p.js(PEEK)['i'] == 2; p.shot('lost')
    slow[0] = False; p.until("document.querySelector('#say').innerText.includes('빛나는 관을')&&!document.querySelector('#say').innerText.includes('받지')", 12, '원래 글'); x, y = pipe(p, L[2]); p.finger('down', x, y); time.sleep(.35); lv = loud(p); p.finger('up'); assert lv > .001, lv
    p.errs[:] = [e for e in p.errs if 'ERR_FAILED' not in str(e)]
def late(p):
    "소리가 오는 중에 누르고 있던 음은 소리가 오면 그때부터 울리고, 1초 넘게 걸리면 받고 있다고 알려 준다"
    p.g.add_init_script("{const f=window.fetch;window.fetch=async(u,o)=>{if(/baroque\\/a\\/o8/.test(u))while(!window.__go)await new Promise(r=>setTimeout(r,50));return f(u,o)}}"); at(p, 'w-play', .3); L = tune(p); p.finger('down', *pipe(p, L[0])); seen = ''; t = time.time()
    while time.time() - t < 3.6 and '받고 있어요' not in seen: seen = text(p); time.sleep(.1)
    assert '받고 있어요' in seen, seen; a = loud(p); p.js('window.__go=1'); t = time.time(); lv = 0
    while time.time() - t < 2.4 and lv < a * 2 + .1 and now(p) == 'w-play': lv = loud(p); time.sleep(.05)
    p.finger('up'); assert lv > a * 2 + .1, (a, lv, now(p)) # a: 바람 소리만 날 때
def resume(p):
    "그림 장치가 끊겼다 돌아와도 누르던 음에서 이어진다"
    at(p, 'w-play'); L = tune(p); [(tap(p, *pipe(p, L[n]), .35), time.sleep(.12)) for n in range(3)]; assert p.js(PEEK)['i'] == 3; p.blink(); time.sleep(1.2); assert now(p) == 'w-play' and p.js(PEEK)['i'] == 3, p.js(PEEK); [(tap(p, *pipe(p, L[n]), .35), time.sleep(.12)) for n in range(3, 6)]; past(p, 'w-play'); assert now(p) == 'w-again'
def spin(p):
    "오르간은 어느 쪽으로 당겨도 돌고, 조금만 돌리고 놓으면 앞모습으로 돌아오고, 절반쯤 돌리면 끝까지 돌아 풀무꾼이 나온다"
    at(p, 'w-turn'); w = min(p.size[0] * .5, 520); drag(p, w * .2, 0); time.sleep(2); assert now(p) == 'w-turn' and p.js(PEEK)['turn'] < .05; drag(p, -w * .6 if p.js('sil.hand.x') > w * .6 else w * .4, 0); past(p, 'w-turn'); p.until("sil.st.mode==='wait'"); assert now(p) == 'w-end'; time.sleep(.6); q = p.js("[...document.querySelectorAll('#wl span')].filter(e=>+getComputedStyle(e).opacity>.9).map(e=>e.textContent)"); assert '풀무꾼' in q and '작은 종' in q and len(q) == 4 and '풀무꾼이라고 해요' in text(p) and 'AI' not in text(p), (q, text(p)); p.shot('spin')
def cut(p):
    "누르거나 당기다가 다른 창으로 가거나 기기가 손가락을 빼앗아 가도 소리가 남거나 굳지 않고 이어서 할 수 있다"
    for how in ('blur', 'cancel'):
        for id in ('w-first', 'w-play', 'w-turn'):
            at(p, id, .6); q = p.js('sil.path()'); x, y = p.js('[sil.hand.x,sil.hand.y]'); p.finger('down', x, y); [(p.finger('move', x + q.get('dx', 0) * .25 * i / 8, y), time.sleep(.03)) for i in range(1, 9)]
            if how == 'blur': p.js("window.dispatchEvent(new Event('blur'))")
            else: p.cdp.send('Input.dispatchTouchEvent', {'type': 'touchCancel', 'touchPoints': []})
            time.sleep(1); assert not p.js('sil.st.held') and now(p) == id and (id == 'w-turn' or p.js(PEEK)['live'] == 0), f'{how} {id}: {now(p)} {p.js(PEEK)}'
            if how == 'blur': p.finger('up')
            time.sleep(.5); i = p.js(PEEK)['i']; p.pull(); time.sleep(.6); assert now(p) != id or p.js(PEEK)['i'] > i or p.js(PEEK)['turn'] > .5, (how, id)
def short(p):
    "큰 단추를 0.09, 0.3, 0.5, 0.8초 눌렀다 떼도, 스페이스를 짧게 눌러도 일곱 손짓이 모두 된다"
    bad = []
    for id in PULLS[p.half::3]:
        for ms in (90, 300, 500, 800, 'key'):
            at(p, id, .6); i = p.js(PEEK)['i']
            if ms == 'key': p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(.06); p.g.keyboard.up(' ')
            else: press(p, ms)
            t = time.time()
            while now(p) == id and p.js(PEEK)['i'] == i and time.time() - t < 7: time.sleep(.1)
            if now(p) == id and p.js(PEEK)['i'] == i: bad.append(f'{id} {ms}')
    assert not bad, f'안 됨: {bad}'
def twice(p):
    "'이어서'를 빠르게 두 번 눌러도 한 걸음만 넘어간다"
    bad = []
    for id, to in (('w-end', 'w-gold'), ('w-gold', 'w-thread')):
        for gap in (.06, .16, .3):
            at(p, id); p.until("sil.st.mode==='wait'"); time.sleep(.3); b = p.g.locator('#act').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
            for _ in range(2): p.finger('down', x, y); time.sleep(.04); p.finger('up'); time.sleep(gap)
            time.sleep(.5); now(p) == to or bad.append(f'{id} {gap}: {now(p)}')
    assert not bad, bad
def eaten(p):
    "빠르게 쓸고 난 바로 다음에 맨 위 단추를 눌러도 삼키지 않는다"
    bad = []; w, h = p.size
    for id in ('w-play', 'w-pull', 'w-turn', 'w-end'):
        at(p, id); b = p.g.locator('#snd').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
        for gap in (.05, .2): p.js('void(__e.length=0)'); swipe(p, w * .5, h * .5, w * .5 - 160, h * .5 + 8); time.sleep(gap); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.25); 'snd' in p.js('__e.join()') or bad.append(f'{id} {gap}')
    assert not bad, f'삼킴 {bad}'
def back(p):
    "'이전 장면'으로 한 걸음씩 되돌아가도 그 걸음의 무대가 서고, 다시 앞으로 갈 수 있다"
    at(p, 'w-thread'); n = 0
    while now(p) != 'w-first': b = now(p); p.tap('#back'); time.sleep(.8); n += 1; assert now(p) != b and n < 20, f'{b}에서 막힘'
    assert not p.errs, p.errs; p.pull(); past(p, 'w-first')
def quiet(p):
    "오르간 뒤의 멜로디는 저 혼자 되풀이하다가, 다른 자리로 가거나 자리를 비우면 멎고, 돌아와 만지면 이어진다"
    at(p, 'w-turn'); drag(p, -300, 0); p.until("sil.c.step.id==='w-end'&&sil.st.mode==='wait'"); time.sleep(3); lv = loud(p); assert lv > .001, f'멜로디가 안 남 {lv}'; p.js("document.dispatchEvent(new CustomEvent('classroom:away'))"); time.sleep(2.8); a = p.js(PEEK); lv = loud(p); assert lv < .004 and a['away'], (lv, a); tap(p, p.size[0] * .5, p.size[1] * .4); time.sleep(2.4); b = p.js(PEEK); assert not b['away'] and b['song'] >= 0, b
    p.js("sil.open('open')"); time.sleep(2.2); lv = loud(p); assert lv < .004, f'떠난 뒤에도 소리가 남 {lv}'
def rest(p):
    "아무것도 안 하고 한참 두면 소리도 그리기도 쉬고, 만지면 이어진다"
    for id, sec in (('w-play', 38), ('w-rest', 38), ('w-end', 80)):
        at(p, id); time.sleep(sec); n = p.js("new Promise(z=>{const o=sil.c.step,d=o.draw;let n=0;o.draw=function(...a){n++;return d.apply(this,a)};setTimeout(()=>{o.draw=d;z(n)},1500)})"); assert n < 3, f'{id}: 기다리는 동안 1.5초에 {n}번 그림'; assert loud(p) < .004
    tap(p, p.size[0] * .5, p.size[1] * .4); time.sleep(3); q = p.js(PEEK); assert not q['away'] and q['song'] >= 0, q
def blink(p):
    "그림 장치가 끊겼다 돌아와도 그 걸음에서 판화까지 이어진다"
    for id in ('w-play', 'w-turn', 'w-end', 'w-gold'):
        at(p, id); p.blink(); time.sleep(1.2); q = p.js(PEEK); assert now(p) == id and p.js('!!sil.world&&!sil.c.still') and q['ok'] == 1 and q['n'] > 100, f'{id} → {now(p)} {q}'; g = p.js("sil.world.gl.getError()"); assert g == 0, g
def lighter(p):
    "화면이 느려져 실을 줄여도(2800 → 1700 → 1000) 그 걸음 그대로 이어지고, 실이 모자라지 않는다"
    for n in (0, 1, 2):
        p.url = p.url.split('&light')[0] + f'&light={n}'
        for id in ('w-play', 'w-turn', 'w-gold'): at(p, id); q = p.js(PEEK); assert p.js('sil.world.N') == (2800, 1700, 1000)[n] and q['lite'] == n and q['n'] <= q['cap'], (id, q); p.shot(f'light{n}-{id}')
        assert not p.errs, p.errs
def pull(p): # 오르간이 저절로 마저 돌아 다음 걸음으로 넘어가는 사이에 잡으면 당길 것이 없어요. 그때는 손을 떼고 다시 봐요
    try: p.pull()
    except KeyError: p.finger('up')
def noprint(p):
    "판화 그림을 못 받아도 실로만 그려진 채 끝까지 간다"
    p.g.route('**/wind/print.webp', lambda r: r.abort()); p.g.goto('about:blank'); p.open('wind-maker'); p.until("sil.all&&sil.st.mode==='pull'"); t = time.time()
    while now(p) != 'w-thread' and time.time() - t < 80:
        if p.js('sil.st.mode') in ('pull', 'wait'): pull(p)
        time.sleep(.2)
    assert now(p) == 'w-thread', now(p); p.errs[:] = [e for e in p.errs if 'ERR_FAILED' not in str(e)]
def pupil(p):
    "학생으로 앞 활동에서 이 장면을 지나 푸가까지 간다. 점수와 저장 이름은 그대로이고, 문의 글이 이어진다"
    p.open('fugue'); p.login(); p.js("sil.go(sil.U.findIndex(o=>o.id==='w-first'),true)"); time.sleep(.8); k = sorted(p.js("Object.keys(localStorage)")); r = p.rec(); t0 = time.time(); seen = []
    while now(p) != 'fugue' and time.time() - t0 < 110:
        if p.js('sil.st.mode') in ('pull', 'wait'): seen.append(now(p)); pull(p)
        time.sleep(.2)
    assert now(p) == 'fugue', f'{now(p)} {seen}'; time.sleep(1.2); p.shot('gate'); print('     푸가의 문:', text(p), '| 지난 시간', round(time.time() - t0), '초'); a = p.rec(); ks = ('ear', 'note', 'sent', 'digits'); assert {k: a.get(k) for k in ks} == {k: (r or {}).get(k) for k in ks} and 'wind-maker' in a['done'], (r, a); assert set(p.js("Object.keys(localStorage)")) - set(k) <= {'sil-v1'}, p.js("Object.keys(localStorage)")

TOUCH = {'mode': 'touch'}; S390 = {**TOUCH, 'size': SIZES[390]}
ALL = {'first': (first, TOUCH), 'first390': (first, S390), 'mute': (mute, TOUCH), 'play': (play, TOUCH), 'play390': (play, S390), 'play320': (play, {**TOUCH, 'size': (320, 568)}), 'other': (other, TOUCH), 'other390': (other, S390), 'long': (long, TOUCH), 'bell': (bell, TOUCH), 'bell390': (bell, S390), 'elsewhere': (elsewhere, TOUCH), 'elsewhere390': (elsewhere, S390), 'elsewhere820': (elsewhere, {**TOUCH, 'size': (820, 1180)}), 'nosound': (nosound, TOUCH), 'late': (late, TOUCH), 'resume': (resume, {'init': WAKE}), 'spin': (spin, TOUCH), 'spin390': (spin, S390), 'cut': (cut, TOUCH),
       'short0': (short, TOUCH), 'short1': (short, TOUCH), 'short2': (short, TOUCH), 'twice': (twice, TOUCH), 'eaten': (eaten, {**TOUCH, 'init': LOG}), 'back': (back, {}), 'quiet': (quiet, TOUCH), 'rest': (rest, TOUCH), 'blink': (blink, {'init': WAKE}), 'lighter': (lighter, TOUCH), 'noprint': (noprint, TOUCH), 'pupil': (pupil, {**KID, **TOUCH})}
def run(k):
    f, o = ALL[k]; time.sleep(1.2 * (list(ALL).index(k) % 4))
    with sync_playwright() as play:
        p = T(play, **o); p.half = int(k[-1]) if k.startswith('short') else 0; p.shots = 'sil/test/out/s10'; t = time.time()
        try: f(p); return f'{"통과" if not p.errs else "오류"} {k}: {f.__doc__} {p.errs or ""} ({time.time() - t:.0f}초)'
        except Exception as e: return f'실패 {k}: {f.__doc__}\n     {type(e).__name__} {str(e)[:500]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); want = sys.argv[1].split(',') if len(sys.argv) > 1 else list(ALL); bad = 0
    with ThreadPoolExecutor(4) as pool:
        for r in pool.map(run, want): print(r, flush=True); bad += not r.startswith('통과')
    sys.exit(1 if bad else 0)
