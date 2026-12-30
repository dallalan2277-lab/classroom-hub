# 밖에서 볼 비공개 링크에 올릴 묶음을 만들어요: python pack.py 폴더. 링크에는 .m4a를 올릴 수 없어 소리만 .mp3 사본으로 바꿔요(ffmpeg 필요). 두 파일의 시작 자리는 어긋남이 없어요.
import sys, os, shutil, subprocess
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..', '..', '..', 'baroque', 'a'); O = sys.argv[1]
for d in ('a', 'f'): os.makedirs(os.path.join(O, d), exist_ok=True)
for f in ('main.js', 'wind.js', 'world.js', 'scene.js', 'score.js', 'loom.js', 'gl.js', 'sound.js', 'style.css', 'f/wind.woff2'): shutil.copy(os.path.join(H, f), os.path.join(O, f))
for a in ('o8', 'o4'): shutil.copy(os.path.join(R, a + '.json'), os.path.join(O, 'a', a + '.json')); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(R, a + '.m4a'), '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '160k', os.path.join(O, 'a', a + '.mp3')], check=True)
t = '<title>바람을 넣는 사람 손짓 시안</title>'; h = open(os.path.join(H, 'index.html'), encoding='utf-8').read(); assert t in h and '<script type="module"' in h
h = h.replace(t, t + '\n<meta name="claude:search" content="실로 지은 오르간과 풀무를 손으로 움직이는 인터랙티브 시안 두 가지. 시안 가는 긴 막대 둘을 번갈아 눌러 오르간에 바람을 이어 준다. 시안 나는 손잡이를 당겨 작은 종을 울리고, 바람이 오면 관을 눌러 바흐 푸가 사단조의 첫 멜로디를 연주한다. 끝에서 오르간을 돌리면 뒤에서 풀무를 밟는 사람이 보인다. 어두운 바탕에 호박색, 상아색, 연지색 실.">').replace('<script type="module"', '<script>window.SIL_BASE="./";window.SIL_EXT="mp3"</script>\n<script type="module"')
open(os.path.join(O, 'index.html'), 'w', encoding='utf-8', newline='\n').write(h)
