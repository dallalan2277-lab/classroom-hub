"""[S15] 배우는 글 세 자리를 1차시의 순서에 끼워 진짜 크롬으로 지나가 봐요.
order.js에 아직 줄이 없으면 시험하는 동안에만 끼워 넣어요(파일은 그대로 두어요). 준비: python sil/test/serve.py 8785, python test/mock_hub.py 8793

  python sil/test/read.py look  --size 1366x768,390x844     자리마다 문과 네 문단, 나가는 모습을 찍어요
  python sil/test/read.py flow  --modes touch,key,calm      1차시를 처음부터 제출까지. 고를 수 있는 것은 s3.py와 같아요. --start air로 중간부터
  python sil/test/read.py size,hand,other                   화면 크기 일곱과 수업 모드 / 손가락, 바퀴, 자판, 차례 / 움직임 줄이기, 3D 없이, 끊긴 그림 장치, 가벼운 화면, 대비
  python sil/test/read.py mem                               들어갔다 나오기를 되풀이해 그림 장치의 자원이 쌓이지 않는지
  python sil/test/read.py speed                             그래픽 장치 없이(CPU로만) 그릴 때 한 장에 걸리는 시간. 다른 무거운 일을 멈추고 혼자 돌려요
  python sil/test/read.py busy                              화면을 그리는 데 쓰는 시간의 비율(perf_check.py의 '60Hz 어림 대기'와 같은 셈, 25% 이하). 혼자 돌려요
"""
import argparse, io, json, re, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path[:0] = [str(Path(__file__).resolve().parent), str(Path(__file__).resolve().parents[2] / 'test')]; from s3 import Pupil
HERE = Path(__file__).resolve().parent; SIL = HERE.parent
ROWS = {'air': ('when', '바로크는 어떤 시대였을까요'), 'ropes': ('bass', '왜 베이스에서 시작할까요'), 'ear1': ('heart', '음악이 마음을 움직일 수 있을까요')}

def order():
    s = (SIL / 'js/order.js').read_text('utf8')
    for at, (id, name) in ROWS.items():
        if f"id: '{id}'" not in s: s = s.replace(f"  {{ id: '{at}',", f"  {{ id: '{id}', file: '{id}', lesson: 1, kind: 'scene', name: '{name}', min: 1, first: ONE, last: ONE }},\n  {{ id: '{at}',", 1)
    return s
