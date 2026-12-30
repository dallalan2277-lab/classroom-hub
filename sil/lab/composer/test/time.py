# 곡마다 걸리는 시간: 기계가 쓰는 시간을 재고, 글자 수로 읽는 시간을 어림해요(1분에 200자, 천천히 읽는 중학생을 넉넉히 잡은 값). python time.py <fan|near> <air|dido>
import sys; sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
way,song=sys.argv[1:3]
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--autoplay-policy=no-user-gesture-required','--mute-audio']); pg=b.new_page(viewport={'width':1180,'height':820}); pg.goto(f'http://127.0.0.1:8782/sil/lab/composer/?way={way}&song={song}'); pg.wait_for_function('window.lab&&lab.talk.ready',timeout=20000); pg.wait_for_timeout(500)
    ph=lambda x: pg.wait_for_function(f'lab.G.ph==="{x}"',timeout=15000); now=lambda: pg.evaluate('performance.now()'); done=lambda: pg.wait_for_function('lab.talk.settled&&!lab.talk.ls.some((l)=>l.f<1)',timeout=15000)
    n=pg.evaluate(f'''()=>import('./people.js').then(m=>{{const P=m.PIECES["{song}"],c=(s)=>s.replace(/\\s/g,'').length;return "{way}"==="fan"?[c(P.tell.in.join('')),c(P.tell.out)]:[c(P.say.in.flat().join('')),c(P.say.out.join(''))]}})''')
    a=now(); pg.click('#btDo'); ph('met'); done(); a=now()-a; e=now(); pg.click('#btDo'); ph('act'); e=now()-e; pg.wait_for_timeout(400); o=now(); pg.click('#btDo'); ph('out'); done(); o=now()-o; r=[x/200*60 for x in n]
    print(way,song,'나타나 두 문장이 다 나올 때까지',round(a/1000,1),'물러나고 물들기',round(e/1000,1),'나와서 한 문장까지',round(o/1000,1),'글자',n,'읽기 어림',[round(x) for x in r],'들어갈 때',round(max(a/1000,1.5+r[0])+e/1000),'나올 때',round(max(o/1000,1.5+r[1]))); b.close()
