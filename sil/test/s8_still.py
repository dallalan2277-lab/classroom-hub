"""3D가 안 되는 기기에서 보여 줄 '건너간 악보'의 멈춘 그림을 만들어요. 준비: pip install playwright pillow, 크롬.

  python sil/test/s8_still.py              가로 열 장과 세로 열 장 모두
  python sil/test/s8_still.py hung,all     그 그림만. 결과는 sil/a/crossing/*.jpg (세로는 이름 끝에 -p)

이 장면은 가로와 세로의 배치가 달라서 두 벌을 찍어요. 화면과 같은 코드(걸음의 enter와 draw)로 그려요.
"""
import base64, io, os, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent))
from walk import SIL

# 모양마다 그 모양에서 시작하는 걸음. BACK은 걸음의 끝 모양으로 찍을 것
AT = dict(first='x-first', trio='x-pull', play='x-listen', hang='x-hang', hung='x-hang', more='x-all', all='x-glory', two='x-buy', buyers='x-buy', last='x-thread')
BACK = ('hung', 'buyers', 'last')
SHOT = '''async ([k, id, W, H, end]) => {
  const { World } = await import('/sil/js/world.js'), { pose } = await import('/sil/js/scenes/crossing.js'), { print } = await import('/sil/js/scenes/crossing-print.js'), K = window.__s = window.__s || {}; if (!K.w) { const cv = K.cv = document.createElement('canvas'); cv.width = W; cv.height = H; K.w = new World(cv.getContext('webgl', { antialias: true, alpha: false }), 2800, sil.LIST); }
  const o = sil.U.find((o) => o.id === id), w = K.w, S = { ctx: null, deaf: true, now: 0, recs: {}, rec: {}, banks: {}, warm() {}, fetchRec() {}, strike() {}, play() {} }, c = { ...sil.c, dt: 0, world: w, still: false, step: o, w: innerWidth, h: innerHeight, q: W / innerWidth, st: { ...sil.st, p: end ? (k === 'last' ? .9 : 1) : 0, mode: 'auto', fade: 1 }, hand: { x: 0, y: 0, a: 0 }, text() {}, note() {}, label() {}, next() {}, done() {}, poke() {}, S };
  const a = o.full || end ? o.b : o.a; w.a = -1; w.set(a, a); w.hand = 0; w.knot = null; w.W.ln = 0; w.t = 0; w.c = 0; for (let i = 0; i < 90; i++) w.step(0, 1 / 60, false); o.enter(c, true); if (end && k !== 'hung') for (let i = 0; i < 60; i++) o.frame(c, 1 / 20); else if (k !== 'first') pose(k); await print.fetch(); if (k === 'last') print.cut(); w.look(W, H); o.draw(c, W, H); document.querySelector('#xl') && document.querySelector('#xl').remove(); return K.cv.toDataURL('image/png').split(',')[1]; }'''


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    only = sys.argv[1].split(',') if len(sys.argv) > 1 else list(AT)
    base = os.environ.get('SIL_BASE', 'http://localhost:8870')
    with sync_playwright() as play:
        b = play.chromium.launch(channel='chrome', args=['--mute-audio'])
        for tail, (w, h) in (('', (1440, 810)), ('-p', (810, 1440))):
            p = b.new_page(viewport={'width': w, 'height': h})
            p.goto(f'{base}/sil/?teacher&acts=0')
            p.wait_for_function('window.sil&&sil.all')
            for k in only:
                to = SIL / 'a' / 'crossing' / f'{k}{tail}.jpg'
                m = Image.open(io.BytesIO(base64.b64decode(p.evaluate(SHOT, [k, AT[k], w * 2, h * 2, k in BACK])))).convert('RGB')
                m.resize((w, h), Image.LANCZOS).save(to, quality=80, optimize=True, progressive=True)
                print(f'a/crossing/{to.name} {to.stat().st_size // 1000}KB')
            p.close()
        b.close()


if __name__ == '__main__':
    main()
