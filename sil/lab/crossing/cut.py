"""[S8] 끝에서 비발디와 바흐 사이에 걸리는 옛 악보를 오려요. 잉크 선만 뽑아 '배우는 글'의 판화와 같은 종이색, 종이결 위에 얹어요(sil/lab/reading/test/cut.py와 같은 방법).

원본: 비발디 작품 3의 8번, 제1바이올린 책의 첫 쪽. 암스테르담 로제 인쇄소(도서관 목록의 해는 1723년). 바이에른 주립도서관 4 Mus.pr. 1383-1/2, 퍼블릭 도메인 마크 1.0
받는 곳(저장소에는 넣지 않음): https://api.digitale-sammlungen.de/iiif/image/v2/bsb00041801_00006/380,320,3150,1560/2600,/0/default.jpg

  python sil/lab/crossing/cut.py 받은그림.jpg        결과는 sil/a/crossing/print.webp. 조각의 자리는 js/scenes/crossing-print.js의 R에 옮겨 적어요
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
PAPER, INK, rng = np.array([.965, .905, .785]), np.array([.085, .066, .060]), np.random.default_rng(8)
def grain(h, w): f = lambda n, a: np.asarray(Image.fromarray((rng.random((h // n + 2, w // n + 2)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC), float) / 255 * a - a / 2; return 1 + f(70, .06) + f(9, .035) + f(2, .05)
def rag(w, h, n=30, j=2.2): # 가위로 오린 가장자리: 거의 곧고 조금 비뚤게, 모서리는 둥글게
    m = 7; T = [(m + (w - 2 * m) * i / n, m + rng.uniform(-j, j)) for i in range(1, n)]; B = [(w - m - (w - 2 * m) * i / n, h - m + rng.uniform(-j, j)) for i in range(1, n)]; k = 7
    return [(m, m + 9), (m + 3, m + 3)] + T + [(w - m - 3, m + 3), (w - m, m + 9)] + [(w - m + rng.uniform(-j, j), m + (h - 2 * m) * i / k) for i in range(1, k)] + [(w - m, h - m - 9), (w - m - 3, h - m - 3)] + B + [(m + 3, h - m - 3), (m, h - m - 9)] + [(m + rng.uniform(-j, j), h - m - (h - 2 * m) * i / k) for i in range(1, k)]
def piece(im, box, w):
    x0, y0, x1, y1 = box; h = round(w * (y1 - y0) / (x1 - x0)); g = im.resize((w, h), Image.LANCZOS, box); bg = np.asarray(g.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(12)), float); g = np.asarray(g, float)
    ink = np.clip(((bg - g) / bg - .10) * 1.9, 0, 1) ** .9; c = PAPER * grain(h, w)[..., None]; c = c + (INK - c) * ink[..., None]; a = Image.new('L', (w * 3, h * 3), 0); ImageDraw.Draw(a).polygon([(x * 3, y * 3) for x, y in rag(w, h)], fill=255)
    return np.dstack([np.clip(c, 0, 1), np.asarray(a.resize((w, h), Image.LANCZOS), float) / 255])
im = Image.open(sys.argv[1]).convert('L'); A = np.zeros((512, 2048, 4)); x = 4 # 기억을 아끼려고 2048×512 한 장에 나란히
for name, box, w in (('wide', (52, 28, 2572, 906), 1370), ('tall', (52, 146, 1334, 906), 640)): # 가로 화면에는 세 줄, 세로 화면에는 그 앞쪽
    t = piece(im, box, w); A[4:4 + t.shape[0], x:x + w] = t; print(name, [x, 4, x + w, 4 + t.shape[0]]); x += w + 10
rgb = np.where(A[..., 3:] > .02, A[..., :3], PAPER); out = Image.fromarray((np.dstack([rgb, A[..., 3]]) * 255 + .5).astype('uint8'), 'RGBA'); out.save('sil/a/crossing/print.webp', quality=74, alpha_quality=80, method=6, exact=True)
