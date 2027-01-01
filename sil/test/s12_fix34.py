"""[S12] 3, 4차시 비평 뒤에 고친 것이 제자리에서 도는지 크롬에서 봐요.

  python sil/test/serve.py 8820 / python test/mock_hub.py 8821   (먼저 켜 두기. SIL_BASE, SIL_HUB로 번호를 알려 줘요)
  python sil/test/s12_fix34.py            모두. 고른 것만: python sil/test/s12_fix34.py memo calm

  name   악기 이름: 처음 만나는 자리에서만 '하프시코드(쳄발로)', 그 뒤로는 하프시코드
  memo   시대 장면과 배우는 글 열둘의 수업 메모: 단추, 글, 닫기, 다른 자리로 가기, 수업 모드. memo390, memo820, memo1920은 다른 크기
  over   배우는 글을 읽는 동안에도 메모를 보고 닫을 수 있고, 활동의 메모와 섞이지 않음
  kid    학생 화면에는 단추도 글도 없고 파일도 받지 않음
  paper  선생님이 인쇄하면 열둘이 활동 사이 제자리에 들어감
  calm   움직임 줄이기에서 활동마다 글과 벽의 대비(열여섯 활동). calmflat은 3D 없이
  send   보낸 뒤 고치면 '다시 보내기'가 큰 단추
  back   제출에서 '아직 안 한 것'을 다녀오면 제출로 돌아옴. 차례로 갔을 때는 다음 자리로
  end    4차시 제출 뒤의 문: 보냈을 때만 '보냈어요'
  text   바뀐 글이 화면 안에 들어가고 단추와 겹치지 않음. text390, text820
"""
import io, re, sys, time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
from s3_fix import KID
from s5_late import DONE, EAR, L, NOT

SIL = Path(__file__).resolve().parents[1]
IDS = ['when', 'bass', 'ropes', 'heart', 'suite', 'dance', 'point', 'wind-maker', 'crossing', 'alone', 'ending', 'weaving']
STRIP = """(()=>{const e=document.querySelector('#strip'),r=e.getBoundingClientRect(),b=document.querySelector('#act').getBoundingClientRect(),t=document.querySelector('#top').getBoundingClientRect(),p=document.querySelector('#strip .memo');
return {on:getComputedStyle(e).display!=='none',box:[r.left,r.top,r.right,r.bottom].map(Math.round),top:Math.round(t.bottom),act:b.width?[b.left,b.top,b.right,b.bottom].map(Math.round):null,text:e.innerText,cut:p?p.scrollHeight-p.clientHeight:0,noted:document.body.classList.contains('noted'),btn:!document.querySelector('#btMemo').hidden}})()"""

def at(p, id):
    p.js(f"sil.open('{id}')"); p.until(f"sil.c.row?sil.c.row.id==='{id}':sil.U[sil.st.i].row.id==='{id}'", 20, id); time.sleep(.5)
def name(p):
    said = [(f.relative_to(SIL).as_posix(), i, l) for f in sorted(SIL.rglob('*.js')) if not {'lab', 'test'} & set(f.parts) for i, l in enumerate(f.read_text(encoding='utf-8').split('\n'), 1) if '쳄발로' in re.sub(r'(^|\s)//.*$|/\*.*?\*/', '', l)]
    where = [(f, i) for f, i, _ in said]; assert [f for f, _ in where] == ['js/scenes/theater.js', 'lesson/credits.js', 'lesson/people.js'], where
    assert all('하프시코드(쳄발로)' in l and not re.search(r'(?<!\()쳄발로', re.sub(r'\s//.*$', '', l)) for *_, l in said), said
    p.open('theater'); p.until('sil.all'); s = p.js("sil.U.filter(o=>o.row.id==='theater'&&typeof o.then==='string').map(o=>o.then).join()"); assert '하프시코드(쳄발로)는 줄을 뜯어서' in s, s
