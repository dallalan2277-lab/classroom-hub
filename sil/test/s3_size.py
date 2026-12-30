"""[S3] 1차시가 다섯 화면 크기에서 겹치거나 잘리지 않는지, 글자가 잘 보이는지, 자판만으로 되는지 재요. 코드는 고치지 않고 알려 주기만 해요.

쓰는 법 (저장소 맨 위에서. 서버 둘이 떠 있어야 해요)
  python -m http.server 8781
  python test/mock_hub.py 8783                      (시험용 허브. 진짜 허브에는 보내지 않아요)
  python sil/test/s3_size.py --out 결과폴더           크기 다섯 가지와 자판을 모두 (몇 분 걸려요. 크롬은 한 번에 둘까지)
  python sil/test/s3_size.py --out 결과폴더 --size 390x844   크기 하나만
  python sil/test/s3_size.py --out 결과폴더 --only keys      자판만 (--only size 면 크기만)
  python sil/test/s3_size.py --out 결과폴더 --report         다시 재지 않고 모아 둔 결과만 보여 줘요

결과폴더에는 화면 그림(크기-차례-이름.png), 크기별 한 장 모음(sheet-크기.png), 잰 값(크기.json, keys.json)이 남아요.

읽는 법
  겹침   : 서로 다른 글(또는 단추)의 실제 글자 상자가 겹쳐요        밖     : 화면 밖으로 나갔어요
  잘림   : 넘쳐도 못 굴리는 상자에 잘렸어요                          굴림   : 굴려야 보여요
  작음   : 단추가 44px보다 작아요 (44~48px은 '약간작음')              대비   : 글자와 바탕이 4.5:1보다 낮아요
                                                                    (뒤 값은 글자 그림자까지 바탕으로 친 값)
  화면이 움직이는 중의 헛걸림을 빼려고 0.8초 사이를 두고 두 번 재서 둘 다 걸린 것만 적어요.
"""
import argparse, io, json, os, sys, time, traceback
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent))
from s3 import Pupil

SIZES = ['390x844', '820x1180', '1180x820', '1366x768', '1920x1080']
BASE, HUB = os.environ.get('SIL_BASE', 'http://localhost:8781'), os.environ.get('SIL_HUB', 'http://localhost:8783/')

