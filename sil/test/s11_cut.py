# '마지막 직조'에서 씨실마다 하나씩 매달 판화 다섯 조각을 한 장(sil/a/weaving/era.webp)에 모아요: python sil/test/s11_cut.py
# 새로 받은 그림은 없어요. 앞 장면들이 이미 오려 쓴 파일(sil/a)에서 자리만 잘라 줄여요. 출처는 sil/CREDITS.md
# 조각의 자리는 sil/js/scenes/weaving-stage.js의 ART에 적어요(여기서 찍어 주는 값과 같아야 해요)
import os
from PIL import Image, ImageChops
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'a'); OUT = os.path.join(D, 'weaving', 'era.webp')
def src(n): return Image.open(os.path.join(D, n + '.webp')).convert('RGBA')
# 이름: 파일, 자를 자리, 붙일 자리와 너비
CUT = {'ropes': ('ropes/wings', (0, 0, 862, 868), (4, 4, 430)), 'dance': ('dance/page', (60, 20, 984, 960), (444, 4, 420)), 'wind': ('wind/print', (1078, 408, 1696, 910), (4, 450, 500)),
       'crossing': ('crossing/print', (0, 0, 940, 484), (514, 450, 500)), 'alone': ('alone/print', (664, 6, 1330, 372), (514, 720, 500))}
A = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0)); M = {}
for k, (f, box, (x, y, w)) in CUT.items():
    im = src(f).crop(box); h = round(w * im.height / im.width); im = im.resize((w, h), Image.LANCZOS)
    if k in ('dance', 'crossing', 'alone'):  # 네모나게 자른 변은 손으로 찢은 듯 조금 울퉁불퉁하게
        import random; random.seed(7 if k == 'dance' else 11); m = Image.new('L', im.size, 255); px = m.load()
        for side in range(4):
            v = 2.0
            for t in range(h if side % 2 else w):
                v = max(.5, min(4.5, v + random.uniform(-.8, .8)))
                for d in range(int(v) + 1): px[(t, d, t, h - 1 - d)[0] if side % 2 == 0 else (d if side == 1 else w - 1 - d), (d if side == 0 else h - 1 - d) if side % 2 == 0 else t] = 0 if d < int(v) else 128
        im.putalpha(ImageChops.multiply(im.getchannel('A'), m))
    A.paste(im, (x, y)); M[k] = [x, y, w, h]
A.save(OUT, quality=80, alpha_quality=80, method=6); print(M, os.path.getsize(OUT) // 1000, 'KB')