def memo(p):
    p.open('one'); p.until('sil.all'); time.sleep(.5); assert not p.js(STRIP)['btn'], '프롤로그에는 메모가 없음'; W, H = p.size
    for id in IDS:
        at(p, id); s = p.js(STRIP); assert s['btn'] and not s['on'], (id, '단추', s); p.tap('#btMemo'); time.sleep(.2); s = p.js(STRIP); l, t, r, b = s['box']
        assert s['on'] and all(k in s['text'] for k in ('시간', '물어볼 말', '나올 대답', '늦었으면', '알아 두기', '닫기')), (id, s); assert l >= 0 and r <= W and t >= s['top'] - 1 and b <= H, (id, '화면 밖', s)
        if p.shots: p.shot(id)
        if id in ('ropes', 'weaving', 'ending'): print('   ', id, s['box'], '단추', s['act'], '넘침', s['cut'], flush=True)
        assert s['cut'] <= 0, (id, '메모가 한눈에 안 들어옴', s['cut'])
        if id == 'when': p.g.keyboard.press('Escape')
        elif id == 'bass': p.tap('#btMemo')
        elif id == 'ropes': p.tap('#strip button')
        else: continue # 열어 둔 채 다음 자리로
        time.sleep(.2); s = p.js(STRIP); assert not s['on'] and not s['noted'] and not s['text'], (id, '닫기', s)
        if id != 'bass': p.eq(p.js('document.activeElement.id'), 'btMemo' if id == 'ropes' else p.js('document.activeElement.id'), '초점')
    assert p.js(STRIP)['on']; p.tap('#btBoard'); time.sleep(.6); s = p.js(STRIP); assert not s['on'] and not p.js("document.querySelector('#btMemo').offsetWidth"), ('수업 모드', s)
    at(p, 'dance'); assert not p.js("document.querySelector('#btMemo').offsetWidth"), '수업 모드에서 옮겨 가도 단추 없음'
def over(p):
    p.open('bass'); p.until("sil.all&&sil.st.mode==='pull'"); time.sleep(.5); p.tap('#btMemo'); time.sleep(.2); assert '빈자리' in p.js(STRIP)['text']; p.pull(); p.until("document.body.classList.contains('reading')", 8, '메모를 연 채 당김'); time.sleep(.6)
    s = p.js(STRIP); assert s['on'], '읽는 동안에도 메모'; p.shot('reading'); p.g.keyboard.press('Escape'); time.sleep(.2); assert not p.js(STRIP)['on'] and p.js("document.body.classList.contains('reading')"), '메모만 닫힘'
    # '닫기'를 자판으로 눌러도 메모만 닫히고 글은 그 문단 그대로. 메모에 초점이 있으면 화살표도 글을 넘기지 않음
    now = lambda: p.js("[...document.querySelectorAll('#read li')].findIndex(l=>l.classList.contains('now'))"); n = now(); assert n >= 0, n
    for k in ('Enter', ' '):
        time.sleep(.5); p.tap('#btMemo'); time.sleep(.2); p.js("document.querySelector('#strip .memo').focus()"); p.g.keyboard.press('ArrowDown'); time.sleep(.2); p.eq(now(), n, '메모에서 아래 화살표'); p.g.keyboard.press('Tab'); p.eq(p.js('document.activeElement.textContent'), '닫기', '초점')
        p.g.keyboard.press(k); time.sleep(.3); assert not p.js(STRIP)['on'] and p.js("document.body.classList.contains('reading')"), (k, '닫힘'); p.eq(now(), n, f'닫은 뒤의 문단 {k!r}'); p.eq(p.js('document.activeElement.id'), 'btMemo', '초점')
    p.js("document.querySelector('#read .next').focus()"); time.sleep(.5); p.g.keyboard.press('ArrowDown'); time.sleep(.3); p.eq(now(), n + 1, '메모를 닫으면 화살표로 글이 넘어감'); p.g.keyboard.press('ArrowUp'); time.sleep(.6); p.eq(now(), n, '되돌리기')
    p.tap('#btMemo'); time.sleep(.2); assert p.js(STRIP)['on']
    for _ in range(4): time.sleep(.6); p.tap('#read .next')
    p.until("sil.U[sil.st.i].row.id==='ropes'&&sil.st.mode==='pull'", 14, '무대 장면'); s = p.js(STRIP); assert s['btn'] and not s['on'], s
    p.act('dido/0'); p.tap('#btMemo'); time.sleep(.3); s = p.js(STRIP); assert s['on'] and '언제 가장 팽팽했나요' in s['text'] and not s['noted'], s; p.js("sil.app.D.done.dido=1;sil.app.up.finish('done')"); p.bye('dido'); p.until("sil.c.step.id==='heart'&&sil.st.mode==='pull'", 14); time.sleep(.6)
    s = p.js(STRIP); assert s['btn'] and not s['on'], ('활동에서 장면으로', s); p.tap('#btMemo'); time.sleep(.2); s = p.js(STRIP); assert s['on'] and '마테존' in s['text'] and '팽팽' not in s['text'], s
    p.act('ear1/0'); s = p.js(STRIP); assert s['btn'] and not s['noted'] and '마테존' not in s['text'], ('장면에서 활동으로', s)
