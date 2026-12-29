"""[S3] 새 화면(sil/)의 1차시가 원본(baroque/)과 똑같이 판정하고 똑같이 말하는지, 진짜 크롬 둘을 나란히 돌려 견줘요.

준비: pip install playwright, 크롬. 저장소 맨 위에서 `python -m http.server 8781`을 켜 둬요.
시험용 허브(8785)는 이 시험이 스스로 켜고 끝나면 꺼요. 진짜 허브로 가는 길은 막아 두고, 가려는 낌새가 있으면 실패로 쳐요.

  python sil/test/s3_same.py                       모두(9분쯤. 크롬 둘을 함께 띄워요)
  python sil/test/s3_same.py --only home,who       골라서: code air swap home who send
  python sil/test/s3_same.py --only air --long     1분 가까이 안 놓는 것까지
  python sil/test/s3_same.py --list                무엇을 해 보는지 이름만
  python sil/test/s3_same.py --only air -v         같은 것도 값까지 모두 적기

읽는 법
  같음      맞음/틀림, 기록(문항 이름과 값), 학생에게 하는 말, 켜진 단추가 모두 같아요
  일부러    달라졌지만 아래 KNOWN에 까닭을 적어 둔 것([S2], [S3]에서 정하고 바꾼 것). 까닭이 확인되면 그 표에 한 줄 더해요
  다름      까닭을 적어 두지 않은 다른 점. 두 번 더 해 봐도 그대로일 때만 '다름'으로 적어요
  흔들림    다시 해 보니 같아진 것(화면이 아니라 시험의 때맞춤 탓)
'다름'이 하나라도 있으면 끝날 때 1을 돌려줘요. 글은 이음표와 띄어쓰기를 고르게 한 뒤 글자째 견줘요.
"""
import argparse, difflib, json, re, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
W, H = 1180, 820
OLD, NEW = 'baroque', 'sil'
NAME = {OLD: '원본', NEW: '새 화면'}

# 화면 안에 넣는 도구. 원본의 App은 window.A, 새 화면의 App은 window.sil.app이에요
TOOL = r"""
(() => { const old = /\/baroque\//.test(location.pathname), T = window.__T = {
  q: old ? '#say' : '#lsay', key: old ? 'baroque-v1' : 'sil-v1',
  get app() { return old ? window.A : window.sil && window.sil.app; },
  t: (s) => (s || '').replace(/[\u2060\u200a]/g, '').replace(/\s+/g, ' ').trim(),
  $: (q) => document.querySelector(q),
  save: () => { try { return JSON.parse(localStorage.getItem(T.key) || '{}'); } catch (e) { return {}; } },
  btn: (q) => { const b = T.$(q); return !b || b.hidden ? '' : T.t(b.textContent) + (b.disabled ? '(꺼짐)' : ''); },
  ready: (id, k) => { const a = T.app; if (!a) return false; return old ? a.ids && a.ids[a.ch] === id && a.st === k : window.sil.lesson.ph === 'act' && a.live && a.ch === id && a.st === k; },
  open: (id, k) => { const a = T.app; a.store.wipe(); a.D = a.store.d; T.again(id, k); },
  again: (id, k) => { const a = T.app; old ? a.go(a.ids.indexOf(id), k) : window.sil.open(id, k); },
  // 여기부터 하는 말을 차례로 적어요: 안내 줄, 띠, 화면을 읽어 주는 말
  rec: () => { const a = T.app; T.log = { where: [], strip: [], tell: [] }; (T.obs || []).forEach((o) => o.disconnect()); T.obs = ['where', 'strip'].map((k) => { const e = T.$('#' + k), f = () => { const v = T.t(e.textContent), L = T.log[k]; if (v && !/^소리를 준비/.test(v) && L[L.length - 1] !== v) L.push(v); }; const o = new MutationObserver(f); o.observe(e, { childList: true, subtree: true, characterData: true }); return o; }); if (!a.__tell) { a.__tell = a.tell; a.tell = function (x) { if (x && T.log) T.log.tell.push(T.t(String(x))); return a.__tell.call(a, x); }; } },
  snap: () => { const s = T.$(T.q), d = T.save(), P = [...document.querySelectorAll('#play .opt')]; return {
    '큰 글': T.t((s.querySelector('h2') || {}).textContent), '글': T.t([...s.querySelectorAll('p,dl')].map((e) => e.textContent).join(' ')), '안내': T.t(T.$('#where').textContent), '띠': T.t(T.$('#strip').textContent),
    '큰 단추': T.btn('#btDo'), '옆 단추': T.btn('#btSkip'), '보기': P.map((b) => T.t(b.textContent) + (b.disabled ? '(꺼짐)' : '') + (b.classList.contains('ok') ? '(맞음)' : '') + (b.classList.contains('no') ? '(아님)' : '')),
    '기록': Object.fromEntries(Object.entries(d.ear || {}).map(([k, { eye, ...e }]) => [k, e])), '소리 없이 고름': Object.keys(d.ear || {}).filter((k) => d.ear[k].eye), '찾은 것': d.found || {} }; },
  marks: () => [...T.app.marks].filter(([, m]) => m.html).map(([k, m]) => k + '=' + T.t(m.el.textContent)).sort(),
}; })()"""

