"""[S3] S2 비평에서 '꼭 고칠 것' 여섯과, 원본에도 있던 흠 일곱이 고쳐졌는지 크롬에서 다시 만들어 봐요.

  python sil/test/serve.py 8781            (먼저 켜 두기. 기록은 보내지 않아요: ?teacher)
  python test/mock_hub.py 8783             (later부터 focus까지는 시험용 허브로 학생처럼 들어가요)
  python sil/test/s3_fix.py                모두. 고른 것만: python sil/test/s3_fix.py stay lost
"""
import json, os, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
import s3

BASE, HUB = os.environ.get('SIL_BASE', 'http://localhost:8781'), os.environ.get('SIL_HUB', 'http://localhost:8783/')  # 다른 번호에서 돌릴 때: SIL_BASE=http://localhost:8786 SIL_HUB=http://localhost:8787/
STUCK = "{const P=window.AudioContext.prototype;Object.defineProperty(P,'state',{get(){return 'suspended'}});Object.defineProperty(P,'currentTime',{get(){return 0}});P.resume=()=>new Promise(()=>{});Object.defineProperty(P,'onstatechange',{set(){},get(){return null}})}"
WAKE = "{const H=HTMLCanvasElement.prototype.getContext;window.__c=[];HTMLCanvasElement.prototype.getContext=function(t,...a){const g=H.call(this,t,...a);if(g&&/^webgl/.test(t)&&!__c.includes(g))__c.push(g);return g}}"

class T(s3.Pupil):
    def __init__(self, play, mode='mouse', size=(1180, 820), init=None, kid=None):
        s3.Pupil.__init__(self, play, BASE, '', mode, size); self.kid = kid; self.url = BASE + '/sil/?teacher' if kid is None else f'{BASE}/sil/?hub={HUB}'
        if init: self.g.add_init_script(init)
    def act(self, h): self.g.goto('about:blank'); self.open(h); self.until("sil.lesson.ph==='act'", 15, '활동'); time.sleep(.7)
    def held(self, beat=4.4): self.grab(); self.until(f"sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>={beat}", 20, '붙들기')
    def enter(self, rec):
        "학생으로 들어가서 기록을 넣고 다시 열어요"
        self.open('air'); self.login(); self.seed(rec)
    def seed(self, rec):
        self.js(f"(async()=>{{const {{store}}=await import('/sil/lesson/ui.js');Object.assign(store.d,{json.dumps(rec)});store.save()}})()"); self.g.goto('about:blank'); self.open(); self.until("sil.all"); time.sleep(.6)
    def again(self): self.g.goto('about:blank'); self.open(); self.until("sil.all"); time.sleep(.6)
    def rec(self): return self.js("JSON.parse(localStorage.getItem('sil-v1'))")
    def say(self): return self.js("document.querySelector('#say').innerText")
    def index(self): self.tap('#btIndex'); time.sleep(.5); return self.js("Object.fromEntries([...document.querySelectorAll('#index .ib')].map(b=>[b.dataset.go,(b.querySelector('i')||{}).innerText||'']))")
    def blink(self): self.js("(window.__x=__c.map(g=>g.getExtension('WEBGL_lose_context'))).forEach(x=>x&&x.loseContext())"); time.sleep(.5); self.js("__x.forEach(x=>x&&x.restoreContext())"); time.sleep(1.4)
    def eq(self, a, b, what): assert a == b, f'{what}: {a!r} != {b!r}'

def stay(p):
    "1. 끝까지 당긴 채 손을 떼지 않으면 들어가지 않고, 떼면 들어간다"
    p.open('air'); p.until("sil.st.mode==='pull'"); time.sleep(.5); q = p.js("({x:sil.hand.x,y:sil.hand.y,p:sil.path()})"); p.finger('down', q['x'], q['y'])
    for i in range(1, 21): p.finger('move', q['x'] + q['p']['dx'] * i / 20, q['y'] + q['p']['dy'] * i / 20); time.sleep(.02)
    time.sleep(3.2); p.eq(p.js('sil.lesson.ph'), 'gate', '3초 넘게 당긴 채'); p.finger('up'); p.meet('air'); p.until("sil.lesson.ph==='act'", 8, '떼면 들어감')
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

