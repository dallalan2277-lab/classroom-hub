# 느린 기기 흉내(계산만 여섯 배 느리게): 장면마다 한 장을 그리는 데 걸린 시간
from common import *
way=sys.argv[1]; W,H=1280,800
with sync_playwright() as p:
    b,c,pg,err=open_page(p,W,H,'?lite=1&way='+way); cd=c.new_cdp_session(pg); cd.send('Emulation.setCPUThrottlingRate',{'rate':6})
    pg.evaluate('''()=>{window.__F={};let l=performance.now();const f=(n)=>{const k=seam.G.ph;(__F[k]=__F[k]||[]).push(n-l);l=n;requestAnimationFrame(f)};requestAnimationFrame(f)}''')
    pg.wait_for_timeout(900); pg.click('#btDo'); ph(pg,'gate',30000); pg.wait_for_timeout(900); pull(pg,W,H); ph(pg,'act',30000); hold(pg,W,H,2.3); pg.wait_for_selector('.opt'); pg.click('.opt[data-i="2"]'); pg.wait_for_timeout(1500); pg.click('#btDo'); ph(pg,'gate',30000); pg.wait_for_timeout(400)
    print(way,pg.evaluate('''()=>Object.fromEntries(Object.entries(__F).map(([k,a])=>{a=a.slice(2).sort((x,y)=>x-y);return [k,{'장':a.length,'가운데 ms':+a[a.length>>1].toFixed(1),'느린 5% ms':+a[Math.floor(a.length*.95)].toFixed(1)}]}))'''),'선명도',pg.evaluate('seam.L.q'),err); b.close()
