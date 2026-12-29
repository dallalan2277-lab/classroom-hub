# 밖에서 볼 비공개 링크에 올릴 묶음을 만들어요: python pack.py 폴더. 소리 주소만 바꾸고 나머지는 그대로예요.
import sys, os, shutil
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..', '..'); O = sys.argv[1]
for d in ('a', 'f'): os.makedirs(os.path.join(O, d), exist_ok=True)
for f in ('main.js', 'scene.js', 'world.js', 'shapes.js', 'score.js', 'band.js', 'loom.js', 'gl.js', 'sound.js', 'style.css', 'f/alone.woff2', 'a/bb5.mp3'): shutil.copy(os.path.join(H, f), os.path.join(O, f))
for a in ('a/hf.json', 'a/hf.mp3'): shutil.copy(os.path.join(R, a), os.path.join(O, a))
t = '<title>혼자 남은 반주자 손짓 시안</title>'; h = open(os.path.join(H, 'index.html'), encoding='utf-8').read(); assert t in h and '<script type="module"' in h
h = h.replace(t, t + '\n<meta name="claude:search" content="실로 지은 악기 일곱을 손으로 잡고 놓는 인터랙티브 시안 두 가지. 바흐 브란덴부르크 협주곡 5번 1악장에서 다른 악기가 멈추고 하프시코드 혼자 예순다섯 마디를 연주하는 대목을 다룬다. 시안 가는 한 매듭에 묶인 실을 잡았다가 놓아 악기를 차례로 보낸다. 시안 나는 쾨텐 쪽으로 실을 당기고 끝까지 버틴다. 어두운 바탕에 상아색, 금색, 주홍색 실.">').replace('<script type="module"', '<script>window.SIL_BASE="./"</script>\n<script type="module"')
open(os.path.join(O, 'index.html'), 'w', encoding='utf-8', newline='\n').write(h)
