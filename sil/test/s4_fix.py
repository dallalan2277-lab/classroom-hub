"""[S4] S4 독립 비평에서 나온 것들이 고쳐졌는지 크롬에서 다시 만들어 봐요. 노래와 연주는 시계를 앞으로 옮겨서 빨리 들어요.

  python sil/test/serve.py 8796            (먼저 켜 두기)
  python test/mock_hub.py 8797             (bare만 시험용 허브로 학생처럼 들어가요. 나머지는 ?teacher라 아무것도 보내지 않아요)
  python sil/test/s4_fix.py                모두. 고른 것만: python sil/test/s4_fix.py ring390 keys
"""
import os, re, sys, time
from concurrent.futures import ThreadPoolExecutor
os.environ.setdefault('SIL_BASE', 'http://localhost:8796'); os.environ.setdefault('SIL_HUB', 'http://localhost:8797/')
from playwright.sync_api import sync_playwright
from s3_fix import T
from s3_hub import TUBE

# 진짜 연주의 고리와 화면의 글이 겹치는지: 그려진 레일의 점마다, 글줄과 단추의 네모 안에 들어가는지 봐요
RING = """()=>{const A=sil.app,W=A.scene,P=[],R=[];for(const B of [W.rail,W.rail2])for(let i=0;i<B.n;i++)for(const k of [0,4]){const f=B.f,p=A.L.spot(f[i*20+k],f[i*20+k+1],f[i*20+k+2]);p&&P.push([p.x,p.y])}
const add=(r,n)=>r.width>2&&r.height>2&&R.push([r.left,r.top,r.right,r.bottom,n]);for(const e of document.querySelectorAll('#lsay h2,#lsay p,#lsay b,#lsay dt,#lsay dd,#lsay div')){const g=document.createRange();g.selectNodeContents(e);for(const r of g.getClientRects())add(r,(e.innerText||'').slice(0,12))}
for(const e of document.querySelectorAll('#play .opt,#btDo,#btPrev,#where,#vid'))if(e.offsetParent!==null&&(e.innerText||e.id==='vid'&&!e.hidden))add(e.getBoundingClientRect(),e.innerText||'영상');
const inn=(x,y)=>R.find(r=>x>r[0]-1&&x<r[2]+1&&y>r[1]-1&&y<r[3]+1),hit=[];for(const [x,y] of P){const r=inn(x,y);if(r)hit.push([Math.round(x),Math.round(y),r[4]]);if(x<0||y<0||x>innerWidth||y>innerHeight)hit.push([Math.round(x),Math.round(y),'화면 밖'])}
const b=document.querySelector('.mk.tip'),q=b&&b.style.visibility!=='hidden'&&b.getBoundingClientRect();if(q)for(const r of R)if(q.left<r[2]&&q.right>r[0]&&q.top<r[3]&&q.bottom>r[1])hit.push([Math.round(q.left),Math.round(q.top),'이름표가 '+r[4]]);const Y=P.map(p=>p[1]);return {n:P.length,hit:hit.slice(0,4),tall:Math.round(Math.max(...Y)-Math.min(...Y)),bass:!!q}}"""
def quiet(p, k): p.act(f'canon/{k}'); p.js(f"sil.app.noVid=true;sil.app.go('canon',{k})"); time.sleep(.6)
def skip(p, b): p.until('sil.app.seq&&sil.app.seq.run', 15, '소리'); p.js(f'(()=>{{const q=sil.app.seq;q.b0+={b}-q.raw}})()'); time.sleep(.12)
def ring(p):
    "연주하는 동안과 끝난 뒤(작아지며 도는 동안에도) 고리 그림이 글과 단추 위로 지나가지 않고, 매듭이 앞에 보인다"
    quiet(p, 1); r = p.js(f'({RING})()'); assert r['n'] > 20 and r['bass'] and not r['hit'], ('시작 전', r); p.opt('연주 듣기')
    for b in (6, 14, 22, 30, 38): skip(p, b); p.js('sil.app.ptr.down({})')
    time.sleep(1.4)
    for _ in range(4): r = p.js(f'({RING})()'); assert not r['hit'], ('듣는 동안', r); time.sleep(.25)
    skip(p, 46.1); p.js('sil.app.ptr.down({})'); skip(p, 71.5); p.until('!(sil.app.seq&&sil.app.seq.run)', 10, '끝')
    t = time.time(); n = 0
    while time.time() - t < 5: r = p.js(f'({RING})()'); assert not r['hit'], (f'끝나고 {time.time() - t:.1f}초', r); n += 1; time.sleep(.05)
    q = p.js("(()=>{const A=sil.app,W=A.scene,f=W.fore;return {say:document.querySelector('#lsay').innerText,z:W.ties.map(([b])=>+W.spot(b)[3].toFixed(2)),turn:W.face,h:innerHeight}})()")
    assert '6개' in q['say'].replace('\n', '') and '5개가 조금 전 매듭과 같은 자리' in q['say'], q; assert q['turn'] is None and min(q['z']) > .5, ('매듭이 앞에', q); assert r['tall'] > q['h'] * .2, ('너무 작음', r); print(f'     {p.size} 끝난 뒤 {n}번 봄, 고리 높이 {r["tall"]}px')
    p.opt('연주 듣기'); p.until('sil.app.seq&&sil.app.seq.run', 10, '다시 듣기'); time.sleep(1.6); assert '여덟 음' in p.js("document.querySelector('#lsay').innerText"), '다시 들으면 처음 글'; r = p.js(f'({RING})()'); assert not r['hit'], ('다시 듣기', r)
