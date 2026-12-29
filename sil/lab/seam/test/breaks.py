# 손짓이 끊기거나 소리가 멈출 때, 작은 화면, 화면 읽기 도구. 항목마다 참이어야 통과
from common import *
from concurrent.futures import ThreadPoolExecutor
def enter(pg,W,H): sit(pg); pull(pg,W,H); ph(pg,'act'); pg.wait_for_timeout(300)
def answer(pg,W,H,raw=2.4): hold(pg,W,H,raw); pg.wait_for_selector('.opt'); pg.wait_for_timeout(200)
LONG='[...seam.S.live].length'
def sound(p,R,err):
    W,H=1180,820; b,c,pg,e=open_page(p,W,H); err+=e
    pg.evaluate('''()=>{window.__N=[];const o=seam.S.play;seam.S.play=function(id,m,a){__N.push([seam.G.ph,m]);return o.call(this,id,m,a)}}''')
    pg.wait_for_timeout(800); pg.click('#btDo'); pg.wait_for_timeout(1500); R['처음 앉을 때도 내려가는 소리가 난다']=pg.evaluate("__N.filter(x=>x[0]==='sit').length")==6
    ph(pg,'gate'); pg.wait_for_timeout(450); pull(pg,W,H); ph(pg,'enter'); pg.wait_for_timeout(400); R['들어갈 때 화음이 난다']=pg.evaluate(LONG)>=5; ph(pg,'act'); pg.wait_for_timeout(2600)
    # 두 번 잇따라 누르기: 위 음은 하나만, 놓으면 조용
    pg.mouse.move(W*.5,H*.62); pg.mouse.down(); pg.wait_for_timeout(40); pg.mouse.up(); pg.wait_for_timeout(40); pg.evaluate('__N.length=0'); pg.mouse.down(); pg.wait_for_function('seam.A.seq&&seam.A.seq.run&&seam.A.seq.raw>1.2',timeout=20000); R['빠르게 두 번 눌러도 위 음은 하나']=pg.evaluate("__N.filter(x=>x[1]===78).length")==1
    # 소리 장치가 멈추면(전화) 붙들기도 끊기고, 기록하지 않아요
    pg.wait_for_function('seam.A.seq.raw>2.3',timeout=20000); pg.evaluate('seam.S.ctx.suspend()'); pg.wait_for_timeout(600); R['소리가 멈추면 끊기고 알려 준다']='잠깐 멈췄어요' in pg.inner_text('#where') and pg.evaluate('!seam.A.scene.held&&seam.A.D.found.air==null'); pg.mouse.up(); pg.wait_for_timeout(300); R['그때 고르기로 안 넘어간다']=pg.locator('.opt').count()==0
    answer(pg,W,H); R['다시 잡으면 이어진다']=True; R['놓고 나면 캔버스는 단추가 아니다']=pg.get_attribute('#gl','role')=='img'; pg.wait_for_timeout(1500); R['놓은 뒤 남는 소리 없음']=pg.evaluate(LONG)==0
    a=pg.locator('.opt[data-i="0"]').bounding_box(); pg.click('.opt[data-i="0"]'); pg.wait_for_timeout(250); pg.click('.opt[data-i="1"]'); pg.wait_for_timeout(250); q=pg.locator('.opt[data-i="0"]').bounding_box(); r=pg.locator('.opt[data-i="1"]').bounding_box()
    R['아닌 답이 제자리에 있다']=abs(q['x']-a['x'])<12 and abs(q['width']-a['width'])<12 and (abs(q['x']-r['x'])>40 or abs(q['y']-r['y'])>30); b.close()
