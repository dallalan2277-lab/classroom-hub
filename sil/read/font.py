"""배우는 글에 나오는 글자만 담은 글꼴 f/read.woff2(본문)와 f/title.woff2(제목) 만들기. 글(text.js)을 고치면 다시 돌려요.  py -3.12 sil/read/font.py [--check]
원본(Wanted Sans, Moirai One. 둘 다 OFL)은 저장소 밖에 있어요: 환경 변수 SIL_FONTS 또는 ~/Documents/BlenderAI/baroque/fonts. fonttools와 brotli가 있어야 해요.
다른 자리의 글꼴(sil/fonts)과 따로 두어서, 여러 사람이 글을 고쳐도 글꼴 파일이 부딪치지 않아요."""
import os, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont
sys.stdout.reconfigure(encoding='utf-8'); C = os.path.dirname(os.path.abspath(__file__)); SRC = os.environ.get('SIL_FONTS') or os.path.expanduser('~/Documents/BlenderAI/baroque/fonts')
rd = lambda f: re.sub(r'(?m)^\s*//.*$', '', open(f'{C}/{f}', encoding='utf-8').read())
text, base, bad = rd('text.js'), set(map(chr, range(32, 127))) | set('\u00a0·‘’“”…《》〈〉~'), 0
seen = ''.join(re.findall(r" t: '([^']*)'|from: '([^']*)'", text)[i][k] for i in range(len(re.findall(r" t: '([^']*)'|from: '([^']*)'", text))) for k in (0, 1)) + '바로크 앞 글 다음 활동으로' + ''.join(re.findall(r" go: '([^']*)'", text))
# 인형에 매단 이름표(통주저음, 알르망드 같은 말)도 이 글꼴이에요
for f in ('church', 'score', 'singer', 'dancer', 'table', 'coda'): seen += ''.join(re.findall(r"'([^'\n]*[가-힣][^'\n]*)'", re.sub(r'//.*|/\*.*?\*/', '', rd(f + '.js'))))
T = {'read': (set(seen) | base, 'wanted.ttf'), 'title': (set(''.join(re.findall(r'title: \[([^\]]*)\]', text))) - set("'") | set('?!., '), 'MoiraiOne-Regular.ttf')}
for name, (t, src) in T.items():
    out = f'{C}/f/{name}.woff2'; os.makedirs(f'{C}/f', exist_ok=True)
    if '--check' not in sys.argv:
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['*']; o.notdef_outline = True
        f = subset.load_font(f'{SRC}/{src}', o); s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in t]); s.subset(f); subset.save_font(f, out, o)
    m = TTFont(out).getBestCmap(); miss = ''.join(sorted(c for c in t if ord(c) not in m)); bad |= bool(miss); print(name, '글자', len(m), '크기', os.path.getsize(out), '빠진 글자', miss or '없음')
# 문의 글은 다른 장면과 같은 자리(#say)에 뜨니 sil/fonts/wanted.woff2에 있어야 해요
gate = set(re.sub(r'<[^>]*>', '', ''.join(re.findall(r"(?:now|after|ONE)(?::| =) '([^']*)'", text)) + '실을 잡고 당겨 보세요 실 당기기')); m = TTFont(f'{C}/../fonts/wanted.woff2').getBestCmap(); miss = ''.join(sorted(c for c in gate if ord(c) not in m)); print('문의 글에서 빠진 글자', miss or '없음'); sys.exit(bad or bool(miss))
