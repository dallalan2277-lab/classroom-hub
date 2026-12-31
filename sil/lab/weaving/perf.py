# 느린 기기를 흉내 내 한 장 그리는 시간을 재요. python perf.py [cpu | soft | mem]
# cpu: 계산을 여섯 배 느리게. soft: 그래픽 장치 없이 CPU로만. mem: 처음부터 끝까지 여섯 번 돌며 메모리가 느는지
import sys, os, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); K = sys.argv[1] if len(sys.argv) > 1 else 'cpu'; W, H = 1180, 820; U = os.environ.get('SIL_URL', 'http://localhost:8940/sil/lab/weaving/')
M = '''(n)=>new Promise(ok=>{const g=[];let l=0,i=0,c=0;const f=t=>{lab.F.vib[0]=1;if(l)g.push(t-l);l=t;if(++i<n)requestAnimationFrame(f);else{g.sort((a,b)=>a-b);ok({가운데ms:+g[g.length>>1].toFixed(1),느린쪽ms:+g[Math.floor(g.length*.95)].toFixed(1),화질:+lab.q.toFixed(2),단계:lab.scene.lite})}};requestAnimationFrame(f)})'''
WHERE = [('가 건네는 중', 'lab.G.hand="a";lab.start();lab.F.o.un=1;lab.go(1)', 'lab.G.auto=1'), ('나 돌리는 중', 'lab.G.hand="b";lab.start();lab.F.o.un=1;lab.go(1)', 'lab.G.auto=1'), ('다 짠 천', 'lab.G.hand="b";lab.start();lab.F.o.un=1;lab.go(1);lab.F.o.ring=0;lab.F.o.tight=1;lab.go(3)', ''),
         ('칠판 카논', 'lab.start(true);lab.F.o.un=1;lab.G.t0=0;for(const d of "3585385383835385553835853858358385358538")lab.key(+d);lab.go(1)', '')]
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required'] + (['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] if K == 'soft' else []))
    if K == 'mem':
        g = b.new_page(viewport={'width': W, 'height': H}); g.goto(U + '?who=all'); g.wait_for_function('window.lab&&lab.scene.Z.ok'); g.click('[data-hand=a]'); g.wait_for_function('lab.G.i>=0'); c = g.context.new_cdp_session(g); R = []
        for n in range(7):
            h = 'ab'[n % 2]; g.evaluate(f'lab.G.hand="{h}";lab.start()'); g.wait_for_timeout(300); g.evaluate('lab.F.o.un=1;lab.go(1)'); g.wait_for_timeout(700); g.click('#act'); g.wait_for_function('!!lab.G.sub', timeout=9000); g.click('#sub'); g.wait_for_function('lab.G.i>1', timeout=20000); c.send('HeapProfiler.collectGarbage'); R.append(round(g.evaluate('performance.memory.usedJSHeapSize') / 1048576, 2))
        print('자바스크립트 메모리(MB)', R)
    else:
        for name, s, t in WHERE:
            g = b.new_page(viewport={'width': W, 'height': H}); g.goto(U + '?who=all' + ('&light=1' if K == 'soft' else '')); g.wait_for_function('window.lab&&lab.scene.Z.ok', timeout=20000); g.click('[data-hand=a]'); g.wait_for_function('lab.G.i>=0', timeout=15000); c = g.context.new_cdp_session(g)
            if K == 'cpu': c.send('Emulation.setCPUThrottlingRate', {'rate': 6})
            g.evaluate('()=>{' + s + '}'); g.wait_for_timeout(2500); g.evaluate('()=>{' + t + '}'); g.wait_for_timeout(200); print(name, json.dumps(g.evaluate(M, 60 if K == 'soft' else 90), ensure_ascii=False), flush=True); g.close()
    b.close()
