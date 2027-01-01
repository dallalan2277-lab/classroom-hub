"""[S5] 제출을 마치고 나온 자리의 글과, 뒤 차시의 활동이 앞 차시의 제출을 건드리지 않는지 봐요(독립 비평의 '꼭 고칠 것' 둘).

  python sil/test/serve.py 8810, python test/mock_hub.py 8811 (먼저 켜 두기. 진짜 허브로는 보내지 않아요)
  python sil/test/s5_late.py                       모두. 크롬은 한 번에 셋
  python sil/test/s5_late.py after3 nogl1 apart    고른 것만

  after1~4  1~4차시 제출에서 다섯 가지로 나와 봐요: 나중에 보내기, 보내기가 실패한 뒤 나중에, 답이 늦은 채, 보낸 뒤, 보낸 뒤 고치고 그냥
            1~3차시는 다음 차시의 문에, 4차시는 배우는 글의 문과 마지막 직조의 끝에 그 말이 있어야 해요. 정말 보냈을 때 말고는 '이대로 멈춰도 돼요'라고 하지 않아요
  nogl1~4   3D 장치가 없는 기기에서 같은 것
  small3    휴대폰(390x844)에서 같은 것
  apart     1, 2, 3차시를 보낸 뒤 3차시의 '에어도 걸릴까'를 하면 1, 2차시는 '보냈어요' 그대로이고 3차시만 '다시 보내 주세요'
  still3·4  그 차시의 활동을 모두 해도 앞 차시의 보낼 답이 글자 하나 바뀌지 않는지(바뀌면 '다시 보내 주세요'가 떠요)
  doors     3, 4차시 활동 뒤의 문마다 글, 물든 실, 매듭. doorsflat은 3D 장치가 없는 기기, 390은 휴대폰
  read      활동을 마치고 이야기 장면으로 넘어갔을 때 장면의 글과 단추가 어두운 화면에서 읽히는지. readflat은 3D 장치가 없는 기기, 390은 휴대폰
  novid     유튜브가 막힌 곳에서 영상으로 바꿨다가 '영상 없이 듣기'를 한 번만 누르면 되는지(돌아오는 모두)
"""
import json, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3_fix import HUB, KID, T
from s5 import Pupil3, SPY

EAR = [dict(home=5, who1=0, who2=1, who3=2), dict(seam=2, ring=8), dict(bell=1, why=1, ans=0, catch=4), dict(tutti=100, un1=0, un2=2, un3=3)]
DONE = [['when', 'air', 'bass', 'ropes', 'dido', 'heart', 'ear1'], ['fill', 'seam', 'suite', 'canon'], ['marks', 'mine', 'friend', 'point', 'fugue'], ['spring', 'tutti', 'four', 'unheard']]
NEXT = {1: 'fill', 2: 'marks', 3: 'spring', 4: 'ending'}  # 제출 다음에 서는 자리
NOT, BUSY, OLD = '아직 선생님께 보내지 않았어요', '보내는 중', '보낸 뒤에 고친'
SAYS = (NOT, BUSY, OLD)