class Reader(Pupil):
    def __init__(self, play, a, mode, size, **k):
        super().__init__(play, a.base, a.hub, mode, size, a.shots or None, **k); body = order(); self.g.route('**/js/order.js', lambda r: r.fulfill(body=body, content_type='text/javascript; charset=utf-8'))
    # 글 앞의 문까지: 차례로 곧장
    def gate(self, id):
        self.js(f"location.hash='';sil.open('{id}')"); self.until(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'", 20, id); time.sleep(.6)
    def tug(self, k=1, hold=False):
        p = self.js("({x:sil.hand.x,y:sil.hand.y,p:sil.path()})"); d = p['p']; self.finger('down', p['x'], p['y'])
        for i in range(1, 21): self.finger('move', p['x'] + d['dx'] * k * i / 20, p['y'] + d['dy'] * k * i / 20); time.sleep(.02)
        if not hold: self.finger('up')

    # 문을 열고 네 문단을 읽고 나가요
    def reading(self, id, quick=.5):
        self.until(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'", 25, f'{id}의 문'); time.sleep(.5); self.shot(f'{id}-gate'); self.pull(); self.until("document.body.classList.contains('reading')", 6, f'{id}의 글')
        for n in range(4):
            time.sleep(quick); now = self.js("[...document.querySelectorAll('#read li')].findIndex(l=>l.className==='now')"); assert now == n, (id, n, now); self.shot(f'{id}-{n + 1}')
            if self.mode == 'key': self.g.keyboard.press('ArrowRight' if n < 3 else 'Enter')
            else: self.tap('#read .next')
        self.until(f"sil.c.step.id!=='{id}'", 9, f'{id} 다음'); assert not self.js("document.body.classList.contains('reading')||!!document.querySelector('#read')")
    def prologue(self):
        end = time.time() + 90
        while time.time() < end:
            if self.js("sil.c.step.id") == 'when': return
            if self.js("sil.st.mode") in ('pull', 'wait'): self.pull()
            time.sleep(.25)
        raise AssertionError('프롤로그가 끝나지 않음')

def flow(play, a, size):
    t0 = time.time(); p = Reader(play, a, a.mode, size, num=(1, 7, 1 + len(a.mode))); say = lambda s: print(f'  [{a.mode} {size[0]}x{size[1]}] {s} ({time.time() - t0:.0f}초)', flush=True)
    try:
        L = ['one', 'when', 'air', 'bass', 'dido', 'heart', 'ear1', 'send1']; p.open(a.start if a.start != 'one' else ''); p.login()
        for id in L[L.index(a.start):]: {'one': p.prologue, 'air': p.air, 'dido': p.dido, 'ear1': p.ear, 'send1': p.send}.get(id, lambda: p.reading(id))(); say(id)
        say('통과' if not p.errs else f'오류 {p.errs}'); return bool(p.errs)
    except Exception as e: p.shot('fail'); say(f'실패 {str(e)[:500]} {p.errs}'); return 1
    finally: p.b.close()

BOX = """() => { const Q = (q) => document.querySelector(q), r = (q) => { const e = typeof q === 'string' ? Q(q) : q; if (!e || !e.getClientRects().length) return null; const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }, W = innerWidth, H = innerHeight, out = [];
 const now = r('#read li.now'), col = r('#read .col'), nav = r('#read .turn'), t = [...document.querySelectorAll('#read h2 span')].map(r).reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]), fr = r('#read .from'), top = [...document.querySelectorAll('#top button, #top #chip')].map(r).filter((b) => b && b[2] - b[0] > 2);
 if (now[3] > col[3] + 1.5) out.push('글 아래가 ' + Math.round(now[3] - col[3]) + 'px 잘림'); if (now[2] > W + 1 || t[2] > W + 1) out.push('오른쪽으로 넘침'); if (nav[3] > H + 1) out.push('단추가 화면 밖'); if (now[1] < t[3] - 2) out.push('제목과 글이 겹침'); if (top.some((b) => b[3] > t[1] + 6 && b[0] < t[2] && b[2] > t[0])) out.push('제목과 위 단추가 겹침'); if (innerWidth / innerHeight > .95 && t[2] > W * .5) out.push('제목이 인형 쪽으로 넘어감');
 for (const b of [now, ...[...document.querySelectorAll('#read .turn button:not([hidden])')].map(r)]) if (fr[1] < b[3] && fr[3] > b[1] && fr[0] < b[2] && fr[2] > b[0]) out.push('그림 이름이 겹침');
 for (const b of document.querySelectorAll('#read button, #top button')) { const q = b.getBoundingClientRect(); if (q.width && (q.height < 43.5 || q.width < 36)) out.push('작은 단추 ' + b.textContent + ' ' + Math.round(q.width) + '×' + Math.round(q.height)); if (q.right > W + 1) out.push('단추 넘침 ' + b.textContent); } return out; }"""
AT, READ = "[...document.querySelectorAll('#read li')].findIndex(l=>l.className==='now')", "document.body.classList.contains('reading')"
class Check:
    def __init__(self): self.bad = 0
    def __call__(self, ok, *a): self.bad += not ok; print('  통과' if ok else '  실패', *a, flush=True); return ok
def start(play, a, size, id, mode='mouse', **k): p = Reader(play, a, mode, size, **k); p.open(id); p.login(); p.until(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'", 20, id); time.sleep(.4); return p
def enter(p): p.js("document.querySelector('#act').click()"); p.until(READ, 6, '글')

def size(play, a, _):
    say = Check(); p = start(play, a, (390, 844), 'when'); p.g.add_style_tag(content='#read *{animation:none!important;transition:none!important}')
    for w, h, board in ((360, 640, 0), (390, 844, 0), (844, 390, 0), (820, 1180, 0), (1180, 820, 0), (1366, 768, 0), (1366, 768, 1), (1920, 1080, 0), (1920, 1080, 1)): # 작은 것부터: 창이 작아지면 자리 비움으로 봐요
        p.g.set_viewport_size({'width': w, 'height': h}); p.js("document.documentElement.toggleAttribute('data-board',%s)" % ('true' if board else 'false')); L = []
        for id in ('when', 'bass', 'heart'):
            p.gate(id); enter(p); p.g.wait_for_function('document.fonts.ready.then(()=>true)')
            for n in range(4): time.sleep(.06); L += [f'{id} {n + 1}: {x}' for x in p.g.evaluate(BOX)]; n == 1 and p.shot(f'{w}x{h}{"b" if board else ""}-{id}'); n < 3 and p.g.click('#read .next')
        say(not L, f'{w}×{h}{" 수업 모드" if board else ""}', sorted(set(L))[:10])
    say(not p.errs, '화면 오류', p.errs[:3]); p.b.close(); return say.bad

def hand(play, a, _):
    say = Check(); p = start(play, a, (820, 1180), 'when', 'touch'); g = p.g; N = lambda: p.js(AT)
    p.tug(.3); time.sleep(.9); say(not p.js(READ) and p.js('sil.st.mode') == 'pull', '조금 당겼다 놓으면 실이 되돌아감'); p.tug(1); p.until(READ, 5, '글'); time.sleep(1.2); say(True, '끝까지 당기면 글이 열림')
    p.finger('down', 400, 420); p.finger('up'); time.sleep(.3); say(N() == 0, '인형을 눌러도 글이 넘어가지 않음')
    def swipe(x0, x1, y=820): p.finger('down', x0, y); [p.finger('move', x0 + (x1 - x0) * i / 5, y) for i in range(1, 6)]; p.finger('up'); time.sleep(.08)
    p.tap('#read .next'); say(N() == 1, '다음 단추'); p.tap('#read .back'); say(N() == 0, '앞 글 단추'); swipe(600, 300); say(N() == 1, '왼쪽으로 쓸기'); p.tap('#read .next'); say(N() == 2, '쓸고 나서 곧바로 누르기'); swipe(300, 600); say(N() == 1, '오른쪽으로 쓸기')
    p.tap('#read .next'); p.tap('#read .next'); p.tap('#read .next'); time.sleep(.2); say(N() == 3 and p.js(READ), '빠르게 거듭 눌러도 마지막 문단에서 멈춤'); swipe(600, 300); time.sleep(.6); say(p.js(READ), '마지막 문단에서 쓸어도 나가지 않음'); p.tap('#read .next'); p.until("sil.c.step.id==='air'&&sil.st.mode==='pull'", 8, '에어'); say(not p.js(READ), '다음 활동으로'); say(not p.errs, '오류', p.errs[:3]); p.b.close()
    p = start(play, a, (1180, 820), 'bass'); g = p.g; g.keyboard.down(' '); time.sleep(.35); g.keyboard.up(' '); time.sleep(.7); say(not p.js(READ), '스페이스를 짧게 누르면 되돌아감'); g.keyboard.down(' '); time.sleep(2); g.keyboard.up(' '); p.until(READ, 5, '글'); time.sleep(.2); say(N() == 0, '스페이스를 누르고 있으면 열림(손을 떼도 넘어가지 않음)')
    for k, want in (('ArrowRight', 1), ('ArrowDown', 2), ('ArrowLeft', 1), ('Space', 2), ('PageDown', 3), ('PageUp', 2)): g.keyboard.press(k); say(N() == want, '자판', k)
    g.mouse.move(300, 400); g.mouse.wheel(0, 120); time.sleep(.5); say(N() == 3, '바퀴'); g.click('#read li.read >> nth=2'); say(N() == 2, '읽은 글을 눌러 돌아가기'); p.js("document.activeElement.blur()"); seq = []
    for _ in range(14):
        g.keyboard.press('Tab'); seq.append(p.js("(()=>{const e=document.activeElement,s=getComputedStyle(e);return [e.id||e.className||e.tagName,s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>=2]})()"))
        if seq[-1][0] == 'next': break
    say(seq[-1][0] == 'next' and all(x[1] for x in seq), 'Tab으로 다음 단추까지, 자리마다 테두리', [x[0] for x in seq]); g.keyboard.press('Enter'); say(N() == 3, 'Enter로 넘기기'); g.focus('#read .pup'); g.keyboard.press('Enter'); time.sleep(.2); say(N() == 3 and p.js(READ), '자판으로 인형 건드리기(글은 그대로)')
    g.click('#btIndex'); time.sleep(.3); say(p.js("!document.querySelector('#index').hidden"), '읽다가 차례 열기'); g.keyboard.press('ArrowRight'); g.keyboard.press('Escape'); time.sleep(.3); say(p.js("document.querySelector('#index').hidden") and p.js(READ) and N() == 3, '차례를 닫으면 읽던 글 그대로')
    names = p.js("(()=>{document.querySelector('#btIndex').click();return [...document.querySelectorAll('#index .il button')].map(b=>b.innerText.replace(/\\s+/g,' '))})()"); say(all(any(n in x for x in names) for n in ('어떤 시대', '베이스에서', '마음을')), '차례에 세 자리의 이름이 보임', names[:9]); g.click('#index .il button:has-text("버티기")'); p.until("sil.c.step.id==='dido'", 12, '버티기'); time.sleep(.3); say(not p.js(READ) and not p.js("!!document.querySelector('#read')"), '차례로 다른 자리에 가면 글이 치워짐')
    g.click('#back'); p.until("sil.c.step.id==='bass'", 8, '되돌아가기'); time.sleep(.5); say(p.js("sil.st.mode==='pull'") and not p.js(READ), '이전 장면으로 돌아오면 실 한 가닥부터'); say(not p.errs, '오류', p.errs[:3]); p.b.close(); return say.bad

def other(play, a, _):
    from PIL import Image
    say = Check(); p = start(play, a, (1180, 820), 'when', 'calm'); g = p.g; clip = {'x': 500, 'y': 60, 'width': 660, 'height': 690}
    for id in ('when', 'bass', 'heart'):
        p.gate(id); enter(p); ok = []
        for n in range(4): time.sleep(.35); x = g.screenshot(clip=clip); g.mouse.click(820, 400); time.sleep(.4); ok.append(x == g.screenshot(clip=clip)); n == 3 and p.shot(f'{id}-calm'); n < 3 and g.click('#read .next')
        say(all(ok), id, '움직임 줄이기: 멈춘 그림이고 눌러도 그대로', ok)
    time.sleep(.5); g.click('#read .next'); p.until("sil.c.step.id==='ear1'", 3, '바로 다음'); say(not p.errs, '오류', p.errs[:3]); p.b.close()
    for size in ((1180, 820), (390, 844)):
        p = start(play, a, size, 'heart', 'nogl'); g = p.g; enter(p); ok = []
        for n in range(4): g.wait_for_function("(e=>e&&!e.hidden&&e.complete&&e.naturalWidth>0)(document.querySelector('#read .pic'))", timeout=5000); ok.append(p.js("document.querySelector('#read .pic').src.split('/').pop()")); n == 2 and p.shot('nogl'); n < 3 and g.click('#read .next'); time.sleep(.15)
        say(ok == ['31.webp', '32.webp', '33.webp', '34.webp'], size, '3D 없이: 문단마다 다른 그림', ok); time.sleep(.4); g.click('#read .next'); p.until("sil.c.step.id==='ear1'", 5, '다음'); say(not p.errs, '오류', p.errs[:3]); p.b.close()
    p = start(play, a, (1180, 820), 'bass'); g = p.g; enter(p); g.click('#read .next'); time.sleep(1.5); lum = lambda im: sum(im.convert('L').resize((64, 64)).get_flattened_data()) / 4096
    seen = lambda: lum(Image.open(io.BytesIO(g.screenshot(clip=clip)))); v0 = seen(); p.js("window.__x=sil.world.gl.getExtension('WEBGL_lose_context');__x.loseContext()"); time.sleep(.7); say(p.js(READ) and p.js(AT) == 1, '그림 장치가 끊겨도 글은 그대로'); p.shot('lost'); p.js('__x.restoreContext()'); time.sleep(1.8); v1 = seen(); p.shot('back'); say(p.js(READ) and p.js(AT) == 1 and abs(v1 - v0) < v0 * .35, '돌아오면 읽던 문단의 인형이 다시', round(v0, 1), round(v1, 1))
    g.click('#btIndex'); g.click('#btLite'); time.sleep(.4); g.keyboard.press('Escape'); time.sleep(1.5); v2 = seen(); p.shot('lite'); say(p.js(READ) and p.js(AT) == 1 and v2 > v0 * .6, '가벼운 화면을 켜도 이어서', round(v2, 1))
    g.set_viewport_size({'width': 820, 'height': 1180}); time.sleep(.8); say(not g.evaluate(BOX), '화면 돌리기', g.evaluate(BOX)); g.click('#read .next'); g.click('#read .next'); time.sleep(.6); g.click('#read .next'); p.until("sil.c.step.id==='dido'", 8, '다음'); say(not p.errs, '오류', p.errs[:3]); p.b.close()
    p = Reader(play, a, 'mouse', (1180, 820)); p.g.route('**/read/img/*.webp', lambda r: r.abort()); p.open('heart'); p.login(); p.until("sil.st.mode==='pull'", 20); time.sleep(.5); enter(p); p.until("(e=>!e.hidden&&e.naturalWidth>0)(document.querySelector('#read .pic'))", 6, '멈춘 그림'); say(True, '인형 그림을 못 받으면 멈춘 그림'); p.shot('noimg'); [(p.g.click('#read .next'), time.sleep(.5)) for _ in range(4)]; p.until("sil.c.step.id==='ear1'", 6, '다음'); say(True, '그래도 다음 활동으로'); p.b.close()
    lu = lambda c: sum(k * ((v / 255 / 12.92) if v / 255 <= .03928 else ((v / 255 + .055) / 1.055) ** 2.4) for k, v in zip((.2126, .7152, .0722), c)); rat = lambda x, y: (max(lu(x), lu(y)) + .05) / (min(lu(x), lu(y)) + .05)
    for size in ((1180, 820), (390, 844)):
        p = start(play, a, size, 'when'); g = p.g; low = 99; g.add_style_tag(content='.x-hide #read .page *{color:transparent!important;-webkit-text-stroke-color:transparent!important;text-shadow:none!important;transition:none!important} .x-hide #read .from{color:transparent!important} .x-hide #read li::before,.x-hide #read li::after{opacity:0!important}')
        for id in ('when', 'bass', 'heart'):
            p.gate(id); enter(p); g.click('#read .next'); time.sleep(2.2); R = g.evaluate("() => [...document.querySelectorAll('#read li.now, #read li.read, #read .from, #read h2')].filter(e => e.offsetHeight).map(e => { const b = e.getBoundingClientRect(), c = getComputedStyle(e).color.match(/[0-9.]+/g).map(Number); return [e.className || e.tagName, b.left, b.top, b.width, b.height, c]; })"); p.js("document.body.classList.add('x-hide')"); time.sleep(.15); im = Image.open(io.BytesIO(g.screenshot())).convert('RGB'); p.js("document.body.classList.remove('x-hide')")
            for nm, x, y, w, h, c in R:
                px = sorted(im.crop((max(0, int(x)), max(0, int(y)), int(x + w), int(y + h))).get_flattened_data(), key=lu); q = px[int(len(px) * .98)]; v = rat(c[:3], q); low = min(low, v); v < 4.5 and print('   낮음', id, nm, round(v, 1), q)
        say(low >= 4.5, size, '글자 대비(밝은 쪽 2%를 뺀 바탕)', round(low, 1)); p.b.close()
    return say.bad

COUNT = """{const P=WebGLRenderingContext.prototype,Q=self.WebGL2RenderingContext&&WebGL2RenderingContext.prototype;window.__n={};for(const X of [P,Q])if(X)for(const k of ['Buffer','Texture','Program','Framebuffer']){const c=X['create'+k],d=X['delete'+k];X['create'+k]=function(...a){__n[k]=(__n[k]||0)+1;return c.apply(this,a)};X['delete'+k]=function(o){if(o)__n[k]--;return d.call(this,o)}}}"""
def mem(play, a, size):
    say = Check(); p = Reader(play, a, 'mouse', size); p.g.add_init_script(COUNT); p.open('when'); p.login(); L = []
    for k in range(4):
        for id in ('when', 'bass', 'heart'): p.gate(id); enter(p); time.sleep(.5); p.g.click('#read .next'); time.sleep(.2)
        p.js("sil.open('air')"); p.until("sil.c.step.id==='air'", 9, '에어'); time.sleep(.5); L.append(p.js('JSON.stringify(__n)'))
    say(len(set(L[1:])) == 1, '되풀이해도 그림 장치의 자원이 그대로', L); say(p.js("document.querySelectorAll('#read').length") == 0, '남은 글 화면 없음'); say(not p.errs, '오류', p.errs[:3]); p.b.close(); return say.bad

def speed(play, a, size):
    say = Check(); from speed import GAPS, NOW
    p = Reader(play, a, 'mouse', size, soft=True); p.open('when'); p.login(); p.js('(' + GAPS + ')()')
    for id in ('when', 'bass', 'heart'):
        p.gate(id); time.sleep(3); p.js('(' + NOW + ')()'); time.sleep(1.5); v = [p.js('(' + NOW + ')()')]; enter(p); time.sleep(2.5); p.js('(' + NOW + ')()')
        for n in range(4): time.sleep(1.8); v.append(p.js('(' + NOW + ')()')); n < 3 and p.js("document.querySelector('#read .next').click()")
        say(max(x[2] for x in v) <= 50, id, '[실의 수, 선명도, 한 장 ms(가운데), 가장 긴 것] 문, 네 문단:', v); p.shot(id)
    say(not p.errs, '오류', p.errs[:3]); p.b.close(); return say.bad

def busy(play, a, size):
    say = Check(); from perf_check import FPS, metrics
    p = Reader(play, a, 'mouse', size); p.open('when'); p.login(); p.cdp.send('Performance.enable'); time.sleep(7)
    def one(): a = metrics(p.cdp); f = p.g.evaluate(FPS); b = metrics(p.cdp); return round((b['TaskDuration'] - a['TaskDuration']) / (b['Timestamp'] - a['Timestamp']) * 100 * min(1, 60 / max(f, 1)), 1)
    for id in ('when', 'bass', 'heart'):
        p.gate(id); time.sleep(1.5); v = [one()]; enter(p); time.sleep(1.6)
        for n in range(4): time.sleep(.6); v.append(one()); n < 3 and p.js("document.querySelector('#read .next').click()")
        say(max(v) <= 25, id, '문, 네 문단(%):', v)
    say(not p.errs, '오류', p.errs[:3]); p.b.close(); return say.bad

def look(play, a, size):
    p = Reader(play, a, a.mode, size); p.open(); p.login()
    for id in a.only.split(','):
        p.gate(id); p.shot(f'{id}-0gate'); p.tug(.55, True); time.sleep(.6); p.shot(f'{id}-0pull'); p.finger('move', p.js('sil.hand.x') + p.js('sil.path().dx') * .5, p.js('sil.hand.y')); time.sleep(.3); p.finger('up'); p.until("document.body.classList.contains('reading')", 5, '글')
        for n in range(4): time.sleep(2.6 if n == 0 else 3.4); p.shot(f'{id}-{n + 1}'); p.tap('#read .next')
        time.sleep(.75); p.shot(f'{id}-5out'); p.until(f"sil.c.step.id!=='{id}'", 9, '다음 자리'); time.sleep(1.2); p.shot(f'{id}-6next')
    print(size, '오류', p.errs); p.b.close()

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('what', nargs='?', default='look'); ap.add_argument('--base', default='http://localhost:8785'); ap.add_argument('--hub', default='http://localhost:8793/'); ap.add_argument('--size', default='1366x768'); ap.add_argument('--mode', default='mouse'); ap.add_argument('--modes', default=''); ap.add_argument('--start', default='one'); ap.add_argument('--only', default='when,bass,heart'); ap.add_argument('--shots', default=''); a = ap.parse_args(); sys.stdout.reconfigure(encoding='utf-8')
    def one(j):
        o = argparse.Namespace(**{**vars(a), 'mode': j[0]})
        try:
            with sync_playwright() as play: return globals()[j[2]](play, o, tuple(map(int, j[1].split('x')))) or 0
        except Exception as e: print(*j, '실패', type(e).__name__, str(e).split('Call log')[0][:400]); return 1
    with ThreadPoolExecutor(3) as ex: n = sum(ex.map(one, [(m, z, w) for m in (a.modes or a.mode).split(',') for z in a.size.split(',') for w in a.what.split(',')])); print('모두 통과' if not n else f'실패 {n}'); sys.exit(bool(n))
