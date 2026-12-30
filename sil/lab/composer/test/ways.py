# 손짓 말고 다른 길로도 끝까지 가는지: python ways.py <keys|tap|click|calm|flat|mute|touch|early> ... (여럿이면 차례로)
import sys,os,json
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
URL=os.environ.get('LAB_URL','http://127.0.0.1:8782/sil/lab/composer/'); out=os.environ.get('SHOTS')
TXT='''()=>{const t=lab.talk;return t.way==='fan'?[...document.querySelectorAll('#tale p')].map(e=>e.textContent):[...document.querySelectorAll('.ln')].map(e=>e.textContent+(getComputedStyle(e).opacity<.99?'(흐림)':''))}'''
def run(b,k,way,song):
    c=b.new_context(viewport={'width':1180,'height':820} if k!='touch' else {'width':820,'height':1180},reduced_motion='reduce' if k=='calm' else 'no-preference',has_touch=k=='touch'); pg=c.new_page(); err=[]; pg.on('console',lambda m: err.append(m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e: err.append('page: '+str(e)))
    if k=='mute': pg.route('**/a/*',lambda r: r.abort())
    pg.goto(f'{URL}?way={way}&song={song}'+('&flat' if k=='flat' else '')); pg.wait_for_function('window.lab&&lab.talk.ready',timeout=15000); pg.wait_for_timeout(400); ph=lambda x: pg.wait_for_function(f'lab.G.ph==="{x}"',timeout=12000)
    def go():
        if k in('keys','calm','mute'): pg.keyboard.press('Space')
        elif k=='click': pg.evaluate('document.querySelector("#btDo").click()')
        elif k=='touch': pg.tap('#btDo')
        else: pg.click('#btDo')
    if k=='early':
        x,y=pg.evaluate('[lab.K.x,lab.K.y]'); pg.mouse.move(x,y); pg.mouse.down(); pg.mouse.move(x-80,y,steps=5); pg.wait_for_timeout(300); pg.mouse.up(); pg.wait_for_timeout(1500); a=pg.evaluate('[lab.G.ph,+lab.talk.p.toFixed(2),lab.talk.said]'); print(k,way,song,'일찍 놓음',a,pg.evaluate(TXT)); c.close(); return
    go(); ph('met'); pg.wait_for_function('lab.talk.settled',timeout=12000); pg.wait_for_timeout(1300); a=pg.evaluate(TXT); f1=pg.evaluate('document.activeElement.id')
    if out: pg.screenshot(path=f'{out}/{k}-{way}-{song}-met.png')
    go(); ph('act'); pg.wait_for_timeout(500); go(); ph('out'); pg.wait_for_function('lab.talk.settled',timeout=12000); pg.wait_for_timeout(1300); z=pg.evaluate(TXT); live=pg.evaluate('document.querySelector("#live").textContent')
    if out: pg.screenshot(path=f'{out}/{k}-{way}-{song}-out.png')
    go(); ph('gate'); print(k,way,song,'통과' if len(a)==(2 if way=='fan' else 7) and len(z)==(1 if way=='fan' else 3) and not any('흐림' in x for x in a+z) and live else '실패',len(a),len(z),'초점',f1,'읽기',live[:14],'오류',err); c.close()
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--autoplay-policy=no-user-gesture-required','--mute-audio'])
    for k in sys.argv[1:]:
        for way,song in (('fan','air'),('near','dido')): run(b,k,way,song)
    b.close()