class L(T, Pupil3):
    fast = True
    def __init__(self, play, **o): T.__init__(self, play, **o); self.g.add_init_script(SPY)
    def enter(self, x): (Pupil3 if isinstance(x, str) else T).enter(self, x)  # 이름이면 그 활동의 문으로, 기록이면 학생으로 들어가 넣어요
    def full(self, n):
        "1~n차시를 다 한 기록. 제출 앞에 서 있어요"
        self.enter({'at': [f'send{n}', 0], 'ear': {k: {'a': a, 'ok': 1, 'n': 1} for e in EAR[:n] for k, a in e.items()}, 'done': {k: 1 for d in DONE[:n] for k in d}, 'seen': {**{k: 9 for d in DONE[:n] for k in d}, **{f'send{i}': 1 for i in range(1, n + 1)}}, 'digits': [3, 5, 8, 5, 3, 5, 3, 5] if n > 2 else None, 'sent': {}})
    def out(self, n):
        "제출에서 나와 다음 자리에 선 뒤의 글"
        self.until(f"sil.c.step.id==='{NEXT[n]}'&&sil.st.mode!=='act'&&document.querySelector('#say').innerText.trim().length>5", 20, '다음 자리'); time.sleep(1.2); s = self.say()
        if n < 4: return s
        # 4차시는 배우는 글을 읽고 '마지막 직조'의 끝까지([S11] 짜는 걸음은 s11.py가 보니 건너뛰어요). 글의 문과 맨 끝이 같은 말을 해야 해요
        self.reading('ending'); self.until("sil.c.step.id==='v-first'", 12, '마지막 직조'); time.sleep(.6); self.js("sil.go(sil.U.findIndex(o=>o.id==='v-end'),true)"); time.sleep(1); e = self.say(); assert '우리 반이' in e, e; a, b = ([x for x in SAYS if x in q.replace('\n', ' ')] for q in (s, e)); assert a == b, (s, e); return e
    def sends(self): return self.js("(async()=>{const {store}=await import('/sil/lesson/ui.js'),{ORDER}=await import('/sil/js/order.js'),{did,stale}=await import('/sil/lesson/submit.js');return Object.fromEntries(ORDER.filter(r=>r.kind==='send').map(r=>[r.id,did(store.d,r)?'보냄':stale(store.d,r)?'고침':'']))})()")

def after(n):
    def f(p):
        p.full(n); bad = []; end = '우리 반이' if n == 4 else '이대로 멈춰도'; go = lambda: p.act(f'send{n}/0')
        def want(how, w):
            s = p.out(n).replace('\n', ' '); no = [x for x in (*SAYS, end) if x != w and x in s]
            if n < 4 and '여기까지예요' not in s or w not in s or n < 4 and no or n == 4 and any(x in s for x in SAYS if x != w): bad.append((how, s))
        go(); p.tap('#btSkip'); want('나중에 보내기', NOT); i = p.index()[f'send{n}']; p.tap('#index .x')
        if '보냈' in i: bad.append(('차례', i))
        p.g.route(HUB + '**', lambda r: r.abort()); go(); p.do('선생님께 보내기'); p.until("document.querySelector('#btDo').innerText.includes('다시 보내기')", 45, '실패'); time.sleep(.6); p.tap('#btSkip'); want('실패한 뒤 나중에', NOT); p.g.unroute(HUB + '**')
        kept = []; go(); p.g.route(HUB + '**', lambda r: kept.append(r)); p.do('선생님께 보내기'); time.sleep(.4); p.js('sil.app.next()'); want('답이 늦음', BUSY); [r.continue_() for r in kept]; p.g.unroute(HUB + '**')
        try: p.until(f"document.querySelector('#say').innerText.replace(/\\s/g,' ').includes('{end}')", 12, '글이 바뀜')
        except AssertionError: bad.append(('답이 온 뒤', p.say()))
        if n == 4 and any(x in p.say() for x in SAYS): time.sleep(1.5); s = p.say(); any(x in s for x in SAYS) and bad.append(('답이 온 뒤', s))
        go(); p.do('이어서 하기'); want('보낸 뒤', end); p.eq(p.index()[f'send{n}'], '보냈어요', '보낸 뒤 차례'); p.tap('#index .x')
        go(); p.g.fill('#note', '보낸 뒤에 고친 가짜 문장'); time.sleep(.5); p.tap('#btSkip'); want('보낸 뒤 고치고 그냥', OLD); p.eq(p.index()[f'send{n}'], '다시 보내 주세요', '고친 뒤 차례')
        assert not bad, bad
    f.__doc__ = f"{n}차시 제출에서 나오면, 정말 보냈을 때만 {'마지막 직조가 다른 말을 하지 않고' if n == 4 else '멈춰도 되고 이어 가도 된다고 하고'}, 아니면 안 보냈다고(보내는 중이라고, 고쳤다고) 말한다"
    return f