# 일부러 바꾼 것: (어느 시험, 어느 값, 원본의 값을 고치는 법, 새 화면의 값을 고치는 법, 까닭)
# 두 값을 글(JSON)로 적은 뒤 이대로 고쳐서 똑같아질 때만 '일부러'로 쳐요. 그 밖에 하나라도 다르면 '다름'이에요
SAME, SEAM = (lambda s: s), "[S3] '돌아오는 자리'(seam)가 2차시로 가서 1차시는 네 문항이에요 (sil/lesson/submit.js의 ITEMS)"
sub = lambda a, b: lambda s: re.sub(a, b, s)
STOP = '잠깐 멈췄어요. 다시 잡고 처음부터 들어 보세요.' # 원본에서 자리를 비웠을 때 나오는 글
FRESH = {json.dumps(x, ensure_ascii=False) for x in (STOP, [STOP], '실 잡기', None, [], '한쪽 끝을 잡고, 움직이지 마세요.', '내 음은 이 음 하나예요. 듣다가 더는 못 견디겠다 싶을 때 손을 놓으세요.')}
DROP = lambda s: json.dumps({k: v for k, v in json.loads(s).items() if k not in ('home', 'air')}, ensure_ascii=False, sort_keys=True) if s[:1] == '{' else s
KNOWN = [
    (r'다른 창이 앞에 옴', r'^(끊김|손을 뗀 뒤|말한 차례): ', sub(r'(?s)^.*$', '끊김'), lambda s: '끊김' if s in FRESH else s, '[S3] 잡은 채 다른 창으로 가면 바로 끊긴 것으로 쳐요. 답으로 적지 않고, 원본이 자리 비움 때 하는 것과 같아요 (sil/js/main.js의 blur)'),
    (r'다른 창이 앞에 옴', r'^손을 뗀 뒤: (찾은 것|기록)$', DROP, lambda s: s if re.search(r'"(home|air)":', s) else DROP(s), '[S3] 위와 같아요. 놓은 자리와 첫 답이 적히지 않아요'),
    (r'^air .*안 놓', r'놓음: 안내$', sub(r'^"이제 놓아도 돼요\."$', '""'), SAME, '[S2] 놓은 뒤에도 남던 안내를 지워요 (.project/stages/S2.md의 고친 것 표, sil/lesson/1/air.js의 off)'),
    (r'^swap ', r'안내$', sub(r'^"위아래 화살표로 베이스를 옮겨요\."$', '""'), SAME, '[S3] 단추로 잡았다 놓은 뒤에는 화살표 안내도 지워요 (sil/lesson/1/air.js의 off)'),
    (r'^who', r'(글|안내 줄)$', SAME, sub('4차시에 다시 만나요', '3차시에 다시 만나요'), '[S3] 네 차시로 나누어 봄이 4차시로 갔어요 (sil/lesson/1/ear.js:11)'),
    (r'소리 끄고', r'소리 없이 고름$', SAME, sub(r'^.*$', '[]'), '[S3] 소리 없이 골랐다고 함께 적어요 (sil/lesson/host.js의 ear)'),
    (r'소리 끄고', r'안내 줄$', SAME, sub(r'"소리가 나지 않아서 그림으로 보여 줘요[^"]*"', ''), '[S3] 소리가 꺼졌으면 그림을 보여 줘요 (sil/lesson/listen.js:10)'),
    (r'소리 끄고', r'띠$', SAME, sub(r' 소리 없이 하면 실을 눈으로 따라가요\.', ''), '[S3] 소리가 꺼졌을 때의 띠를 길게 적었어요 (sil/lesson/host.js의 quiet)'),
    (r'^send', r'점수 줄$', sub('/ 5', '/ 4'), SAME, SEAM), (r'^send', r'총점$', sub('^5$', '4'), SAME, SEAM),
    (r'^send', r'(할 것|문항 이름)$', sub(r'"(베이스가 돌아온|돌아오는) 자리"(, )?', ''), SAME, SEAM),
    (r'^send', r'안 한 활동$', lambda s: re.sub(r'베이스가 돌아온 자리(, )?', '', s).replace('""', '"없음"'), SAME, SEAM),
    (r'^send', r'차시별 점수$', sub(r'/5\(안 함 (\d)\)', lambda m: '/4' + (f'(안 함 {int(m[1]) - 1})' if m[1] != '1' else '')), SAME, SEAM),
]


