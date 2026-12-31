"""[S11] '마지막 직조'의 손짓, 네 경우, 우리 반 칠판을 진짜 크롬에서 진짜 시각으로 해 봐요. 끝까지 지나가기는 walk.py --hash weaving, 화면 크기는 s11_size.py, 기억은 s11_mem.py, 멈춘 그림은 s11_still.py

  python sil/test/serve.py 8940, python test/mock_hub.py 8941     (먼저 켜 두기)
  SIL_BASE=http://localhost:8940 SIL_HUB=http://localhost:8941/ python sil/test/s11.py          모두
  ... python sil/test/s11.py cast,cases0                                                       고른 것만(크롬은 한 번에 하나. 여럿이면 뒤에 수를 적어요)
"""
import io, json, sys, time, traceback
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from playwright.sync_api import sync_playwright
from s3_fix import KID, LOG, SIZES, T, WAKE, press, swipe

W5 = tuple(f'v-weave{k}' for k in range(1, 6)); STEPS = ('v-first', *W5, 'v-tight', 'v-cloth', 'v-class', 'v-enter', 'v-ring', 'v-heard', 'v-last', 'v-again', 'v-end'); GRIP = ('v-first', *W5, 'v-tight', 'v-last'); BOARD = ('v-enter', 'v-ring', 'v-heard')
IDS = [['air'], ['dido', 'fill', 'seam'], ['canon', 'marks'], ['mine', 'friend'], ['fugue'], ['spring', 'tutti']]; LES = {'air': 1, 'dido': 1, 'fill': 2, 'seam': 2, 'canon': 2, 'marks': 3, 'mine': 3, 'friend': 3, 'fugue': 3, 'spring': 4, 'tutti': 4}; ERA = [(1, 'ropes'), (2, 'dance'), (3, 'wind-maker'), (4, 'crossing'), (4, 'alone')]; NUM = [8, 3, 5, 8, 5, 3, 8, 5]
def record(skip=(), digits=NUM): return {'done': {k: 1 for l, k in ERA if l not in skip}, 'seen': {k: 1 for k, l in LES.items() if l not in skip}, 'digits': digits}
def mod(p, s): return p.js(f"import('/sil/js/scenes/weaving.js').then(m=>{s})")
def peek(p): return mod(p, 'm.peek()')
def have(p, rec): p.open(''); p.js(f"sessionStorage.removeItem('sil-board');localStorage.setItem('sil-v1',{json.dumps(json.dumps(rec))})")
def at(p, id, wait=.9): p.g.goto('about:blank'); p.open(id); p.until(f"sil.all&&sil.c.step.id==='{id}'&&sil.st.mode!=='auto'", 25); time.sleep(wait)
def now(p): return p.js('sil.c.step.id')
def row(p): return p.js('sil.c.step.row.id')
def to(p, id, t=9, mode=''): p.until(f"sil.c.step.id==='{id}'" + (f"&&sil.st.mode==='{mode}'" if mode else ''), t, f'{id}까지')
def text(p): time.sleep(.45); return p.say().replace('\n', ' ').replace('\u2060', '')
def act(p): return p.js("(e=>e.hidden?'':e.textContent)(document.querySelector('#act'))")
def sub(p): return p.js("(e=>!e||e.hidden?'':e.textContent)(document.querySelector('#vsub'))")
def tip(p): return p.js("(e=>+e.style.opacity?e.textContent:'')(document.querySelector('#tip'))")
def level(p, n=6): return max(p.js("sil.c.S.level?sil.c.S.level():-1") for _ in range(n))
def spot(p, s, v): return mod(p, f'm.px(m.F.pt({s},{v}))')
def spy(p): mod(p, "{const S=sil.c.S,P=S.play;window.__p=[];S.play=function(id,n,o){__p.push([id,n,o&&o.bus]);return P.apply(this,arguments)}}")
def drag(p, part=1.0, up=True):
    q = p.js("({x:sil.hand.x,y:sil.hand.y,...sil.path()})"); p.finger('down', q['x'], q['y'])
    for i in range(1, 21): p.finger('move', *p.inside(q['x'] + q['dx'] * part * i / 20, q['y'] + q['dy'] * part * i / 20)); time.sleep(.02)
    if up: p.finger('up')
def tapknot(p): x, y = p.js("[sil.hand.x,sil.hand.y]"); p.finger('down', x, y); time.sleep(.05); p.finger('up')
def wait(p, s, t=9, what=''): # 천의 형편(peek의 q)이 s가 될 때까지
    t0 = time.time()
    while not mod(p, f'(q=>{s})(m.peek())'): assert time.time() - t0 < t, f'기다려도 안 됨: {what or s} {peek(p)["bands"]}'; time.sleep(.05)
def on(p, t=70, stop=('v-end',)):
    "단추만으로 다음 자리까지. 멈출 걸음을 주면 거기서 멈춰요"
    t0 = time.time()
    while row(p) == 'weaving' and now(p) not in stop:
        assert time.time() - t0 < t, f'{now(p)}에서 막힘'; m = p.js("[sil.st.mode,document.querySelector('#act').hidden,sil.st.p]")
        if m[0] in ('pull', 'wait') and not m[1] and m[2] < .02: time.sleep(.35); now(p) in stop or row(p) != 'weaving' or p.tap('#act')
        time.sleep(.15)

def cast(p):
    "실은 손가락을 따라 건너간다. 가다 놓으면 그 자리에 머물고, 이어서 끝까지 건네면 넘어간다. 방향은 한 번씩 번갈아 바뀐다"
    have(p, record())
    for k, id in enumerate(W5[:2]):
        at(p, id); assert ('왼쪽' if k else '오른쪽') in tip(p), tip(p); drag(p, .5); time.sleep(1.4); a = peek(p)['bands'][k]['s']; time.sleep(.5); b = peek(p)['bands'][k]['s']; assert .3 < a < .7 and a == b and now(p) == id, (id, a, b)
        time.sleep(.6); drag(p, 1); to(p, STEPS[STEPS.index(id) + 1], 6)
def wrong(p):
    "거꾸로 끌거나 위아래로 끌면 실이 나아가지 않는다"
    have(p, record()); at(p, 'v-weave1'); x, y = p.js("[sil.hand.x,sil.hand.y]")
    for dx, dy in ((-150, 0), (0, -200), (0, 120)):
        p.finger('down', x, y); [(p.finger('move', *p.inside(x + dx * i / 12, y + dy * i / 12)), time.sleep(.02)) for i in range(1, 13)]; p.finger('up'); time.sleep(.5); s = peek(p)['bands'][0]['s']; assert s < .12 and now(p) == 'v-weave1', (dx, dy, s)
def taps(p):
    "매듭을 톡 눌러도 끝까지 간다(손짓 여덟 가지)"
    have(p, record())
    for id in GRIP[p.half::2]: at(p, id); tapknot(p); to(p, 'v-again' if id == 'v-last' else STEPS[STEPS.index(id) + 1], 9)
def less(p):
    "당기다 셋에 하나를 못 넘기고 놓으면 되돌아가고, 다시 당기면 된다"
    have(p, record())
    for id in ('v-first', 'v-tight', 'v-last'): at(p, id); drag(p, .22); time.sleep(1.6); assert now(p) == id and p.js('sil.st.p') < .03 and tip(p), (id, now(p), p.js('sil.st.p'), tip(p)); drag(p, 1); to(p, 'v-again' if id == 'v-last' else STEPS[STEPS.index(id) + 1], 9)
def short(p):
    "큰 단추를 0.09~0.8초 눌렀다 떼도, 스페이스를 0.5초 눌러도 손짓마다 끝까지 간다"
    bad = []; have(p, record())
    for id in ('v-first', 'v-weave1', 'v-weave4', 'v-tight', 'v-last')[p.half::3]:
        for ms in (90, 300, 500, 800, 'key'):
            at(p, id, .6)
            if ms == 'key': p.js("document.activeElement.blur()"); p.g.keyboard.down(' '); time.sleep(.5); p.g.keyboard.up(' ')
            else: press(p, ms)
            try: p.g.wait_for_function(f"sil.c.step.id!=='{id}'", timeout=9000)
            except Exception: bad.append(f'{id} {ms}')
    assert not bad, f'되돌아감: {bad}'
def twice(p):
    "단추를 0.15~0.9초 사이로 두 번 눌러도 새 글을 건너뛰지 않는다"
    bad = []; have(p, record())
    for id in ('v-cloth', 'v-class'):
        for gap in (.15, .3, .5, .7, .9):
            at(p, id, 1); i = p.js('sil.st.i'); b = p.g.locator('#act').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2; t = time.time()
            for k in range(2): p.finger('down', x, y); time.sleep(.04); p.finger('up'); time.sleep(max(0, t + gap - time.time())) if not k else None
            time.sleep(.4); j = p.js('sil.st.i'); j == i + 1 or bad.append(f'{id} {gap}초 → {now(p)}({j - i:+d})')
    assert not bad, bad
def rest(p):
    "'남은 실 한 번에'를 누르면 남은 실이 함께 지나가고 조이기로 간다. 어느 걸음에서 눌러도 다섯 단이다"
    have(p, record())
    for id in (W5[1], W5[3]):
        at(p, id); assert sub(p) == '남은 실 한 번에', sub(p); p.tap('#vsub'); time.sleep(.5); assert '함께 지나가요' in text(p), text(p); to(p, 'v-tight', 9, 'pull'); q = peek(p); assert len(q['bands']) == 5 and all(b['s'] == 1 and b['gold'] for b in q['bands']) and '모두 지나갔어요' in text(p), (q['bands'], text(p))