def apart(p):
    "3차시의 '에어도 걸릴까'를 해도 이미 보낸 1, 2차시는 '보냈어요' 그대로이고, 답은 3차시에 함께 간다"
    p.full(3)
    for n in (1, 2, 3): p.act(f'send{n}/0'); p.do('선생님께 보내기'); p.until("document.querySelector('#st').innerText.includes('선생님께 보냈어요')", 20, f'{n}차시 보냄')
    p.eq(p.sends(), {'send1': '보냄', 'send2': '보냄', 'send3': '보냄', 'send4': ''}, '세 차시를 보낸 뒤')
    p.act('marks/1')
    for w in (4, 8, 12): p.tap(f'#play .opt[data-w="{w}"]'); p.beat(w + 4.3)
    p.do('정하기'); p.h2('맞는 폭이'); time.sleep(.4); p.opt('없다'); p.h2('세 폭 모두에서'); p.eq(p.rec()['ear']['nofit']['a'], 0, '답이 적힘')
    p.eq(p.sends(), {'send1': '보냄', 'send2': '보냄', 'send3': '고침', 'send4': ''}, '에어를 한 뒤'); I = p.index(); p.eq([I['send1'], I['send2'], I['send3']], ['보냈어요', '보냈어요', '다시 보내 주세요'], '차례')
    key = "(async()=>{const {pack}=await import('/sil/lesson/submit.js'),{store}=await import('/sil/lesson/ui.js');return [1,2,3,4].map(n=>pack({D:store.d},n).answers['에어도 몇 박 뒤에 겹치면 어울리나']||null)})()"
    p.eq(p.js(key), [None, None, '맞는 폭이 없다 (맞음)', '맞는 폭이 없다 (맞음)'], '묶음마다 에어의 답')
    p.again(); assert '3차시 제출' in p.say(), p.say()

SIG = "(async()=>{const {sign}=await import('/sil/lesson/submit.js'),{store}=await import('/sil/lesson/ui.js');return [1,2,3].map(n=>sign({D:store.d},n))})()"
def still3(p):
    "3차시의 활동을 모두 해도 1, 2차시의 보낼 답은 글자 하나 바뀌지 않는다"
    p.full(2); a = p.js(SIG); p.js("sil.open('marks')"); p.marks(True); p.mine(); p.friend(); p.fugue(); b = p.js(SIG); p.eq(b[:2], a[:2], '3차시를 한 뒤 1, 2차시'); assert b[2] != a[2]
def still4(p):
    "4차시의 활동을 모두 해도 1~3차시의 보낼 답은 글자 하나 바뀌지 않는다"
    p.full(3); a = p.js(SIG); p.js("sil.open('spring')"); p.spring(); p.tutti(); p.four(); p.unheard(); p.eq(p.js(SIG), a, '4차시를 한 뒤 1~3차시')

def novid(p):
    "유튜브가 막힌 곳에서 '돌아오는 모두'를 영상으로 바꿨다가 '영상 없이 듣기'를 누르면 1번이 화면 소리로 나고, 2번과 3번은 묻지 않고 화면 소리로 난다"
    p.g.route('**/*youtube*/**', lambda r: None); p.act('tutti/1'); p.tap('#play .alt'); p.g.wait_for_selector('#vid button', state='visible', timeout=12000); p.tap('#vid button'); p.beat(114.5)
    for i, b in ((1, 160), (2, 220)):
        p.tap(f'#play .opt[data-r="{i}"]'); t = time.time(); p.until('sil.app.seq&&sil.app.seq.run&&!document.querySelector("#vid iframe")', 5, f'{i + 1}번이 바로 화면 소리로'); assert time.time() - t < 4; p.beat(b + 6.5)
    p.opened(); assert not p.js("!!document.querySelector('#vid iframe')")

