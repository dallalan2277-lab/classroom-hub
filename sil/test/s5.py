"""[S5] 3차시와 4차시를 진짜 크롬에서 학생처럼 처음부터 제출까지 해 봐요. 준비: pip install playwright, 크롬.

  python sil/test/serve.py 8810              (화면)
  python test/mock_hub.py 8811               (시험용 허브. 진짜 허브에는 보내지 않아요)
  python sil/test/s5.py                      손가락, 단추, 자판, 소리 없이, 움직임 줄이기, 3D 없이, WebGL2 없이로 3차시를 지나가요. 앞 차시는 하지 않은 학생이에요
  python sil/test/s5.py --lesson 4           4차시
  python sil/test/s5.py --fast               노래의 시계를 앞으로 옮겨서 빨리. 만지는 것은 똑같아요
  python sil/test/s5.py --mode touch,key --size 390x844 --from friend --to fugue --shots out/s5
주소는 SIL_BASE, SIL_HUB로 바꿀 수 있어요.
"""
import argparse, json, os, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3 import MODES, Pupil

BASE, HUB = os.environ.get('SIL_BASE', 'http://localhost:8810'), os.environ.get('SIL_HUB', 'http://localhost:8811/')
TODO = {3: ['marks', 'mine', 'friend', 'fugue', 'send3'], 4: ['spring', 'tutti', 'four', 'unheard', 'send4']}
HAND = ('touch', 'mute', 'calm', 'gl1') # 실을 직접 만지는 학생

