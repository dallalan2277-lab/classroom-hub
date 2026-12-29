# 느린 기기를 흉내 내(계산을 여섯 배 느리게) 한 장 그리는 시간을 짧게 재요: python perf.py a|b [--lite]
import sys, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); way = sys.argv[1]; lite = '&lite' if '--lite' in sys.argv else ''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required', '--enable-precise-memory-info']); pg = b.new_page(viewport={'width': 1180, 'height': 820}); pg.goto(f'http://localhost:8778/sil/lab/score/?way={way}{lite}'); pg.wait_for_function('!!window.lab'); pg.click('#act'); pg.wait_for_function('lab.G.i===0', timeout=15000); c = pg.context.new_cdp_session(pg); c.send('Emulation.setCPUThrottlingRate', {'rate': 6})
    for i in ([0, 2] if way == 'a' else [0, 2]): # 가: 걸기 앞, 모두 / 나: 건너가는 중, 주고받기
        pg.evaluate(f'lab.go({i})'); pg.wait_for_timeout(300)
        if way == 'a' and i == 2: pg.evaluate('lab.band.play([["A",20,35]]);lab.G.x.uT=1')
        if way == 'b' and i == 0: pg.evaluate('lab.G.x.want=.45')
        r = pg.evaluate('''()=>new Promise(ok=>{const g=[];let l=0,n=0;const f=t=>{if(l)g.push(t-l);l=t;if(++n<130)requestAnimationFrame(f);else{g.sort((a,b)=>a-b);ok({가운데:+g[g.length>>1].toFixed(1),느린쪽5퍼센트:+g[Math.floor(g.length*.95)].toFixed(1),실:lab.n,화질:lab.q,가벼운화면:!!lab.H.lite,메모리MB:Math.round(performance.memory.usedJSHeapSize/1e6)})}};requestAnimationFrame(f)})'''); print(way, i, lite, json.dumps(r, ensure_ascii=False))
    b.close()