EAR = {k: {'a': 0, 'ok': 1, 'n': 1} for k in ('home', 'who1', 'who2', 'who3')}
def later(p):
    "보내지 않고 '나중에 보내기'를 누르면 차례에 '보냈어요'가 붙지 않고, 다시 열면 제출부터 이어진다"
    p.enter({'at': ['send1', 0], 'done': {'air': 1, 'dido': 1, 'ear1': 1}, 'seen': {'air': 3, 'send1': 1}, 'ear': EAR}); assert '1차시 제출' in p.say(), p.say()
    p.act('send1/0'); p.tap('#btSkip'); p.until("sil.c.step.id==='my'&&sil.st.mode==='wait'", 15, '끝 화면'); assert '아직 선생님께 보내지 않았어요' in p.say(), p.say(); L = p.index(); assert '보냈' not in L['send1'] and '했어요' not in L['send1'], L
    p.tap('#index .x'); p.g.goto('about:blank'); p.open(); time.sleep(.8); assert '1차시 제출' in p.say(), p.say()
    p.act('send1/0'); p.do('선생님께 보내기'); p.do('이어서 하기'); p.until("sil.c.step.id==='my'&&sil.st.mode==='wait'", 15, '끝 화면'); assert '다음 시간에' in p.say(), p.say(); p.eq(p.index()['send1'], '보냈어요', '보낸 뒤 차례')
def jump(p): p.js("sil.app.pass=true;sil.app.side()"); time.sleep(.4); p.tap('#btSkip'); p.tap('#strip button:has-text("넘어가기")'); time.sleep(.5)
def skip(p):
    "'그냥 넘어가기'로 지나간 활동(채점하지 않는 에어도)은 차례에 '했어요'가 붙지 않고, 다시 열면 그 활동부터 이어진다. 다시 와서 마치면 '했어요'가 된다"
    p.enter({'at': ['air', 0], 'seen': {'air': 1}}); p.act('air/0'); jump(p); p.eq(p.js('sil.app.st'), 1, '다음 단계'); jump(p); p.do('다음'); p.until("sil.c.step.id==='bass'&&sil.st.mode==='pull'", 15, '글의 문'); time.sleep(.5); assert '물든' not in p.say(), p.say(); L = p.index(); p.eq([L['air'], p.rec()['done']], ['', {}], '에어를 건너뜀')
    p.seed({'at': ['dido', 0], 'done': {'air': 1}, 'seen': {'air': 3}, 'skip': {}}); p.act('dido/0'); jump(p); p.until("sil.c.step.id==='heart'&&sil.st.mode==='pull'", 15, '다음 문'); L = p.index(); p.eq([L['air'], L['dido']], ['했어요', ''], '차례'); p.eq(p.rec()['done'], {'air': 1}, '기록')
    p.again(); assert '버티기' in p.say(), p.say(); p.act('dido/0'); p.held(5.6); p.drop(); p.until("/^다음/.test(document.querySelector('#btDo').innerText)&&!document.querySelector('#btDo').disabled", 40, '다음'); p.do('다음'); p.bye('dido'); p.until("sil.c.step.id==='heart'&&sil.st.mode==='pull'", 15, '다음 문'); p.eq(p.index()['dido'], '했어요', '다시 마친 뒤')
def edit(p):
    "보낸 뒤에 남은 문항을 더 풀면 차례에 '다시 보내 주세요'가 붙고, 다시 열면 제출부터, 다시 보내면 '보냈어요'"
    e = {k: EAR[k] for k in ('home', 'who1', 'who2')}; p.enter({'at': ['send1', 0], 'done': {'air': 1, 'dido': 1}, 'seen': {'air': 3, 'dido': 1, 'ear1': 1, 'send1': 1}, 'ear': e}); p.act('send1/0'); p.do('선생님께 보내기'); p.do('이어서 하기'); p.until("sil.c.step.id==='my'&&sil.st.mode==='wait'", 15); p.eq(p.index()['send1'], '보냈어요', '보낸 뒤')
    p.again(); assert '귀로 확인' in p.say(), p.say(); p.seed({'ear': EAR, 'done': {'air': 1, 'dido': 1, 'ear1': 1}}); assert '1차시 제출' in p.say(), p.say(); p.eq(p.index()['send1'], '다시 보내 주세요', '고친 뒤 차례'); p.tap('#index .x')
    p.act('send1/0'); p.tap('#btDo'); p.until("sil.c.step.id==='my'&&sil.st.mode==='wait'", 15); assert '보낸 뒤에 고친' in p.say(), p.say(); p.act('send1/0'); p.tap('#btSkip'); p.do('이어서 하기'); p.until("sil.c.step.id==='my'&&sil.st.mode==='wait'", 15); assert '다음 시간에' in p.say(), p.say(); p.eq(p.index()['send1'], '보냈어요', '다시 보낸 뒤')
