"""[S14] 작곡가가 나타나는 토막(lesson/talk.js)이 여러 처지에서도 막히지 않는지 크롬에서 봐요.

  python sil/test/serve.py 8781 / python test/mock_hub.py 8783   (먼저 켜 두기. 다른 번호면 SIL_BASE, SIL_HUB)
  python sil/test/s14.py                모두. 고른 것만: python sil/test/s14.py loose blink   (--jobs 3: 크롬 셋이 나눠서)
"""
import io, sys, time
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright
from s3_fix import KID, WAKE, T, jump

TWO = "document.querySelectorAll('#tell .tale p').length===2&&!document.querySelector('#tell button').hidden"
ONE = "document.querySelectorAll('#tell .tale p').length===1&&!document.querySelector('#tell button').hidden&&sil.lesson.ph==='leave'"
THEN = "document.querySelector('#tell .tale.then')&&!document.querySelector('#tell button').hidden"
CLEAN = "(()=>{const e=document.querySelector('#tell'),G=sil.c;return (!e||e.hidden)&&!document.body.classList.contains('telling')})()"
COUNT = """{const H=HTMLCanvasElement.prototype.getContext;window.__n={Program:0,Texture:0,Buffer:0};HTMLCanvasElement.prototype.getContext=function(t,...a){const g=H.call(this,t,...a);if(g&&/^webgl/.test(t)&&!g.__w){g.__w=1;for(const k in __n){const C=g['create'+k].bind(g),D=g['delete'+k].bind(g);g['create'+k]=()=>{__n[k]++;return C()};g['delete'+k]=(x)=>{if(x)__n[k]--;return D(x)}}}return g}}"""

def gate(p, id='air'): p.g.goto('about:blank'); p.open(id); p.until("sil.st.mode==='pull'"); time.sleep(.9)
def drag(p, part=1, steps=20, up=True):
    q = p.js("({x:sil.hand.x,y:sil.hand.y,p:sil.path()})"); p.finger('down', q['x'], q['y'])
    for i in range(1, steps + 1): p.finger('move', q['x'] + q['p']['dx'] * part * i / steps, q['y'] + q['p']['dy'] * part * i / steps); time.sleep(.02)
    time.sleep(.6)
    if up: p.finger('up')
def talk(p, id='air'): gate(p, id); drag(p); p.until(TWO, 9, '두 문장'); time.sleep(.7)
def into(p, sec=12):
    "두 문장에서 활동까지: 단추, 물러난 뒤의 글, 단추"
    p.tap('#tell button'); p.until(THEN, 9, '물러난 뒤의 글'); time.sleep(.6); p.tap('#tell button'); p.until("sil.lesson.ph==='act'", sec)
def pic(p): return Image.open(io.BytesIO(p.g.screenshot())).convert('RGB')
def lit(p):
    "초상이 있는 자리(오른쪽 가운데)의 밝기"
    w, h = p.size; im = pic(p).convert('L').crop((int(w * .55), int(h * .1), int(w * .92), int(h * .75))); return ImageStat.Stat(im).mean[0]

def loose(p):
    "조금만 당겼다 놓으면 초상이 흩어지고 문에 그대로 있다. 다시 당기면 만난다"
    gate(p); drag(p, .35, 12, False); a = lit(p); p.finger('up'); time.sleep(1.6); b = lit(p); p.eq([p.js('sil.st.mode'), p.js('sil.lesson.ph')], ['pull', 'gate'], '문'); assert a > b + 3 and b < 22, (a, b); assert not p.js("document.querySelector('#tell .tale').innerText"), '글이 남음'; drag(p); p.until(TWO, 9); time.sleep(1); assert lit(p) > 30, lit(p)
def again(p):
    "두 문장이 떠 있을 때 차례로 다른 곳에 가면 흔적이 없고, 돌아와도 다시 만난다"
    talk(p); p.tap('#btIndex'); time.sleep(.4); p.js("document.activeElement.blur()"); p.g.keyboard.press(' '); time.sleep(.6); p.eq(p.js('sil.lesson.ph'), 'enter', '차례가 열려 있으면 스페이스가 넘기지 않음'); p.tap('#index .ib[data-go="heart"], #index .ib[data-go^="heart"]'); p.until("sil.c.step.id==='heart'", 12); time.sleep(.6); assert p.js(CLEAN), '흔적'; p.js("sil.open('air')"); p.until("sil.st.mode==='pull'"); time.sleep(.8); drag(p); p.until(TWO, 9); time.sleep(.6); into(p); assert p.js(CLEAN), '흔적 2'