def cases(p):
    "네 경우 모두 천이 완성되고 빈 곳이 없다: 다 한 학생, 한 차시 빠진 학생, 세 차시 빠진 학생, 번호를 안 만든 학생. 빠진 차시의 실만 물들지 않은 실이다"
    out = []
    for name, skip, dg in (('다 한', (), NUM), ('2차시 빠진', (2,), NUM), ('셋 빠진', (1, 2, 3), None), ('번호 없는', (), None))[p.half:p.half + 1]:
        rec = record(skip, dg); have(p, rec); at(p, 'v-first'); q = peek(p); warp = [any(k in rec['seen'] for k in L) for L in IDS]; weft = [k in rec['done'] for _, k in ERA]
        assert q['warp'] == warp and q['weft'] == weft and q['own'] == bool(dg), (name, q['warp'], q['weft'], q['own'])
        for k, id in enumerate(W5): # 건넨 뒤의 글: 빠진 차시만 알려요
            if k: to(p, id, 9, 'pull'); assert ('기록이 없어서 실이 물들지 않았어요' in text(p)) == (not weft[k - 1]), (name, id, text(p))
            on(p, stop=STEPS[STEPS.index(id) + 1:])
        on(p, stop=('v-cloth',)); time.sleep(1.2); q = peek(p); full = mod(p, "[m.F.fell,m.F.band.length,m.F.map.slice(0,144*120).every(v=>v!==undefined),m.F.n]"); assert len(q['bands']) == 5 and full[0] > .99 and q['tight'] == 1 and [b['gold'] for b in q['bands']] == weft, (name, q['bands'], full); assert q['digits'] == ''.join(map(str, dg or [3, 5, 3, 5, 3, 5, 3, 3])), q['digits']
        assert ('파헬벨의 번호예요' in text(p)) == (not dg) and ('문지르면' in text(p)) == (not all(q['warp'])), (name, text(p)); on(p); time.sleep(.5); out.append(name); assert p.js("JSON.parse(localStorage.getItem('sil-v1')).done.weaving") == 1
    print('     ', out)
def cloth(p):
    "천을 가로로 쓸면 곡의 이름과 소리가, 세로로 쓸면 시대의 이름과 소리가 차례로 난다. 톡 누르면 그 곡의 여덟 음이 난다"
    have(p, record()); at(p, 'v-cloth', 1.5); p.until("sil.c.S.ready('hf')&&sil.c.S.ready('o8')", 15, '소리') if p.js('!!sil.c.S.ctx') else None; x, y = spot(p, .5, .5); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(2.2); p.until("sil.c.S.ready('hf')&&sil.c.S.ready('o8')", 15, '소리'); spy(p); seen = []
    x0, y0 = spot(p, .02, .5); x1, y1 = spot(p, .98, .5); p.finger('down', x0, y0)
    for i in range(1, 61): p.finger('move', x0 + (x1 - x0) * i / 60, y0 + (y1 - y0) * i / 60); time.sleep(.03); t = peek(p)['labels']; t and t[0] not in seen and seen.append(t[0])
    p.finger('up'); a = p.js('__p.length'); assert len(seen) == 6 and a >= 40, (seen, a); e = []; x0, y0 = spot(p, .45, .03); x1, y1 = spot(p, .45, .97); p.finger('down', x0, y0)
    for i in range(1, 61): p.finger('move', x0 + (x1 - x0) * i / 60, y0 + (y1 - y0) * i / 60); time.sleep(.03); t = peek(p)['labels']; t and t[0] not in e and e.append(t[0])
    p.finger('up'); b = p.js('__p.length') - a; assert len([t for t in e if t not in seen]) == 5 and b >= 30, (e, b); print('     날실', seen, '씨실', e, '소리', a, b); time.sleep(1); n = p.js('__p.length'); x, y = spot(p, .08, .5); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(2.2); assert p.js('__p.length') == n + 8, p.js('__p.length') - n; assert level(p) > .0005
def rub(p):
    "물들지 않은 실도 문지르면 옅게 물든다. 기록은 바뀌지 않는다"
    have(p, record((1, 2, 3), None)); r = p.js("localStorage.getItem('sil-v1')"); at(p, 'v-cloth', 1.4); y = spot(p, .05, .5)[1]; x0, x1 = spot(p, .005, .5)[0], spot(p, .155, .5)[0]
    for _ in range(3): p.finger('down', x0, y); [(p.finger('move', x0 + (x1 - x0) * i / 24, y), time.sleep(.03)) for i in range(1, 25)]; p.finger('up'); time.sleep(.2)
    time.sleep(1.6); d = mod(p, '[...m.F.dye]'); assert .4 < d[0] < .7 and d[2] < .05 and d[5] > .9, d; assert '옅게 물든' in ' '.join(peek(p)['labels']), peek(p)['labels']; assert json.loads(p.js("localStorage.getItem('sil-v1')"))['seen'] == json.loads(r)['seen']
def nums(p):
    "다른 번호 여덟 개를 넣으면 다른 무늬가 된다. 음과 멜로디를 나누는 법은 3차시 활동과 똑같다"
    seen = {}; D = [NUM, [3, 5, 3, 5, 3, 5, 3, 3], [8] * 8, [3] * 8, [5] * 8, [8, 3, 5, 8, 5, 3, 8, 3]]
    for d in D: have(p, record((), d)); at(p, 'v-cloth', .6); q = mod(p, "m.F.map.slice(0,144*24).join('')"); seen[q] = d
    assert len(seen) == len(D), len(seen); assert p.js("Promise.all([import('/sil/js/scenes/weaving-parts.js'),import('/sil/js/scenes/weaving-song.js'),fetch('/sil/lesson/3/mine.js').then(r=>r.text())]).then(([a,b,t])=>{const s=t.slice(t.indexOf('const CHD')>0?t.indexOf('const CHD'):0);return JSON.stringify(a.CELL)+'|'+b.lap.toString().length})").startswith('[{"3":')
    a = p.js("""(async()=>{const t=await (await fetch('/sil/lesson/3/mine.js')).text(),L=t.split('\\n'),i=L.findIndex(l=>/lap\\s*=|function lap/.test(l)),part=L.slice(0,i+8).join('\\n');const P=await import('/sil/js/scenes/weaving-parts.js'),Q=await import('/sil/js/scenes/weaving-song.js');const M=await import('/sil/lesson/3/mine.js');return [JSON.stringify(M.CELL)===JSON.stringify(P.CELL),!!M.lap&&[0,1,2].every(k=>[[8,3,5,8,5,3,8,5],[3,3,5,5,8,8,3,8]].every(D=>JSON.stringify(M.lap(D,k,8))===JSON.stringify(Q.lap(D,k,8)))),!!M.lap]})()"""); print('     3차시와 같은지 [음, 멜로디, 견줌]', a); assert a[0] and (a[1] or not a[2]), a
def fill(p, D):
    for d in D: p.tap(f'#vpad .d:nth-child({(3, 5, 8).index(d) + 1})'); time.sleep(.06)
def board(p):
    "칠판: 큰 단추로 넣고 지우고, 세 벌만 넣어도 천이 다 차고 함께 울린다. 단을 누르면 그 모둠이 쉬고, 베이스를 빼면 낮은 소리가 사라진다"
    have(p, {}); at(p, 'v-first'); p.tap('#vsub'); to(p, 'v-enter', 5, 'wait'); time.sleep(1.6); fill(p, [3, 5, 8, 5, 3, 8, 5, 3]); time.sleep(.4); q = peek(p); assert [b['D'] for b in q['bands']] == ['35853853'] and act(p) == '함께 울리기', (q['bands'], act(p)); p.g.keyboard.press('8'); p.g.keyboard.press('3'); time.sleep(.3); assert peek(p)['bands'][1]['D'] == '83' and act(p) == '', (peek(p)['bands'], act(p)) # 덜 찬 단이 있으면 큰 단추는 쉬어요
    for _ in range(2): p.tap('#vpad .e:nth-child(1)'); time.sleep(.15)
    assert len(peek(p)['bands']) == 1, peek(p)['bands']
    for n in (2, 3): p.tap('#vpad .e:nth-child(2)'); time.sleep(1.8); assert len(peek(p)['bands']) == n
    f = mod(p, '[m.F.fell,m.F.band.length]'); assert f[0] > .99, f; time.sleep(.5); spy(p); p.tap('#act'); to(p, 'v-ring', 4); assert p.js("document.querySelector('#vpad').hidden"); time.sleep(12.5); pos = mod(p, '[0,1,2].map(g=>m.inside().C.pos(g))'); assert all(x >= 0 for x in pos) and len(set(int(x) % 8 for x in pos)) == 1, pos; assert '여덟 박' in text(p); assert peek(p)['labels'] == ['1모둠', '보기 1', '보기 2'], peek(p)['labels']
    x, y = spot(p, .5, .5); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.3); assert mod(p, '!!m.inside().C.off[1]'); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.2); assert not mod(p, '!!m.inside().C.off[1]'); assert sub(p) == '베이스 빼기'; p.tap('#vsub'); time.sleep(.5); n = p.js('__p.length'); time.sleep(1.6); L = p.js(f'__p.slice({n})'); assert L and not [q for q in L if q[2] in ('low', 'wv8')] and sub(p) == '베이스 넣기', (L, sub(p))
    a = level(p, 20); p.tap('#act'); to(p, 'v-heard', 4); time.sleep(1.4); b = level(p); assert b < a * .2 and '하나의 음악' in text(p), (a, b, text(p)); time.sleep(.5); assert sub(p) == '번호 더 넣기'; p.tap('#vsub'); to(p, 'v-enter', 4); time.sleep(.5); assert len(peek(p)['bands']) == 3
