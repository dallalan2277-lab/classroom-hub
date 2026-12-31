"""[S11] '마지막 직조'만 여러 바퀴 돌며 기억이 쌓이는지 봐요(기준: 첫 바퀴 뒤로 늘어난 것 3MB 이하, 그래픽 장치에 만든 것은 그대로). 다른 장면의 모양을 미리 지어 두는 일(main.js의 ahead)이 끝난 뒤부터 재요.

  SIL_BASE=http://localhost:8940 SIL_HUB=http://localhost:8941/ python sil/test/s11_mem.py      1분쯤
"""
import json, os, sys, time
from playwright.sync_api import sync_playwright
from s3_mem import LIVE
from s11 import STEPS, record

sys.stdout.reconfigure(encoding='utf-8'); base, hub = os.environ.get('SIL_BASE', 'http://localhost:8781'), os.environ.get('SIL_HUB', 'http://localhost:8768/')
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio']); g = b.new_page(viewport={'width': 1180, 'height': 820}); bad = []; g.on('pageerror', lambda e: bad.append(str(e)[:120])); g.add_init_script(LIVE)
    g.goto(f'{base}/sil/?teacher&hub={hub}', wait_until='commit'); g.wait_for_function('window.sil&&sil.all', timeout=30000); g.evaluate(f"localStorage.setItem('sil-v1',{json.dumps(json.dumps(record()))})"); g.goto('about:blank'); g.goto(f'{base}/sil/?teacher&hub={hub}#v-first', wait_until='commit'); g.wait_for_function("window.sil&&sil.all&&sil.c.step.id==='v-first'", timeout=30000); g.mouse.click(400, 60); n = lambda: g.evaluate('sil.c.world.f.filter(Boolean).length'); a = -1; t = time.time()
    while (a != n() or a < 40) and time.time() - t < 40: a = n(); time.sleep(3) # 미리 짓는 일이 3초 동안 멈춰 있을 때까지
    c = g.context.new_cdp_session(g); c.send('HeapProfiler.enable'); heap, gpu, seen = [], [], []
    for lap in range(5):
        for h in STEPS:
            g.evaluate('h=>{location.hash=h}', h); time.sleep(.45); seen.append(g.evaluate('sil.c.step.row.id') == 'weaving')
            if h in ('v-first', 'v-weave2', 'v-tight', 'v-last'): g.keyboard.down('Space'); time.sleep(.6); g.keyboard.up('Space'); time.sleep(.5)
            if h == 'v-cloth': g.keyboard.press('ArrowRight'); time.sleep(.4)
        g.evaluate("location.hash='alone'"); g.wait_for_function("sil.c.step.row.id!=='weaving'", timeout=15000); time.sleep(.6); g.evaluate("location.hash='v-first'"); time.sleep(.8)
        for _ in range(3): c.send('HeapProfiler.collectGarbage')
        u = c.send('Runtime.getHeapUsage'); heap.append((u['usedSize'] + u['backingStorageSize']) / 1048576); gpu.append(g.evaluate('JSON.stringify([__n,__a,document.querySelectorAll("*").length])'))
    b.close()
up = heap[-1] - heap[0]; ok = up <= 3 and not bad and all(seen) and gpu[1] == gpu[-1]
print('통과' if ok else '실패', '바퀴마다 MB:', ', '.join(f'{x:.1f}' for x in heap), f'| 첫 바퀴 뒤로 늘어난 것 {up:+.2f}MB | 그래픽 장치에 만든 것, 소리 장치, 화면의 요소 {" → ".join(gpu)} | 간 자리 {sum(seen)}/{len(seen)} | 화면 오류', bad[:3] or '없음'); sys.exit(not ok)
