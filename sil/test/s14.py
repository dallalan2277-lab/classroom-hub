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
CLEAN = "(()=>{const e=document.querySelector('#tell'),G=sil.c;return (!e||e.hidden)&&!document.body.classList.contains('telling')})()"
COUNT = """{const H=HTMLCanvasElement.prototype.getContext;window.__n={Program:0,Texture:0,Buffer:0};HTMLCanvasElement.prototype.getContext=function(t,...a){const g=H.call(this,t,...a);if(g&&/^webgl/.test(t)&&!g.__w){g.__w=1;for(const k in __n){const C=g['create'+k].bind(g),D=g['delete'+k].bind(g);g['create'+k]=()=>{__n[k]++;return C()};g['delete'+k]=(x)=>{if(x)__n[k]--;return D(x)}}}return g}}"""

def gate(p, id='air'): p.g.goto('about:blank'); p.open(id); p.until("sil.st.mode==='pull'"); time.sleep(.9)
def drag(p, part=1, steps=20, up=True):
    q = p.js("({x:sil.hand.x,y:sil.hand.y,p:sil.path()})"); p.finger('down', q['x'], q['y'])
    for i in range(1, steps + 1): p.finger('move', q['x'] + q['p']['dx'] * part * i / steps, q['y'] + q['p']['dy'] * part * i / steps); time.sleep(.02)
    time.sleep(.6)
    if up: p.finger('up')
def talk(p, id='air'): gate(p, id); drag(p); p.until(TWO, 9, '두 문장'); time.sleep(.7)
def pic(p): return Image.open(io.BytesIO(p.g.screenshot())).convert('RGB')
def lit(p):
    "초상이 있는 자리(오른쪽 가운데)의 밝기"
    w, h = p.size; im = pic(p).convert('L').crop((int(w * .55), int(h * .1), int(w * .92), int(h * .75))); return ImageStat.Stat(im).mean[0]

def loose(p):
    "조금만 당겼다 놓으면 초상이 흩어지고 문에 그대로 있다. 다시 당기면 만난다"
    gate(p); drag(p, .35, 12, False); a = lit(p); p.finger('up'); time.sleep(1.6); b = lit(p); p.eq([p.js('sil.st.mode'), p.js('sil.lesson.ph')], ['pull', 'gate'], '문'); assert a > b + 3 and b < 22, (a, b); assert not p.js("document.querySelector('#tell .tale').innerText"), '글이 남음'; drag(p); p.until(TWO, 9); time.sleep(1); assert lit(p) > 30, lit(p)
def again(p):
    "두 문장이 떠 있을 때 차례로 다른 곳에 가면 흔적이 없고, 돌아와도 다시 만난다"
    talk(p); p.tap('#btIndex'); time.sleep(.4); p.js("document.activeElement.blur()"); p.g.keyboard.press(' '); time.sleep(.6); p.eq(p.js('sil.lesson.ph'), 'enter', '차례가 열려 있으면 스페이스가 넘기지 않음'); p.tap('#index .ib[data-go="heart"], #index .ib[data-go^="heart"]'); p.until("sil.c.step.id==='heart'", 12); time.sleep(.6); assert p.js(CLEAN), '흔적'; p.js("sil.open('air')"); p.until("sil.st.mode==='pull'"); time.sleep(.8); drag(p); p.until(TWO, 9); time.sleep(.6); p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 12); assert p.js(CLEAN), '흔적 2'
def second(p):
    "한 번 더 당겨도 들어가고, 물러난 뒤의 글은 누르면 바로 넘어간다"
    talk(p); q = p.js("[sil.hand.x,sil.hand.y]"); p.finger('down', *q)
    for i in range(1, 16): p.finger('move', q[0] + 22 * i, q[1] - 6 * i); time.sleep(.02)
    time.sleep(.2); p.eq(p.js('sil.lesson.ph'), 'enter', '당기는 중'); p.finger('up'); p.until("document.querySelector('#tell .tale').innerText.includes('실을 놓았어요')", 5, '물러난 뒤의 글'); assert '누가 잡고' in p.js("document.querySelector('#tell .tale').innerText"); time.sleep(.7); t = time.time(); p.finger('down', 300, 300); p.finger('up'); p.until("sil.lesson.ph==='act'", 9); assert time.time() - t < 3.2, time.time() - t
