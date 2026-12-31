"""1706년 춤 책의 178쪽에서 잉크 선만 뽑아 '배우는 글'의 판화와 같은 종이에 얹어요. 준비: pip install pillow numpy

  python sil/lab/dance/page.py <받은 그림(n213_w1600.jpg)>      결과: sil/a/dance/page.webp

원본은 저장소에 없어요. 주소와 권리는 sil/CREDITS.md에 있어요. 그림 속 자리는 '쪽 너비 100'(scenes/dance-path.js의 좌표와 같음)으로 세고, 둘레에 종이를 조금 덧댔어요(BOX).
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
HERE = Path(__file__).resolve().parent
# 종이색, 잉크색, 종이결은 배우는 글의 판화와 같은 값이에요(lab/reading/test/cut.py)
PAPER, INK = np.array([.965, .905, .785]), np.array([.085, .066, .060])
rng = np.random.default_rng(3)


def paper(h, w):
    f = lambda n, a: np.asarray(Image.fromarray((rng.random((h // n + 2, w // n + 2)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC), float) / 255 * a - a / 2
    return 1 + f(70, .06) + f(9, .035) + f(2, .05)


BOX = -3, -2.5, 102.5, 171  # 왼, 위, 오른, 아래. scenes/dance-page.js의 BOX와 같아야 해요
SIZE = 1024, 2048
sys.stdout.reconfigure(encoding='utf-8')

g = np.asarray(Image.open(sys.argv[1]).convert('L'), float) / 255
H, W = g.shape
S = W / 100
blur = lambda a, r: np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)), float) / 255
# 종이의 밝기(얼룩과 그늘): 둘레에서 가장 밝은 것을 넓게 뭉갠 것. 이것보다 어두운 만큼이 잉크예요
far = Image.fromarray((g * 255).astype('uint8')).resize((W // 4, H // 4), Image.LANCZOS).filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(9)).resize((W, H), Image.BICUBIC)
far = np.asarray(far, float) / 255
ink = np.clip(((far - g) / far - .20) / .42, 0, 1)
ink = np.where(blur(ink, 2.2) > .055, ink, 0)  # 외딴 티끌
yy, xx = np.mgrid[0:H, 0:W] / S
ink *= np.clip((xx - .6) / .8, 0, 1) * np.clip((98.6 - xx) / .8, 0, 1) * np.clip((yy - .6) / .6, 0, 1) * np.clip((166.4 - yy) / .8, 0, 1)  # 책의 가장자리와 제본선
x0, y0, x1, y1 = BOX
page = np.zeros((round((y1 - y0) * S), round((x1 - x0) * S)))
a, b = round(-y0 * S), round(-x0 * S)
page[a:a + H, b:b + W] = ink
page = np.clip(np.asarray(Image.fromarray((page * 255).astype('uint8')).resize(SIZE, Image.LANCZOS), float) / 255 * 1.12, 0, 1)
c = PAPER * paper(SIZE[1], SIZE[0])[..., None]
c = c + (INK - c) * page[..., None]
to = HERE.parents[1] / 'a' / 'dance' / 'page.webp'
Image.fromarray((np.clip(c, 0, 1) * 255 + .5).astype('uint8')).save(to, quality=72, method=6)
print(to.name, SIZE, to.stat().st_size // 1024, 'KB')
