# 두 방법, 두 곡을 끝까지 눌러 보며 화면을 찍어요. 저장소 맨 위를 8782로 띄운 뒤: python look.py <저장할 폴더> [너비 높이] [fan|near] [air|dido] [주소에 덧붙일 말]
import sys,os,json
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
out=sys.argv[1]; W,H=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (1180,820); ways=[sys.argv[4]] if len(sys.argv)>4 else ['fan','near']; songs=[sys.argv[5]] if len(sys.argv)>5 else ['air','dido']; extra=sys.argv[6] if len(sys.argv)>6 else ''
URL=os.environ.get('LAB_URL','http://127.0.0.1:8782/sil/lab/composer/'); os.makedirs(out,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--autoplay-policy=no-user-gesture-required','--mute-audio'])
    for way in ways:
        for song in songs:
            c=b.new_context(viewport={'width':W,'height':H},reduced_motion='reduce' if 'calm' in extra else 'no-preference'); pg=c.new_page(); err=[]; pg.on('console',lambda m: err.append(m.type+': '+m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e: err.append('page: '+str(e)))
            pg.goto(f'{URL}?way={way}&song={song}&{extra}'); pg.wait_for_function('window.lab&&lab.talk.ready',timeout=15000); pg.wait_for_timeout(700);
            def shot(k):
                pg.screenshot(path=f'{out}/{way}-{song}-{W}-{k}.png')
            shot('0gate'); x,y=pg.evaluate('[lab.K.x,lab.K.y]'); s=min(W,H*1.1)*.30; pg.mouse.move(x,y); pg.mouse.down()
            for i in range(10): pg.mouse.move(x-s*.5*(i+1)/10,y+8*(i+1)/10); pg.wait_for_timeout(25)
            pg.wait_for_timeout(600); shot('1half')
            for i in range(10): pg.mouse.move(max(4,x-s*.5-s*.5*(i+1)/10),y+8+(i+1)*2); pg.wait_for_timeout(25)
            pg.wait_for_timeout(350); shot('2full'); pg.mouse.up(); pg.wait_for_function('lab.talk.settled',timeout=9000); pg.wait_for_timeout(1500); shot('3met')
            pg.click('#btDo'); pg.wait_for_function('lab.G.ph==="enter"',timeout=5000); pg.wait_for_timeout(900); shot('4enter'); pg.wait_for_function('lab.G.ph==="act"',timeout=9000); pg.wait_for_timeout(4200); shot('5act')
            pg.click('#btDo'); pg.wait_for_function('lab.G.ph==="out"&&lab.talk.settled',timeout=9000); pg.wait_for_timeout(1700); shot('6out'); pg.wait_for_timeout(2600); shot('7out'); print(way,song,W,H,json.dumps(pg.evaluate('lab.G.log')),err); pg.click('#btDo'); pg.wait_for_function('lab.G.ph==="gate"',timeout=6000); c.close()
    b.close()
