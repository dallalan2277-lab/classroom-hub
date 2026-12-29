# 글, 이름표, 안내 말, 단추, 거는 자리가 서로 겹치거나 화면 밖으로 나가는지 재요(시안 가): python fit.py [그림 폴더] [너비x높이 ...]
import sys, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); OUT = sys.argv[1] if len(sys.argv) > 1 else ''; SZ = [tuple(map(int, s.split('x'))) for s in sys.argv[2:]] or [(360, 640), (390, 844), (768, 1024), (820, 1180), (1024, 768), (1366, 768), (844, 390), (1920, 1080)]
JS = '''()=>{const out=[],R=[],add=(n,r)=>{if(r.width>1&&r.height>1)R.push([n,r.left,r.top,r.right,r.bottom])};for(const p of document.querySelectorAll('#say p')){const g=document.createRange();g.selectNodeContents(p);for(const r of g.getClientRects())add('글',r)}
for(const e of document.querySelectorAll('#lb span'))if(+e.style.opacity>.05)add('이름표 '+e.textContent,e.getBoundingClientRect());const t=document.querySelector('#tip');if(+t.style.opacity)add('안내 '+t.textContent,t.getBoundingClientRect());
for(const e of document.querySelectorAll('button'))if(getComputedStyle(e).visibility!=='hidden')add('단추 '+e.textContent,e.getBoundingClientRect());if(lab.G.i===1)for(const k of 'rlf'){const a=lab.hook(k);add('자리 '+k,{left:a[0]-9,right:a[0]+9,top:a[1]-9,bottom:a[1]+9,width:18,height:18})}if(lab.G.x.p&&lab.G.i===1)lab.ends().forEach((a,i)=>add('실 끝'+i,{left:a[0]-10,right:a[0]+10,top:a[1]-10,bottom:a[1]+10,width:20,height:20}));
for(const [n,l,t,r,b] of R)if(l<-1||t<-1||r>innerWidth+1||b>innerHeight+1)out.push('밖 '+n);for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],b=R[j];if(a[0]==='글'&&b[0]==='글'||a[0].startsWith('자리')&&b[0].startsWith('실')||a[0].startsWith('실')&&b[0].startsWith('자리'))continue;const x=Math.min(a[3],b[3])-Math.max(a[1],b[1]),y=Math.min(a[4],b[4])-Math.max(a[2],b[2]);if(x>1&&y>1)out.push(a[0]+' × '+b[0]+` ${x|0}x${y|0}`)}return out}'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required'])
    for W, H in SZ:
        pg = b.new_page(viewport={'width': W, 'height': H}); pg.goto('http://localhost:8778/sil/lab/score/?way=a'); pg.wait_for_function('!!window.lab'); pg.click('#act'); pg.wait_for_function('lab.G.i===0', timeout=15000); res = {}
        def look(n, js=None, ms=1300):
            if js: pg.evaluate(js)
            pg.wait_for_timeout(ms); r = pg.evaluate(JS)
            if r: res[n] = r
            if OUT: pg.screenshot(path=f'{OUT}/{W}x{H}-{n}.png')
        look('당기기'); pg.evaluate('lab.G.x.uT=1'); look('울림'); look('걸기', 'lab.go(1)')
        for i, k in enumerate('fr'): look(f'건 뒤{i}', f'lab.hang({i},"{k}")', 900)
        look('내쫓김', 'lab.hang(2,"r")', 900); look('다르게', 'lab.hang(1,"l")', 900); pg.click('#act'); look('바흐처럼'); look('모두', 'lab.go(2)'); look('끝', 'lab.go(3)'); look('금빛', 'lab.go(4)', 1700); print(f'{W}x{H}', json.dumps(res, ensure_ascii=False) if res else '겹침 없음'); pg.close()
    b.close()
