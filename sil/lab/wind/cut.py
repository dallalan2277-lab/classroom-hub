# 옛 판화를 윤곽대로 오려 한 장(img/shell.webp)에 모으고, 조각의 자리를 parts.js에 적어요.
# python sil/lab/wind/cut.py <원본 폴더> [그림을 나란히 볼 png]. 판화 원본은 저장소에 넣지 않아요. 주소와 권리는 CREDITS.md. 새로 그린 풀무꾼은 src/boy.webp
# 오리는 법은 활동 사이 글(sil/lab/reading/test/cut.py)과 같아요. 자리는 원본의 너비를 W로 줄였을 때의 점이에요.
import json, pathlib, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
Image.MAX_IMAGE_PIXELS = None
HERE = pathlib.Path(__file__).resolve().parent; SRC = pathlib.Path(sys.argv[1])
PAPER = np.array([.965, .905, .785]); INK = np.array([.085, .066, .060]); rng = np.random.default_rng(3); SIZE = (2048, 1024)
def smooth(P, r):  # 가위질한 듯 모서리를 둥글게
    P = np.array(P, float); Q = []
    for i in range(len(P)):
        a, b, c = P[i - 1], P[i], P[(i + 1) % len(P)]; u, v = a - b, c - b; lu, lv = np.hypot(*u) + 1e-6, np.hypot(*v) + 1e-6; k = min(r, lu * .45, lv * .45); s, e = b + u / lu * k, b + v / lv * k
        for t in np.linspace(0, 1, 6): Q.append((1 - t) ** 2 * s + 2 * t * (1 - t) * b + t * t * e)
    return Q