# 화면에서 글과 단추를 재는 코드
MEASURE = r"""(want) => {
const W = innerWidth, H = innerHeight, out = [], texts = [];
const veil = document.querySelector('dialog[open]') || document.querySelector('.cr-veil') || (document.querySelector('#index:not([hidden])'));
const root = veil || document.body;
const name = (e) => { if (e.id) return '#' + e.id; let p = e.parentElement; while (p && !p.id && p !== document.body) p = p.parentElement; const c = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).join('.') : ''; return (p && p.id ? '#' + p.id + ' ' : '') + e.tagName.toLowerCase() + c; };
const op = (e) => { let o = 1; for (; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none') return 0; o *= +s.opacity; if (e.classList.contains('vh')) return 0; } return o; };
const shown = (e) => getComputedStyle(e).visibility === 'visible' && op(e) > .15 && e.checkVisibility(); // 접힌 칸 안의 것은 빼요
const block = (e) => { while (e && getComputedStyle(e).display === 'inline') e = e.parentElement; return e; };
// 조상 상자에 잘리는 만큼 깎아요
const clip = (e, r) => { let v = { l: r.left, t: r.top, r: r.right, b: r.bottom }, how = null, box = null;
  for (let p = e; p && p !== document.body && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p); if (s.display === 'inline') continue;
    const x = s.overflowX !== 'visible', y = s.overflowY !== 'visible'; if (!x && !y) continue; const q = p.getBoundingClientRect();
    const cutX = x && (v.l < q.left - 2 || v.r > q.right + 2), cutY = y && (v.t < q.top - 3 || v.b > q.bottom + 3);
    if (cutX || cutY) { const scroll = (cutY && /auto|scroll/.test(s.overflowY)) || (cutX && /auto|scroll/.test(s.overflowX)); how = how === '잘림' ? how : scroll ? '굴림' : '잘림'; box = box || name(p); }
    if (x) { v.l = Math.max(v.l, q.left); v.r = Math.min(v.r, q.right); } if (y) { v.t = Math.max(v.t, q.top); v.b = Math.min(v.b, q.bottom); } }
  return { v, how, box }; };
const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
while ((n = walk.nextNode())) {
  const e = n.parentElement; if (!e || !n.textContent.replace(/[\s\u2060\u200a]/g, '') || /^(SCRIPT|STYLE|NOSCRIPT|OPTION)$/.test(e.tagName) || !shown(e)) continue;
  if (e.closest('#live')) continue;
  const range = document.createRange(); range.selectNodeContents(n); const col = getComputedStyle(e).color;
  for (const r of range.getClientRects()) {
    if (r.width < 2 || r.height < 4) continue; const c = clip(e, r), t = n.textContent.trim().replace(/\s+/g, ' ').slice(0, 28);
    const big = parseFloat(getComputedStyle(e).fontSize);
    if (c.how) out.push({ k: c.how, who: name(e), t, by: c.box });
    const off = Math.max(-c.v.l, c.v.r - W, -c.v.t, c.v.b - H);
    if (off > 2 && !c.how) out.push({ k: '밖', who: name(e), t, px: Math.round(off) });
    const v = { l: Math.max(0, c.v.l), t: Math.max(0, c.v.t), r: Math.min(W, c.v.r), b: Math.min(H, c.v.b) };
    if (v.r - v.l < 3 || v.b - v.t < 5) continue;
    texts.push({ e, b: block(e), who: name(e), t, v, col, o: op(e), size: big, mk: !!e.closest('.mk'), dis: !!e.closest(':disabled') });
  }
}
// 줄 상자는 글자보다 위아래가 넉넉해서 높이의 1/6씩 줄여 비교해요
const ink = (x) => { const d = (x.v.b - x.v.t) / 6; return { l: x.v.l, r: x.v.r, t: x.v.t + d, b: x.v.b - d }; };
const hit = (a, b) => [Math.min(a.r, b.r) - Math.max(a.l, b.l), Math.min(a.b, b.b) - Math.max(a.t, b.t)];
for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
  const a = texts[i], b = texts[j]; if (a.b === b.b) continue; const [x, y] = hit(ink(a), ink(b));
  if (x > 2 && y > 2) out.push({ k: a.mk && b.mk ? '이름겹침' : '겹침', who: a.who, t: a.t, who2: b.who, t2: b.t, px: `${Math.round(x)}x${Math.round(y)}` });
}
const all = [...root.querySelectorAll('button,input,select,textarea,summary,a[href]')].filter(shown).map((e) => ({ e, r: e.getBoundingClientRect() })).filter((x) => x.r.width > 1 && x.r.height > 1);
for (const { e, r } of all) {
  const m = Math.min(r.width, r.height), t = (e.innerText || e.getAttribute('aria-label') || e.id || e.type || '').trim().slice(0, 24);
  if (m < 47.5 && !(e.tagName === 'A' && getComputedStyle(e).display === 'inline')) out.push({ k: m < 43.5 ? '작음' : '약간작음', who: name(e), t, px: `${Math.round(r.width)}x${Math.round(r.height)}` });
  const c = clip(e.parentElement, r); if (c.how) out.push({ k: c.how, who: name(e), t, by: c.box });
  else if (r.left < -2 || r.right > W + 2 || r.top < -2 || r.bottom > H + 2) out.push({ k: '밖', who: name(e), t, px: Math.round(Math.max(-r.left, r.right - W, -r.top, r.bottom - H)) });
  if (e.tagName === 'BUTTON' && (e.scrollWidth > e.clientWidth + 1 && e.clientWidth)) out.push({ k: '잘림', who: name(e), t, by: '단추 안 가로' });
  // 다른 곳의 글이나 단추가 이 단추를 덮는지 (글 속에서 줄이 넘어가는 링크는 네모가 겹쳐 보일 뿐이라 빼요)
  if (c.how || (e.tagName === 'A' && getComputedStyle(e).display === 'inline')) continue; const box = { l: r.left + 3, t: r.top + 3, r: r.right - 3, b: r.bottom - 3 };
  for (const q of texts) { if (e.contains(q.e)) continue; const [x, y] = hit(box, ink(q)); if (x > 2 && y > 2) out.push({ k: '단추겹침', who: name(e), t, who2: q.who, t2: q.t, px: `${Math.round(x)}x${Math.round(y)}` }); }
  for (const o of all) { if (o.e.tagName === 'A' && getComputedStyle(o.e).display === 'inline') continue; if (o.e === e || e.contains(o.e) || o.e.contains(e) || o.e.compareDocumentPosition(e) & 4) continue; const [x, y] = hit(box, { l: o.r.left, t: o.r.top, r: o.r.right, b: o.r.bottom }); if (x > 2 && y > 2) out.push({ k: '단추겹침', who: name(e), t, who2: name(o.e), t2: (o.e.innerText || '').trim().slice(0, 24), px: `${Math.round(x)}x${Math.round(y)}` }); }
}
for (const q of ['#lsay', '#play', '#hud', 'main', '#say', '#strip', '#index', 'dialog[open]', '#nav', '#top', '.cr-card']) {
  const e = document.querySelector(q); if (!e || !shown(e) || !e.clientWidth) continue;
  if (veil && !veil.contains(e)) continue;
  const x = e.scrollWidth - e.clientWidth, y = e.scrollHeight - e.clientHeight;
  if (x > 2) out.push({ k: '가로넘침', who: q, t: '', px: x }); if (y > 3 && q !== 'main' && q !== '#say') out.push({ k: '세로넘침', who: q, t: getComputedStyle(e).overflowY, px: y });
}
if (document.documentElement.scrollWidth > W + 1) out.push({ k: '가로넘침', who: 'html', t: '', px: document.documentElement.scrollWidth - W });
const cv = document.createElement('canvas'); cv.width = cv.height = 1; const g = cv.getContext('2d', { willReadFrequently: true });
const rgba = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = c; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data]; };
return { out, texts: want ? texts.map((q) => ({ who: q.who, t: q.t, v: q.v, c: rgba(q.col), o: q.o, size: q.size, dis: q.dis })) : [] };
}"""

