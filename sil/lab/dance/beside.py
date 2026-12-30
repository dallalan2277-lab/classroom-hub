"""[S7] 기준 N11의 견주는 그림. 프롤로그의 진주, 휜 벽, 쳄발로와 이 장면을 같은 크기로 나란히(beside.jpg). 멈춘 그림(sil/a)을 그대로 써요.
between.jpg는 걸음 사이의 가운데 모습이에요(크롬에서 천천히 당기며 찍어 온 것을 넘겨주면 만들어요).

  python sil/lab/dance/beside.py [찍어 온 그림의 폴더]
"""
import sys
from pathlib import Path
from PIL import Image
W, H = 640, 360
def sheet(L, to):
    S = Image.new('RGB', (W * 3, H * -(-len(L) // 3))); [S.paste(Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS), (i % 3 * W, i // 3 * H)) for i, f in enumerate(L)]; S.save(to, quality=84)
A = Path('sil/a'); sheet([A / 'f2.jpg', A / 'f4.jpg', A / 'f8.jpg'] + [A / 'dance' / f'{n}.jpg' for n in ('t0', 't2', 't4', 'top', 'hall', 'king')], 'sil/lab/dance/beside.jpg')
if len(sys.argv) > 1: M = Path(sys.argv[1]); sheet([M / f'{n}.png' for n in ('d-floor-050', 'd-floor-065', 'd-floor-080', 'd-rise-035', 'd-rise-060', 'd-shell-055', 'd-shell-075', 'd-thread-1', 'd-thread-2')], 'sil/lab/dance/between.jpg')