def eight(p):
    "여덟 벌까지 들어가고 아홉째는 들어가지 않는다. 모두 다른 무늬이고, 둘씩 짝지어 여덟 모둠이 함께 울리다 저절로 끝난다"
    have(p, record()); at(p, 'v-enter', 1.4)
    for n in range(1, 9): p.tap('#act' if n == 1 else '#vpad .e:nth-child(2)'); wait(p, f'q.bands.length==={n}&&q.bands[{n - 1}].D.length===8', 5); time.sleep(.45)
    p.g.keyboard.press('3'); p.tap('#vpad .e:nth-child(2)'); time.sleep(.5); q = peek(p); assert len(q['bands']) == 8 and all(len(b['D']) == 8 for b in q['bands']), q['bands']; assert mod(p, "new Set([0,1,2,3,4,5,6,7].map(k=>m.F.map.slice(k*24*144,(k+1)*24*144).join(''))).size") == 8; t = time.time(); p.tap('#act'); to(p, 'v-ring', 4); assert '두 벌씩' in text(p), text(p); time.sleep(16.5); pos = mod(p, '[0,1,2,3,4,5,6,7].map(g=>m.inside().C.pos(g))'); assert all(x >= 0 for x in pos), pos; to(p, 'v-heard', 30); print(f'     여덟 모둠의 카논 {time.time() - t:.0f}초'); time.sleep(.6); assert sub(p) == '번호 넣기' and '보기 번호로 지은' in text(p), sub(p); p.tap('#vsub'); to(p, 'v-enter', 4); time.sleep(.6); assert peek(p)['bands'] == [], peek(p)['bands'] # 보기 번호뿐이면 비우고 모둠의 번호를 받아요
def keep(p):
    "칠판에 넣은 번호는 앞뒤로 오가도 남고, 기기에는 저장하지 않는다. 내 천으로 돌아갔다 와도 그대로다"
    have(p, record()); at(p, 'v-class', 1.3); keys = p.js("JSON.stringify(localStorage)"); p.tap('#act'); to(p, 'v-enter'); time.sleep(1.5); fill(p, NUM); p.tap('#vpad .e:nth-child(2)'); time.sleep(2.4); p.tap('#act'); to(p, 'v-ring'); time.sleep(1); p.tap('#back'); time.sleep(1.1); assert now(p) == 'v-enter' and len(peek(p)['bands']) == 2, (now(p), peek(p)['bands']); p.tap('#back'); time.sleep(1.1); q = peek(p); assert now(p) == 'v-class' and len(q['bands']) == 5 and q['bands'][0]['D'] == ''.join(map(str, NUM)), (now(p), q['bands']); p.tap('#act'); to(p, 'v-enter'); time.sleep(.8); assert len(peek(p)['bands']) == 2; assert p.js("JSON.stringify(localStorage)") == keys
def jump(p):
    "걸음마다 주소로 바로 열어도 그 걸음의 무대가 서고 거기서 끝까지 갈 수 있다"
    bad = []; have(p, record())
    for id in STEPS[p.half::5]:
        at(p, id, .7); q = peek(p); w = [mod(p, 'm.F.n'), p.js('!!sil.world')]; w[0] > 100 or bad.append((id, w)); try_(p, bad, id)
    assert not bad, bad
def try_(p, bad, id):
    try: on(p, 60)
    except AssertionError as e: bad.append((id, str(e)))
def back(p):
    "'이전 장면'으로 한 걸음씩 되돌아가도 그 걸음의 무대가 서고, 다시 앞으로 갈 수 있다"
    have(p, record()); at(p, 'v-first'); at(p, 'v-end'); L = []
    while now(p) != 'v-first': b = now(p); p.tap('#back'); time.sleep(.75); q = peek(p); L.append((now(p), len(q['bands']), round(q['un']))); assert now(p) != b and len(L) < 24, f'{b}에서 막힘'
    want = {'v-tight': 5, 'v-cloth': 5, 'v-class': 5, **{f'v-weave{k + 1}': k + 1 for k in range(5)}}; assert not p.errs and all(n in (want[i], want[i] - 1) for i, n, u in L if i in want), (p.errs, L); drag(p); to(p, 'v-weave1', 9, 'pull'); time.sleep(.4); drag(p); to(p, 'v-weave2', 9)
def quiet(p):
    "소리가 나는 중에 다른 자리로 가거나 자리를 비우면 멎는다"
    have(p, record()); at(p, 'v-enter', 1.4); p.tap('#act'); time.sleep(2.4); p.tap('#act'); to(p, 'v-ring'); time.sleep(4); a = level(p, 20); p.js("sil.open('air')"); time.sleep(1.6); b = level(p); vis = p.js("[...document.querySelectorAll('#vl span,#vl i')].filter(e=>+e.style.opacity>0).length+(document.querySelector('#vsub').hidden?0:1)+(document.querySelector('#vpad').hidden?0:1)"); assert a > .002 and b < a * .2 and vis == 0 and not mod(p, 'm.inside().C.run'), (a, b, vis)
    at(p, 'v-cloth', 1.2); p.tap('#vsub'); time.sleep(.9); d = level(p, 20); p.js("window.dispatchEvent(new CustomEvent('classroom:away'));document.dispatchEvent(new CustomEvent('classroom:away'))"); time.sleep(1.4); c = level(p); assert c < d * .1 and now(p) == 'v-cloth', (c, d); assert mod(p, 'm.G.on') and sub(p) == '한 줄씩 듣기', '돌아와서 단추가 없음'; p.tap('#act'); to(p, 'v-class', 4)
def blink(p):
    "무대가 보이는 중에 그림 장치가 끊겼다 돌아와도 그 걸음에서 이어진다"
    have(p, record())
    for id in ('v-weave3', 'v-cloth', 'v-last'):
        at(p, id); p.blink(); time.sleep(1); assert now(p) == id and p.js('!!sil.world&&!sil.c.still'), f'{id} → {now(p)}'; p.js("sil.world.gl.getError()"); time.sleep(.3); assert p.js("sil.world.gl.getError()") == 0, id; im = Image.open(io.BytesIO(p.g.screenshot())).convert('L'); n = sum(im.crop((int(p.size[0] * .4), 60, p.size[0], p.size[1] - 100)).histogram()[70:]); assert n > 200, (id, '그림이 비어 있음', n)
    on(p)
def turn(p):
    "가운데에서 기기를 돌려도 매듭이 화면 안에 있고 이어서 할 수 있다"
    have(p, record()); at(p, 'v-weave2')
    for size in ((820, 1180), (1180, 820), (390, 844)): p.g.set_viewport_size({'width': size[0], 'height': size[1]}); p.size = size; time.sleep(1.2); x, y = p.js('[sil.hand.x,sil.hand.y]'); assert 0 < x < size[0] and 60 < y < size[1] - 60 and not p.errs, (size, x, y, p.errs)
    drag(p); to(p, 'v-weave3', 9, 'pull')
def pupil(p):
    "학생으로 앞 자리에서 들어와 끝까지 간다. 칠판은 없고, 끝에 닿아야 done.weaving만 적힌다. 점수와 다른 기록, 저장 이름은 그대로다"
    p.open('air'); p.login(); p.seed({'seen': {'air': 1}, 'digits': NUM}); p.js("sil.open('weaving')"); to(p, 'v-first', 20, 'pull'); time.sleep(.8); assert not sub(p) and p.js("sil.U.filter(o=>o.id==='v-enter').length") == 0; keys = sorted(p.js("Object.keys(localStorage)")); r = p.rec(); t0 = time.time(); seen = []
    while now(p) != 'v-end' and time.time() - t0 < 120:
        m, s = p.js('sil.st.mode'), now(p); s in seen or seen.append(s); 'weaving' not in (p.rec().get('done') or {}) or s == 'v-end' or p.errs.append('일찍 적힘 ' + s)
        if m == 'pull' and p.js('sil.st.p') < .02: time.sleep(.3); drag(p)
        elif m == 'wait': time.sleep(.6); p.tap('#act')
        time.sleep(.2)
    time.sleep(.8); n = p.rec(); drop = lambda d: {k: v for k, v in d.items() if k not in ('done', 'at')}; assert drop(n) == drop(r) and n['done'].get('weaving') == 1 and {k: v for k, v in n['done'].items() if k != 'weaving'} == {k: v for k, v in (r.get('done') or {}).items() if k != 'weaving'}, (r, n); assert set(p.js("Object.keys(localStorage)")) - set(keys) <= {'sil-v1'}; print(f'     {len(seen)}걸음 {time.time() - t0:.0f}초', act(p)); p.tap('#act'); time.sleep(.6); assert p.js("(e=>!!e&&(e.open||e.checkVisibility()))(document.querySelector('#index'))"), '차례가 안 열림'
def told(p):
    "4차시를 안 보낸 학생에게는 끝에서 안 보냈다고 말하고, 그 글이 휴대폰 크기 넷에서도 천, 단추와 닿지 않는다(보낸 학생은 s5_late.py의 after4)"
    p.enter({**record(), 'sent': {}}); p.until('window.sil&&sil.all', 25); p.js("sil.open('weaving')"); to(p, 'v-first', 20, 'pull')
    for w, h in ((390, 844), (360, 640), (320, 568), (820, 1180)):
        p.g.set_viewport_size({'width': w, 'height': h}); time.sleep(.8)
        for id in ('v-first', 'v-end'):
            p.js(f"sil.go(sil.U.findIndex(o=>o.id==='{id}'),true)"); time.sleep(1); assert ('아직 선생님께 보내지 않았어요' in text(p)) == (id == 'v-end'), (w, h, id, text(p)); top, bot = p.js("[document.querySelector('#say').getBoundingClientRect().top,document.querySelector('#say').getBoundingClientRect().bottom]"); assert bot <= p.js("document.querySelector('#act').getBoundingClientRect().top"), (w, h, id)
            if id == 'v-end': low = max(spot(p, a, 0)[1] for a in (0, 1)); assert top > low, (w, h, top, low)
