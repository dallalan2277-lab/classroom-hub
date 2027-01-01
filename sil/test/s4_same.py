"""[S4] 새 화면(sil/)의 2차시가 원본(baroque/)과 똑같이 판정하고 똑같이 말하는지, 진짜 크롬 둘을 나란히 돌려 견줘요. 견주는 법과 읽는 법은 s3_same.py 맨 위와 같아요.

  python sil/test/serve.py 8796                                   (화면)
  python sil/test/s4_same.py --port 8798                          모두(혼자 돌리면 14분쯤). 시험용 허브는 이 번호로 스스로 켜고 꺼요
  python sil/test/s4_same.py --port 8798 --only seam --name 헛누름   골라서: code hook read seam ring send
노래와 연주는 시계를 앞으로 옮겨서 필요한 데만 들어요(두 화면에 똑같이).
"""
import argparse, json, os, re, subprocess, sys, time
import s3_same as S3
from s3_same import NEW, OLD, ROOT, SAME, W, H, hub_log, put, sub, tell

# 활동의 자리: 새 화면의 (id, 단계) → 원본의 (id, 단계)
AT = {('fill', 0): ('dido', 1), ('fill', 1): ('dido', 2), ('seam', 0): ('dido', 3), ('canon', 0): ('canon', 0), ('canon', 1): ('canon', 3), ('send2', 0): ('c2', 3)}
MARK = '[S4] '
NOTE = ' (.project/stages/S4.md의 일부러 바꾼 것)'
WIDE = '[폭] 선생님 말씀(2027-01-01)으로 맞는 때를 3박 전~5박 뒤에서 6박 전~8박 뒤로 넓혔어요 (sil/lesson/2/seam.js의 EARLY, LATE)'
S3.KNOWN = [
    (r'^ring', r'글$', sub(r'두 가지 넘게 들어 보세요\.', ''), sub(r'흰 고리를 왼쪽이나 오른쪽으로 끌어 보세요\. 뒷사람이 들어오는 때가 바뀌어요\. 손을 놓으면 들려요\. 아래 단추를 눌러도 똑같아요\.', ''), MARK + '고리를 끌어 폭을 바꿀 수 있어서 그 말을 더했고, 몇 가지를 더 들을지는 큰 단추가 세어 줘서 \'두 가지 넘게\'를 뺐어요 (.project/stages/S4-hoop.md)'),
    (r'^ring', r'글$', sub(r'세 가지 넘게 듣고', '…'), sub(r'적어도 세 가지를 듣고', '…'), MARK + '단추가 세는 수와 맞게 고친 말이에요' + NOTE),
    (r'^read 연주', r'(글|읽어 주는 말)$', sub(r'내가 채운 소리와 견주어 들어 보세요\.', '…'), sub(r'실을 누르고 있으면 내 연주가 돌아와요\. 넣었다 뺐다 하며 견주어 보세요\.', '…'), MARK + '듣기만 하던 데에 손으로 하는 일을 더했어요' + NOTE),
    (r'^seam 듣다가 자리 비움', r'자리 비움: 안내$', sub(r'^"1번 눌렀어요\."$', '…'), sub(r'^"여기까지 들었어요\. ‘노래 듣기’를 누르면 이어져요\."$', '…'), MARK + '듣다가 멈추면 무엇을 눌러야 이어지는지 알려 줘요' + NOTE),
    (r'^seam 듣다가 자리 비움', r'안내 줄$', SAME, sub(r', "여기까지 들었어요\. ‘노래 듣기’를 누르면 이어져요\."(, "1번 눌렀어요\.")?', ''), MARK + '위와 같아요. 이어 들으면 몇 번 눌렀는지로 돌아와요' + NOTE),
    (r'^seam', r'^처음: 글$', SAME, sub('옆에 있는 벨린다에게', '벨린다에게'), '[S12] 벨린다가 누구인지 알 수 있게 한마디를 더했어요 (6883cf4)'),
    (r'^seam 원본의 창 바로 밖', r'^끝: 글$', sub(r'두 곳 가운데 0곳을 찾았어요\. 헛누름은 2번이에요\.', '두 곳 가운데 2곳을 찾았어요.'), SAME, WIDE), (r'^seam 원본의 창 바로 밖', r'^끝: 기록$', sub(r'"a": 0, "n": 1, "ok": 0|"ok": 0, "a": 0, "n": 1', '…'), sub(r'"a": 2, "n": 1, "ok": 1|"ok": 1, "a": 2, "n": 1', '…'), WIDE),
    (r'^read 연주', r'보기$', SAME, sub(r', "내 연주 넣기"', ''), MARK + '위와 같아요. 단추로도 넣고 뺄 수 있어요' + NOTE),
]

