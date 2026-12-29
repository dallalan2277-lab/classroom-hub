# 밖에서 볼 비공개 링크에 올릴 묶음을 만들어요: python pack.py 폴더. 소리 주소만 바꾸고 나머지는 그대로예요.
import sys, os, shutil
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..', '..'); O = sys.argv[1]
for d in ('a', 'f'): os.makedirs(os.path.join(O, d), exist_ok=True)
for f in ('main.js', 'scene.js', 'hall.js', 'shell.js', 'dance.js', 'loom.js', 'gl.js', 'sound.js', 'style.css', 'f/dance.woff2'): shutil.copy(os.path.join(H, f), os.path.join(O, f))
for a in ('a/hf.json', 'a/hf.mp3'): shutil.copy(os.path.join(R, a), os.path.join(O, a))
t = '<title>춤추는 길 손짓 시안</title>'; h = open(os.path.join(H, 'index.html'), encoding='utf-8').read(); assert t in h and '<script type="module"' in h
h = h.replace(t, t + '\n<meta name="claude:search" content="실로 지은 바로크 무도회장에서 춤을 만져 보는 인터랙티브 시안 두 가지. 시안 가는 실을 상대 쪽으로 당겨 자리를 바꾸며 내려가고, 지나온 길이 사슬 모양으로 남고, 그 둘레의 실을 밖으로 당기면 물이 흐르는 바로크 무도회장이 솟는다. 시안 나는 실을 당겼다 놓아 네 쌍을 차례로 출발시키고, 남은 모양을 옆으로 펼쳐 견준다. 어두운 바탕에 상아색과 주홍색 실, 금빛 해. 1706년 춤 악보, 콩트르당스 체험.">').replace('<script type="module"', '<script>window.SIL_BASE="./"</script>\n<script type="module"')
open(os.path.join(O, 'index.html'), 'w', encoding='utf-8', newline='\n').write(h)
