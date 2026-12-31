# 글자와 그 뒤의 밝기 대비를 화면에서 재요. python contrast.py a|b|board 너비 높이 [학생]  (4.5보다 낮은 글만 적어요)
# 글자만 투명하게 하고(그늘은 그대로) 찍어, 글줄 뒤에서 밝은 쪽 5%의 밝기와 견줘요
import sys, os, io, warnings; warnings.simplefilter("ignore")
from PIL import Image
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); A = sys.argv; HAND, W, H = A[1], int(A[2]), int(A[3]); WHO = A[4] if len(A) > 4 else 'all'; U = os.environ.get('SIL_URL', 'http://localhost:8940/sil/lab/weaving/'); low = []; seen = [99]
R = '''()=>{const o=[];for(const e of document.querySelectorAll('#say *,#menu *,#tip,#lb span,#num span,button,legend')){if(!e.checkVisibility({opacityProperty:true,visibilityProperty:true})||e.closest('.vh'))continue;const s=getComputedStyle(e);if(+s.opacity<.9)continue;for(const n of e.childNodes)if(n.nodeType==3&&n.data.trim()){const r=document.createRange();r.selectNodeContents(n);for(const b of r.getClientRects())if(b.width>3&&b.height>3)o.push([n.data.trim().slice(0,16),s.color,b.left,b.top,b.right,b.bottom])}}return o}'''
X = '''()=>{const v=e=>e&&e.checkVisibility()&&+getComputedStyle(e).opacity>.5,b=(e)=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()},A=[...document.querySelectorAll('#tip,#lb span')].filter(e=>v(e)&&e.textContent),B=[...document.querySelectorAll('#say p,nav button,header button,#pad button')].filter(v),o=[];for(const e of A)for(const f of B){const p=b(e),q=f.tagName=='P'?b(f):f.getBoundingClientRect();if(p.left<q.right-1&&p.right>q.left+1&&p.top<q.bottom-1&&p.bottom>q.top+1)o.push(e.textContent+' × '+f.textContent.slice(0,14))}return o}'''
f = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
lum = lambda c: .2126 * f(c[0] / 255) + .7152 * f(c[1] / 255) + .0722 * f(c[2] / 255)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio']); g = b.new_page(viewport={'width': W, 'height': H}); g.goto(U + f'?who={WHO}'); g.wait_for_function('window.lab&&!document.querySelector("#menu").hidden')
    def look(where):
        g.wait_for_timeout(750); L = g.evaluate(R); low.extend(f'{where} 겹침 {t}' for t in g.evaluate(X)); s = g.add_style_tag(content='*{color:transparent!important;transition:none!important}'); im = Image.open(io.BytesIO(g.screenshot())).convert('RGB'); s.evaluate('e=>e.remove()')
        for t, c, x0, y0, x1, y1 in L:
            box = (max(0, int(x0)), max(0, int(y0)), min(W, int(x1)), min(H, int(y1)))
            if box[2] - box[0] < 3 or box[3] - box[1] < 3: continue
            v = sorted(lum(q) for q in im.crop(box).getdata()); a = lum([float(z) for z in c[c.index('(') + 1:-1].split(',')[:3]]); z = v[int(len(v) * (.95 if a > .3 else .05))]; k = (max(a, z) + .05) / (min(a, z) + .05); seen.append(k)
            if k < 4.5: low.append(f'{where} "{t}" {k:.1f}')
    ready = lambda: g.wait_for_function('(lab.G.btn||lab.G.x.last)&&!lab.G.auto&&performance.now()-lab.G.t0>520', timeout=15000)
    look('처음 화면'); g.click('#toboard' if HAND == 'board' else f'[data-hand={HAND}]'); g.wait_for_function('lab.G.i>=0'); g.wait_for_timeout(700)
    if HAND == 'board':
        g.wait_for_timeout(1500); look('빈 칠판')
        for _ in range(8): g.click('#ex'); g.wait_for_timeout(1350)
        look('여덟 모둠'); g.click('#act'); g.wait_for_timeout(6000); look('카논'); g.click('#sub'); g.wait_for_timeout(900); look('끝')
    else:
        look('첫 실'); ready(); g.click('#act'); g.wait_for_function('["weave","turn"].includes(lab.id)', timeout=9000); look('빈 틀')
        for k in range(5): ready(); g.click('#act'); g.wait_for_timeout(500); g.wait_for_function('lab.id!="weave"&&lab.id!="turn"||(lab.G.btn&&!lab.G.auto)', timeout=15000); look(f'{k + 1}번째')
        for n in ('조이기', '내 천', '우리 반', '윗줄', '한 가닥', '끝'):
            if n != '끝': ready(); g.click('#act'); g.wait_for_timeout(1500); look(n + ' 뒤')
    b.close()
print(f'{HAND} {W}x{H} {WHO}: 가장 낮은 대비 {min(seen):.1f}, 잰 글줄 {len(seen) - 1}', '모두 4.5 이상' if not low else '낮음: ' + '; '.join(dict.fromkeys(low)))