M8 = 'A.D.digits=[3,5,8,5,3,5,3,5]'
LAST = {'marks': (1, '0', '〈카논〉에서 물든 색이', ''), 'mine': (0, M8, '내가 지은 번호가', '내 번호 3 5 8 5 3 5 3 5'), 'friend': (0, 'A.D.made.fr=[5,3,3,5,8,3,5,8]', '친구의 번호도', '친구 번호 5 3 3 5 8 3 5 8'), 'fugue': (2, 'A.D.ear.catch={a:4,ok:1,n:1}', '〈푸가 사단조〉에서 물든 색이', '주제를 4번 붙잡았어요'),
        'tutti': (1, '0', '실 한 가닥이 남았어요. 1711년', ''), 'four': (0, '0', '넷을 다시 만났어요', ''), 'unheard': (0, '0', '혼자 남은 반주자', '')}
SEE = """(()=>{const e=document.querySelector('.mk.my'),r=e&&e.getBoundingClientRect(),c=document.querySelector('#cv2'),g=c&&c.width&&getComputedStyle(c).display!=='none'?c.getContext('2d').getImageData(0,0,c.width,c.height).data:[];let n=0;for(let i=3;i<g.length;i+=4)if(g[i]>40)n++;
return {step:sil.c.step.id,say:document.querySelector('#say').innerText.replace(/\\s+/g,' '),knot:e?e.innerText.replace(/\\s+/g,' '):'',box:r&&[r.left,r.top,r.right,r.bottom].map(Math.round),show:!!e&&e.style.visibility!=='hidden',rows:e?[Math.round(r.height/parseFloat(getComputedStyle(e).lineHeight)),e.innerText.trim().split('\\n').length]:[0,0],ink:n,still:!!sil.c.still}})()"""
def doors(p):
    "3, 4차시의 활동 여덟을 마치고 나온 문마다 그 활동의 글이 나오고, 물든 실이 보이고, 매듭 글이 화면 안에서 적은 줄 그대로 있다. '친구의 번호'(friend) 다음은 배우는 글, '모두'(tutti) 다음은 '건너간 악보', '처음 듣는 곡'(unheard) 다음은 '혼자 남은 반주자'라서 문이 아니라 그 장면의 첫 글이 나온다"
    bad = []
    def look(id, say, knot):
        p.on("sil.lesson.ph==='gate'&&sil.st.mode==='pull'", 20, '다음 문'); time.sleep(1.4); q = p.js(SEE); p.shot(id); W, H = p.size; b = q['box']
        if say not in q['say'] or q['knot'] != knot or (p.mode == 'nogl' and not (q['still'] and (q['ink'] > 500 or id in ('tutti', 'unheard')))) or (knot and not (q['show'] and b[0] > 0 and b[2] <= W - 6 and b[1] > 0 and b[3] < H and q['rows'][0] == q['rows'][1])): bad.append((id, q))
    for id, (k, set, say, knot) in LAST.items(): p.act(f'{id}/{k}'); p.js(f'(()=>{{const A=sil.app;{set};A.next()}})()'); look(id, say, knot)
    p.g.goto('about:blank'); p.open('spring'); p.until('sil.all'); time.sleep(.6); p.spring(); look('spring', '혼자와 모두를', '모두를 4번 불렀어요')
    assert not bad, bad

