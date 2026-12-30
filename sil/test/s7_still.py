"""3D가 안 되는 기기에서 보여 줄 '춤추는 길'의 멈춘 그림을 만들어요. 준비: pip install playwright pillow, 크롬.

  python sil/test/s7_still.py              아홉 장 모두
  python sil/test/s7_still.py hall,king   그 그림만. 결과는 sil/a/dance/*.jpg

이 장면의 사람과 무도회장은 매 장 새로 적어 그리므로 film.py --still로는 안 돼요(걸음의 draw를 부르지 않아요). 화면과 같은 코드(걸음의 enter와 draw)로 따로 그려요.
"""
import base64, io, os, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent))
from walk import SIL

# 모양마다 그 모양에서 시작하는 걸음
AT = dict(t0='d-right', t1='d-left', t2='d-right2', t3='d-left2', t4='d-rise', top='d-chain', hall='d-hall', king='d-king', last='d-thread')
BACK = 'king', 'last'  # 왕의 실까지 있어야 하는 것
SHOT = '''async ([id, W, H, end]) => {
  const { World } = await import('/sil/js/world.js'), K = window.__s = window.__s || {}; if (!K.w) { const cv = K.cv = document.createElement('canvas'); cv.width = W; cv.height = H; K.w = new World(cv.getContext('webgl', { antialias: true, alpha: false }), 2800, sil.LIST); }
  const o = sil.U.find((o) => o.id === id), w = K.w, c = { ...sil.c, world: w, w: W, h: H, q: 1, st: { ...sil.st, p: end ? .9 : 0, fade: 1 }, port: () => false, text() {}, note() {}, label() {}, next() {}, done() {}, poke() {}, S: { ctx: null, deaf: true, now: 0 } };
  const k = o.full || end ? o.b : o.a; w.a = -1; w.set(k, k); w.hand = 0; w.W.ln = 0; w.t = 0; w.c = 0; for (let i = 0; i < 90; i++) w.step(0, 1 / 60, false); o.enter(c, true); w.look(W, H); if (end) for (let i = 0; i < 40; i++) o.frame(c, 1 / 20); /* 왕의 실이 다 건너간 뒤 */ o.draw(c, W, H); return K.cv.toDataURL('image/png').split(',')[1]; }'''


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    only = sys.argv[1].split(',') if len(sys.argv) > 1 else list(AT)
    base = os.environ.get('SIL_BASE', 'http://localhost:8860')
    with sync_playwright() as play:
        b = play.chromium.launch(channel='chrome', args=['--mute-audio'])
        p = b.new_page(viewport={'width': 1440, 'height': 810})
        p.goto(f'{base}/sil/?teacher&acts=0')
        p.wait_for_function('window.sil&&sil.all')
        for k in only:
            to = SIL / 'a' / 'dance' / f'{k}.jpg'
            to.parent.mkdir(parents=True, exist_ok=True)
            m = Image.open(io.BytesIO(base64.b64decode(p.evaluate(SHOT, [AT[k], 2880, 1620, k in BACK])))).convert('RGB')
            m.resize((1440, 810), Image.LANCZOS).save(to, quality=80, optimize=True, progressive=True)
            print(f'a/dance/{k}.jpg {to.stat().st_size // 1000}KB')
        b.close()


if __name__ == '__main__':
    main()
