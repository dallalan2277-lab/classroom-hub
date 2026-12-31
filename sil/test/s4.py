"""[S4] 2차시를 진짜 크롬에서 학생처럼 처음부터 끝까지 해 봐요(진짜 시각으로, 한 번에 6분쯤). 준비: pip install playwright, 크롬.

  python sil/test/serve.py 8796              (화면)
  python test/mock_hub.py 8797               (시험용 허브. 진짜 허브에는 보내지 않아요)
  python sil/test/s4.py                      손가락, 단추, 자판, 소리 없이, 움직임 줄이기, 3D 없이, WebGL2 없이로 2차시를 지나가요. 1차시는 하지 않은 학생이에요
  python sil/test/s4.py --fast               노래의 시계를 앞으로 옮겨서 빨리(한 번에 2분쯤). 만지는 것은 똑같아요
  python sil/test/s4.py --mode touch,key --size 390x844 --from seam --shots out/s4
주소는 SIL_BASE, SIL_HUB로 바꿀 수 있어요.
"""
import argparse, json, os, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3 import MODES, Pupil

BASE, HUB = os.environ.get('SIL_BASE', 'http://localhost:8796'), os.environ.get('SIL_HUB', 'http://localhost:8797/')
TODO = ['fill', 'seam', 'canon', 'send2']