def gone(p):
    "순서 파일에서 이 장면의 file을 빼면 장면만 사라지고 앞 자리까지는 그대로다"
    from walk import SIL
    raw = (SIL / 'js/order.js').read_text('utf8'); rows = "[...new Set(sil.U.map((o)=>o.row.id))].slice(-2).join()"; got = []
    for t in (raw, raw.replace("file: 'weaving', ", '')):
        p.g.unroute_all(); p.g.route('**/js/order.js', lambda r, _, t=t: r.fulfill(body=t, content_type='text/javascript; charset=utf-8')); p.g.goto('about:blank'); p.open('air'); p.until("sil.all", 25); time.sleep(.5); got.append(p.js(rows).split(','))
    assert got[0][-1] == 'weaving' and got[1][-1] == got[0][0] and not p.errs, (got, p.errs)
def lighter(p):
    "화면이 느려져 실을 줄여도(2800 → 1700 → 1000) 천과 손짓이 그대로다"
    u = p.url; have(p, record())
    for n in (0, 1, 2): p.url = u + f'&light={n}'; at(p, 'v-first'); assert p.js('sil.world.N') == (2800, 1700, 1000)[n]; drag(p); to(p, 'v-weave1', 9, 'pull'); assert mod(p, 'm.F.n') >= 288 and not p.errs
def lack(p):
    "판화를 못 받아도, 악기 소리를 못 받아도 막히지 않고 끝까지 간다"
    have(p, record())
    for what in ('**/weaving/era.webp', '**/a/o8*', '**/a/hf*'): p.g.unroute_all(); p.g.route(what, lambda r: r.abort()); at(p, 'v-first', .5); on(p, 90, BOARD[:1]); assert now(p) in BOARD, now(p)
    p.errs[:] = [e for e in p.errs if 'ERR_FAILED' not in str(e) and 'Failed to load' not in str(e)]
def tabs(p):
    "키보드만으로: Tab으로 둘째 단추와 번호판에 닿고, 그 위에서 스페이스는 그 단추를 누른다. 화살표로 천의 소리를 고른다"
    have(p, record()); at(p, 'v-cloth', 1.2); p.js("document.querySelector('#vsub').focus()"); p.g.keyboard.press('Space'); time.sleep(.5); assert now(p) == 'v-cloth' and peek(p)['labels'], peek(p)['labels']; time.sleep(2); L = []
    for k in ('ArrowRight', 'ArrowRight', 'ArrowUp', 'ArrowUp'): p.g.keyboard.press(k); time.sleep(.5); L += peek(p)['labels']
    assert len(set(L)) == 4, L; seen = []
    for _ in range(13): p.g.keyboard.press('Tab'); seen.append(p.js("document.activeElement.id||document.activeElement.className||document.activeElement.tagName"))
    assert 'act' in seen and 'vsub' in seen, seen; at(p, 'v-enter', 1.2); p.js("document.querySelector('#vpad .d:nth-child(3)').focus()"); p.g.keyboard.press('Space'); time.sleep(.2); p.g.keyboard.press('Enter'); time.sleep(.2); p.g.keyboard.press('5'); time.sleep(.2); assert [b['D'] for b in peek(p)['bands']] == ['885'], peek(p)['bands']; p.g.keyboard.press('Backspace'); time.sleep(.2); assert peek(p)['bands'][0]['D'] == '88'
def flat(p):
    "3D가 안 되는 기기에서도 같은 천이 평면으로 짜이고, 손으로 끝까지 간다"
    have(p, record()); at(p, 'v-first', .6); t = time.time()
    while now(p) != 'v-end' and time.time() - t < 80:
        m = p.js('sil.st.mode'); s = now(p); assert peek(p)['flat'] and p.js('sil.c.still'), s
        if m == 'pull' and p.js('sil.st.p') < .02: time.sleep(.3); drag(p)
        elif m == 'wait': time.sleep(.5); p.tap('#act')
        time.sleep(.2)
    assert now(p) == 'v-end' and p.js("document.querySelectorAll('#vcv').length") == 1; p.js("sil.open('air')"); time.sleep(.8); assert p.js("document.querySelectorAll('#vcv').length") == 0
def eaten(p):
    "빠르게 쓸고 난 바로 다음에 단추를 눌러도 삼키지 않는다"
    bad = []; w, h = p.size; have(p, record())
    for id in ('v-weave2', 'v-cloth', 'v-enter'):
        at(p, id); b = p.g.locator('#snd').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
        for dx, dy in ((-120, 8), (8, -200)):
            for gap in (.05, .2): p.js('void(__e.length=0)'); swipe(p, w * .5, h * .5, w * .5 + dx, h * .5 + dy); time.sleep(gap); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.25); 'snd' in p.js('__e.join()') or bad.append(f'{id} {dx},{dy} {gap}')
    assert not bad, f'삼킴 {bad}'

def lull(p): p.until("(()=>{const w=sil.c.T;return new Promise(r=>setTimeout(()=>r(sil.c.T===w),700))})()", 40, '그리기가 쉬기') # 손대지 않으면 그리기가 쉬어요
def peep(p): p.tap('#btIndex'); time.sleep(.6); p.tap('#index .x'); time.sleep(.7)
def doze(p):
    "가만히 두어 그리기가 쉰 뒤에 '차례'를 열었다 닫아도 번호판, 둘째 단추, 이름, 숫자 글쇠, 안내 글의 바탕이 돌아온다"
    have(p, record()); at(p, 'v-weave1'); lull(p); peep(p); assert p.js("document.body.classList.contains('vt')") and tip(p), tip(p)
    at(p, 'v-cloth'); lull(p); peep(p); assert sub(p) == '한 줄씩 듣기', sub(p)
    at(p, 'v-enter', 1.4); fill(p, NUM); lull(p); peep(p); assert not p.js("document.querySelector('#vpad').hidden") and p.js("[...document.querySelectorAll('#vl span')].some(e=>+e.style.opacity>0)"); p.g.keyboard.press('3'); time.sleep(.3); assert [b['D'] for b in peek(p)['bands']] == [''.join(map(str, NUM)), '3'], peek(p)['bands']
def fresh(p):
    "첫 걸음에서 바로 칠판으로 가도 천의 윗줄이 보이고, '다음 반 준비하기'를 누르면 앞 반의 번호가 남지 않는다"
    have(p, record()); at(p, 'v-first'); p.tap('#vsub'); to(p, 'v-enter', 5, 'wait'); time.sleep(1); q = peek(p); assert q['mine'] == 1 and q['eng'] == 0, (q['mine'], q['eng']); fill(p, NUM); time.sleep(.4)
    p.tap('#btIndex'); time.sleep(.5)
    for _ in range(2): p.js("document.querySelector('#btNext').scrollIntoView({block:'center'})"); time.sleep(.6); p.tap('#btNext'); time.sleep(.6)
    time.sleep(1.5); assert row(p) != 'weaving', row(p); p.js("sil.open('weaving')"); to(p, 'v-first', 20, 'pull'); time.sleep(.6); p.tap('#vsub'); to(p, 'v-enter', 5, 'wait'); time.sleep(.6); assert peek(p)['bands'] == [], peek(p)['bands']
def demo(p):
    "칠판을 건너뛰었다가 되돌아오면 보기 번호라고 말하고, 나가면 보기 번호가 남지 않는다"
    have(p, record()); at(p, 'v-class', 1.2); p.tap('#vsub'); to(p, 'v-last', 5); time.sleep(.6); p.tap('#back'); to(p, 'v-heard', 5); t = text(p); assert '보기 번호로 지은' in t and '서로 듣지' not in t and sub(p) == '번호 넣기', (t, sub(p)); time.sleep(.8); p.tap('#act'); to(p, 'v-last', 5); time.sleep(.9); q = peek(p); assert len(q['bands']) == 5 and q['bands'][0]['D'] == ''.join(map(str, NUM)), q['bands']
    p.tap('#back'); to(p, 'v-heard', 5); time.sleep(.6); p.tap('#vsub'); to(p, 'v-enter', 5); time.sleep(.8); assert peek(p)['bands'] == [], peek(p)['bands']; at(p, 'v-class', 1.2); p.tap('#vsub'); to(p, 'v-last', 5); time.sleep(.6); on(p); assert '베이스에 걸면' in text(p), text(p)
def pause(p):
    "카논이 울리는 중에 '차례'를 열면 멈추고, 닫아도 다음으로 넘어가지 않고 다시 들을 수 있다. 숫자 글쇠로 모둠을 쉬게 한다"
    have(p, record()); at(p, 'v-enter', 1.4)
    for n in (1, 2, 3): p.tap('#vpad .e:nth-child(2)'); wait(p, f'q.bands.length==={n}&&q.bands[{n - 1}].D.length===8', 5); time.sleep(.8)
    p.tap('#act'); to(p, 'v-ring', 4); assert '한 벌씩' in text(p), text(p); time.sleep(2.5); p.g.keyboard.press('2'); time.sleep(.2); assert mod(p, '[0,1,2].map(g=>!!m.inside().C.off[g])') == [False, True, False]; x, y = spot(p, .5, .2); p.finger('down', x, y); time.sleep(.8); p.finger('up'); time.sleep(.2); assert mod(p, '!!m.inside().C.off[0]'), '오래 누르면 안 쉼'
    peep(p); time.sleep(1); assert now(p) == 'v-ring' and sub(p) == '다시 듣기' and not mod(p, 'm.inside().C.run') and '멈췄어요' in text(p) and act(p) == '이어서', (now(p), sub(p), text(p), act(p)); p.tap('#vsub'); time.sleep(1.2); assert now(p) == 'v-ring' and mod(p, 'm.inside().C.run') and sub(p) == '베이스 빼기' and act(p) == '멈추고 이어서' and '멈췄어요' not in text(p), (now(p), sub(p), act(p))
