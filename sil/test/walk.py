"""시대 장면(프롤로그와 배우는 글)을 진짜 크롬으로 처음부터 끝까지 지나가며 그림을 찍고, 오류와 메모리를 재요. 준비: pip install playwright pillow numpy, 크롬.

  python sil/test/walk.py                         여섯 가지로 지나가기 + 메모리(세 바퀴). 결과는 sil/test/out/now/
  python sil/test/walk.py --mode touch,key        고른 것만: touch 터치, button 단추, key 키보드만, mute 소리 없이, calm 움직임 줄이기, nogl 3D 없이, memory
  python sil/test/walk.py --size 820x1180         화면 크기. 여러 개는 쉼표로
  python sil/test/walk.py --ref 0e02151 --mode touch    그 커밋의 sil/을 꺼내 똑같이 지나가요(out/0e02151/). 견주기는 same.py
  python sil/test/walk.py --soft                  그래픽 장치 없이(CPU로만) 그리기

시각과 무작위를 고정해서 몇 번을 돌려도 같은 그림이 나와요. 그래서 속도는 재지 않아요(속도는 speed.py와 test/perf_check.py).
"""
import argparse, base64, functools, http.server, io, json, re, shutil, subprocess, sys, tarfile, threading, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
SIL, ROOT, OUT = HERE.parent, HERE.parent.parent, HERE / 'out'
SOFT = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
NAMES = {'touch': '터치', 'button': '단추', 'key': '키보드만', 'mute': '소리 없이', 'calm': '움직임 줄이기', 'nogl': '3D 없이', 'memory': '메모리'}

