# 화면에 쓰는 글자만 담은 글꼴을 만들어요. 문구를 고친 뒤에는 이렇게 확인하고, 빠진 글자가 있으면 다시 만들어요.
#   python fonts/build.py --check     빠진 글자가 있는지 보기(다른 도구가 필요 없어요)
#   python fonts/build.py             다시 만들기(pip install fonttools brotli 가 필요해요. 원본 글꼴은 처음 한 번 내려받아요)
# 빠진 글자가 있어도 화면은 깨지지 않아요. 그 글자만 기기 글꼴로 보여요. 학생이 직접 쓰는 칸은 처음부터 기기 글꼴이에요.
import re, glob, sys, os, io
D = os.path.dirname(os.path.abspath(__file__)); G = os.path.dirname(D); R = os.path.dirname(G); CACHE = os.path.expanduser('~/.cache/gugak-fonts')
SRC = 'https://raw.githubusercontent.com/google/fonts/main/ofl/'
JOBS = [('disp', 'hahmlet/Hahmlet%5Bwght%5D.ttf', 'Gugak Disp', (600, 900))] + [(f'sans-{n}', f'ibmplexsanskr/IBMPlexSansKR-{w}.ttf', 'Gugak Sans', None) for n, w in ((400, 'Regular'), (500, 'Medium'), (600, 'SemiBold'), (700, 'Bold'))]

def chars():
    t = ''
    for f in sorted(glob.glob(G + '/*.js')) + [G + '/index.html', G + '/style.css', R + '/classroom.js', R + '/qr-dock.js']:
        s = open(f, encoding='utf-8').read(); s = re.sub(r'/\*.*?\*/|<!--.*?-->', '', s, flags=re.S); t += re.sub(r'(?m)^\s*//.*$|\s//\s.*$', '', s)
    return set(c for c in t if ord(c) >= 32) | set(map(chr, range(32, 127))) | set('·…—–‘’“”×→℃')

def main():
    need = chars(); p = D + '/chars.txt'; have = set(open(p, encoding='utf-8').read()) if os.path.exists(p) else set()
    if '--check' in sys.argv:
        miss = ''.join(sorted(need - have)); print('빠진 글자: ' + miss if miss else f'빠진 글자 없음 ({len(need)}자)'); sys.exit(1 if miss else 0)
    from fontTools import ttLib, subset
    from fontTools.varLib import instancer
    from urllib.request import urlopen
    os.makedirs(CACHE, exist_ok=True)
    for out, url, fam, ax in JOBS:
        src = f"{CACHE}/{out}.ttf"
        if not os.path.exists(src): open(src, 'wb').write(urlopen(SRC + url, timeout=60).read())
        f = ttLib.TTFont(src); o = subset.Options(); o.hinting = False; o.layout_features = ['kern', 'vert', 'vrt2', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum', 'liga']; o.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
        s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in need]); s.subset(f)
        if ax: b = io.BytesIO(); f.save(b); b.seek(0); f = instancer.instantiateVariableFont(ttLib.TTFont(b), {'wght': ax})
        for n in f['name'].names:                    # 고친 글꼴에는 원래 이름을 쓰지 않아요(SIL OFL의 예약된 이름 규칙)
            if n.nameID in (1, 3, 4): n.string = fam
            elif n.nameID == 6: n.string = fam.replace(' ', '')
        f.flavor = 'woff2'; f.save(f'{D}/{out}.woff2'); print(out, os.path.getsize(f'{D}/{out}.woff2') // 1024, 'KB')
    open(p, 'w', encoding='utf-8', newline='').write(''.join(sorted(need)))

main()