def film(p):
    "영상으로 들을 때도 고리가 글, 단추, 영상 위로 지나가지 않는다(진짜 유튜브가 아니라 흉내 낸 영상으로)"
    p.g.route('**/*youtube*/**', lambda r: r.fulfill(content_type='text/html; charset=utf-8', body=TUBE.replace('__DELAY__', '0')) if 'nocookie' in r.request.url else r.abort()); p.act('canon/1'); p.opt('영상으로 듣기'); p.until('sil.app.clip&&sil.app.clip.st===1', 15, '영상'); p.until("document.activeElement.innerText==='매듭 묶기'", 3, '초점'); fr = next(f for f in p.g.frames if 'nocookie' in f.url)
    for _ in range(3):
        fr.evaluate('t+=9;tell()'); time.sleep(.9); p.js('sil.app.ptr.down({})')
        for _ in range(4): r = p.js(f'({RING})()'); assert r['n'] and not r['hit'], ('듣는 동안', r); time.sleep(.2)
    k = p.js('sil.app.scene.ties.length'); assert k == 3, k; fr.evaluate('st=0;tell()'); t = time.time(); p.until("/3개 묶/.test(document.querySelector('#lsay').innerText.replace(/\\s+/g,' '))", 6, '끝난 뒤 글')
    while time.time() - t < 4: r = p.js(f'({RING})()'); assert not r['hit'], ('끝난 뒤', r); time.sleep(.05)
    print(f'     {p.size} 영상, 끝난 뒤 고리 높이 {r["tall"]}px')
def keys(p):
    "자판으로 '연주 듣기'를 누르고 안내대로 스페이스를 누르면 연주는 이어지고 매듭이 묶인다('영상으로 듣기'로 시작해도. 흉내 낸 영상으로)"
    p.g.route('**/*youtube*/**', lambda r: r.fulfill(content_type='text/html; charset=utf-8', body=TUBE.replace('__DELAY__', '0')) if 'nocookie' in r.request.url else r.abort())
    for label in ('연주 듣기', '영상으로 듣기'):
        for how in ('Enter', ' '):
            p.act('canon/1'); time.sleep(.6)
            for _ in range(16):
                p.g.keyboard.press('Tab')
                if p.js('document.activeElement.innerText') == label: break
            p.eq(p.js('document.activeElement.innerText'), label, '초점'); time.sleep(.4); p.g.keyboard.press(how); p.until('sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>1' if label == '연주 듣기' else 'sil.app.clip&&sil.app.clip.st===1&&sil.app.clip.time>sil.app.clip.from+1', 30, '연주'); p.g.keyboard.press(' '); time.sleep(.8); p.g.keyboard.press(' '); time.sleep(.3)
            p.eq(p.js('[sil.app.scene.ties.length,sil.app.clip?sil.app.clip.st===1:!!sil.app.seq.run]'), [2, True], f'{label} {how!r}')
