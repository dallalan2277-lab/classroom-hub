# 시안을 처음부터 끝까지 만져 봐요: python walk.py a|b [너비 높이] [그림 폴더] [--keys | --btn | --calm | --lite] [--shell=in|out|none] [--last]
import sys, os, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); A = [x for x in sys.argv[1:] if not x.startswith('--')]; way = A[0]; W, H = (int(A[1]), int(A[2])) if len(A) > 2 else (1280, 720); OUT = A[3] if len(A) > 3 else None; BTN = '--btn' in sys.argv; KEYS = BTN or '--keys' in sys.argv; CALM = '--calm' in sys.argv; Q = '&lite' if '--lite' in sys.argv else ''; SH = ([x[8:] for x in sys.argv if x.startswith('--shell=')] or ['in'])[0]; LAST = '--last' in sys.argv; Q += '&shell=' + SH; WRAP = way == 'a' and SH != 'none'; E = 4 if way == 'b' else 5
n = 0; er = []
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--enable-precise-memory-info']); c = b.new_context(viewport={'width': W, 'height': H}, reduced_motion='reduce' if CALM else 'no-preference'); pg = c.new_page()
    pg.on('console', lambda m: er.append(m.type + ' ' + m.text) if m.type in ('error', 'warning') else None); pg.on('requestfailed', lambda r: er.append('못 받음 ' + r.url.split('/')[-1] + ' ' + str(r.failure))); pg.on('pageerror', lambda e: er.append('page ' + str(e)))
    def shot(tag):
        global n
        if OUT: pg.screenshot(path=f'{OUT}/{way}{n:02d}-{tag}.png')
        n += 1
    st = lambda: pg.evaluate('({i:lab.G.i,s:+lab.G.s.toFixed(2),n:lab.G.x.n,tip:lab.G.tip,h:+lab.T.h.toFixed(2),p:Array.from(lab.T.p).map(v=>+v.toFixed(1)).join(""),tune:!!(lab.tune&&lab.tune.run),say:document.querySelector("#say").innerText.replace(/\\n+/g," / "),btn:document.querySelector("#act").hidden?"":document.querySelector("#act").textContent})')
    say = lambda tag: print(tag, json.dumps(st(), ensure_ascii=False)); wait = pg.wait_for_timeout
    def at(i, t=5000):
        try: pg.wait_for_function(f'lab.G.i==={i}', timeout=t)
        except Exception: say(f'{i}번으로 못 넘어감'); shot('stuck'); print('오류', er); b.close(); sys.exit(1)
    def drag(x, y, dx, dy, k=16, ms=30, hold=0, keep=False):
        pg.mouse.move(x, y); pg.mouse.down()
        for i in range(k): pg.mouse.move(x + dx * (i + 1) / k, y + dy * (i + 1) / k); wait(ms)
        wait(hold)
        if not keep: pg.mouse.up()
    pg.goto(f'http://localhost:8773/sil/lab/stage/?way={way}{Q}'); 
    try: pg.wait_for_function('!!window.lab', timeout=8000)
    except Exception: print('안 열림', er); b.close(); sys.exit(1)
    wait(1200); shot('start'); pg.click('#again' if LAST else '#act'); at(3 if LAST else 0); wait(1500); shot('first'); say('처음')
    span = min(W, H * 1.1)
    if KEYS:
        for i in range(16):
            s = st()
            if s['btn'] in ('이어서', '다시 해 보기') or s['i'] >= 4: break
            i0 = s['i']; pg.click('#act') if BTN else pg.keyboard.press(' ')
            try: pg.wait_for_function(f'lab.G.i!=={i0}||(lab.G.x.n!=={json.dumps(s.get("n"))}&&!lab.G.held)||lab.G.x.on', timeout=9000)
            except Exception: print('멈춤'); say('?'); break
            wait(300)
            if pg.evaluate('!!lab.G.x.on'): pg.wait_for_function('!lab.G.x.on', timeout=16000)
            say('자판')
    elif way == 'a':
        for j in range(0 if LAST else 3):
            P = pg.evaluate('(()=>{const s=lab.slot([1,0,3][lab.G.x.n]),y=s.y+2.5*s.k,z=s.z+.3;const a=lab.px([s.x+s.s*s.out-s.s*.95*s.k,y,z]),b=lab.px([s.x-s.s*.95*s.k,y,z]);return [a[0],a[1],b[0]]})()'); d = P[2] - P[0]; drag(P[0], P[1], d * .5, 0, 10, 25, 200, True); shot(f'push{j}'); pg.mouse.move(P[0] + d * 1.25, P[1]); wait(2300); pg.mouse.up(); wait(500); say(f'{j+1}장')
        if not LAST:
         at(1); wait(900); shot('three'); drag(W * .6, H * .7, 0, -span * .5, 16, 30, 300, True); shot('lift'); pg.mouse.up(); at(2); wait(1500); shot('under'); say('밑')
         a = pg.evaluate('lab.px([-7.4,-1.75,-.8])'); z = pg.evaluate('lab.px([7.4,-1.75,-.8])'); pg.mouse.move(*a); pg.mouse.down()
         for i in range(30): pg.mouse.move(a[0] + (z[0] - a[0]) * (i + 1) / 30, a[1] + (z[1] - a[1]) * (i + 1) / 30 - 14 * (i % 3)); wait(25)
         wait(150); shot('sweep'); pg.mouse.up(); say('쓸기'); at(3); wait(900); shot('linked')
        P = pg.evaluate('lab.px([6.95,5.4,.55])'); drag(P[0], P[1], 0, span * .36, 24, 30, 400, True); shot('raised'); say('들기'); pg.wait_for_function('lab.G.tip.startsWith("지금")', timeout=9000); wait(350); pg.mouse.up()
        for k, t in enumerate((180, 200, 250, 400, 700, 900, 1200, 1600)): wait(t); shot(f'fall{k}')
    else:
        def ropes(lim, tag):
            for r in range(9):
                if pg.evaluate('lab.G.s') >= lim - .02: break
                P = pg.evaluate('(()=>{const o=lab.scene;return null})()'); d = pg.evaluate('(()=>{const s=lab.G.s,f=lab.ropeAt,a=lab.px(f(s)),b=lab.px(f(Math.min(%s,s+.12)));return [a[0],a[1],b[0]-a[0],b[1]-a[1]]})()' % lim); l = (d[2] ** 2 + d[3] ** 2) ** .5 or 1; k = span * .22 / l; drag(d[0], d[1], d[2] * k, d[3] * k, 10, 25, 250); shot(f'{tag}{r}')
        ropes(1, 'down'); at(1); wait(1000); shot('under'); say('밑'); a = pg.evaluate('lab.knot()'); z = pg.evaluate('lab.px([0,-2.75,-2])'); drag(a[0], a[1], (z[0] - a[0]), (z[1] - a[1]), 16, 30, 1300, True); shot('one'); pg.mouse.up(); say('한 줄'); at(2); wait(500); ropes(3, 'up'); at(3); wait(800); shot('top'); say('위'); P = pg.evaluate('lab.px(lab.ropeAt(3))'); pg.mouse.move(*P); pg.mouse.down(); wait(900); shot('hold'); pg.wait_for_function('lab.G.tip.startsWith("지금")', timeout=9000); wait(350); pg.mouse.up()
        for k, t in enumerate((180, 200, 250, 400, 600, 600, 700, 900, 1500)): wait(t); shot(f'fall{k}')
    if WRAP:
        at(4, 14000)
        for k in range(0 if CALM else 7): wait(620); shot(f'wrap{k}')
        try: pg.wait_for_function('lab.G.x.ok&&!document.querySelector("#act").hidden', timeout=15000)
        except Exception: say('껍질이 안 끝남')
        wait(1800); say('껍질'); shot('shell'); pg.click('#act') if not KEYS or BTN else pg.keyboard.press(' ')
    at(E, 14000); wait(900); say('끝'); shot('end1')
    pg.click('#act'); wait(2600); say('마지막'); shot('end2'); print('빠르기', pg.evaluate('lab.q'), pg.evaluate('lab.T.N'), '오류', er or 0); b.close()