def second(p):
    "단추 없이 당기기만 해도 두 문장에서 물음으로, 물음에서 활동으로 간다. 물음에서 조금만 당겼다 놓으면 그대로 있다"
    talk(p); q = p.js("[sil.hand.x,sil.hand.y]"); p.finger('down', *q)
    for i in range(1, 16): p.finger('move', q[0] + 22 * i, q[1] - 6 * i); time.sleep(.02)
    time.sleep(.2); p.eq(p.js('sil.lesson.ph'), 'enter', '당기는 중'); p.finger('up'); p.until(THEN, 6, '물러난 뒤의 글'); assert '누가 잡고' in p.js("document.querySelector('#tell .tale').innerText"); time.sleep(.6)
    for n, end in ((6, 'enter'), (16, 'act')):
        q = p.js("[sil.hand.x,sil.hand.y]"); p.finger('down', *q)
        for i in range(1, n): p.finger('move', q[0] + 22 * i, q[1] + 6 * i); time.sleep(.02)
        time.sleep(.3); h = p.js("[sil.hand.x,sil.lesson.loose.tp,sil.lesson.tint]"); assert h[0] > q[0] + 22 * (n - 1) - 12 and h[1] > .1 and h[2] > (.5 if n > 9 else .05), ('실이 손을 안 따라옴', h); p.finger('up')
        if end == 'act': t = time.time(); p.until("sil.lesson.ph==='act'", 9); assert time.time() - t < 3.4, time.time() - t
        else: time.sleep(1.2); assert p.js(THEN) and p.js("sil.lesson.loose.tp===0&&sil.lesson.tint<.05"), p.js("[sil.lesson.loose,sil.lesson.tint]")
def stay(p):
    "물러난 뒤의 물음은 기다려도, 화면을 톡 눌러도 사라지지 않고 단추로만 넘어간다. 실은 문에서처럼 늘어져 있다"
    for id, say in (('air', '누가 잡고 있을까요'), ('dido', '베이스가')):
        talk(p, id); p.tap('#tell button'); p.until(THEN, 9); time.sleep(1); p.eq(p.js("document.activeElement===document.querySelector('#tell button')"), True, '초점'); p.finger('down', 300, 300); p.finger('up'); time.sleep(9); assert p.js(THEN) and p.js("sil.lesson.ph") == 'enter', '사라짐'; s = p.js("document.querySelector('#tell .tale').innerText"); assert say in s, s; r = p.js("import('/sil/lesson/gate.js').then(m=>{const a=m.rest(sil.c).at;return Math.hypot(a[0]-sil.hand.x,a[1]-sil.hand.y)})"); assert r < 3, r; p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 9)
def mash(p):
    "단추를 잇달아 두드려도 두 문장과 물음이 저마다 2초 넘게 떠 있다"
    gate(p); p.tap('#act'); L = []; p.js("(()=>{window.__s=[];let k='';setInterval(()=>{const t=document.querySelector('#tell .tale'),n=!t||t.className.includes('off')?'':t.className+t.children.length;if(n!==k){k=n;__s.push([n,performance.now()])}const b=document.querySelector('#tell button');b&&!b.hidden&&(window.__k=(window.__k||0)+1)%7===0&&b.click()},50)})()"); p.until("sil.lesson.ph==='act'", 25); s = p.js('__s'); two = next(x[1] for x in s if x[0] == 'tale2'); off = next(x[1] for x in s if x[0] == '' and x[1] > two); th = next(x[1] for x in s if x[0].startswith('tale then')); end = next(x[1] for x in s if x[1] > th); print(f'   두 문장 {(off - two) / 1000:.1f}초, 물음 {(end - th) / 1000:.1f}초'); assert off - two > 2000 and end - th > 2000, s
def next_kid(p):
    "학생이 활동에서 실로 돌아갔다 다시 들어가면 두 문장이 한꺼번에 뜨고 물음은 되풀이하지 않는다. 다음 학생에게는 처음처럼 나온다"
    p.enter({'at': ['air', 0], 'done': {}, 'seen': {}, 'skip': {}}); p.js("sil.open('air')"); p.until("sil.c.step.id==='air'&&sil.st.mode==='pull'"); time.sleep(.9); drag(p); p.until(TWO, 9); time.sleep(.6); into(p); p.tap('#btPrev'); p.until("sil.c.step.id==='air'&&sil.st.mode==='pull'", 12); time.sleep(.9); drag(p, up=False); t = time.time(); p.finger('up'); p.until(TWO, 9); a = time.time() - t; time.sleep(.6); p.tap('#tell button'); t = time.time(); p.until("sil.lesson.ph==='act'", 9); print(f'   다시 들어갈 때 글까지 {a:.1f}초, 누른 뒤 {time.time() - t:.1f}초'); assert a < 1.2 and time.time() - t < 4
    p.js("document.dispatchEvent(new Event('classroom:switch'))"); p.js("sil.open('air')"); p.until("sil.st.mode==='pull'"); time.sleep(.9); drag(p); p.until(TWO, 9); time.sleep(.6); into(p)
