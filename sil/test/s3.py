"""[S3] 1차시를 진짜 크롬에서 학생처럼 처음부터 끝까지 해 봐요(진짜 시각으로). 준비: pip install playwright, 크롬.

  python -m http.server 8781                 (저장소 맨 위에서)
  python test/mock_hub.py 8783               (시험용 허브. 진짜 허브에는 보내지 않아요)
  python sil/test/s3.py                      손가락, 단추, 자판, 소리 없이, 움직임 줄이기, 3D 없이로 1차시를 지나가요
  python sil/test/s3.py --mode touch,key --size 390x844 --from air --shots out/s3
"""
import argparse, json, os, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
MODES = {'touch': '손가락', 'button': '단추', 'key': '자판만', 'mute': '소리 없이', 'calm': '움직임 줄이기', 'nogl': '3D 없이', 'gl1': 'WebGL2 없이'}
NOGL = "{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /^webgl/.test(t)?null:g.call(this,t,...a)}}"
GL1 = "{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t==='webgl2'?null:g.call(this,t,...a)}}"

class Pupil:
    def __init__(self, play, base, hub, mode, size, shots=None, num=(1, 7, 12), name='시험이', url='', soft=False):
        self.mode, self.size, self.shots, self.errs, self.n = mode, size, shots, [], 0
        args = ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] + (['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] if soft else [])
        self.b = play.chromium.launch(channel='chrome', args=args); touch = mode == 'touch'
        self.x = self.b.new_context(viewport={'width': size[0], 'height': size[1]}, has_touch=touch, reduced_motion='reduce' if mode == 'calm' else 'no-preference'); g = self.g = self.x.new_page(); g.set_default_timeout(9000)
        if mode in ('nogl', 'gl1'): g.add_init_script(NOGL if mode == 'nogl' else GL1)
        g.on('pageerror', lambda e: self.errs.append((getattr(e, 'stack', None) or str(e))[:500])); g.on('console', lambda m: self.errs.append(m.text[:300]) if m.type == 'error' and 'favicon' not in m.text and 'ERR_' not in m.text else None)
        self.cdp = self.x.new_cdp_session(g); self.url = f'{base}/sil/?hub={hub}{url}'; self.who = (num, name)
    def open(self, hash=''):
        self.g.goto(self.url + ('#' + hash if hash else '')); self.g.wait_for_function('window.sil&&sil.st', timeout=30000)
    def login(self):
        g, (num, name) = self.g, self.who; g.wait_for_selector('.cr-card', timeout=10000)
        for q, v in zip(('#crGrade', '#crClass', '#crNo'), num): g.select_option(q, str(v))
        g.fill('#crName', name); g.get_by_role('button', name='시작하기').click(); g.wait_for_selector('.cr-card', state='detached', timeout=8000)
    def js(self, s): return self.g.evaluate(s)
    def until(self, s, t=20, what=''):
        try: self.g.wait_for_function(s, timeout=t * 1000)
        except Exception: self.shot('stuck'); raise AssertionError(f'기다려도 안 됨: {what or s} / {self.where()}')
    def where(self): return self.js("({mode:sil.st.mode,step:sil.c.step.id,ph:sil.lesson.ph,k:sil.app&&sil.app.st,h2:(document.querySelector('#lsay h2')||{}).innerText,do:document.querySelector('#btDo').innerText,where:document.querySelector('#where').innerText,strip:document.querySelector('#strip').innerText})")
    def shot(self, name):
        if self.shots: Path(self.shots).mkdir(parents=True, exist_ok=True); self.n += 1; self.g.screenshot(path=f'{self.shots}/{self.mode}-{self.size[0]}-{self.n:02d}-{name}.png')
    def inside(self, x, y): return min(self.size[0] - 2, max(2, x)), min(self.size[1] - 2, max(2, y)) # 손가락은 화면 밖으로 못 나가요
    # 손가락 하나
    def finger(self, t, x=0, y=0):
        if self.mode == 'touch': self.cdp.send('Input.dispatchTouchEvent', {'type': {'down': 'touchStart', 'move': 'touchMove', 'up': 'touchEnd'}[t], 'touchPoints': [] if t == 'up' else [{'x': x, 'y': y, 'id': 1}]})
        else: m = self.g.mouse; m.move(x, y) if t != 'up' else None; m.down() if t == 'down' else m.up() if t == 'up' else None
    def tap(self, q):
        e = self.g.locator(q).first; e.wait_for(state='visible', timeout=9000)
        if self.mode == 'key': e.focus(); self.g.keyboard.press('Enter')
        elif self.mode == 'touch': b = e.bounding_box(); self.finger('down', b['x'] + b['width'] / 2, b['y'] + b['height'] / 2); self.finger('up')
        else: e.click()
    def do(self, label=None, t=20):
        if label: self.until(f"(()=>{{const b=document.querySelector('#btDo');return !b.hidden&&!b.disabled&&b.innerText.includes({json.dumps(label)})}})()", t, f'단추 {label}')
        time.sleep(.36); self.tap('#btDo')
    # 어두운 화면의 걸음 하나(프롤로그와 활동의 문)
    def pull(self):
        g = self.g; self.until("sil.st.mode==='pull'||sil.st.mode==='wait'", 20, '당길 차례'); time.sleep(.45)
        if self.js("sil.st.mode") == 'wait' or self.mode in ('button', 'nogl', 'calm'): self.tap('#act'); return
        if self.mode == 'key': self.js("document.activeElement.blur()"); g.keyboard.down(' '); time.sleep(2.2); g.keyboard.up(' '); return
        p = self.js("({x:sil.hand.x,y:sil.hand.y,p:sil.path()})"); d = p['p'] or {}; self.finger('down', p['x'], p['y'])
        if 'hold' in d: time.sleep(d['hold'] + .3)
        else:
            for i in range(1, 26): self.finger('move', *self.inside(p['x'] + d['dx'] * i / 25, p['y'] + d['dy'] * i / 25)); time.sleep(.016)
            time.sleep(.75)
        self.finger('up')
    def prologue(self):
        end = time.time() + 90
        while time.time() < end:
            id, mode = self.js('[sil.c.step.id,sil.st.mode]')  # 한 번에 물어봐야 그 사이에 넘어간 글의 문을 미리 열지 않아요
            if id == 'when' and mode == 'pull': return
            if mode in ('pull', 'wait'): self.pull()
            time.sleep(.25)
        raise AssertionError('프롤로그가 끝나지 않음: ' + self.js("sil.c.step.id+' '+sil.st.mode"))
    # [S15] 배우는 글: 문을 열고 문단을 다 읽고 나가요
    def reading(self, id, quick=.5):
        self.until(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'", 25, f'{id}의 문'); time.sleep(.5); self.shot(f'{id}-gate'); self.pull(); self.until("document.body.classList.contains('reading')", 6, f'{id}의 글')
        N = self.js("document.querySelectorAll('#read li').length")
        for n in range(N):
            time.sleep(quick); now = self.js("[...document.querySelectorAll('#read li')].findIndex(l=>l.className==='now')"); assert now == n, (id, n, now); self.shot(f'{id}-{n + 1}')
            if self.mode == 'key': self.g.keyboard.press('ArrowRight' if n < N - 1 else 'Enter')
            else: self.tap('#read .next')
        self.until(f"sil.c.step.id!=='{id}'", 9, f'{id} 다음'); assert not self.js("document.body.classList.contains('reading')||!!document.querySelector('#read')")
    # 활동 안에서 조각을 잡기와 놓기
    def grab(self):
        if self.mode == 'key': self.js("document.querySelector('#hit').focus()"); self.g.keyboard.down(' ')
        elif self.mode in ('button', 'nogl'): b = self.g.locator('#btDo').bounding_box(); self.finger('down', b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
        else: self.at = (self.size[0] * .62, self.size[1] * .6); self.finger('down', *self.at)
    def drop(self):
        if self.mode == 'key': self.g.keyboard.up(' ')
        else: self.finger('up')
    def hold_until(self, js, t=30): self.grab(); self.until(js, t, js); self.drop()
    def enter(self, id): self.on(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'", 25, f'{id}의 문'); time.sleep(.5); self.shot(f'{id}-gate'); self.pull(); self.meet(id); self.until("sil.lesson.ph==='act'", 20, f'{id} 들어가기'); time.sleep(.8)
    # [S14] 작곡가: 들어갈 때 두 문장과 물러난 뒤의 물음, 나올 때 한 문장. 단추(자판으로는 스페이스)로 이어 가요
    def meet(self, id, lines=2):
        if id not in ('air', 'dido', 'canon', 'fugue', 'spring' if lines == 2 else 'tutti'): return
        self.until(f"document.querySelectorAll('#tell .tale p').length==={lines}&&!document.querySelector('#tell button').hidden", 20, f'{id} 작곡가의 글'); time.sleep(.6); self.shot(f'{id}-{"in" if lines == 2 else "out"}')
        press = self.nod; press()
        if lines == 2: self.until("document.querySelector('#tell .tale.then')&&!document.querySelector('#tell button').hidden", 9, f'{id} 물러난 뒤의 글'); time.sleep(.6); self.shot(f'{id}-then'); press()
    def bye(self, id): self.meet(id, 1)
    def nod(self): self.g.keyboard.press(' ') if self.mode == 'key' else self.tap('#tell button')
    # 다음 자리로 갈 때까지. 가는 길에 작곡가의 글이 떠 있으면 단추를 눌러 지나가요
    def on(self, js, t=25, what=''):
        end = time.time() + t
        while not self.js(f'!!({js})'):
            if time.time() > end: self.until(js, .1, what)
            if self.js("(()=>{const e=document.querySelector('#tell');return !!e&&!e.hidden&&!e.querySelector('button').hidden})()"): time.sleep(.6); self.nod()
            time.sleep(.06)
    def opt(self, text): self.tap(f'#play .opt:has-text("{text}")')
    def h2(self, t, sec=12): self.until(f"((document.querySelector('#lsay h2')||{{}}).innerText||'').replace(/[\\u2060\\u200a]/g,'').replace(/\\s+/g,' ').includes({json.dumps(t)})", sec, f'제목 {t}')

    def air(self, k=4):
        self.enter('air'); self.shot('grab'); time.sleep(.3); self.hold_until(f"sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>={k + .35}"); self.h2('왜일까요'); self.shot('why'); time.sleep(.4)
        self.opt('소리가 점점'); time.sleep(.2); assert '크기는' in self.js("document.querySelector('#where').innerText"); self.opt('보이지 않는'); self.h2('파♯ 하나'); time.sleep(5.2); self.shot('unveil'); self.do('다음')
        self.h2('반대쪽 끝을 잡아요'); time.sleep(.5); self.swap(); self.do('다음'); self.h2('쉬지 않고 걸어요'); time.sleep(.8); self.shot('live'); self.do('다음'); self.bye('air')
    def swap(self):
        if self.mode in ('key', 'button', 'nogl'):
            self.grab() if self.mode == 'key' else self.tap('#btDo'); time.sleep(.9)
            for key, n in (('ArrowUp', 11), ('ArrowUp', 1)):
                for _ in range(n): self.g.keyboard.press(key); time.sleep(.08)
            for _ in range(8):
                if self.js("Math.abs(66-sil.app.scene.lo)<.1"): self.g.keyboard.press('ArrowDown')
            time.sleep(.2); self.to(52); time.sleep(.9); self.to(50); time.sleep(1.2); self.shot('swap'); self.drop() if self.mode == 'key' else self.tap('#btDo')
        else:
            x = self.size[0] * .6; Y = lambda m: self.js(f"(()=>{{const A=sil.app,W=A.scene,p=A.L.spot(0,W.Y({m}),0);return p.y}})()"); self.finger('down', x, Y(50)); self.until('sil.app.scene.run', 15, '끝 바꾸기의 소리'); time.sleep(.5); self.finger('move', x, Y(52)); time.sleep(1); self.finger('move', x, Y(50)); time.sleep(1.2); self.shot('swap'); self.finger('up')
        self.h2('음악의 느낌을 움직여요'); time.sleep(.4); self.shot('swap2')
    def to(self, m):
        for _ in range(20):
            v = self.js('sil.app.scene.lo');
            if abs(v - m) < .1: return
            self.g.keyboard.press('ArrowUp' if v < m else 'ArrowDown'); time.sleep(.05)
    def ropes(self):
        "무대를 바꾸는 줄: 문에서 당겨 들어가 디도의 문이 나올 때까지"
        self.until("sil.c.step.id==='r-stage'&&sil.st.mode==='pull'", 25, 'r-stage'); time.sleep(.9); self.shot('ropes'); t = time.time()
        while self.js('sil.c.step.id') != 'dido' and time.time() - t < 120:
            if self.js('sil.st.mode') in ('pull', 'wait'):
                w = self.js('sil.c.step.id'); time.sleep(.45); self.pull()
                try: self.g.wait_for_function(f"sil.c.step.id!=='{w}'", timeout=9000)
                except Exception: pass
            time.sleep(.2)
        self.until("sil.c.step.id==='dido'&&sil.st.mode==='pull'", 20, 'dido'); time.sleep(.9); s = self.js("document.querySelector('#say').innerText"); assert '디도의 탄식' in s and '이번에도' not in s and '퍼셀' not in s and '에어' not in s, f'디도의 문: {s}'
    def dido(self, k=5): self.enter('dido'); self.shot('dido'); time.sleep(.3); self.hold_until(f"sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>={k + .6}"); self.h2('풀어 주었어요'); time.sleep(5.6); self.shot('dido2'); self.do('다음'); self.bye('dido')
    def ear(self, picks=('위쪽', '아래쪽', '둘 다')):
        self.enter('ear1')
        for i, a in enumerate(picks):
            self.shot(f'ear{i}'); self.opt('듣기'); self.until("!document.querySelector('#play .opt[data-i]').disabled", 20, '보기 켜짐'); time.sleep(.35); self.opt(a); self.h2('바로 알아들었어요'); time.sleep(1.9); self.shot(f'ear{i}b'); self.do('다음')
            time.sleep(.5)
    def send(self, note='베이스가 움직여서요'):
        self.enter('send1'); self.g.fill('#note', note); self.shot('send'); self.do('선생님께 보내기'); self.until("document.querySelector('#st').innerText.includes('보냈어요')", 12, '보냄'); self.shot('sent')
    def close(self): self.b.close()

def hub(url, path): return json.loads(urllib.request.urlopen(url + path, timeout=5).read().decode() or 'null')

def lesson(o, mode, size):
    t0 = time.time(); say = lambda s: print(f'  [{MODES[mode]} {size[0]}x{size[1]}] {s} ({time.time() - t0:.0f}초)', flush=True)
    with sync_playwright() as play:
        p = Pupil(play, o.base, o.hub, mode, size, o.shots, num=(1, 7, 1 + list(MODES).index(mode)), name=f'시험{MODES[mode][:2]}')
        try:
            p.open(o.start if o.start != 'one' else ''); p.login(); say('로그인')
            if mode == 'mute': p.tap('#snd')
            todo = ['one', 'when', 'air', 'bass', 'ropes', 'dido', 'heart', 'ear1', 'send1']; todo = todo[todo.index(o.start):]
            for id in todo: {'one': p.prologue, 'air': p.air, 'ropes': p.ropes, 'dido': p.dido, 'ear1': p.ear, 'send1': p.send}.get(id, lambda: p.reading(id))(); say(f'{id} 끝')
            ok = not p.errs; say('통과' if ok else f'오류: {p.errs}'); return ok
        except Exception as e: say(f'실패: {str(e)[:700]} {p.errs}'); return False
        finally: p.close()

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--base', default=os.environ.get('SIL_BASE', 'http://localhost:8781')); a.add_argument('--hub', default=os.environ.get('SIL_HUB', 'http://localhost:8783/')); a.add_argument('--mode', default=','.join(MODES)); a.add_argument('--size', default='1180x820'); a.add_argument('--from', dest='start', default='one'); a.add_argument('--shots'); a.add_argument('--jobs', type=int, default=3); o = a.parse_args()
    jobs = [(m, tuple(map(int, s.split('x')))) for m in o.mode.split(',') for s in o.size.split(',')]
    with ThreadPoolExecutor(o.jobs) as ex: r = list(ex.map(lambda j: lesson(o, *j), jobs))
    print('모두 통과' if all(r) else f'실패 {r.count(False)}'); sys.exit(0 if all(r) else 1)