HOOKS = "(()=>{const W=__T.app.scene;return {'고리':W.s.map((q,k)=>[q.on?1:0,q.ok?1:0,q.ghost||0,q.m==null?0:q.m,q.on?W.count(k):0]),'베이스':W.b,'가리키는 고리':W.hint==null?'':W.hint}})()"

class Side(S3.Side):
    def start(self):
        g, first = self.g, 'dido' if self.which == OLD else 'fill/0'
        g.goto(f'{self.o.base}/{self.which}/?hub={self.o.hub}#{first}'); g.wait_for_selector('.cr-card', timeout=20000)
        for q, v in (('#crGrade', '1'), ('#crClass', '7'), ('#crNo', '29')): g.select_option(q, v)
        g.fill('#crName', '견주기'); g.get_by_role('button', name='시작하기').click(); g.wait_for_selector('.cr-card', state='detached', timeout=9000)
        self.until('__T.app&&__T.app.store&&(__T.app.ch!==-1)', 30, '처음 열기'); self.until("__T.ready('dido',0)" if self.which == OLD else "__T.ready('fill',0)", 30, '첫 활동 열기')
        self.js("(__T.app.noVid=true)")  # 영상은 두 화면 모두 막아 두었으니 처음부터 화면 소리로

    def open(self, id, k=0, wipe=True):
        if self.which == OLD: id, k = AT.get((id, k), (id, k))
        self.js("__T.app.noVid=true"); self.js(f"__T.{'open' if wipe else 'again'}('{id}',{k})"); self.settle(id, k)

    def run(self, t=15): self.until('__T.app.seq&&__T.app.seq.run', t, '소리 시작')
    def jump(self, b): self.run(); self.js(f'(()=>{{const q=__T.app.seq;if(q.raw<{b})q.b0+={b}-q.raw}})()')  # 시계를 b박으로
    def hooks(self): return self.js(HOOKS)
    def all(self): s = self.snap(); s['보기'] = sorted(s['보기']); return {**s, **self.hooks()}
    def wait_do(self, label, t=25): self.until(f"__T.btn('#btDo').startsWith({json.dumps(label)})", t, f'단추 {label}')
    def go(self, label, t=25, after=.6): self.wait_do(label, t); self.until("!document.querySelector('#btDo').disabled", 8, label); self.click('#btDo'); time.sleep(after)
    # 고리 k를 n번째로 끌어 올려요(how: mouse 끌기, tap 그 자리를 누르기, key 화살표)
    def hook(self, k, n, how='mouse', wait=None):
        g, m = self.g, self.g.mouse
        if how == 'key':
            self.js("document.activeElement&&document.activeElement.blur()")
            if self.js("__T.app.scene.s[1].on"): g.keyboard.press('ArrowRight' if k else 'ArrowLeft'); time.sleep(.12)
            for _ in range(12):
                c = self.js(f"__T.app.scene.s[{k}].held?__T.app.scene.s[{k}].c:__T.app.scene.count({k})")
                if c == n: break
                g.keyboard.press('ArrowUp' if c < n else 'ArrowDown'); time.sleep(.1)
            g.keyboard.press(' ')
        else:
            a = self.js(f"(()=>{{const A=__T.app,W=A.scene,p=A.L.spot(W.X[{k}],W.s[{k}].y,0),q=A.L.spot(W.X[{k}],W.yn({n}),0);return [p.x,p.y,q.x,q.y]}})()")
            if how == 'tap': m.move(a[2], a[3]); m.down(); time.sleep(.05); m.up()
            else:
                m.move(a[0], a[1]); m.down()
                for i in range(1, 11): m.move(a[0], a[1] + (a[3] - a[1]) * i / 10); time.sleep(.016)
                time.sleep(.06); m.up()
        time.sleep(wait if wait is not None else (n + 1) * .24 + .75); return self.all()
    def choose(self, text): self.click(f'#play .opt:has-text("{text}")', True); time.sleep(.45); return self.all()
    def sing(self, to, label): self.jump(to - .4); self.wait_do(label, 12); time.sleep(.3)
