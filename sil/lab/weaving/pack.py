# 밖에서 볼 비공개 링크에 올릴 묶음: python pack.py 폴더. 링크에는 .m4a를 올릴 수 없어 오르간 소리만 .mp3 사본으로 바꿔요(ffmpeg 필요).
import sys, os, shutil, subprocess
H = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(H, '..', '..', 'a'); B = os.path.join(H, '..', '..', '..', 'baroque', 'a'); O = sys.argv[1]
for d in ('a', 'f', 'img'): os.makedirs(os.path.join(O, d), exist_ok=True)
for f in ('main.js', 'mine.js', 'music.js', 'weave.js', 'cloth.js', 'scene.js', 'print.js', 'flat.js', 'era.js', 'loom.js', 'gl.js', 'sound.js', 'style.css', 'img/era.webp', 'f/weaving.woff2'): shutil.copy(os.path.join(H, f), os.path.join(O, f))
for f in ('hf.json', 'hf.mp3'): shutil.copy(os.path.join(S, f), os.path.join(O, 'a', f))
shutil.copy(os.path.join(B, 'o8.json'), os.path.join(O, 'a', 'o8.json')); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(B, 'o8.m4a'), '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', os.path.join(O, 'a', 'o8.mp3')], check=True)
t = '<script type="module"'; h = open(os.path.join(H, 'index.html'), encoding='utf-8').read(); assert h.count(t) == 1
h = h.replace(t, '<script>window.SIL_BASE = "./";</script>\n' + t).replace('<meta name="theme-color"', '<meta name="claude:search" content="네 시간 동안 남은 실로 천을 짜는 인터랙티브 시안 두 가지. 시안 가는 금빛 실을 세로 실 사이로 좌우로 건네고, 시안 나는 한 매듭에 묶인 실을 둥글게 돌려 푼다. 우리 반 번호를 모아 카논을 울리는 칠판 화면이 있다.">\n<meta name="theme-color"', 1)
open(os.path.join(O, 'index.html'), 'w', encoding='utf-8', newline='\n').write(h)
print(sum(os.path.getsize(os.path.join(d, f)) for d, _, F in os.walk(O) for f in F) // 1000, 'KB', sorted(os.listdir(O)))