def wait(p):
    "답이 늦어 보내는 중에 끝 화면으로 가면 '보내는 중'이라고 하고, 답이 오면 글이 바뀐다"
    p.enter({'at': ['send1', 0], 'done': {'air': 1, 'dido': 1, 'ear1': 1}, 'seen': {'air': 3, 'send1': 1}, 'ear': EAR}); p.act('send1/0'); kept = []; p.g.route(HUB + '**', lambda r: kept.append(r)); p.do('선생님께 보내기'); p.js("sil.app.next()"); p.until("sil.c.step.id==='my'&&sil.st.mode==='wait'", 15); assert '보내는 중' in p.say(), p.say()
    [r.continue_() for r in kept]; p.g.unroute(HUB + '**'); p.until("document.querySelector('#say').innerText.includes('다음 시간에')", 10, '글이 바뀜')
def pick(p):
    "활동을 받는 동안 차례에서 두 번 고르면 나중에 고른 곳으로 가고, 기다리는 글이 보인다"
    kept = []; p.g.route('**/sil/lesson/1/gates.js*', lambda r: kept.append(r)); p.open(); p.until('sil.st'); p.g.wait_for_timeout(500); p.js("void sil.open('air')"); p.g.wait_for_timeout(700); p.eq(p.say(), '활동을 받고 있어요.', '기다리는 글'); p.js("void sil.open('dido')"); p.g.wait_for_timeout(300); [r.continue_() for r in kept]; p.until("sil.c.step.id==='dido'", 10, '나중에 고른 곳'); time.sleep(1); p.eq(p.js('sil.c.step.id'), 'dido', '그대로')
def again(p):
    "이미 한 활동을 다시 보다가 닫으면, 다시 열 때 아직 안 한 자리부터 이어진다"
    p.enter({'at': ['air', 1], 'done': {'when': 1, 'air': 1, 'bass': 1, 'ropes': 1, 'dido': 1, 'heart': 1, 'ear1': 1}, 'seen': {'air': 3, 'dido': 1, 'ear1': 1}, 'ear': EAR}); assert '1차시 제출' in p.say(), p.say()