S3.Side = Side

# ---- 세어 걸기
def to_three(s): s.open('fill', 0); s.go('노래 듣기'); s.jump(31.6); s.until("__T.snap()['큰 글'].includes('나를 기다려요')", 12, '노래가 멈춤'); time.sleep(.4)
def free(s):
    o = {}; s.open('fill', 0); put(o, '처음', s.all()); s.go('노래 듣기'); put(o, '노래', s.snap(), '큰 글', '글', '큰 단추'); s.jump(31.6); s.until("__T.snap()['큰 글'].includes('나를 기다려요')", 12, '노래가 멈춤'); time.sleep(.4); put(o, '빈 사이', s.all()); s.g.mouse.move(400, 520); s.g.mouse.down(); s.g.mouse.up(); time.sleep(.3); put(o, '빈 데를 누름', s.all()); s.click('#btDo'); time.sleep(.3); put(o, '큰 단추를 먼저 누름', s.all()); put(o, '4번째에 놓음', s.hook(0, 4)); put(o, '7번째로 옮김', s.hook(0, 7, 'tap')); tell(o, s); return o
def three(*tries, how='mouse', fifth=(5,), more=False):
    def f(s):
        o = {}; to_three(s); s.hook(0, 4); s.go('숫자를 보고'); put(o, '숫자 3', s.all())
        for i, n in enumerate(tries): put(o, f'3을 {i + 1}번째로 {n}에', s.hook(0, n, how))
        s.go('하나 더'); put(o, '숫자 5', s.all())
        for i, x in enumerate(fifth): k, n = x if isinstance(x, tuple) else (1, x); put(o, f'5를 {i + 1}번째로 고리 {k}를 {n}에', s.hook(k, n, how))
        o['이름표'] = s.marks(); tell(o, s)
        if more: s.go('노래 이어 듣기'); put(o, '이어진 노래', s.snap(), '큰 글', '글')
        return o
    return f
def give(s):
    """여러 번 어긋나면 나오는 '대신 걸어 주기'"""
    o = {}; to_three(s); s.hook(0, 4); s.go('숫자를 보고')
    for i, n in enumerate((5, 2, 6, 4)): put(o, f'{i + 1}번째 {n}에', s.hook(0, n))
    s.until("__T.btn('#btSkip')==='대신 걸어 주기'", 6, '대신 걸어 주기'); s.click('#btSkip'); time.sleep(1.4); put(o, '대신 걸어 줌', s.all()); tell(o, s); return o
def to_fall(s):
    to_three(s); s.hook(0, 4); s.go('숫자를 보고'); s.hook(0, 3); s.go('하나 더'); s.hook(1, 5); s.go('노래 이어 듣기'); s.jump(33.4); s.until("__T.snap()['큰 글'].includes('내려앉았어요')", 14, '베이스가 내려앉음'); s.wait_do('3과 6'); time.sleep(4)
def fall(s):
    o = {}; to_fall(s); put(o, '내려앉음', s.all()); s.click('#btDo'); time.sleep(2.8); put(o, '큰 단추(세어 주기)', s.all()); put(o, '맞는 고리를 건드림', s.hook(1, 4)); put(o, '왼쪽을 6에(벌써 걸린 자리)', s.hook(0, 6)); put(o, '왼쪽을 2에', s.hook(0, 2)); put(o, '왼쪽을 베이스까지 내림', s.hook(0, 1)); put(o, '왼쪽을 3에', s.hook(0, 3)); tell(o, s); s.go('노래 이어 듣기'); s.jump(38.6); s.wait_do('다음 베이스로', 14); put(o, '노래가 이어진 뒤', s.all()); return o
def to_hidden(s): to_fall(s); s.hook(0, 3); s.go('노래 이어 듣기'); s.jump(38.6); s.go('다음 베이스로', 14); s.until("__T.snap()['큰 글'].includes('번호를 숨겼어요')", 9, '번호 숨김'); time.sleep(3)
def hidden(s):
    o = {}; to_hidden(s); put(o, '번호 숨김', s.all())
    for i, n in enumerate(('함께 세어 보기', '번호 보며 세기', '걸 자리 보기')): s.click('#btDo'); time.sleep(4.8 if not i else 3.4); put(o, f'도움 {n}', s.all())
    put(o, '왼쪽을 3에', s.hook(0, 3)); put(o, '오른쪽을 6에', s.hook(1, 6)); tell(o, s); return o