# 어두운 화면(#0b0a0a) 위의 글자와, 단추 바탕의 밝기 대비. 4.5가 넘어야 읽혀요
CLEAR = """(()=>{const L=(c)=>{const v=c.match(/[\\d.]+/g).slice(0,3).map((x)=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]},R=(a,b)=>{const x=L(a),y=L(b);return +((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(1)},C=(q)=>getComputedStyle(document.querySelector(q)),D='rgb(11,10,10)';
return {step:sil.c.step.id,say:R(C('#say').color,D),tip:R(C('#tip').color,D),menu:R(C('#btIndex').color,D),act:R(C('#act').backgroundColor,D),on:R(C('#act').color,C('#act').backgroundColor)}})()"""
READ = {'seam': 'suite', 'friend': 'point'}  # 이야기 장면 앞에서 먼저 나오는 배우는 글
def read(p):
    "활동을 마치고 이야기 장면으로 넘어가면 장면의 글, 안내, 메뉴, 단추가 어두운 화면에서 읽힌다(대비 4.5 넘게). 그다음 걸음에서도, 활동 도중에 차례로 장면에 가도 그렇다. '돌아오는 자리'와 '친구의 번호' 다음에는 배우는 글의 문을 보고, 글을 읽은 뒤의 장면도 본다"
    bad = []
    def look(what): q = p.js(CLEAR); min(v for k, v in q.items() if k != 'step') < 4.5 and bad.append((what, q))
    for id, to in (('seam', 'd-floor'), ('friend', 'w-first'), ('tutti', 'x-first'), ('unheard', 'a-first')):
        p.act(f'{id}/0'); p.js(f"sil.app.D.done.{id}=1;sil.app.up.finish('done')"); mid = READ.get(id)
        if mid: p.on(f"sil.c.step.id==='{mid}'&&sil.st.mode==='pull'", 20, mid); time.sleep(1.4); p.shot(mid); look(f'{id} 다음의 배우는 글'); p.reading(mid)
        p.on(f"sil.c.step.id==='{to}'&&sil.st.mode==='pull'", 20, to); time.sleep(1.4); p.shot(to); look(f'{id} 다음'); p.tap('#act'); p.until(f"sil.c.step.id!=='{to}'", 20, f'{to} 다음 걸음'); time.sleep(1); look('그다음 걸음')
    p.act('friend/0'); p.js("sil.open('w-mute')"); p.until("sil.c.step.id==='w-mute'&&sil.st.mode==='pull'", 20); time.sleep(.6); look('활동 도중에 차례로')
    assert not bad, bad

ALL = {**{f'after{n}': (after(n), KID) for n in (1, 2, 3, 4)}, **{f'nogl{n}': (after(n), {**KID, 'mode': 'nogl'}) for n in (1, 2, 3, 4)}, 'small3': (after(3), {**KID, 'size': (390, 844)}), 'apart': (apart, KID), 'still3': (still3, {**KID, 'mode': 'button'}), 'still4': (still4, {**KID, 'mode': 'button'}), 'novid': (novid, {}), 'read': (read, {}), 'readflat': (read, {'mode': 'nogl'}), 'read390': (read, {'size': (390, 844)}), 'doors': (doors, {}), 'doors390': (doors, {'size': (390, 844)}), 'doors360': (doors, {'size': (360, 740)}), 'doorsflat': (doors, {'mode': 'nogl'}), 'doorsflat390': (doors, {'mode': 'nogl', 'size': (390, 844)})}
SHOTS = None  # --shots 폴더: 찍은 화면을 담아요
def run(k):
    f, o = ALL[k]; t = time.time()
    with sync_playwright() as play:
        p = L(play, **o)
        p.shots = SHOTS and f'{SHOTS}/{k}'
        try: f(p); e = [x for x in p.errs if 'ontext' not in x]; return f'{"통과" if not e else "오류"} {k}: {f.__doc__} {e or ""} ({time.time() - t:.0f}초)'
        except Exception as e: return f'실패 {k}: {f.__doc__} ({time.time() - t:.0f}초)\n     {str(e)[:1500]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    a = sys.argv[1:]
    if '--shots' in a: i = a.index('--shots'); SHOTS = a[i + 1]; del a[i:i + 2]
    with ThreadPoolExecutor(3) as ex: R = list(ex.map(run, a or ALL))
    print('\n'.join(R)); sys.exit(any(not r.startswith('통과') for r in R))
