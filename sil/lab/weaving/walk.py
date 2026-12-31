# 끝까지 걸어 봐요. python walk.py [시험 이름 ...]  (이름이 없으면 모두, 넷씩 함께)
# 이름: 손짓-학생-너비x높이-방법. 방법은 drag 끌기, touch 손가락, key 자판만, btn 단추만, quick 짧은 길, flat 3D 없이, calm 움직임 줄이기, mute 소리 끄기, noimg 판화를 못 받음
import sys, os, json, math, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); U = os.environ.get('SIL_URL', 'http://localhost:8940/sil/lab/weaving/')
ALL = ['a-all-1366x768-drag', 'b-all-1366x768-drag', 'a-one-820x1180-touch', 'b-one-820x1180-touch', 'a-three-390x844-touch', 'b-three-390x844-touch', 'a-none-1920x1080-btn', 'b-none-1920x1080-btn', 'a-all-1180x820-key', 'b-all-1180x820-key', 'a-all-1180x820-quick', 'b-all-1180x820-quick', 'a-three-1366x768-flat', 'b-all-1366x768-flat', 'a-all-844x390-calm', 'b-all-844x390-calm', 'a-all-1366x768-noimg', 'b-all-1366x768-mute']
def run(name):
    hand, who, wh, how = name.split('-'); W, H = map(int, wh.split('x')); out = []; t0 = time.time()
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required']); c = b.new_context(viewport={'width': W, 'height': H}, has_touch=how == 'touch', reduced_motion='reduce' if how == 'calm' else 'no-preference'); g = c.new_page(); er = []
        g.on('pageerror', lambda e: er.append(str(e))); g.on('console', lambda m: er.append(m.text) if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
        if how == 'noimg': g.route('**/era.webp*', lambda r: r.abort())
        g.goto(U + f'?who={who}' + ('&flat' if how == 'flat' else '')); g.wait_for_function('window.lab&&!document.querySelector("#menu").hidden', timeout=9000)
        g.evaluate('window.N=0;const P=lab.S.play;lab.S.play=function(...a){window.N++;return P.apply(this,a)};0'); keep = g.evaluate('localStorage.length')
        cdp = c.new_cdp_session(g) if how == 'touch' else None
        def path(L, sec):
            n = len(L)
            if cdp:
                f = lambda t, q: cdp.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [{'x': q[0], 'y': q[1]}] if q else []}); f('touchStart', L[0])
                for q in L[1:]: f('touchMove', q); g.wait_for_timeout(sec * 1000 / n)
                f('touchEnd', None)
            else:
                g.mouse.move(*L[0]); g.mouse.down()
                for q in L[1:]: g.mouse.move(*q); g.wait_for_timeout(sec * 1000 / n)
                g.mouse.up()
        line = lambda a, z, n=24: [[a[0] + (z[0] - a[0]) * i / n, a[1] + (z[1] - a[1]) * i / n] for i in range(n + 1)]
        idw = lambda s, t=16000: g.wait_for_function(s, timeout=t); ready = lambda: idw('(lab.G.btn||lab.G.x.last)&&!lab.G.auto&&performance.now()-lab.G.t0>520')
        if how == 'mute': g.click('#snd')
        if how == 'key':
            g.focus(f'[data-hand={hand}]'); g.keyboard.press('Enter')
        else: g.click(f'[data-hand={hand}]')
        idw('lab.G.i>=0'); T = [time.time()]; press = lambda: (ready(), g.keyboard.press('Space') if how == 'key' else g.click('#act'))
        hands = how in ('drag', 'touch', 'flat', 'noimg', 'mute')
        def tug(dx, dy, sec=.5):
            if not hands: return press()
            ready(); g.wait_for_timeout(150); a = g.evaluate('lab.hand()'); path(line(a, [min(W - 4, max(4, a[0] + dx)), min(H - 4, a[1] + dy)]), sec)
        if how == 'key': g.focus('#hit')
        tug(0, 190); idw('["weave","turn"].includes(lab.id)')
        for k in range(5):
            if how == 'quick' and k == 1: ready(); g.click('#sub'); break
            if not hands: press(); g.wait_for_timeout(500); idw('lab.id!="weave"&&lab.id!="turn"||(lab.G.btn&&!lab.G.auto)'); continue
            ready(); g.wait_for_timeout(150); a = g.evaluate('lab.hand()')
            if hand == 'a': z = g.evaluate(f'lab.cloth({1.04 if k % 2 == 0 else -.04},({k}+.5)/5)'); path(line(a, z, 40), 2.4)
            else:
                o = g.evaluate('lab.centre()'); r = math.hypot(a[0] - o[0], a[1] - o[1]) * .8; path([[o[0] + r * math.sin(i / 60 * 6.6), o[1] - r * math.cos(i / 60 * 6.6)] for i in range(61)], 3.2)
            g.wait_for_timeout(300); idw(f'lab.id!="weave"&&lab.id!="turn"||lab.G.x.k>{k}&&!!lab.G.btn')
        idw('["tight","open"].includes(lab.id)', 20000); T.append(time.time()); tug(190 if hand == 'b' else 0, 190 if hand == 'a' else 0); idw('lab.id=="cloth"')
        g.wait_for_timeout(750); m0 = g.evaluate('[...lab.F.map.slice(0,144*120)].filter(v=>v<128).length'); full = g.evaluate('lab.F.fell>=.999&&lab.F.n==408')
        if not (m0 > 900 and full): out.append(f'천에 빈 곳: 무늬 {m0}, 끝까지 {full}')
        n0 = g.evaluate('N')
        if how == 'key':
            for k in ('ArrowRight', 'ArrowUp'): g.keyboard.press(k); g.wait_for_timeout(2000)
        elif how in ('btn', 'quick', 'calm'): g.click('#sub'); g.wait_for_timeout(2000)
        else: path(line(g.evaluate('lab.cloth(.05,.5)'), g.evaluate('lab.cloth(.95,.5)')), 1.2); g.wait_for_timeout(200); path(line(g.evaluate('lab.cloth(.5,.08)'), g.evaluate('lab.cloth(.5,.92)')), 1.2); g.wait_for_timeout(600)
        n1 = g.evaluate('N') - n0
        if how != 'mute' and n1 < 8: out.append(f'천을 쓸어도 소리가 적음 {n1}')
        press(); idw('lab.id=="class"'); press(); idw('lab.id=="last"'); tug(10, 170); idw('lab.id=="again"'); tug(0, 170); idw('lab.id=="end"'); g.wait_for_timeout(300); T.append(time.time()); notes = g.evaluate('N'); q = g.evaluate('[lab.q,lab.scene.lite]'); press(); idw('!document.querySelector("#menu").hidden')
        if g.evaluate('localStorage.length') != keep: out.append('기기에 무언가를 적었음')
        over = g.evaluate('document.documentElement.scrollWidth>innerWidth')
        if over: out.append('옆으로 넘침')
        if er: out.append('오류 ' + er[0][:200])
        b.close()
    return f"{'통과' if not out else '실패'} {name}: 천까지 {T[1]-T[0]:.0f}초, 끝까지 {T[2]-T[0]:.0f}초, 울린 음 {notes}, 화질 {q} {'; '.join(out)}"
def safe(n):
    try: return run(n)
    except Exception as e: return f'실패 {n}: {str(e)[:260]}'
L = sys.argv[1:] or ALL
with ThreadPoolExecutor(4) as ex:
    for r in ex.map(safe, L): print(r, flush=True)