def why(s):
    o = {}; to_hidden(s); put(o, '왼쪽을 5에(어긋남)', s.hook(0, 5)); put(o, '왼쪽을 3에', s.hook(0, 3, 'key')); put(o, '오른쪽을 6에', s.hook(1, 6, 'key')); s.go('노래 이어 듣기'); s.jump(45.4); s.until("__T.snap()['큰 글'].includes('같은 6인데')", 14, '까닭 고르기'); time.sleep(.6); put(o, '까닭', s.all()); o['까닭 이름표'] = s.marks()
    put(o, '노래가 올라가서(아님)', s.choose('노래가 한 칸')); put(o, '한 칸 더 세어서(아님)', s.choose('매듭을 한 칸')); put(o, '베이스가 내려가서(맞음)', s.choose('베이스가 한 칸')); s.wait_do('다음', 9); time.sleep(.3); put(o, '세어 보임', s.all()); o['세어 보임 이름표'] = s.marks(); tell(o, s); return o

# ---- 사이 채우기
def peel(s):
    o = {}; s.open('fill', 1); put(o, '처음', s.all()); put(o, '5(아님)', s.choose('5')); put(o, '6(아님)', s.choose('6')); put(o, '3(맞음)', s.choose('3')); s.go('다음 숫자 보기', 9); put(o, '5를 뗄 차례', s.all()); o['이름표'] = s.marks(); s.go('5 떼기'); time.sleep(1.6); put(o, '5를 뗌', s.all()); tell(o, s); return o
def to_bare(s): s.open('fill', 1); s.choose('3'); s.go('다음 숫자 보기', 9); s.go('5 떼기'); s.go('다음 베이스로', 9); s.until("__T.snap()['큰 글'].includes('여기에는 숫자가')", 14, '숫자 없는 자리'); time.sleep(3)
def bare(s):
    o = {}; to_bare(s); put(o, '숫자 없는 자리', s.all()); s.click('#btDo'); time.sleep(.6); put(o, '도움 하나', s.all()); s.click('#btDo'); time.sleep(3.4); put(o, '도움 둘', s.all()); s.click('#btDo'); time.sleep(.8); put(o, '도움 셋', s.all()); put(o, '왼쪽을 3에', s.hook(0, 3)); put(o, '오른쪽을 5에', s.hook(1, 5)); tell(o, s); return o
def bare_miss(s):
    o = {}; to_bare(s); put(o, '오른쪽을 6에', s.hook(1, 6)); put(o, '오른쪽을 5에', s.hook(1, 5)); put(o, '왼쪽을 4에', s.hook(0, 4)); put(o, '왼쪽을 2에', s.hook(0, 2)); put(o, '왼쪽을 3에', s.hook(0, 3)); tell(o, s); return o
def to_sharp(s): to_bare(s); s.hook(0, 3); s.hook(1, 5); s.go('가려 둔 표시 보기'); time.sleep(.4)
def sharp(s):
    o = {}; to_sharp(s); put(o, '♯ 처음', s.all())
    for i, n in enumerate(('♯대로 올려 보기', '♯ 떼고 들어 보기', '♯ 다시 붙이기')): s.go(n, after=1.5); put(o, f'♯ {i + 1}번', s.all())
    s.click('#btSkip'); time.sleep(1.4); put(o, '한 번 더 견주기', s.all()); o['이름표'] = s.marks(); tell(o, s); return o
def to_alone(s): to_sharp(s); [s.go(n, after=1.2) for n in ('♯대로 올려 보기', '♯ 떼고 들어 보기', '♯ 다시 붙이기')]; s.go('노래 이어 듣기'); s.jump(51.4); s.until("__T.snap()['큰 글'].includes('모두 새로 걸어')", 14, '혼자 걸기'); time.sleep(3)
def alone(s):
    o = {}; to_alone(s); put(o, '혼자 걸기', s.all()); put(o, '오른쪽을 5에', s.hook(1, 5)); put(o, '오른쪽을 6에', s.hook(1, 6)); put(o, '왼쪽을 5에', s.hook(0, 5)); put(o, '왼쪽을 3에', s.hook(0, 3)); tell(o, s); s.go('노래 이어 듣기'); s.jump(56.4); s.wait_do('연주하러 가기', 14); put(o, '노래가 끝남', s.all()); return o
