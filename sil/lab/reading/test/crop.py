# out/의 그림에서 캐릭터 쪽만 크게 잘라 나란히. py -3.12 crop.py a3
import sys; from pathlib import Path; from PIL import Image
O = Path(__file__).resolve().parent / 'out'; im = Image.open(O / f'{sys.argv[1]}.jpg'); w, h = im.size; W, H = w // 2, h // 2; x0 = float(sys.argv[2]) if len(sys.argv) > 2 else .44
c = [im.crop((W * (i % 2) + int(W * x0), H * (i // 2) + 30, W * (i % 2) + W, H * (i // 2) + H)) for i in range(4)]; o = Image.new('RGB', (c[0].width * 4, c[0].height)); [o.paste(k, (i * c[0].width, 0)) for i, k in enumerate(c)]; o.save(O / 'z.jpg', quality=92); print(o.size)
