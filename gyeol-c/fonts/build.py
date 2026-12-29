"""화면에 쓰는 글자만 담은 글꼴 만들기.  python fonts/build.py [--check]
원본(모두 OFL)은 저장소 밖: 환경 변수 GYEOL_FONTS 또는 ~/Documents/BlenderAI/baroque/fonts (Hahmlet[wght], Wanted Sans)
제목 칸은 사람이 아무 글자나 쓰므로 자주 쓰는 한글(KS X 1001 2,350자)을 화면 글꼴에 모두 넣는다."""
import os,re,sys,glob
from fontTools import subset
from fontTools.ttLib import TTFont
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);SRC=os.environ.get('GYEOL_FONTS') or os.path.expanduser('~/Documents/BlenderAI/baroque/fonts')
F=[f for f in glob.glob(R+'/src/*.js')]+[R+'/index.html']
def strip(s):return re.sub(r'(?m)^\s*//.*$','',re.sub(r'/\*[\s\S]*?\*/','',s))
T=''.join(strip(open(f,encoding='utf8').read()) for f in F);A=set(map(chr,range(32,127)))
ks=set()
for a in range(0xB0,0xC9):
    for b in range(0xA1,0xFF):
        try:ks.add(bytes([a,b]).decode('euc-kr'))
        except UnicodeDecodeError:pass
ui=A|{c for c in T if ord(c)>=32}|ks|set('‘’“”…·×÷±°♯♭♮′→←')
# 첫 질문의 인용 부호까지 담아 제목 보충용 글꼴을 따로 받지 않게 한다.
di=A|{c for c in T if '가'<=c<='힣' or 'ㄱ'<=c<='ㅎ'}|set('′°·♭♯‘’“”')
def make(src,out,chars):
    o=subset.Options();o.flavor='woff2';o.layout_features=['kern','liga','calt','ccmp','locl','mark','mkmk','tnum'];o.notdef_outline=True;f=subset.load_font(os.path.join(SRC,src),o);s=subset.Subsetter(o);s.populate(unicodes=[ord(c) for c in chars]);s.subset(f);subset.save_font(f,os.path.join(H,out),o);print(out,os.path.getsize(os.path.join(H,out))//1000,'KB',len(chars),'자')
if '--check' in sys.argv:
    bad=0
    for out,ch in(('ui.woff2',ui),('display.woff2',di)):
        m=TTFont(os.path.join(H,out)).getBestCmap();miss=sorted(c for c in ch if ord(c) not in m and '가'<=c<='힣');print(out,'빠진 글자:',''.join(miss) or '없음');bad|=bool(miss)
    sys.exit(bad)
make('Hahmlet%5Bwght%5D.ttf','title.woff2',ks-di);make('wanted.ttf','ui.woff2',ui);make('Hahmlet%5Bwght%5D.ttf','display.woff2',di)