def play(n):
    """n: 바탕음이 바뀔 때마다 쓸어 내린 횟수(0이면 가만히)"""
    def f(s):
        o = {}; to_alone(s); s.hook(1, 6); s.hook(0, 3); s.go('노래 이어 듣기'); s.jump(56.4); s.go('연주하러 가기', 14); time.sleep(1.8); put(o, '연주 앞', s.snap()); s.js("document.activeElement&&document.activeElement.blur()")
        for _ in range(4): s.g.keyboard.press('ArrowUp'); time.sleep(.4)
        s.go('노래와 함께 연주하기', 12); s.wait_do('연주하고 있어요', 14); put(o, '연주', s.snap(), '큰 글', '글', '안내'); s.js("document.activeElement&&document.activeElement.blur()")
        for a in (22.5, 26.3, 29.3, 32.3, 33.5, 35.4, 38.3, 41.3, 44.3, 47.3, 50.3, 52.3, 53.6, 55.3, 57.4):
            s.jump(a); time.sleep(.12)
            for _ in range(n): s.g.keyboard.press('ArrowUp'); time.sleep(.26)
        s.jump(59.7); s.until("__T.btn('#btDo')!=='연주하고 있어요(꺼짐)'", 12, '연주 끝'); time.sleep(.9); put(o, '끝', s.snap()); tell(o, s)
        if n: s.go('내가 빠지면'); s.run(); time.sleep(1); x = s.snap(); put(o, '내가 빠진 노래', x, '큰 글', '글', '보기', '큰 단추'); s.go('다 들었어요', 14); put(o, '다 들은 뒤', s.snap()); s.click('#btSkip'); time.sleep(1.2); put(o, '다시 연주하기', s.snap())
        return o
    return f

# ---- 돌아오는 자리: 누른 박마다
def seam(*taps, how='button', cut=0):
    def f(s):
        o = {}; s.open('seam'); put(o, '처음', s.snap(), '큰 글', '글', '큰 단추'); s.click('#play .opt.snd'); s.run(); s.wait_do('여기!', 9); K = lambda: s.click2() if how == 'button' else s.g.keyboard.press(' ') if how == 'key' else (s.g.mouse.move(W * .5, H * .62), s.g.mouse.down(), s.g.mouse.up())
        for i, b in enumerate(taps):
            if b > 6: s.jump(b - .5)
            s.until(f'__T.app.seq.raw>={b}', 9, f'{b}박')
            if how != 'button': s.js("document.activeElement&&document.activeElement.blur()")
            K(); time.sleep(.12); put(o, f'{i + 1}번째 누름 {b}박', s.snap(), '안내', '기록')
        if cut: s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:1}}))"); time.sleep(.4); put(o, '자리 비움', s.snap(), '큰 단추', '안내', '기록'); s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:0}}))"); s.click('#play .opt.snd'); s.run()
        s.jump(115.5); s.until("__T.snap()['큰 글'].includes('네 번 돌았어요')", 12, '끝'); time.sleep(1); put(o, '끝', s.snap()); o['이름표'] = s.marks(); tell(o, s); return o
    return f
Side.click2 = lambda s: s.g.locator('#btDo').click(force=True)

# ---- 고리 폭 찾기
def ring(first, then, fixes, how='click'):
    """first 베이스 없이 들은 폭, then 베이스와 들은 폭, fixes 차례로 정해 본 폭"""
    def f(s):
        o = {}; s.open('canon', 0); put(o, '처음', s.snap())
        def hear(w, n):
            s.click(f'#play .opt[data-w="{w}"]'); s.run(); time.sleep(.2); put(o, f'{n} {w}박 누름', s.snap()); s.jump(w + 3.4); time.sleep(.5); put(o, f'{n} {w}박 아직', s.snap(), '큰 단추'); s.jump(w + 4.3); time.sleep(.4); put(o, f'{n} {w}박 들음', s.snap())
        for w in first: hear(w, '혼자')
        s.go('베이스 부르기'); put(o, '베이스', s.snap())
        for w in then: hear(w, '베이스와')
        for i, w in enumerate(fixes):
            if s.js(f"document.querySelector('#play .opt[data-w=\"{w}\"]').getAttribute('aria-pressed')") != 'true': hear(w, f'{i + 1}번째 정하기')
            s.go(f'{w}박으로 정하기'); put(o, f'{i + 1}번째로 {w}박', s.snap())
        if fixes[-1] == 8: time.sleep(6.4); put(o, '공개', s.snap()); o['이름표'] = s.marks()
        tell(o, s); return o
    return f
