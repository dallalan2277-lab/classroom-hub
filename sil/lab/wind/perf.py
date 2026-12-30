# 느린 기기를 흉내 내(계산을 여섯 배 느리게) 한 장 그리는 시간을 짧게 재요: python perf.py [light 0|1|2] [너비 높이]
import sys, os, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); a = sys.argv[1:]; L = a[0] if a else '0'; W, HH = (int(a[1]), int(a[2])) if len(a) > 2 else (1180, 820); U = os.environ.get('SIL_URL', 'http://localhost:8784/sil/lab/wind/')
M = '''()=>new Promise(ok=>{const g=[];let l=0,n=0;const f=t=>{if(l)g.push(t-l);l=t;if(++n<90)requestAnimationFrame(f);else{g.sort((a,b)=>a-b);ok({가운데:+g[g.length>>1].toFixed(1),느린쪽5퍼센트:+g[Math.floor(g.length*.95)].toFixed(1),실:lab.n,화질:lab.q,가벼움:lab.H.lite})}};requestAnimationFrame(f)})'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required'])
    for way, i, n, s in [('a', 2, '두 풀무로 잇는 중', 'lab.W.v[0]=.9;lab.W.v[1]=.6'), ('a', 3, '앞모습', ''), ('a', 4, '옆모습(가장 많음)', ''), ('b', 2, '관 앞에서 연주', 'lab.W.v[0]=1')]:
        pg = b.new_page(viewport={'width': W, 'height': HH}); pg.goto(f'{U}?way={way}&light={L}'); pg.wait_for_function('!!window.lab'); pg.click('#act'); pg.wait_for_function('lab.G.i>=0', timeout=15000)
        c = pg.context.new_cdp_session(pg); c.send('Emulation.setCPUThrottlingRate', {'rate': 6}); pg.evaluate(f'lab.go({i});{s}'); pg.wait_for_timeout(1500); print(way, n, json.dumps(pg.evaluate(M), ensure_ascii=False)); pg.close()
    b.close()
