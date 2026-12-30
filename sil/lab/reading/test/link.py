# 비공개 링크에 올릴 사본을 만들어요: 바깥 폴더(sil/js, sil/a)에서 빌려 쓰는 파일까지 한 폴더에 모으고 주소를 고쳐요. py -3.12 test/link.py <만들 폴더>
import os, re, shutil, sys
C = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = os.path.abspath(os.path.join(C, '..', '..')); O = sys.argv[1]
def wr(p, s): p = os.path.join(O, p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8', newline='\n').write(s)
def cp(a, b): b = os.path.join(O, b); os.makedirs(os.path.dirname(b), exist_ok=True); shutil.copyfile(a, b)
rd = lambda p: open(p, encoding='utf-8').read(); need = set()
def js(path, to, up):
    t = rd(path); need.update(re.findall(r"'(?:\.\./)+js/([\w/]+\.js)'", t)); wr(to, re.sub(r"'(?:\.\./)+js/", f"'{up}js/", t).replace("new Sound('../../')", "new Sound('./')"))
for f in os.listdir(C):
    if f.endswith('.js'): js(f'{C}/{f}', f, './')
    elif f.endswith(('.html', '.css')): wr(f, rd(f'{C}/{f}'))
for d in ('a', 'b'): [js(f'{C}/{d}/{f}', f'{d}/{f}', '../') for f in os.listdir(f'{C}/{d}')]
for d in ('f', 'img', 'still'): [cp(f'{C}/{d}/{f}', f'{d}/{f}') for f in os.listdir(f'{C}/{d}')]
done = set()
while need - done:
    f = (need - done).pop(); done.add(f); t = rd(f'{S}/js/{f}'); wr(f'js/{f}', t); need.update(os.path.normpath(os.path.join(os.path.dirname(f), x)).replace('\\', '/') for x in re.findall(r"from '(\.[^']+)'", t))
for f in ('hf.json', 'hf.mp3'): cp(f'{S}/a/{f}', f'a/{f}')
L = [(os.path.relpath(os.path.join(d, f), O).replace('\\', '/'), os.path.getsize(os.path.join(d, f))) for d, _, fs in os.walk(O) for f in fs]
print(len(L), '파일', sum(x[1] for x in L) // 1024, 'KB'); print('\n'.join(x[0] for x in sorted(L)))