def ring_early(s):
    """다 듣기 전에 다른 폭을 누르거나 멈추기, 자리 비움"""
    o = {}; s.open('canon', 0); s.click('#play .opt[data-w="4"]'); s.run(); s.click('#play .opt[data-w="6"]'); s.run(); put(o, '4박을 덜 듣고 6박', s.snap()); s.click('#play .opt[data-w="6"]'); time.sleep(.3); put(o, '6박을 덜 듣고 멈춤', s.snap()); s.click('#play .opt[data-w="10"]'); s.run(); s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:1}}))"); time.sleep(.4); put(o, '자리 비움', s.snap()); s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:0}}))"); tell(o, s); return o

# ---- 보내기: seam과 ring이 같은 이름, 같은 값으로 가는지(점수와 총점은 차시가 달라 따로 봐요: s4_hub.py)
ITEM = ('베이스가 돌아온 자리', '카논은 몇 박 뒤에 겹치면 어울리나', '들어 본 고리 폭')
def send(ears, tried):
    def f(s):
        o = {}; s.open('canon', 0); s.js(f"{json.dumps(ears)}.forEach((x)=>__T.app.ear(...x)); __T.app.D.found.tried={json.dumps(tried)}; __T.app.store.save()")
        if s.which == OLD: s.js("__T.again('c2',__T.app.ids?window.A.cur&&0:0)"); time.sleep(.6); n = s.js("(()=>{const a=__T.app;a.go(a.ids.indexOf('c2'),0);return a.cur.steps.length-1})()"); s.js(f"__T.again('c2',{n})"); s.settle('c2', n)
        else: s.js("__T.again('send2',0)"); s.settle('send2', 0)
        n0 = len(hub_log(s.o)); s.wait_do('선생님께 보내기'); s.click('#btDo'); s.until("/보냈어요/.test(document.querySelector('#st').textContent)", 15, '보냄'); L = [x for x in hub_log(s.o)[n0:] if x.get('type') == 'submit' and x.get('ws') == s.which]; assert len(L) == 1, f'허브에 닿은 제출 {len(L)}개'; a = L[0]['data']['answers']
        for k in ITEM: o[k] = a.get(k, '(없음)')
        return o
    return f