class Side:
    """화면 하나(원본이나 새 화면)를 학생처럼 만져요"""
    def __init__(self, play, which, o):
        self.which, self.o, self.errs, self.real = which, o, [], []
        self.b = play.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required'])
        self.x = self.b.new_context(viewport={'width': W, 'height': H})
        self.x.route(lambda u: u.startswith('http') and not re.match(r'https?://(localhost|127\.0\.0\.1)[:/]', u), self.block)
        g = self.g = self.x.new_page(); g.set_default_timeout(9000); g.add_init_script(TOOL); g.on('pageerror', lambda e: self.errs.append(str(e)[:300]))

    def block(self, r):
        if 'script.google' in r.request.url: self.real.append(r.request.url)
        r.abort()

    def js(self, s): return self.g.evaluate(s)

    def until(self, s, t=20, what=''):
        try: self.g.wait_for_function(s, timeout=t * 1000)
        except Exception: raise AssertionError(f'[{NAME[self.which]}] 기다려도 안 됨: {what or s} / {json.dumps(self.js("window.__T&&__T.app?__T.snap():null"), ensure_ascii=False)[:500]}')

    def start(self):
        g, first = self.g, 'air' if self.which == OLD else 'air/0'
        g.goto(f'{self.o.base}/{self.which}/?hub={self.o.hub}#{first}'); g.wait_for_selector('.cr-card', timeout=20000)
        for q, v in (('#crGrade', '1'), ('#crClass', '7'), ('#crNo', '29')): g.select_option(q, v)
        g.fill('#crName', '견주기'); g.get_by_role('button', name='시작하기').click(); g.wait_for_selector('.cr-card', state='detached', timeout=9000)
        self.until('__T.app&&__T.app.store&&(__T.app.ch!==-1)', 30, '처음 열기'); self.until("__T.ready('air',0)", 30, '에어 열기')

    def open(self, id, k=0, wipe=True):
        id = {'ear1': 'c1', 'send1': 'c1'}.get(id, id) if self.which == OLD else id
        self.js(f"__T.{'open' if wipe else 'again'}('{id}',{k})"); self.settle(id, k)

    def settle(self, id, k):
        self.until(f"__T.ready('{id}',{k})", 20, f'{id} {k} 열기'); time.sleep(.5); self.js('__T.rec()')

    # ---- 손
    def spot(self, x, y):
        at = self.js(f'(document.elementFromPoint({x},{y})||{{}}).id'); assert at in ('gl', 'hit'), f'손가락 자리에 다른 것이 있음: {at}'; return x, y

    def grab(self, how='mouse'):
        m = self.g.mouse
        if how == 'mouse': m.move(*self.spot(W * .62, H * .6)); m.down()
        elif how == 'key': self.js("document.activeElement&&document.activeElement.blur()"); self.g.keyboard.down(' ')
        else:
            b = self.g.locator('#btDo').bounding_box(); m.move(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2); m.down()
            if how == 'tap': time.sleep(.06); m.up()

    def drop(self, how='mouse'):
        if how == 'key': self.g.keyboard.up(' ')
        elif how == 'tap': self.g.mouse.down(); time.sleep(.06); self.g.mouse.up()
        else: self.g.mouse.up()

    def beat(self, raw): self.until(f'__T.app.seq&&__T.app.seq.run&&__T.app.seq.raw>={raw}', raw * 1.8 + 15, f'{raw}박까지')

    def hold(self, raw, how='mouse', end=''):
        """raw박까지 잡고 있다가 놓아요. end: away 자리 비움, blur 다른 창이 앞에 옴"""
        time.sleep(.35); self.grab(how); self.beat(raw)
        if end == 'away': self.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:1}}))")
        if end == 'blur': self.js("window.dispatchEvent(new Event('blur'))")
        if end: time.sleep(.3); got = self.snap(); self.drop(how); time.sleep(.3); return got
        self.drop(how); time.sleep(.5); return self.snap()

    def click(self, q, force=False): time.sleep(.42); self.g.locator(q).first.click(force=force)
    def pick(self, i): self.click(f'#play .opt[data-i="{i}"]', True); time.sleep(.35); return self.snap()  # '아님'이 붙은 보기도 눌러 보려고 그냥 눌러요
    def do(self, label): self.until(f"__T.btn('#btDo')==={json.dumps(label)}", 12, f'단추 {label}'); self.click('#btDo'); time.sleep(.6)

    # ---- 보고 적기
    def snap(self): return self.js('__T.snap()')
    def log(self): return self.js('__T.log')
    def marks(self): return self.js('__T.marks()')


