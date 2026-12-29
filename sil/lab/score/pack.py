# 밖에서 볼 비공개 링크에 올릴 묶음을 만들어요: python pack.py 폴더. 소리 주소만 바꾸고 나머지는 그대로예요.
import sys, os, shutil
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..', '..'); O = sys.argv[1]
for d in ('a', 'f'): os.makedirs(os.path.join(O, d), exist_ok=True)
for f in ('main.js', 'scene.js', 'world.js', 'shapes.js', 'score.js', 'band.js', 'loom.js', 'gl.js', 'sound.js', 'style.css', 'f/score.woff2', *('a/' + x for x in ('o8.json', 'o8.mp3', 'of.json', 'of.mp3', 'o4.json', 'o4.mp3', 'va.mp3', 'vb.mp3'))): shutil.copy(os.path.join(H, f), os.path.join(O, f))
for a in ('a/hf.json', 'a/hf.mp3'): shutil.copy(os.path.join(R, a), os.path.join(O, a))
t = '<title>건너간 악보 손짓 시안</title>'; h = open(os.path.join(H, 'index.html'), encoding='utf-8').read(); assert t in h and '<script type="module"' in h
h = h.replace(t, t + '\n<meta name="claude:search" content="실로 지은 바이올린들과 바로크 오르간을 손으로 잇는 인터랙티브 시안 두 가지. 비발디의 두 바이올린 협주곡(RV 522)을 바흐가 오르간 한 대로 옮긴 곡(BWV 593)을 다룬다. 시안 가는 바이올린 세 가닥을 오르간의 오른손, 왼손, 발에 옮겨 건다. 시안 나는 실을 몸 쪽으로 거듭 당겨 악보를 따라 건너가 오르간을 깨우고, 같은 마디를 두 악기 사이에서 주고받는다. 어두운 바탕에 상아색, 금색, 주홍색 실.">').replace('<script type="module"', '<script>window.SIL_BASE="./"</script>\n<script type="module"')
open(os.path.join(O, 'index.html'), 'w', encoding='utf-8', newline='\n').write(h)
