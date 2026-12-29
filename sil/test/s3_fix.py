"""[S3] S2 비평에서 '꼭 고칠 것' 여섯과, 원본에도 있던 흠 일곱이 고쳐졌는지 크롬에서 다시 만들어 봐요.

  python sil/test/serve.py 8781            (먼저 켜 두기. 기록은 보내지 않아요: ?teacher)
  python sil/test/s3_fix.py                모두. 고른 것만: python sil/test/s3_fix.py stay lost
"""
import sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
import s3

BASE = 'http://localhost:8781'
STUCK = "{const P=window.AudioContext.prototype;Object.defineProperty(P,'state',{get(){return 'suspended'}});Object.defineProperty(P,'currentTime',{get(){return 0}});P.resume=()=>new Promise(()=>{});Object.defineProperty(P,'onstatechange',{set(){},get(){return null}})}"
WAKE = "{const H=HTMLCanvasElement.prototype.getContext;window.__c=[];HTMLCanvasElement.prototype.getContext=function(t,...a){const g=H.call(this,t,...a);if(g&&/^webgl/.test(t)&&!__c.includes(g))__c.push(g);return g}}"

class T(s3.Pupil):
    def __init__(self, play, mode='mouse', size=(1180, 820), init=None):
        s3.Pupil.__init__(self, play, BASE, '', mode, size); self.url = BASE + '/sil/?teacher'
        if init: self.g.add_init_script(init)
    def act(self, h): self.open(h); self.until("sil.lesson.ph==='act'", 15, '활동'); time.sleep(.7)
    def held(self, beat=4.4): self.grab(); self.until(f"sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>={beat}", 20, '붙들기')
    def eq(self, a, b, what): assert a == b, f'{what}: {a!r} != {b!r}'

def stay(p):
    "1. 끝까지 당긴 채 손을 떼지 않으면 들어가지 않고, 떼면 들어간다"
    p.open('air'); p.until("sil.st.mode==='pull'"); time.sleep(.5); q = p.js("({x:sil.hand.x,y:sil.hand.y,p:sil.path()})"); p.finger('down', q['x'], q['y'])
    for i in range(1, 21): p.finger('move', q['x'] + q['p']['dx'] * i / 20, q['y'] + q['p']['dy'] * i / 20); time.sleep(.02)
    time.sleep(3.2); p.eq(p.js('sil.lesson.ph'), 'gate', '3초 넘게 당긴 채'); p.finger('up'); p.until("sil.lesson.ph==='act'", 8, '떼면 들어감')
def lost(p):
    "2. 그림 장치가 끊겼다 돌아와도 고르던 화면이 그대로 남는다(고르기, 붙드는 중)"
    p.act('air/0'); p.held(); p.drop(); p.h2('왜일까요'); time.sleep(.6); p.opt('소리가 점점'); a = p.js("[document.querySelector('#lsay').innerText,[...document.querySelectorAll('#play .opt')].map(b=>b.className+b.innerText).join()]")
    p.js("(window.__x=__c.map(g=>g.getExtension('WEBGL_lose_context'))).forEach(x=>x&&x.loseContext())"); time.sleep(.5); p.js("__x.forEach(x=>x&&x.restoreContext())"); time.sleep(1.6)
    p.eq(p.js("[document.querySelector('#lsay').innerText,[...document.querySelectorAll('#play .opt')].map(b=>b.className+b.innerText).join()]"), a, '글과 보기'); p.eq(p.js('[sil.st.mode,sil.lesson.ph]'), ['act', 'act'], '활동 안')
    p.opt('보이지 않는'); p.h2('파♯ 하나'); time.sleep(2); px = p.js("(()=>{const A=sil.app;return !!(A.L.cv&&A.L.P)})()"); assert px, '그림이 다시 그려지지 않음'
def never(p):
    "2-1. 그림 장치가 끝내 안 돌아오면 평면 그림으로 이어 간다"
    p.act('air/0'); p.held(); p.drop(); p.h2('왜일까요'); time.sleep(.6); p.js("__c.forEach(g=>{const x=g.getExtension('WEBGL_lose_context');x&&x.loseContext()})"); time.sleep(3.8); p.opt('보이지 않는'); p.h2('파♯ 하나'); time.sleep(1); p.do('다음'); p.h2('반대쪽 끝을 잡아요'); assert p.js("!document.querySelector('#cv2').hidden"), '평면 그림이 안 켜짐'
def capture(p):
    "3. 붙드는 중에 기기가 손가락을 빼앗아 가도(lostpointercapture) 굳지 않는다"
    p.act('air/0'); p.held(1.5); p.js("(()=>{const h=document.querySelector('#hit');for(let i=0;i<40;i++)if(h.hasPointerCapture(i))h.releasePointerCapture(i)})()"); p.finger('move', p.at[0] + 2, p.at[1]); time.sleep(.5); assert not p.js("sil.app.scene.held"), '놓이지 않음'; p.finger('up'); time.sleep(.6); p.held(4.4); p.drop(); p.h2('왜일까요')
def mute(p):
    "4. 소리 장치가 끝내 안 켜지면 알리는 말과 두 단추가 나오고, '소리 없이 하기'로 끝까지 할 수 있다"
    p.act('air/0'); p.grab(); p.until("document.querySelector('#strip').innerText.includes('소리 없이 하기')", 12, '알리는 띠'); p.drop(); time.sleep(.5); w = p.js("document.querySelector('#where').innerText"); assert '편안' not in w, w
    p.tap('#strip button:has-text("소리 없이")'); time.sleep(.8); p.held(4.4); p.drop(); p.h2('왜일까요'); p.eq(p.js("document.querySelector('#strip').innerText"), '', '띠가 사라짐')