def door(p, id, k, set):
    p.act(f'{id}/{k}'); p.js(f"(()=>{{const A=sil.app;{set};const k=A.cur.knot;if(k&&'{id}'==='fill')A.cur.knot=()=>({{...(k(A)||{{d:.26}}),t:'화음 13개를 채웠어요'}});A.next()}})()"); p.on("sil.lesson.ph==='gate'&&sil.st.mode==='pull'", 20, '다음 문'); time.sleep(1.3)
    return p.js("(()=>{const e=document.querySelector('.mk.my'),r=e&&e.getBoundingClientRect(),c=document.querySelector('#cv2'),g=c&&c.width&&getComputedStyle(c).display!=='none'?c.getContext('2d').getImageData(0,0,c.width,c.height).data:[];let n=0;for(let i=3;i<g.length;i+=4)if(g[i]>40)n++;return {say:document.querySelector('#say').innerText,t:e&&e.innerText.replace(/\\s+/g,' '),box:r&&[r.left,r.top,r.right,r.bottom].map(Math.round),show:e&&e.style.visibility!=='hidden',ink:n,still:!!sil.c.still,w:innerWidth}})()")
def knot(p):
    "휴대폰 크기의 문에서 매듭 글이 화면 밖으로 잘리지 않는다"
    for w in (390, 360, 320):
        p.g.set_viewport_size({'width': w, 'height': 844})
        for a in (('fill', 1, 'A.filled=13;A.D.filled=13'), ('canon', 1, 'A.tied=5')): q = door(p, *a); assert q['t'] and q['show'] and q['box'][0] > 0 and q['box'][2] <= w - 6, (w, q); print(f'     {w}px {q["t"]} {q["box"]}')
def bare(p):
    "3D 장치가 아예 없는 기기에서도 활동 뒤의 글, 물든 실, 매듭이 나오고, 1차시와 2차시 모두 '아직 선생님께 보내지 않았어요'를 알려 준다"
    p.open(); p.login()
    for a, word in ((('fill', 1, 'A.filled=13;A.D.filled=13'), '화음 13개'), (('canon', 1, 'A.tied=5'), '')): q = door(p, *a); assert q['still'] and q['say'] and q['t'] and word in q['t'] and q['show'] and q['ink'] > 500 and q['box'][2] <= q['w'] - 6, q
    for id in ('send1', 'send2'):
        p.act(f'{id}/0'); p.tap('#btSkip'); p.until("sil.lesson.ph==='gate'&&/여기까지예요/.test(document.querySelector('#say').innerText.replace(/\\s/g,''))", 15, f'{id} 끝 글'); s = p.say(); assert '아직 선생님께 보내지 않았어요' in s, (id, s)
def flash(p):
    "화면 글자는 제자리를 찾기 전에 왼쪽 위 구석에 보이지 않는다"
    p.act('fill/0'); q = p.js("""new Promise(r=>{const A=sil.app,bad=[];const m=A.mark('zz','시험',{at:()=>null});const a=m.el.style.visibility;m.at=()=>({px:[300,300]});let n=0;const t=()=>{const b=m.el.getBoundingClientRect();if(m.el.style.visibility!=='hidden'&&b.left<100&&b.top<100)bad.push([b.left,b.top]);if(++n<20)requestAnimationFrame(t);else r([a,m.el.style.visibility,bad.length])};requestAnimationFrame(t)})"""); p.eq([q[0], q[2]], ['hidden', 0], '새 글자'); assert q[1] != 'hidden', '자리를 찾으면 보여야 함'