def place(p):
    "어디서 이어 갈지를 기록 열여덟 가지로 견준다(2차시가 생겼을 때도 흉내)"
    p.open('air'); p.until('sil.all'); R = p.js("""(async()=>{const [{saved},{store},{ORDER},{sign}]=await Promise.all(['/sil/lesson/mine.js','/sil/lesson/ui.js','/sil/js/order.js','/sil/lesson/submit.js'].map(x=>import(x)));
      const keep=JSON.stringify(store.d), two=ORDER.filter(r=>r.lesson===2&&r.kind!=='scene'), f=two.map(r=>r.file), E={home:{a:5,ok:1,n:1},who1:{a:0,ok:1,n:1},who2:{a:1,ok:1,n:1},who3:{a:2,ok:1,n:1}}, all={air:1,dido:1,ear1:1}, S={air:3,dido:1,ear1:1,send1:1};
      const t=(at,done,seen,o={})=>{Object.assign(store.d,{at,done,seen,ear:o.ear||E,sent:{},skip:{},note:{}}); if(o.sent)store.d.sent[1]=o.sent===2?'old':sign({D:store.d},1); two.forEach((r,i)=>{r.file=o.two?'x':f[i]}); const x=saved(); two.forEach((r,i)=>{r.file=f[i]}); return x?x.id+'/'+x.k+(x.end?' end':''):'처음'};
      const out=[['프롤로그 중',t(['one',0],{},{}),'처음'],['모르는 이름',t(['zzz',2],{},{}),'처음'],['하던 단계',t(['air',1],{},{air:2}),'air/1'],['에어를 마치고 문 앞',t(['dido',0],{air:1},{air:3}),'dido/0'],['디도를 건너뛰고 문 앞',t(['ear1',0],{air:1},{air:3,dido:1}),'dido/0'],
        ['차례로 뛰어 온 문 앞',t(['ear1',0],{},{}),'ear1/0'],['뛰어 와서 마친 뒤',t(['send1',0],{ear1:1},{ear1:1}),'send1/0'],['안 보냄',t(['send1',0],all,S),'send1/0'],['보냄',t(['send1',0],all,S,{sent:1}),'send1/0 end'],['보내고 디도가 남음',t(['send1',0],{air:1,ear1:1},S,{sent:1}),'dido/0'],
        ['보낸 뒤 고침',t(['send1',0],all,S,{sent:2}),'send1/0'],['보낸 뒤 고침, 2차시가 있음',t(['ear1',0],all,S,{sent:2,two:1}),'send1/0'],['보냄, 2차시가 있음',t(['send1',0],{air:1,ear1:1},S,{sent:1,two:1}),two[0].id+'/0'],['안 보냄, 2차시가 있음',t(['send1',0],all,{air:3,dido:1,ear1:1},{two:1}),'send1/0'],
        ['에어 앞의 글',t(['when',0],{one:1},{}),'when/0'],['에어 뒤의 글',t(['bass',0],{when:1,air:1},{air:3}),'bass/0'],['에어를 건너뛰고 그 뒤의 글',t(['bass',0],{when:1},{air:3}),'air/0'],['글을 읽고 디도의 문 앞',t(['dido',0],{when:1,air:1,bass:1},{air:3}),'dido/0']];
      Object.assign(store.d,JSON.parse(keep)); return out})()"""); bad = [x for x in R if x[1] != x[2]]; p.eq(len(R), 18, '가짓수'); assert not bad, bad
def eye(p):
    "그림을 보고 고르면 소리를 다시 켜도 그렇게 적히고, 버티기는 소리가 꺼져 있었다고만 적힌다"
    p.enter({'at': ['ear1', 0], 'done': {'air': 1}, 'seen': {'air': 3}}); p.act('ear1/0'); p.tap('#snd'); p.tap('#play .snd'); time.sleep(1); p.tap('#snd'); p.until("[...document.querySelectorAll('#play .opt[data-i]')].some(b=>!b.disabled)", 15, '고를 수 있음'); p.js("document.querySelector('#play .opt[data-i]').click()"); time.sleep(.3); p.eq(p.rec()['ear']['who1'].get('eye'), 1, '그림을 보고 고름')
    p.act('dido/0'); p.tap('#snd'); p.held(4.4); p.drop(); time.sleep(.5); p.eq(p.rec()['ear']['home'].get('eye'), 2, '버티기')
def flick(p):
    "'지금까지 내 실'에서 구슬을 빠르게 끝까지 밀고 바로 떼도 들어간다"
    p.enter({'at': ['air', 1], 'done': {}, 'seen': {'air': 2}}); q = p.js("({x:sil.hand.x,y:sil.hand.y,p:sil.path()})"); p.finger('down', q['x'], q['y'])
    for i in range(1, 5): p.finger('move', q['x'] + q['p']['dx'] * i / 4, q['y'] + q['p']['dy'] * i / 4)
    p.finger('up'); p.until("sil.lesson.ph==='act'", 8, '들어감'); p.eq(p.js('sil.app.st'), 1, '하던 단계')
def blink(p):
    "'지금까지 내 실'과 문에서 그림 장치가 끊겼다 돌아와도 화면이 그대로이고, 다음 활동의 실이 보인다"
    p.enter({'at': ['air', 1], 'done': {}, 'seen': {'air': 2}}); a = p.say(); p.blink(); p.eq([p.say(), p.js('sil.c.step.id')], [a, 'my'], '내 실 화면'); p.tap('#act'); p.until("sil.lesson.ph==='act'", 10, '들어감'); p.eq(p.js('sil.app.st'), 1, '하던 단계')
    p.open('dido'); p.act('air/0'); p.js("sil.open('dido')"); p.until("sil.st.mode==='pull'"); time.sleep(.6); p.blink(); p.act('dido/0'); time.sleep(.5); r = p.js("(()=>{const L=sil.app.L,g=L.gl;return [g.isProgram(L.P&&(L.P.p||L.P)),g.getError()]})()"); p.eq(r, [True, 0], '활동의 그림 도구')