class Pupil3(Pupil):
    fast = video = False
    def enter(self, id):
        "푸가의 문은 배우는 글과 '바람을 넣는 사람'을 지나야 나와요. 그 장면이 서 있으면 먼저 지나가요(차례에서 바로 연 때는 그냥 들어가요)"
        if id == 'fugue':
            self.until("['point','w-first','fugue'].includes(sil.c.step.id)&&sil.st.mode==='pull'", 25, '글이나 바람을 넣는 사람이나 푸가의 문'); t = time.time()
            if self.js('sil.c.step.id') == 'point': self.reading('point')
            while self.js('sil.c.step.id') != 'fugue' and time.time() - t < 150:
                try: self.js('sil.st.mode') in ('pull', 'wait') and self.pull()
                except KeyError: self.finger('up') # 잡으려는 사이에 저절로 다음 걸음으로 넘어간 것
                time.sleep(.2)
        super().enter(id)
    def skip(self, b): # 노래의 시계를 b박으로 옮겨서 기다리지 않아요
        if self.fast: self.until('sil.app.seq&&sil.app.seq.run', 15, '소리 시작'); self.js(f'(()=>{{const q=sil.app.seq;if(q.raw<{b}){{q.b0+={b}-q.raw;q.h=Math.max(q.h,{b})}}}})()')
    def beat(self, b, t=60): self.skip(b - .6); self.until(f'window.__b&&__b()>={b}', t, f'{b}박')
    def ready(self, text, t=20): self.until(f"(()=>{{const b=document.querySelector('#btDo');return !b.hidden&&!b.disabled&&b.innerText.includes({json.dumps(text)})}})()", t, text)
    def at(self, js): return self.js(f"(()=>{{const A=sil.app,W=A.scene,q={js},p=A.L.spot(q[0],q[1],q[2]||0);return [p.x,p.y]}})()")
    def grab(self): # s3의 것은 손가락 자리를 at에 적어 두는데, 여기서는 at이 다른 일을 해요
        super().grab(); self.__dict__.pop('at', None)
    def poke(self, x, y): self.finger('down', x, y); time.sleep(.04); self.finger('up')
    def drag(self, a, b, n=16, up=True):
        self.finger('down', *a); time.sleep(.05)
        for i in range(1, n + 1): self.finger('move', *self.inside(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)); time.sleep(.016)
        time.sleep(.12)
        if up: self.finger('up')
    def opened(self): self.until("!document.querySelector('#play .opt[data-i]').disabled", 60, '보기 켜짐'); time.sleep(.35)
    def stage(self): self.js("document.querySelector('#hit').focus()")

    # ---- 3차시
    def marks(self, extra=False):
        self.enter('marks'); self.h2('방울을 달아'); time.sleep(.6); self.shot('m0'); hooks = lambda: self.js("[...sil.app.marks].filter(([k,m])=>m.html&&/^h\\d$/.test(k)).map(([,m])=>m.el.textContent)"); told = lambda: self.js("((sil.app.marks.get('hung')||{}).html||'')+document.querySelector('#where').innerText"); assert len(hooks()) == 8 and not told(), ('걸 자리 여덟', hooks(), told())
        if self.mode in HAND: self.poke(*self.at('W.P(0,3.5,W.mel(3.5,0))'))
        else: self.tap('#play .opt[data-n="3"]')
        self.until("document.querySelector('#play .opt[data-n=\"3\"]').getAttribute('aria-pressed')==='true'", 5, '방울 달기'); time.sleep(.4); self.shot('m1'); assert told() == '도♯에 방울을 달았어요' and self.js('JSON.stringify(sil.app.scene.bells)') == '[[0,3]]', ('달았다는 말', told())
        self.do('셋이 함께 듣기'); self.h2('두 번째 방울이'); assert not hooks() and '달았어요' not in told(), ('듣는 동안은 치움', hooks(), told()); self.beat(12.6); self.shot('m2'); self.opened(); self.opt('벌써 다른'); self.h2('다음 사람의 손에서'); time.sleep(1.6); self.shot('m3')
        if extra: self.air2()
        else: self.do('다음')
    def air2(self):
        self.opt('시간이 남으면'); self.h2('1차시의 에어도'); time.sleep(.5); self.shot('a0')
        for w in (4, 8, 12): self.tap(f'#play .opt[data-w="{w}"]'); self.beat(w + 4.3)
        self.shot('a1'); self.do('정하기'); self.h2('맞는 폭이'); time.sleep(.4); self.opt('없다'); self.h2('세 폭 모두에서'); time.sleep(1); self.shot('a2'); self.do('다음')
    MINE = [3, 5, 8, 5, 3, 5, 3, 5]
    def peg(self, i, d): return self.at(f'(()=>{{const C={{3:0,5:1,8:2}};const m=[[54,57,62],[49,52,57],[50,54,59],[45,49,54],[47,50,55],[42,45,50],[47,50,55],[49,52,57]];let v=m[{i}][C[{d}]];while(v<67)v+=12;return [W.X({i}+.5),W.Y(v),0]}})()')
    def mine(self, digits=None):
        D = digits or self.MINE; self.enter('mine'); self.h2('내 실을 그어'); time.sleep(.9); self.shot('n0')
        if self.mode == 'key':
            self.stage()
            for d in D: self.g.keyboard.press(str(d)); time.sleep(.1)
        elif self.mode in HAND:
            P = [self.peg(i, d) for i, d in enumerate(D)]; self.finger('down', *P[0])
            for a, b in zip(P, P[1:]):
                for k in range(1, 7): self.finger('move', a[0] + (b[0] - a[0]) * k / 6, a[1] + (b[1] - a[1]) * k / 6); time.sleep(.012)
            self.finger('up')
            for i, d in enumerate(D): # 쓸다가 옆 자리에 걸린 박은 하나씩 고쳐요
                if self.js(f"!/ on/.test([...document.querySelectorAll('.mk.cell')][{i * 3 + (3, 5, 8).index(d)}].className)"): self.poke(*P[i])
        else:
            for i, d in enumerate(D): self.poke(*self.peg(i, d)); time.sleep(.08)
        time.sleep(.5); self.shot('n1'); assert self.js("sil.app.D.made.cur&&sil.app.D.made.cur.slice(1).join('')") == ''.join(map(str, D)), '그은 번호'; self.do('이 바퀴 감기', 30); self.h2('두 번째 바퀴예요'); time.sleep(1); self.shot('n2'); self.tap('#btSkip'); self.h2('한 사람 몫을'); time.sleep(1.2); self.shot('n3'); assert self.js("sil.app.D.digits.join('')") == ''.join(map(str, D)), '내 번호'; self.opt('내 카논 듣기'); self.beat(10); self.shot('n4'); time.sleep(.4); self.do('다음')
    def friend(self, code='5 3 5 8 5 3 5 3'):
        self.enter('friend'); self.h2('내 번호는'); time.sleep(.5); self.shot('r0')
        if self.mode == 'key': self.g.locator('#fr').focus(); self.g.keyboard.type(code)
        else: self.g.fill('#fr', code)
        time.sleep(.3); self.shot('r1')
        if self.mode in HAND:
            y = self.at('[0,0,0]')[1]; x = self.size[0] * .5; w = self.js("(()=>{const A=sil.app,W=A.scene;return A.L.spot(W.sx,0,0).x-A.L.spot(0,0,0).x})()"); self.tap('#both'); self.beat(6); self.drag((x, y), (x + w * .96, y), up=False); self.shot('r2'); self.finger('up'); self.until("document.querySelector('#slip').classList.contains('run')", 8, '밀어서 듣기')
        else: self.tap('#both'); self.beat(6); self.tap('#slip')
        self.beat(5); self.shot('r3'); self.do('왜 그럴까요'); self.h2('왜 부딪혔을까요'); time.sleep(.6); self.shot('r4'); self.opt('서로 다른 화음'); self.h2('같은 바닥 위에'); time.sleep(.6); self.shot('r5'); self.do('다음')
    def catch(self): # 주제가 들어올 때마다 한 번씩
        for b in (48, 68, 102, 130):
            self.beat(b)
            if self.mode == 'key': self.stage(); self.g.keyboard.press(' ')
            elif self.mode in ('button', 'nogl'): self.tap('#btDo')
            else: self.poke(self.size[0] * .5, self.size[1] * .55)
            self.until("document.querySelector('#where').innerText.includes('붙잡았어요')", 4, f'{b}박에 붙잡기')
    def fugue(self):
        self.enter('fugue'); self.h2('혼자 시작해요'); time.sleep(.4); self.shot('u0'); self.opt('듣기'); self.beat(27, 40); self.shot('u1'); self.opened(); self.opt('더 낮게'); self.h2('더 낮은 곳에서'); time.sleep(1); self.shot('u2'); self.do('다음')
        self.h2('주제가 들어올 때'); time.sleep(.4); self.shot('u3'); self.opt('들어 보기'); self.catch(); self.shot('u4'); self.skip(147.5); self.h2('4번 붙잡았어요', 40); time.sleep(1.4); self.shot('u5'); self.do('다음')
        self.h2('아홉 번 들어와요'); time.sleep(.8); self.shot('u6')
        if self.mode in HAND: self.poke(*self.at('[(252-W.t)*W.sx,0,0]'))
        else: self.tap('#play .opt[data-e="8"]')
        self.until("document.querySelector('#who')", 8, '마지막 목소리'); time.sleep(1.2); self.shot('u7'); self.opt('베이스'); self.h2('베이스가 불러요'); self.do('아홉 번 포개기'); self.h2('앞뒤로 포갰어요'); time.sleep(2.2); self.shot('u8')
        if self.mode in HAND: x, y = self.size[0] * .5, self.size[1] * .62; self.drag((x, y), (x, y - self.size[1] * .24), up=False); self.shot('u9'); self.finger('up')
        else: self.do('높이 맞추기')
        self.h2('한 줄로 모였어요'); time.sleep(1.6); self.shot('u10'); self.do('다음')
    # ---- 4차시
    def spring(self, calls=((0, 11), (14, 23), (26, 37), (40, 51))): # 부르고 놓는 자리(박)
        self.enter('spring'); self.h2('누르면 모두가'); time.sleep(.5); self.shot('p0')
        for i, (a, z) in enumerate(calls):
            if i: self.beat(a)
            self.grab(); self.beat(a + 1.2 if i else 1.2, 30); self.shot(f'p{i + 1}') if i < 2 else None; self.beat(z); self.drop(); time.sleep(.25)
        self.skip(51.4); self.h2('같은 멜로디예요', 40); time.sleep(.8); self.shot('p5'); self.opt('조금씩 키우면'); self.beat(18); self.shot('p6'); self.skip(24.2); self.h2('조금씩 커지는 것', 30); time.sleep(.3); self.do('다음')
    def tutti(self):
        if not self.video: self.js('(()=>{const t=setInterval(()=>{if(window.sil&&sil.app){sil.app.noVid=true;clearInterval(t)}},50)})()') # 영상 없이 화면 소리로
        self.enter('tutti'); self.h2('비발디는 언제'); time.sleep(.5); self.shot('q0'); self.grab(); self.beat(30, 30); self.shot('q1'); self.beat(51.7); self.drop(); self.beat(60); self.shot('q2'); self.beat(108.2); self.grab(); self.skip(121.6); self.until("sil.app.D.ear.tutti", 30, '가려듣기 끝'); self.drop(); self.h2('비발디와 같았어요'); time.sleep(1.2); self.shot('q3'); self.do('다음')
        self.h2('모두는 돌아올 때마다'); time.sleep(.6); self.shot('q4')
        for i, b in enumerate((108, 160, 220)):
            if self.mode in HAND: self.poke(*self.at(f'[({b + 6.4}-329)*W.sx,0,.2]'))
            else: self.tap(f'#play .opt[data-r="{i}"]')
            if self.video: self.until(f"document.querySelector('[data-r=\"{i}\"]').classList.contains('run')&&sil.app.clip&&sil.app.clip.st===1", 40, '영상'); time.sleep(5)
            else: self.beat(b + 6.4)
            if i == 1: self.shot('q5')
        self.opened(); self.shot('q6'); self.opt('3번이 어둡다'); self.h2('어두운 단조로'); time.sleep(1.4); self.shot('q7')
        if self.mode in HAND: self.poke(*self.at('[(190-329)*W.sx,0,0]'))
        else: self.opt('처음부터'); time.sleep(.5); [(self.opt('뒤 대목'), time.sleep(.5)) for _ in range(5)]
        self.until("document.querySelector('#where').innerText.includes('천둥')", 40, '천둥 자리로 감'); time.sleep(.8); self.shot('q8'); self.do('다음')
    def cross(self): # '모두'와 '넷' 사이의 장면 '건너간 악보'(S8). 순서 파일에서 빼면 여기서 할 일이 없어요
        self.on("sil.c.step.row.id!=='tutti'", 25, "'모두'에서 나오기"); t = time.time()
        while self.js("sil.c.step.row.id==='crossing'"):
            assert time.time() - t < 150, '건너간 악보에서 멈춤 ' + self.js('sil.c.step.id')
            if self.js("['pull','wait'].includes(sil.st.mode)"): self.pull()
            time.sleep(.25)
    def four(self):
        if self.js("sil.c.step.row.id==='tutti'||sil.c.step.row.id==='crossing'"): self.cross()
        self.enter('four'); self.h2('반대쪽 끝을 잡은 넷'); time.sleep(.6); self.shot('f0')
        for i, (n, b) in enumerate((('돌아오는 베이스', 25), ('조금 전의 나', 10), ('대답하는 다른 목소리', 21), ('모두', 109.5))):
            if i == 0 and self.mode in HAND: self.poke(*self.at('[0,W.at(0),0]'))
            else: self.opt(n)
            self.h2(n); self.beat(b); time.sleep(.5); self.shot(f'f{i + 1}')
        self.do('다음')
    def unheard(self, picks=('돌아오는 베이스', '대답하는', '모두')):
        self.enter('unheard')
        for i, (a, b) in enumerate(zip(picks, (30, 20, 26))):
            self.h2('누가 잡고 있나요'); time.sleep(.4); self.shot(f'x{i}'); self.opt('듣기'); self.beat(b + .3, 40); self.opened(); self.opt(a); self.h2('바로 알아들었어요'); time.sleep(1.5); self.shot(f'x{i}b')
            if i == 0: self.opt('그림 보며 듣기'); self.beat(8); self.shot('x0c')
            self.do('누구의 곡인지 보기'); self.on(f"document.querySelector('#lsay').innerText.includes('{i + 2}번째')&&sil.lesson.ph==='act'" if i < 2 else "sil.c.step.id!=='unheard'", 25, '작곡가를 만나고 다음 문제로'); time.sleep(.5)
    def give(self, id, note):
        self.enter(id); self.g.fill('#note', note); time.sleep(.6); self.shot('send'); self.do('선생님께 보내기'); self.until("document.querySelector('#st').innerText.includes('보냈어요')", 12, '보냄'); self.shot('sent'); time.sleep(.4); self.do('이어서 하기'); self.until("sil.lesson.ph!=='act'&&sil.st.mode!=='act'", 20, '제출에서 나오기'); time.sleep(1.2); self.shot('after')
    def send3(self): self.give('send3', '같은 베이스 위에 있어서요')
    def lone(self): # '처음 듣는 곡'과 제출 사이의 장면 '혼자 남은 반주자'(S9). 순서 파일에서 빼면 여기서 할 일이 없어요
        self.until("sil.c.step.row.id!=='unheard'", 25, "'처음 듣는 곡'에서 나오기"); t = time.time(); on = "import('/sil/js/scenes/alone.js').then(m=>m.peek().%s)"
        while self.js("sil.c.step.row.id==='alone'"):
            assert time.time() - t < 150, '혼자 남은 반주자에서 멈춤 ' + self.js('sil.c.step.id')
            m, s = self.js('[sil.st.mode,sil.c.step.id]'); time.sleep(.3)
            if m == 'wait' or m == 'pull' and s == 'a-first': self.pull()
            elif m == 'pull': # 꾹 잡고 있다가 놓아요
                key, hand = self.mode == 'key', self.mode in HAND; key and self.js('document.activeElement.blur()')
                self.g.keyboard.down(' ') if key else self.finger('down', *self.js(on % 'knot')) if hand else self.tap('#act')
                t1 = time.time(); time.sleep(1.3)
                while time.time() - t1 < 12 and self.js(f"sil.c.step.id==='{s}'&&sil.st.mode==='pull'") and '놓아' not in self.js(on % 'tip'): time.sleep(.2)
                self.g.keyboard.up(' ') if key else self.finger('up') if hand else self.js(f"sil.c.step.id==='{s}'&&sil.st.mode==='pull'") and self.tap('#act')
            time.sleep(.25)
    def send4(self):
        if self.js("['unheard','alone'].includes(sil.c.step.row.id)"): self.lone()
        self.give('send4', '맨 아래가 또 나와서요'); self.reading('ending'); self.until("sil.c.step.id==='v-first'", 9, '마지막 직조'); time.sleep(1.2); self.shot('end')

