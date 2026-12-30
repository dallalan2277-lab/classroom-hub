# 시안을 써 보며 확인해요. py -3.12 test/check.py size|hand|other|speed   (넷을 한꺼번에 돌려도 되지만 speed는 혼자 돌려야 값이 믿을 만해요)
#   size  화면 크기 여섯에서 글이 잘리지 않는지, 단추가 44px 이상인지, 겹치는 글이 없는지
#   hand  터치(눌러 넘기기, 쓸기, 캐릭터 건드리기), 바퀴, 자판만으로 끝까지
#   other 소리 끄기, 움직임 줄이기, 3D 없이, 다른 탭, 화면 돌리기, 글자 대비
#   speed 그래픽 장치 없이(CPU로만) 진짜 시계로 4초씩
import os, sys, threading, io
from PIL import Image
from playwright.sync_api import sync_playwright
from look import serve, SOFT, OUT
what = sys.argv[1] if len(sys.argv) > 1 else 'size'; threading.Timer(118 if what == 'speed' else 58, lambda: (print(what, '시간이 지나 멈춰요', flush=True), os._exit(1))).start()
s, base = serve(); bad = []; say = lambda ok, *a: (print('통과' if ok else '실패', *a, flush=True), ok or bad.append(a))
READY = 'window.read&&(!read.troupe||read.troupe.ready!==false)'
BOX = '''() => { const r = (q) => { const e = document.querySelector(q); if (!e || !e.offsetParent && getComputedStyle(e).position !== 'fixed') return null; const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }, W = innerWidth, H = innerHeight, out = [];
 const now = document.querySelector('#paras li.now').getBoundingClientRect(), col = document.querySelector('#col').getBoundingClientRect(), nav = r('#nav'), t = r('#title'), fr = document.querySelector('#from').textContent ? r('#from') : null, lab = r('#lab');
 if (now.bottom > col.bottom + 1.5) out.push('글 아래가 ' + Math.round(now.bottom - col.bottom) + 'px 잘림'); if (now.right > W + 1 || t[2] > W + 1) out.push('오른쪽으로 넘침'); if (nav[3] > H + 1) out.push('단추가 화면 밖'); if (now.top < t[3] - 2) out.push('제목과 글이 겹침'); if (lab[3] > t[1] + 1) out.push('제목과 위 단추가 겹침 ' + Math.round(lab[3] - t[1]));
 if (fr) { if (fr[1] < now.bottom && fr[0] < now.right && fr[2] > now.left) out.push('그림 이름과 글이 겹침'); const g = document.querySelector('#btNext').getBoundingClientRect(); if (fr[3] > g.top && fr[1] < g.bottom && fr[0] < g.right) out.push('그림 이름과 단추가 겹침'); }
 for (const b of document.querySelectorAll('button')) { if (!b.offsetParent && getComputedStyle(b.parentElement).position !== 'fixed' || b.hidden) continue; const q = b.getBoundingClientRect(); if (q.width && (q.height < 43.5 || q.width < 36)) out.push('작은 단추 ' + b.textContent + ' ' + Math.round(q.width) + '×' + Math.round(q.height)); if (q.right > W + 1) out.push('단추 넘침 ' + b.textContent); }
 return out; }'''
