"""3D가 안 되는 기기에서 보여 줄 '바람을 넣는 사람'의 멈춘 그림을 만들어요. 준비: pip install playwright pillow, 크롬.

  python sil/test/s10_still.py             열 장을 가로와 세로로 모두
  python sil/test/s10_still.py end,gold    그 그림만. 결과는 sil/a/wind/*.jpg(가로)와 *-p.jpg(세로)

이 장면은 걸음의 draw에서 제 무대를 그리므로 film.py --still로는 안 돼요. 화면과 같은 코드(걸음의 enter, frame, draw)로 따로 그려요. 장면의 모습이나 눈(wind-stage.js의 EYES)을 고치면 다시 만들어요.
"""
import base64, io, os, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent))
from walk import SIL

TREAD = 'm.W.v = [.92, .34];'  # 한쪽을 밟고 다른 쪽으로 옮겨 가는 때
# 모양마다 그리는 걸음, 매 장 할 일, 그릴 장 수(1초에 20장)
AT = dict(first=('w-first', '', 1), mute=('w-mute', '', 30), wind=('w-play', '', 30), spent=('w-again', '', 30), back=('w-rest', '', 40), half=('w-rest', 'm.G.i = 11; m.loft.gone.fill(true, 0, 11);', 60),
          front=('w-turn', '', 90), end=('w-end', TREAD, 80), gold=('w-gold', TREAD, 80), last=('w-thread', 'c.st.p = 1;', 2))
KIND = ('', (1440, 810), (1440, 810)), ('-p', (390, 844), (810, 1440))  # 이름 끝, 창의 크기(가로와 세로 가운데 어느 쪽 그림인지 정해요), 그림의 크기
SHOT = '''async ([id, more, n, W, H]) => {
  const { World } = await import('/sil/js/world.js'), m = await import('/sil/js/scenes/wind-maker.js'), K = window.__s = window.__s || {}; m.G.shot = true;
  if (!K.w) { const cv = K.cv = document.createElement('canvas'); cv.width = W; cv.height = H; K.w = new World(cv.getContext('webgl', { antialias: true, alpha: false }), 2800, sil.LIST); }
  const o = sil.U.find((o) => o.id === id), w = K.w, last = id === 'w-thread', c = { ...sil.c, step: o, world: w, still: false, w: W, h: H, q: 1, st: { ...sil.st, p: 0, fade: 1, held: false }, port: () => W / H < .95, text() {}, note() {}, label() {}, next() {}, done() {}, poke() {}, S: { ctx: null, deaf: true, banks: {}, now: 0 } };
  w.set(last ? o.b : o.a, last ? o.b : o.a); w.a = -1; w.set(last ? o.b : o.a, last ? o.b : o.a); w.hand = 0; w.W.ln = 0; w.t = 0; w.c = 0; for (let i = 0; i < 90; i++) w.step(0, 1 / 60, false);
  o.enter(c, true); o.frame(c, 1 / 20); for (let i = 0; i < 200 && !m.print.T; i++) await new Promise((r) => setTimeout(r, 50)); if (!m.print.T) throw new Error('판화를 못 받음');
  for (let i = 0; i < n; i++) { eval(more); o.frame(c, 1 / 20); } eval(more); w.look(W, H); w.fade = 1; o.draw(c, W, H); return K.cv.toDataURL('image/png').split(',')[1]; }'''


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    only = sys.argv[1].split(',') if len(sys.argv) > 1 else list(AT)
    base = os.environ.get('SIL_BASE', 'http://localhost:8910')
    with sync_playwright() as play:
        b = play.chromium.launch(channel='chrome', args=['--mute-audio'])
        for end, (vw, vh), size in KIND:
            p = b.new_page(viewport={'width': vw, 'height': vh}); p.on('pageerror', lambda e: print('오류', e))
            p.goto(f'{base}/sil/?teacher&acts=0')
            p.wait_for_function('window.sil&&sil.all')
            for k in only:
                to = SIL / 'a' / 'wind' / f'{k}{end}.jpg'
                m = Image.open(io.BytesIO(base64.b64decode(p.evaluate(SHOT, [*AT[k], size[0] * 2, size[1] * 2])))).convert('RGB')
                m.resize(size, Image.LANCZOS).save(to, quality=80, optimize=True, progressive=True)
                print(f'a/wind/{to.name} {to.stat().st_size // 1000}KB')
            p.close()
        b.close()


if __name__ == '__main__':
    main()
