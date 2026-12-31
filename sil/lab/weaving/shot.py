# 화면을 찍어요: python shot.py 폴더 hand who 너비 높이 [걸음마다 멈출 곳 ...]
import sys, os, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); A = sys.argv; OUT, HAND, WHO, W, H = A[1], A[2], A[3], int(A[4]), int(A[5]); X = A[6:]; os.makedirs(OUT, exist_ok=True)
U = os.environ.get('SIL_URL', 'http://localhost:8940/sil/lab/weaving/')
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required']); g = b.new_context(viewport={'width': W, 'height': H}).new_page(); er = []
    g.on('console', lambda m: er.append(m.text) if m.type in ('error', 'warning') else None); g.on('pageerror', lambda e: (er.append(str(e)), print('ERR', str(e), str(e.stack)[:300]) if len(er) < 4 else None))
    g.goto(U + '?' + '&'.join([f'hand={HAND}', f'who={WHO}'] + [x for x in X if x.startswith('light') or x in ('flat', 'rest')])); g.wait_for_timeout(1500)
    if er: print('\n'.join(er)[:3000]); er.clear()
    n = [0]
    def shot(k): n[0] += 1; g.screenshot(path=f'{OUT}/{n[0]:02d}-{k}.png')
    shot('menu')
    if HAND == 'board': g.click('#toboard')
    else: g.click(f'[data-hand={HAND}]')
    g.wait_for_function('lab.G.i>=0', timeout=12000); g.wait_for_timeout(900); shot('first')
    def btn(): g.wait_for_function('!document.querySelector("#act").hidden&&!lab.G.auto', timeout=9000); g.click('#act')
    if HAND == 'board':
        g.wait_for_timeout(2500)
        for D in ('35853853', '83835385', '55383585'):
            for d in D: g.keyboard.press(d); g.wait_for_timeout(90)
        g.wait_for_timeout(700); shot('typed'); btn(); g.wait_for_timeout(14000); shot('canon'); g.click('#sub'); g.wait_for_timeout(1500); shot('heard')
    else:
        btn(); g.wait_for_timeout(1500); shot('un'); g.wait_for_function('["weave","turn"].includes(lab.id)', timeout=9000); g.wait_for_timeout(900); shot('w0')
        for k in range(5):
            btn(); g.wait_for_timeout(1100); shot(f'w{k}a'); g.wait_for_timeout(300); g.wait_for_function('!document.querySelector("#act").hidden&&!lab.G.auto', timeout=15000); g.wait_for_timeout(500); shot(f'w{k}b')
        btn(); g.wait_for_timeout(700); shot('tight'); g.wait_for_timeout(700); shot('tight2'); g.wait_for_function('lab.id=="cloth"', timeout=9000); g.wait_for_timeout(1800); shot('cloth')
        a = g.evaluate('lab.cloth(.15,.6)'); z = g.evaluate('lab.cloth(.85,.6)'); g.mouse.move(*a); g.mouse.down(); g.mouse.move(*z, steps=24); shot('swipe'); g.mouse.up(); g.wait_for_timeout(300)
        btn(); g.wait_for_timeout(1200); shot('class'); btn()
    if HAND == 'board': btn()
    g.wait_for_timeout(1000); shot('last'); btn(); g.wait_for_timeout(1500); shot('last2'); g.wait_for_function('lab.id=="again"', timeout=9000); g.wait_for_timeout(800); shot('again'); btn(); g.wait_for_function('lab.id=="end"', timeout=9000); g.wait_for_timeout(1500); shot('end')
    print('오류', er[:6] or '없음'); b.close()
