"""비공개 링크에 올릴 수업 화면의 사본을 만들어요. 늘 교사 모드이고 아무 기록도 보내지 않아요. 유튜브 연주는 링크에서 막혀요.

  py -3.12 sil/test/link.py <만들 빈 폴더> <mp3 폴더>
링크는 .m4a를 받지 않아서 먼저 바꿔 둬요: ffmpeg -i baroque/a/o8.m4a -q:a 4 <mp3 폴더>/o8.mp3 (baroque/a의 .m4a마다)
"""
import os, re, shutil, sys
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = os.path.dirname(S)
def rd(p): return open(p, encoding='utf-8').read()
def main(O, M):
    if os.path.exists(O) and os.listdir(O): sys.exit('빈 폴더를 주세요')
    def put(p, s): p = os.path.join(O, p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8', newline='\n').write(s)
    def swap(p, *ab):
        s = rd(os.path.join(O, p))
        for a, b in ab:
            if a not in s: sys.exit(f'{p}에 이 글자가 없어요: {a[:60]}')
            s = s.replace(a, b)
        put(p, s)
    shutil.copytree(S, O, dirs_exist_ok=True, ignore=lambda d, fs: [f for f in fs if f in ('__pycache__', 'say.py', 'font.py') or f.endswith(('.md', '.py')) or os.path.samefile(d, S) and f in ('lab', 'test')])
    c, n = re.subn(r"var HUB_URL = '[^']*'", "var HUB_URL = ''", rd(f'{R}/classroom.js')); c, m = re.subn(r"TEACHER = tq\.has\('교사'\) \|\| tq\.has\('teacher'\);", 'TEACHER = true;', c)
    if (n, m) != (1, 1): sys.exit('classroom.js를 고치지 못했어요. 이대로 올리면 안 돼요')
    put('classroom.js', c); put('qr-dock.js', rd(f'{R}/qr-dock.js'))
    swap('index.html', ('src="../classroom.js"', 'src="classroom.js"'), ('../qr-dock.js?v=1', 'qr-dock.js'), ('</title>', '</title>\n<meta name="claude:search" content="바로크 음악 수업 화면을 만져 보는 사본이에요. 팽팽한 실을 당겨 장면을 넘기고, 바흐의 에어와 퍼셀의 디도의 탄식에서는 실의 반대쪽 끝에 작곡가의 초상이 모여요. 검은 바탕에 빛나는 실로 그린 어두운 화면이에요.">')); swap('lesson/lesson.css', ('../../baroque/', '../baroque/')); swap('js/sound.js', ("`../baroque/a/${id}.${ext || 'm4a'}?v=${V}`", "`baroque/a/${id}.${ext || 'mp3'}`"))
    os.makedirs(f'{O}/baroque/a'); os.makedirs(f'{O}/baroque/fonts')
    for f in ('wanted.woff2', 'music.woff2'): shutil.copyfile(f'{R}/baroque/fonts/{f}', f'{O}/baroque/fonts/{f}')
    for f in os.listdir(f'{R}/baroque/a'):
        k, e = os.path.splitext(f)
        if e == '.json': shutil.copyfile(f'{R}/baroque/a/{f}', f'{O}/baroque/a/{f}')
        if e == '.m4a': shutil.copyfile(f'{M}/{k}.mp3', f'{O}/baroque/a/{k}.mp3')
    L = [(os.path.relpath(os.path.join(d, f), O).replace('\\', '/'), os.path.getsize(os.path.join(d, f))) for d, _, fs in os.walk(O) for f in fs]; print(len(L), '파일', sum(x[1] for x in L) // 1024, 'KB')
    for f, _ in L:
        if f.endswith(('.js', '.css', '.html')) and re.search(r"\.\./(\.\./)?(baroque|classroom|qr-dock)", rd(f'{O}/{f}')) and 'lesson.css' not in f: print('살펴보기:', f)
if __name__ == '__main__': sys.stdout.reconfigure(encoding='utf-8'); main(*sys.argv[1:3])
