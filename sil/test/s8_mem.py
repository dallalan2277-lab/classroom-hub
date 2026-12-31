"""[S8] '건너간 악보'만 여러 바퀴 돌며 기억이 쌓이는지 봐요(기준: 첫 바퀴 뒤로 늘어난 것 3MB 이하, 그래픽 장치에 만든 것은 그대로).

walk.py --hash crossing --mode memory는 둘째 바퀴부터 프롤로그의 첫 장면으로 돌아가서, 프롤로그의 그림 하나가 늘어난 것으로 나와요('무대를 바꾸는 줄'도 똑같아요). 그래서 이 장면만 따로 재요. 한가할 때 앞뒤 장면의 모양을 미리 지어 두는 일(main.js의 ahead)이 끝난 뒤부터 재요. 장면이 늘어 그 일이 첫 바퀴보다 길어지면, 다른 장면의 모양이 늘어난 것으로 나와요.

  SIL_BASE=http://localhost:8870 SIL_HUB=http://localhost:8871/ python sil/test/s8_mem.py      45초쯤
"""
import json, os, sys, time
from playwright.sync_api import sync_playwright
from s3_mem import LIVE

STEPS = ('x-first', 'x-pull', 'x-listen', 'x-hang', 'x-all', 'x-glory', 'x-two', 'x-buy', 'x-thread', 'x-out')
sys.stdout.reconfigure(encoding='utf-8'); base, hub = os.environ.get('SIL_BASE', 'http://localhost:8781'), os.environ.get('SIL_HUB', 'http://localhost:8768/')
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio']); g = b.new_page(viewport={'width': 1180, 'height': 820}); bad = []; g.on('pageerror', lambda e: bad.append(str(e)[:120])); g.add_init_script(LIVE)
    g.goto(f'{base}/sil/?teacher&hub={hub}#x-first', wait_until='commit'); g.wait_for_function("window.sil&&sil.all&&sil.c.step.id==='x-first'", timeout=30000); g.mouse.click(400, 60); n = lambda: g.evaluate('sil.c.world.f.filter(Boolean).length'); a = -1
    while a != n() or a < 40: a = n(); time.sleep(3)  # 미리 짓는 일이 3초 동안 멈춰 있을 때까지
    c = g.context.new_cdp_session(g); c.send('HeapProfiler.enable'); heap, gpu, seen = [], [], []
    for lap in range(4):
        for h in STEPS:
            g.evaluate('h=>{location.hash=h}', h); time.sleep(.55); seen.append(g.evaluate('sil.c.step.id') == h)
            if h in ('x-pull', 'x-hang', 'x-all'): g.keyboard.down('Space'); time.sleep(.9); g.keyboard.up('Space'); time.sleep(.3)
        for _ in range(3): c.send('HeapProfiler.collectGarbage')
        u = c.send('Runtime.getHeapUsage'); heap.append((u['usedSize'] + u['backingStorageSize']) / 1048576); gpu.append(g.evaluate('JSON.stringify([__n,__a,document.querySelectorAll("*").length])'))
    b.close()
up = heap[-1] - heap[0]; ok = up <= 3 and not bad and all(seen) and gpu[0] == gpu[-1]
print('통과' if ok else '실패', '바퀴마다 MB:', ', '.join(f'{x:.1f}' for x in heap), f'| 첫 바퀴 뒤로 늘어난 것 {up:+.2f}MB | 그래픽 장치에 만든 것, 소리 장치, 화면의 요소 {gpu[0]} → {gpu[-1]} | 간 자리 {sum(seen)}/{len(seen)} | 화면 오류', bad[:3] or '없음'); sys.exit(not ok)
