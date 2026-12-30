# 화면 크기마다 글이 화면 밖으로 나가거나, 단추·서로와 겹치지 않는지. python fit.py [찍은 그림을 둘 폴더] W=390,820 처럼 너비를 골라 나눠 돌릴 수 있어요.
import sys,os; sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
JS='''()=>{const R=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)},T=[...document.querySelectorAll(lab.G.way==='fan'?'#tale p':'.ln')].map(R),B=[...document.querySelectorAll('#hud button,#top button')].map(R),hit=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3],P=[];T.forEach(t=>{if(t[0]<0||t[1]<0||t[2]>innerWidth||t[3]>innerHeight)P.push('밖 '+t);B.forEach(b=>{if(hit(t,b))P.push('단추와 겹침 '+t+' / '+b)})});const k=[lab.K.x,lab.K.y];T.forEach(t=>{if(lab.G.way==='fan'&&k[0]>t[0]&&k[0]<t[2]&&k[1]>t[1]&&k[1]<t[3])P.push('매듭과 겹침')});return [T.length,parseFloat(getComputedStyle(document.querySelector(lab.G.way==='fan'?'#tale':'#voice')).fontSize),P]}'''
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--mute-audio']); bad=0
    for W,H in [s for s in ((390,844),(820,1180),(1180,820),(1366,768),(1920,1080),(844,390),(1024,768)) if str(s[0]) in os.environ.get("W",str(s[0])).split(",")]:
        for way,song in (('fan','air'),('fan','dido'),('near','air'),('near','dido')):
            pg=b.new_page(viewport={'width':W,'height':H},reduced_motion='reduce'); pg.goto(f'http://127.0.0.1:8782/sil/lab/composer/?way={way}&song={song}'); pg.wait_for_function('window.lab&&lab.talk.ready',timeout=20000); pg.evaluate('document.querySelector("#btDo").click()'); pg.wait_for_function('lab.talk.settled',timeout=15000); pg.wait_for_timeout(250); n,fs,P=pg.evaluate(JS); bad+=len(P); print(W,H,way,song,n,f'{fs:.0f}px',P or '통과')
            if len(sys.argv)>1: pg.screenshot(path=f'{sys.argv[1]}/fit-{W}-{way}-{song}.png')
            pg.close()
    b.close(); print('문제',bad)
