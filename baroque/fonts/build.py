"""화면에 쓰는 글자만 담은 글꼴 만들기.  python fonts/build.py [--check]
원본 글꼴(OFL)은 저장소 밖에 있어요: 환경 변수 BAROQUE_FONTS 또는 ~/Documents/BlenderAI/baroque/fonts (MoiraiOne-Regular.ttf, wanted.ttf, NotoMusic-Regular.ttf)"""
import os,re,sys,glob
from fontTools import subset
from fontTools.ttLib import TTFont
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);SRC=os.environ.get('BAROQUE_FONTS') or os.path.expanduser('~/Documents/BlenderAI/baroque/fonts')
F=glob.glob(R+'/src/**/*.js',recursive=True)+[R+'/index.html',R+'/style.css',R+'/../classroom.js',R+'/../qr-dock.js']
def strip(s):return re.sub(r'(?m)^\s*//.*$','',re.sub(r'/\*[\s\S]*?\*/','',s))
T=set(''.join(strip(open(f,encoding='utf8').read()) for f in F))|set(map(chr,range(32,127)))|set('가나다라마바사아자차카타파하0123456789번반학년…·‘’“”→←×÷±°♯♭♮')
want={c for c in T if ord(c)>=32}
ti=set(map(chr,range(32,127)))
for f in F[:-2]:
    s=open(f,encoding='utf8').read()
    for m in re.findall(r'class="ti[^"]*">([\s\S]*?)</h',s):ti|=set(re.sub('<[^>]*>','',m))
    for m in re.findall(r"\bbig: '([^']*)'",s):ti|=set(m)
def make(src,out,chars):
    o=subset.Options();o.flavor='woff2';o.layout_features=['*'];o.notdef_outline=True;f=subset.load_font(os.path.join(SRC,src),o);s=subset.Subsetter(o);s.populate(unicodes=[ord(c) for c in chars]);s.subset(f);subset.save_font(f,os.path.join(H,out),o);print(out,os.path.getsize(os.path.join(H,out))//1000,'KB',len(chars),'자')
if '--check' in sys.argv:
    bad=0
    for out,ch in(('moirai.woff2',ti),('wanted.woff2',want)):
        m=TTFont(os.path.join(H,out)).getBestCmap();miss=sorted(c for c in ch if ord(c) not in m and '가'<=c<='힣');print(out,'빠진 글자:',''.join(miss) or '없음');bad|=bool(miss)
    sys.exit(bad)
make('MoiraiOne-Regular.ttf','moirai.woff2',ti);make('NotoMusic-Regular.ttf','music.woff2',set('𝄞𝄢♯♭♮'));make('wanted.ttf','wanted.woff2',want)
