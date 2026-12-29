# 이 시안에 나오는 글자만 담은 글꼴. 원본(wanted.ttf)은 저장소 밖에 있어요: 환경 변수 SIL_FONTS 또는 sil/fonts/build.py의 자리
import os
from fontTools import subset
os.chdir(os.path.dirname(os.path.abspath(__file__))); SRC = os.environ.get('SIL_FONTS') or os.path.expanduser('~/Documents/BlenderAI/baroque/fonts')
T = open('index.html', encoding='utf8').read() + open('main.js', encoding='utf8').read() + open('world.js', encoding='utf8').read(); ch = {c for c in T if ord(c) > 31} | set(map(chr, range(32, 127))) | set('‘’〈〉~·“”…')
o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['*']; f = subset.load_font(os.path.join(SRC, 'wanted.ttf'), o); s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in ch]); s.subset(f); os.makedirs('f', exist_ok=True); subset.save_font(f, 'f/alone.woff2', o)
m = f.getBestCmap(); print(os.path.getsize('f/alone.woff2') // 1000, 'KB 빠진 글자:', ''.join(sorted(c for c in ch if ord(c) not in m and '가' <= c <= '힣')) or '없음')