def hoop(p):
    "고리 폭 찾기: 듣는 동안에도 당기는 고리가 실 끝에 보인다. 베이스를 부르기 전에도 뒤에도"
    p.act('canon/0')
    def see(w):
        p.tap(f'#play .opt[data-w="{w}"]')
        for b in (1.3, w * .5, w + 1.2, w + 4.6): p.until(f'sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>{b}', 20, f'{w}박 {b}'); q = p.js("(()=>{const A=sil.app,W=A.scene,h=W.hoop&&W.hoopAt(),s=h&&A.L.spot(h[0],h[1],h[2]);return [W.hoop,s&&s.x>0&&s.x<innerWidth&&s.y>0&&s.y<innerHeight]})()"); p.eq(q, ['end', True], f'{w}박 뒤, {b}박에')
    see(4); see(6); p.do('베이스 부르기'); time.sleep(.9); see(8)
def sides(p):
    "고리 폭 찾기: 쉴 때는 어느 쪽으로 끌면 빨리이고 늦게인지 보이고, 끄는 동안에는 몇 박 뒤인지와 아래의 같은 단추가 함께 바뀐다"
    p.act('canon/0'); time.sleep(.8); see = lambda: p.js("['soon','late','w'].map(k=>{const m=sil.app.marks.get(k),e=m&&m.el;if(!e||getComputedStyle(e).visibility==='hidden')return 0;const b=e.getBoundingClientRect();return b.left>=0&&b.right<=innerWidth&&b.top>=Math.max(0,...[...document.querySelectorAll('#lsay p')].map(x=>{const r=document.createRange();r.selectNodeContents(x);return [...r.getClientRects()]}).flat().filter(r=>r.right>b.left&&r.left<b.right).map(r=>r.bottom))-3?e.innerText.replace(/\\s+/g,' '):'밖'})"); on = lambda: p.js("[...document.querySelectorAll('#play .opt[aria-pressed=true]')].map(b=>b.innerText.trim())")
    spot = lambda x: p.js(f"(()=>{{const A=sil.app,W=A.scene,q=W.hoopAt(),s=A.L.spot(q[0]+{x},q[1],q[2]);return [s.x,s.y]}})()"); p.eq(see(), ['빨리', '늦게', 0], '처음'); t = p.js("document.querySelector('#lsay').innerText"); assert '왼쪽이나 오른쪽으로' in t and '아래 단추' in t, t
    a = spot(0); p.finger('down', *a); time.sleep(.08); p.finger('up'); time.sleep(.3); q = p.js("document.querySelector('#where').innerText"); assert '누른 채로' in q, ('누르기만 함', q); a = spot(0); p.finger('down', *a)
    for to, n in ((6, 6), (4, 4), (2, 2), (10, 10)):
        b = p.js(f"(()=>{{const A=sil.app,W=A.scene,q=W.hoopAt(),s=A.L.spot({to}*W.sx/2,q[1],q[2]);return s.x}})()"); c = spot(0)
        for i in range(1, 9): p.finger('move', *p.inside(c[0] + (b - c[0]) * i / 8, a[1])); time.sleep(.016)
        time.sleep(.35); p.eq([see(), on()], [[0, 0, f'{n}박 뒤 뒷사람이 들어와요'], [f'{n}박 뒤']], f'{n}박까지 끎')
    p.js('sil.app.oncut()'); time.sleep(.9); p.eq([see(), on()], [['빨리', '늦게', 0], []], '끌다가 자리를 비움'); p.finger('up'); time.sleep(.2); a = spot(0); p.finger('down', *a)
    for i in range(1, 9): p.finger('move', a[0] - 12 * i, a[1]); time.sleep(.016)
    p.finger('up'); p.until('sil.app.seq&&sil.app.seq.run', 15, '놓으면 들림'); time.sleep(.2); p.eq(see(), [0, 0, 0], '듣는 동안')