N = '() => +document.querySelector("#paras li.now").dataset.i'
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', *(SOFT if what == 'speed' else [])]); err = []
    def page(**k):
        c = b.new_context(**k); g = c.new_page(); g.on('pageerror', lambda e: err.append(str(e)[:200])); g.on('console', lambda m: err.append(m.text[:200]) if m.type == 'error' else None); g.on('requestfailed', lambda r: err.append('못 받음 ' + r.url[-60:])); return g
    if what == 'size':
        for w, h in ((390, 844), (360, 640), (820, 1180), (1180, 820), (1366, 768), (1920, 1080), (844, 390)):
            g = page(viewport={'width': w, 'height': h}); L = []
            for way in ('a', 'b'):
                g.goto(f'{base}?level=2#{way}1'); g.wait_for_function(READY)
                for at in range(3):
                    g.evaluate('([w,a])=>read.go(w,a)', [way, at])
                    for n in range(5): g.evaluate('n=>read.turn(n,true)', n); g.add_style_tag(content='#paras{transition:none!important}') if n == 0 and at == 0 else None; g.wait_for_timeout(20); L += [f'{way}{at + 1} {n + 1}번째: {x}' for x in g.evaluate(BOX)]
            say(not L, f'{w}×{h}', sorted(set(L))[:12]); g.close()
    if what == 'hand':
        g = page(viewport={'width': 820, 'height': 1180}, has_touch=True, is_mobile=True)
        for way in ('a', 'b'):
            g.goto('about:blank'); g.goto(f'{base}#{way}1'); g.wait_for_function(READY); g.wait_for_timeout(500)
            g.touchscreen.tap(400, 420); g.wait_for_timeout(200); say(g.evaluate(N) == 0, way, '캐릭터를 눌러도 글이 넘어가지 않음')
            g.tap('#btNext'); say(g.evaluate(N) == 1, way, '다음 단추'); g.tap('#btBack'); say(g.evaluate(N) == 0, way, '앞 글 단추')
            t = g.context.new_cdp_session(g)
            for x0, x1, want in ((600, 300, 1), (300, 600, 0)):
                t.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x0, 'y': 800}]}); [t.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x0 + (x1 - x0) * i / 5, 'y': 800}]}) for i in range(1, 6)]; t.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); g.wait_for_timeout(60); say(g.evaluate(N) == want, way, f'글을 {"왼" if x1 < x0 else "오른"}쪽으로 쓸기')
            for i in range(4): g.tap('#btNext'); g.wait_for_timeout(60)
            say(g.evaluate('document.body.classList.contains("done")'), way, '끝까지 가면 실 한 가닥'); g.wait_for_timeout(2600); say(g.evaluate('read.troupe.p') < .05, way, '캐릭터가 한 가닥으로 돌아감'); g.tap('#btNext'); g.wait_for_function(READY); say(g.evaluate('read.at') == 1 and g.evaluate(N) == 0, way, '다음 자리로')
        g.close(); g = page(viewport={'width': 1180, 'height': 820})
        for way in ('a', 'b'):
            g.goto('about:blank'); g.goto(f'{base}#{way}2'); g.wait_for_function(READY); g.wait_for_timeout(400)
            for k, want in (('ArrowRight', 1), ('ArrowDown', 2), ('ArrowLeft', 1), ('Space', 2), ('PageDown', 3), ('PageUp', 2)): g.keyboard.press(k); say(g.evaluate(N) == want, way, '자판', k)
            g.mouse.move(300, 400); g.mouse.wheel(0, 120); g.wait_for_timeout(80); say(g.evaluate(N) == 3, way, '바퀴'); g.click('#paras li.read >> nth=2'); say(g.evaluate(N) == 2, way, '읽은 글을 눌러 돌아가기')
            g.goto('about:blank'); g.goto(f'{base}#{way}1'); g.wait_for_function(READY); seq = []
            for i in range(14):
                g.keyboard.press('Tab'); seq.append(g.evaluate('(()=>{const e=document.activeElement,s=getComputedStyle(e);return [e.id||e.dataset.way||e.dataset.at||e.tagName, s.outlineStyle!=="none"&&parseFloat(s.outlineWidth)>=2]})()'))
                if seq[-1][0] == 'btNext': break
            say(seq[-1][0] == 'btNext' and all(x[1] for x in seq), way, 'Tab으로 다음 단추까지, 자리마다 테두리', [x[0] for x in seq]); g.keyboard.press('Enter'); say(g.evaluate(N) == 1, way, 'Enter로 넘기기')
            g.focus('#cv'); g.keyboard.press('Enter'); g.wait_for_timeout(120); say(g.evaluate(N) == 1, way, '자판으로 캐릭터 건드리기(글은 그대로)')
            p0 = (820, 420); a = Image.open(io.BytesIO(g.screenshot(clip={'x': 520, 'y': 60, 'width': 640, 'height': 700}))); g.wait_for_timeout(2500); g.mouse.click(*p0); g.wait_for_timeout(180); g.screenshot(path=str(OUT / f'poke-{way}.png'))
    if what == 'other':
        g = page(viewport={'width': 1180, 'height': 820}, reduced_motion='reduce')
        for way in ('a', 'b'):
            g.goto('about:blank'); g.goto(f'{base}#{way}1'); g.wait_for_function(READY); ok = []
            for n in range(4):
                g.evaluate('n=>read.turn(n)', n); g.wait_for_timeout(350); c = {'x': 500, 'y': 60, 'width': 660, 'height': 690}; x = g.screenshot(clip=c); g.mouse.click(820, 400); g.wait_for_timeout(500); ok.append(x == g.screenshot(clip=c))
            say(all(ok), way, '움직임 줄이기: 멈춘 그림이고 눌러도 그대로', ok); say(g.evaluate('getComputedStyle(document.querySelector("#paras")).transitionDuration') in ('0s', '0.001s', '1e-05s') or g.evaluate('getComputedStyle(document.querySelector("#paras li.now")).animationName') == 'none', way, '움직임 줄이기: 글도 미끄러지지 않음')
        g.close()
        for size in ((1180, 820), (390, 844)):
            g = page(viewport={'width': size[0], 'height': size[1]})
            for way in ('a', 'b'):
                g.goto('about:blank'); g.goto(f'{base}?nogl#{way}2'); g.wait_for_function('window.read'); ok = []
                for n in range(5): g.wait_for_function('document.querySelector("#still img").complete&&document.querySelector("#still img").naturalWidth>0', timeout=4000); ok.append(g.evaluate('document.querySelector("#still img").src').split('/')[-1]); g.screenshot(path=str(OUT / f'nogl-{way}{size[0]}.png')) if n == 2 else None; g.click('#btNext') if n < 4 else None
                g.mouse.click(size[0] * .7, size[1] * .4); say(len(set(ok)) == 5, way, size, '3D 없이: 문단마다 다른 그림', ok)
            g.close()
        g = page(viewport={'width': 1180, 'height': 820}); g.goto(f'{base}#a1'); g.wait_for_function(READY); g.click('#btMute'); say(g.inner_text('#btMute') == '소리 켜기' and g.get_attribute('#btMute', 'aria-pressed') == 'true', '소리 끄기'); g.mouse.click(820, 420)
        g.set_viewport_size({'width': 820, 'height': 1180}); g.wait_for_timeout(400); say(not g.evaluate(BOX), '화면 돌리기', g.evaluate(BOX))
        lost = g.evaluate('''async () => { const e = document.querySelector('#cv').getContext('webgl').getExtension('WEBGL_lose_context'); e.loseContext(); await new Promise(r => setTimeout(r, 400)); const s = !document.querySelector('#still').hidden; e.restoreContext(); await new Promise(r => setTimeout(r, 900)); return [s, document.querySelector('#still').hidden]; }'''); say(lost == [True, True], '그림 장치가 끊기면 멈춘 그림, 돌아오면 다시 움직임', lost)
        lum = lambda c: sum(k * ((v / 255 / 12.92) if v / 255 <= .03928 else ((v / 255 + .055) / 1.055) ** 2.4) for k, v in zip((.2126, .7152, .0722), c)); rat = lambda x, y: (max(lum(x), lum(y)) + .05) / (min(lum(x), lum(y)) + .05); g.close()
        for size, way in (((1180, 820), 'a'), ((1180, 820), 'b'), ((390, 844), 'a'), ((390, 844), 'b')):
            g = page(viewport={'width': size[0], 'height': size[1]}); low = 99; g.goto(f'{base}#{way}1'); g.wait_for_function(READY)
            for at in range(3):
                g.evaluate('([w,a])=>{read.go(w,a);read.turn(1,true)}', [way, at]); g.wait_for_function(READY); g.wait_for_timeout(1500); R = g.evaluate('''() => [...document.querySelectorAll('#paras li.now, #paras li.read, #from, #title')].filter(e => e.textContent && e.offsetHeight).map(e => { const b = e.getBoundingClientRect(), c = getComputedStyle(e).color.match(/[0-9.]+/g).map(Number); return [e.id || e.className, b.left, b.top, b.width, b.height, c]; })'''); g.add_style_tag(content='.x-hide *{color:transparent!important;-webkit-text-stroke-color:transparent!important} .x-hide li::before,.x-hide li::after{opacity:0!important}'); g.evaluate('document.body.classList.add("x-hide")'); g.wait_for_timeout(700); im = Image.open(io.BytesIO(g.screenshot())).convert('RGB'); g.evaluate('document.body.classList.remove("x-hide")')
                for nm, x, y, w, h, c in R:
                    m = im.crop((max(0, int(x)), max(0, int(y)), int(x + w), int(y + h))); px = sorted(m.get_flattened_data(), key=lum); q = px[int(len(px) * .98)]; r = rat(c[:3], q); low = min(low, r)
                    if r < 4.5: print('   낮음', way, at + 1, nm, round(r, 1), q)
            say(low >= 4.5, '글자 대비(밝은 쪽 2%를 뺀 바탕)', size, way, round(low, 1)); g.close()
    if what == 'speed':
        for way in ('a', 'b'):
            for at in (1, 2, 3):
                g = page(viewport={'width': 1180, 'height': 820}); g.goto(f'{base}#{way}{at}'); g.wait_for_function(READY); g.evaluate('()=>{let l=0;window.__g=[];const f=(t)=>{if(l)__g.push(t-l);l=t;requestAnimationFrame(f)};requestAnimationFrame(f)}'); g.wait_for_timeout(5000); r = []
                for n in (1, 2, 3): g.evaluate('n=>{__g.length=0;read.turn(n)}', n); g.wait_for_timeout(3000); x = sorted(g.evaluate('__g')); r.append(round(x[len(x) // 2]))
                say(max(r) <= 50, f'{way}{at} 한 장에 걸린 시간(ms)', r, '단계', g.evaluate('read.level')); g.close()
    say(not err, '화면 오류', err[:4]); b.close()
print(what, '실패', len(bad), flush=True); os._exit(1 if bad else 0)
