"""1차시 활동을 여러 바퀴 드나들며 기억이 쌓이는지 봐요(기준: 첫 바퀴 뒤로 늘어난 것 3MB 이하).

perf_check.py는 차례 고리(a[href^="#"])가 있는 화면만 메모리를 재서, 여기서 따로 재요.
돌리기: python sil/test/serve.py 8781 을 띄운 뒤 python sil/test/s3_mem.py [--base 주소] [--laps 4]
"""
import argparse, os, sys, time
from playwright.sync_api import sync_playwright

STOPS = ['when', 'air', 'air/0', 'air/1', 'air/2', 'air/3', 'bass', 'ropes', 'dido', 'dido/0', 'dido/1', 'dido/2', 'heart', 'ear1/0', 'send1/0']
LIVE = """(() => { const G = [WebGL2RenderingContext, WebGLRenderingContext], N = window.__n = {};
  for (const C of G) for (const k of ['Buffer', 'Texture', 'Program', 'Framebuffer', 'VertexArray', 'Renderbuffer']) for (const [w, d] of [['create', 1], ['delete', -1]]) {
    const f = C.prototype[w + k]; if (f) C.prototype[w + k] = function (...a) { if (d > 0 || a[0]) N[k] = (N[k] || 0) + d; return f.apply(this, a); }; }
  const A = window.AudioContext; window.__a = 0; if (A) window.AudioContext = class extends A { constructor(...a) { super(...a); window.__a++; } }; })()"""


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    a = argparse.ArgumentParser(); a.add_argument('--base', default=os.environ.get('SIL_BASE', 'http://localhost:8781')); a.add_argument('--laps', type=int, default=4); o = a.parse_args()
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', args=['--mute-audio']); g = b.new_page(viewport={'width': 1180, 'height': 820}); bad = []
        g.on('pageerror', lambda e: bad.append(str(e)[:120])); g.add_init_script(LIVE)
        g.goto(f'{o.base}/sil/?teacher#air', wait_until='commit'); g.wait_for_function('window.sil && sil.all', timeout=30000)
        c = g.context.new_cdp_session(g); c.send('HeapProfiler.enable'); heap, gpu, seen = [], [], set()
        for lap in range(o.laps):
            for h in STOPS:
                g.evaluate('h => { location.hash = h }', h); time.sleep(.75); seen.add(g.evaluate("document.body.classList.contains('act') + ' ' + ((document.querySelector('#lsay h2') || {}).textContent || '')"))
                if h in ('when', 'bass', 'heart'): g.evaluate("document.querySelector('#act').click()"); g.wait_for_selector('#read .next'); time.sleep(.5); continue # 배우는 글은 열어 둔 채 떠나요
                g.mouse.move(590, 400); g.mouse.down(); g.mouse.move(700, 520, steps=4); time.sleep(.15); g.mouse.up()
            for _ in range(3): c.send('HeapProfiler.collectGarbage')
            heap.append(c.send('Runtime.getHeapUsage')['usedSize'] / 1048576); gpu.append(g.evaluate('JSON.stringify([__n, __a])'))
        b.close()
    up = heap[-1] - heap[1] if len(heap) > 2 else heap[-1] - heap[0]
    print('바퀴마다 MB:', ', '.join(f'{x:.1f}' for x in heap), f'| 둘째 바퀴 뒤로 늘어난 것 {up:+.2f}MB'); print('그래픽 장치에 만든 것과 소리 장치 수:', gpu[1], '→', gpu[-1]); print('화면 오류:', bad[:3] or '없음', '| 열어 본 활동 화면:', len([x for x in seen if x.startswith('true')]))
    ok = up <= 3 and not bad and len([x for x in seen if x.startswith('true')]) >= 6 and gpu[1] == gpu[-1]; print('통과' if ok else '살펴보기'); return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