def quick(p,R,err):
    W,H=1180,820; b,c,pg,e=open_page(p,W,H); err+=e; sit(pg)
    J='''([ms,back])=>new Promise(ok=>{const c=document.querySelector('#gl'),s=Math.min(innerWidth,innerHeight*1.1)*.34,x=seam.H.x,y=seam.H.y,f=(t,d)=>(t==='pointerdown'||t==='pointermove'?c:window).dispatchEvent(new PointerEvent(t,{pointerId:7,pointerType:'touch',clientX:x+d*s,clientY:y,bubbles:true}));f('pointerdown',0);const t0=performance.now();const g=()=>{const u=Math.min(1,(performance.now()-t0)/ms);f('pointermove',u);if(u<1)return requestAnimationFrame(g);if(!back){f('pointerup',1);return ok(seam.G.ph)}setTimeout(()=>{f('pointermove',.02);setTimeout(()=>{f('pointerup',.02);ok(seam.G.ph)},20)},500)};g()})'''
    R['빨리 끝까지 당겨도 들어간다']=pg.evaluate(J,[100,False])=='enter'
    if not R['빨리 끝까지 당겨도 들어간다']: pg.wait_for_timeout(700); pull(pg,W,H)
    ph(pg,'act'); pg.wait_for_timeout(300); pg.click('#btPrev'); ph(pg,'gate'); pg.wait_for_timeout(600); R['되돌려 놓으면 안 들어간다']=pg.evaluate(J,[300,True])=='gate'
    if R['되돌려 놓으면 안 들어간다']: pg.wait_for_timeout(700); pull(pg,W,H)
    ph(pg,'act'); pg.wait_for_timeout(300)
    f=pg.evaluate('[document.querySelector("#gl").getAttribute("role"),document.querySelector("#gl").getAttribute("aria-label")]'); R['활동에서 캔버스 이름이 바뀐다']=f[0]=='button' and f[1].startswith('실 잡기')
    pg.focus('#btPrev'); pg.keyboard.press('Enter'); ph(pg,'gate'); pg.wait_for_timeout(500); R['돌아오면 초점이 단추에']=pg.evaluate('document.activeElement.id')=='btDo'
    pg.click('#btDo',delay=40); pg.wait_for_timeout(250); pg.click('#btPrev'); pg.wait_for_timeout(300); R['당기는 중에 객석으로']=pg.evaluate("seam.G.ph==='show'&&!seam.G.held&&!document.body.classList.contains('held')")
    pg.wait_for_timeout(300); pg.evaluate('document.querySelector("#gl").click()'); ph(pg,'gate'); pg.wait_for_timeout(500); R['캔버스 click만으로 앉기']=True; pg.evaluate('document.querySelector("#btDo").click()'); ph(pg,'act'); R['단추 click만으로 당기기']=True; b.close()
def small(p,R,err):
    for W,H in ((667,375),(640,360)):
        b,c,pg,e=open_page(p,W,H); err+=e; enter(pg,W,H); answer(pg,W,H,2.4); pg.click('.opt[data-i="2"]'); pg.wait_for_timeout(1200)
        x=pg.locator('#say').bounding_box(); pg.mouse.move(x['x']+x['width']*.6,x['y']+x['height']*.5); pg.mouse.wheel(0,600); pg.wait_for_timeout(500); R[f'{W}x{H} 설명 끝까지 읽힌다']=pg.evaluate('(()=>{const s=document.querySelector("#say");return s.scrollTop+s.clientHeight>=s.scrollHeight-2})()'); b.close()