def net(p):
    "4-1. 소리 파일을 못 받으면 '다시 해 보기'가 나오고, 다시 받은 뒤에는 '준비되지 않았어요'가 사라진다(원본의 흠 7)"
    p.g.route('**/baroque/a/**', lambda r: r.abort()); p.act('air/0'); p.grab(); p.until("document.querySelector('#strip').innerText.includes('다시 해 보기')", 15, '알리는 띠'); p.drop(); p.g.unroute('**/baroque/a/**'); time.sleep(.5); p.tap('#strip button:has-text("다시")'); time.sleep(.6)
    p.eq(p.js("document.querySelector('#strip').innerText"), '', '띠'); p.held(4.4); p.drop(); p.h2('왜일까요'); p.eq(p.js("document.querySelector('#strip').innerText"), '', '띠')
def guard(p):
    "6. 손을 놓는 순간 그 자리에 새로 나온 보기 단추가 눌리지 않는다"
    p.act('air/0'); p.held(); p.drop(); p.until("document.querySelectorAll('#play .opt[data-i]').length>2", 5); n = p.js("(()=>{const b=[...document.querySelectorAll('#play .opt[data-i]')][0];b.click();return [...document.querySelectorAll('#play .no')].length})()"); p.eq(n, 0, '나오자마자 누름'); time.sleep(.4); p.opt('소리가 점점'); p.eq(p.js("document.querySelectorAll('#play .no').length"), 1, '조금 뒤 누름')
def twice(p):
    "원본의 흠 4. 첫 붙들기에서 빠르게 두 번 누르면 음이 꺼지지 않고 남던 것"
    p.act('air/0')
    for _ in range(3): p.grab(); time.sleep(.04); p.drop(); time.sleep(.05)
    time.sleep(3); n = p.js("[...sil.app.S.live].filter(x=>!x.dead&&!x.done).length"); assert p.js("sil.app.S.level()") < .002, f'소리가 남음 {n}'
def after(p):
    "원본의 흠 2와 5. 놓은 뒤에는 '이제 놓아도 돼요'가 남지 않고, '여기서 놓았어요'가 또렷하다"
    p.act('air/0'); p.held(4.4); p.drop(); p.h2('왜일까요'); time.sleep(.5); w = p.js("document.querySelector('#where').innerText"); assert '놓아도' not in w, w; p.opt('보이지 않는'); p.h2('파♯ 하나'); time.sleep(5); r = p.js("[...document.querySelectorAll('#marks .mk')].map(m=>[m.innerText,getComputedStyle(m).opacity,getComputedStyle(m).fontSize,m.className])"); print('     이름표', r); assert all(float(x[1]) > .6 for x in r if '놓' in x[0]), r
def small(p):
    "원본의 흠 1과 6. 휴대폰에서 숫자가 붙지 않고, 돌려도 화면 안에 있다"
    p.act('air/0'); p.held(4.4); p.drop(); p.h2('왜일까요'); time.sleep(.4); p.opt('보이지 않는'); time.sleep(5.5)
    chk = "(()=>{const R=[...document.querySelectorAll('#marks .mk')].filter(m=>m.innerText&&+getComputedStyle(m).opacity>.1).map(m=>{const r=document.createRange();r.selectNodeContents(m);const b=r.getBoundingClientRect();return [m.innerText,b.left,b.top,b.right,b.bottom]});const bad=[];for(const a of R){if(a[1]<0||a[3]>innerWidth||a[2]<0||a[4]>innerHeight)bad.push('밖 '+a[0]);for(const b of R)if(a!==b&&a[1]<b[3]-1&&a[3]>b[1]+1&&a[2]<b[4]-1&&a[4]>b[2]+1)bad.push('겹침 '+a[0]+'/'+b[0])}return [R.length,bad]})()"
    a = p.js(chk); p.g.set_viewport_size({'width': 844, 'height': 390}); time.sleep(1.5); b = p.js(chk); p.g.set_viewport_size({'width': 390, 'height': 844}); time.sleep(1.5); c = p.js(chk); assert a[0] > 4 and not a[1] and not b[1] and not c[1], (a, b, c)

ALL = {'stay': (stay, {}), 'lost': (lost, {'init': WAKE}), 'never': (never, {'init': WAKE}), 'capture': (capture, {}), 'mute': (mute, {'init': STUCK}), 'net': (net, {}), 'guard': (guard, {}), 'twice': (twice, {}), 'after': (after, {}), 'small': (small, {'size': (390, 844)})}
def run(k):
    f, o = ALL[k]
    with sync_playwright() as play:
        p = T(play, **o)
        try: f(p); e = [x for x in p.errs if '활동을 받지' not in x and 'ontext' not in x]; return f'{"통과" if not e else "오류"} {k}: {f.__doc__} {e or ""}'
        except Exception as e: return f'실패 {k}: {f.__doc__}\n     {str(e)[:500]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    with ThreadPoolExecutor(3) as ex: R = list(ex.map(run, sys.argv[1:] or ALL))
    print('\n'.join(R)); sys.exit(any(not r.startswith('통과') for r in R))