def ask(p):
    "돌아오는 자리: 듣기 전에 무엇을 누를지 미리 알려 주고, 노래가 시작되면 사라진다"
    p.act('seam/0'); w = lambda: p.js("document.querySelector('#where').innerText"); assert '여기!' in w(), w(); p.js("sil.app.noVid=true;sil.app.go('seam',0)"); time.sleep(.6); assert '여기!' in w(), w(); p.opt('노래 듣기'); p.until('sil.app.seq&&sil.app.seq.run', 15, '노래'); time.sleep(.4); p.eq(w(), '', '시작한 뒤')
# 돌아오는 자리의 판정. 맞는 때는 돌아오는 박(60, 90)의 6박 전부터 8박 뒤까지. 끝에 걸린 다음 자리(120)의 6박 전부터는 세지 않아요. 화면의 셈과 따로 여기서 다시 세어 견줘요
def judge(at): z = lambda b, s: s - 6 < b < s + 8; hit = sum(any(z(b, s) for b in at) for s in (60, 90)); miss = sum(not any(z(b, s) for s in (60, 90, 120)) for b in at); return [hit, miss, int(hit == 2 and miss <= 3)]
def result(p): # 꽂힌 핀에서 정말로 누른 박을 읽고, 저장된 답과 결과 글을 함께 봐요
    p.h2('네 번 돌았어요', 15); time.sleep(.4); q = p.js("(()=>{const A=sil.app,W=A.scene,e=A.D.ear.seam;return {at:[...A.marks].filter(([k])=>/^t\\d/.test(k)).map(([,m])=>+(m.at()[0]/W.sx+116).toFixed(2)),a:e.a,ok:e.ok,say:document.querySelector('#lsay').innerText.replace(/[\\u2060\\u200a]/g,'').replace(/\\s+/g,' ')}})()")
    n = re.search(r'헛누름은 (\d+)번', q['say']); f = re.search(r'두 곳 가운데 (\d)곳', q['say']); return q, [int(f[1]) if f else 0, int(n[1]) if n else 0, q['ok']]
def tap(p):
    "돌아오는 자리: 끝 음에서 조금 일찍 눌러도, 조금 늦게 알아듣고 눌러도 찾은 것이고, 아무 때나 마구 누르면 맞은 것이 아니다"
    for name, at, want in (('보내 주신 그림의 세 번', (60.4, 86.3, 115.3), [2, 0, 1]), ('앞 끝 안', (54.2, 84.2), [2, 0, 1]), ('앞 끝 밖', (52.9, 82.9), [0, 2, 0]), ('뒤 끝 안', (67.2, 97.2), [2, 0, 1]), ('뒤 끝 밖', (68.3, 98.3), [0, 2, 0]), ('한 곳만', (62, 76), [1, 1, 0]), ('안 누름', (), [0, 0, 0]), ('3초 반마다 마구', tuple(range(41, 114, 6)), [2, 9, 0])):
        p.act('seam/0'); p.js("sil.app.store.wipe();sil.app.D=sil.app.store.d;sil.app.noVid=true;sil.app.go('seam',0)"); time.sleep(.5); p.opt('노래 듣기')
        for b in at: skip(p, b - .4); p.until(f'sil.app.seq.raw>={b}', 9, f'{b}박'); p.finger('down', p.size[0] * .5, p.size[1] * .6); p.finger('up')
        skip(p, 115.6); q, got = result(p); assert len(q['at']) == len(at) and max([abs(x - y) for x, y in zip(q['at'], at)] or [0]) < .75, ('누른 박이 어긋남', at, q); p.eq(got, judge(q['at']), f'{name}: 화면과 따로 센 것 {q}'); p.eq(got, want, f"{name} {q['at']}"); print(f"     {name}: {q['at']} → 찾음 {got[0]}, 헛누름 {got[1]}, {'맞음' if got[2] else '아님'}")