# 지금 들리는 박
SPY = "(()=>{let b=-1;Object.defineProperty(window,'__b',{value:()=>b,configurable:true});const t=()=>{const A=window.sil&&sil.app;b=A&&A.seq&&A.seq.run?A.seq.raw:-1;requestAnimationFrame(t)};t()})()"
RIGHT = {3: ['bell', 'why', 'ans', 'catch'], 4: ['tutti', 'un1', 'un2', 'un3']}

def lesson(o, mode, size):
    t0 = time.time(); say = lambda s: print(f'  [{MODES[mode]} {size[0]}x{size[1]}] {s} ({time.time() - t0:.0f}초)', flush=True); L = TODO[o.lesson]; a, z = o.start or L[0], o.end or L[-1]
    with sync_playwright() as play:
        p = Pupil3(play, o.base, o.hub, mode, size, o.shots, num=(1, 5 + o.lesson - 3, 1 + list(MODES).index(mode)), name=f'시험{MODES[mode][:2]}'); p.fast, p.video = o.fast, o.video
        try:
            p.g.add_init_script(SPY); p.open(a); p.login(); say('로그인')
            if mode == 'mute': p.tap('#snd')
            for id in L[L.index(a):L.index(z) + 1]: getattr(p, id)(); say(f'{id} 끝')
            if a == L[0] and z == L[-1]: bad = p.js(f"{json.dumps(RIGHT[o.lesson])}.filter(k=>!(sil.app.D.ear[k]||{{}}).ok)"); assert not bad, f'맞혔는데 점수가 없음: {bad}'
            ok = not p.errs; say('통과 ' + json.dumps(p.js("sil.app.D.ear")) if ok else f'오류: {p.errs}'); return ok
        except Exception as e: say(f'실패: {str(e)[:700]} {p.errs}'); return False
        finally: p.close()

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--base', default=BASE); a.add_argument('--hub', default=HUB); a.add_argument('--lesson', type=int, default=3); a.add_argument('--mode', default=','.join(MODES)); a.add_argument('--size', default='1180x820'); a.add_argument('--from', dest='start'); a.add_argument('--to', dest='end'); a.add_argument('--shots'); a.add_argument('--jobs', type=int, default=3); a.add_argument('--fast', action='store_true'); a.add_argument('--video', action='store_true', help='돌아오는 모두를 유튜브 영상으로 들어요(인터넷이 있어야 해요)'); o = a.parse_args()
    jobs = [(m, tuple(map(int, s.split('x')))) for m in o.mode.split(',') for s in o.size.split(',')]
    with ThreadPoolExecutor(o.jobs) as ex: r = list(ex.map(lambda j: lesson(o, *j), jobs))
    print('모두 통과' if all(r) else f'실패 {r.count(False)}'); sys.exit(0 if all(r) else 1)