def groups(p):
    "모둠이 부른 번호 세 벌이면 모둠의 음악이라고 말한다. 끝에서 되돌아와도 보던 천 그대로이고, 칠판을 건너뛰었으면 내 천이 남는다"
    have(p, record()); at(p, 'v-enter', 1.4)
    for d in (NUM, [3, 5, 8, 5, 3, 8, 5, 3], [5, 5, 3, 8, 3, 5, 8, 8]): fill(p, d); time.sleep(.8)
    p.tap('#act'); to(p, 'v-ring', 4); t = text(p); assert '모둠마다 여덟 박씩' in t and peek(p)['labels'] == ['1모둠', '2모둠', '3모둠'], (t, peek(p)['labels']); time.sleep(1); p.tap('#act'); to(p, 'v-heard', 4); assert '서로 듣지 않고' in text(p), text(p); on(p); assert '모둠마다 다른 번호가' in text(p), text(p)
    for id in ('v-again', 'v-last'): p.tap('#back'); to(p, id, 5); time.sleep(.6); assert len(peek(p)['bands']) == 3, (id, peek(p)['bands'])
    p.js("sil.open('weaving')"); to(p, 'v-first', 9, 'pull'); time.sleep(.5); p.tap('#vsub'); to(p, 'v-enter', 5, 'wait'); time.sleep(.8); p.g.keyboard.press('8'); time.sleep(.2); assert len(peek(p)['bands']) == 4; p.tap('#back'); to(p, 'v-class', 5); time.sleep(.8); p.tap('#vsub'); to(p, 'v-last', 5); time.sleep(.6); drag(p); to(p, 'v-again', 9, 'pull'); time.sleep(.6); p.tap('#back'); to(p, 'v-last', 5); time.sleep(.6); q = peek(p); assert [b['D'] for b in q['bands']] == [''.join(map(str, NUM))] * 5, q['bands']
def mix(p):
    "보기 번호와 모둠의 번호가 섞여도 이름표가 맞고, 숫자 글쇠는 이름표의 번호를 따른다. 보기 번호가 들어가는 중에 눌러도 빈 단이 생기지 않는다"
    have(p, record()); at(p, 'v-enter', 1.4); B = lambda: [(b['D'], n) for b, n in zip(peek(p)['bands'], peek(p)['labels'])]
    p.g.keyboard.press('3'); time.sleep(.3); assert not p.g.is_visible('#vpad .e:nth-child(2)') and p.g.is_visible('#vpad .e:nth-child(1)'); p.tap('#vpad .e:nth-child(1)'); time.sleep(.7); assert B() == [] and p.g.is_visible('#vpad .e:nth-child(2)'), B() # 덜 찬 단에서는 '보기 번호 넣기'가 없어요
    p.tap('#act'); wait(p, 'q.bands.length===1&&q.bands[0].D.length>=2'); p.g.keyboard.press('8'); time.sleep(.5); assert B() == [('35353533', '보기 1'), ('8', '1모둠')], B()
    fill(p, NUM[1:]); fill(p, NUM[::-1]); time.sleep(.8); assert B() == [('35353533', '보기 1'), (''.join(map(str, NUM)), '1모둠'), (''.join(map(str, NUM[::-1])), '2모둠')] and act(p) == '함께 울리기', (B(), act(p))
    p.tap('#act'); to(p, 'v-ring', 4); time.sleep(.6); p.g.keyboard.press('1'); time.sleep(.2); assert mod(p, '[0,1,2].map(g=>!!m.inside().C.off[g])') == [False, True, False] and '그 모둠이' in p.js("document.querySelector('#hit').getAttribute('aria-label')"); time.sleep(.6); p.tap('#act'); to(p, 'v-heard', 4); assert sub(p) == '번호 더 넣기', sub(p)
LED = "[...document.querySelectorAll('#vled .r')].filter(r=>!r.hidden).map(r=>[...r.querySelectorAll('.g,.c')].map(e=>e.textContent).join(''))"
def led(p): time.sleep(.25); return p.js(LED)
def cell(k, c): return f'#vled .r[data-k="{k}"] .c[data-c="{c}"]'
def rows(p): return [b['D'] for b in peek(p)['bands']]
def ledger(p):
    "칠판: 넣은 번호가 숫자로 보이고, 1모둠의 번호 하나를 고쳐도 2모둠과 3모둠은 그대로다. 장부에서도 천에서도 고치고, 그만두거나 한 모둠을 처음부터 다시 넣을 수 있다"
    A, B, C = [8, 3, 5, 5, 3, 8, 3, 5], [3, 5, 8, 5, 3, 8, 5, 3], [5, 5, 3, 8, 3, 5, 8, 8]; J = lambda *L: [''.join(map(str, x)) for x in L]; have(p, record()); at(p, 'v-enter', 1.4); assert led(p) == ['1모둠'] and '1모둠부터 차례로' in text(p) and act(p) == '보기 번호 넣기', (led(p), text(p))
    for d in (A, B, C): fill(p, d)
    n, (a, b, c) = [f'{k}모둠' for k in (1, 2, 3, 4)], J(A, B, C); assert led(p) == [n[0] + a, n[1] + b, n[2] + c, n[3]] and act(p) == '함께 울리기', led(p); assert '누르고 고치세요' in peek(p)['note'], peek(p)['note']
    p.tap(cell(0, 2)); time.sleep(.2); q = peek(p); assert q['sel'] == [0, 2, False] and '1모둠의 셋째 번호' in q['note'], q; p.tap('#vpad .d:nth-child(3)'); a = '83853835'; assert led(p)[:3] == [n[0] + a, n[1] + b, n[2] + c] and rows(p) == [a, b, c] and peek(p)['sel'] is None, (led(p), rows(p)) # 누름 두 번
    x, y = spot(p, 5.5 / 8, 1.5 / mod(p, 'm.F.Bf')); p.finger('down', x, y); time.sleep(.05); p.finger('up'); time.sleep(.3); assert peek(p)['sel'] == [1, 5, False], peek(p)['sel']; p.tap('#vpad .d:nth-child(1)'); b = b[:5] + '3' + b[6:]; time.sleep(.2); assert rows(p) == [a, b, c], rows(p) # 천의 칸을 눌러서
    p.tap(cell(2, 0)); time.sleep(.2); assert p.js("[...document.querySelectorAll('#vpad .e')].map(e=>e.textContent).join()") == '그대로 두기,3모둠 처음부터'; p.tap('#vpad .e:nth-child(1)'); time.sleep(.2); assert rows(p) == [a, b, c] and peek(p)['sel'] is None
    p.tap(cell(1, 3)); time.sleep(.1); p.tap('#vpad .e:nth-child(2)'); time.sleep(.2); assert peek(p)['sel'] == [1, 0, True]; fill(p, C[:3]); time.sleep(.2); assert rows(p) == [a, b, c] and led(p)[1] == n[1] + c[:3] and '여덟 개를 다 넣어야' in peek(p)['note'], (rows(p), led(p)); fill(p, C[3:]); time.sleep(.2); assert rows(p) == [a, c, c] and peek(p)['sel'] is None and peek(p)['labels'] == n[:3], rows(p)
    p.tap('#vled .r[data-k="0"] .g'); time.sleep(.2); assert peek(p)['sel'] == [0, 0, True]; fill(p, [3]); time.sleep(.2); assert '둘째 번호를 이어서' in peek(p)['note']; p.tap('#vpad .e:nth-child(1)'); time.sleep(.2); assert peek(p)['sel'] == [0, 0, True]; p.tap('#vpad .e:nth-child(1)'); time.sleep(.2); assert rows(p) == [a, c, c] and led(p)[0] == n[0] + a and peek(p)['sel'] is None; time.sleep(.6) # 이름을 눌러서, 가다가 그만두기
    fill(p, [8, 5]); time.sleep(.2); assert rows(p)[3] == '85' and act(p) == '' and led(p)[3] == n[3] + '85', rows(p); p.tap(cell(0, 0)); time.sleep(.1); fill(p, [8]); time.sleep(.2); assert rows(p) == [a, c, c, '85'], rows(p); fill(p, [3]); time.sleep(.2); assert rows(p)[3] == '853', rows(p) # 넣던 자리로 돌아가요
    for _ in range(3): p.tap('#vpad .e:nth-child(1)'); time.sleep(.08)
    fill(p, A); p.tap('#act'); time.sleep(.3); assert now(p) == 'v-enter', '여덟째 번호 바로 뒤에 시작됨'; time.sleep(.5); p.tap('#act'); to(p, 'v-ring', 4)
