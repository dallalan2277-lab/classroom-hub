"""화면에 쓰는 글자만 담은 글꼴 만들기.  python fonts/build.py [--check]
원본 글꼴(OFL)은 저장소 밖에 있어요: 환경 변수 SIL_FONTS 또는 ~/Documents/BlenderAI/baroque/fonts (wanted.ttf). 모이라이 원은 '바로크' 세 글자만 남긴 판을 그대로 둬요(원본 MoiraiOne-Regular.ttf)."""
import glob,os,re,sys
from fontTools import subset
from fontTools.ttLib import TTFont
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);SRC=os.environ.get('SIL_FONTS') or os.path.expanduser('~/Documents/BlenderAI/baroque/fonts');OUT=H+'/wanted.woff2'
# 화면에 나오는 글: index.html, 엔진, 장면, 차례(js/order.js), 활동(lesson/), 배우는 글의 문에 뜨는 글(read/. 본문과 제목은 read/font.py가 따로 묶어요). 풀이(//, /* */)와 엔진·장면의 개발자 도구용 오류 글은 화면에 안 나오니 빼요
note=lambda s:re.sub(r'(?m)(^|\s)//.*$','',re.sub(r'(?s)/\*.*?\*/','',s))
T=''.join(re.sub(r'(?m)(^|\s)//.*$|(console\.error|Error|bad)\(.*$','',open(f,encoding='utf8').read()) for f in[os.path.join(R,'index.html'),os.path.join(R,'js/main.js'),*sorted(glob.glob(os.path.join(R,'js/scenes/*.js')))])+''.join(note(open(f,encoding='utf8').read()) for f in[os.path.join(R,'js/order.js'),*sorted(glob.glob(os.path.join(R,'lesson/**/*.js'),recursive=True))])+''.join(re.findall(r'<p class="[bs]">.*?</p>|(?:tip|label): \'[^\']*\'',''.join(open(os.path.join(R,'read',f),encoding='utf8').read() for f in('text.js','read.js'))));ch={c for c in T if ord(c)>31}|set(map(chr,range(32,127)))|set('‘’〈〉~·“”…')
if '--check' not in sys.argv:
    o=subset.Options();o.flavor='woff2';o.layout_features=['*'];f=subset.load_font(os.path.join(SRC,'wanted.ttf'),o);s=subset.Subsetter(o);s.populate(unicodes=[ord(c) for c in ch]);s.subset(f);subset.save_font(f,OUT,o)
bad=0
for out,want in((OUT,ch),(H+'/moirai.woff2',set(''.join(re.findall(r'<p class="k">(.*?)</p>',T))))):
    m=TTFont(out).getBestCmap();miss=sorted(c for c in want if ord(c) not in m and '가'<=c<='힣');print(os.path.basename(out),os.path.getsize(out)//1000,'KB 빠진 글자:',''.join(miss) or '없음');bad|=bool(miss)
sys.exit(bad)
