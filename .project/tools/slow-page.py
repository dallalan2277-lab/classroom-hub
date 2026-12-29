# S1이 참고할 것: 진짜 쪽이 느린 기기에서 저절로 가벼워지는지 본다(지금 그림 장면은 5초 뒤에도 2800가닥 그대로였다). 로컬 서버 8769가 켜져 있어야 한다.
# 진짜 화면을 그래픽 장치 없이 열어, 저절로 가벼워지는 장치가 실제로 도는지 봐요
import json
from playwright.sync_api import sync_playwright
SOFT = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
FPS = '''()=>new Promise(r=>{let n=0,t0=performance.now(),g=[],l=t0;const f=t=>{g.push(+(performance.now()-l).toFixed(0));l=performance.now();n++;if(l-t0<3000)requestAnimationFrame(f);else r({fps:+(n/((l-t0)/1000)).toFixed(1),gaps:g.slice(1,9)})};requestAnimationFrame(f)})'''
NOW = '''()=>({N:sil.world&&sil.world.N,q:+sil.q.toFixed(2),cv:document.querySelector('canvas').width,k:sil.world&&sil.world.k,cores:navigator.hardwareConcurrency,mem:navigator.deviceMemory})'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', *SOFT])
    for h in ('', '#house'):
        c = b.new_context(viewport={'width': 1180, 'height': 820}); pg = c.new_page(); pg.goto('http://localhost:8769/sil/' + h); pg.wait_for_timeout(1000)
        print(h or '첫 화면', '1초 뒤', json.dumps(pg.evaluate(NOW)))
        pg.wait_for_timeout(4000); f = pg.evaluate(FPS); print('   5초 뒤', json.dumps(pg.evaluate(NOW)), json.dumps(f)); c.close()
    b.close()