# 시계, 무작위, 소리의 시각을 손으로 돌려요. K.tick(ms)만큼만 시간이 가요
CLOCK = r'''(() => {
  const ch = new MessageChannel(), wait = []; ch.port1.onmessage = () => wait.shift()(); const turn = () => new Promise((r) => { wait.push(r); ch.port2.postMessage(0); });
  let now = 1000, id = 1, seed = 7; const T = new Map(); let R = new Map();
  const K = window.__k = { log: [], quiet: false, sound: 0, busy: 0, gl: {}, seen: '' }; for (const n of ['pointerdown', 'pointermove', 'pointerup']) window.addEventListener(n, (e) => { K.seen = n + Math.round(e.clientX) + ',' + Math.round(e.clientY); }, true);
  performance.now = () => now; Date.now = () => 1.767e12 + now; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  window.setTimeout = (f, ms, ...a) => { T.set(id, { t: now + Math.max(0, +ms || 0), f, a }); return id++; };
  window.setInterval = (f, ms, ...a) => { T.set(id, { t: now + ms, f, a, every: Math.max(4, +ms || 0) }); return id++; };
  window.clearTimeout = window.clearInterval = (i) => { T.delete(i); };
  window.requestAnimationFrame = (f) => { R.set(id, f); return id++; }; window.cancelAnimationFrame = (i) => { R.delete(i); };
  K.tick = async (ms) => { const end = now + ms - .01; while (now < end) { while (K.busy) await turn(); now += 1000 / 60; // 소리 파일을 받고 푸는 동안은 시계도 멈춰요
    for (const [i, o] of [...T].sort((a, b) => a[1].t - b[1].t)) if (o.t <= now && T.has(i)) { if (o.every) o.t = now + o.every; else T.delete(i); o.f(...o.a); }
    const L = [...R.values()]; R = new Map(); for (const f of L) f(now); K.promise(); await turn(); } };
  // order.js의 약속: 자리가 시작하고 끝날 때 화면에 보이는 실이 모두 적힌 한 가닥에 겹쳐 있고 적힌 색인지
  // n 보이는 가닥 수, off 적힌 두 끝(화면 아래 끝과 위 끝을 지나는 자리)에서 가장 크게 어긋난 정도(화면 높이에 견준 것), hue 적힌 색 want에서 가장 먼 실의 색, tint 그 차이(0~1)
  K.ends = (s, two, want) => { const r = innerWidth / innerHeight, A = [0, 0, 0], B = [0, 0, 0], rgb = [1, 3, 5].map((k) => parseInt(want.slice(k, k + 2), 16) / 255); let n = 0, off = 0, tint = 0, hue = want;
    for (let i = 0; i < s.N; i++) { if (s.lit(i) < .03) continue; n++; s.ends(i, A, B); const [p, q] = [A, B].map((P) => { const c = s.spot(P); return [(c[0] - .5) * r, .5 - c[1]]; }), at = (y) => p[0] + (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]);
      off = Math.max(off, Math.min(p[1], q[1]) + .5, .5 - Math.max(p[1], q[1]), ...two.map(([x, y]) => Math.abs(at(y) - x)));
      const t = Math.min(1, Math.max(0, s.D[i * 4])), c = rgb.map((_, k) => s.A[i * 12 + 8 + k] * (1 - t) + s.B[i * 12 + 8 + k] * t), d = Math.max(...c.map((v, k) => Math.abs(v - rgb[k]))); if (d > tint) { tint = d; hue = '#' + c.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join(''); } }
    return { n, off: +off.toFixed(3), want, hue, tint: +tint.toFixed(3) }; };
  // 자리가 시작할 때(end면 끝날 때) 실의 색. 사이에 아직 만들지 않은 자리가 있어도 order.js에 적힌 차례대로 세요
  K.dye = (row, end) => { let c = K.raw; for (const r of K.order) { if (r === row && !end) break; c = r.color || c; if (r === row) break; } return c; };
  // 다음 자리로 넘어간 장에는 앞 자리의 실이 이미 없어요. 그래서 장마다 실과 눈을 베껴 두고(past), 자리가 바뀌면 바로 앞 장의 것으로 앞 자리의 끝을 봐요
  const live = (w) => ({ N: w.N, A: w.W.A, B: w.W.B, D: w.W.D, swirl: w.W.swirl, C: w.C, ends: w.W.ends, lit: w.W.lit, spot: w.spot }); let row = null, step = 0, past = null; K.kept = [];
  K.promise = () => { const s = window.sil; if (!s || !s.world || !s.U[0].row || !K.order) return; const o = s.U[s.st.i], v = live(s.world);
    if (o.row !== row) { const end = row && step === s.U.length - 1 && !s.st.i; if (row && (s.st.i > step || end)) K.last(row, past); if (end) { K.promise = () => {}; return; } // 맨 끝에서 처음으로 돌아왔어요
      if (Array.isArray(o.row.first)) K.kept.push({ at: `${o.row.id}의 처음`, ...K.ends(v, o.row.first, K.dye(o.row)) }); }
    row = o.row; step = s.st.i; for (const k of ['A', 'B', 'D']) { const to = past && past[k].length === v[k].length ? past[k] : new Float32Array(v[k].length); to.set(v[k]); v[k] = to; } past = v; };
  K.last = (r, v) => { if (Array.isArray(r.last)) K.kept.push({ at: `${r.id}의 끝`, ...K.ends(v, r.last, K.dye(r, true)) }); }; K.over = () => { if (row) K.last(row, past); K.promise = () => {}; }; // 끝까지 갔어요. 그 뒤에 처음으로 돌아가는 것은 세지 않아요
  const BA = window.BaseAudioContext; if (BA) { Object.defineProperty(BA.prototype, 'currentTime', { get: () => now / 1000 }); for (const k of ['outputLatency', 'baseLatency']) Object.defineProperty(AudioContext.prototype, k, { get: () => 0 });
    // 소리가 끝났다는 알림도 우리 시계로(진짜 소리는 진짜 시간으로 흘러서, 컴퓨터가 바쁘면 다음 소리가 앞당겨져요). 우리 시계로 끝난 소리는 진짜로도 꺼요. 안 그러면 진짜 시계로는 아직 안 울린 소리가 모두 쌓여서, 기억을 잴 때 새는 것처럼 보여요
    const AS = AudioScheduledSourceNode.prototype, SP = AudioBufferSourceNode.prototype, st = SP.start, sp = AS.stop; Object.defineProperty(AS, 'onended', { get() { return this.__f; }, set(f) { this.__f = f; } });
    AS.stop = function (t = 0) { this.__e = Math.min(this.__e || 1e9, Math.max(t, now / 1000)); return sp.call(this, t); };
    const look = (n) => { if (now / 1000 >= n.__e) { try { sp.call(n, 0); } catch (e) { /* 켜지 않은 소리 */ } if (n.__f) n.__f(new Event('ended')); } else window.setTimeout(() => look(n), 100); }, as = AS.start; // 오실레이터처럼 파일이 아닌 소리는 stop에 적힌 때에 끝나요
    AS.start = function (at = 0) { const s = now / 1000; if (!K.quiet) K.log.push([+s.toFixed(2), +(at - s).toFixed(3), 'made', this.frequency ? +this.frequency.value.toFixed(2) : 0]); this.__e = this.__e || 1e9; window.setTimeout(() => look(this), 100); return as.call(this, Math.max(0, at)); };
    SP.start = function (at = 0, off = 0, d) { const r = this.playbackRate.value, s = now / 1000; if (!K.quiet) K.log.push([+s.toFixed(2), +(at - s).toFixed(3), +off.toFixed(2), +r.toFixed(4)]);
      const all = this.loop ? 1e9 : (this.buffer ? this.buffer.duration : 0) - off; this.__e = Math.min(this.__e || 1e9, Math.max(at, s) + Math.min(all, d == null ? 1e9 : d) / r); window.setTimeout(() => look(this), 100);
      return st.call(this, Math.max(0, at), off, ...(d == null ? [] : [d])); };
    const slow = (o, k) => { const f = o[k]; o[k] = function (...a) { K.busy++; const p = f.apply(this, a), end = () => { K.busy--; }; p.then(end, end); return p; }; }; slow(window, 'fetch'); slow(Response.prototype, 'arrayBuffer');
    const de = BA.prototype.decodeAudioData; BA.prototype.decodeAudioData = function (...a) { K.busy++; const p = de.apply(this, a); p.then(() => { K.sound++; K.busy--; }, () => { K.busy--; }); return p; }; }
  const gc = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, o) { const g = gc.call(this, t, { ...o, preserveDrawingBuffer: true }); if (g && !g.__k && /webgl/.test(t)) { g.__k = 1; for (const n of ['Buffer', 'Texture', 'Program']) { const c = g['create' + n].bind(g), d = g['delete' + n].bind(g); K.gl[n] = K.gl[n] || 0; g['create' + n] = () => { K.gl[n]++; return c(); }; g['delete' + n] = (x) => { if (x) K.gl[n]--; return d(x); }; } } return g; };
  // 지금 어디인지, 여기서 할 손짓은 무엇인지
  K.info = () => { const s = window.sil, o = s.U[s.st.i], w = innerWidth, h = innerHeight, L = (o.len || .3) * Math.min(w, h * 1.1);
    const path = s.path ? s.path() : o.k === 0 ? { dx: .16 * h, dy: .03 * h } : { dx: o.dir ? o.dir[0] * L * 1.02 : 0, dy: o.dir ? o.dir[1] * L * 1.02 : 0 };
    return { i: s.st.i, id: o.id, mode: s.st.mode, last: s.st.i === s.U.length - 1, x: s.hand.x, y: s.hand.y, path, goal: s.goal ? s.goal() : null, N: s.world ? s.world.N : 0 }; };
  K.look = () => { const $ = (q) => document.querySelector(q), t = $('#tip'), y = $('#say'), a = $('#act'); return { say: y.classList.contains('off') ? '' : y.innerHTML, tip: +t.style.opacity ? t.textContent + ' ' + t.style.transform : '', act: a.hidden ? '' : a.textContent, back: !$('#back').hidden, aria: $('#hit').getAttribute('aria-label') }; };
  K.shot = () => { const c = document.querySelector('canvas'); return c && c.offsetParent !== undefined && c.style.display !== 'none' && c.width ? c.toDataURL('image/png').split(',')[1] : ''; };
})()'''
NOGL = "HTMLCanvasElement.prototype.getContext=()=>null;"
NOSOUND = "window.AudioContext=window.webkitAudioContext=undefined;"