def slow(p):
    "활동을 늦게 받으면 '받고 있어요'가 보이고, 받은 뒤에는 사라진다"
    kept = []; p.g.route('**/sil/lesson/1/ear.js*', lambda r: kept.append(r)); p.open('dido'); p.until("sil.all"); p.js("void sil.open('ear1',0)"); p.g.wait_for_timeout(1500); p.eq(p.js("[document.querySelector('#say').innerText,getComputedStyle(document.querySelector('main')).display!=='none']"), ['활동을 받고 있어요.', True], '기다리는 글'); [r.continue_() for r in kept]; p.until("sil.lesson.ph==='act'", 12, '활동'); p.eq(p.js("getComputedStyle(document.querySelector('main')).display"), 'none', '받은 뒤')
def focus(p):
    "활동으로 들어가는 사이에 차례를 열면 초점이 차례에 남아 Esc로 닫힌다"
    p.open('dido'); p.until("sil.st.mode==='pull'"); time.sleep(.6); p.tap('#act'); p.until("sil.lesson.ph==='enter'", 8, '들어가는 중'); p.meet('dido'); p.tap('#btIndex'); p.until("sil.lesson.ph==='act'", 12, '활동'); time.sleep(.5); assert p.js("!!document.activeElement.closest('#index')"), p.js("document.activeElement.outerHTML.slice(0,80)"); p.g.keyboard.press('Escape'); time.sleep(.3); assert p.js("document.querySelector('#index').hidden"), '차례가 안 닫힘'
def leave(p):
    "실을 잡은 채 다른 창으로 가면 답으로 적지 않고 '잠깐 멈췄어요'가 나온다"
    p.act('dido/0'); p.held(3.4); p.js("window.dispatchEvent(new Event('blur'))"); time.sleep(.4); assert '잠깐 멈췄어요' in p.js("document.querySelector('#where').innerText"); assert not p.js("sil.app.D.ear.home"), '답으로 적힘'; p.finger('up'); time.sleep(.3); assert not p.js("sil.app.D.ear.home"), '뗀 뒤 답으로 적힘'
def press(p, ms, slow=1):
    "'실 당기기' 단추를 손가락으로 ms만큼 눌렀다 떼요. 화면이 바빠 늦게 알아채도, 손가락이 닿고 떨어진 시각은 크롬에 적힌 그대로예요"
    b = p.g.locator('#act').bounding_box(); at = [{'x': b['x'] + b['width'] / 2, 'y': b['y'] + b['height'] / 2, 'id': 1}]; p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': slow}); t = time.time()
    p.cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': at, 'timestamp': t}); time.sleep(max(0, t + ms / 1000 - time.time())); p.cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': [], 'timestamp': t + ms / 1000})
def tap(p):
    "느린 기기(계산을 6, 8, 14배 늦춘 흉내)에서 단추를 처음 톡 눌러도 들어간다(활동의 문, '지금까지 내 실'). 첫 누름은 소리 장치를 켜느라 화면이 밀린다"
    p.enter({'at': ['air', 1], 'done': {}, 'seen': {'air': 2}}); bad = []
    for slow in (6, 8, 14):
        for id in ('air', 'my'):
            p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1}); p.g.goto('about:blank'); p.open('air' if id == 'air' else ''); p.until(f"sil.all&&sil.c.step.id==='{id}'&&sil.st.mode==='pull'"); time.sleep(.6); press(p, 90, slow)
            try: p.g.wait_for_function("sil.lesson.ph!=='gate'", timeout=7000)
            except Exception: bad.append(f'{id} {slow}배')
    assert not bad, f'첫 누름이 되돌아감: {bad}'