def nudge(p):
    "두 문장이 떠 있을 때 톡 누르기만 해서는 넘어가지 않는다"
    talk(p); p.finger('down', 400, 300); p.finger('up'); time.sleep(1); assert p.js(TWO), '넘어가 버림'
def hold(p):
    "스페이스를 누른 채로 있어도 저절로 지나가지 않고, 초점은 단추에 있다"
    gate(p); p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(2.2); p.g.keyboard.up(' '); p.until(TWO, 9); p.eq(p.js("document.activeElement.closest('#tell')?1:0"), 1, '초점')
    for _ in range(25): p.g.keyboard.down('Enter'); time.sleep(.02)
    p.g.keyboard.up('Enter'); p.until("sil.lesson.ph==='act'", 12)
def noimg(p):
    "초상을 못 받아도 두 문장이 뜨고 들어갈 수 있다"
    p.g.route('**/sil/lesson/p/**', lambda r: r.abort()); gate(p); drag(p); p.until(TWO, 9); p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 12)
def slow(p):
    "활동 파일이 늦게 와서 문에서 색이 먼저 번져도, 다 오면 작곡가를 만난다"
    p.g.route('**/sil/lesson/1/air.js*', lambda r: (time.sleep(3), r.continue_())); p.open('air'); p.until("sil.st.mode==='pull'"); time.sleep(.5); drag(p); p.until(TWO, 15); time.sleep(1.2); assert lit(p) > 30, lit(p); p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 12)
def blink(p):
    "그림 장치가 끊겼다 돌아와도 초상과 글이 그대로 있고 들어갈 수 있다"
    talk(p); time.sleep(.6); a = lit(p); p.blink(); time.sleep(1); assert p.js(TWO), '글이 사라짐'; b = lit(p); assert abs(a - b) < 6, (a, b); p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 12); time.sleep(.6); p.held(); p.drop(); p.h2('왜일까요')
def gone(p):
    "그림 장치가 끝내 안 돌아와도 이어 갈 수 있다"
    talk(p); p.js("__c.forEach(g=>{const x=g.getExtension('WEBGL_lose_context');x&&x.loseContext()})"); time.sleep(4.5); p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 15)
def turn(p):
    "두 문장이 떠 있을 때 화면을 돌리면 초상과 실이 따라온다"
    talk(p); p.g.set_viewport_size({'width': 820, 'height': 1180}); time.sleep(1.4); h = p.js("[sil.hand.x/innerWidth,sil.hand.y/innerHeight]"); assert abs(h[0] - .15) < .02 and .6 < h[1] < .8, h; p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 12)
def skipped(p):
    "학생이 활동을 건너뛰면 나올 때 문장이 없다"
    p.enter({'at': ['dido', 0], 'done': {'air': 1}, 'seen': {'air': 3}, 'skip': {}}); p.act('dido/0'); jump(p); p.until("sil.c.step.id==='heart'&&sil.st.mode==='pull'", 12); assert p.js(CLEAN), '흔적'
def back(p):
    "활동에서 실로 돌아가면 문장 없이 문으로 가고, 다시 당기면 작곡가를 다시 만난다"
    p.act('dido/0'); p.tap('#btPrev'); p.until("sil.c.step.id==='dido'&&sil.st.mode==='pull'", 12); assert p.js(CLEAN), '흔적'; time.sleep(.9); drag(p); p.until(TWO, 9)