class Quiet(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.mjs': 'text/javascript'}

    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128  # 여러 창이 한꺼번에 받으러 와도 놓치지 않게

    def handle_error(self, request, client_address):  # 창이 먼저 닫혀 끊긴 것은 알리지 않아요
        if not isinstance(sys.exc_info()[1], ConnectionError):
            super().handle_error(request, client_address)


def serve(folder):
    s = Server(('127.0.0.1', 0), functools.partial(Quiet, directory=str(folder)))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, f'http://127.0.0.1:{s.server_port}'


def checkout(ref):
    """그 커밋의 sil/을 out/ 아래에 꺼내요(저장소는 건드리지 않아요)"""
    ref = subprocess.run(['git', '-C', str(ROOT), 'rev-parse', '--short=10', ref + '^{commit}'], capture_output=True, check=True, text=True).stdout.strip()
    to = OUT / f'src-{ref}'
    if not to.exists():
        data = subprocess.run(['git', '-C', str(ROOT), 'archive', ref, 'sil'], capture_output=True, check=True).stdout
        tarfile.open(fileobj=io.BytesIO(data)).extractall(to)
    return to


class Walk:
    def __init__(self, browser, base, mode, size, out, hash='', shots=True):
        self.mode, self.size, self.out, self.shots, self.n, self.rows, self.errors = mode, size, out, shots, 0, [], []
        w, h = size
        self.cx = browser.new_context(viewport={'width': w, 'height': h}, has_touch=True, reduced_motion='reduce' if mode == 'calm' else 'no-preference')
        self.cx.add_init_script(CLOCK + (';' + NOGL if mode == 'nogl' else '') + (';' + NOSOUND if mode == 'mute' else ''))
        if mode == 'mute':
            self.cx.route(re.compile(r'\.mp3'), lambda r: r.abort())
        p = self.p = self.cx.new_page()
        self.cdp = self.cx.new_cdp_session(p)
        p.on('pageerror', lambda e: self.errors.append(str(e)[:200]))
        # 3D 장치의 잘못된 부름(INVALID_ENUM 같은 것)은 크롬이 오류가 아니라 경고로 적어요
        p.on('console', lambda m: self.errors.append(m.text[:200]) if (m.type == 'error' or 'INVALID_' in m.text) and not (mode == 'mute' and 'ERR_FAILED' in m.text) else None)
        p.on('response', lambda r: self.errors.append(f'{r.status} {r.url}') if r.status >= 400 else None)
        busy = set()
        p.on('request', lambda r: busy.add(r))
        for end in ('requestfinished', 'requestfailed'):
            p.on(end, lambda r: busy.discard(r))
        out.mkdir(parents=True, exist_ok=True)
        try:
            p.goto(f'{base}/sil/?teacher&acts=0{"#" + hash if hash else ""}', wait_until='load', timeout=60000)
        except Exception as e:
            self.errors.append(f'쪽이 열리지 않음: {str(e).splitlines()[0]} 덜 받은 것 {[r.url.split("/")[-1] for r in busy]}')
        self.open = self.until('!!(window.sil&&sil.st)')
        if self.open and p.evaluate('!!sil.U[0].row'):  # 차례 파일이 생기기 전의 커밋에는 약속이 없어요
            p.evaluate("import('/sil/js/order.js').then((m)=>{__k.order=m.ORDER;__k.raw=m.RAW})")
        t = time.time()
        while busy and time.time() - t < 10:  # 그림과 소리 파일까지 받아 두고 시작해야 몇 번을 돌려도 같아요
            p.wait_for_timeout(30)

    def until(self, js, fail='화면이 열리지 않음', sec=40):
        """쪽 안의 시계는 멈춰 있으니 바깥 시계로 기다려요"""
        end = time.time() + sec
        while time.time() < end:
            try:
                if self.p.evaluate(js):
                    return True
            except Exception:  # 쪽이 아직 열리는 중
                pass
            time.sleep(.03)
        self.errors.append(fail)
        return False

    def tick(self, ms):
        self.p.evaluate('ms=>__k.tick(ms)', ms)

    def info(self):
        return self.p.evaluate('__k.info()')

    def snap(self, name, whole=False):
        look = self.p.evaluate('__k.look()')
        self.rows.append({'n': self.n, 'name': name, **look})
        if self.shots:
            png = self.p.evaluate('__k.shot()')
            if png:
                (self.out / f'{self.n:03d}.png').write_bytes(base64.b64decode(png))
            if whole:
                self.until('[...document.images].every(i=>i.complete)', '그림이 받아지지 않음')
                self.p.screenshot(path=str(self.out / f'full-{self.n:03d}.jpg'), type='jpeg', quality=86, animations='disabled')
        self.n += 1

    def finger(self, kind, x=0, y=0):
        """진짜 터치. 브라우저가 손짓을 모아 두었다 보내기도 해서, 쪽에 닿은 것을 보고 나서 시계를 돌려요"""
        x, y = round(x), round(y)
        self.cdp.send('Input.dispatchTouchEvent', {'type': 'touch' + kind, 'touchPoints': [] if kind == 'End' else [{'x': x, 'y': y}]})
        want, end = 'pointerup' if kind == 'End' else ('pointerdown' if kind == 'Start' else 'pointermove') + f'{x},{y}', time.time() + .25
        while not self.p.evaluate('__k.seen').startswith(want) and time.time() < end:
            pass

    def sound(self):
        """첫 손짓에 소리를 푸는 데 진짜 시간이 걸려요. 다 풀릴 때까지 시계를 세워 둬요"""
        if self.mode != 'mute':
            self.until('__k.sound>0', '소리가 풀리지 않음')

    def pull(self, a, first):
        """지금 장면의 손짓을 한 번. 넘어가는 중간도 찍어요"""
        m, name, path = self.mode, a['id'], a['path']
        if m in ('button', 'key', 'mute', 'nogl'):
            if m == 'key':
                self.p.keyboard.press('Space', delay=30)
            elif m == 'button' or m == 'nogl':
                self.p.click('#act')
            else:
                b = self.p.locator('#act').bounding_box()
                self.p.mouse.move(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
                self.p.mouse.down()
            if first:
                self.sound()
            for k in range(3):
                self.tick(400)
                self.snap(f'{name} 당김{k + 1}')
            if m == 'mute':
                self.tick(900)
                self.p.mouse.up()
        else:
            x, y, n, V = a['x'], a['y'], 30, self.p.viewport_size
            self.finger('Start', x, y)
            if first:
                self.sound()
            hold = path.get('hold', 0)
            for k in range(1, n + 1):
                if not hold:
                    self.finger('Move', min(V['width'] - 2, max(2, x + path['dx'] * k / n)), min(V['height'] - 2, max(2, y + path['dy'] * k / n)))  # 손가락은 화면 밖으로 못 나가요
                self.tick(max(33, hold * 1000 / n))
                if k in (10, 20, 30):
                    self.snap(f'{name} 당김{k // 10}')
            self.finger('End')
        for k in range(5):
            self.tick(180)
            self.snap(f'{name} 놓은 뒤{k + 1}')

    def lap(self, limit=400):
        """처음부터 끝까지. 끝에 닿으면 True"""
        self.seen = []
        if not self.open:
            return False
        self.tick(1200)
        first = not getattr(self, 'began', False)
        self.began = True
        seen, still = self.seen, 0
        while still < limit:
            a = self.info()
            if a['id'] not in seen:
                seen.append(a['id'])
                still = 0
            if a['mode'] == 'pull':
                self.tick(900)
                a = self.info()
                if a['mode'] != 'pull':  # 다 당긴 뒤에도 춤이 끝날 때까지 이어지다가, 기다리는 사이에 넘어간 것(춤추는 길)
                    continue
                self.snap(f'{a["id"]} 쉼', True)
                at = self.p.evaluate('sil.st.p')
                self.pull(a, first)
                first = False
                still += limit // (16 if self.p.evaluate('sil.st.p') > at + .02 else 8)  # 여덟 번 당겨도 그대로면 막힌 것. 한 음씩 나아가는 걸음(바람을 넣는 사람)은 열여섯 번까지
            elif a['mode'] == 'wait' and self.p.evaluate("document.body.classList.contains('reading')"):
                self.read(a['id'])
                if a['last']:
                    return True
            elif a['mode'] == 'wait':
                self.tick(1200)
                self.snap(f'{a["id"]} 기다림', True)
                if a['last']:
                    self.p.evaluate('__k.over()')
                    self.finish(a)
                    return True
                if a['id'] == 'show' and self.mode == 'touch':
                    self.strum()
                if self.mode == 'touch' and (a['goal'] or a['id'] == 'show'):
                    self.p.touchscreen.tap(*self.p.evaluate('(()=>{const s=sil.goal?sil.goal():(p=>[p[0]*innerWidth,p[1]*innerHeight])(sil.world.spot([1.35,-3.4,-5.4]));return s})()'))
                elif self.mode == 'key':
                    if self.p.evaluate("document.querySelector('#act').hidden"):  # 단추가 쉬는 동안(보기 번호가 들어가는 중)
                        still += 1
                        continue
                    if not self.tab():
                        return False
                    self.p.keyboard.press('Enter')
                else:
                    self.p.click('#act')
                self.tick(50)
            else:
                self.tick(300)
                self.snap(f'{a["id"]} 가는 중')
            still += 1
        self.errors.append(f'막힘: {self.info()}')
        return False

    def tab(self, most=40):
        """큰 단추까지 탭으로 가요. 앞에 있는 단추의 수는 걸음마다 달라요(칠판의 번호 넣기는 열이 넘어요). 못 닿으면 엉뚱한 단추를 누르지 않고 멈춰요"""
        on = "(e=>!e||e===document.body?'':(e.id?'#'+e.id:'')+' '+(e.textContent||'').trim().slice(0,12))(document.activeElement)"
        way = [self.p.evaluate(on)]
        while not way[-1].startswith('#act ') and len(way) <= most:
            self.p.keyboard.press('Tab')
            way.append(self.p.evaluate(on))
        if way[-1].startswith('#act '):
            return True
        self.errors.append(f'{self.info()["id"]}: 탭 {most}번으로도 큰 단추에 닿지 못함, 지나간 곳 {list(dict.fromkeys(way))}')
        return False

    def read(self, id):
        """배우는 글: 문단을 다 읽고 나가요"""
        N = self.p.evaluate("document.querySelectorAll('#read li').length")
        for n in range(N):
            self.tick(1500)
            self.snap(f'{id} 글{n + 1}', True)
            if self.mode == 'key':
                self.p.keyboard.press('ArrowRight' if n < N - 1 else 'Enter')
            else:
                self.p.click('#read .next')
            self.tick(300)
        self.snap(f'{id} 나가는 중')
        for _ in range(20):  # 인형이 다 내려가고 실 한 가닥이 남을 때까지
            self.tick(150)
            if not self.p.evaluate("document.body.classList.contains('reading')"):
                return

    def strum(self):
        c = self.p.evaluate('sil.world?(p=>[p[0]*innerWidth,p[1]*innerHeight])(sil.world.spot([-1,-2.2,-15.2])):null')
        if not c:
            return
        x, y = c[0], c[1] - 40
        self.finger('Start', x, y)
        for k in range(12):
            self.finger('Move', x + k * 2, y + k * 8)
            self.tick(33)
        self.snap('show 줄 뜯기')
        self.finger('End')
        self.tick(400)

    def finish(self, a):
        """마지막 실을 뜯고 대답을 기다려요"""
        if self.mode in ('touch', 'calm'):
            self.finger('Start', a['x'], a['y'])
            for k in range(1, 12):
                self.finger('Move', a['x'] + k * 8, a['y'] + k)
                self.tick(33)
            self.snap('끝 당김')
            self.finger('End')
        elif self.mode == 'key':
            self.p.evaluate("document.activeElement&&document.activeElement.blur()")
            self.p.keyboard.press('Space', delay=30)
        self.tick(260)
        self.snap('끝 떨림')
        self.tick(1500)
        self.snap('끝 대답')

    def rewind(self):
        """'이전 장면' 단추로 처음까지 돌아가요"""
        way = []
        self.p.evaluate('sil.go(sil.U.length-1,true)')
        self.tick(200)
        self.p.evaluate('__k.quiet=true')  # 견줄 소리 기록에는 넣지 않아요
        for _ in range(60):
            if self.p.evaluate("document.querySelector('#back').hidden"):
                return way
            self.p.click('#back')
            self.tick(500)
            i = self.p.evaluate('sil.st.i')
            if way and i >= way[-1]:
                break
            way.append(i)
        self.errors.append(f'이전 장면으로 돌아가다 막힘: {way}')
        return way

    def heap(self):
        """자바스크립트의 메모리와 배열의 메모리(MB). 실을 담는 Float32Array의 속은 자바스크립트 쪽 수에 들어 있지 않아서 따로 읽어요"""
        self.cdp.send('HeapProfiler.collectGarbage')
        u = self.cdp.send('Runtime.getHeapUsage')
        return u['usedSize'] / 1048576, u['backingStorageSize'] / 1048576

    def close(self):
        (self.out / 'rows.json').write_text(json.dumps({'mode': self.mode, 'size': self.size, 'rows': self.rows, 'sound': self.p.evaluate('__k.log')}, ensure_ascii=False, indent=0), 'utf8')
        self.cx.close()


def broken(k):
    """order.js의 약속과 다르면 그 까닭. 색은 실이 자리 잡는 끝의 작은 흔들림(1% 남짓)까지 봐줘요"""
    why = []
    if not k['n']:
        why.append('보이는 실이 없어요')
    if not k['off'] <= .02:
        far = f'{k["off"]:.0%}' if k['off'] < 1 else '100% 넘게'
        why.append(f'약속한 한 가닥에 모여 있지 않아요(보이는 실 {k["n"]}가닥, 화면 높이의 {far} 벗어남, 2% 이하)')
    if not k['tint'] <= .03:
        why.append(f'실의 색이 달라요(적힌 색 {k["want"]}, 화면의 색 {k["hue"]})')
    return f'order.js의 약속과 다름, {k["at"]}: {", ".join(why)}' if why else ''


def sheet(folder, cols=6):
    """글과 단추까지 보이는 그림을 한 장으로"""
    from PIL import Image
    L = sorted(folder.glob('full-*.jpg'))
    if not L:
        return None
    I = [Image.open(x).convert('RGB') for x in L]
    w = 480 if I[0].width > I[0].height else 260
    h = round(w * I[0].height / I[0].width)
    cols = min(cols, len(I)) if I[0].width < I[0].height else min(4, len(I))
    a = Image.new('RGB', (cols * w, -(-len(I) // cols) * h))
    for i, m in enumerate(I):
        a.paste(m.resize((w, h), Image.LANCZOS), (i % cols * w, i // cols * h))
    a.save(folder / 'sheet.jpg', quality=88)
    return folder / 'sheet.jpg'


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    A = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    A.add_argument('--mode', default='touch,button,key,mute,calm,nogl,memory')
    A.add_argument('--size', default='1280x720')
    A.add_argument('--ref', default='')
    A.add_argument('--soft', action='store_true')
    A.add_argument('--name', default='')
    A.add_argument('--hash', default='')
    A.add_argument('--at-once', type=int, default=3)
    o = A.parse_args()
    name = o.name or o.ref or 'now'
    server, base = serve(checkout(o.ref) if o.ref else ROOT)
    jobs = [(size, mode) for size in o.size.split(',') for mode in o.mode.split(',')]

    def job(size, mode):
        t, out = time.time(), OUT / name / f'{mode}-{size}'
        shutil.rmtree(out, ignore_errors=True)
        with sync_playwright() as play:
            b = play.chromium.launch(channel='chrome', args=['--mute-audio', *(SOFT if o.soft else [])])
            w = Walk(b, base, 'button' if mode == 'memory' else mode, tuple(map(int, size.split('x'))), out, o.hash, shots=mode != 'memory')
            try:
                if mode == 'memory':
                    w.p.evaluate('__k.quiet=true')
                    mem, gl, ok = [], [], True
                    for k in range(3):
                        ok = w.lap() and w.p.evaluate('!!sil.world') and ok
                        w.rows.clear()
                        mem.append(w.heap())
                        gl.append(w.p.evaluate('JSON.stringify(__k.gl)'))
                        w.p.evaluate('void sil.open(sil.U[0].row.id)')  # 차례에서 처음으로 가는 것과 같은 길. sil.go(0,true)는 앞 장면을 거두지 않아서(quiet) 화면에는 없는 길이에요
                    js, arrays = (b - a for a, b in zip(mem[0], mem[-1]))
                    if js + arrays > 3:
                        w.errors.append(f'메모리가 새요: 자바스크립트 {js:+.2f}MB, 배열 {arrays:+.2f}MB')
                    if gl[0] != gl[-1]:
                        w.errors.append('그래픽 장치에 만든 것을 지우지 않아요')
                    said = f'세 바퀴 {", ".join(f"{a + b:.1f}" for a, b in mem)}MB(그 가운데 배열 {", ".join(f"{b:.1f}" for _, b in mem)}), 늘어난 것 {js + arrays:+.2f}MB(3 이하), 그래픽 장치에 만든 것 {gl[0]} → {gl[-1]}'
                else:
                    ok = w.lap()
                    kept, shot = w.p.evaluate('__k.kept'), len(list(out.glob('[0-9]*.png')))
                    ends = w.p.evaluate("!window.sil||!sil.world||!sil.U[0].row?0:[...new Set(sil.U.map((o)=>o.row))].flatMap((r)=>[r.first,r.last]).filter(Array.isArray).length")
                    if mode != 'nogl' and not (w.p.evaluate('!!(window.sil&&sil.world)') and shot):
                        w.errors.append('3D로 그려지지 않음(멈춘 그림으로 넘어갔어요)')
                    if len(kept) != ends and not o.hash:
                        w.errors.append(f'첫 실과 마지막 실의 약속 {ends}곳 가운데 {len(kept)}곳만 봄')
                    back = w.rewind() if mode in ('button', 'nogl') else []
                    w.errors += filter(None, map(broken, kept))
                    said = f'{" → ".join(w.seen)}, 그림 {shot}장, 실의 두 끝과 색의 약속 {len(kept)}곳 확인' + (f', 이전 장면 단추 {len(back)}번으로 처음까지' if back else '')
            except Exception as e:  # 장면에서 난 오류. 어느 걸음인지 적고, 다른 방법은 이어 가요
                ok, said = False, ' → '.join(w.seen)
                w.errors.append(f'{w.seen[-1] if w.seen else "첫 화면"}에서 멈춤: {str(e).splitlines()[0][:200]}')
            w.close()
            b.close()
        if mode != 'memory':
            sheet(out)
        ok = ok and not w.errors
        print(f'{"통과" if ok else "실패"} {size} {NAMES[mode]}: {said}, 화면 오류 {list(dict.fromkeys(w.errors))[:8] or 0} ({time.time() - t:.0f}초)', flush=True)
        return ok

    with ThreadPoolExecutor(o.at_once) as pool:
        good = list(pool.map(lambda j: job(*j), jobs))
    print('그리는 장치:', '소프트웨어(CPU)' if o.soft else '이 PC의 그래픽 장치', '| 결과:', (OUT / name).relative_to(ROOT).as_posix())
    server.shutdown()
    sys.exit(0 if all(good) else 1)


if __name__ == '__main__':
    main()
