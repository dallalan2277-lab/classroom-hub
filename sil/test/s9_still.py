"""3D가 안 되는 기기에서 보여 줄 '혼자 남은 반주자'의 멈춘 그림을 만들어요. 준비: pip install playwright pillow, 크롬.

  python sil/test/s9_still.py              가로 열 장과 세로 열 장 모두
  python sil/test/s9_still.py held,solo    그 그림만. 결과는 sil/a/alone/*.jpg (세로는 이름 끝에 -p)

이 장면은 가로와 세로의 배치가 달라서 두 벌을 찍어요. 화면과 같은 코드(걸음의 enter, frame, draw)로 그려요.
"""
import base64, io, os, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent))
from walk import SIL

# 모양마다 그 모양에서 시작하거나(BACK은 끝나는) 걸음
AT = dict(first='a-first', town='a-town', held='a-town', all='a-all', low='a-low', solo='a-solo', back='a-back', end='a-end', gold='a-gold', last='a-thread')
SHOT = '''async ([k, id, W, H]) => {
  const { World } = await import('/sil/js/world.js'), A = await import('/sil/js/scenes/alone.js'), P = await import('/sil/js/scenes/alone-print.js'), K = window.__s = window.__s || {}; if (!K.w) { const cv = K.cv = document.createElement('canvas'); cv.width = W; cv.height = H; K.w = new World(cv.getContext('webgl', { antialias: true, alpha: false, preserveDrawingBuffer: true }), 2800, sil.LIST); await P.load(); }
  const o = sil.U.find((o) => o.id === id), w = K.w, end = k === 'last', S = { ctx: null, deaf: true, on: true, now: 0, heard: 0, recs: {}, rec: () => new Promise(() => {}), fetchRec() {} }, c = { ...sil.c, dt: 0, world: w, still: false, step: o, w: innerWidth, h: innerHeight, q: W / innerWidth, st: { p: end ? .86 : 0, auto: 0, mode: 'auto', fade: 1, held: false }, hand: { x: 0, y: 0, a: 0 }, text() {}, note() {}, label() {}, next() {}, done() {}, poke() {}, S };
  const a = end ? o.b : o.a; w.a = -1; w.set(a, a); w.hand = 0; w.knot = null; w.W.ln = 0; w.t = w.c = 0; for (let i = 0; i < 120; i++) w.step(end ? 1 : 0, 1 / 60, false); w.look(W, H); w.fade = 1;
  A.G.shot = true; o.enter(c, true); if (k === 'held') Object.assign(A.G.town, { f: 25.9, day: 25, lean: 1, on: Array(26).fill(1) }); if (k === 'all') { Object.assign(A.hall.want, { fl: 1, v1: 1, v2: 1, va: 1, vc: 1, vn: 1 }); }
  for (let n = 0; n < 200 && !A.shell.ok; n++) { o.frame(c, 1 / 60); await new Promise((r) => setTimeout(r, 20)); } if (k === 'first') { w.draw(W, H); return K.cv.toDataURL('image/png').split(',')[1]; }
  const Z = end ? 1 : 90; for (let i = 0; i < Z; i++) o.frame(c, 1 / 20); if (k !== 'first' && !end && k !== 'back' && k !== 'end' && k !== 'gold') A.G.ga = 1;
  o.draw(c, W, H); return K.cv.toDataURL('image/png').split(',')[1]; }'''


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    only = sys.argv[1].split(',') if len(sys.argv) > 1 else list(AT)
    base = os.environ.get('SIL_BASE', 'http://localhost:8900')
    with sync_playwright() as play:
        b = play.chromium.launch(channel='chrome', args=['--mute-audio'])
        for tail, (w, h) in (('', (1440, 810)), ('-p', (810, 1440))):
            p = b.new_page(viewport={'width': w, 'height': h})
            p.on('pageerror', lambda e: print('오류', e))
            p.goto(f'{base}/sil/?teacher&acts=0')
            p.wait_for_function('window.sil&&sil.all')
            for k in only:
                to = SIL / 'a' / 'alone' / f'{k}{tail}.jpg'
                m = Image.open(io.BytesIO(base64.b64decode(p.evaluate(SHOT, [k, AT[k], w * 2, h * 2])))).convert('RGB')
                m.resize((w, h), Image.LANCZOS).save(to, quality=80, optimize=True, progressive=True)
                print(f'a/alone/{to.name} {to.stat().st_size // 1000}KB')
            p.close()
        b.close()


if __name__ == '__main__':
    main()
