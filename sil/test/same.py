"""walk.py가 남긴 두 결과가 같은지 견줘요: 그림(평균 차이, 32×32칸마다의 차이), 글과 단추, 울린 소리.

  python sil/test/walk.py --ref 0e02151 --mode touch && python sil/test/walk.py --mode touch
  python sil/test/same.py 0e02151 now

기준: 평균 차이 255 가운데 1 이하, 어느 칸도 8 이하. 가장 다른 여섯 장을 나란히 놓은 그림을 out/same.jpg에 남겨요.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent / 'out'


def cells(d, n=32):
    h, w = d.shape
    p = np.pad(d, ((0, -h % n), (0, -w % n)), constant_values=np.nan)
    return np.nanmax(np.nanmean(p.reshape(p.shape[0] // n, n, p.shape[1] // n, n), axis=(1, 3)))


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    if len(sys.argv) < 3:
        return print(__doc__)
    A, B = OUT / sys.argv[1], OUT / sys.argv[2]
    good, worst = True, []
    first = sorted(f for f in A.glob('*/rows.json') if not f.parent.name.startswith('memory'))
    if not first:
        sys.exit(f'실패: {A}에 견줄 결과가 없어요. walk.py를 먼저 돌리세요')
    for fa in first:
        fb = B / fa.parent.name / 'rows.json'
        if not fb.exists():
            good = False
            print(f'실패 {fa.parent.name}: {sys.argv[2]}에 이 방법의 결과가 없어요')
            continue
        a, b = (json.loads(f.read_text('utf8')) for f in (fa, fb))
        ra, rb = ({r['name'] + '#' + str(sum(q['name'] == r['name'] for q in x['rows'][:i])): r for i, r in enumerate(x['rows'])} for x in (a, b))
        same = [k for k in ra if k in rb]
        words = [k for k in same if any(ra[k][f] != rb[k][f] for f in ('say', 'tip', 'act', 'back', 'aria'))]
        top, half = [], 0
        for k in same:
            pa, pb = (f.parent / f"{r['n']:03d}.png" for f, r in ((fa, ra[k]), (fb, rb[k])))
            if not pa.exists() and not pb.exists():  # 3D 없이: 캔버스가 없으니 화면 전체를 찍은 것으로
                pa, pb = (p.with_name('full-' + p.stem + '.jpg') for p in (pa, pb))
            if not pa.exists() or not pb.exists():
                half += pa.exists() or pb.exists()
                continue
            x, y = (np.asarray(Image.open(p).convert('RGB')).astype(np.int16) for p in (pa, pb))
            if x.shape != y.shape:
                top.append((255., 255., k, pa, pb))
                continue
            d = np.abs(x - y).mean(2).astype(np.float32)
            top.append((float(d.mean()), float(cells(d)), k, pa, pb))
        mean, cell = max((t[0] for t in top), default=0), max((t[1] for t in top), default=0)
        lost = sorted(set(ra) ^ set(rb))
        ok = mean <= 1 and cell <= 8 and not words and not lost and a['sound'] == b['sound'] and len(top) > 0 and not half
        good &= ok
        print(f'{"통과" if ok else "실패"} {fa.parent.name}: 그림 {len(top)}장, 평균 차이 가장 큰 것 {mean:.3f}(1 이하), 칸 차이 가장 큰 것 {cell:.3f}(8 이하), 글과 단추가 다른 곳 {len(words)}, 소리 {len(a["sound"])}번 {"같음" if a["sound"] == b["sound"] else "다름"}', *(['한쪽에만 있는 것', lost[:6]] if lost else []), *([f'한쪽에만 있는 그림 {half}장'] if half else []))
        for k in words[:4]:
            print('   ', k, [(f, ra[k][f][:90], rb[k][f][:90]) for f in ('say', 'tip', 'act', 'back', 'aria') if ra[k][f] != rb[k][f]])
        if a['sound'] != b['sound']:
            i = next((i for i, (p, q) in enumerate(zip(a['sound'], b['sound'])) if p != q), min(len(a['sound']), len(b['sound'])))
            print('    소리가 갈리는 곳', i, a['sound'][i:i + 3], b['sound'][i:i + 3])
        worst += [(t[1], fa.parent.name, *t[2:]) for t in top]
    worst.sort(key=lambda t: -t[0])
    rows = []
    for _, _, _, pa, pb in worst[:6]:
        x, y = (Image.open(p).convert('RGB') for p in (pa, pb))
        h = round(640 * x.height / x.width)
        r = Image.new('RGB', (1280, h))
        r.paste(x.resize((640, h)), (0, 0))
        r.paste(y.resize((640, h)), (640, 0))
        rows.append(r)
    if rows:
        s = Image.new('RGB', (1280, sum(r.height for r in rows)))
        y = 0
        for r in rows:
            s.paste(r, (0, y))
            y += r.height
        s.save(OUT / 'same.jpg', quality=88)
        print('가장 다른 곳:', ', '.join(f'{t[1]} {t[2]} {t[0]:.2f}' for t in worst[:6]))
    sys.exit(0 if good else 1)


if __name__ == '__main__':
    main()