def kid(p):
    got = []; p.g.on('request', lambda r: got.append(r.url)); p.enter({'at': ['ropes', 0], 'done': {'air': 1}, 'seen': {}, 'skip': {}})
    for id in ('ropes', 'heart', 'weaving'): at(p, id); s = p.js(STRIP); assert not s['btn'] and not s['on'], (id, s)
    assert not [u for u in got if 'notes.js' in u], '메모 파일을 받음'; p.js("dispatchEvent(new Event('beforeprint'))"); assert '물어볼 말' not in p.js("document.querySelector('#print').innerText")
def paper(p):
    p.open('one'); p.until('sil.all'); p.js("window.print=()=>{window.__p=1}"); p.tap('#btIndex'); time.sleep(.4); p.tap('#btPrint'); p.until('window.__p', 30, '인쇄 창'); p.js("dispatchEvent(new Event('beforeprint'))"); s = p.js("document.querySelector('#print').textContent")
    N = p.js("import('/sil/js/order.js').then(m=>m.ORDER.map(r=>[r.id,r.kind,r.name]))"); at_ = [(i, s.find(n)) for i, k, n in N if i in IDS or k != 'scene']; assert all(x >= 0 for _, x in at_), [i for i, x in at_ if x < 0]
    assert '프롤로그' not in s and 'undefined' not in s, s[:300]; M = p.js("import('/sil/lesson/notes.js').then(m=>m.default)"); assert list(sorted(M)) == sorted(IDS) and all(len(v) == 5 for v in M.values()); lost = [(k, t[:20]) for k, v in M.items() for t in v if t not in s]; assert not lost, lost
    twice = p.js("[...document.querySelectorAll('#print h3')].filter(h=>h.textContent===h.parentElement.previousElementSibling.textContent.replace(/ \\(\\d차시\\)$/,'')).map(h=>h.textContent)"); assert not twice, ('제목이 두 번', twice); pos = [s.find(M[k][1]) for k in IDS]; assert pos == sorted(pos), pos; p.g.emulate_media(media='print'); time.sleep(.3); p.shot('paper')

# 글마다 글자색과, 그 자리의 화면에서 가장 많은 색(벽)의 대비
RECT = """(()=>{const o=[];for(const e of document.querySelectorAll('#lsay h2,#lsay p,#lsay b,#play button,#play p,#hud button,#hud #where,#top button')){const s=getComputedStyle(e),r=e.getBoundingClientRect();if(!e.innerText.trim()||s.visibility==='hidden'||s.display==='none'||r.width<6||r.height<6||e.disabled)continue;let k=1;for(let x=e;x;x=x.parentElement)k*=+getComputedStyle(x).opacity;o.push({t:e.innerText.trim().slice(0,22),c:s.color.match(/[\\d.]+/g).map(Number),k,r:[r.left,r.top,r.right,r.bottom]})}return o})()"""
def lum(c): v = [x / 255 for x in c[:3]]; v = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in v]; return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]
def ink(p, what, low):
    im = Image.open(io.BytesIO(p.g.screenshot())).convert('RGB'); W, H = im.size
    for q in p.js(RECT):
        l, t, r, b = (max(0, int(q['r'][0])), max(0, int(q['r'][1])), min(W, int(q['r'][2])), min(H, int(q['r'][3])))
        if r - l < 4 or b - t < 4: continue
        g = im.crop((l, t, r, b)); bg = max(g.getcolors(g.width * g.height))[1]; k = q['k'] * (q['c'][3] if len(q['c']) > 3 else 1); c = [x * k + y * (1 - k) for x, y in zip(q['c'], bg)]; a, z = lum(c), lum(bg); v = (max(a, z) + .05) / (min(a, z) + .05)
        if v < 4.5 and k > .9: low.append((what, q['t'], round(v, 2)))
