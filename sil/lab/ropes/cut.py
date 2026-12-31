# '무대를 바꾸는 줄'의 그림판 두 장: 1645년 파리 《라 핀타 파차》의 항구 판화에서 왼쪽 성벽과 오른쪽 탑과 배를 윤곽대로 오려요.
#   py -3.12 sil/lab/ropes/cut.py <원본 aze_pp-gdut02208_001.jpg (7009×6174)>   결과: sil/a/ropes/wings.webp, sil/js/scenes/ropes-cut.js
# 원본의 주소와 권리는 sil/CREDITS.md. 종이색과 잉크색은 배우는 글의 인형(lab/reading/test/cut.py)과 같아요. 자리는 모두 원본을 너비 1226으로 줄였을 때의 점이에요
import json, pathlib, sys
import numpy as np
from PIL import Image, ImageDraw
Image.MAX_IMAGE_PIXELS = None
SIL = pathlib.Path(__file__).resolve().parents[2]
PAPER = np.array([.965, .905, .785]); INK = np.array([.085, .066, .060]); rng = np.random.default_rng(5)
KL, KR = 989 / 335, 925 / 315  # 아래 점을 잰 확대 그림의 배율. 왼쪽 그림은 (225, 235), 오른쪽 그림은 (700, 232)에서 시작
L = [(27, 556), (36, 544), (52, 525), (76, 506), (100, 496), (118, 493), (152, 488), (216, 493), (246, 508), (272, 536), (272, 462), (350, 459), (367, 488), (359, 520), (358, 655), (452, 658), (537, 715), (524, 738), (524, 772), (545, 768), (582, 776), (610, 803), (627, 838), (628, 880), (606, 892), (607, 922), (592, 946), (588, 1245), (600, 1328), (618, 1412), (634, 1474), (604, 1484), (545, 1488), (508, 1492), (497, 1534), (440, 1560), (330, 1560), (292, 1562), (290, 1602), (252, 1644), (180, 1656), (60, 1652), (27, 1650)]
R = [(893, 25), (700, 25), (668, 42), (640, 70), (620, 106), (607, 150), (604, 185), (590, 208), (574, 232), (570, 262), (580, 290), (606, 314), (624, 326), (600, 324), (545, 338), (498, 350), (440, 364), (446, 390), (500, 392), (556, 386), (616, 372), (606, 440), (590, 446), (538, 452), (536, 410), (524, 410), (520, 440), (470, 462), (396, 512), (398, 530), (426, 530), (420, 556), (380, 588), (330, 606), (318, 606), (312, 632), (292, 648), (262, 684), (256, 640), (246, 640), (240, 672), (190, 690), (118, 706), (124, 724), (196, 726), (210, 728), (200, 776), (128, 780), (134, 796), (198, 800), (206, 800), (202, 850), (166, 890), (126, 926), (130, 940), (190, 922), (188, 962), (116, 992), (120, 1008), (180, 996), (204, 1000), (206, 1108), (202, 1150), (204, 1220), (214, 1290), (232, 1340), (236, 1392), (258, 1400), (272, 1440), (292, 1480), (326, 1496), (372, 1504), (330, 1560), (284, 1618), (290, 1628), (350, 1646), (420, 1590), (478, 1540), (474, 1610), (478, 1648), (560, 1686), (700, 1704), (850, 1708), (893, 1704)]
SPEAR = ((527, 1286), (640, 1590))  # 왼쪽 둘째 탑 앞을 지나는 병사의 창. 성벽만 쓰므로 옆의 새김 선으로 메워요

def smooth(P, r=3):  # 가위질한 듯 모서리를 둥글게
    P = np.array(P, float); Q = []
    for i in range(len(P)):
        a, b, c = P[i - 1], P[i], P[(i + 1) % len(P)]; u, v = a - b, c - b; lu, lv = np.hypot(*u) + 1e-6, np.hypot(*v) + 1e-6; k = min(r, lu * .45, lv * .45); s, e = b + u / lu * k, b + v / lv * k
        for t in np.linspace(0, 1, 6): Q.append(tuple((1 - t) ** 2 * s + 2 * t * (1 - t) * b + t * t * e))
    return Q
def grain(h, w):  # 종이결
    f = lambda n, a: np.asarray(Image.fromarray((rng.random((h // n + 2, w // n + 2)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC), float) / 255 * a - a / 2
    return 1 + f(70, .06) + f(9, .035) + f(3, .02)
def piece(m, P, K, ox, oy, tall, spear=None):
    S = m.width / 1226; xs, ys = [p[0] for p in P], [p[1] for p in P]; b = [min(xs) - 4, min(ys) - 4, max(xs) + 4, max(ys) + 4]; z = tall / (b[3] - b[1]); w, h = round((b[2] - b[0]) * z), tall; big = 3
    g = np.asarray(m.resize((w * big, h * big), Image.LANCZOS, [(v / K + o) * S for v, o in zip(b, (ox, oy, ox, oy))]), float) / 255
    if spear:
        (x0, y0), (x1, y1) = [((x - b[0]) * z * big, (y - b[1]) * z * big) for x, y in spear]; g = g.copy()
        for y in range(int(y0), int(y1)):
            c = x0 + (x1 - x0) * (y - y0) / (y1 - y0); n = round(6 * z * big); a = int(c) - n; e = min(a + 2 * n, g.shape[1]); g[y, a:e] = g[y, a - 2 * n:a][::-1][:max(0, e - a)]
    a = Image.new('L', (w * 3, h * 3), 0); ImageDraw.Draw(a).polygon([((x - b[0]) * z * 3, (y - b[1]) * z * 3) for x, y in smooth(P)], fill=255); a = np.asarray(a.resize((w, h), Image.LANCZOS), float) / 255
    ink = np.clip((.84 - g) / .62, 0, 1) ** .9; ink = np.asarray(Image.fromarray((ink * 255).astype('uint8')).resize((w, h), Image.BOX), float) / 255; ink = np.clip(ink * 1.12, 0, 1)
    c = PAPER * grain(h, w)[..., None]; c = c + (INK - c) * ink[..., None]; return np.dstack([np.clip(c, 0, 1), a]), b

m = Image.open(sys.argv[1]).convert('L'); W, H = 1024, 1024; at = np.zeros((H, W, 4)); at[..., :3] = PAPER; out = {}; x = 6
for k, v in {'l': (L, KL, 225, 235, None), 'r': (R, KR, 700, 232, None)}.items():
    t, b = piece(m, *v[:4], 860, SPEAR if k == 'l' else None); h, w = t.shape[:2]; assert x + w + 6 <= W, (k, x, w); y = 6; at[y:y + h, x:x + w] = t; out[k] = [x, y, x + w, y + h]; x += w + 10
at[..., :3] = np.where(at[..., 3:] > .02, at[..., :3], PAPER); im = Image.fromarray((at * 255 + .5).astype('uint8'), 'RGBA'); f = SIL / 'a/ropes/wings.webp'; im.save(f, quality=52, alpha_quality=80, method=6, exact=True)
(SIL / 'js/scenes/ropes-cut.js').write_text('// lab/ropes/cut.py가 만든 파일: 판화에서 오린 그림판 두 장(왼쪽 l, 오른쪽 r)이 a/ropes/wings.webp에서 차지한 자리 [왼, 위, 오른, 아래]\nexport default ' + json.dumps(out, separators=(',', ':')) + ';\n', encoding='utf-8', newline='\n'); print(im.size, f.stat().st_size // 1024, 'KB', out)