def undo(p):
    "칠판: 한 모둠을 다시 넣다가 그 가운데 하나를 고쳐도 넣던 자리로 돌아간다. '그대로 두기'를 두 번 눌러도, 고친 바로 뒤에 '지우기'를 눌러도 다른 모둠의 번호가 지워지지 않는다. 누른 단추 위에 남은 스페이스가 그 단추를 또 누르지 않는다. 보기 단을 모둠의 번호로 바꿔도 다른 모둠의 이름은 그대로다"
    A, B, C = [8, 3, 5, 5, 3, 8, 3, 5], [3, 5, 8, 5, 3, 8, 5, 3], [5, 5, 3, 8, 3, 5, 8, 8]; a, b, c = [''.join(map(str, x)) for x in (A, B, C)]; e1, K = '#vpad .e:nth-child(1)', p.g.keyboard; have(p, record()); at(p, 'v-enter', 1.4)
    for d in (A, B, C): fill(p, d)
    p.tap('#vled .r[data-k="0"] .g'); fill(p, [3, 5, 3]); p.tap(cell(0, 2)); time.sleep(.15); assert peek(p)['sel'] == [0, 2, False]; fill(p, [8]); time.sleep(.15); assert peek(p)['sel'] == [0, 3, True], peek(p)['sel']; K.press('ArrowLeft'); time.sleep(.1); K.press('Escape'); time.sleep(.1); assert peek(p)['sel'] == [0, 3, True], peek(p)['sel']; fill(p, B[3:]); time.sleep(.2); assert rows(p) == [b, b, c] and peek(p)['sel'] is None, rows(p)
    p.tap(e1); time.sleep(.15); assert peek(p)['sel'] == [0, 7, False] and rows(p) == [b, b, c]; p.tap(e1); p.tap(e1); time.sleep(.2); assert rows(p) == [b, b, c] and peek(p)['sel'] is None, rows(p) # 고친 바로 뒤의 지우기, 두 번 누르기
    p.tap('#vled .r[data-k="0"] .g'); fill(p, B[:3]); p.tap(cell(0, 0)); time.sleep(.1); p.tap(e1); p.tap(e1); time.sleep(.15); assert peek(p)['sel'] == [0, 3, True], peek(p)['sel']; p.tap(cell(0, 0)); fill(p, [5]); p.tap(e1); time.sleep(.15); assert peek(p)['sel'] == [0, 0, False], peek(p)['sel']; fill(p, B[:1]); time.sleep(.1); assert peek(p)['sel'] == [0, 3, True]; fill(p, B[3:]); time.sleep(.2); assert rows(p) == [b, b, c], rows(p) # 다시 넣는 중에도 같아요
    p.tap(cell(1, 2)); p.tap(cell(1, 2)); time.sleep(.15); assert peek(p)['sel'] == [1, 2, False]; time.sleep(.6); p.tap(cell(1, 2)); time.sleep(.15); assert peek(p)['sel'] is None; time.sleep(.6) # 두 번 눌러 골라도 골라져 있고, 한참 뒤에 다시 누르면 풀려요
    p.tap(cell(0, 1)); fill(p, [8]); time.sleep(.1); assert rows(p)[0] == b[0] + '8' + b[2:]; p.tap(e1); time.sleep(.15); assert peek(p)['sel'] == [0, 1, False] and rows(p) == [b, b, c], rows(p); p.tap(e1); time.sleep(.15); assert peek(p)['sel'] is None and rows(p) == [b, b, c]; time.sleep(.6); p.tap(cell(0, 1)); fill(p, [5]); time.sleep(.7); assert rows(p) == [b, b, c]
    p.tap(cell(0, 2)); time.sleep(.1); K.press('8'); time.sleep(.7); K.press('Space'); to(p, 'v-ring', 4); time.sleep(.6); p.tap('#back'); to(p, 'v-enter', 5); time.sleep(.9); p.tap('#vled .r[data-k="1"] .g'); time.sleep(.1)
    for d in b: K.press(d); time.sleep(.03)
    K.press('Space'); time.sleep(1.5); assert rows(p) == [b, b, c] and now(p) == 'v-enter', (rows(p), now(p))
    fill(p, [3, 5]); p.tap(cell(0, 0)); time.sleep(.1)
    for _ in range(9): K.down('Backspace'); time.sleep(.03)
    K.up('Backspace'); time.sleep(.2); assert rows(p) == [b, b, c, '35'], rows(p)
    have(p, record()); at(p, 'v-enter', 1.4); p.tap('#act'); time.sleep(1.8); fill(p, A); fill(p, B); time.sleep(.2); assert peek(p)['labels'] == ['보기 1', '1모둠', '2모둠'], peek(p)['labels']; p.tap('#vled .r[data-k="0"] .g'); fill(p, C); time.sleep(.2); assert peek(p)['labels'] == ['3모둠', '1모둠', '2모둠'] and led(p)[3] == '4모둠', (peek(p)['labels'], led(p)); at(p, 'v-enter', 1.2); assert peek(p)['labels'] == ['3모둠', '1모둠', '2모둠'], peek(p)['labels']; p.tap('#act'); to(p, 'v-ring', 4); time.sleep(.6); K.press('1'); time.sleep(.2); assert mod(p, '[0,1,2].map(g=>!!m.inside().C.off[g])') == [False, True, False]
    have(p, record()); at(p, 'v-enter', 1.4); p.tap('#act'); time.sleep(2.2); p.tap('#act'); to(p, 'v-ring', 4); time.sleep(1.1); p.tap('#act'); to(p, 'v-heard', 4); time.sleep(.6); p.tap('#vsub'); to(p, 'v-enter', 4); time.sleep(.5); assert rows(p) == [] and p.js("sessionStorage.getItem('sil-board')") is None
def typed(p):
    "키보드만으로: 화살표로 고칠 번호를 고르고, 3·5·8이 아닌 글쇠는 알려 주고, 덜 찬 동안 스페이스는 시작하지 않는다. 지우는 글쇠를 누르고 있어도 앞 모둠은 지워지지 않는다"
    have(p, record()); at(p, 'v-enter', 1.4); K = p.g.keyboard; live = "document.querySelector('#live').textContent"
    for d in '8355383535853853': K.press(d); time.sleep(.03)
    K.press('8'); time.sleep(.2); K.press('Space'); time.sleep(.2); assert now(p) == 'v-enter' and rows(p) == ['83553835', '35853853', '8'] and '일곱 개 더' in peek(p)['note'], (rows(p), peek(p)['note']); K.press('4'); time.sleep(.2); assert '3, 5, 8만' in peek(p)['note'] and '3, 5, 8만' in p.js(live) and rows(p)[2] == '8', peek(p)['note']
    K.press('ArrowLeft'); time.sleep(.15); assert peek(p)['sel'] == [2, 0, False], peek(p)['sel']; K.press('ArrowLeft'); K.press('ArrowLeft'); time.sleep(.15); assert peek(p)['sel'] == [1, 6, False] and p.js(live).startswith('2모둠의 일곱째 번호 5'), (peek(p)['sel'], p.js(live)); K.press('ArrowUp'); time.sleep(.15); assert peek(p)['sel'] == [0, 6, False]; K.press('8'); time.sleep(.2); assert rows(p) == ['83553885', '35853853', '8'] and peek(p)['sel'] is None, rows(p)
    K.press('ArrowUp'); time.sleep(.1); K.press('Escape'); time.sleep(.1); assert peek(p)['sel'] is None and now(p) == 'v-enter'; K.press('5'); K.press('3')
    for _ in range(12): K.down('Backspace'); time.sleep(.03)
    K.up('Backspace'); time.sleep(.2); assert rows(p) == ['83553885', '35853853'], rows(p)
def stay(p):
    "칠판의 번호는 새로 고쳐도 이 탭에 남고 기기에는 남지 않는다. '다음 반 준비하기'나 학생 바꾸기는 이 장면을 열지 않고 눌러도 함께 지운다"
    nx = lambda: (p.tap('#btIndex'), time.sleep(.5), [(p.js("document.querySelector('#btNext').scrollIntoView({block:'center'})"), time.sleep(.6), p.tap('#btNext'), time.sleep(.6)) for _ in range(2)], time.sleep(1)); kept = "sessionStorage.getItem('sil-board')"; local = "Object.keys(localStorage).sort().join()"
    have(p, record()); at(p, 'v-enter', 1.4); was = p.js(local); fill(p, NUM); fill(p, [3, 5]); time.sleep(.3); D = rows(p); at(p, 'v-enter', 1.2); assert rows(p) == D == [''.join(map(str, NUM)), '35'] and '아까 넣은 번호' in peek(p)['note'] and p.js(local) == was, (rows(p), peek(p)['note'], p.js(local)); fill(p, [8]); time.sleep(.2); assert rows(p)[1] == '358' and '아까' not in peek(p)['note']
    fill(p, NUM[3:]); p.tap('#vpad .e:nth-child(2)'); time.sleep(1.6); at(p, 'v-enter', 1.2); assert peek(p)['labels'] == ['1모둠', '2모둠', '보기 1'], peek(p)['labels']; nx(); assert p.js(kept) is None; at(p, 'v-enter', 1.2); assert rows(p) == [], rows(p)
    fill(p, NUM); time.sleep(.2); p.g.goto('about:blank'); p.open('air'); p.until('sil.all', 25); time.sleep(1); assert p.js(kept); nx(); assert p.js(kept) is None; at(p, 'v-enter', 1.2); assert rows(p) == [], rows(p)
    fill(p, NUM); time.sleep(.2); p.js("document.dispatchEvent(new CustomEvent('classroom:switch'))"); time.sleep(.3); assert p.js(kept) is None; p.js(f"sessionStorage.setItem('sil-board','[{{\"D\":[3,4],\"X\":[]}},7]')"); at(p, 'v-enter', 1.2); assert rows(p) == [] and not p.errs, rows(p) # 망가진 기록은 버려요
