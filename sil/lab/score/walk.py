# 시안을 처음부터 끝까지 만져 봐요: python walk.py a|b [너비 높이] [그림 폴더] [--keys | --btn | --calm | --lite | --dead 소리 파일 없음 | --quick 음악을 끝까지 안 기다림]
import os, sys, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); A = [x for x in sys.argv[1:] if not x.startswith('--')]; way = A[0]; W, H = (int(A[1]), int(A[2])) if len(A) > 2 else (1280, 720); OUT = A[3] if len(A) > 3 else None; has = lambda k: '--' + k in sys.argv
BTN = has('btn'); KEYS = BTN or has('keys'); n = 0; er = []; span = min(W, H * 1.1); port = W / H < .95
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--autoplay-policy=no-user-gesture-required', '--mute-audio']); c = b.new_context(viewport={'width': W, 'height': H}, reduced_motion='reduce' if has('calm') else 'no-preference'); pg = c.new_page()
    pg.on('console', lambda m: er.append(m.type + ' ' + m.text) if m.type in ('error', 'warning') else None); pg.on('pageerror', lambda e: er.append('page ' + str(e)))
    if has('dead'): pg.route('**/a/*', lambda r: r.abort())
    def shot(tag):
        global n
        if OUT: pg.screenshot(path=f'{OUT}/{way}{n:02d}-{tag}.png')
        n += 1
    wait = pg.wait_for_timeout
    st = lambda: pg.evaluate('({i:lab.G.i,h:lab.G.x.h||"",beat:lab.band.beat?lab.band.beat.k+lab.band.beat.b.toFixed(1):"",live:lab.S.live?lab.S.live.size:0,tip:lab.G.tip,say:document.querySelector("#say").innerText.replace(/\\n+/g," / "),btn:document.querySelector("#act").hidden?"":document.querySelector("#act").textContent})')
    say = lambda t: print(t, json.dumps(st(), ensure_ascii=False), '오류 ' + str(er) if er else '')
    def until(js, t=24000):
        try: pg.wait_for_function(js, timeout=t)
        except Exception: say('멈춤: ' + js); shot('stuck'); print('오류', er); b.close(); sys.exit(1)
    def path(x, y, X, Y, k=14, ms=28, hold=0, tag=None):
        pg.mouse.move(x, y); pg.mouse.down()
        for i in range(k): pg.mouse.move(x + (X - x) * (i + 1) / k, y + (Y - y) * (i + 1) / k); wait(ms)
        wait(hold)
        if tag: shot(tag)
        pg.mouse.up()
    def drag(dx, dy, **o): x, y = pg.evaluate('lab.knot()'); path(x, y, x + dx, y + dy, **o)
    press = lambda: pg.click('#act') if BTN else pg.keyboard.press(' ')
    btn = lambda t: until(f'!document.querySelector("#act").hidden&&document.querySelector("#act").textContent==="{t}"')
    pg.goto(os.environ.get('SIL_URL', 'http://localhost:8778/sil/lab/score/') + f'?way={way}' + ('&lite' if has('lite') else '')); until('!!window.lab', 8000); wait(1300); shot('start'); pg.click('#act'); until('lab.G.i===0', 12000); wait(1600); shot('first'); say('처음')
    if way == 'a':
        press() if KEYS else drag(0 if port else span * .2, span * .2 if port else 0, hold=300)
        until('lab.G.x.on'); wait(1500); shot('strings'); say('바이올린'); wait(2500); shot('strings2')
        if has('quick'): btn('이어서'); pg.click('#act')
        until('lab.G.i===1'); wait(1200); shot('ready'); say('걸기 앞')
        for j, k in enumerate('rlf'):
            if KEYS: press(); wait(500)
            else: (x, y), (X, Y) = pg.evaluate(f'[lab.ends()[{j}],lab.hook("{k}")]'); path(x, y, X, Y, hold=250, tag=f'carry{j}')
            until(f'!!lab.G.x.h[{j}]'); wait(1700); shot(f'hung{j}'); say(f'{j + 1}가닥')
        wait(1200)
        if not KEYS: # 멜로디를 발로 옮기면 비올라의 음은 오른손으로 가요
            (x, y), (X, Y) = pg.evaluate('[lab.ends()[0],lab.hook("f")]'); path(x, y, X, Y, hold=150); wait(900); say('바꿔 걸기'); shot('swap'); btn('바흐처럼 걸기'); pg.click('#act'); wait(900); say('바흐처럼')
        btn('이어서'); pg.click('#act'); until('lab.G.i===2'); wait(1500); shot('all'); say('모두 앞')
        if KEYS: press()
        else: x, y = pg.evaluate('lab.knot()'); X, Y = pg.evaluate('lab.px(lab.H.at("org",[0,3.4,1.9]))'); path(x, y, X, Y, hold=300, tag='haul')
        until('lab.G.x.on'); wait(3600); shot('tutti1'); say('모두'); wait(2500); shot('tutti2'); until('lab.G.i===3', 16000)
    else:
        for j in range(12):
            if pg.evaluate('lab.G.x.want>=1||lab.G.i>0'): break
            press() if KEYS else drag(0, span * .42, k=12, ms=25, tag=f'grip{j}' if j in (0, 3) else None)
            if KEYS: until('lab.G.x.want>=1||lab.G.i>0')
            wait(700); shot(f'fly{j}'); say(f'{j + 1}번 당김')
        until('lab.G.i===1'); wait(1800); shot('dark'); say('도착')
        press() if KEYS else drag(0, span * .3, hold=300)
        until('lab.G.x.on'); wait(3500); shot('solo'); say('혼자')
        if has('quick'): wait(9500)
        else: wait(9500)
        shot('tutti'); say('모두'); until('lab.G.i===2', 16000); wait(1700); shot('two'); say('둘')
        if KEYS: press(); wait(1800); shot('vio'); say('바이올린'); press(); wait(1500)
        else: x, y = pg.evaluate('lab.knot()'); d = [0, -span * .3] if port else [-span * .6, 0]; path(x, y, x + d[0], y + d[1], hold=900, tag='vio'); wait(500); say('바이올린'); x, y = pg.evaluate('lab.knot()'); path(x, y, x - d[0] * 1.3, y - d[1] * 1.3, hold=900, tag='org')
        btn('이어서'); pg.click('#act'); until('lab.G.i===3')
    wait(1800); shot('end'); say('끝'); pg.click('#act'); wait(2200); shot('gold'); say('금빛'); print('화질', pg.evaluate('lab.q'), '실', pg.evaluate('lab.n'), '가벼운 화면', pg.evaluate('lab.H.lite'), '오류', er or 0); b.close()
