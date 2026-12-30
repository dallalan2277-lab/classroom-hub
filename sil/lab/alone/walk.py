# 시안을 처음부터 끝까지 만져 봐요: python walk.py [너비 높이] [그림 폴더] [--keys | --btn | --tap 톡 눌러 잡기 | --touch | --calm | --lite | --dead 소리 파일 없음 | --bare 판화 파일 없음] [--part=1 바이마르 | 2 떠나보내기 | 3 혼자 남은 뒤]. part를 안 적으면 처음부터 끝까지 이어서 가요
import os, sys, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); A = [x for x in sys.argv[1:] if not x.startswith('--')]; W, H = (int(A[0]), int(A[1])) if len(A) > 1 else (1280, 720); OUT = A[2] if len(A) > 2 else None; has = lambda k: '--' + k in sys.argv; part = next((x[7:] for x in sys.argv if x.startswith('--part=')), '')
n = 0; er = []; URL = os.environ.get('SIL_URL', 'http://localhost:8783/sil/lab/alone/')
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--autoplay-policy=no-user-gesture-required', '--mute-audio']); c = b.new_context(viewport={'width': W, 'height': H}, reduced_motion='reduce' if has('calm') else 'no-preference', has_touch=has('touch')); pg = c.new_page(); wait = pg.wait_for_timeout
    pg.on('console', lambda m: er.append(m.type + ' ' + m.text) if m.type in ('error', 'warning') else None); pg.on('pageerror', lambda e: er.append('page ' + str(e) + ' ' + (e.stack or '')[:300]))
    if has('dead'): pg.route('**/a/*', lambda r: r.abort())
    if has('bare'): pg.route('**/print.webp', lambda r: r.abort())
    cdp = c.new_cdp_session(pg) if has('touch') else None
    def shot(tag):
        global n
        if OUT: pg.screenshot(path=f'{OUT}/{n:02d}-{tag}.png')
        n += 1
    def say(t): print(t, json.dumps(pg.evaluate('({id:lab.id,at:lab.where(lab.band.pos),go:Object.values(lab.H.go).map(v=>+v.toFixed(2)).join(" "),n:lab.n,tip:lab.G.tip,say:document.querySelector("#say").innerText.replace(/\\n+/g," / "),btn:document.querySelector("#act").hidden?"":document.querySelector("#act").textContent})'), ensure_ascii=False), '오류 ' + str(er) if er else '')
    def until(js, t=26000):
        try: pg.wait_for_function(js, timeout=t)
        except Exception: say('멈춤: ' + js); shot('stuck'); print('오류', er); b.close(); sys.exit(1)
    def touch(kind, x=0, y=0): cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [] if kind == 'touchEnd' else [{'x': x, 'y': y}]})
    def hold():
        x, y = pg.evaluate('lab.knot()')
        if has('keys'): pg.keyboard.down(' ')
        elif has('btn'): pg.hover('#act'); pg.mouse.down()
        elif has('tap'): pg.click('#act')
        elif has('touch'): touch('touchStart', x, y); wait(60); touch('touchMove', x + 6, y + 14)
        else: pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + 8, y + 24, steps=5)
    def free():
        if has('keys'): pg.keyboard.up(' ')
        elif has('tap'): pg.click('#act')
        elif has('touch'): touch('touchEnd')
        else: pg.mouse.up()
    pg.goto(URL + ('?lite' if has('lite') else '')); until('!!window.lab', 8000); wait(1200); shot('start'); pg.click('#act'); until('lab.G.i>=1', 12000); wait(1900); shot('first'); say('처음')
    if part in ('', '1'):
        hold(); wait(2600); shot('town1'); say('버팀'); free(); wait(500); hold(); until('lab.G.x.free'); wait(700); shot('town2'); say('풀려남'); wait(1500); shot('town3'); free(); until('lab.G.x.go'); wait(1500); shot('walk1'); wait(2200); shot('walk2'); until('lab.H.split>.45'); shot('split'); say('쾨텐으로')
        until('lab.id==="all"')
    if part == '2': pg.evaluate('lab.go(lab.steps.findIndex(s=>s.id==="all"))')
    if part in ('', '2'):
        until('lab.id==="all"'); wait(3200); shot('knot'); say('한 매듭')
        hold(); wait(1600); shot('play'); say('잡음'); wait(1600); free(); until('lab.G.x.said'); wait(900); shot('low1'); wait(900); shot('low2'); until('lab.G.tip'); shot('low3'); say('첼로와 비올로네가 떠남')
        hold(); wait(1400); shot('again'); free(); until('lab.id==="solo"&&lab.G.x.a'); wait(1100); shot('mid1'); wait(1200); shot('mid2'); until('lab.G.x.b'); wait(1500); shot('solo'); say('혼자')
    if part == '3': pg.evaluate('lab.go(lab.steps.findIndex(s=>s.id==="all"));lab.G.mus=true;for(const k of ["vc","vn","va","v1","v2","fl"])lab.G.slip[k]=1;lab.band.play([[38.4,57.2]],{loop:true});lab.go(lab.steps.findIndex(s=>s.id==="solo"))'); until('lab.G.x.b'); wait(1200)
    if part in ('', '3'):
        x, y = W * .6, H * .3; pg.mouse.move(x, y)
        for i in range(12): pg.mouse.move(x + i * W * .02, y + i * 4); wait(30)
        shot('stroke'); hold(); wait(1500); free(); wait(500); say('일찍 놓음'); hold(); wait(2500); shot('hold'); say('버팀'); until('lab.G.x.back'); shot('call'); until('lab.id==="back"'); wait(250); shot('back'); say('돌아옴'); wait(3000); has('tap') or free(); shot('back2')
        until('lab.G.btn==="이어서"', 20000); wait(700); pg.click('#act'); until('lab.id==="end"', 20000); wait(3600); shot('end'); say('끝'); pg.click('#act'); wait(3600); shot('gold'); say('금빛'); wait(300); pg.click('#act'); wait(1500); shot('out'); until('lab.G.i<0')
    print('화질', pg.evaluate('lab.q'), '가벼운 화면', pg.evaluate('lab.H.lite'), '오류', er or 0); b.close()
