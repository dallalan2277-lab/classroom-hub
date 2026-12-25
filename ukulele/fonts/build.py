# 화면에 쓰는 글자만 담은 글꼴을 만든다. 문구를 고친 뒤에는 먼저 확인하고, 빠진 글자가 있으면 다시 만든다.
#   python fonts/build.py --check     빠진 글자가 있는지 보기(다른 도구가 필요 없다)
#   python fonts/build.py --public    공개용(우쿨랩) 글꼴. 첫 화면 문구까지 담아 ukelab/fonts/에 만든다(--check와 함께 쓸 수 있다)
#   python fonts/build.py             다시 만들기(pip install fonttools brotli 필요. 원본 글꼴은 처음 한 번 내려받는다)
# 빠진 글자가 있어도 화면은 깨지지 않는다. 그 글자만 기기 글꼴로 보인다.
import re, glob, sys, os, io
D = os.path.dirname(os.path.abspath(__file__)); G = os.path.dirname(D); R = os.path.dirname(G); CACHE = os.path.expanduser('~/.cache/ukulele-fonts')
JOBS = [('bagel', 'https://raw.githubusercontent.com/google/fonts/main/ofl/bagelfatone/BagelFatOne-Regular.ttf', 'Uke Disp'),
        ('wanted', 'https://raw.githubusercontent.com/wanteddev/wanted-sans/main/packages/wanted-sans/fonts/ttf/WantedSansVariable.ttf', 'Uke Sans'),
        ('sign', 'https://raw.githubusercontent.com/google/fonts/main/ofl/notosanssymbols/NotoSansSymbols%5Bwght%5D.ttf', 'Uke Sign')]   # 두 글꼴에 없는 ♭ ♯만

P = '--public' in sys.argv; OUT = G + '/ukelab/fonts' if P else D      # 수업용 글꼴 파일은 공개용 문구 때문에 바뀌지 않는다
MORE = glob.glob(G + '/ukelab/app/*.js') + [G + '/ukelab/info.html', G + '/ukelab/404.html'] if P else []

def chars():
    t = ''
    for f in sorted(glob.glob(G + '/src/**/*.js', recursive=True)) + [G + '/src/page.html', G + '/src/tuner.html', R + '/classroom.js', R + '/qr-dock.js'] + MORE:
        if 'vendor' in f or not os.path.exists(f): continue
        s = open(f, encoding='utf-8').read(); s = s if P else re.sub(r'(?ms)^[ \t]*//#public.*?^[ \t]*//#end', '', s); s = re.sub(r'/\*.*?\*/|<!--.*?-->', '', s, flags=re.S); t += re.sub(r'(?m)^\s*//.*$|\s//\s.*$', '', s)
    return set(c for c in t if ord(c) >= 32) | set(map(chr, range(32, 127))) | set('·…–‘’“”×〈〉')

def main():
    need = chars(); p = OUT + '/chars.txt'; have = set(open(p, encoding='utf-8').read()) if os.path.exists(p) else set()
    if '--check' in sys.argv:
        miss = ''.join(sorted(need - have)); print('빠진 글자: ' + miss if miss else f'빠진 글자 없음 ({len(need)}자)'); sys.exit(1 if miss else 0)
    from fontTools import ttLib, subset
    from fontTools.varLib import instancer
    from urllib.request import urlopen
    os.makedirs(CACHE, exist_ok=True); os.makedirs(OUT, exist_ok=True)
    for out, url, fam in JOBS:
        src = f'{CACHE}/{out}.ttf'
        if not os.path.exists(src): open(src, 'wb').write(urlopen(url, timeout=60).read())
        f = ttLib.TTFont(src)
        o = subset.Options(); o.hinting = False; o.layout_features = ['kern', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum', 'liga', 'calt']; o.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]; o.notdef_outline = True
        s = subset.Subsetter(o); s.populate(unicodes=[0x266d, 0x266f] if out == 'sign' else [ord(c) for c in need]); s.subset(f)
        if 'fvar' in f: b = io.BytesIO(); f.save(b); b.seek(0); f = instancer.instantiateVariableFont(ttLib.TTFont(b), {'wght': (400, 900 if out == 'sign' else 800)})
        for n in f['name'].names:                    # 고친 글꼴에는 원래 이름을 쓰지 않는다(SIL OFL의 예약된 이름 규칙)
            if n.nameID in (1, 3, 4): n.string = fam
            elif n.nameID == 6: n.string = fam.replace(' ', '')
        f.flavor = 'woff2'; f.save(f'{OUT}/{out}.woff2'); print(out, os.path.getsize(f'{OUT}/{out}.woff2') // 1024, 'KB')
    open(p, 'w', encoding='utf-8', newline='').write(''.join(sorted(need)))
main()