def short(p):
    "단추를 0.3, 0.5, 0.8초 눌렀다 떼도 말없이 되돌아가지 않고 끝까지 간다(두 활동의 문, '지금까지 내 실', 프롤로그, 배우는 글). 스페이스도 같다"
    p.enter({'at': ['air', 1], 'done': {}, 'seen': {'air': 2}}); bad = []
    for id in ('air', 'dido', 'my', 'house', 'when'):
        for ms in (300, 500, 800, 'key'):
            p.g.goto('about:blank'); p.open('' if id == 'my' else id); p.until(f"sil.all&&sil.c.step.id==='{id}'&&sil.st.mode==='pull'"); time.sleep(.6)
            if ms == 'key': p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(.5); p.g.keyboard.up(' ')
            else: press(p, ms)
            try: p.g.wait_for_function("sil.lesson.ph!=='gate'" if id not in ('house', 'when') else "sil.st.mode!=='pull'", timeout=3500)
            except Exception: bad.append(f'{id} {ms}')
    assert not bad, f'되돌아감: {bad}'
def room(p):
    "프롤로그의 당기기를 매듭이 가리키는 쪽으로 화면 안에서만 끌어도 모두 끝까지 간다"
    bad = []; p.open(); w, h = p.size
    for id in p.js("sil.U.filter(o=>o.hand&&o.hand.path&&!o.auto&&!o.act).map(o=>o.id)") or []:
        p.g.goto('about:blank'); p.open(id); p.until(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'"); time.sleep(.5); q = p.js("({x:sil.hand.x,y:sil.hand.y,...sil.path()})"); p.finger('down', q['x'], q['y'])
        for i in range(1, 21): p.finger('move', min(w - 2, max(2, q['x'] + q['dx'] * i / 20)), min(h - 2, max(2, q['y'] + q['dy'] * i / 20))); time.sleep(.016)
        time.sleep(.7); p.finger('up')
        try: p.g.wait_for_function("sil.st.mode!=='pull'", timeout=1500)
        except Exception: bad.append(f'{id} {p.js("sil.st.p"):.2f}')
        p.n += 1
    assert p.n > 6, f'걸음 {p.n}개'; assert not bad, f'{w}x{h}에서 되돌아감: {bad}'
LOG = "window.__e=[];addEventListener('click',e=>__e.push(e.target.id),true)"
def swipe(p, x0, y0, x1, y1, ms=70):
    t0 = time.time(); ev = lambda t, L, at: p.cdp.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [{'x': x, 'y': y, 'id': 1} for x, y in L], 'timestamp': at}); ev('touchStart', [(x0, y0)], t0)
    for i in range(1, 7): t = t0 + ms / 6000 * i; time.sleep(max(0, t - time.time())); ev('touchMove', [(x0 + (x1 - x0) * i / 6, y0 + (y1 - y0) * i / 6)], t)
    ev('touchEnd', [], time.time())
def eaten(p):
    "빠르게 쓸고 난 바로 다음 누르기를 크롬이 삼키지 않는다(활동의 문, 활동 안. 빈 곳과 단추 위에서 쓸기)"
    bad = []; w, h = p.size
    for go, ready in (('air', "sil.st.mode==='pull'"), ('ear1/0', "sil.lesson.ph==='act'")):
        p.g.goto('about:blank'); p.open(go); p.until(ready); time.sleep(.8); b = p.g.locator('#snd').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
        for q in ('', '#act' if go == 'air' else '#play .opt[data-i]', '#back' if go == 'air' else '#btPrev'):
            a = p.g.locator(q).first.bounding_box() if q else None; ax, ay = (a['x'] + a['width'] / 2, a['y'] + a['height'] / 2) if a else (w * .4, h * .55)
            for dx, dy in ((-min(200, ax - 5), 8), (8, -240)):
                for gap in (.05, .15, .3):
                    p.js('void(__e.length=0)'); swipe(p, ax, ay, ax + dx, ay + dy); time.sleep(gap); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.25)
                    if p.js('__e.join()') != 'snd': bad.append(f"{go} {q or '빈 곳'} {'가로' if abs(dx) > 99 else '세로'} {gap}초 뒤")
    assert not bad, f'삼킴 {len(bad)}/36: {bad[:8]}'
