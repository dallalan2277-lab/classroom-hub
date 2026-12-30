# 자리와 시안을 되풀이해 바꿔도 메모리가 쌓이지 않는지, 화면을 가리면 그리기를 멈추는지. py -3.12 test/mem.py
import os, threading
from playwright.sync_api import sync_playwright
from look import serve
threading.Timer(58, lambda: (print('시간이 지나 멈춰요', flush=True), os._exit(1))).start(); s, base = serve(); READY = 'window.read&&(!read.troupe||read.troupe.ready!==false)'
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio']); g = b.new_page(viewport={'width': 1180, 'height': 820}); g.add_init_script('''(()=>{const P=WebGLRenderingContext.prototype;window.LIVE={b:0,t:0,p:0,d:0};for(const [m,k,v] of [['createBuffer','b',1],['deleteBuffer','b',-1],['createTexture','t',1],['deleteTexture','t',-1],['createProgram','p',1],['deleteProgram','p',-1],['drawElements','d',1],['drawArrays','d',1]]){const f=P[m];P[m]=function(...a){LIVE[k]+=v;return f.apply(this,a)}}})()''')
    g.goto(f'{base}?level=0#a1'); g.wait_for_function(READY); c = g.context.new_cdp_session(g); c.send('Performance.enable')
    def mem(): c.send('HeapProfiler.collectGarbage'); return next(m['value'] for m in c.send('Performance.getMetrics')['metrics'] if m['name'] == 'JSHeapUsedSize') / 1048576
    def lap():
        for w in 'ab':
            for a in range(3): g.evaluate('([w,a])=>read.go(w,a)', [w, a]); g.wait_for_function(READY); [(g.evaluate('n=>read.turn(n)', n), g.wait_for_timeout(120)) for n in (1, 3, 4)]
        g.evaluate('read.go("a",0)'); g.wait_for_timeout(300)
    lap(); lap(); m0 = mem(); l0 = g.evaluate('({...LIVE,d:0})'); [lap() for _ in range(6)]; m1 = mem(); l1 = g.evaluate('({...LIVE,d:0})'); print('메모리(MB)', round(m0, 2), '→', round(m1, 2), '| 그래픽 자원', l0, '→', l1, '통과' if m1 - m0 < 3 and l0 == l1 else '실패', flush=True)
    g.evaluate("Object.defineProperty(document,'hidden',{get:()=>window.HID,configurable:true});window.HID=true;document.dispatchEvent(new Event('visibilitychange'))"); g.wait_for_timeout(200); d0 = g.evaluate('LIVE.d'); g.wait_for_timeout(800); d1 = g.evaluate('LIVE.d'); g.evaluate("window.HID=false;document.dispatchEvent(new Event('visibilitychange'))"); g.wait_for_timeout(400); d2 = g.evaluate('LIVE.d'); print('가리면 멈춤', d1 - d0, '다시 보이면 움직임', d2 - d1, '통과' if d1 == d0 and d2 > d1 else '실패', flush=True)
os._exit(0)
