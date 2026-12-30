# 느린 기기 흉내(계산만 여섯 배 느리게): 토막마다 한 장을 그리는 데 걸린 시간. python slow.py <fan|near> <air|dido>
# 실제 태블릿이 아니에요. 그림 장치는 이 컴퓨터 것이라, 그리는 양이 많은 느린 태블릿은 따로 봐야 해요.
import sys; sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
way,song=sys.argv[1:3]
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--autoplay-policy=no-user-gesture-required','--mute-audio']+(['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if 'soft' in sys.argv else [])); c=b.new_context(viewport={'width':1180,'height':820}); pg=c.new_page(); err=[]; pg.on('pageerror',lambda e: err.append(str(e)))
    pg.goto(f'http://127.0.0.1:8782/sil/lab/composer/?lite=1&way={way}&song={song}'); pg.wait_for_function('window.lab&&lab.talk.ready',timeout=30000)
    if 'soft' not in sys.argv: c.new_cdp_session(pg).send('Emulation.setCPUThrottlingRate',{'rate':6})
    pg.evaluate('''()=>{window.__F={};let l=performance.now();const f=(n)=>{const k=lab.G.ph;(__F[k]=__F[k]||[]).push(n-l);l=n;requestAnimationFrame(f)};requestAnimationFrame(f)}''')
    ph=lambda x: pg.wait_for_function(f'lab.G.ph==="{x}"',timeout=25000)
    pg.click('#btDo'); ph('met'); pg.wait_for_function('lab.talk.settled',timeout=25000); pg.click('#btDo'); ph('act'); pg.wait_for_timeout(1200); pg.click('#btDo'); ph('out'); pg.wait_for_timeout(3500)
    r=pg.evaluate('''()=>Object.fromEntries(Object.entries(__F).map(([k,a])=>{a=a.slice(2).sort((x,y)=>x-y);return [k,[a.length,+a[a.length>>1].toFixed(1),+a[Math.floor(a.length*.95)].toFixed(1)]]}))'''); print(way,song,'[장, 가운데 ms, 느린 5% ms]',r,'화면',pg.evaluate('[document.querySelector("#gl").width]'),err); b.close()
