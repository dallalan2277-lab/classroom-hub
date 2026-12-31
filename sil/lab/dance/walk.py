# 시안을 처음부터 끝까지 만져 봐요: python walk.py a|b [너비 높이] [그림 폴더] [--keys | --btn | --calm | --lite | --dead 소리 파일 없음 | --noshell]
import sys, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); A = [x for x in sys.argv[1:] if not x.startswith('--')]; way = A[0]; W, H = (int(A[1]), int(A[2])) if len(A) > 2 else (1280, 720); OUT = A[3] if len(A) > 3 else None; has = lambda k: '--' + k in sys.argv
BTN = has('btn'); KEYS = BTN or has('keys'); n = 0; er = []; span = min(W, H * 1.1)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--enable-precise-memory-info']); c = b.new_context(viewport={'width': W, 'height': H}, reduced_motion='reduce' if has('calm') else 'no-preference'); pg = c.new_page()
    pg.on('console', lambda m: er.append(m.type + ' ' + m.text) if m.type in ('error', 'warning') else None); pg.on('pageerror', lambda e: er.append('page ' + str(e)))
    if has('dead'): pg.route('**/a/hf.*', lambda r: r.abort())
    def shot(tag):
        global n
        if OUT: pg.screenshot(path=f'{OUT}/{way}{n:02d}-{tag}.png')
        n += 1
    wait = pg.wait_for_timeout
    st = lambda: pg.evaluate('({i:lab.G.i,T:+lab.G.T.toFixed(2),dep:lab.H.dep.map(String).join(),tip:lab.G.tip,seq:!!(lab.seq&&lab.seq.run),say:document.querySelector("#say").innerText.replace(/\\n+/g," / "),btn:document.querySelector("#act").hidden?"":document.querySelector("#act").textContent})')
    say = lambda t: print(t, json.dumps(st(), ensure_ascii=False))
    def until(js, t=20000):
        try: pg.wait_for_function(js, timeout=t)
        except Exception: say('멈춤: ' + js); shot('stuck'); print('오류', er); b.close(); sys.exit(1)
    def drag(dx, dy, k=16, ms=30, hold=0, keep=False):
        x, y = pg.evaluate('lab.knot()'); pg.mouse.move(x, y); pg.mouse.down()
        for i in range(k): pg.mouse.move(x + dx * (i + 1) / k, y + dy * (i + 1) / k); wait(ms)
        wait(hold)
        if not keep: pg.mouse.up()
    press = lambda: pg.click('#act') if BTN else pg.keyboard.press(' ')
    pg.goto(f'http://localhost:8774/sil/lab/dance/?way={way}' + ('&lite' if has('lite') else '') + ('&shell=none' if has('noshell') else '')); until('!!window.lab', 8000); wait(1300); shot('start'); pg.click('#act'); until('lab.G.i===0', 9000); wait(3600 if way == 'b' else 1500); shot('first'); say('처음')
    if way == 'a':
        for j in range(4):
            if KEYS: press(); wait(1800); shot(f'pull{j}')
            else: L = pg.evaluate('lab.wide()'); drag((-1 if j % 2 else 1) * L * 1.1, 0, 26, 40, 500, True); shot(f'pull{j}'); pg.mouse.up()
            until(f'lab.G.T>={[3, 7, 11, 16][j]}-.02'); wait(250); shot(f'turn{j}'); say(f'{j + 1}번 당김')
        until('lab.G.i===1'); wait(900)
        if KEYS: press()
        else: drag(0, -span * .5, 18, 30, 100, True); shot('rise'); pg.mouse.up()
        until('lab.G.i===2'); wait(1500); shot('figure')
        if not has('noshell'):
            pg.click('#act'); until('lab.G.i===3'); wait(900); shot('ring'); say('껍질 앞')
            if KEYS: press(); wait(900); shot('grow')
            else:
                drag(-span * .12, 0, 8, 25, 500); wait(400); print('안쪽으로 끌면', pg.evaluate('+lab.G.x.uT.toFixed(2)')); m = 0
                x, y = pg.evaluate('lab.knot()'); pg.mouse.move(x, y); pg.mouse.down()
                for i in range(1, 7): X2 = min(W - 4, x + span * .32 * i / 6); pg.mouse.move(X2, y - (span * .32 * i / 6 - (X2 - x)) * 1.2); wait(420); shot(f'grow{i}')
                pg.mouse.up()
            until('lab.G.i===4', 9000); wait(500); shot('stand'); wait(2600); shot('hall'); say('껍질')
    else:
        for j in range(4):
            until(f'lab.G.x.c==={j}&&document.querySelector("#act").hidden===false'); wait([200, 3000, 200, 1500][j])
            if KEYS: press()
            else: drag(0, span * .2, 12, 30, 250, True); shot(f'bow{j}'); pg.mouse.up()
            until(f'lab.G.x.c==={j + 1}'); wait(900); shot(f'sent{j}'); say(f'{j + 1}번 보냄'); wait(2200); shot(f'walk{j}')
        until('lab.G.i===1', 30000); wait(1000); shot('stack')
        if KEYS: press()
        else: drag(span * .3, 0, 14, 30, 700, True); shot('half'); pg.mouse.move(W * .97, H * .4); wait(300); pg.mouse.up()
        until('lab.G.i===2'); wait(1500); shot('fan')
    say('모양'); pg.click('#act'); wait(1000); shot('gather'); wait(2500); shot('one'); say('끝'); pg.click('#act'); wait(1800); shot('gold'); say('왕'); print('화질', pg.evaluate('lab.q'), '실', pg.evaluate('lab.H.W.n'), '가벼운 화면', pg.evaluate('lab.H.lite'), '오류', er or 0); b.close()
