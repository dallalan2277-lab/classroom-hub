"""3D가 안 되는 기기에서 보여 줄 '춤추는 길'의 멈춘 그림을 만들어요. 준비: pip install playwright pillow, 크롬.

  python sil/test/s7_still.py              아홉 장을 가로와 세로로 모두
  python sil/test/s7_still.py hall,king   그 그림만. 결과는 sil/a/dance/*.jpg(가로)와 *-p.jpg(세로)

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
BACK = dict(king=40, last=40, top=66)  # 왕의 실이나 책의 쪽까지 있어야 하는 것: 그때까지 그릴 장 수(1초에 20장)
# 이름 끝, 창의 크기, 그림의 크기, 물러서기. 세로는 화면을 꽉 채우며 잘려요: 휴대폰(390x844)에서는 양옆이, 태블릿(820x1180)에서는 위아래가 잘리니 그 가운데에 들어오게 물러서요
KIND = ('', (1440, 810), (1440, 810), 1), ('-p', (390, 844), (810, 1446), 1.126)
PAGE = 1.23, .25  # 세로의 책 쪽: 태블릿에서 맨 윗줄(제목과 악보)이 잘리지 않고 휴대폰에서 글과 닿지 않게 더 물러서요
SHOT = '''async ([id, W, H, end, far, up]) => {
  const { World } = await import('/sil/js/world.js'), K = window.__s = window.__s || {}; if (!K.w) { const cv = K.cv = document.createElement('canvas'); cv.width = W; cv.height = H; K.w = new World(cv.getContext('webgl', { antialias: true, alpha: false }), 2800, sil.LIST); }
  const o = sil.U.find((o) => o.id === id), w = K.w, c = { ...sil.c, world: w, w: W, h: H, q: 1, st: { ...sil.st, p: end ? .9 : 0, fade: 1 }, port: () => W / H < .95, text() {}, note() {}, label() {}, next() {}, done() {}, poke() {}, S: { ctx: null, deaf: true, now: 0 } };
  const k = o.full || end ? o.b : o.a, cam = w.list[k].cam; w.list[k].cam = Object.create(cam, { fit: { get: () => cam.fit.map((v) => v * far) } }); if (up) w.list[k] = { ...w.list[k], lift: up }; w.a = -1; w.set(k, k); w.hand = 0; w.W.ln = 0; w.t = 0; w.c = 0; for (let i = 0; i < 90; i++) w.step(0, 1 / 60, false); o.enter(c, true); w.look(W, H); if (end) for (let i = 0; i < end; i++) { w.W.ln = 0; w.hand = 0; o.frame(c, 1 / 20); } /* 왕의 실이 다 건너간 뒤 */ o.draw(c, W, H); return K.cv.toDataURL('image/png').split(',')[1]; }'''


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    only = sys.argv[1].split(',') if len(sys.argv) > 1 else list(AT)
    base = os.environ.get('SIL_BASE', 'http://localhost:8860')
    with sync_playwright() as play:
        b = play.chromium.launch(channel='chrome', args=['--mute-audio'])
        for end, (vw, vh), size, far in KIND:
            p = b.new_page(viewport={'width': vw, 'height': vh})
            p.goto(f'{base}/sil/?teacher&acts=0')
            p.wait_for_function('window.sil&&sil.all')
            for k in only:
                if k == 'top':  # 책의 쪽을 받을 때까지
                    p.evaluate("async (id) => { sil.go(sil.U.findIndex((o) => o.id === id), true); await new Promise((r) => setTimeout(r, 1500)); }", AT[k])
                to = SIL / 'a' / 'dance' / f'{k}{end}.jpg'
                to.parent.mkdir(parents=True, exist_ok=True)
                m = Image.open(io.BytesIO(base64.b64decode(p.evaluate(SHOT, [AT[k], size[0] * 2, size[1] * 2, BACK.get(k, 0), *(PAGE if end and k == 'top' else (far, 0))])))).convert('RGB')
                m.resize(size, Image.LANCZOS).save(to, quality=80, optimize=True, progressive=True)
                print(f'a/dance/{to.name} {to.stat().st_size // 1000}KB')
            p.close()
        b.close()


if __name__ == '__main__':
    main()