def stays(p):
    "단추 위에서 오른쪽으로 쓸어도 앞 쪽으로 나가 버리지 않는다"
    bad = []
    for go, q in (('air', '#back'), ('air', '#btIndex'), ('ear1/0', '#btPrev'), ('ear1/0', '#play .opt[data-i]')):
        p.g.goto('about:blank'); p.open(go); p.until("sil.st.mode==='pull'||sil.lesson.ph==='act'"); time.sleep(.7); b = p.g.locator(q).first.bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2; swipe(p, x, y, min(p.size[0] - 4, x + 260), y + 6); time.sleep(1.2)
        if '/sil/' not in p.js('location.href'): bad.append(f'{go} {q}')
    assert not bad, f'나가 버림: {bad}'
def scroll(p):
    "글을 넘겨 읽는 자리(긴 활동 글, 차례, 자료 출처, 보기 줄)는 손가락으로 그대로 넘어간다"
    n = []; p.act('send1/0'); area = "[...document.querySelectorAll('#lsay,#play,#index,.codes,#strip p.memo,#credit')].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed').filter(e=>e.clientHeight&&e.scrollHeight>e.clientHeight+20&&(document.querySelector('#credit').open?e.id==='credit':document.querySelector('#index').hidden||e.id==='index')&&/auto|scroll/.test(getComputedStyle(e).overflowY)).map(e=>e.id||e.className)"
    def go(what):
        for id in p.js(area):
            q = '#' + id if p.js(f"!!document.getElementById('{id}')") else '.' + id.split()[0]; b = p.g.locator(q).first.bounding_box(); x, y = b['x'] + b['width'] * .5, min(p.size[1] - 6, b['y'] + b['height'] - 14)
            while y > b['y'] + 40 and not p.js(f"!!(document.elementFromPoint({x},{y})||document.body).closest('{q}')"): y -= 6 # 단추 사이의 틈은 뒤의 실을 잡는 자리라 넘어가지 않아요
            p.js(f"void(document.querySelector('{q}').scrollTop=0)"); swipe(p, x, y, x, max(4, y - 160), 200); time.sleep(.5); v = p.js(f"document.querySelector('{q}').scrollTop"); n.append((what, q, round(v)))
    for h in ('air/0', 'air/1', 'dido/0', 'ear1/0', 'send1/0'): p.act(h); go(h)
    p.tap('#btIndex'); time.sleep(.5); go('차례'); p.tap('#src'); time.sleep(.5); go('출처'); print('     넘어간 자리', n); assert len(n) > 1 and all(v > 30 for *_, v in n), n
KID = {'kid': 1}
SIZES = {390: (390, 844), 820: (820, 1180), 1180: (1180, 820), 1366: (1366, 768), 1920: (1920, 1080)}

ALL = {'stay': (stay, {}), 'lost': (lost, {'init': WAKE}), 'never': (never, {'init': WAKE}), 'capture': (capture, {}), 'mute': (mute, {'init': STUCK}), 'net': (net, {}), 'guard': (guard, {}), 'twice': (twice, {}), 'after': (after, {}), 'small': (small, {'size': (390, 844)}),
       'later': (later, KID), 'skip': (skip, KID), 'edit': (edit, KID), 'wait': (wait, KID), 'pick': (pick, {}), 'place': (place, {}), 'again': (again, KID), 'eye': (eye, KID), 'flick': (flick, KID), 'blink': (blink, {**KID, 'init': WAKE}), 'slow': (slow, {}), 'focus': (focus, {}), 'leave': (leave, {}), 'tap': (tap, {**KID, 'mode': 'touch'}),
       'short': (short, {**KID, 'mode': 'touch'}), 'eaten': (eaten, {'mode': 'touch', 'size': (390, 844), 'init': LOG}), 'eaten2': (eaten, {'mode': 'touch', 'init': LOG}), 'stays': (stays, {'mode': 'touch', 'size': (390, 844)}), 'scroll': (scroll, {'mode': 'touch', 'size': (844, 390)}), 'scroll2': (scroll, {'mode': 'touch', 'size': (360, 430)}), **{f'room{k}': (room, {'mode': 'touch', 'size': v}) for k, v in SIZES.items()}}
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
