"""시험에 쓸 그림 준비: 카라바조 그림을 PNG로 바꿔 out/에 둬요.  python prep.py
python prep.py stills: film.mjs로 뽑은 st0.png~st8.png를 3D가 안 되는 기기용 그림 a/f0.jpg~f8.jpg로 줄여요."""
import os,sys
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__));O=H+'/out';A=H+'/../a';os.makedirs(O,exist_ok=True)
if 'stills' in sys.argv:
    for i in range(9): Image.open(f'{O}/st{i}.png').convert('RGB').resize((1440,810),Image.LANCZOS).save(f'{A}/f{i}.jpg',quality=80,optimize=True,progressive=True)
else: Image.open(A+'/calling.jpg').convert('RGB').save(O+'/calling.png')