def put(out, name, got, *keep):
    for k, v in got.items():
        if not keep or k in keep: out[f'{name}: {k}'] = v


def tell(out, s):
    for k, v in s.log().items(): out['말한 차례: ' + {'where': '안내 줄', 'strip': '띠', 'tell': '읽어 주는 말'}[k]] = v


# ==== 해 보는 것들. 같은 함수를 두 화면에 그대로 해요. 돌려주는 것은 {이름: 값}
def air_steps(s):
    o = {}; s.open('air'); put(o, '처음', s.snap())
    put(o, '0박에 놓음(편안)', s.hold(.5)); put(o, '1박에 놓음(편안)', s.hold(1.5)); put(o, '2박에 놓음(알맞음)', s.hold(2.5))
    put(o, '까닭 0번(틀림)', s.pick(0)); put(o, '까닭 0번 또 누름', s.pick(0)); put(o, '까닭 1번(틀림)', s.pick(1)); put(o, '까닭 2번(맞음)', s.pick(2)); time.sleep(5.2); o['공개: 이름표'] = s.marks(); put(o, '공개', s.snap()); tell(o, s); return o

def air_later(raw, picks, how):
    def f(s):
        o = {}; s.open('air'); put(o, '놓음', s.hold(raw, how))
        for p in picks: put(o, f'까닭 {p}번', s.pick(p))
        time.sleep(5.2); o['공개: 이름표'] = s.marks(); put(o, '공개', s.snap()); tell(o, s); return o
    return f

def air_late(raw):
    def f(s):
        o = {}; s.open('air'); time.sleep(.3); s.grab(); s.beat(raw) if raw < 30 else s.until('__T.app.seq&&__T.app.seq.raw>9&&!__T.app.seq.run', 80, '연주가 스스로 끝남'); put(o, '아직 잡고 있음', s.snap()); s.drop(); time.sleep(.5); put(o, '놓음', s.snap()); tell(o, s); return o
    return f

def air_again(s):
    o = {}; s.open('air'); put(o, '2박에 놓음', s.hold(2.5)); s.click('#play .opt:has-text("다시 붙들기")'); s.settle('air', 0); put(o, '다시 붙들기', s.snap()); put(o, '3박에 놓음', s.hold(3.5)); put(o, '바로 맞힘', s.pick(2)); return o

def cut(id, raw, end):
    def f(s):
        o = {}; s.open(id); put(o, '끊김', s.hold(raw, end=end)); put(o, '손을 뗀 뒤', s.snap()); tell(o, s); return o
    return f

def touch(id):
    def f(s):
        o = {}; s.open(id); time.sleep(.3); s.grab(); time.sleep(.1); s.drop(); time.sleep(1.5); put(o, '톡 건드린 뒤', s.snap()); tell(o, s); return o
    return f

# 끝 바꾸기. 손가락은 음이 있는 높이로, 자판은 화살표로
def drag(s, *path, at=None):
    """path: (음, 머무는 초)…. 첫 음에서 잡고 차례로 옮긴 뒤 놓기 직전과 놓은 뒤를 돌려줘요"""
    y = lambda m: s.js(f'(()=>{{const A=__T.app,W=A.scene;return A.L.spot(0,W.Y({m}),0).y}})()'); x = W * .6; m = s.g.mouse; time.sleep(.35)
    for i, (n, sec) in enumerate(path):
        m.move(*(s.spot(x, y(n)) if not i else (x, y(n))))
        if not i: m.down(); s.until('__T.app.scene.run', 15, '소리 시작')
        time.sleep(.05); got = s.js('__T.app.scene.lo'); assert got == n, f'시험 탓: {n}으로 옮겼는데 {got}'; time.sleep(sec)
    a = s.snap(); s.drop(); time.sleep(.5); return a, s.snap()

def swap(*path):
    def f(s):
        o = {}; s.open('air', 1); put(o, '처음', s.snap()); a, b = drag(s, *path); put(o, '놓기 직전', a); put(o, '놓은 뒤', b); tell(o, s); return o
    return f

