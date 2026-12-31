"""[S6] 비평에서 나온 두 가지를 진짜 크롬에서 해 봐요.

  이어받기  에어를 마치고 '무대를 바꾸는 줄'을 지나 디도의 문에 오면, 에어의 글과 매듭이 다시 나오던 것(gate.js의 handed)
  두 번 톡  '이어서'를 빠르게 두 번 누르면 앞으로 되돌아가거나 새 글을 못 본 채 넘어가던 것(main.js의 early와 twice, style.css)

  SIL_BASE=http://localhost:8788 SIL_HUB=http://localhost:8789/ python sil/test/s6_next.py                  모두
  ... python sil/test/s6_next.py --only twice1180,keys
  ... python sil/test/s6_next.py --old 77a58ff                                                               엔진, 문, 이 장면만 그 커밋의 것으로(고치기 전의 흠이 다시 보이는지)
"""
import argparse, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3_fix import KID, SIZES, T, jump

OLD = ''; GAPS = (.15, .3, .5, .7, .9)
def text(p): return p.say().replace('\n', ' ').replace('\u2060', '')
def step(p): return p.js('sil.c.step.id')
def stage(p):
    p.until("sil.c.step.id==='r-stage'&&sil.st.mode==='pull'", 20, '실이 선 자리'); time.sleep(.8); s, n = text(p), p.js("document.querySelectorAll('#marks .my').length"); assert '실 한 가닥이 남았어요' in s and '물든' not in s and n == 0, f'이 장면의 첫 글: {s} (매듭 이름표 {n}개)'
def through(p, sec=90):
    "무대를 바꾸는 줄을 끝까지 지나 디도의 문까지"
    t = time.time()
    while step(p) != 'dido' and time.time() - t < sec:
        if p.js('sil.st.mode') in ('pull', 'wait'): p.pull()
        time.sleep(.2)
    assert step(p) == 'dido', step(p); time.sleep(1.2)
def gate(p):
    s, n = text(p), p.js("document.querySelectorAll('#marks .my').length"); assert '디도의 탄식' in s and '이번에도' not in s and '물든' not in s and '매듭' not in s and n == 0, f'디도의 문: {s} (매듭 이름표 {n}개)'
