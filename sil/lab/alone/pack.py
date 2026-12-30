# 밖에서 볼 비공개 링크에 올릴 묶음을 만들어요: python pack.py 폴더. 소리 주소만 바꾸고 나머지는 그대로예요.
import sys, os, shutil
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..', '..'); O = sys.argv[1]
for d in ('a', 'f'): os.makedirs(os.path.join(O, d), exist_ok=True)
for f in ('main.js', 'scene.js', 'world.js', 'shapes.js', 'shell.js', 'parts.js', 'score.js', 'band.js', 'loom.js', 'gl.js', 'sound.js', 'style.css', 'f/alone.woff2', 'f/print.webp', 'a/bb5.mp3'): shutil.copy(os.path.join(H, f), os.path.join(O, f))
for a in ('a/hf.json', 'a/hf.mp3'): shutil.copy(os.path.join(R, a), os.path.join(O, a))
t = '<title>혼자 남은 반주자 시안</title>'; h = open(os.path.join(H, 'index.html'), encoding='utf-8').read(); assert t in h and '<script type="module"' in h
h = h.replace(t, t + '\n<meta name="claude:search" content="실과 옛 판화로 지은 인터랙티브 시안. 1717년 바이마르에서 갇힌 바흐의 실을 함께 버티고, 풀려나 쾨텐으로 간 뒤, 브란덴부르크 협주곡 5번 1악장에서 매듭을 잡았다가 놓아 악기들을 떠나보낸다. 하프시코드 혼자 예순다섯 마디를 연주하는 동안 남은 실을 끝까지 잡는다. 어두운 바탕에 상아색, 금색, 주홍색, 쑥색 실과 종이색 판화.">').replace('<script type="module"', '<script>window.SIL_BASE="./"</script>\n<script type="module"')
open(os.path.join(O, 'index.html'), 'w', encoding='utf-8', newline='\n').write(h)