def swap_done(s):
    o = swap((50, .3), (52, 1.1), (50, 1.3))(s); s.do('다음'); s.settle('air', 2); o['다음 활동: 큰 글'] = s.snap()['큰 글']; return o

def swap_twice(s):
    o = {}; s.open('air', 1); a, b = drag(s, (50, .2), (52, 1.1)); put(o, '팽팽한 채 놓음', b); s.js('__T.rec()'); a, b = drag(s, (52, .1), (50, 1.3)); put(o, '다시 잡아 풂', a); put(o, '놓은 뒤', b); return o

def swap_keys(s):
    o = {}; s.open('air', 1); time.sleep(.4); s.grab('tap'); s.until('__T.app.scene.run', 15, '소리 시작'); put(o, '잡아 둠', s.snap()); row = []
    for key, n in (('ArrowUp', 9), ('ArrowDown', 17), ('ArrowUp', 3)):
        for _ in range(n): s.g.keyboard.press(key); time.sleep(.05); row.append([s.js('__T.app.scene.lo'), (s.log()['tell'] or [''])[-1], [m for m in s.marks() if m.startswith('num')]])
    o['음마다: 거리와 말'] = row; s.drop('tap'); time.sleep(.5); put(o, '놓은 뒤', s.snap()); return o

# 디도에서 풀리는 순간 놓기
def home(*tries, how='mouse'):
    def f(s):
        o = {}; s.open('dido'); put(o, '처음', s.snap())
        for i, raw in enumerate(tries): put(o, f'{i + 1}번째 {raw}박', s.hold(raw, how))
        if tries[-1] > 5 and tries[-1] < 8.5: time.sleep(5.6); o['공개: 이름표'] = s.marks()
        tell(o, s); return o
    return f

def home_after(s):
    o = {}; s.open('dido'); put(o, '알맞게', s.hold(5.5)); s.click('#btSkip'); s.settle('dido', 0); put(o, '다시 버티기에서 너무 일찍', s.hold(3.5)); put(o, '다시 버티기에서 너무 늦게', s.hold(8.9)); return o

# 귀로 확인. picks: 문항마다 누르는 차례(마지막이 맞는 답)
def listen(s, o, n):
    a = s.snap(); put(o, f'{n} 듣기 전', a); assert all('(꺼짐)' in x for x in a['보기'][1:]), '듣기 전에 고를 수 있음'; s.click('#play .opt.snd'); s.until("!document.querySelector('#play .opt[data-i]').disabled", 25, '보기 켜짐'); o[f'{n} 보기가 켜진 때(반 박 단위)'] = round(s.js('__T.app.seq.raw') * 2) / 2

def who(*picks, mute=False):
    def f(s):
        o = {}; s.open('ear1')
        if mute: s.g.click('#btMute' if s.which == OLD else '#snd')
        for i, P in enumerate(picks):
            n = f'who{i + 1}'; listen(s, o, n)
            for p in P: put(o, f'{n} {p}번 고름', s.pick(p))
            if i + 1 < len(picks): s.do('다음 문제')
        tell(o, s)
        if mute: s.g.click('#btMute' if s.which == OLD else '#snd')
        return o
    return f

def who_leave(s):
    """틀리고 나갔다가 다시 들어오면 첫 답은 그대로이고 다음 문항부터"""
    o = {}; s.open('ear1'); listen(s, o, 'who1'); put(o, 'who1 틀림', s.pick(1)); s.open('ear1', wipe=False); put(o, '다시 들어옴', s.snap()); listen(s, o, 'who2'); put(o, 'who2 맞음', s.pick(1)); s.g.reload(); s.until('__T.app&&__T.app.D&&__T.app.D.ear.who2', 30, '새로고침'); s.open('ear1', wipe=False); put(o, '새로고침 뒤', s.snap()); return o

def who_redo(s):
    """다 하고 다시 풀면 첫 답이 점수로 남는지"""
    o = {}; s.open('ear1'); s.js("[['who1',false,2],['who2',true,1],['who3',true,2]].forEach((x)=>__T.app.ear(...x))"); s.open('ear1', wipe=False); listen(s, o, 'who1'); put(o, 'who1 이번에는 바로 맞힘', s.pick(0)); return o