def flat(p):
    "3D 없이: 초상이 있는 동안 문에 멈춰 있던 실(그림과 그 위의 물든 실)이 숨고, 물러나면 돌아온다"
    see = lambda: p.js("['#still', '#cv2'].map((q) => { const e = document.querySelector(q); return e.hidden ? '' : getComputedStyle(e).opacity; }).join()")
    on, no = '1,1', '0,0'
    for id in ('air', 'dido'):
        gate(p, id); time.sleep(.3); p.eq(see(), on, f'{id} 문'); p.tap('#act'); p.until(TWO, 9); time.sleep(.8); p.eq(see(), no, f'{id} 초상 곁'); p.tap('#tell button'); p.until(THEN, 9); time.sleep(.8); p.eq(see(), on, f'{id} 물러난 뒤'); p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 12)
def nudge(p):
    "두 문장이 떠 있을 때 톡 누르기만 해서는 넘어가지 않는다"
    talk(p); p.finger('down', 400, 300); p.finger('up'); time.sleep(1); assert p.js(TWO), '넘어가 버림'
def hold(p):
    "스페이스를 누른 채로 있어도 저절로 지나가지 않고, 초점은 단추에 있다"
    gate(p); p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(2.2); p.g.keyboard.up(' '); p.until(TWO, 9); p.eq(p.js("document.activeElement.closest('#tell')?1:0"), 1, '초점')
    time.sleep(.6)
    for _ in range(25): p.g.keyboard.down('Enter'); time.sleep(.02)
    p.g.keyboard.up('Enter'); p.until(THEN, 9, '물러난 뒤의 글'); time.sleep(3); assert p.js(THEN), '저절로 넘어감'; p.g.keyboard.press(' '); p.until("sil.lesson.ph==='act'", 12)
def noimg(p):
    "초상을 못 받아도 두 문장이 뜨고 들어갈 수 있다"
    p.g.route('**/sil/lesson/p/**', lambda r: r.abort()); gate(p); drag(p); p.until(TWO, 9); time.sleep(.5); into(p)
def slow(p):
    "활동 파일이 늦게 와서 문에서 색이 먼저 번져도, 다 오면 작곡가를 만난다"
    p.g.route('**/sil/lesson/1/air.js*', lambda r: (time.sleep(3), r.continue_())); p.open('air'); p.until("sil.st.mode==='pull'"); time.sleep(.5); drag(p); p.until(TWO, 15); time.sleep(1.2); assert lit(p) > 30, lit(p); into(p)
def blink(p):
    "그림 장치가 끊겼다 돌아와도 초상과 글이 그대로 있고 들어갈 수 있다"
    talk(p); time.sleep(.6); a = lit(p); p.blink(); time.sleep(1); assert p.js(TWO), '글이 사라짐'; b = lit(p); assert abs(a - b) < 6, (a, b); into(p); time.sleep(.6); p.held(); p.drop(); p.h2('왜일까요')
def gone(p):
    "그림 장치가 끝내 안 돌아와도 이어 갈 수 있다"
    talk(p); p.js("__c.forEach(g=>{const x=g.getExtension('WEBGL_lose_context');x&&x.loseContext()})"); time.sleep(4.5); into(p, 15)
def turn(p):
    "두 문장이 떠 있을 때 화면을 돌리면 초상과 실이 따라온다"
    talk(p); p.g.set_viewport_size({'width': 820, 'height': 1180}); time.sleep(1.4); h = p.js("[sil.hand.x/innerWidth,sil.hand.y/innerHeight]"); assert abs(h[0] - .15) < .02 and .6 < h[1] < .8, h; into(p)
