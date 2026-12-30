# 이 시안의 글자만 담은 글꼴 f/read.woff2(본문)와 f/title.woff2(제목)를 만들어요. py -3.12 font.py <원본 글꼴 폴더> [--check]
# 원본(Wanted Sans, Moirai One. 둘 다 OFL)은 저장소 밖에 있어요. fonttools와 brotli가 있어야 해요.
import os, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont
sys.stdout.reconfigure(encoding='utf-8')
C = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda f: re.sub(r'(?m)^\s*//.*$', '', open(f'{C}/{f}', encoding='utf-8').read())
base = set(map(chr, range(32, 127))) | set('\u00a0·‘’“”…')
T = {'read': (set(rd('text.js')) | set(rd('main.js')) | set(rd('index.html')) | base, 'wanted.ttf'), 'title': (set(''.join(re.findall(r"title: \[([^\]]*)\]", rd('text.js')))) | set('?!., 0123456789'), 'MoiraiOne-Regular.ttf')}
for name, (t, src) in T.items():
    out = f'{C}/f/{name}.woff2'; t = {c for c in t if ord(c) >= 32}
    if '--check' not in sys.argv:
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['*']; o.notdef_outline = True
        f = subset.load_font(f'{sys.argv[1]}/{src}', o); s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in t]); s.subset(f); subset.save_font(f, out, o)
    m = TTFont(out).getBestCmap(); print(name, '글자', len(m), '크기', os.path.getsize(out), '빠진 글자', ''.join(sorted(c for c in t if ord(c) not in m)) or '없음')