def tapfilm(p):
    "돌아오는 자리를 영상으로 들을 때도 초로 재면 3.3초 전과 4.3초 뒤가 찾은 것이고, 4.2초 전과 5.3초 뒤는 아니다(흉내 낸 영상으로)"
    p.g.route('**/*youtube*/**', lambda r: r.fulfill(content_type='text/html; charset=utf-8', body=TUBE.replace('__DELAY__', '0')) if 'nocookie' in r.request.url else r.abort())
    S0 = (79.48, 97.06, 113.98) # 연주 영상에서 베이스가 둘째, 셋째, 넷째로 돌아오는 초(sil/lesson/data/recs.js의 dido)
    for name, at, want in (('3.3초 전과 2초 전, 끝에서 1.9초 전', (S0[0] - 3.3, S0[1] - 2, S0[2] - 1.9), [2, 0, 1]), ('4.3초 뒤', (S0[0] + 4.3, S0[1] + 4.3), [2, 0, 1]), ('4.2초 전과 5.3초 뒤', (S0[0] - 4.2, S0[1] + 5.3), [0, 2, 0])):
        p.act('seam/0'); p.js("sil.app.store.wipe();sil.app.D=sil.app.store.d;sil.app.go('seam',0)"); time.sleep(.5); p.opt('노래 듣기'); p.until('sil.app.clip&&sil.app.clip.st===1', 15, '영상'); fr = next(f for f in p.g.frames if 'nocookie' in f.url)
        for t in at: fr.evaluate(f't={t - .5};tell()'); p.until(f'sil.app.clip.pos>={t}', 9, f'{t}초'); p.finger('down', p.size[0] * .5, p.size[1] * .6); p.finger('up')
        if at[-1] < 111: fr.evaluate('t=111.4;tell()')
        q, got = result(p); p.eq(len(q['at']), len(at), f'누른 수 {q}'); p.eq(got, judge(q['at']), f'{name}: 화면과 따로 센 것 {q}'); p.eq(got, want, f"{name} {q['at']}"); print(f"     {name}: {q['at']}박 → 찾음 {got[0]}, 헛누름 {got[1]}, {'맞음' if got[2] else '아님'}")

S = {'390': (390, 844), '820': (820, 1180), '1180': (1180, 820), '1366': (1366, 768), '1920': (1920, 1080), '844': (844, 390)}
ALL = {**{f'ring{k}': (ring, {'size': v}) for k, v in S.items()}, 'ringcalm': (ring, {'mode': 'calm'}), 'ringflat': (ring, {'mode': 'nogl', 'size': (390, 844)}), 'film390': (film, {'size': (390, 844)}), 'film820': (film, {'size': (820, 1180)}), 'film': (film, {}), 'film844': (film, {'size': (844, 390)}), 'keys': (keys, {}), 'knot': (knot, {'size': (390, 844)}), 'bare': (bare, {'mode': 'nogl', 'kid': 1}), 'bare390': (bare, {'mode': 'nogl', 'size': (390, 844), 'kid': 2}), 'flash': (flash, {}), 'hoop': (hoop, {}), 'hoop390': (hoop, {'size': (390, 844)}), 'ask': (ask, {}), 'tap': (tap, {}), 'tap390': (tap, {'size': S['390']}), 'tapfilm': (tapfilm, {}), **{f'sides{k}': (sides, {'size': S[k]}) for k in ('390', '844', '1180')}}
def run(k):
    f, o = ALL[k]
    with sync_playwright() as play:
        p = T(play, **o)
        try: f(p); return f'{"통과" if not p.errs else "오류"} {k}: {f.__doc__} {p.errs or ""}'
        except Exception as e: return f'실패 {k}: {f.__doc__}\n     {str(e)[:700]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    with ThreadPoolExecutor(3) as ex: R = list(ex.map(run, sys.argv[1:] or ALL))
    print('\n'.join(R)); sys.exit(any(not r.startswith('통과') for r in R))