def tug(p):
    "나올 때 작곡가가 말하는 동안 실을 조금 끌었다 놓아도 멈추지 않고 단추로 이어진다. 크게 당기면 단추 없이 넘어간다"
    for id, n in (('air', 2), ('dido', 2), ('dido', 15)):
        p.act(f'{id}/0'); p.js(f"sil.app.D.done.{id}=1;sil.app.up.finish('done')"); p.until(ONE, 12); time.sleep(.7); q = p.js("[sil.hand.x,sil.hand.y]"); p.finger('down', *q)
        for i in range(1, n + 1): p.finger('move', q[0] + 22 * i, q[1] - 6 * i); time.sleep(.02)
        time.sleep(.3); p.finger('up'); time.sleep(.5)
        if n == 2: assert p.js(ONE), f'{id}: 조금 끌었는데 글이 넘어감'; p.tap('#tell button')
        p.until(f"sil.c.step.id!=='{id}'", 9, f"{id}: {'조금 끌었다 놓고 단추를 누른' if n == 2 else '크게 당긴'} 뒤의 다음 자리"); assert p.js(CLEAN), '흔적'
def late(p):
    "초상을 못 받거나 늦게 받아도 앞에 만난 작곡가의 얼굴이 새 작곡가의 글 옆에 나오지 않는다. 늦게 오면 그때 모인다"
    held = []; p.act('air/0'); p.js("sil.app.D.done.air=1;sil.app.up.finish('done')"); p.until(ONE, 12); time.sleep(1.2); a = lit(p); p.shot('바흐'); p.tap('#tell button'); p.until("sil.c.step.id!=='air'", 14)
    def dido(name): p.js("sil.open('dido')"); p.until("sil.c.step.id==='dido'&&sil.st.mode==='pull'"); time.sleep(.9); drag(p); p.until(TWO, 9); time.sleep(1.6); p.shot(name); return lit(p)
    p.g.route('**/p/purcell.webp*', lambda r: r.abort()); b = dido('못 받음'); p.g.unroute('**/p/purcell.webp*'); p.g.route('**/p/purcell.webp*', lambda r: held.append(r)); c = dido('늦음'); assert held, '초상을 부탁하지 않음'; held[0].continue_(); time.sleep(2.6); d = lit(p); p.shot('늦게 옴')
    print(f'   초상 자리의 밝기: 바흐 {a:.0f}, 못 받음 {b:.0f}, 늦음 {c:.0f}, 온 뒤 {d:.0f}'); assert a > 25 and b < 22 and c < 22 and d > 25, (a, b, c, d); into(p); p.errs[:] = [e for e in p.errs if 'ERR_FAILED' not in e] # 일부러 막은 초상
def lateflat(p): "같은 것을 3D 없이"; late(p)
def latelite(p): "같은 것을 가벼운 화면에서"; late(p)
def skipped(p):
    "학생이 활동을 건너뛰면 나올 때 문장이 없다"
    p.enter({'at': ['dido', 0], 'done': {'air': 1}, 'seen': {'air': 3}, 'skip': {}}); p.act('dido/0'); jump(p); p.until("sil.c.step.id==='heart'&&sil.st.mode==='pull'", 12); assert p.js(CLEAN), '흔적'
def back(p):
    "활동에서 실로 돌아가면 문장 없이 문으로 가고, 다시 당기면 작곡가를 다시 만난다"
    p.act('dido/0'); p.tap('#btPrev'); p.until("sil.c.step.id==='dido'&&sil.st.mode==='pull'", 12); assert p.js(CLEAN), '흔적'; time.sleep(.9); drag(p); p.until(TWO, 9)
def leave(p):
    "학생: 나올 때 한 문장이 떠 있는 동안 창을 닫았다 열면 다음 자리부터다"
    p.enter({'at': ['dido', 0], 'done': {'air': 1}, 'seen': {'air': 3}, 'skip': {}}); p.act('dido/0'); p.held(5.6); p.drop(); p.h2('풀어 주었어요'); time.sleep(5.4); p.do('다음'); p.until(ONE, 12); p.eq(p.rec()['done'].get('dido'), 1, '마친 기록'); s = p.js("document.querySelector('#tell .tale').innerText"); assert '오페라' in s, s; p.again(); p.eq(p.js("sil.c.step.id"), 'my', '다시 열기'); assert '다음' in p.js("document.querySelector('#act').innerText") or p.say(), p.say(); print('   다시 연 화면:', p.say().replace('\n', ' ')[:80])
def my(p, id, rec):
    "창을 닫았다 다시 연 학생: '지금까지 내 실'에서 이어 들어가 작곡가를 만나고 활동까지"
    d = {'at': [id, 0], 'done': {}, 'seen': {}, 'skip': {}, **rec}; (p.seed if p.g.url.startswith('http') else p.enter)(d); p.until("sil.c.step.id==='my'&&sil.st.mode==='pull'", 20, '지금까지 내 실'); time.sleep(.9); p.tap('#act')