HIDE = '*,*::before,*::after,::placeholder{color:transparent!important;-webkit-text-fill-color:transparent!important;-webkit-text-stroke:0 transparent!important;text-decoration-color:transparent!important;transition:none!important;caret-color:transparent!important}'
NOSHADOW = '*{text-shadow:none!important}'


def lum(c):
    f = lambda v: v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    return sum(f(v / 255) * k for v, k in zip(c, (.2126, .7152, .0722)))


def ratio(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + .05) / (y + .05)


def contrast(g, texts):
    def grab(css):
        h = g.add_style_tag(content=css); time.sleep(.12)
        im = Image.open(io.BytesIO(g.screenshot(animations='allow'))).convert('RGB'); h.evaluate('e => e.remove()'); return im
    plain, shade = grab(HIDE + NOSHADOW), grab(HIDE)
    worst = {}
    for q in texts:
        v = q['v']; box = (int(v['l']), int(v['t']), max(int(v['r']), int(v['l']) + 1), max(int(v['b']), int(v['t']) + 1))
        vals = []
        for im in (plain, shade):
            bg = im.crop(box).resize((1, 1), Image.BOX).getpixel((0, 0)); a = q['c'][3] / 255 * q['o']
            fg = [q['c'][i] * a + bg[i] * (1 - a) for i in range(3)]; vals.append(ratio(fg, bg))
        if vals[0] < 4.5:
            k = (q['who'], q['t'])
            if k not in worst or vals[0] < worst[k]['r']:
                worst[k] = {'k': '대비', 'who': q['who'], 't': q['t'], 'r': round(vals[0], 2), 'r2': round(vals[1], 2), 'size': round(q['size']), 'dis': q['dis']}
    return list(worst.values())


