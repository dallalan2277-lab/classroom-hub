# 밖에서 볼 비공개 링크에 올릴 묶음을 만들어요: python pack.py 폴더. 소리 주소만 바꾸고 나머지는 그대로예요.
import sys, os, shutil
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..', '..'); O = sys.argv[1]; rd = lambda p: open(os.path.join(H, p), encoding='utf-8').read()
for d in ('a', 'f'): os.makedirs(os.path.join(O, d), exist_ok=True)
for f in ('main.js', 'scene.js', 'theater.js', 'shell.js', 'loom.js', 'gl.js', 'sound.js', 'noise.js', 'style.css', 'f/stage.woff2'): shutil.copy(os.path.join(H, f), os.path.join(O, f))
for a, b in (('a/hf.json', 'a/hf.json'), ('a/hf.mp3', 'a/hf.mp3')): shutil.copy(os.path.join(R, a), os.path.join(O, b))
t = '<title>무대를 바꾸는 줄 손짓 시안</title>'; h = rd('index.html'); assert t in h and '<script type="module"' in h
h = h.replace(t, t + '\n<meta name="claude:search" content="실로 지은 바로크 극장의 무대를 손으로 바꿔 보는 인터랙티브 시안. 양옆 그림판을 한 장씩 밀어 본 뒤 줄을 모두 굴대에 걸고 돌을 놓아 한꺼번에 바꾼다. 마지막 손짓 뒤에는 밀려난 궁전의 실이 무대를 감싸는 껍질이 되고, 안쪽(층층이 쌓인 칸막이 객석), 바깥(물결치는 겉모습), 없이를 골라 견줄 수 있다. 어두운 바탕에 금빛 실, 붉은 막, 밤바다의 돛단배. 바로크 오페라 무대 장치, 장면 전환 체험.">').replace('<script type="module"', '<script>window.SIL_BASE="./"</script>\n<script type="module"')
open(os.path.join(O, 'index.html'), 'w', encoding='utf-8', newline='\n').write(h)