def paper(h, w):  # 종이결: 굵고 옅은 얼룩 + 잔결
    f = lambda n, a: np.asarray(Image.fromarray((rng.random((h // n + 2, w // n + 2)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC), float) / 255 * a - a / 2
    return 1 + f(70, .06) + f(9, .035) + f(2, .05)
def cut(m, W, k, p):
    S = m.width / W; z = p['z']; P = p['cut']; xs, ys = [q[0] for q in P], [q[1] for q in P]; x0, y0, x1, y1 = min(xs) - 3, min(ys) - 3, max(xs) + 3, max(ys) + 3; w, h = round((x1 - x0) * z), round((y1 - y0) * z)
    g = np.asarray(m.resize((w, h), Image.LANCZOS, (x0 * S, y0 * S, x1 * S, y1 * S)), float) / 255; lo, hi = p.get('tone', (.20, .86)); ink = np.clip((hi - g) / (hi - lo), 0, 1) ** p.get('gam', .95)
    a = Image.new('L', (w * 3, h * 3), 0); d = ImageDraw.Draw(a); d.polygon([((x - x0) * z * 3, (y - y0) * z * 3) for x, y in smooth(P, p.get('r', 2))], fill=255)
    for H in p.get('holes', []): d.polygon([((x - x0) * z * 3, (y - y0) * z * 3) for x, y in smooth(H, 2)], fill=0)
    a = np.asarray(a.resize((w, h), Image.LANCZOS), float) / 255; c = PAPER * paper(h, w)[..., None]; c = c + (INK - c) * ink[..., None]
    return k, np.dstack([np.clip(c, 0, 1), a]), [x0, y0, x1, y1]
def lay(L):  # 하늘선 쌓기: L은 (이름, 너비, 높이) 차례
    AW, AH = SIZE; sky = [(0, 0, AW)]; at = {}
    for k, w, h in L:
        best = None
        for x in sorted({q for sx, _, sw in sky for q in (sx, sx + sw - w)}):
            if x < 0 or x + w > AW: continue
            y = max(sy for sx, sy, sw in sky if sx < x + w and sx + sw > x)
            if best is None or y < best[1]: best = (x, y)
        x, y = best
        if y + h > AH: return None, 9999
        at[k] = (x, y); n = []
        for sx, sy, sw in sky:
            if sx + sw <= x or sx >= x + w: n.append((sx, sy, sw)); continue
            if sx < x: n.append((sx, sy, x - sx))
            if sx + sw > x + w: n.append((x + w, sy, sx + sw - x - w))
        sky = sorted(n + [(x, y + h, w)])
    return at, max(q[1] for q in sky)
def pack(tiles, joints):
    AW, AH = SIZE; PAD = 5; L = sorted([(k, t.shape[1] + PAD * 2, t.shape[0] + PAD * 2) for k, t, _ in tiles], key=lambda q: -q[2]); best = lay(L); g = np.random.default_rng(5)
    for _ in range(4000):  # 차례를 조금씩 바꿔 가장 낮게 쌓이는 것을 골라요
        M = sorted(L, key=lambda q: -q[2] * g.uniform(.45, 1.6)); r = lay(M)
        if r[1] < best[1]: best = r
    at, top = best
    if at is None: raise SystemExit('들어갈 자리가 없어요')
    atlas = np.zeros((AH, AW, 4)); out = {}
    for k, t, box in tiles: x, y = at[k]; atlas[y + PAD:y + PAD + t.shape[0], x + PAD:x + PAD + t.shape[1]] = t; out[k] = {'b': [round(v, 1) for v in box], 'r': [x + PAD, y + PAD, x + PAD + t.shape[1], y + PAD + t.shape[0]]}
    rgb = np.where(atlas[..., 3:] > .02, atlas[..., :3], PAPER)  # 투명한 자리도 종이색으로(멀리서 가장자리가 검게 번지지 않게)
    im = Image.fromarray((np.dstack([rgb, atlas[..., 3]]) * 255 + .5).astype('uint8'), 'RGBA'); f = HERE / 'img/shell.webp'; im.save(f, quality=74, alpha_quality=80, method=6, exact=True)
    (HERE / 'parts.js').write_text('// cut.py가 만든 파일: 조각마다 원본의 자리 b와 그림 속 자리 r, boy는 풀무꾼의 관절\nexport default ' + json.dumps({**{k: out[k] for k, _, _ in tiles}, 'boy': joints}, separators=(',', ':')) + ';\n', encoding='utf-8', newline='\n'); print(im.size, f.stat().st_size // 1024, 'KB', '쓴 높이', top); return im

# ---- 오르간: 쉬블러가 그리고 슈타이들린이 새긴 '새로운 방식으로 꾸민 중간 크기 교회의 오르간'(아우크스부르크)
AX = 496  # 좌우가 만나는 자리(원본의 가운데 선은 빼요)
def organ():
    m = Image.open(SRC / 'organ.jpg').convert('L'); S = m.width / 1000; a = np.asarray(m, float); H, Wd = a.shape; X, Y = np.meshgrid(np.arange(Wd) / S, np.arange(H) / S)
    # 왼쪽 아래는 원본에서 난간에 가려 있어요. 가려지지 않은 오른쪽 반을 뒤집어 메워요
    line = np.interp(X, [0, 300, 320, 360, 383, 389, 420, 440, 494], [1030, 1044, 1058, 1064, 1066, 1076, 1075, 1078, 1082]); mir = np.clip(((2 * AX - X) * S).astype(int), 0, Wd - 1); b = a[np.arange(H)[:, None], mir]; t = np.clip((Y - line) / 1.2, 0, 1) * (X < AX); a = a * (1 - t) + b * t; m = Image.fromarray(np.clip(a, 0, 255).astype('uint8'))
    crown = [(258, 470), (258, 408), (247, 398), (243, 380), (262, 380), (262, 366), (255, 360), (253, 349), (263, 345), (290, 351), (304, 346), (322, 328), (333, 302), (331, 286), (337, 272), (331, 257), (328, 241), (342, 226), (357, 217), (372, 210), (392, 207), (383, 199), (389, 192), (411, 187), (422, 183), (418, 179), (440, 167), (449, 158), (452, 150), (459, 141), (455, 126), (455, 113), (446, 105), (452, 97), (461, 100), (465, 94), (475, 97), (480, 94), (488, 96), (488, 108), (495, 114), (500, 130), (506, 139), (512, 138), (513, 124), (507, 112), (511, 101), (518, 97), (523, 108), (531, 108), (536, 101), (538, 108), (534, 114), (548, 113), (563, 105), (580, 97), (598, 98), (600, 91), (612, 91), (616, 104), (613, 118), (606, 123), (600, 126), (600, 142), (590, 148), (588, 166), (590, 191), (600, 195), (609, 201), (604, 207), (598, 212), (618, 211), (640, 219), (657, 233), (660, 246), (657, 258), (669, 281), (685, 321), (701, 346), (718, 359), (738, 353), (746, 360), (745, 380), (761, 383), (748, 401), (742, 410), (742, 500), (258, 500)]
    corn = [(211, 540), (284, 540), (276, 520), (262, 495), (300, 476), (380, 478), (384, 463), (394, 448), (410, 438), (440, 434), (456, 426), (460, 415), (455, 406), (462, 402), (474, 403), (479, 412), (478, 426), (486, 432), (500, 434), (520, 430), (528, 424), (526, 412), (537, 403), (550, 406), (551, 416), (547, 421), (560, 430), (585, 435), (608, 445), (622, 463), (624, 477), (704, 477), (739, 494), (730, 510), (722, 530), (713, 546), (790, 547), (779, 562), (766, 576), (757, 594), (752, 611), (700, 611), (697, 600), (697, 577), (640, 574), (628, 596), (612, 611), (590, 611), (566, 603), (545, 588), (531, 570), (524, 556), (478, 556), (474, 574), (462, 593), (444, 604), (424, 604), (408, 594), (398, 579), (384, 573), (360, 575), (322, 577), (318, 600), (318, 611), (252, 611), (251, 594), (240, 577), (228, 562)]
    post = [(723, 606), (751, 606), (754, 622), (764, 630), (776, 645), (768, 656), (757, 664), (766, 684), (760, 700), (768, 716), (756, 730), (762, 744), (757, 762), (760, 778), (752, 790), (752, 1122), (757, 1124), (752, 1132), (752, 1142), (758, 1146), (762, 1143), (768, 1150), (764, 1160), (764, 1194), (706, 1194), (706, 1160), (709, 1136), (706, 1100), (706, 1078), (716, 1062), (722, 1040)]
    wing = [(746, 640), (760, 640), (770, 648), (790, 662), (806, 678), (824, 683), (836, 680), (824, 674), (822, 667), (832, 668), (840, 672), (850, 664), (868, 659), (886, 663), (899, 678), (900, 700), (892, 714), (882, 720), (882, 736), (892, 752), (889, 770), (884, 782), (889, 800), (890, 818), (882, 830), (880, 846), (872, 852), (868, 873), (862, 868), (862, 930), (869, 936), (866, 946), (876, 958), (881, 980), (874, 992), (872, 1010), (868, 1022), (868, 1108), (872, 1114), (876, 1126), (888, 1126), (890, 1158), (866, 1168), (798, 1168), (746, 1168)]
    cons = [(328, 944), (345, 939), (374, 940), (390, 948), (395, 960), (406, 966), (412, 952), (408, 938), (414, 934), (432, 953), (452, 972), (474, 979), (492, 984), (512, 980), (530, 978), (552, 966), (576, 946), (596, 926), (606, 928), (600, 946), (612, 947), (622, 952), (640, 950), (656, 950), (660, 962), (662, 1000), (658, 1026), (672, 1036), (680, 1058), (676, 1078), (666, 1090), (662, 1112), (672, 1140), (690, 1152), (696, 1170), (694, 1184), (640, 1184), (630, 1184), (618, 1184), (370, 1184), (348, 1184), (294, 1184), (292, 1170), (298, 1152), (316, 1140), (326, 1112), (322, 1090), (314, 1078), (322, 1050), (328, 1030), (334, 1020), (330, 1000), (334, 966)]
    return [cut(m, 1000, k, p) for k, p in {'crown': {'cut': crown, 'z': 1.2}, 'corn': {'cut': corn, 'z': 1.62}, 'post': {'cut': post, 'z': 1.5}, 'wing': {'cut': wing, 'z': 1.4}, 'cons': {'cut': cons, 'z': 1.7}}.items()]

# ---- 풀무의 나무판은 오르간 판화의 마룻바닥, 막대와 가로대는 풀무꾼이 붙잡은 가로대에서 폈어요
def quad(m, q, w, h, k, tone):  # 비스듬히 놓인 네모(왼쪽 위부터 시계 방향)를 반듯하게 펴요
    S = m.width / 1000; (x0, y0), (x1, y1), (x2, y2), (x3, y3) = q; g = np.asarray(m.transform((w * 2, h * 2), Image.QUAD, tuple(v * S for v in (x0, y0, x3, y3, x2, y2, x1, y1)), Image.BICUBIC).resize((w, h), Image.LANCZOS), float) / 255
    ink = np.clip((tone[1] - g) / (tone[1] - tone[0]), 0, 1) ** .95; c = PAPER * paper(h, w)[..., None]; c = c + (INK - c) * ink[..., None]; return k, np.dstack([np.clip(c, 0, 1), np.ones((h, w))]), [0, 0, w, h]
def boards(): o = Image.open(SRC / 'organ.jpg').convert('L'); t = Image.open(SRC / 'treader.jpg').convert('L'); return [quad(o, [(572, 1330), (906, 1330), (906, 1381), (572, 1381)], 480, 150, 'lid', (.20, .86)), quad(t, [(406, 573), (884, 951), (886, 974), (398, 582)], 520, 26, 'bar', (.15, .85))]

# ---- 풀무꾼: 옛 판화가 아니라 이 장면을 위해 새로 그린 그림(이미지 생성 AI, CREDITS.md). 흰 바탕에 떨어져 놓인 조각을 하나씩 떼어요
# 자리는 너비 1400의 점. at: 조각 안의 한 점, x: 옆으로 늘이는 정도, on·off: 남길 자리와 버릴 자리, plug: 종이만 덧댈 자리
TOP = [(1140, 1130), (1048, 1130), (1092, 1110), (1107, 1108), (1124, 1117), (1135, 1128), (1141, 1141), (1158, 1147), (1185, 1151), (1212, 1146), (1232, 1133), (1240, 1123), (1242, 1114), (1276, 1114)]  # 구두의 윗선
BOY = {
    'bo': {'at': (300, 800), 'j': [(315, 1030), (335, 575)]}, 'ua': {'at': (780, 300), 'j': [(815, 305), (585, 345)], 'x': 1.22}, 'fa': {'at': (1200, 340), 'j': [(1290, 345), (1000, 315)], 'x': 1.12}, 'th': {'at': (740, 800), 'j': [(735, 690), (700, 1090)]},
    'ca': {'at': (1180, 800), 'j': [(1175, 680), (1182, 1118)], 'on': [(1060, 580), (1300, 580), (1300, 1100), (1242, 1114)] + TOP[11:2:-1] + [(1107, 1095), (1060, 1095)], 'plug': (1184, 1128, 44, 36)}, 'sh': {'at': (1180, 800), 'j': [(1182, 1118), (1182, 1238)], 'on': [(915, 1130)] + TOP[1:] + [(1290, 1260), (915, 1260)]}}
MARK = {'top': (230, 95), 'chest': (290, 640)}; BZ, RIM = .62, 5  # 그림의 한 점을 종이 조각의 몇 점으로, 가위질할 때 남기는 흰 테
def boy():
    m = Image.open(HERE / 'src/boy.webp').convert('L'); m = m.resize((1400, round(m.height * 1400 / m.width)), Image.LANCZOS); W, H = m.size; g = np.asarray(m.filter(ImageFilter.MedianFilter(3)))
    f = Image.new('L', (W + 2, H + 2), 255); f.paste(Image.fromarray(np.where(g > 236, 255, 0).astype('uint8')), (1, 1)); ImageDraw.floodfill(f, (0, 0), 128); f = f.point(lambda v: 0 if v == 128 else 255).crop((1, 1, W + 1, H + 1)); T = []; jo = {}
    for k, q in BOY.items():
        c = f.copy(); ImageDraw.floodfill(c, q['at'], 100); a = c.point(lambda v: 255 if v == 100 else 0); X = q.get('x', 1); keep = np.ones((H, W))
        if 'on' in q: n = Image.new('L', (W, H), 0); ImageDraw.Draw(n).polygon(q['on'], fill=255); keep = np.asarray(n, float) / 255; a = Image.fromarray(np.minimum(np.asarray(a), np.asarray(n)))
        if 'plug' in q: x, y, u, v = q['plug']; ImageDraw.Draw(a).ellipse((x - u, y - v, x + u, y + v), fill=255)
        a = a.filter(ImageFilter.MaxFilter(RIM * 2 + 1)).filter(ImageFilter.GaussianBlur(3)).point(lambda v: 0 if v < 118 else 255); x0, y0, x1, y1 = a.getbbox(); x0, y0, x1, y1 = x0 - 6, y0 - 6, x1 + 6, y1 + 6; w, h = round((x1 - x0) * BZ * X), round((y1 - y0) * BZ)
        v = Image.fromarray((255 - (255 - np.asarray(m, float)) * keep).astype('uint8')); v = np.asarray(v.crop((x0, y0, x1, y1)).resize((w, h), Image.LANCZOS), float) / 255; a = np.asarray(a.crop((x0, y0, x1, y1)).resize((w, h), Image.LANCZOS), float) / 255
        ink = np.clip((.90 - v) / (.90 - .18), 0, 1) ** .95; c = PAPER * paper(h, w)[..., None]; c = c + (INK - c) * ink[..., None]; T.append((k, np.dstack([np.clip(c, 0, 1), a]), [x0 * X, y0, x1 * X, y1])); jo[k] = [[round(x * X, 1), y] for x, y in q['j']]
    d = lambda k: float(np.hypot(jo[k][0][0] - jo[k][1][0], jo[k][0][1] - jo[k][1][1])); return T, {**jo, **MARK, 'sole': jo['sh'][1][1], 'tall': round(jo['bo'][0][1] - MARK['top'][1] + d('th') + d('ca') + d('sh'))}

if __name__ == '__main__':
    kid, joints = boy(); im = pack(organ() + boards() + kid, joints)
    if len(sys.argv) > 2: g = Image.new('RGBA', im.size, (40, 44, 70, 255)); g.alpha_composite(im); g.convert('RGB').save(sys.argv[2])
