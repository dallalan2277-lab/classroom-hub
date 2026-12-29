# 느린 기기를 흉내 내(계산을 여섯 배 느리게) 한 장 그리는 시간을 짧게 재요: python perf.py a|b [--lite]
import sys, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); way = sys.argv[1]; lite = '&lite' if '--lite' in sys.argv else ''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required', '--enable-precise-memory-info']); pg = b.new_page(viewport={'width': 1180, 'height': 820}); pg.goto(f'http://localhost:8790/sil/lab/alone/?way={way}{lite}'); pg.wait_for_function('!!window.lab'); pg.click('#act'); pg.wait_for_function('lab.G.i>=1', timeout=15000); c = pg.context.new_cdp_session(pg); c.send('Emulation.setCPUThrottlingRate', {'rate': 6})
    for i, t, n in [(1, 1, '일곱이 함께'), (1, 10.7, '첼로와 비올로네가 떠나는 중'), (1, 38.5, '네 악기가 떠나는 중'), (1, 43, '하프시코드 혼자')] if way == 'a' else [(1, 0, '바이마르에서 버티기')]:
        if way == 'a': pg.evaluate(f'lab.go({3 if t > 38 else 1});lab.G.mus=true;for(const k of {["vc", "vn"] if 10 < t < 38 else ["vc", "vn", "va", "v1", "v2", "fl"] if t > 38 else []})lab.G.slip[k]=1;lab.band.play([[{t},{t + 9}]],{{loop:true}})')
        else: pg.keyboard.down(' ')
        pg.wait_for_timeout(400)
        r = pg.evaluate('''()=>new Promise(ok=>{const g=[];let l=0,n=0;const f=t=>{if(l)g.push(t-l);l=t;if(++n<90)requestAnimationFrame(f);else{g.sort((a,b)=>a-b);ok({가운데:+g[g.length>>1].toFixed(1),느린쪽5퍼센트:+g[Math.floor(g.length*.95)].toFixed(1),실:lab.n,떠난정도:Object.values(lab.H.go).map(v=>+v.toFixed(1)).join(' '),화질:lab.q,가벼운화면:!!lab.H.lite,메모리MB:Math.round(performance.memory.usedJSHeapSize/1e6)})}};requestAnimationFrame(f)})'''); print(way, n, lite, json.dumps(r, ensure_ascii=False))
    b.close()