def read(p, id):
    "배우는 글: 당겨 열고 네 문단을 읽고 나간다"
    p.until(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'", 25, id); time.sleep(.9); s = text(p); p.pull(); p.until("document.body.classList.contains('reading')", 9, '배우는 글')
    for _ in range(4): time.sleep(.5); p.g.click('#read .next')
    return s
def last(p, id): p.act(f'{id}/0'); p.act(f"{id}/{p.js('sil.app.cur.steps.length-1')}")

def done(p):
    "에어를 마치면 바로 다음 글(왜 베이스에서)의 문만 '〈에어〉에서 물든 색'을 이어받고, 이 장면과 디도의 문은 제 글로 시작한다. 디도를 마친 뒤도 같다"
    p.enter({'at': ['air', 0], 'done': {}, 'seen': {'air': 3}, 'skip': {}}); last(p, 'air'); p.js('sil.app.next()'); p.bye('air'); s = read(p, 'bass'); assert '에어' in s and '물든' in s, s; stage(p); assert p.rec()['done'].get('air'), p.rec(); through(p); gate(p)
    p.js("sil.app.D.done.dido=1"); last(p, 'dido'); p.js("sil.app.D.done.dido=1;sil.app.up.finish('done')"); p.bye('dido'); s = read(p, 'heart'); assert '디도의 탄식' in s and '물든' in s, s; p.until("sil.c.step.id==='ear1'&&sil.st.mode==='pull'", 20, '귀로 확인의 문'); time.sleep(.8); s = text(p); assert '물든' not in s and '귀로' in s, s
def skipped(p):
    "에어를 건너뛰면 물들었다고 하지 않고, 디도의 문은 제 글로 시작한다"
    p.enter({'at': ['air', 0], 'done': {}, 'seen': {'air': 1}, 'skip': {}}); p.act('air/0'); jump(p)
    while p.js("sil.lesson.ph==='act'") and p.js('sil.app.st') < p.js('sil.app.cur.steps.length') - 1: jump(p)
    p.do('다음') if p.js("sil.lesson.ph==='act'") else None; s = read(p, 'bass'); assert '물든' not in s, s; stage(p); through(p); gate(p)

# 글을 읽고 누르는 걸음. show는 프롤로그의 마지막
WAITS = ('show', 'r-seats', 'r-who', 'r-thread')
def ready(p, id): p.g.goto('about:blank'); p.open(id); p.until(f"sil.all&&sil.c.step.id==='{id}'&&sil.st.mode==='wait'", 20, id); time.sleep(1.1)
def twice(p):
    "'이어서'를 0.15~0.9초 사이로 두 번 톡 눌러도 앞으로 되돌아가지 않고, 새 글을 건너뛰지도 않는다"
    bad = []
    for id in WAITS:
        for gap in GAPS:
            ready(p, id); i = p.js('sil.st.i'); b = p.g.locator('#act').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2; t = time.time()
            for k in range(2): p.finger('down', x, y); time.sleep(.04); p.finger('up'); time.sleep(max(0, t + gap - time.time())) if not k else None
            time.sleep(.5 if id != 'r-thread' else 1.6); j = p.js('sil.st.i'); j == i + 1 + (id == 'r-thread') or bad.append(f'{id} {gap}초 → {step(p)}({j - i:+d})') # r-thread 뒤의 r-out은 0.7초 만에 저절로 지나가요
            if id == 'r-thread': p.js("sil.st.mode==='pull'&&sil.lesson.ph==='gate'&&!sil.st.held") or bad.append(f'{id} {gap}초: 디도의 문까지 당김 {p.js("[sil.st.mode,sil.lesson.ph,sil.st.p]")}')
    assert not bad, bad
def slow(p):
    "천천히(단추가 다시 보인 뒤에) 누르면 그때마다 넘어간다"
    ready(p, 'r-seats'); p.tap('#act'); p.until("sil.c.step.id==='r-who'&&sil.st.mode==='wait'", 6, 'r-who'); time.sleep(.25); p.tap('#act'); p.until("sil.c.step.id==='r-thread'", 3, 'r-thread')
def place(p):
    "'이어서'가 숨은 동안에도 '이전 장면'이 옮겨 오지 않고, 숨은 단추에는 초점이 가지 않는다"
    for id in WAITS[1:]:
        ready(p, id); a = p.g.locator('#back').bounding_box()['x']; p.tap('#act'); time.sleep(.2); assert p.js("document.querySelector('#act').hidden"); b = p.g.locator('#back').bounding_box()['x']; assert abs(a - b) < 1.5, f'{id}: {a} → {b}'; p.js("document.querySelector('#act').focus()"); assert p.js("document.activeElement.id!=='act'"), '숨은 단추에 초점이 감'
def keys(p):
    "자판(Enter, 스페이스)과 화면 읽기 프로그램(손가락 누름이 없는 click)으로는 '이어서'와 '이전 장면'이 그대로 눌린다. '이어서'를 누른 바로 뒤의 '이전 장면'도 그렇다"
    bad = []
    for how in ('Enter', ' ', 'click'):
        hit = (lambda q: (p.g.locator(q).focus(), p.g.keyboard.press(how))) if how != 'click' else (lambda q: p.js(f"document.querySelector('{q}').dispatchEvent(new MouseEvent('click',{{bubbles:true,cancelable:true,detail:1}}))"))
        ready(p, 'r-seats'); i = p.js('sil.st.i'); hit('#act'); time.sleep(.3); p.js('sil.st.i') == i + 1 or bad.append(f'{how} 이어서'); hit('#back'); time.sleep(.3); p.js('sil.st.i') < i or bad.append(f'{how} 이전 장면 → {step(p)}')
    ready(p, 'r-seats'); i = p.js('sil.st.i'); p.tap('#act'); time.sleep(.3); p.tap('#back'); time.sleep(.3); p.js('sil.st.i') < i or bad.append(f'손가락으로 이어서 다음 이전 장면 → {step(p)}')
    assert not bad, bad
def names(p):
    "줄을 잡고 있는 동안 큰 단추의 이름이 '잡고 기다리기', 신호가 나면 '손 놓기'가 되고, 단추는 줄지 않는다"
    p.g.goto('about:blank'); p.open('r-rope'); p.until("sil.all&&sil.c.step.id==='r-rope'&&sil.st.mode==='pull'"); time.sleep(.8); L = lambda: p.js("document.querySelector('#act').innerText"); W = lambda: p.g.locator('#act').bounding_box()['width']; a, w = L(), W(); b = p.g.locator('#act').bounding_box(); p.finger('down', b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    p.until("document.querySelector('#act').innerText==='잡고 기다리기'", 6, '잡고 기다리기'); w1 = W(); p.until("document.querySelector('#act').innerText==='손 놓기'", 8, '손 놓기'); w2 = W(); p.finger('up'); p.until("sil.c.step.id==='r-seats'&&sil.st.mode==='wait'", 25, '객석'); assert a == '꾹 눌러 당기기' and L() == '이어서' and w1 >= w - 1 and w2 >= w - 1 and W() < w - 20, (a, L(), w, w1, w2, W())

TOUCH = {'mode': 'touch'}; ALL = {'done': (done, {**KID, **TOUCH}), 'skipped': (skipped, {**KID, **TOUCH}), **{f'twice{k}': (twice, {**TOUCH, 'size': v}) for k, v in SIZES.items()}, 'slow': (slow, TOUCH), 'place': (place, TOUCH), 'keys': (keys, TOUCH), 'names': (names, TOUCH)}
def body(path):
    r = subprocess.run(['git', 'show', f'{OLD}:{path}'], capture_output=True); return r.stdout if r.returncode == 0 else None
def run(k):
    f, o = ALL[k]
    with sync_playwright() as play:
        p = T(play, **o); t = time.time()
        if OLD:
            def old(r):
                q = r.request.url.split('?')[0]; b = body(q[q.index('/sil/') + 1:]); r.fulfill(body=b, content_type='text/css' if q.endswith('.css') else 'text/javascript') if b else r.continue_()
            for g in ('js/main.js', 'js/scenes/ropes.js', 'lesson/gate.js', 'style.css'): p.g.route(f'**/sil/{g}*', old)  # 고친 파일 넷만 옛것으로. 차례는 지금 것
        try: f(p); return f'{"통과" if not p.errs else "오류"} {k}: {f.__doc__} {p.errs or ""} ({time.time() - t:.0f}초)'
        except Exception as e: return f'실패 {k}: {f.__doc__}\n     {str(e)[:900]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); a = argparse.ArgumentParser(); a.add_argument('--only', default=''); a.add_argument('--old', default=''); o = a.parse_args(); OLD = o.old; bad = 0
    with ThreadPoolExecutor(3) as pool:
        for r in pool.map(run, o.only.split(',') if o.only else list(ALL)): print(r, flush=True); bad += not r.startswith('통과')
    sys.exit(1 if bad else 0)
