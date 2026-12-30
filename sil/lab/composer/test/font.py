# 이 시안의 글에 쓰는 글자만 담은 글꼴 f/say.woff2를 만들어요. python font.py <wanted.ttf 자리> [--check]
# 원본 글꼴(Wanted Sans, OFL)은 저장소 밖에 있어요. baroque/fonts/build.py와 같은 파일이에요. fonttools와 brotli가 있어야 해요.
import os,re,sys
from fontTools import subset
from fontTools.ttLib import TTFont
sys.stdout.reconfigure(encoding='utf-8'); C=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out=f'{C}/f/say.woff2'
T=set(''.join(re.sub(r'(?m)^\s*//.*$','',open(f'{C}/{f}',encoding='utf-8').read()) for f in ('people.js','main.js','talk.js','index.html')))|set(map(chr,range(32,127)))|set('\u00a0·‘’“”…')
T={c for c in T if ord(c)>=32}
if '--check' not in sys.argv:
    o=subset.Options(); o.flavor='woff2'; o.layout_features=['*']; o.notdef_outline=True; f=subset.load_font(sys.argv[1],o); s=subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in T]); s.subset(f); subset.save_font(f,out,o)
m=TTFont(out).getBestCmap(); print('글자',len(m),'크기',os.path.getsize(out),'빠진 글자',''.join(sorted(c for c in T if ord(c) not in m)) or '없음')