class Pupil2(Pupil):
    fast = False
    def enter(self, id):
        "캐논의 문은 배우는 글과 '춤추는 길'을 지나야 나와요. 그 장면이 서 있으면 먼저 지나가요(차례에서 바로 연 때는 그냥 들어가요)"
        if id == 'canon':
            self.until("['suite','d-floor','canon'].includes(sil.c.step.id)&&sil.st.mode==='pull'", 25, '글이나 춤추는 길이나 캐논의 문'); t = time.time()
            if self.js('sil.c.step.id') == 'suite': self.reading('suite')
            while self.js('sil.c.step.id') != 'canon' and time.time() - t < 120:
                if self.js('sil.st.mode') in ('pull', 'wait'):
                    w = self.js('sil.c.step.id'); time.sleep(.45); self.pull()
                    try: self.g.wait_for_function(f"sil.c.step.id!=='{w}'", timeout=9000)
                    except Exception: pass
                time.sleep(.2)
            if self.js("sil.c.step.id==='canon'&&sil.lesson.ph!=='gate'"): # 바쁜 PC에서는 앞 장면을 넘기려던 당기기가 막 나온 이 문을 당겨요. 이미 들어갔으니 문을 다시 기다리지 않아요
                self.until("sil.lesson.ph==='act'", 20, 'canon 들어가기'); time.sleep(.8); return
        super().enter(id)
    # 크기만 재는 시험(s4_size.py)에서는 노래의 시계를 b박으로 옮겨서 기다리지 않아요
    def skip(self, b):
        if self.fast: self.until('sil.app.seq&&sil.app.seq.run', 15, '소리 시작'); self.js(f'(()=>{{const q=sil.app.seq;if(q.raw<{b})q.b0+={b}-q.raw}})()')
    # 고리 k를 n번째 매듭에. 손가락과 마우스는 끌고, '단추'로 하는 학생은 끌지 않고 자리만 눌러요
    def hook(self, k, n):
        g = self.g
        if self.mode == 'key':
            on = self.js("sil.app.scene.s.filter(q=>q.on).length"); self.js("document.querySelector('#hit').focus()")
            if on > 1: g.keyboard.press('ArrowRight' if k else 'ArrowLeft'); time.sleep(.12)
            for _ in range(12):
                c = self.js(f"sil.app.scene.s[{k}].held?sil.app.scene.s[{k}].c:sil.app.scene.count({k})")
                if c == n: break
                g.keyboard.press('ArrowUp' if c < n else 'ArrowDown'); time.sleep(.09)
            g.keyboard.press(' '); return
        a = self.js(f"(()=>{{const A=sil.app,W=A.scene,p=A.L.spot(W.X[{k}],W.s[{k}].y,0),q=A.L.spot(W.X[{k}],W.yn({n}),0);return [p.x,p.y,q.x,q.y]}})()")
        if self.mode in ('button', 'nogl'): self.finger('down', a[2], a[3]); self.finger('up'); return
        self.finger('down', a[0], a[1])
        for i in range(1, 13): self.finger('move', a[0], a[1] + (a[3] - a[1]) * i / 12); time.sleep(.016)
        time.sleep(.1); self.finger('up')
    def chord(self, want):
        self.until("!document.querySelector('#btDo').disabled||sil.app.scene.s.some(q=>q.on&&!q.ok&&!q.held)", 20, '고리를 걸 차례'); time.sleep(.3)
        for _ in range(2):
            s = self.js("sil.app.scene.s.map((q,k)=>[q.on,q.ok,sil.app.scene.count(k)])"); left = [n for n in want if n not in [c for on, ok, c in s if on and ok]]; L = [k for k in (0, 1) if s[k][0] and not s[k][1]]
            if not L or not left: break
            k = L[0]; n = want[k] if len(want) > 1 and want[k] in left else left[0]; self.hook(k, n); self.until(f"sil.app.scene.s[{k}].ok", 6, f'고리 {k}를 {n}에'); time.sleep(.5)
    def ready(self, text, t=20): self.until(f"(()=>{{const b=document.querySelector('#btDo');return !b.hidden&&b.innerText.includes({json.dumps(text)})}})()", t, f'{text}')
    def sweep(self, up=True):
        if self.mode == 'key': self.g.keyboard.press('ArrowUp' if up else 'ArrowDown'); return
        x, a, b = self.js("(()=>{const A=sil.app,W=A.scene,L=W.lines,p=A.L.spot(1.5,W.by-.25,0),q=A.L.spot(1.5,L[L.length-1].y+.25,0);return [p.x,p.y,q.y]})()"); a, b = (a, b) if up else (b, a); self.finger('down', x, a)
        for i in range(1, 9): self.finger('move', x, a + (b - a) * i / 8); time.sleep(.014)
        self.finger('up')

    def fill(self):
        self.enter('fill'); self.fill1(); self.fill2()
    def fill1(self):
        self.h2('이번에는 내가'); self.shot('f0'); self.do('노래 듣기'); self.skip(31.6); self.h2('나를 기다려요', 25); time.sleep(.5); self.shot('f1'); self.hook(0, 4); time.sleep(.6); self.shot('f1b'); self.do('숫자를 보고 걸어 보기')
        self.h2('숫자가 있었어요'); time.sleep(.4); self.chord([3]); time.sleep(.8); self.shot('f2'); self.do('하나 더 걸어 보기'); self.h2('하나 더, 5예요'); time.sleep(.4); self.chord([3, 5]); time.sleep(.9); self.shot('f3'); self.do('노래 이어 듣기'); self.skip(33.4)
        self.h2('내려앉았어요', 25); self.ready('3과 6에 맞게'); time.sleep(3.4); self.shot('f4'); self.chord([3, 6]); self.do('노래 이어 듣기'); self.skip(38.6); self.do('다음 베이스로', 25)
        self.h2('번호를 숨겼어요'); time.sleep(2.6); self.shot('f5'); self.chord([3, 6]); time.sleep(.8); self.shot('f5b'); self.do('노래 이어 듣기'); self.skip(45.4); self.h2('같은 6인데', 25); time.sleep(.9); self.shot('f6'); self.opt('매듭을 한 칸 더'); time.sleep(.4); self.shot('f6b'); self.opt('베이스가 한 칸'); self.ready('다음', 12); time.sleep(.4); self.shot('f7'); self.do('다음')
    def fill2(self):
        self.h2('다섯 자리에 모두'); time.sleep(.9); self.shot('g0'); self.opt('3'); self.do('다음 숫자 보기'); time.sleep(.4); self.shot('g1'); self.do('5 떼기'); self.do('다음 베이스로')
        self.h2('여기에는 숫자가', 20); time.sleep(2.4); self.shot('g2'); self.chord([3, 5]); self.do('가려 둔 표시 보기'); self.h2('적혀 있어요'); time.sleep(.5); self.shot('g3'); self.do('♯대로'); time.sleep(1.1); self.do('♯ 떼고'); time.sleep(1.1); self.do('♯ 다시'); time.sleep(1.1); self.shot('g4'); self.do('노래 이어 듣기'); self.skip(51.4)
        self.h2('모두 새로 걸어', 25); time.sleep(2.4); self.shot('g5'); self.chord([3, 6]); self.do('노래 이어 듣기'); self.skip(56.4); self.do('연주하러 가기', 25); self.h2('끝까지 연주해'); time.sleep(1.6); self.shot('g6')
        for i in range(3): self.sweep(i % 2 == 0); time.sleep(.5)
        self.do('노래와 함께 연주하기'); self.ready('연주하고 있어요', 15); t = time.time(); i = 0
        while self.fast and i < 15:
            self.skip((22.5, 26.3, 29.3, 32.3, 33.5, 35.4, 38.3, 41.3, 44.3, 47.3, 50.3, 52.3, 53.6, 55.3, 57.4)[i]); self.sweep(i % 2 == 0); i += 1; time.sleep(.2)
            if i == 6: self.shot('g7')
        if self.fast: self.skip(59.7)
        while not self.fast and time.time() - t < 60 and '연주하고' in self.js("document.querySelector('#btDo').innerText"):
            try: self.sweep(i % 2 == 0)
            except Exception: break
            i += 1; time.sleep(1.1)
            if i == 9: self.shot('g7')
        self.h2('내가 정했어요', 15); time.sleep(1); self.shot('g8'); self.do('내가 빠지면'); self.until("sil.app.seq&&sil.app.seq.run&&sil.app.scene.bare", 15, '내가 빠진 노래'); time.sleep(1.2); self.shot('g9'); self.lend(); self.do('다 들었어요', 15); time.sleep(.6); self.shot('g10'); self.do('다음')
    # 내 연주를 넣었다 빼기: 손가락은 누르는 동안, 단추와 스페이스는 번갈아
    def lend(self):
        if self.mode == 'key': self.js("document.querySelector('#hit').focus()"); self.g.keyboard.press(' '); time.sleep(.6); a = self.js("sil.app.scene.bare"); self.g.keyboard.press(' ')
        elif self.mode in ('button', 'nogl'): self.tap('#play .put'); time.sleep(.6); a = self.js("sil.app.scene.bare"); self.tap('#play .put')
        else: self.finger('down', self.size[0] * .5, self.size[1] * .5); time.sleep(.6); a = self.js("sil.app.scene.bare"); self.shot('g9b'); self.finger('up')
        time.sleep(.3); assert not a and self.js("sil.app.scene.bare"), '내 연주 넣고 빼기'
    def thread(self): # 실(화면)을 한 번 누르기
        if self.mode == 'key': self.js("document.querySelector('#hit').focus()"); self.g.keyboard.press(' ')
        elif self.mode in ('button', 'nogl'): self.tap('#btDo')
        else: self.finger('down', self.size[0] * .5, self.size[1] * .55); self.finger('up')
    # 시험에서는 영상 없이 화면 소리로 들어요(광고와 인터넷에 따라 달라지지 않게). 영상은 s4_video.py가 따로 봐요
    def listen(self, label): self.opt('영상 없이' if self.js("[...document.querySelectorAll('#play .opt')].some(b=>b.innerText.includes('영상 없이'))") else label)
    def seam(self, at=(31, 60.6, 90.6)):
        self.enter('seam'); self.shot('s0'); self.listen('노래 듣기'); self.ready('여기', 40); time.sleep(2); self.shot('s1')
        for b in at:
            self.skip(b - 2); self.until(f"window.__b&&__b()>={b}", 60, f'{b}박'); self.thread()
            if b < 40: time.sleep(.2); self.shot('s2')
        self.skip(115); self.h2('네 번 돌았어요', 60); time.sleep(1.2); self.shot('s3'); self.do('다음')
    def width(self, w): # 폭을 고르기: 손가락은 고리를 당기고, 나머지는 단추
        if self.mode in ('touch', 'calm', 'mute'):
            a = self.js(f"(()=>{{const A=sil.app,W=A.scene;W.hoop='end';const q=W.hoopAt(),p=A.L.spot(q[0],q[1],q[2]),u=A.L.spot(q[0]+({w}-W.wTo)*W.sx/2,q[1],0);return [p.x,p.y,u.x]}})()"); self.finger('down', a[0], a[1])
            for i in range(1, 15): self.finger('move', *self.inside(a[0] + (a[2] - a[0]) * i / 14, a[1])); time.sleep(.016)
            time.sleep(.2); self.shot(f'c-pull{w}'); self.finger('up'); time.sleep(.3)
            if self.js(f"document.querySelector('#play .opt[data-w=\"{w}\"]').getAttribute('aria-pressed')") == 'true': return
        self.tap(f'#play .opt[data-w="{w}"]')
    def canon(self, first=(4, 6), then=(6, 10, 8)):
        self.enter('canon'); self.shot('c0')
        for w in first: self.width(w); self.until(f"sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>{w + 4.4}", 25, f'{w}박 듣기')
        self.shot('c1'); self.do('베이스 부르기'); time.sleep(1); self.shot('c2')
        for w in then: self.width(w); self.until(f"sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>{w + 4.4}", 25, f'{w}박 듣기'); time.sleep(.2)
        self.shot('c3'); self.do('8박으로 정하기'); self.h2('여덟 박마다'); time.sleep(7.2); self.shot('c4'); self.do('다음')
        self.h2('베이스는 여덟 음'); time.sleep(.8); self.shot('c5'); self.listen('연주 듣기'); self.until("window.__b&&__b()>=2", 60, '연주')
        for b in (6, 14, 22.2, 29): self.until(f"__b()>={b}", 30, f'{b}박'); self.tie()
        time.sleep(.3); self.shot('c6'); assert self.js("sil.app.scene.ties.length") == 4, '매듭 넷'; self.do('다음')
    def tie(self):
        if self.mode in ('button', 'nogl'): self.opt('매듭 묶기')
        elif self.mode == 'key': self.js("document.querySelector('#hit').focus()"); self.g.keyboard.press(' ')
        else: self.finger('down', self.size[0] * .6, self.size[1] * .55); self.finger('up')
    def send2(self, note='같은 베이스 위에 있어서요'):
        self.enter('send2'); self.g.fill('#note', note); self.shot('send'); self.do('선생님께 보내기'); self.until("document.querySelector('#st').innerText.includes('보냈어요')", 12, '보냄'); self.shot('sent')

