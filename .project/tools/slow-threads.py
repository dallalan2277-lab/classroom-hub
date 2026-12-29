# 나누기 전 커밋 0e02151에서 잰 도구다. S1을 합친 뒤(2026-12-29)에는 World를 부르는 방법이 바뀌어 그대로는 돌지 않는다. 지금 재려면 python sil/test/speed.py
# S1이 참고할 것: 실의 수, 선명도(q), 모서리 다듬기(antialias)를 바꿔 가며 한 장 그리는 시간을 잰다. 로컬 서버 8769가 켜져 있어야 한다.
# 그래픽 장치 없이(SwiftShader) 어두운 실 장면이 왜 느린지 재 봐요: 바탕, 실의 수, 선명도
import sys, json
from playwright.sync_api import sync_playwright
SOFT = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
JS = r'''async ([k, N, q, aa]) => {
  const { World } = await import('/sil/js/world.js'); const { Weave } = await import('/sil/js/weave.js'); const { Forms } = await import('/sil/js/forms.js');
  const cv = document.createElement('canvas'); cv.width = Math.round(1180 * q); cv.height = Math.round(820 * q);
  const gl = cv.getContext('webgl', { antialias: aa, alpha: false });
  const w = new World(gl, N < 2800); if (N !== w.N) { w.N = N; w.W = new Weave(gl, N); w.forms = new Forms(N); }
  w.set(k); for (let i = 0; i < 60; i++) w.step(0, 1 / 60, true);
  const px = new Uint8Array(4), end = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const time = (f, n) => { f(); end(); const t = performance.now(); for (let i = 0; i < n; i++) { f(); end(); } return +((performance.now() - t) / n).toFixed(1); };
  const n = 6, all = time(() => { w.step(0, 1 / 60, false); w.look(cv.width, cv.height); w.draw(cv.width, cv.height); }, n);
  const bg = w.bg, W = w.W, dr = W.draw; w.bg = () => {}; const noBg = time(() => { w.look(cv.width, cv.height); w.draw(cv.width, cv.height); }, n);
  w.bg = bg; W.draw = () => {}; const noTh = time(() => { w.look(cv.width, cv.height); w.draw(cv.width, cv.height); }, n); W.draw = dr;
  const st = performance.now(); for (let i = 0; i < 30; i++) w.step(0, 1 / 60, false); const step = +((performance.now() - st) / 30).toFixed(1);
  const e = gl.getError(); gl.getExtension('WEBGL_lose_context').loseContext();
  return { '모두ms': all, '바탕 빼고': noBg, '실 빼고': noTh, '셈': step, '오류': e };
}'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', *SOFT]); pg = b.new_context(viewport={'width': 1180, 'height': 820}).new_page()
    pg.goto('http://localhost:8769/sil/a/f0.jpg')
    for k, name in ((0, '첫 실'), (3, '벽'), (7, '극장')):
        for N, q, aa in ((2800, 1, True), (1700, 1, True), (1700, 1, False), (1700, .7, False), (1000, .7, False), (700, .5, False)):
            print(name, N, q, '매끈' if aa else '그대로', json.dumps(pg.evaluate(JS, [k, N, q, aa]), ensure_ascii=False), flush=True)
    b.close()