def calm(p):
    low = []; p.open('one'); p.until('sil.all'); acts = p.js("import('/sil/js/order.js').then(async m=>{const g=await import('/sil/lesson/gate.js'),r=m.ORDER.filter(r=>r.file&&r.kind!=='scene'),x=await g.modules(r);return r.map(r=>[r.id,x[r.id].steps.length])})")
    for id, n in acts:
        for k in range(n): p.act(f'{id}/{k}'); time.sleep(.5); ink(p, f'{id}/{k}', low)
    p.act('four/0')
    for i in range(4): p.tap(f'#play .opt[data-f="{i}"]'); time.sleep(1.4); ink(p, f'four {i + 1}번째 곡', low); p.shot(f'four{i + 1}')
    p.tap('#btDo'); p.until("sil.c.step.id==='unheard'&&sil.st.mode==='pull'", 14, '다음 문'); time.sleep(.8); p.shot('unheard-gate')
    print('   낮은 곳:', low, flush=True); assert not [x for x in low if x[0].startswith('four')], low
def send(p):
    st = lambda: p.js("[document.querySelector('#btDo').innerText,document.querySelector('#btSkip').innerText,document.querySelector('#st').innerText]")
    p.full(3); p.act('send3/0'); p.do('선생님께 보내기'); p.do_ok = p.until("document.querySelector('#btDo').innerText.includes('이어서')", 20, '보냄'); assert '다시 보내기' in st()[1], st()
    p.g.fill('#note', '고친 문장'); time.sleep(.2); s = st(); assert '다시 보내기' in s[0] and '이어서 하기' in s[1] and '고친' in s[2], s; p.shot('changed'); p.do('다시 보내기'); p.until("document.querySelector('#btDo').innerText.includes('이어서')", 20, '다시 보냄'); s = st(); assert '보냈어요' in s[2] and '다시 보내기' in s[1], s
    p.act('send3/0'); s = st(); assert '이어서' in s[0], ('다시 열기', s); p.g.fill('#note', '또 고친 문장'); time.sleep(.2); p.act('send3/0'); s = st(); assert '다시 보내기' in s[0] and '이어서' in s[1], ('고치고 닫았다 열기', s); p.tap('#btSkip'); p.until("sil.c.step.id==='spring'", 14, '이어서 하기'); time.sleep(1); assert '보낸 뒤에 고친' in p.say(), p.say()
def back(p):
    p.enter({'at': ['send1', 0], 'done': {'air': 1}, 'seen': {'air': 3, 'send1': 1}, 'ear': {}, 'skip': {}}); p.act('send1/0'); L_ = p.js("[...document.querySelectorAll('#lsay [data-w]')].map(b=>b.dataset.w)"); assert 'dido 0' in L_, L_
    p.tap('#lsay [data-w="dido 0"]'); p.until("sil.lesson.ph==='act'&&sil.c.step.id==='dido'", 15, '버티기'); time.sleep(.5); p.js("sil.app.D.done.dido=1;sil.app.up.finish('done')"); p.bye('dido'); p.until("sil.c.step.id==='send1'&&sil.st.mode==='pull'", 15, '제출의 문'); time.sleep(1); s = p.say(); p.shot('back'); assert s.strip() and not p.js("document.querySelector('.mk.my')"), s; print('    돌아온 문:', s.replace('\n', ' '), flush=True)
    p.pull(); p.until("sil.lesson.ph==='act'&&sil.c.step.id==='send1'", 15, '다시 제출'); time.sleep(.6); p.tap('#lsay [data-w]'); p.until("sil.lesson.ph==='act'&&sil.c.step.id!=='send1'", 15); p.js("sil.open('dido',0)"); p.until("sil.lesson.ph==='act'&&sil.c.step.id==='dido'", 15); time.sleep(.5) # 차례로 다른 데 가면 잊어요
    p.js("sil.app.up.finish('done')"); p.bye('dido'); p.until("sil.c.step.id==='heart'", 15, '차례로 갔을 때는 다음 자리'); assert not p.errs, p.errs
def end(p):
    p.full(4); p.act('send4/0'); p.do('선생님께 보내기'); p.do('이어서 하기'); p.until("sil.c.step.id==='ending'&&sil.st.mode==='pull'", 20); time.sleep(1.2); s = p.say(); assert '선생님께 보냈어요' in s and '천을 짜러' in s and '천을 짜기 전에 짧은 글 하나' in s.replace('\n', ' '), s; p.shot('sent')
    p.g.goto('about:blank'); p.open('ending'); p.until("sil.st.mode==='pull'"); time.sleep(.6); s = p.say(); assert '보냈어요' not in s, s
    p.seed({'sent': {}}); p.act('send4/0'); p.tap('#btSkip'); p.until("sil.c.step.id==='ending'&&sil.st.mode==='pull'", 20); time.sleep(1.2); s = p.say().replace('\n', ' '); assert '보냈어요' not in s and NOT in s and '천을 짜러' in s, s; p.shot('unsent')