def weak(p,R,err):
    b,c,pg,e=open_page(p,1180,820,'?lite=0',dpr=2); err+=e
    pg.evaluate('''()=>{window.__b=0;const o=requestAnimationFrame;(function f(){const t=performance.now();while(performance.now()-t<__b);o(f)})()}''')
    q=lambda: pg.evaluate('seam.L.q'); q0=q()
    def run(b_,ms): pg.evaluate(f'__b={b_}'); pg.evaluate(f'seam.A.stir({ms})'); pg.wait_for_timeout(ms)
    for _ in range(3): run(60,2900); run(0,1500)
    R['띄엄띄엄 느리면 그대로']=q()==q0; run(60,7000); R['객석에서도 느리면 선명도를 낮춘다']=q()<q0; b.close()
    b,c,pg,e=open_page(p,800,600,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']); R['느린 그림 장치면 처음부터 가볍게']=pg.evaluate('seam.world.lite')==True; b.close()
def turn(p,R,err):
    W,H=1180,820; b,c,pg,e=open_page(p,W,H); err+=e; enter(pg,W,H)
    pg.evaluate('document.querySelector("#gl").click()'); pg.wait_for_timeout(150); R['활동에서도 캔버스 click으로 잡힌다']=pg.evaluate('document.body.classList.contains("held")'); pg.evaluate('document.querySelector("#gl").click()'); pg.wait_for_timeout(500)
    answer(pg,W,H,9.3); R['놓고 나면 아래 안내가 지워진다']=pg.inner_text('#where')==''; pg.click('.opt[data-i="2"]'); pg.wait_for_timeout(6000)
    box='(()=>{const m=[...document.querySelectorAll(".mk")].map(x=>x.getBoundingClientRect()),s=document.querySelector("#say").getBoundingClientRect(),L=innerHeight<500?s.right:0;return m.length>9&&m.every(r=>r.left>=L-2&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight)})()'
    for w,h in ((820,1180),(667,375),(W,H)): pg.set_viewport_size({'width':w,'height':h}); pg.wait_for_timeout(1500); R[f'공개 뒤 {w}x{h}로 돌려도 숫자와 음이 보인다']=pg.evaluate(box)
    b.close()
def rest(p,R,err):
    W,H=1180,820; b,c,pg,e=open_page(p,W,H); err+=e; enter(pg,W,H); answer(pg,W,H,2.4); pg.click('.opt[data-i="2"]'); pg.wait_for_timeout(1200); pg.click('#btDo'); ph(pg,'gate'); pg.wait_for_timeout(600); pg.set_viewport_size({'width':667,'height':375}); pg.wait_for_timeout(1200)
    R['매듭이 작은 화면에서도 보인다']=pg.evaluate('(()=>{const m=document.querySelector(".mk.my");if(!m)return false;const r=m.getBoundingClientRect();return r.top>0&&r.bottom<innerHeight&&r.left>0&&r.right<innerWidth})()'); b.close()
    b,c,pg,e=open_page(p,W,H,reduced_motion='reduce'); err+=e; F=[]; at=lambda: F.append(pg.evaluate('document.activeElement.id')); pg.wait_for_timeout(600); pg.focus('#btDo'); pg.keyboard.press('Enter'); ph(pg,'gate'); pg.wait_for_timeout(500); at(); pg.keyboard.press('Enter'); ph(pg,'act'); pg.wait_for_timeout(500); at(); pg.focus('#btPrev'); pg.keyboard.press('Enter'); ph(pg,'gate'); pg.wait_for_timeout(500); at(); R[f'움직임 줄이기에서도 초점이 따라온다 {F}']=F==['btDo','say','btDo']; b.close()
    b,c,pg,e=open_page(p,W,H); pg.route('**/a/*.m4a*',lambda r: r.abort()); pg.evaluate('seam.S.rw={}'); sit(pg); m='소리를 불러오지 못했어요' in pg.inner_text('#where'); pg.unroute('**/a/*.m4a*'); pg.mouse.move(*pg.evaluate('[seam.H.x,seam.H.y]')); pg.mouse.down(); pg.wait_for_timeout(1500); pg.mouse.up(); R['소리를 다시 받으면 안내가 지워진다']=m and pg.evaluate('document.querySelector("#where").textContent')==''; b.close()
def one(f):
    R,err={},[]
    try:
        with sync_playwright() as p: f(p,R,err)
    except Exception as x: R[f.__name__+' 멈춤: '+str(x)[:300]]=False
    return R,err
if __name__=='__main__':
    names=sys.argv[1:]; F=[f for f in (sound,quick,small,turn,rest,weak) if not names or f.__name__ in names]; bad=0
    with ThreadPoolExecutor(2) as x:
        for f,(R,err) in zip(F,x.map(one,F)):
            print('##',f.__name__); [print('통과' if v else '실패',k) for k,v in R.items()]; print('오류',err[:5]); bad+=sum(not v for v in R.values())+len(err)
    print('모두 통과' if not bad else f'문제 {bad}'); sys.exit(bool(bad))