# 보내기: 같은 기록을 두고 시험용 허브에 닿은 것을 견줘요
def send(ears, note):
    def f(s):
        o = {}; s.open('ear1'); s.js(f'{json.dumps(ears)}.forEach((x)=>__T.app.ear(...x)); __T.app.D.found.air=3; __T.app.store.save()'); s.open('send1', 1 if s.which == OLD else 0, wipe=False)
        sc = s.js("__T.t(document.querySelector('.sc').textContent)"); o['점수'] = sc.split('/')[0].strip(); o['점수 줄'] = sc; o['할 것'] = s.js("[...document.querySelectorAll('.todo button')].map((b)=>__T.t(b.textContent))")
        s.g.fill('#note', note); n0 = len(hub_log(s.o)); s.do('선생님께 보내기'); s.until("/보냈어요/.test(document.querySelector('#st').textContent)", 15, '보냄'); put(o, '보낸 뒤', s.snap(), '큰 단추', '옆 단추', '안내')
        L = [x for x in hub_log(s.o)[n0:] if x.get('type') == 'submit' and x.get('ws') == s.which]; assert len(L) == 1, f'허브에 닿은 제출 {len(L)}개'; d = L[0]['data']; a = d['answers']
        o['닿은 점수'] = d['score']; o['총점'] = d['total']; o['틀린 문항'] = d['wrong']; o['문항 이름'] = list(a)
        for k, v in a.items():
            if k != '베이스가 돌아온 자리': o[k] = v
        return o
    return f

def hub_log(o): return json.loads(urllib.request.urlopen(o.hub + 'log', timeout=5).read().decode() or '[]')

TESTS = [  # (묶음, 이름, 함수, 오래 걸리는 것)
    ('air', 'air 너무 일찍 두 번, 알맞게, 까닭 틀림 둘과 맞음', air_steps, 0),
    ('air', 'air 3박에 놓기(큰 단추를 누르고 있기)', air_later(3.5, [1, 2], 'button'), 0),
    ('air', 'air 4박에 놓기(자판)', air_later(4.5, [2], 'key'), 0),
    ('air', 'air 2박에 놓기(단추를 톡 눌러 잡아 두기)', air_later(2.5, [1, 0, 2], 'tap'), 0),
    ('air', 'air 안 놓고 버티기(놓아도 된다는 말까지)', air_late(11.2), 0),
    ('air', 'air 끝까지 안 놓기(연주가 스스로 끝날 때까지)', air_late(99), 1),
    ('air', 'air 다시 붙들기', air_again, 0),
    ('air', 'air 톡 건드리기만', touch('air'), 0),
    ('air', 'air 잡은 채 자리 비움', cut('air', 3.5, 'away'), 0),
    ('air', 'air 잡은 채 다른 창이 앞에 옴', cut('air', 3.5, 'blur'), 0),
    ('swap', 'swap 잡기만 하고 놓기', swap((50, 1.5)), 0),
    ('swap', 'swap 팽팽한 채로 놓기', swap((50, .2), (52, 1.2)), 0),
    ('swap', 'swap 잠깐만 팽팽했다가 풀기', swap((50, .2), (52, .2), (50, 1.3)), 0),
    ('swap', 'swap 팽팽했다가 풀자마자 놓기', swap((50, .2), (52, 1.1), (50, .25)), 0),
    ('swap', 'swap 그 사이(4)에만 갔다가 풀기', swap((50, .2), (49, 1.2), (50, 1.3)), 0),
    ('swap', 'swap 팽팽(7)했다가 6에서 풀기', swap((47, .2), (43, 1.1), (45, 1.3)), 0),
    ('swap', 'swap 팽팽했다가 풀고 다음으로', swap_done, 0),
    ('swap', 'swap 팽팽한 채 놓고 다시 잡아 풀기', swap_twice, 0),
    ('swap', 'swap 자판으로 모든 음 지나가기', swap_keys, 0),
    ('home', 'home 0박과 1박(안 세는 때), 그다음 알맞게', home(.5, 1.5, 5.5), 0),
    ('home', 'home 너무 일찍(2박), 가장 팽팽할 때(4박), 두 번째에 맞음', home(2.5, 4.5, 5.5), 0),
    ('home', 'home 3박에 놓기(큰 단추를 누르고 있기)', home(3.5, how='button'), 0),
    ('home', 'home 풀리기 바로 앞(4.85박)', home(4.85), 0),
    ('home', 'home 풀리자마자(5.12박)', home(5.12), 0),
    ('home', 'home 늦기 바로 앞(8.3박, 자판)', home(8.3, how='key'), 0),
    ('home', 'home 너무 늦게(8.9박), 두 번째에 맞음', home(8.9, 5.5), 0),
    ('home', 'home 맞힌 뒤 다시 버티기에서 틀림', home_after, 0),
    ('home', 'home 톡 건드리기만', touch('dido'), 0),
    ('home', 'home 잡은 채 자리 비움', cut('dido', 3.5, 'away'), 0),
    ('home', 'home 잡은 채 다른 창이 앞에 옴', cut('dido', 3.5, 'blur'), 0),
    ('who', 'who 셋 다 바로 맞힘', who([0], [1], [2]), 0),
    ('who', 'who 한 번씩 틀리고 맞힘', who([1, 1, 0], [0, 1], [0, 2]), 0),
    ('who', 'who 두 번씩 틀리고 맞힘', who([2, 1, 0], [2, 0, 1], [1, 0, 2]), 0),
    ('who', 'who 틀리고 나갔다 오기, 새로고침', who_leave, 0),
    ('who', 'who 다 하고 다시 풀기', who_redo, 0),
    ('who', 'who 소리 끄고', who([0], mute=True), 0),
    ('send', 'send 섞인 기록', send([['home', False, 3], ['home', True, 5], ['who1', True, 0], ['who2', False, 2], ['who2', True, 1], ['who3', True, 2]], '베이스가 움직여서요'), 0),
    ('send', 'send 덜 한 기록', send([['home', False, 6], ['who1', False, 1]], ''), 0),
    ('send', 'send 다 맞힌 기록', send([['home', True, 5], ['who1', True, 0], ['who2', True, 1], ['who3', True, 2]], '한 문장'), 0),
]