# 지금 들리는 박
SPY = "(()=>{let b=-1;Object.defineProperty(window,'__b',{value:()=>b,configurable:true});const t=()=>{const A=window.sil&&sil.app,W=A&&A.scene;b=A&&A.seq&&A.seq.run?A.seq.raw:-1;requestAnimationFrame(t)};t()})()"

def lesson(o, mode, size):
    t0 = time.time(); say = lambda s: print(f'  [{MODES[mode]} {size[0]}x{size[1]}] {s} ({time.time() - t0:.0f}초)', flush=True)
    with sync_playwright() as play:
        p = Pupil2(play, o.base, o.hub, mode, size, o.shots, num=(1, 8, 1 + list(MODES).index(mode)), name=f'시험{MODES[mode][:2]}'); p.fast = o.fast
        try:
            p.g.add_init_script(SPY); p.open(o.start); p.login(); say('로그인')
            if mode == 'mute': p.tap('#snd')
            for id in TODO[TODO.index(o.start):TODO.index(o.end) + 1]: getattr(p, id)(); say(f'{id} 끝')
            ok = not p.errs; say('통과 ' + json.dumps(p.js("sil.app.D.ear")) if ok else f'오류: {p.errs}'); return ok
        except Exception as e: say(f'실패: {str(e)[:700]} {p.errs}'); return False
        finally: p.close()

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--base', default=BASE); a.add_argument('--hub', default=HUB); a.add_argument('--mode', default=','.join(MODES)); a.add_argument('--size', default='1180x820'); a.add_argument('--from', dest='start', default='fill'); a.add_argument('--to', dest='end', default='send2'); a.add_argument('--shots'); a.add_argument('--jobs', type=int, default=3); a.add_argument('--fast', action='store_true'); o = a.parse_args()
    jobs = [(m, tuple(map(int, s.split('x')))) for m in o.mode.split(',') for s in o.size.split(',')]
    with ThreadPoolExecutor(o.jobs) as ex: r = list(ex.map(lambda j: lesson(o, *j), jobs))
    print('모두 통과' if all(r) else f'실패 {r.count(False)}'); sys.exit(0 if all(r) else 1)
