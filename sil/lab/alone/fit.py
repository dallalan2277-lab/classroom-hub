# 글, 이름표, 안내 말, 단추, 매듭이 서로 겹치거나 화면 밖으로 나가는지, 글자와 바로 뒤 그림의 밝기 차이(4.5 이상)가 되는지 재요: python fit.py a|b [그림 폴더] [너비x높이 ...]
import sys, json, io
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); way = sys.argv[1]; OUT = sys.argv[2] if len(sys.argv) > 2 else ''; SZ = [tuple(map(int, s.split('x'))) for s in sys.argv[3:]] or [(360, 640), (390, 844), (768, 1024), (820, 1180), (1024, 768), (1180, 820), (1366, 768), (844, 390), (1920, 1080)]
JS = '''()=>{const out=[],R=[],add=(n,r)=>{if(r.width>1&&r.height>1)R.push([n,r.left,r.top,r.right,r.bottom])};for(const p of document.querySelectorAll('#say p')){const g=document.createRange();g.selectNodeContents(p);for(const r of g.getClientRects())add('글',r)}
for(const e of document.querySelectorAll('#lb span'))if(+e.style.opacity>.05)add('이름표 '+e.textContent,e.getBoundingClientRect());const t=document.querySelector('#tip');if(+t.style.opacity)add('안내 '+t.textContent,t.getBoundingClientRect());
for(const e of document.querySelectorAll('button'))if(getComputedStyle(e).visibility!=='hidden')add('단추 '+e.textContent,e.getBoundingClientRect());if(lab.G.ga>.5){const a=lab.knot();add('매듭',{left:a[0]-13,right:a[0]+13,top:a[1]-13,bottom:a[1]+13,width:26,height:26})}
for(const [n,l,t,r,b] of R)if(l<-1||t<-1||r>innerWidth+1||b>innerHeight+1)out.push('밖 '+n);for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],b=R[j];if(a[0]==='글'&&b[0]==='글')continue;const x=Math.min(a[3],b[3])-Math.max(a[1],b[1]),y=Math.min(a[4],b[4])-Math.max(a[2],b[2]);if(x>1&&y>1)out.push(a[0]+' × '+b[0]+` ${x|0}x${y|0}`)}return out}'''
TX = '''()=>{const o=[],add=(n,e,r)=>{const c=getComputedStyle(e);if(r.width>1&&r.height>1)o.push([n,r.left,r.top,r.right,r.bottom,c.color])};for(const p of document.querySelectorAll('#say p')){const g=document.createRange();g.selectNodeContents(p);for(const r of g.getClientRects())add('글',p,r)}for(const e of document.querySelectorAll('#lb span'))if(+e.style.opacity>.9)add('이름표 '+e.textContent,e,e.getBoundingClientRect());const t=document.querySelector('#tip');if(+t.style.opacity)add('안내',t,t.getBoundingClientRect());for(const e of document.querySelectorAll('button'))if(getComputedStyle(e).visibility!=='hidden'){const g=document.createRange();g.selectNodeContents(e);for(const r of g.getClientRects())add('단추 '+e.textContent,e,r)}return o}'''
lin = lambda v: np.where(v <= .03928, v / 12.92, ((v + .055) / 1.055) ** 2.4); lum = lambda a: lin(a[..., 0] / 255) * .2126 + lin(a[..., 1] / 255) * .7152 + lin(a[..., 2] / 255) * .0722
def contrast(pg): # 글자만 감추고(그림자는 남김) 뒤의 그림을 찍어, 글자 자리에서 가장 불리한 5% 밝기와 견줘요
    tx = pg.evaluate(TX); st = pg.add_style_tag(content='*{color:transparent!important;transition:none!important}'); im = lum(np.asarray(Image.open(io.BytesIO(pg.screenshot())).convert('RGB')).astype(float)); st.evaluate('e=>e.remove()'); bad = []; lo = 99
    for n, l, t, r, b, c in tx:
        a = im[max(0, int(t)):int(b), max(0, int(l)):int(r)]; f = float(lum(np.array([float(v) for v in c[c.index('(') + 1:-1].split(',')[:3]])))
        if a.size: k = [(max(f, q) + .05) / (min(f, q) + .05) for q in (np.percentile(a, 5), np.percentile(a, 95))]; lo = min(lo, *k); bad += [f'흐림 {n} {min(k):.1f}'] if min(k) < 4.5 else []
    return bad, lo
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required'])
    cr = b.new_browser_cdp_session(); cr.on('Target.targetCrashed', lambda e: print('창이 꺼짐', e.get('status'), e.get('errorCode'), hex(e.get('errorCode', 0) & 0xffffffff), flush=True)); cr.send('Target.setDiscoverTargets', {'discover': True})
    for W, H in SZ:
        pg = b.new_page(viewport={'width': W, 'height': H}); pg.goto(f'http://localhost:8790/sil/lab/alone/?way={way}'); pg.wait_for_function('!!window.lab', timeout=15000); pg.wait_for_timeout(300); res = {}; low = [99]
        def look(n, ms=1000):
            pg.wait_for_timeout(ms); r = pg.evaluate(JS); bad, lo = contrast(pg); r += bad; low[0] = min(low[0], lo)
            if r: res[n] = r
            if OUT: pg.screenshot(path=f'{OUT}/{W}x{H}-{n}.png')
        look('0시작', 500); pg.click('#act'); pg.wait_for_function('lab.G.i>=1', timeout=12000); look('1처음', 1500)
        down = lambda: pg.keyboard.down(' '); up = lambda: pg.keyboard.up(' ')
        skip = lambda t: pg.evaluate(f'(t=>{{lab.band.play([[t,t+4]],{{loop:true}})}})({t})')
        if way == 'a':
            down(); look('2잡음', 2800); up(); pg.wait_for_function('lab.id==="low"', timeout=9000); skip(10.7); look('3떠남', 900); skip(20.4); look('4다시', 2300); down(); look('5다시잡음', 700); up(); pg.wait_for_function('lab.id==="solo"', timeout=9000); skip(38.5); pg.wait_for_function('lab.G.x.b', timeout=9000); look('6혼자', 900); down(); wait = pg.wait_for_timeout; wait(200); up(); skip(67.7); pg.wait_for_function('lab.id==="back"', timeout=9000); look('7돌아옴', 3200)
        else:
            down(); look('2버팀', 1200); up(); pg.evaluate('lab.G.x.f=25.5'); down(); look('3풀림', 900); up(); pg.wait_for_function('lab.id==="keep"', timeout=9000); look('4하프', 1200); down(); look('5연주', 900); skip(11); look('6낮은둘', 900); skip(39.6); look('7혼자', 4200); up(); look('8놓침', 700); down(); skip(68); look('9돌아옴', 3000); up()
        pg.evaluate('lab.go(lab.steps.findIndex(s=>s.id==="end"))'); look('끝', 3200); pg.click('#act'); look('금빛', 1300); print(f'{W}x{H}', json.dumps(res, ensure_ascii=False) if res else '겹침 없음', '가장 낮은 밝기 차이', round(low[0], 1), flush=True); pg.close()
    b.close()
