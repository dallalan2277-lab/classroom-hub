# 시안을 크롬으로 만져 보는 시험의 공통 부분. 저장소(워크트리) 맨 위 폴더를 8772번으로 띄운 뒤, 이 폴더에서:
#   python hold.py wall | yarn        붙들기 동작과 기록, 장치 수, 오류
#   python memory.py wall 10          열 번 오간 뒤 늘어난 기억
#   python keys.py                    자판, 단추, 방법 바꾸기, 움직임 줄이기
#   python slow.py wall               계산을 여섯 배 느리게 한 흉내
#   python breaks.py                  손짓이 끊기거나 소리가 멈출 때, 작은 화면, 화면 읽기 도구
# 창은 띄우지 않아요. 보면서 하려면 환경 변수 SHOW=1, 다른 주소는 SEAM_URL
import sys,time,json,os
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
ARGS=['--autoplay-policy=no-user-gesture-required','--mute-audio','--disable-backgrounding-occluded-windows','--disable-features=CalculateNativeWinOcclusion','--js-flags=--expose-gc','--enable-precise-memory-info']
INIT='''(()=>{window.__born=Math.random();const C={ac:0,gl:0,buf:0,vao:0,tex:0,prog:0};window.__C=C;
for(const k of ['AudioContext','webkitAudioContext']){const O=window[k];if(!O)continue;window[k]=new Proxy(O,{construct(t,a){C.ac++;return new t(...a)}})}
const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){const r=g.call(this,t,...a);if(r&&/webgl/.test(t)&&!this.__s){this.__s=1;C.gl++}return r};
const P=WebGL2RenderingContext.prototype;for(const [m,k,d] of [['createBuffer','buf',1],['deleteBuffer','buf',-1],['createVertexArray','vao',1],['deleteVertexArray','vao',-1],['createTexture','tex',1],['deleteTexture','tex',-1],['createProgram','prog',1]]){const o=P[m];P[m]=function(...a){if(d>0||a[0])C[k]+=d;return o.apply(this,a)}}})()'''
URL=os.environ.get('SEAM_URL','http://localhost:8772/sil/lab/seam/')
def open_page(p,W=1180,H=820,q='',dpr=1,args=[],**kw):
    b=p.chromium.launch(channel='chrome',headless=not os.environ.get('SHOW'),args=ARGS+args); c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=dpr,**kw); c.add_init_script(INIT); pg=c.new_page(); err=[]
    pg.on('console',lambda m: err.append(m.type+': '+m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e: err.append('page: '+str(e)))
    pg.goto(URL+q); pg.wait_for_function('window.seam&&seam.G.ph==="show"',timeout=20000); return b,c,pg,err
ph=lambda pg,x,t=16000: pg.wait_for_function(f'seam.G.ph==="{x}"',timeout=t)
def sit(pg): pg.wait_for_timeout(300); pg.click('#btDo'); ph(pg,'gate'); pg.wait_for_timeout(450)
def pull(pg,W,H,f=1.0,steps=14,ms=22,release=True):
    x,y=pg.evaluate('[seam.H.x,seam.H.y]'); s=min(W,H*1.1)*.34; pg.mouse.move(x,y); pg.mouse.down()
    for i in range(steps): pg.mouse.move(x+s*f*(i+1)/steps*.97,y+s*f*(i+1)/steps*.22); pg.wait_for_timeout(ms)
    pg.wait_for_timeout(160)
    if release: pg.mouse.up()
def hold(pg,W,H,raw):
    pg.mouse.move(W*.5,H*.62); pg.mouse.down(); pg.wait_for_function(f'seam.A.seq&&seam.A.seq.run&&seam.A.seq.raw>{raw}',timeout=25000); pg.mouse.up()