def resume(p):
    "학생: 곡을 하다 창을 닫고 다시 열어도 '지금까지 내 실'에서 작곡가를 만나고 활동으로 들어가, 끝까지 하고 나온다"
    for id, rec in (('air', {}), ('dido', {'done': {'air': 1}})):
        my(p, id, rec); p.until(TWO, 9); s = p.js("document.querySelector('#tell .tale').innerText"); assert ('바흐' if id == 'air' else '퍼셀') in s, s; time.sleep(.6); into(p); assert p.js("sil.lesson.c1&&sil.lesson.c1.length>=3"), '곡의 색'
    p.held(5.6); p.drop(); p.h2('풀어 주었어요'); time.sleep(5.4); p.do('다음'); p.until(ONE, 12); time.sleep(.6); p.tap('#tell button'); p.until("sil.c.step.id==='heart'&&sil.st.mode==='pull'", 14); assert p.js(CLEAN), '흔적'
def memo(p):
    "선생님 메모에 작곡가와 장르 이야기가 있고, 칠판에는 안 나온다"
    p.act('dido/0'); p.tap('#btMemo'); s = p.js("document.querySelector('#strip').innerText"); assert '카발리' in s and '안나 렌치' in s and '작곡가' in s and '장르' in s, s; assert '〈미친 척하는 여인〉' in s and '네 음' in s, s; p.tap('#btMemo'); p.tap('#btBoard'); time.sleep(.6); p.eq(p.js("getComputedStyle(document.querySelector('#btMemo')).display"), 'none', '칠판의 메모 단추'); assert '카발리' not in p.js("document.body.innerText")
def calm(p):
    "움직임 줄이기: 글과 초상이 바로 나오고 움직이는 것이 없다"
    gate(p); p.tap('#act'); p.until(TWO, 5); time.sleep(.5); a = pic(p); time.sleep(.8); d = max(x[1] for x in ImageChops.difference(a, pic(p)).getextrema()); assert d < 3, f'움직임 {d}'; into(p)
def leak(p):
    "문을 여섯 번 드나들어도 그림 도구가 쌓이지 않는다"
    L = []
    for i in range(6):
        p.js(f"sil.open('{'air' if i % 2 else 'dido'}')") if i else gate(p, 'dido'); p.until("sil.st.mode==='pull'&&sil.lesson.ph==='gate'"); time.sleep(.8); drag(p); p.until(TWO, 9); time.sleep(.3); L.append(p.js('({...__n})'))
    assert L[-1] == L[-3] and L[-2] == L[-4], L
KIDS = {'skipped', 'leave', 'next_kid', 'resume'}; MODE = {'second': 'touch', 'nudge': 'touch', 'hold': 'key', 'calm': 'calm', 'flat': 'nogl', 'tug': 'touch', 'lateflat': 'nogl'}; INIT = {'latelite': "try{sessionStorage.setItem('sil_lite','1')}catch(e){}", 'blink': WAKE, 'gone': WAKE, 'leak': COUNT}
ALL = [loose, again, second, tug, late, lateflat, latelite, stay, mash, next_kid, flat, nudge, hold, noimg, slow, blink, gone, turn, skipped, back, leave, resume, memo, calm, leak]
def run(f):
    t = time.time()
    with sync_playwright() as play:
        p = T(play, MODE.get(f.__name__, 'mouse'), init=INIT.get(f.__name__), kid=KID if f.__name__ in KIDS else None)
        p.shots = f'sil/test/out/s14/{f.__name__}' if f.__name__.startswith('late') else ''
        try: f(p); bad = [e for e in p.errs if not (f.__name__ == 'noimg' and '초상' in e)]; ok = not bad; print(('통과 ' if ok else '오류 ') + f.__name__, f'({time.time() - t:.0f}초)', f.__doc__, bad or '', flush=True); return ok
        except Exception as e: print('실패', f.__name__, f'({time.time() - t:.0f}초)', f.__doc__, '\n   ', str(e)[:600], p.errs, flush=True); return False
        finally: p.close()
if __name__ == '__main__':
    a = sys.argv[1:]; j = int(a[a.index('--jobs') + 1]) if '--jobs' in a else 1; pick = [f for f in ALL if f.__name__ in a] or ALL
    with ThreadPoolExecutor(j) as ex: r = list(ex.map(run, pick))
    print('모두 통과' if all(r) else f'실패 {r.count(False)}'); sys.exit(0 if all(r) else 1)
