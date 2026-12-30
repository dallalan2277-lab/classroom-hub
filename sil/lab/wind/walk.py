# 두 시안을 처음부터 끝까지 손으로(마우스) 해 보고 단계마다 사진을 남겨요: python walk.py 폴더 a|b [너비 높이] [how: mouse|btn|key] [reduced] [nosound] [ext]
import sys, os, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
A = sys.argv; OUT = A[1]; WAY = A[2]; W, H = (int(A[3]), int(A[4])) if len(A) > 4 else (1366, 768); HOW = A[5] if len(A) > 5 else 'mouse'; X = A[6:]; os.makedirs(OUT, exist_ok=True)
URL = os.environ.get('SIL_URL', 'http://localhost:8784/sil/lab/wind/')
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required']); c = b.new_context(viewport={'width': W, 'height': H}, has_touch=W < 1200, reduced_motion='reduce' if 'reduced' in X else 'no-preference'); g = c.new_page(); er = []
    g.on('console', lambda m: m.type == 'error' and er.append(m.text)); g.on('pageerror', lambda e: er.append('오류 ' + str(e)))
    if 'nosound' in X: g.route('**/*.m4a', lambda r: r.abort())
    g.goto(URL + '?way=' + WAY + ('&light=' + [x for x in X if x.startswith('light')][0][5:] if any(x.startswith('light') for x in X) else '')); g.wait_for_function('window.lab', timeout=20000); g.wait_for_timeout(700); n = [0]; t0 = time.time(); E = lambda s: g.evaluate(s)
    if er: print(er)
    def shot(k): n[0] += 1; g.screenshot(path=f'{OUT}/{WAY}{n[0]:02d}-{k}.png'); print(f'{time.time()-t0:5.1f}초', k, E('({id:lab.id,say:document.querySelector("#say").innerText,tip:lab.G.tip,btn:lab.G.btn,n:lab.n,v:lab.W.v.map(x=>+x.toFixed(2)),p:+lab.W.p.toFixed(2),i:lab.T.i})'))
    def until(s, sec=20): g.wait_for_function(s, timeout=sec * 1000, polling=50)
    def lever(i, hold=.62):
        if HOW == 'btn': g.click('#act'); g.wait_for_timeout(600); return
        if HOW == 'key': k = ['ArrowLeft', 'ArrowRight'][i]; g.keyboard.down(k); g.wait_for_timeout(int(hold * 1000 + 120)); g.keyboard.up(k); return
        a = E(f'lab.tread({i})'); z = E(f'lab.tread({i},1)'); g.mouse.move(*a); g.mouse.down(); g.mouse.move(z[0], z[1], steps=8); g.wait_for_timeout(int(hold * 1000)); g.mouse.up()
    shot('처음'); g.click('#act'); until('lab.G.i>=0', 14); print('소리', E('[lab.S.on,lab.S.ready("o8"),lab.S.ready("o4")]'))
    if WAY == 'a':
        g.wait_for_timeout(1900); shot('종'); a = E('lab.tread(0)')
        if HOW == 'mouse': z = E('lab.tread(0,1)'); g.mouse.move(*a); g.mouse.down(); g.mouse.move((a[0]+z[0])/2, (a[1]+z[1])/2, steps=6); g.wait_for_timeout(150); shot('누르는중'); g.mouse.move(z[0], z[1], steps=6); g.wait_for_timeout(600); shot('다누름'); g.mouse.up()
        else: lever(0)
        until('lab.id=="one"'); g.wait_for_timeout(1700); shot('울림'); until('lab.G.x.c', 12); g.wait_for_timeout(700); shot('끊김'); until('!!lab.G.btn', 6); g.wait_for_timeout(200); (g.click('#act') if HOW != 'key' else g.keyboard.press(' ')); until('lab.id=="keep"', 12); g.wait_for_timeout(500); shot('번갈아'); k = 0
        while E('lab.id') == 'keep' and not E('!!lab.G.x.end') and k < 24:
            i = E('lab.W.next')
            if E(f'lab.W.v[{i}]<.35 && !lab.W.auto[{i}]'): lever(i); k += 1
            if k == 3: shot('잇는중'); k += 1
            if k == 6 and 'cut' in X: g.wait_for_timeout(5600); shot('끊김2'); k += 1
            g.wait_for_timeout(120)
        g.wait_for_timeout(300); shot('다이음'); print('누른 횟수', k, '끊긴 횟수', E('lab.G.x.f'))
    else:
        g.wait_for_timeout(1500); shot('바람없음'); a = E('lab.pipe(2)')
        if HOW == 'mouse': g.mouse.move(*a); g.mouse.down(); g.wait_for_timeout(200); g.mouse.up()
        elif HOW == 'btn': g.click('#act')
        else: g.keyboard.press(' ')
        g.wait_for_timeout(800); shot('안울림'); until('lab.id=="pull"', 10); g.wait_for_timeout(700); shot('손잡이')
        def pull():
            if HOW == 'btn': g.click('#act')
            elif HOW == 'key': g.keyboard.press(' ')
            else: a = E('lab.knob()'); g.mouse.move(*a); g.mouse.down(); g.mouse.move(a[0], a[1] + H * .09, steps=8); g.wait_for_timeout(200); g.mouse.up()
        pull(); g.wait_for_timeout(500); shot('종울림'); until('lab.id=="play"', 10); g.wait_for_timeout(900); shot('연주'); k = 0; d = 0
        while E('lab.id') == 'play' and not E('!!lab.G.x.fin') and k < 60:
            if E('!!lab.G.x.out'):
                if d == 0: g.wait_for_timeout(500); shot('바람다함'); d = 1
                if not E('!!lab.G.x.ok'): pull()
                g.wait_for_timeout(300); k += 1; continue
            t = E('lab.G.steps0||lab.steps[lab.G.i].target(lab.G.x)')
            if t < 0: g.wait_for_timeout(100); continue
            if HOW == 'mouse': a = E(f'lab.pipe({t})'); g.mouse.move(*a); g.mouse.down(); g.wait_for_timeout(420); g.mouse.up()
            elif HOW == 'btn': r = g.locator('#act').bounding_box(); g.mouse.move(r['x'] + 20, r['y'] + 20); g.mouse.down(); g.wait_for_timeout(420); g.mouse.up()
            else: g.keyboard.down(' '); g.wait_for_timeout(420); g.keyboard.up(' ')
            g.wait_for_timeout(110); k += 1
            if k == 4: shot('연주중')
        g.wait_for_timeout(600); shot('열한음')
    until('lab.id=="turn"', 12); g.wait_for_timeout(3000); shot('앞'); until('lab.G.x.ok', 12); g.wait_for_timeout(2500); shot('앞에서들음'); a = E('lab.knob()')
    if HOW == 'mouse': g.mouse.move(*a); g.mouse.down(); g.mouse.move(a[0] - W * .2, a[1], steps=10); g.wait_for_timeout(500); shot('돌리는중'); g.mouse.move(a[0] - min(W * .62, 620), a[1], steps=10); g.wait_for_timeout(300); g.mouse.up()
    elif HOW == 'btn': g.click('#act')
    else: g.keyboard.press(' ')
    until('lab.id=="end"', 12); g.wait_for_timeout(1500); shot('사람'); g.click('#act') if HOW != 'key' else g.keyboard.press(' '); g.wait_for_timeout(2200); shot('금빛'); g.click('#act') if HOW != 'key' else g.keyboard.press(' '); g.wait_for_timeout(2900); shot('한가닥'); until('lab.G.i<0', 8); g.wait_for_timeout(1500); shot('다시처음')
    print('오류', er or '없음', '걸린 시간', round(time.time() - t0)); b.close()