S3.TESTS = [
    ('hook', 'hook 노래를 듣고 마음대로 걸어 보기, 단추 먼저, 옮기기', free, 0),
    ('hook', 'hook 3과 5를 바로 걸기', three(3, fifth=(5,), more=True), 0),
    ('hook', 'hook 3을 세 번 틀리고 걸기, 5를 걸린 자리와 다른 자리에', three(5, 2, 4, 3, fifth=(3, 4, 6, 5)), 0),
    ('hook', 'hook 자판으로 틀리고 걸기', three(4, 3, how='key', fifth=(6, 5)), 0),
    ('hook', 'hook 끌지 않고 자리를 눌러 걸기', three(4, 3, how='tap', fifth=(4, 5)), 0),
    ('hook', 'hook 대신 걸어 주기', give, 0),
    ('hook', 'hook 베이스가 내려앉음(3과 6)', fall, 0),
    ('hook', 'hook 번호를 숨기고 도움 셋 차례로', hidden, 0),
    ('hook', 'hook 번호를 숨기고 틀림, 까닭 고르기', why, 0),
    ('read', 'read 숫자 떼기', peel, 0),
    ('read', 'read 숫자 없는 자리와 도움 셋', bare, 0),
    ('read', 'read 숫자 없는 자리에서 틀림', bare_miss, 0),
    ('read', 'read 가려 둔 ♯', sharp, 0),
    ('read', 'read 6만 보고 혼자 걸기', alone, 0),
    ('read', 'read 연주 한 번씩', play(1), 0),
    ('read', 'read 연주 여러 번씩', play(3), 0),
    ('read', 'read 연주 가만히', play(0), 0),
    ('seam', 'seam 둘 다 바로 찾음', seam(31, 60.6, 90.6), 0),
    ('seam', 'seam 안 누름', seam(), 0),
    ('seam', 'seam 첫 번째보다 먼저 누름, 하나만 찾음', seam(4, 20, 58, 100), 0),
    ('seam', 'seam 창의 앞 끝(-2.8박)과 뒤 끝(+4.8박)', seam(31, 57.2, 94.8), 0),  # 31박: 시작하고 곧바로 누르면 잘못 누름 막기(host.js의 GUARD)에 걸려 첫 누름이 버려져서 먼저 하나 눌러 둬요
    ('seam', 'seam 원본의 창 바로 밖(-3.3박, +5.3박). 실에서는 찾은 것', seam(31, 56.7, 95.3), 0),
    ('seam', 'seam 넓힌 창도 바로 밖(-7박, +8.5박)', seam(31, 53, 98.5), 0),
    ('seam', 'seam 둘 다 찾고 헛누름 셋(맞음)', seam(44, 50, 60.6, 75, 90.6), 0),
    ('seam', 'seam 둘 다 찾고 헛누름 넷(아님)', seam(44, 50, 60.6, 72, 80, 90.6), 0),
    ('seam', 'seam 잇달아 누름(3박 안은 한 번)', seam(60.2, 61.4, 62.6, 63.8, 90.6), 0),
    ('seam', 'seam 자판으로', seam(31, 61, 91, how='key'), 0),
    ('seam', 'seam 화면을 눌러서', seam(31, 61, 91, how='tap'), 0),
    ('seam', 'seam 듣다가 자리 비움', seam(31, 60.6, cut=1), 0),
    ('ring', 'ring 바로 8박', ring((4, 6), (6, 10, 8), (8,)), 0),
    ('ring', 'ring 10박(거의) 다음 8박', ring((8, 10), (8, 6, 10), (10, 8)), 0),
    ('ring', 'ring 2박, 4박, 6박으로 틀리고 8박', ring((2, 4), (6, 4, 2), (2, 4, 6, 8)), 0),
    ('ring', 'ring 덜 듣고 넘어가기, 자리 비움', ring_early, 0),
    ('send', 'send 다 맞힘', send([['seam', True, 2], ['ring', True, 8]], [4, 6, 8]), 0),
    ('send', 'send 틀림', send([['seam', False, 1], ['ring', False, 10], ['ring', True, 8]], [2, 4, 6, 8, 10]), 0),
    ('send', 'send 한 폭만 들음', send([['seam', False, 0], ['ring', False, 4]], [4]), 0),
]
S3.PAIR = [('ch/fill.js', '2/fill.js'), ('ch/dido.js', '2/seam.js'), ('ch/canon.js', '2/canon.js'), ('ch/check.js', '2/send.js')]

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--base', default=os.environ.get('SIL_BASE', 'http://localhost:8796')); a.add_argument('--port', type=int, default=int(os.environ.get('SIL_PORT', 8798))); a.add_argument('--only', default='code,hook,read,seam,ring,send'); a.add_argument('--name', default=''); a.add_argument('--long', action='store_true'); a.add_argument('--list', action='store_true'); a.add_argument('-v', action='store_true'); o = a.parse_args(); o.only = o.only.split(','); o.hub = f'http://localhost:{o.port}/'; o.t0 = time.time()
    if o.list: [print(t[1]) for t in S3.TESTS]; sys.exit(0)
    bad = S3.code(o.v) if 'code' in o.only else 0
    h = subprocess.Popen([sys.executable, str(ROOT / 'test/mock_hub.py'), str(o.port)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(40):
            try: hub_log(o); break
            except Exception: time.sleep(.15)
        else: raise SystemExit('시험용 허브가 켜지지 않음')
        assert h.poll() is None, f'{o.port} 자리를 다른 것이 쓰고 있음'; r = S3.run(o)
    finally: h.terminate(); h.wait()
    print(', '.join(f'{k} {n}' for k, n in r.items() if n), f'({time.time() - o.t0:.0f}초)'); sys.exit(1 if bad or r['다름'] or r['못 함'] else 0)
