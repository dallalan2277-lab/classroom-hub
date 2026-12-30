"""작곡가의 글(people.js)과 작곡가가 물러난 뒤의 글(gates.js의 met)에서, 공용 글꼴(sil/fonts/wanted.woff2)에 없는 글자만 담은 f/say.woff2 만들기. 글을 고치면 다시 돌려요.  py -3.12 sil/lesson/font.py [--check]
공용 글꼴은 여러 사람이 글을 고친 뒤 합치는 쪽에서 다시 만들어요. 그 전에도 빠진 글자가 다른 글꼴로 보이지 않게 따로 둬요. 공용 글꼴에 다 들어가면 이 파일은 거의 비어요.
원본(Wanted Sans, OFL)은 저장소 밖에 있어요: 환경 변수 SIL_FONTS 또는 ~/Documents/BlenderAI/baroque/fonts. fonttools와 brotli가 있어야 해요."""
import glob, os, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont
sys.stdout.reconfigure(encoding='utf-8'); C = os.path.dirname(os.path.abspath(__file__)); SRC = os.environ.get('SIL_FONTS') or os.path.expanduser('~/Documents/BlenderAI/baroque/fonts'); out = f'{C}/f/say.woff2'
people = open(f'{C}/people.js', encoding='utf-8').read(); str1 = r"'((?:[^'\\]|\\.)*)'"
said = ''.join(''.join(re.findall(str1, a + b)) for a, b in re.findall(r"tell: \{ in: \[(.*?)\], out: ('(?:[^'\\]|\\.)*')", people)) + ''.join(re.findall(r"title: " + str1, people)) + '으로 들어가기 다음'
said += ''.join(x for f in glob.glob(f'{C}/[0-9]/gates.js') for m in re.findall(r"met: \[(.*?)\]", open(f, encoding='utf-8').read()) for x in re.findall(str1, m))
said = re.sub(r'<[^>]*>', '', said).replace('\\u00a0', '\u00a0').replace('\\u2060', '\u2060'); need = {c for c in said if ord(c) > 32}
need -= {'\u00a0', '\u2060'}; have = set(map(chr, TTFont(f'{C}/../fonts/wanted.woff2').getBestCmap())); t = need - have or {'가'}
if '--check' not in sys.argv:
    os.makedirs(f'{C}/f', exist_ok=True); o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['*']; o.notdef_outline = True
    f = subset.load_font(f'{SRC}/wanted.ttf', o); s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in t]); s.subset(f); subset.save_font(f, out, o)
miss = ''.join(sorted(need - have - set(map(chr, TTFont(out).getBestCmap())))); print('쓰는 글자', len(need), '따로 담은 글자', ''.join(sorted(t)), '크기', os.path.getsize(out), '빠진 글자', miss or '없음'); sys.exit(bool(miss))