# ==== 코드와 자료: 글자째 견주기
PAIR = [('act.js', 'act.js'), ('ui.js', 'ui.js'), ('perform.js', 'perform.js'), ('scenes.js', 'scenes.js'), ('words.js', 'words.js'), ('submit.js', 'submit.js'), ('sound.js', '../js/sound.js'), ('ch/air.js', '1/air.js'), ('ch/dido.js', '1/dido.js'), ('ch/check.js', '1/ear.js'), ('ch/check.js', 'listen.js'), ('ch/check.js', 'send.js'), ('main.js', 'host.js')]

def code(v):
    bad = 0; A, B = ROOT / 'baroque/src', ROOT / 'sil/lesson'
    for p in sorted((B / 'data').iterdir()):
        q = A / 'data' / p.name; same = q.exists() and p.read_bytes() == q.read_bytes(); bad += not same; print(f"  {'같음' if same else '다름'}  자료 {p.name}: 바이트째 {'같음' if same else '다름'}")
    for a, b in PAIR:
        x = [l.strip() for l in (A / a).read_text('utf-8').splitlines()]; y = [l.strip() for l in (B / b).read_text('utf-8').splitlines()]; have = set(x); diff = [(i + 1, l) for i, l in enumerate(y) if l and l not in have and not re.match(r'(//|import |\} from)', l)]
        print(f"  {'같음' if not diff else '견줌'}  {b} (원본 {a}): 다른 줄 {len(diff)} / {len(y)}")
        for n, l in diff:
            near = max(x, key=lambda z: difflib.SequenceMatcher(None, z[:400], l[:400], autojunk=False).quick_ratio()); cut = lambda z: re.findall(r'[\w가-힣]+|\s+|.', z); m = difflib.SequenceMatcher(None, cut(near), cut(l), autojunk=False); P, Q = cut(near), cut(l)
            if v: print(f"      {b}:{n} {'표시 있음' if re.search(r'S[23]', l) else '표시 없음'} (원본 {a}:{x.index(near) + 1})"); [print(f"        - {''.join(P[i1:i2])[:220]!r}\n        + {''.join(Q[j1:j2])[:320]!r}") for t, i1, i2, j1, j2 in m.get_opcodes() if t != 'equal']
    return bad


# ==== 견주기
def known(test, key, a, b):
    J = lambda x: json.dumps(x, ensure_ascii=False)
    return next((why for t, k, p, q, why in KNOWN if re.search(t, test) and re.search(k, key) and p(J(a)) == q(J(b))), None)

def differ(x, y): return {k: (x.get(k), y.get(k)) for k in {**x, **y} if x.get(k) != y.get(k)}

def show(v):
    s = v if isinstance(v, str) else json.dumps(v, ensure_ascii=False); return s if len(s) < 420 else s[:420] + '…'

def spread(k, a, b):
    """긴 글이면 달라진 데만 보여 줘요"""
    if isinstance(a, dict) and isinstance(b, dict): return [z for q in {**a, **b} if a.get(q) != b.get(q) for z in spread(f'{k} {q}', a.get(q), b.get(q))]
    if isinstance(a, list) and isinstance(b, list) and max(len(a), len(b)) > 3: return [(k, [z for z in a if z not in b], [z for z in b if z not in a])]
    return [(k, a, b)]