def leave(p):
    "칠판: 한 모둠을 처음부터 다시 넣다가 스페이스, Esc, '원래 번호로', 이전 장면, 새로고침으로 그만두면 앞의 번호가 그대로 남는다. 덜 찬 단은 칠판 없이 이어서 갔다가 돌아와도 남는다"
    A, B = [8, 3, 5, 5, 3, 8, 3, 5], [3, 5, 8, 5, 3, 8, 5, 3]; a, b = [''.join(map(str, x)) for x in (A, B)]; g, K = '#vled .r[data-k="0"] .g', p.g.keyboard; have(p, record()); at(p, 'v-enter', 1.4); fill(p, A); fill(p, B)
    def begin(): time.sleep(.7); p.tap(g); fill(p, [5, 5, 5]); time.sleep(.3); assert rows(p)[:2] == [a, b] and led(p)[0] == '1모둠555' and act(p) == '' and "555" not in p.js("sessionStorage.getItem('sil-board').replace(/,/g,'').slice(0,20)"), (rows(p), led(p), act(p))
    begin(); K.press('Space'); time.sleep(.8); assert now(p) == 'v-enter' and '다섯 개 더 넣으면 1모둠의 번호가 바뀌어요' in peek(p)['note'] and rows(p) == [a, b], (now(p), peek(p)['note']); K.press('Escape'); assert led(p)[0] == '1모둠' + a and rows(p) == [a, b] and act(p) == '함께 울리기', led(p)
    begin(); p.tap('#vpad .e:nth-child(2)'); p.tap('#vpad .e:nth-child(2)'); assert led(p)[0] == '1모둠' + a and peek(p)['sel'] is None and len(rows(p)) == 2, led(p) # '원래 번호로'를 두 번 눌러도 보기 번호가 들어가지 않아요
    begin(); p.tap('#back'); to(p, 'v-class', 5); time.sleep(.9); p.tap('#act'); to(p, 'v-enter', 5); time.sleep(.9); assert rows(p) == [a, b] and led(p)[0] == '1모둠' + a, rows(p)
    begin(); at(p, 'v-enter', 1.4); assert rows(p) == [a, b], rows(p)
    time.sleep(.5); fill(p, [8, 5]); time.sleep(.2); p.tap('#back'); to(p, 'v-class', 5); time.sleep(.9); p.tap('#vsub'); to(p, 'v-last', 5); time.sleep(.6); p.tap('#back'); to(p, 'v-heard', 5); time.sleep(.9); assert rows(p) == [a, b] and sub(p) == '번호 더 넣기', (rows(p), sub(p)); p.tap('#vsub'); to(p, 'v-enter', 5); time.sleep(.8); assert rows(p) == [a, b, '85'] and led(p)[2] == '3모둠85', rows(p)
    have(p, record()); at(p, 'v-enter', 1.4); fill(p, [8, 5]); time.sleep(.2); p.tap('#back'); to(p, 'v-class', 5); time.sleep(.9); p.tap('#vsub'); to(p, 'v-last', 5); time.sleep(.6); p.tap('#back'); to(p, 'v-heard', 5); time.sleep(.9); assert len(rows(p)) == 3 and sub(p) == '번호 넣기', (rows(p), sub(p)); p.tap('#vsub'); to(p, 'v-enter', 5); time.sleep(.8); assert rows(p) == ['85'] and peek(p)['labels'] == ['1모둠'], (rows(p), peek(p)['labels']) # 다 찬 단이 하나도 없었으면 보기 번호로 들려주고, 넣던 단은 맡아 두었다가 돌려줘요
def low(p):
    "칠판: 전체 화면이 아닌 낮은 크롬 창에서도 여덟 모둠의 번호가 모두 숫자로 보이고 서로 겹치지 않는다. 한 단만 보이는 화면에서는 '앞 모둠'과 '다음 모둠'으로 넘겨 보고, 보기만 해서는 번호가 바뀌지 않는다"
    bad = []; box = "(()=>{const R=[...document.querySelectorAll('#vled .r,#vpad .m,#vpad .d,#vpad .e')].filter(e=>!e.hidden&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').map(e=>{const r=e.getBoundingClientRect();return [e.textContent.slice(0,12),r.left,r.top,r.right,r.bottom]}),t=Math.max(...[...document.querySelectorAll('#top button')].filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect().bottom)),k=document.querySelector('#back').getBoundingClientRect();return [R,t,parseFloat(getComputedStyle(document.querySelector('#vled .c')).fontSize),k.left]})()"
    D = [NUM, NUM[::-1]] * 4; S = [''.join(map(str, d)) for d in D]
    for w, h in ((1366, 633), (1366, 625), (1280, 593), (1280, 577), (1280, 540), (1024, 600)):
        p.g.set_viewport_size({'width': w, 'height': h}); have(p, record()); at(p, 'v-enter', 1.2); [fill(p, d) for d in D]; p.g.keyboard.press('3'); time.sleep(.4); L, t, font, k = p.js(box); led(p) == [f'{i + 1}모둠{x}' for i, x in enumerate(S)] or bad.append((w, h, '줄', led(p))); font >= 22 or bad.append((w, h, '글자', font))
        for i, (n, x0, y0, x1, y1) in enumerate(L): (x0 >= 0 and y0 >= t - 8 and x1 <= k and y1 <= h) or bad.append((w, h, '밖', n, round(y0), round(y1), round(t))); [bad.append((w, h, '겹침', n, m[0])) for m in L[i + 1:] if min(x1, m[3]) - max(x0, m[1]) > 1 and min(y1, m[4]) - max(y0, m[2]) > 1]
    T1, T2 = '#vled .t button:nth-child(1)', '#vled .t button:nth-child(2)'
    for w, h in ((820, 1180), (390, 844), (844, 390), (320, 568)):
        p.g.set_viewport_size({'width': w, 'height': h}); have(p, record()); at(p, 'v-enter', 1.2); assert not p.g.is_visible(T1); [fill(p, d) for d in D[:3]]; time.sleep(.3); assert led(p) == ['3모둠' + S[2]], led(p)
        for i in (1, 0): p.tap(T1); assert led(p) == [f'{i + 1}모둠{S[i]}'] and f'{i + 1}모둠의 번호예요' in peek(p)['note'], (w, h, led(p), peek(p)['note'])
        assert not p.g.is_visible(T1) and rows(p) == S[:3]; [p.tap(T2) for _ in range(3)]; assert led(p) == ['4모둠'] and not p.g.is_visible(T2), led(p); p.tap(T1); p.tap(T1); time.sleep(.1); p.tap(cell(1, 0)); fill(p, [3 if S[1][0] != '3' else 8]); time.sleep(.2); q = rows(p); assert q[0] == S[0] and q[2] == S[2] and q[1][1:] == S[1][1:] and q[1] != S[1] and led(p) == ['2모둠' + q[1]], (q, led(p)); p.tap('#vpad .e:nth-child(1)'); time.sleep(.2); assert rows(p) == S[:3], rows(p); p.tap('#vpad .e:nth-child(1)'); time.sleep(.7); fill(p, [8]); time.sleep(.2); assert rows(p) == S[:3] + ['8'] and led(p) == ['4모둠8'], (rows(p), led(p))
        L, t, font, k = p.js(box); [bad.append((w, h, '밖', n, round(x0), round(y0), round(x1), round(y1), round(t))) for n, x0, y0, x1, y1 in L if x0 < 0 or y0 < t - 8 or x1 > w or y1 > h]; z = [p.g.locator(q).bounding_box() for q in (T1, T2)]; [bad.append((w, h, '단추', b)) for b in z if b and b['height'] < (38 if h < 520 else 44)]
    assert not bad, bad
def skip(p):
    "칠판: 늦은 모둠을 건너뛰고 다른 모둠의 번호를 먼저 받는다. 건너뛴 모둠은 나중에 제 이름으로 들어간다. 앞 반의 번호가 남아 있으면 새로 고치지 않고 들어와도 말해 준다. NumLock이 꺼진 숫자판도 번호로 읽는다"
    O = '#vled .o:visible'; nxt = lambda: led(p)[-1]; have(p, record()); at(p, 'v-enter', 1.4); assert nxt() == '1모둠'; p.tap(O); assert nxt() == '2모둠'; [p.tap(O) for _ in range(7)]; assert nxt() == '1모둠', nxt(); fill(p, NUM); assert nxt() == '2모둠'; p.tap(O); assert nxt() == '3모둠'; fill(p, NUM[:1]); time.sleep(.2); assert not p.g.is_visible('#vled .o') and peek(p)['labels'] == ['1모둠', '3모둠'], peek(p)['labels']; fill(p, NUM[1:]); assert nxt() == '4모둠', nxt(); p.tap(O); assert nxt() == '2모둠', nxt(); fill(p, NUM); time.sleep(.2); assert peek(p)['labels'] == ['1모둠', '3모둠', '2모둠'] and nxt() == '4모둠', (peek(p)['labels'], nxt())
    fill(p, NUM[:1]); time.sleep(.2); p.tap('#vpad .e:nth-child(1)'); assert nxt() == '4모둠'; time.sleep(.7); p.tap('#act'); to(p, 'v-ring', 4); time.sleep(.8); p.g.keyboard.press('3'); time.sleep(.2); assert mod(p, '[0,1,2].map(g=>!!m.inside().C.off[g])') == [False, True, False]; time.sleep(.6); p.tap('#act'); to(p, 'v-heard', 4); time.sleep(.6); p.tap('#vsub'); to(p, 'v-enter', 4); time.sleep(.5); assert '아까' not in peek(p)['note'], peek(p)['note']
    p.js("sil.open('weaving')"); to(p, 'v-first', 9, 'pull'); time.sleep(.5); p.tap('#vsub'); to(p, 'v-enter', 5, 'wait'); time.sleep(.6); assert '아까 넣은 번호예요. 다른 반이면' in peek(p)['note'] and len(rows(p)) == 3, peek(p)['note']
    for c, k in (('Numpad3', 'PageDown'), ('Numpad5', 'Clear'), ('Numpad8', 'ArrowUp'), ('Digit3', 'Process')): p.js(f"document.querySelector('#hit').dispatchEvent(new KeyboardEvent('keydown',{{key:'{k}',code:'{c}',bubbles:true,cancelable:true}}))"); time.sleep(.1)
    assert rows(p)[3] == '3583' and peek(p)['sel'] is None, rows(p); fill(p, NUM[4:]); [fill(p, NUM) for _ in range(4)]; time.sleep(.2); assert sorted(peek(p)['labels']) == [f'{i}모둠' for i in range(1, 9)] and not p.g.is_visible('#vled .o'), peek(p)['labels']; p.g.keyboard.press('5'); time.sleep(.2); assert '다 찼어요' in peek(p)['note'] and '다음 반 준비하기' in peek(p)['note'] and len(rows(p)) == 8, peek(p)['note']
