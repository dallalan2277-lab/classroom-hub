"""[S6] 기준 N11의 견주는 그림: 프롤로그의 진주, 휜 벽, 쳄발로와 이 장면을 같은 크기로 나란히. 멈춘 그림(sil/a)을 그대로 써요.

  python sil/lab/ropes/beside.py
"""
from pathlib import Path
from PIL import Image
A = Path('sil/a'); L = [A / 'f2.jpg', A / 'f4.jpg', A / 'f8.jpg'] + [A / 'ropes' / f'{n}.jpg' for n in ('palace', 'hooked', 'dropped', 'harbour', 'hall')]
W, H = 640, 360; S = Image.new('RGB', (W * 3, H * 3))
for i, f in enumerate(L): S.paste(Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS), (i % 3 * W, i // 3 * H))
S.save('sil/lab/ropes/beside.jpg', quality=84)