def key(f):
    return (f['k'], f['who'], f['t'], f.get('who2'), f.get('t2'))


class Run:
    def __init__(self, p, size, outdir):
        self.p, self.g, self.size, self.dir, self.n, self.found, self.fail = p, p.g, size, outdir, 0, {}, []
        self.tag = f'{size[0]}x{size[1]}'; self.shots = []

    def measure(self, name, wait=1.4, cont=True):
        time.sleep(wait); g = self.g
        a = g.evaluate(MEASURE, False)['out']; time.sleep(.8); b = g.evaluate(MEASURE, cont)
        both = {key(f) for f in a}; res = [f for f in b['out'] if key(f) in both]
        self.n += 1; png = f'{self.tag}-{self.n:02d}-{name}.png'; g.screenshot(path=str(self.dir / png)); self.shots.append(png)
        if cont: res += contrast(g, b['texts'])
        seen, uniq = set(), []
        for f in res:
            if key(f) not in seen: seen.add(key(f)); uniq.append(f)
        self.found[f'{self.n:02d}-{name}'] = {'png': png, 'f': uniq, 'texts': len(b['texts'])}
        print(f'  [{self.tag}] {name}: {len(uniq)}', flush=True)

    def step(self, name, fn):
        try: fn()
        except Exception as e:
            self.fail.append(f'{name}: {str(e)[:300]}'); print(f'  [{self.tag}] {name} 실패: {str(e)[:300]}', flush=True)
            try: self.g.screenshot(path=str(self.dir / f'{self.tag}-fail-{len(self.fail)}.png'))
            except Exception: pass


def fresh(p, hash=''):
    p.g.goto('about:blank'); p.open(hash)


def size_run(size, outdir):
    w, h = map(int, size.split('x')); mode = 'touch' if w <= 1180 else 'mouse'
    with sync_playwright() as play:
        p = Pupil(play, BASE, HUB, mode, (w, h), num=(1, 8, 1 + SIZES.index(size) if size in SIZES else 9), name='크기')
        r = Run(p, (w, h), outdir); g = p.g
        try:
            fresh(p); p.login()

            def dark():
                for s in ('one', 'open', 'string', 'seat', 'house', 'when', 'air', 'bass', 'dido', 'heart', 'ear1', 'send1'):
                    def one(s=s):
                        fresh(p, s); r.measure(f'door-{s}' if s in ('when', 'air', 'bass', 'dido', 'heart', 'ear1', 'send1') else s, 2.6)
                    r.step(s, one)
            r.step('dark', dark)

            def air():
                fresh(p, 'air/0'); r.measure('air0', 2)
                p.hold_until("sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>=4.35"); p.h2('왜일까요'); r.measure('air0-why')
                p.opt('소리가 점점'); r.measure('air0-wrong', .8)
                p.opt('보이지 않는'); p.h2('파♯ 하나'); r.measure('air0-unveil', 5.5)
                if w == 390:
                    g.set_viewport_size({'width': 844, 'height': 390}); r.measure('turn-844x390', 3)
                    g.set_viewport_size({'width': w, 'height': h}); r.measure('turn-back', 3)
            r.step('air0', air)

            def air1():
                fresh(p, 'air/1'); r.measure('air1', 2)
                p.swap(); r.measure('air1-done')
                p.do('다음'); p.h2('쉬지 않고 걸어요'); r.measure('air2', 2)
            r.step('air1', air1)

            def dido():
                fresh(p, 'dido/0'); r.measure('dido0', 2)
                p.hold_until("sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>=5.6"); p.h2('풀어 주었어요'); r.measure('dido0-done', 6)
            r.step('dido', dido)

            def ear():
                fresh(p, 'ear1/0'); r.measure('ear', 2)
                p.opt('듣기'); p.until("!document.querySelector('#play .opt[data-i]').disabled", 25, '보기 켜짐'); r.measure('ear-heard', .6)
                p.opt('아래쪽'); r.measure('ear-wrong', .8)
                p.opt('위쪽'); p.h2('바로 알아들었어요') if False else None; r.measure('ear-answer', 2.4)
            r.step('ear', ear)

            def send():
                fresh(p, 'send1/0'); r.measure('send', 2)
                g.fill('#note', '베이스가 아래로 내려가면서 두 음 사이가 벌어져서 점점 팽팽하게 느껴졌어요'); r.measure('send-typed', .5)
                p.do('선생님께 보내기'); p.until("document.querySelector('#st').innerText.includes('보냈어요')", 15, '보냄'); r.measure('sent')
                g.locator('.met summary').click(); r.measure('sent-words', .8)
            r.step('send', send)

            def frame():
                fresh(p, 'air/0'); time.sleep(1.5); p.tap('#btIndex'); r.measure('index', 1.5)
                g.locator('#src').scroll_into_view_if_needed(); r.measure('index-bottom', .6)
                p.tap('#src'); r.measure('credit', .8)
            r.step('frame', frame)

            def resume():
                fresh(p, 'one'); g.evaluate("""localStorage.setItem('sil-v1', JSON.stringify({at:['dido',0],done:{one:1,air:1},seen:{air:3}}))""")
                fresh(p); r.measure('resume', 4)
                p.tap('#btIndex'); r.measure('index-done', 2)
            r.step('resume', resume)
        finally:
            (outdir / f'{size}.json').write_text(json.dumps({'found': r.found, 'fail': r.fail, 'errs': p.errs}, ensure_ascii=False, indent=1), encoding='utf-8')
            sheet(outdir, size, r.shots); p.close()


