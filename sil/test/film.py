"""모양과 넘어가는 중간을 뽑아 봐요. 준비: pip install playwright pillow, 크롬.

  python sil/test/film.py raise                        걸음 하나를 0, .25, .5, .75, 1만큼 당긴 모습 다섯 장을 나란히
  python sil/test/film.py raise,bend --at 0,.4,.6,1    여러 걸음, 원하는 만큼. 결과는 sil/test/out/film/ 의 걸음마다 한 장
  python sil/test/film.py bend --size 820x1180 --light 2    세로 화면, 가장 가벼운 화면(0 보통, 1 실 1700, 2 실 1000)
  python sil/test/film.py --still                      3D가 안 되는 기기용 멈춘 그림 가운데 아직 없는 것을 만들어요(모양의 still에 적은 이름)
  python sil/test/film.py --still f3,f4                그 그림만 다시 만들어요. 모양을 고쳤을 때
"""
import argparse, base64, io, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent))
from walk import OUT, ROOT, SIL, serve

# 걸음 하나를 p만큼 당긴 채 sec초 기다린 모습. 화면과 같은 코드(world.js)로 따로 그려요
SHOT = '''async ([a, b, id, p, sec, W, H, N]) => {
  const { World } = await import('/sil/js/world.js'), K = window.__f = window.__f || {}, key = [W, H, N].join();
  if (!K[key]) { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const w = new World(cv.getContext('webgl', { antialias: true, alpha: false }), N, sil.LIST); K[key] = { cv, w, pics: 0 };
    for (const s of sil.LIST) if (s.pic && !w.tx[s.pic.src]) { const im = new Image(); im.src = s.pic.src; await im.decode(); w.picture(s.pic.src, im); } }
  const { cv, w } = K[key], o = sil.U.find((o) => o.id === id); w.a = -1; w.set(a, b, o && o.via); w.t = 0; w.c = 0;
  for (let t = 0; t < sec; t += 1 / 60) w.step(p * Math.min(1, t / .5), 1 / 60, false);
  w.look(W, H); w.draw(W, H); return cv.toDataURL('image/png').split(',')[1]; }'''


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    A = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    A.add_argument('steps', nargs='?', default='')
    A.add_argument('--at', default='0,.25,.5,.75,1')
    A.add_argument('--sec', type=float, default=1.2)
    A.add_argument('--size', default='1280x720')
    A.add_argument('--light', type=int, default=0)
    A.add_argument('--still', nargs='?', const='new')
    o = A.parse_args()
    if not o.steps and not o.still:
        return print(__doc__)
    server, base = serve(ROOT)
    out = OUT / 'film'
    out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as play:
        b = play.chromium.launch(channel='chrome', args=['--mute-audio'])
        p = b.new_page()
        p.goto(f'{base}/sil/?teacher&acts=0')
        p.wait_for_function('window.sil&&sil.U.length')
        p.wait_for_function('sil.all')
        shot = lambda *a: Image.open(io.BytesIO(base64.b64decode(p.evaluate(SHOT, list(a))))).convert('RGB')
        if o.still:
            for k, name, a, c, id in p.evaluate('sil.LIST.map((s,k)=>{const o=sil.U.find((o)=>o.a===k&&!o.full);return[k,s.still||"",k,o?o.b:k,o?o.id:""]})'):
                to = SIL / name
                if not name or (to.exists() if o.still == 'new' else to.stem not in o.still.split(',')):
                    continue
                to.parent.mkdir(parents=True, exist_ok=True)
                shot(a, c, id, 0, .4, 2880, 1620, 2800).resize((1440, 810), Image.LANCZOS).save(to, quality=80, optimize=True, progressive=True)
                print(f'{name} {to.stat().st_size // 1000}KB')
        W, H = map(int, o.size.split('x'))
        for id in filter(None, o.steps.split(',')):
            s = p.evaluate('id=>{const o=sil.U.find((o)=>o.id===id);return o&&[o.a,o.b]}', id)
            if not s:
                print('그런 걸음이 없어요:', id, '| 있는 걸음:', ' '.join(p.evaluate('sil.U.map((o)=>o.id)')))
                continue
            L = [shot(*s, id, float(x), o.sec, W, H, (2800, 1700, 1000)[o.light]) for x in o.at.split(',')]
            cols = min(3 if W > H else 5, len(L))
            w = min(W, 1950 // cols)
            h = round(w * H / W)
            a = Image.new('RGB', (cols * w, -(-len(L) // cols) * h))
            for i, m in enumerate(L):
                a.paste(m.resize((w, h), Image.LANCZOS), (i % cols * w, i // cols * h))
            a.save(out / f'{id}.jpg', quality=90)
            print((out / f'{id}.jpg').relative_to(ROOT).as_posix())
        b.close()
    server.shutdown()


if __name__ == '__main__':
    main()