def leave(p):
    "학생: 나올 때 한 문장이 떠 있는 동안 창을 닫았다 열면 다음 자리부터다"
    p.enter({'at': ['dido', 0], 'done': {'air': 1}, 'seen': {'air': 3}, 'skip': {}}); p.act('dido/0'); p.held(5.6); p.drop(); p.h2('풀어 주었어요'); time.sleep(5.4); p.do('다음'); p.until(ONE, 12); p.eq(p.rec()['done'].get('dido'), 1, '마친 기록'); s = p.js("document.querySelector('#tell .tale').innerText"); assert '오페라' in s, s; p.again(); p.eq(p.js("sil.c.step.id"), 'my', '다시 열기'); assert '다음' in p.js("document.querySelector('#act').innerText") or p.say(), p.say(); print('   다시 연 화면:', p.say().replace('\n', ' ')[:80])
def memo(p):
    "선생님 메모에 작곡가와 장르 이야기가 있고, 칠판에는 안 나온다"
    p.act('dido/0'); p.tap('#btMemo'); s = p.js("document.querySelector('#strip').innerText"); assert '카발리' in s and '안나 렌치' in s and '작곡가' in s and '장르' in s, s; assert '네 음' not in s, s; p.tap('#btMemo'); p.tap('#btBoard'); time.sleep(.6); p.eq(p.js("getComputedStyle(document.querySelector('#btMemo')).display"), 'none', '칠판의 메모 단추'); assert '카발리' not in p.js("document.body.innerText")
def calm(p):
    "움직임 줄이기: 글과 초상이 바로 나오고 움직이는 것이 없다"
    gate(p); p.tap('#act'); p.until(TWO, 5); time.sleep(.5); a = pic(p); time.sleep(.8); d = max(x[1] for x in ImageChops.difference(a, pic(p)).getextrema()); assert d < 3, f'움직임 {d}'; p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 12)
def leak(p):
    "문을 여섯 번 드나들어도 그림 도구가 쌓이지 않는다"
    L = []
    for i in range(6):
        p.js(f"sil.open('{'air' if i % 2 else 'dido'}')") if i else gate(p, 'dido'); p.until("sil.st.mode==='pull'&&sil.lesson.ph==='gate'"); time.sleep(.8); drag(p); p.until(TWO, 9); time.sleep(.3); L.append(p.js('({...__n})'))
    assert L[-1] == L[-3] and L[-2] == L[-4], L
KIDS = {'skipped', 'leave'}; MODE = {'second': 'touch', 'nudge': 'touch', 'hold': 'key', 'calm': 'calm'}; INIT = {'blink': WAKE, 'gone': WAKE, 'leak': COUNT}
ALL = [loose, again, second, nudge, hold, noimg, slow, blink, gone, turn, skipped, back, leave, memo, calm, leak]
def run(f):
    t = time.time()
    with sync_playwright() as play:
        p = T(play, MODE.get(f.__name__, 'mouse'), init=INIT.get(f.__name__), kid=KID if f.__name__ in KIDS else None)
        try: f(p); bad = [e for e in p.errs if not (f.__name__ == 'noimg' and '초상' in e)]; ok = not bad; print(('통과 ' if ok else '오류 ') + f.__name__, f'({time.time() - t:.0f}초)', f.__doc__, bad or '', flush=True); return ok
        except Exception as e: print('실패', f.__name__, f'({time.time() - t:.0f}초)', f.__doc__, '\n   ', str(e)[:600], p.errs, flush=True); return False
        finally: p.close()
if __name__ == '__main__':
    a = sys.argv[1:]; j = int(a[a.index('--jobs') + 1]) if '--jobs' in a else 1; pick = [f for f in ALL if f.__name__ in a] or ALL
    with ThreadPoolExecutor(j) as ex: r = list(ex.map(run, pick))
    print('모두 통과' if all(r) else f'실패 {r.count(False)}'); sys.exit(0 if all(r) else 1)