def sheet(outdir, size, shots):
    if not shots: return
    w, h = map(int, size.split('x')); tw = 300 if w < h else 480; th = int(tw * h / w); cols = 6 if w < h else 4
    rows = (len(shots) + cols - 1) // cols; S = Image.new('RGB', (cols * (tw + 8), rows * (th + 24)), (120, 120, 120)); d = ImageDraw.Draw(S)
    for i, n in enumerate(shots):
        im = Image.open(outdir / n).convert('RGB'); im.thumbnail((tw, th)); x, y = (i % cols) * (tw + 8), (i // cols) * (th + 24)
        d.text((x + 4, y + 6), n[len(size) + 1:-4], fill=(255, 255, 0)); S.paste(im, (x, y + 22))
    S.save(outdir / f'sheet-{size}.png')


# ---- 자판
FOCUS = """() => { const e = document.activeElement; if (!e || e === document.body) return null; const s = getComputedStyle(e), r = e.getBoundingClientRect();
  const id = e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ').join('.') : '');
  return { who: id, t: (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 18), ring: (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none', x: Math.round(r.x), y: Math.round(r.y), seen: r.width > 1 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && s.visibility === 'visible' }; }"""
WANT = """() => [...document.querySelectorAll('button,input,select,textarea,summary,a[href],#hit')].filter((e) => { if (e.disabled || e.closest('[hidden],.vh,[inert]')) return false; const s = getComputedStyle(e), r = e.getBoundingClientRect(); return s.visibility === 'visible' && s.display !== 'none' && r.width > 1 && r.height > 1; }).map((e) => (e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ').join('.') : '')) + '|' + (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 18))"""


def keys_run(size, outdir):
    w, h = map(int, size.split('x')); log = {'screens': {}, 'checks': []}
    with sync_playwright() as play:
        p = Pupil(play, BASE, HUB, 'key', (w, h), num=(1, 9, 1 if w < 800 else 2), name='자판'); g = p.g; kb = g.keyboard

        def check(name, ok, info=''):
            log['checks'].append({'name': name, 'ok': bool(ok), 'info': str(info)[:250]}); print(f'  [자판 {size}] {"통과" if ok else "걸림"} {name} {"" if ok else info}', flush=True)

        def act(): return g.evaluate(FOCUS)

        def walk(name):
            g.evaluate('document.activeElement && document.activeElement.blur()')
            # 처음부터 다시 세도록 문서 맨 앞에 초점을 둬요
            g.evaluate("(()=>{const s=document.createElement('span');s.tabIndex=-1;document.body.prepend(s);s.focus();s.remove()})()")
            want = g.evaluate(WANT); seq = []
            for i in range(30):
                kb.press('Tab'); f = act()
                if f is None or (seq and f['who'] == seq[0]['who'] and f['t'] == seq[0]['t']): break
                seq.append(f)
            got = {f"{f['who']}|{f['t']}" for f in seq}
            miss = [x for x in want if x not in got]
            noring = [f"{f['who']} {f['t']}" for f in seq if not f['ring']]
            unseen = [f"{f['who']} {f['t']}" for f in seq if not f['seen']]
            log['screens'][name] = {'order': [f"{f['who']} {f['t']}" for f in seq], 'miss': miss, 'noring': noring, 'unseen': unseen}
            check(f'{name}: Tab으로 다 닿음({len(seq)}곳)', not miss, miss)
            check(f'{name}: 초점 표시', not noring, noring)
            check(f'{name}: 초점이 보이는 곳에만', not unseen, unseen)
            if seq:
                g.evaluate("(()=>{const s=document.createElement('span');s.tabIndex=-1;document.body.prepend(s);s.focus();s.remove()})()")
                for i in range(len(seq)): kb.press('Tab')
                g.screenshot(path=str(outdir / f'keys-{size}-{name}.png'))

        def tab_to(sel, n=40):
            for i in range(n):
                if g.evaluate(f"document.activeElement && document.activeElement.matches({json.dumps(sel)})"): return True
                kb.press('Tab')
            return False

        def step(name, fn):
            try: fn()
            except Exception as e: check(name, False, '시험이 멈춤: ' + str(e)[:250])

        try:
            fresh(p); p.login()

            def screens():
                for s, nm in (('one', 'one'), ('air', 'door-air'), ('air/0', 'air0'), ('air/1', 'air1'), ('air/2', 'air2'), ('dido/0', 'dido0'), ('ear1/0', 'ear'), ('send1/0', 'send')):
                    fresh(p, s); time.sleep(2.2); walk(nm)
            step('screens', screens)

            def index():
                fresh(p, 'air/0'); time.sleep(1.5)
                check('차례 단추에 Tab으로 닿음', tab_to('#btIndex'))
                kb.press('Enter'); time.sleep(.6)
                f = act(); check('차례 열면 초점이 닫기로', f and 'x' in f['who'].split('.'), f)
                inside = []
                for i in range(30):
                    kb.press('Tab'); inside.append(g.evaluate("!!document.activeElement.closest('#index')"))
                check('차례 안에 초점이 머묾(Tab 30번)', all(inside), inside.count(False))
                kb.press('Shift+Tab'); check('차례 Shift+Tab도 안에', g.evaluate("!!document.activeElement.closest('#index')"))
                kb.press('Escape'); time.sleep(.4); f = act(); check('Escape로 차례 닫고 초점이 차례 단추로', g.evaluate("document.querySelector('#index').hidden") and f and f['who'] == '#btIndex', f)
                kb.press('Enter'); time.sleep(.5); kb.press('Enter'); time.sleep(.4); f = act(); check('닫기 단추로 닫으면 초점이 돌아옴', g.evaluate("document.querySelector('#index').hidden") and f and f['who'] == '#btIndex', f)
                kb.press('Enter'); time.sleep(.5); check('출처 단추에 Tab으로 닿음', tab_to('#src'))
                kb.press('Enter'); time.sleep(.5); f = act(); check('출처 창이 열리고 초점이 안에', g.evaluate("document.querySelector('#credit').open && !!document.activeElement.closest('#credit')"), f)
                g.screenshot(path=str(outdir / f'keys-{size}-credit.png'))
                kb.press('Escape'); time.sleep(.4); f = act(); check('Escape로 출처만 닫히고 초점이 출처 단추로', g.evaluate("!document.querySelector('#credit').open && !document.querySelector('#index').hidden") and f and f['who'] == '#src', f)
                kb.press('Enter'); time.sleep(.5); check('출처 닫기 단추에 Tab', tab_to('#close')); kb.press('Enter'); time.sleep(.4); f = act(); check('출처 닫기 단추 뒤 초점', f and f['who'] == '#src', f)
                kb.press('Escape'); time.sleep(.3); check('그다음 Escape로 차례 닫힘', g.evaluate("document.querySelector('#index').hidden"))
            step('index', index)

            def gate():
                fresh(p, 'air'); time.sleep(2.5); g.evaluate('document.activeElement.blur()'); kb.down(' '); time.sleep(2.4); kb.up(' ')
                p.meet('air'); p.until("sil.lesson.ph==='act'", 15, '문에서 스페이스로 들어가기'); check('문: 스페이스를 누르고 있으면 들어감', True)
            step('문: 스페이스', gate)

            def hold():
                fresh(p, 'air/0'); time.sleep(2); kb.down(' '); time.sleep(3.5)
                a = g.evaluate("[document.body.classList.contains('held'), !!(sil.app.seq&&sil.app.seq.run)]"); check('붙들기: 스페이스 누르는 동안 잡힘(연 직후)', all(a), a)
                kb.up(' '); time.sleep(.4); check('붙들기: 떼면 놓임', not g.evaluate("document.body.classList.contains('held')"))
                kb.press(' '); time.sleep(.5); check('붙들기: 톡 누르면 잡아 두기', g.evaluate("document.body.classList.contains('held')")); kb.press(' '); time.sleep(.4); check('붙들기: 다시 톡 누르면 놓임', not g.evaluate("document.body.classList.contains('held')"))
                check('붙들기: 큰 단추에 Tab', tab_to('#btDo')); kb.press('Enter'); time.sleep(.6); check('붙들기: Enter로 잡아 두기', g.evaluate("document.body.classList.contains('held')")); time.sleep(.3); kb.press('Enter'); time.sleep(.4); check('붙들기: Enter로 놓기', not g.evaluate("document.body.classList.contains('held')"))
            step('붙들기', hold)

            def arrows():
                fresh(p, 'air/1'); time.sleep(2); kb.down(' '); time.sleep(1.5); a = g.evaluate('sil.app.scene.lo')
                kb.press('ArrowUp'); time.sleep(.2); b = g.evaluate('sil.app.scene.lo'); kb.press('ArrowDown'); kb.press('ArrowDown'); time.sleep(.2); c = g.evaluate('sil.app.scene.lo')
                check('끝 바꾸기: 잡은 채 화살표로 움직임', b > a > c, (a, b, c)); kb.up(' '); time.sleep(.3)
                kb.press('ArrowUp'); time.sleep(.2); check('끝 바꾸기: 놓은 뒤 화살표는 안 움직임', g.evaluate('sil.app.scene.lo') == c)
                kb.press(' '); time.sleep(.5); kb.press('ArrowUp'); time.sleep(.2); check('끝 바꾸기: 잡아 두고 화살표', g.evaluate('sil.app.scene.lo') > c); kb.press(' ')
            step('화살표', arrows)

            def real():
                fresh(p, 'air/2'); time.sleep(2); check('진짜 연주: 실 잡기에 Tab', tab_to('#play button[aria-pressed]')); kb.press('Enter'); time.sleep(.4)
                q = "document.querySelector('#play button[aria-pressed]').getAttribute('aria-pressed')"; check('진짜 연주: Enter로 잡기', g.evaluate(q) == 'true', g.evaluate(q)); kb.press('Enter'); time.sleep(.4); check('진짜 연주: Enter로 놓기', g.evaluate(q) == 'false')
                kb.press(' '); time.sleep(.4); check('진짜 연주: 단추에서 스페이스', g.evaluate(q) == 'true', g.evaluate(q)); kb.press(' ')
            step('진짜 연주', real)

            def choose():
                fresh(p, 'ear1/0'); time.sleep(2); check('귀 확인: 듣기에 Tab', tab_to('#play button.snd')); kb.press('Enter')
                p.until("!document.querySelector('#play .opt[data-i]').disabled", 25, '보기'); time.sleep(.5)
                check('귀 확인: 보기에 Tab', tab_to('#play .opt[data-i="1"]')); kb.press('Enter'); time.sleep(.6); f = act(); check('귀 확인: 틀린 뒤 초점 남음', f and 'opt' in f['who'], f)
                check('귀 확인: 정답 보기에 Tab', tab_to('#play .opt[data-i="0"]')); kb.press('Enter'); time.sleep(2.4); f = act(); check('귀 확인: 정답 뒤 초점이 사라지지 않음', f is not None, f)
                check('귀 확인: 다음 단추에 Tab', tab_to('#btDo'))
            step('귀 확인', choose)
        finally:
            log['errs'] = p.errs
            (outdir / f'keys-{size}.json').write_text(json.dumps(log, ensure_ascii=False, indent=1), encoding='utf-8'); p.close()


def report(outdir):
    "표를 찍고, 끝까지 못 간 자리·화면 오류·자판에서 걸린 것이 하나라도 있으면 False"
    agg, good = {}, True
    for size in SIZES:
        fp = outdir / f'{size}.json'
        if not fp.exists(): continue
        d = json.loads(fp.read_text(encoding='utf-8')); n = len(d['found']); clean = sum(1 for v in d['found'].values() if not v['f'])
        print(f'== {size}: 화면 {n}곳 가운데 걸림 없는 곳 {clean} / 실패 {d["fail"]} / 오류 {d["errs"][:3]}')
        good = good and not d['fail'] and not d['errs']
        for name, v in d['found'].items():
            for f in v['f']:
                if f['k'] == '세로넘침' and f['t'] == 'visible': continue
                e = agg.setdefault(key(f), {'f': f, 'at': {}}); e['at'].setdefault(size, []).append(name)
                if f['k'] == '대비': e['f'] = min(e['f'], f, key=lambda x: x['r'])
    for k, e in sorted(agg.items(), key=lambda x: x[0][0]):
        f = e['f']; more = ''.join([f" ~ {f['who2']} '{f['t2']}'" if f.get('who2') else '', f" {f['px']}" if 'px' in f else '', f" by {f['by']}" if f.get('by') else '', f" {f['r']}:1({f['r2']}) {f['size']}px{' 꺼진단추' if f['dis'] else ''}" if 'r' in f else ''])
        at = '; '.join(f"{s}[{','.join(v[:3])}{'+' + str(len(v) - 3) if len(v) > 3 else ''}]" for s, v in e['at'].items())
        print(f"{f['k']} | {f['who']} '{f['t']}'{more} | {at}")
    for fp in sorted(outdir.glob('keys-*.json')):
        d = json.loads(fp.read_text(encoding='utf-8')); bad = [c for c in d['checks'] if not c['ok']]
        print(f'== {fp.stem}: 통과 {len(d["checks"]) - len(bad)} / 걸림 {len(bad)} / 오류 {d["errs"][:3]}')
        for c in bad: print('  ', c['name'], c['info'])
        good = good and not bad and not d['errs']
    return good


if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--out', default='out/s3_size'); a.add_argument('--size', default=','.join(SIZES)); a.add_argument('--only', choices=['size', 'keys']); a.add_argument('--report', action='store_true'); o = a.parse_args()
    out = Path(o.out); out.mkdir(parents=True, exist_ok=True)
    if not o.report:
        jobs = []
        if o.only != 'keys': jobs += [(size_run, s) for s in o.size.split(',')]
        if o.only != 'size': jobs += [(keys_run, s) for s in (['1366x768', '390x844'] if o.size == ','.join(SIZES) else o.size.split(','))]

        def go(j):
            try: j[0](j[1], out)
            except Exception: traceback.print_exc()
        with ThreadPoolExecutor(2) as ex: list(ex.map(go, jobs))
    sys.exit(0 if report(out) else 1)