SAY = """(()=>{const g=(e)=>{const r=document.createRange();r.selectNodeContents(e);const q=[...r.getClientRects()].filter(x=>x.width>1);return [Math.min(...q.map(x=>x.left)),Math.min(...q.map(x=>x.top)),Math.max(...q.map(x=>x.right)),Math.max(...q.map(x=>x.bottom))].map(Math.round)},b=document.querySelector('#act').getBoundingClientRect(),t=document.querySelector('#top').getBoundingClientRect();return {say:g(document.querySelector('#say')),act:[b.left,b.top,b.right,b.bottom].map(Math.round),top:Math.round(t.bottom)}})()"""
def text(p):
    W, H = p.size; bad = []
    def look(what):
        q = p.js(SAY); (l, t, r, b), a = q['say'], q['act']; p.shot(what); hit = a[2] > a[0] and l < a[2] and r > a[0] and t < a[3] and b > a[1]
        if l < 0 or r > W or t < q['top'] or b > H or hit: bad.append((what, q))
    p.open('alone'); p.until("sil.all&&sil.c.step.id==='a-first'&&sil.st.mode==='pull'"); time.sleep(1.6); assert '혼자 남아요' in p.say(), p.say(); look('alone')
    p.act('friend/0'); p.js("sil.app.D.done.friend=1;sil.app.up.finish('done')"); p.until("sil.c.step.id==='point'&&sil.st.mode==='pull'", 15); time.sleep(1.6); assert '어떻게 맞추었을까요' in p.say(), p.say(); look('point')
    p.act('send4/0'); p.js("sil.app.next()"); p.until("sil.c.step.id==='ending'&&sil.st.mode==='pull'", 15); time.sleep(1.6); assert '천을 짜러' in p.say() and '보냈' not in p.say(), p.say(); look('ending')
    for id, w in (('w-play', '관 여섯 개로'), ('w-gold', '그때 독일 돈으로')): p.js(f"sil.go(sil.U.findIndex(o=>o.id==='{id}'),true)"); time.sleep(2.2); s = p.say(); assert w in s or id == 'w-play' and w in p.js("document.querySelector('#say').textContent"), (id, s); look(id)
    p.js("sil.open('theater')"); time.sleep(1); p.js("sil.go(sil.U.findIndex(o=>o.row.id==='theater'&&typeof o.then==='string'&&o.then.includes('쳄발로')),true)"); time.sleep(.8); p.js("sil.c.text(sil.c.step.then)"); time.sleep(1.4); assert '하프시코드(쳄발로)' in p.say(), p.say(); look('theater')
    assert not bad, bad

S = {'390': (390, 844), '820': (820, 1180), '1366': (1366, 768), '1920': (1920, 1080)}
ALL = {'name': (name, {}), 'memo': (memo, {}), **{f'memo{k}': (memo, {'size': S[k]}) for k in ('390', '820', '1920')}, 'over': (over, {}), 'kid': (kid, KID), 'paper': (paper, {}), 'calm': (calm, {'mode': 'calm'}), 'calmflat': (calm, {'mode': 'nogl'}), 'send': (send, KID), 'back': (back, KID), 'end': (end, KID), 'text': (text, {}), **{f'text{k}': (text, {'size': S[k]}) for k in S}}
def run(k):
    f, o = ALL[k]; t = time.time()
    with sync_playwright() as play:
        o = dict(o); kid_ = o.pop('kid', None); p = L(play, kid=kid_, **o); p.shots = f'sil/test/out/s12_fix34/{k}' if '--shots' in sys.argv else ''
        try: f(p); ok = not p.errs; print(('통과 ' if ok else '오류 ') + k, f'({time.time() - t:.0f}초)', p.errs or '', flush=True); return ok
        except Exception as e: print('실패', k, f'({time.time() - t:.0f}초)', str(e)[:900], p.errs, flush=True); return False
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); pick = [k for k in ALL if k in sys.argv[1:]] or list(ALL); r = [run(k) for k in pick]; print('모두 통과' if all(r) else f'실패 {r.count(False)}'); sys.exit(0 if all(r) else 1)