def names(p):
    "칠판의 모둠 이름이 어느 화면에서도 첫 번호를 덮지 않고 장부와도 겹치지 않는다(다섯 크기, 네 단과 여덟 단)"
    bad = []; edge = "(()=>{const L=[...document.querySelectorAll('#vl span')].filter(e=>e.textContent&&+e.style.opacity>0).map(e=>{const r=document.createRange();r.selectNodeContents(e);const q=r.getBoundingClientRect();return [e.textContent,q.left,q.right,(q.top+q.bottom)/2]});const l=document.querySelector('#vled').getBoundingClientRect();return [L,l.right,l.top]})()"
    for w, h in ((1920, 1080), (1366, 768), (1180, 820), (1024, 768), (820, 1180)):
        p.g.set_viewport_size({'width': w, 'height': h}); have(p, record()); at(p, 'v-enter', 1.2); done = 0
        for n in (4, 8):
            for _ in range(n - done): fill(p, NUM)
            done = n; time.sleep(1.2); L, r, t = p.js(edge); len(L) == n or bad.append((w, h, n, '이름 수', len(L)))
            for name, a, b, y in L: x = min(spot(p, 0, v / 40)[0] for v in range(41)); (a >= 0 and b <= x + 2 and (h > w or a >= r)) or bad.append((w, h, n, name, round(a), round(b), round(x), round(r)))
    assert not bad, bad
def order(p):
    "내 천의 다섯 단이 어느 쪽으로 건넨 단이든 왼쪽부터 내 번호와 같은 차례의 무늬다(앞뒤가 다른 번호 83553835)"
    have(p, record(digits=[8, 3, 5, 5, 3, 8, 3, 5])); at(p, 'v-cloth', 1.2); q = mod(p, "(()=>{const W=144,H=24,row=k=>[...m.F.map.slice(k*H*W,(k+1)*H*W)],R=[0,1,2,3,4].map(row),dots=r=>[0,1,2,3,4,5,6,7].map(c=>{let n=0;for(let y=0;y<H;y++)for(let x=c*18;x<c*18+18;x++)n+=r[y*W+x]?0:1;return n/12});return [R.map(r=>r.join('')===R[0].join('')),R.map(dots)]})()"); assert all(q[0]), q; assert all(d == [8, 3, 5, 5, 3, 8, 3, 5] for d in q[1]), q[1]
def slip(p):
    "실을 끝까지 끈 채 손짓이 끊겨도(다른 창, 전화) 실이 건너가고, 중간에서 끊기면 그 자리에서 이어 할 수 있다"
    have(p, record()); at(p, 'v-weave1'); drag(p, .5, False); p.js("dispatchEvent(new Event('blur'))"); p.finger('up'); time.sleep(1.2); s = peek(p)['bands'][0]['s']; assert .3 < s < .7 and act(p) == '실 건네기' and now(p) == 'v-weave1', (s, act(p)); time.sleep(.5); p.tap('#act'); to(p, 'v-weave2', 9)
    at(p, 'v-weave1'); drag(p, 1, False); p.js("dispatchEvent(new Event('blur'))"); p.finger('up'); to(p, 'v-weave2', 9)
def named(p):
    "화면 읽기 프로그램에게 걸음의 이름과 고른 소리, 다 넣은 모둠의 번호를 알린다. 내 단추 위에서 화살표를 눌러도 다른 일이 일어나지 않는다"
    have(p, record()); hit = "document.querySelector('#hit').getAttribute('aria-label')"; live = "document.querySelector('#live').textContent"
    for id, w in (('v-enter', '우리 반 천'), ('v-heard', '보기 번호로 지은 천'), ('v-cloth', '내 천'), ('v-class', '내 천')): at(p, id); assert p.js(hit).startswith(w + '. '), (id, p.js(hit))
    at(p, 'v-cloth', 1.2); p.g.keyboard.press('ArrowRight'); time.sleep(.3); assert '에어' in p.js(live) or '〈' in p.js(live), p.js(live); at(p, 'v-enter', 1.4); fill(p, NUM); time.sleep(.3); assert p.js(live) == '1모둠, 번호 ' + ' '.join(map(str, NUM)), p.js(live)
    p.js("document.querySelector('#vpad .e').focus()")
    for k in ('ArrowRight', 'ArrowDown'): p.g.keyboard.press(k); time.sleep(.4)
    assert now(p) == 'v-enter' and len(peek(p)['bands']) == 1, (now(p), peek(p)['bands'])
def ink(p):
    "4차시 제출의 밝은 종이와 배우는 글을 지나와도 이 장면의 글, 안내, 단추가 어두운 화면에서 읽힌다(대비 4.5 넘게)"
    from s5_late import CLEAR
    p.act('send4/0'); p.tap('#btSkip'); p.reading('ending'); to(p, 'v-first', 20, 'pull'); time.sleep(1.2); q = p.js(CLEAR); assert min(v for k, v in q.items() if k != 'step') >= 4.5, q

NOGL = "{const f=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:f.call(this,t,...a)}}"
TOUCH = {'mode': 'touch'}; S = lambda k: {**TOUCH, 'size': SIZES[k]}
ALL = {'cast': (cast, TOUCH), 'cast390': (cast, S(390)), 'wrong': (wrong, TOUCH), 'taps0': (taps, TOUCH), 'taps1': (taps, S(390)), 'less': (less, TOUCH), 'less390': (less, S(390)), 'short0': (short, TOUCH), 'short1': (short, S(390)), 'short2': (short, TOUCH), 'twice': (twice, TOUCH), 'rest': (rest, TOUCH), **{f'cases{k}': (cases, TOUCH) for k in range(4)}, 'cloth': (cloth, TOUCH), 'cloth390': (cloth, S(390)), 'rub': (rub, TOUCH), 'nums': (nums, TOUCH), 'board': (board, {'size': SIZES[1920]}), 'board390': (board, S(390)), 'eight': (eight, {'size': SIZES[1366]}), 'ledger': (ledger, {'size': SIZES[1366]}), 'typed': (typed, {'size': SIZES[1920]}), 'undo': (undo, {'size': SIZES[1366]}), 'stay': (stay, {'size': SIZES[1366]}), 'leave': (leave, {'size': SIZES[1366]}), 'low': (low, {'size': SIZES[1366]}), 'skip': (skip, {'size': SIZES[1366]}), 'names': (names, {'size': SIZES[1920]}), 'order': (order, TOUCH), 'keep': (keep, TOUCH), **{f'jump{k}': (jump, TOUCH) for k in range(5)}, 'back': (back, TOUCH), 'quiet': (quiet, TOUCH), 'blink': (blink, {**TOUCH, 'init': WAKE}), 'turn': (turn, TOUCH), 'told': (told, {**KID, **S(390)}), 'pupil': (pupil, {**KID, 'mode': 'touch'}), 'gone': (gone, TOUCH), 'lighter': (lighter, TOUCH), 'lack': (lack, TOUCH), 'tabs': (tabs, {}), 'flat': (flat, {**TOUCH, 'init': NOGL}), 'flat390': (flat, {**S(390), 'init': NOGL}), 'eaten': (eaten, {**TOUCH, 'init': LOG}), 'doze': (doze, TOUCH), 'fresh': (fresh, TOUCH), 'demo': (demo, TOUCH), 'pause': (pause, TOUCH), 'groups': (groups, TOUCH), 'mix': (mix, TOUCH), 'slip': (slip, TOUCH), 'named': (named, {}), 'ink': (ink, {})}
def where(e): return ' '.join(f'{f.lineno}째 줄' for f in traceback.extract_tb(e.__traceback__) if f.filename.endswith('s11.py'))
def run(k):
    f, o = ALL[k]
    with sync_playwright() as play:
        p = T(play, **o); p.half = int(k[-1]) if k[:-1] in ('short', 'taps', 'jump', 'cases') else 0; p.shots = 'sil/test/out/s11'; t = time.time()
        try: f(p); return f'{"통과" if not p.errs else "오류"} {k}: {f.__doc__} {p.errs or ""} ({time.time() - t:.0f}초)'
        except Exception as e: return f'실패 {k}: {f.__doc__}\n     {where(e)} {str(e)[:600]} {p.errs[:2]}'
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); want = sys.argv[1].split(',') if len(sys.argv) > 1 else list(ALL); jobs = int(sys.argv[2]) if len(sys.argv) > 2 else 1; bad = 0; t = time.time()
    with ThreadPoolExecutor(jobs) as pool:
        for r in pool.map(run, want): print(r, flush=True); bad += not r.startswith('통과')
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