def run(o):
    todo = [t for t in TESTS if t[0] in o.only and (o.long or not t[3]) and (not o.name or o.name in t[1])]; res = {'같음': 0, '일부러': 0, '다름': 0, '흔들림': 0, '못 함': 0}
    if not todo: return res
    def lane(which):  # 화면마다 크롬 하나, 줄 하나
        play = sync_playwright().start(); s = Side(play, which, o); s.play = play; s.start(); return s
    pools = {w: ThreadPoolExecutor(1) for w in (OLD, NEW)}; sides = {}
    def once(f):
        def go(w):
            try: return f(sides[w])
            except Exception as e:
                try: sides[w].g.mouse.up(); sides[w].g.keyboard.up(' ')
                except Exception: pass
                return {'!': f'{NAME[w]}: {str(e)[:700]}'}
        r = {w: pools[w].submit(go, w) for w in (OLD, NEW)}; return r[OLD].result(), r[NEW].result()
    try:
        F = {w: pools[w].submit(lane, w) for w in (OLD, NEW)}
        for w in F: sides[w] = F[w].result()
        print(f'  두 화면을 열고 로그인함 ({time.time() - o.t0:.0f}초)', flush=True)
        for _, name, f, _ in todo:
            x, y = once(f); tries = 1; new = lambda x, y: '!' in x or '!' in y or any(not known(name, k, *v) for k, v in differ(x, y).items()); first = None
            while new(x, y) and tries < 3: first = first or (x, y); x, y = once(f); tries += 1
            if '!' in x or '!' in y: res['못 함'] += 1; print(f"못 함   {name}: {x.get('!', '')} {y.get('!', '')} ({time.time() - o.t0:.0f}초)", flush=True); continue
            D = differ(x, y); odd = {k: v for k, v in D.items() if not known(name, k, *v)}; kind = '다름' if odd else '흔들림' if tries > 1 else '일부러' if D else '같음'; res[kind] += 1
            print(f"{kind:<5} {name}: 견준 값 {len({**x, **y})}개, 다른 값 {len(D)}개{f', {tries}번 해 봄' if tries > 1 else ''} ({time.time() - o.t0:.0f}초)", flush=True)
            for k, (a, b) in D.items():
                why = known(name, k, a, b)
                for kk, p, q in spread(k, a, b): print(f"      {'일부러 ' + why if why else '까닭 없음'}\n        {kk}\n        - 원본    {show(p)}\n        + 새 화면 {show(q)}", flush=True)
            if kind == '흔들림' and first: print('      처음에 달랐던 것:', first[0].get('!') or first[1].get('!') or {k: tuple(map(show, v)) for k, v in differ(*first).items()}, flush=True)
            if o.v:
                for k, a in x.items(): print(f'        {k}: {show(a)}')
        for w, s in sides.items():
            if s.errs: print(f'오류({NAME[w]}): {s.errs[:5]}'); res['다름'] += 1
            if s.real: print(f'진짜 허브로 보내려 함({NAME[w]})! 막았어요: {s.real[:2]}'); res['다름'] += 1
    finally:
        for w, s in sides.items(): pools[w].submit(lambda s=s: (s.b.close(), s.play.stop())).result()
        for p in pools.values(): p.shutdown()
    return res

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--base', default='http://localhost:8781'); a.add_argument('--port', type=int, default=8785); a.add_argument('--only', default='code,air,swap,home,who,send'); a.add_argument('--name', default=''); a.add_argument('--long', action='store_true'); a.add_argument('--list', action='store_true'); a.add_argument('-v', action='store_true'); o = a.parse_args(); o.only = o.only.split(','); o.hub = f'http://localhost:{o.port}/'; o.t0 = time.time()
    if o.list: [print(t[1], '(--long)' if t[3] else '') for t in TESTS]; sys.exit(0)
    bad = code(o.v) if 'code' in o.only else 0
    h = subprocess.Popen([sys.executable, str(ROOT / 'test/mock_hub.py'), str(o.port)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(40):
            try: hub_log(o); break
            except Exception: time.sleep(.15)
        else: raise SystemExit('시험용 허브가 켜지지 않음')
        assert h.poll() is None, f'{o.port} 자리를 다른 것이 쓰고 있음'; r = run(o)
    finally: h.terminate(); h.wait()
    print(', '.join(f'{k} {n}' for k, n in r.items() if n), f'({time.time() - o.t0:.0f}초)'); sys.exit(1 if bad or r['다름'] or r['못 함'] else 0)
