"""[S5] 새 화면(sil/)의 3, 4차시가 원본(baroque/)과 똑같이 판정하고 똑같이 말하는지, 진짜 크롬 둘을 나란히 돌려 견줘요. 견주는 법과 읽는 법은 s3_same.py 맨 위와 같아요.

  python sil/test/serve.py 8810                              (화면)
  python sil/test/s5_same.py                                 모두. 묶음마다 크롬 둘과 시험용 허브 하나(8812~8817번)를 스스로 켜고 꺼요. 한 번에 넷씩
  python sil/test/s5_same.py --only bell,catch --name 헛누름   골라서. 3차시: code bell air mine friend ans catch nine send3, 4차시: call tutti back four un1 un2 un3 send4
노래와 연주는 시계를 앞으로 옮겨서 필요한 데만 들어요(두 화면에 똑같이).
"""
import argparse, contextlib, io, json, os, re, subprocess, sys, time
from concurrent.futures import ProcessPoolExecutor
import s3_same as S3
from s3_same import OLD, ROOT, SAME, H, W, hub_log, put, sub, tell

# 활동의 자리: 새 화면의 (id, 단계) → 원본의 (id, 단계)
AT = {('marks', 0): ('canon', 1), ('marks', 1): ('canon', 2), ('mine', 0): ('mine', 0), ('friend', 0): ('mine', 1),
      ('spring', 0): ('spring', 0), ('tutti', 0): ('spring', 1), ('tutti', 1): ('spring', 2), ('four', 0): ('unknown', 0), ('unheard', 0): ('unknown', 1)}
N = ' (.project/stages/S5.md의 일부러 바꾼 것)'
cutp = lambda s, x: s.replace(x, '')
S3.KNOWN = [
    (r'^bell', r'글$', SAME, sub(r' ?실 위의 음을 눌러 방울을 달아 보세요\.', ''), '[S5] 실을 눌러 방울을 달 수 있어서 그 말을 더했어요' + N),
    (r'^bell', r'읽어 주는 말$', SAME, lambda s: json.dumps([x for x in json.loads(s) if not x.endswith('에 방울을 달았어요.')], ensure_ascii=False), '[S5] 방울을 달면 어느 음에 달았는지 화면과 말로 알려 줘요 (.project/stages/S5-bell.md)'),
    (r'^bell', r'안내$', SAME, sub(r'^"방울은 숨겼어요\. 귀로 찾아보세요\."$', '""'), '[1월 1일 비평] 달아 둔 방울이 떨어진 줄 알지 않게 숨겼다고 말해요 (.project/stages/jan1-fix.md)'), (r'^bell', r'안내 줄$', SAME, lambda s: json.dumps([x for x in json.loads(s) if x != '방울은 숨겼어요. 귀로 찾아보세요.'], ensure_ascii=False), '[1월 1일 비평] 위와 같아요'),
    (r'^bell', r'보기$', SAME, sub(r'^\["시간이 남으면: 에어도 걸릴까\?"\]$', '[]'), "[S5] '에어도 걸릴까'는 시간이 남을 때만 가는 곁길이에요" + N),
    (r'^(bell|air|friend|ans|tutti|back|un\d).*소리 끄고', r'(안내|안내 줄|이름표)$', sub('(?s)^.*$', ''), sub('(?s)^.*$', ''), '[S5] 소리가 꺼졌으면 그림을 보여 주고 그렇게 말해요' + N),
    (r'^tutti 소리 끄고', r'^끝: 띠$', sub('(?s)^.*$', ''), sub('(?s)^.*$', ''), '[S5] 결과가 나오면 소리가 꺼졌다는 띠를 치워요. 띠가 아래 이름을 가려서요' + N),
    (r'소리 끄고', r'소리 없이 고름$', SAME, sub(r'^.*$', '[]'), '[S5] 그림을 보고 골랐는지, 소리가 꺼져 있었는지 함께 적어요 (sil/lesson/host.js의 ear)'),
    (r'^air', r'큰 글$', sub('1장의 에어도 고리에 걸릴까요', '1차시의 에어도 셋이 겹치면 어울릴까요'), SAME, "[S5] 장 번호 대신 차시로 부르고, '고리'는 2차시의 말이라 2차시에 빠진 학생도 알아듣게 풀어 썼어요" + N),
    (r'^air', r'글$', sub(r'처음 고른 답이 점수가 돼요\.', ''), sub(r'처음 고른 답을 선생님께 함께 보내요\. 점수에는 넣지 않아요\.', ''), '[S5] 이 물음(nofit)은 점수에 들지 않아요' + N),
    (r'^friend', r'글$', SAME, sub(r' ?친구의 실은 옆으로 밀 수도 있어요\.', ''), '[S5] 친구의 실을 손으로 밀 수 있어서 그 말을 더했어요' + N),
    (r'^friend', r'안내$', sub(r'^"친구의 실이 들어왔어요\. 함께 들어 보세요\."$|^"파헬벨이 처음에 쓴 여덟 음이에요\."$', '""'), SAME, '[S5] 까닭을 고를 때는 앞의 안내를 지워요' + N),
    (r'^nine', r'글$', SAME, sub(r' ?실을 위로 당겨 모아 보세요\.', ''), '[S5] 아홉 줄을 손으로 모을 수 있어서 그 말을 더했어요' + N),
]
S3.KNOWN += [
    (r'^back', r'(안내|안내 줄)$', SAME, sub(r' 실의 번호를 눌러도 들려요\.', ''), '[S5] 돌아온 자리의 번호를 눌러도 들려서 그 말을 더했어요' + N),
    (r'^back', r'이름표$', SAME, lambda s: json.dumps([x for x in json.loads(s) if not re.match(r'r\d=', x)], ensure_ascii=False), '[S5] 돌아온 세 자리를 실에 적어 두었어요' + N),
    (r'^four', r'글$', sub(r'세 시간 동안 네 곡을 만났어요\. 처음 듣는 곡으로 가기 전에 하나씩 다시 들어 보세요\.', 'X'), sub(r'반대쪽 끝을 잡은 것은 곡마다 달랐어요\. 처음 듣는 곡으로 가기 전에 실을 하나씩 건드려 다시 들어 보세요\.', 'X'), '[S5] 네 차시로 나뉘어서 세 시간이라는 말을 뺐고, 실을 만질 수 있어요' + N),
    (r'^four', r'처음 이름표$', SAME, sub(r'^.*$', '[]'), '[S5] 네 가닥에 이름을 적었어요' + N),
]
S3.KNOWN += [
    (r'^un\d', r'글$', sub(r' ?(바흐의 파사칼리아예요\.|바흐가 말년에 쓴 푸가의 기법 첫 곡이에요\.|비발디의 다른 협주곡, 조화의 영감 여섯 번째 곡이에요\.)', ''), SAME, '[S14] 곡과 작곡가의 이름은 바로 다음에 나타나는 작곡가가 말해요 (.project/stages/S14.md)'),
    (r'^un\d', r'큰 단추$', sub(r'^"다음( 문제)?"$', 'X'), sub(r'^"누구의 곡인지 보기"$', 'X'), '[S14] 답한 뒤에 작곡가를 만나러 가는 단추예요 (.project/stages/S14.md)'),
    (r'^un\d', r'읽어 주는 말$', SAME, lambda s: json.dumps([x for x in json.loads(s) if not re.match(r'(바흐가 .*|.*나중에.*들어 보세요\.|처음 듣는 곡\.)$', x)], ensure_ascii=False), '[S14] 답한 뒤에 작곡가의 두 문장과 한 문장을 읽어 줘요 (.project/stages/S14.md)'),
    (r'^(nine|back)', r'보기$', SAME, lambda s: json.dumps([x for x in json.loads(s) if x != '영상으로 듣기'], ensure_ascii=False), "[듣기] 영상 없이 듣기가 먼저라서, 영상은 보조 단추 '영상으로 듣기'로 열어요 (.project/stages/listen.md)"),
]

class Side(S3.Side):
    first = 'marks/0'
    def start(self):
        g, first = self.g, 'canon' if self.which == OLD else self.first
        g.goto(f'{self.o.base}/{self.which}/?hub={self.o.hub}#{first}'); g.wait_for_selector('.cr-card', timeout=20000)
        for q, v in (('#crGrade', '1'), ('#crClass', '7'), ('#crNo', '29')): g.select_option(q, v)
        g.fill('#crName', '견주기'); g.get_by_role('button', name='시작하기').click(); g.wait_for_selector('.cr-card', state='detached', timeout=9000)
        self.until('__T.app&&__T.app.store&&(__T.app.ch!==-1)', 30, '처음 열기'); self.until("__T.ready('canon',0)" if self.which == OLD else f"__T.ready('{first.split('/')[0]}',0)", 30, '첫 활동 열기')
        self.js("(__T.app.noVid=true)")  # 영상은 두 화면 모두 막아 두었으니 처음부터 화면 소리로
    def open(self, id, k=0, wipe=True, with_=''):
        if self.which == OLD: id, k = AT.get((id, k), (id, k))
        self.js("__T.app.noVid=true")
        if with_: self.js(f"(()=>{{const a=__T.app;a.store.wipe();a.D=a.store.d;Object.assign(a.D,{with_});a.store.save()}})()"); wipe = False
        self.js(f"__T.{'open' if wipe else 'again'}('{id}',{k})"); self.settle(id, k); time.sleep(.2)
    def run(self, t=15): self.until('__T.app.seq&&__T.app.seq.run', t, '소리 시작')
    def jump(self, b): self.run(); self.js(f'(()=>{{const q=__T.app.seq;if(q.raw<{b}){{q.b0+={b}-q.raw;q.h=Math.max(q.h,{b})}}}})()')  # 시계를 b박으로
    def at_(self, b, t=20): self.jump(b - .4); self.until(f'__T.app.seq.raw>={b}', t, f'{b}박')
    def blur(self): self.js("document.activeElement&&document.activeElement.blur()")
    def key(self, *ks):
        self.blur()
        for k in ks: self.g.keyboard.press(k); time.sleep(.06)
    def do_(self, label, t=20): self.until(f"(()=>{{const x=__T.btn('#btDo');return x.startsWith({json.dumps(label)})&&!x.includes('(꺼짐)')}})()", t, f'단추 {label}'); self.click('#btDo'); time.sleep(.6)
    def title(self, x, t=12): self.until(f"__T.snap()['큰 글'].includes({json.dumps(x)})", t, x); time.sleep(.4)
    def who(self, n):  # [S14] 새 화면은 작곡가의 두 문장과 한 문장을 지나 다음 문제로 가요
        if self.which == OLD: return
        for _ in range(2): self.until("(()=>{const e=document.querySelector('#tell');return !!e&&!e.hidden&&!e.querySelector('button').hidden})()", 12, '작곡가의 글'); time.sleep(.7); self.g.click('#tell button'); time.sleep(.6)
        self.until(f"document.querySelector('#lsay').innerText.includes('{n}번째')", 15, '다음 문제')
    def mute(self): self.g.click('#btMute' if self.which == OLD else '#snd')
    def open_choice(self, o, n):
        a = self.snap(); o[f'{n} 듣기 전 보기'] = [x for x in a['보기'] if '듣기' not in x]; self.until("!document.querySelector('#play .opt[data-i]').disabled", 40, '보기 켜짐'); o[f'{n} 보기가 켜진 때(반 박 단위)'] = round(self.js('__T.app.seq.raw') * 2) / 2
S3.Side = Side

# ---- 3차시: 표시한 음
def bell(*picks, note=3, mute=False, redo=False):
    def f(s):
        o = {}; s.open('marks', 0); put(o, '처음', s.snap())
        if mute: s.mute()
        s.click('#play .opt[data-n="5"]'); s.click(f'#play .opt[data-n="{note}"]'); put(o, '방울을 닮', s.snap()); s.do_('셋이 함께 듣기'); s.title('두 번째 방울이'); s.run(); s.jump(note + 7); s.open_choice(o, 'bell')
        for p in picks: put(o, f'{p}번 고름', s.pick(p))
        time.sleep(1); o['이름표'] = s.marks()
        if redo: s.click('#btSkip'); s.settle('marks' if s.which != OLD else 'canon', 0 if s.which != OLD else 1); put(o, '다시 해 보기', s.snap()); s.click('#play .opt[data-n="0"]'); s.do_('셋이 함께 듣기'); s.jump(7.6); s.open_choice(o, '또'); put(o, '또 고름', s.pick(1))
        tell(o, s)
        if mute: s.mute()
        return o
    return f
def air(*picks):
    def f(s):
        o = {}; s.open('marks', 1); put(o, '처음', s.snap())
        for w in (8, 4, 12): s.click(f'#play .opt[data-w="{w}"]'); s.run(); s.jump(w + 4.4); time.sleep(.5); put(o, f'{w}박 들음', s.snap())
        s.do_('정하기'); put(o, '정하기', s.snap(), '큰 글', '보기')
        for p in picks: put(o, f'{p}번 고름', s.pick(p))
        o['이름표'] = s.marks(); tell(o, s); return o
    return f

# ---- 내 멜로디 짓기
MADE = "(()=>{const d=__T.app.D;return {lines:d.lines||[],digits:d.digits||null}})()"
def wound(s, d):
    """자판으로 한 바퀴를 채우고 감아요"""
    s.blur()
    if not s.js("[...document.querySelectorAll('.mk.cell.kc')].length"): s.key('ArrowRight')
    s.key(*d); s.run(); time.sleep(.3); s.jump(s.js('__T.app.seq.raw') + 9); time.sleep(.4)
def mine(*laps, hear=True):
    def f(s):
        o = {}; s.open('mine', 0); put(o, '처음', s.snap()); o['처음 이름표'] = s.marks()
        for i, d in enumerate(laps):
            wound(s, d); put(o, f'{i + 1}번째 바퀴 {d}', s.snap()); o[f'{i + 1}번째 이름표'] = s.marks(); s.do_('이 바퀴 감기'); time.sleep(.5); put(o, f'{i + 1}번째 감음', s.snap()); o[f'{i + 1}번째 저장'] = s.js(MADE)
        if len(laps) < 3: s.click('#btSkip'); time.sleep(.6)
        put(o, '다 지음', s.snap()); o['저장'] = s.js(MADE)
        if hear: s.click('#play .snd'); s.run(); time.sleep(.3); put(o, '듣는 중', s.snap()); s.jump(len(laps) * 8 + 17); s.until("!__T.app.seq.run", 12, '끝까지'); put(o, '다 들음', s.snap())
        tell(o, s); return o
    return f
def mine_odd(s):
    """한 박씩 고치기, 비운 채로는 못 감기, 다시 짓기, 새로고침"""
    o = {}; s.open('mine', 0); s.key('ArrowRight', '3', '5', '8'); put(o, '세 박', s.snap()); s.key('ArrowLeft', 'ArrowLeft', '5'); put(o, '두 번째 박을 고침', s.snap()); s.key('ArrowRight', *'55555'); time.sleep(.3); put(o, '나란한 5', s.snap()); tell(o, s)
    s.open('mine', 0); wound(s, '35353533'); s.do_('이 바퀴 감기'); s.click('#btSkip'); time.sleep(.5); s.g.reload(); s.until('__T.app&&__T.app.D&&__T.app.D.digits', 30, '새로고침'); s.js('__T.app.noVid=true'); s.open('mine', 0, wipe=False); put(o, '새로고침 뒤', s.snap()); o['남은 번호'] = s.js(MADE)
    s.click('#btSkip'); time.sleep(.4); put(o, '다시 지을까', s.snap()); s.click('#strip button:has-text("그대로 두기")'); o['그대로 둠'] = s.js(MADE); s.click('#btSkip'); s.click('#strip button:has-text("지우고 다시")'); time.sleep(.9); put(o, '지움', s.snap()); o['지운 뒤'] = s.js(MADE); return o
def mine_hand(s):
    """쓸어서 긋기: 두 화면에서 같은 자리를 지나가면 같은 번호가 되는지(자리는 저마다의 화면에서 물어요)"""
    o = {}; s.open('mine', 0); time.sleep(1.2); m = s.g.mouse
    P = s.js("[...document.querySelectorAll('.mk.cell')].map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})")
    for i, k in enumerate((0, 1, 2, 1, 0, 1, 2, 0)):
        x, y = P[i * 3 + k]; m.move(x, y); m.down() if not i else None; time.sleep(.05)
    m.up(); time.sleep(.3); put(o, '쓸어 그음', s.snap()); o['이름표'] = s.marks(); return o

# ---- 친구의 번호
DIG = '{digits:[3,5,3,8,5,3,5,3],lines:[[3,5,3,8,5,3,5,3]]}'
def friend(*picks, have=True, mute=False):
    def f(s):
        o = {}; s.open('friend', 0, with_=DIG if have else '{digits:null}'); put(o, '처음', s.snap())
        if mute: s.mute()
        for t in ('3 5', '3 5 7', '358', '3 5 8 5 3 5 8 5 3', '5 8 5 3 8 5 3 5'): s.g.fill('#fr', t); time.sleep(.15); put(o, f'{t} 넣음', s.snap())
        for q in ('#both', '#slip'): s.click(q); s.run(); s.jump(4); time.sleep(.3); put(o, f'{q} 듣기', s.snap())
        o['친구'] = s.js('__T.app.D.made.fr'); s.do_('왜 그럴까요'); x = s.snap(); x['보기'].sort(); put(o, '왜', x)  # 보기는 열 때마다 섞여요
        for p in picks: x = s.pick(p); x['보기'].sort(); put(o, f'{p}번 고름', x)
        tell(o, s)
        if mute: s.mute()
        return o
    return f
def friend_pa(s):
    o = {}; s.open('friend', 0, with_=DIG); s.click('#pa'); put(o, '파헬벨의 번호', s.snap()); s.click('#slip'); s.run(); s.click('#slip'); time.sleep(.3); put(o, '켰다 끔', s.snap()); s.click('#both'); s.run(); s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:1}}))"); time.sleep(.3); put(o, '자리 비움', s.snap()); s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:0}}))"); s.do_('왜 그럴까요'); s.do_('다시 듣기'); put(o, '다시 듣기', s.snap()); tell(o, s); return o

# ---- 푸가
def ans(*picks, mute=False):
    def f(s):
        o = {}; s.open('fugue', 0); put(o, '처음', s.snap())
        if mute: s.mute()
        s.click('#play .snd'); s.run(); s.jump(24.5); s.open_choice(o, 'ans')
        for p in picks: put(o, f'{p}번 고름', s.pick(p))
        time.sleep(.8); o['이름표'] = s.marks(); tell(o, s)
        if mute: s.mute()
        return o
    return f
def catch(*taps, how='button', away=0):
    def f(s):
        o = {}; s.open('fugue', 1); put(o, '처음', s.snap()); s.click('#play .snd'); s.run()
        for i, b in enumerate(taps):
            s.at_(b)
            if how == 'key': s.key(' ')
            elif how == 'tap': s.g.mouse.move(W * .5, H * .55); s.g.mouse.down(); s.g.mouse.up()
            else: s.g.locator('#btDo').click(force=True)
            time.sleep(.12); put(o, f'{i + 1}번째 누름 {b}박', s.snap(), '안내', '기록')
        if away: s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:1}}))"); time.sleep(.4); put(o, '자리 비움', s.snap()); s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:0}}))"); s.click('#play .snd'); s.run()
        s.jump(147.4); s.until("/붙잡았어요\\.$/.test(__T.snap()['큰 글'])", 14, '끝'); time.sleep(1); put(o, '끝', s.snap()); o['이름표'] = s.marks(); tell(o, s); return o
    return f
def nine(s):
    o = {}; s.open('fugue', 2); time.sleep(.6); put(o, '처음', s.snap()); o['처음 이름표'] = s.marks()
    for i in (0, 4, 8): s.click(f'#play [data-e="{i}"]'); s.run(); time.sleep(1.1); put(o, f'{i + 1}번 누름', s.snap(), '큰 글', '글', '보기', '큰 단추')
    for v in (0, 2, 1, 3): s.click(f'#play [data-v="{v}"]'); time.sleep(.3); put(o, f'목소리 {v}', s.snap(), '큰 글', '글', '보기', '기록')
    s.do_('아홉 번 포개기'); time.sleep(2); put(o, '포갬', s.snap()); o['포갠 이름표'] = s.marks(); s.do_('높이 맞추기'); time.sleep(1.4); put(o, '맞춤', s.snap()); o['맞춘 이름표'] = s.marks(); return o

# ---- 4차시: 비발디 봄. 누르고 놓는 것은 자판의 스페이스로(두 화면에 똑같이)
def space(s, down): s.blur() if down else None; (s.g.keyboard.down if down else s.g.keyboard.up)(' ')
def away(s): s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:1}}))"); time.sleep(.4)
def back_(s): s.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:0}}))"); time.sleep(.2)
def call(s):
    o = {}; s.open('spring', 0); put(o, '처음', s.snap())
    for i, (a, z) in enumerate(((0, 6), (12, 20), (26, 38))):
        if i: s.at_(a)
        space(s, True); s.run(); s.until(f'__T.app.seq.raw>={a + .8}', 9, '누름'); put(o, f'{i + 1}번째 누름', s.snap()); s.at_(z); space(s, False); time.sleep(.2); put(o, f'{i + 1}번째 놓음', s.snap())
    s.jump(51.4); s.title('같은 멜로디예요', 15); put(o, '다 들음', s.snap()); s.click('#play .snd'); s.run(); time.sleep(.3); put(o, '키우는 중', s.snap()); s.click('#play .snd'); time.sleep(.3); put(o, '멈춤', s.snap()); s.click('#play .snd'); s.run(); s.jump(23.8); s.title('조금씩 커지는 것', 12); put(o, '실험 끝', s.snap()); tell(o, s); return o
def call_away(s):
    o = {}; s.open('spring', 0); space(s, True); s.run(); s.at_(5); away(s); put(o, '자리 비움', s.snap()); space(s, False); back_(s); space(s, True); s.run(); time.sleep(.4); put(o, '다시 누름', s.snap()); space(s, False); tell(o, s); return o
def tutti(*moves, how='key', gone=0, mute=False):
    """moves: (박, 'd' 누름 | 'u' 놓음 | 뛰어갈 박). 바뀌는 자리(51~54, 107.5~110.5박)는 채점하지 않아서 그 안에서 움직여요"""
    def f(s):
        o = {}; s.open('tutti', 0); put(o, '처음', s.snap())
        if mute: s.mute()
        time.sleep(.4); s.grab(how); s.run(); s.until('__T.app.seq.raw>=28.6', 9, '첫 누름'); put(o, '누름', s.snap()); down = True
        if gone: s.at_(gone); away(s); put(o, '자리 비움', s.snap()); s.drop(how); back_(s); time.sleep(.4); s.grab(how); s.run(); s.until('__T.app.seq.raw>=28.6', 9, '다시'); put(o, '다시 누름', s.snap())
        for b, m in moves:
            s.at_(b, 40)
            if m == 'd': s.grab(how); down = True
            elif m == 'u': s.drop(how); down = False
            else: s.jump(m)
        s.jump(121.6) if s.js('__T.app.seq.raw') > 111 else None; s.title('비발디와 같았어요', 40); down and s.drop(how); time.sleep(1); put(o, '끝', s.snap()); o['이름표'] = s.marks(); tell(o, s)
        if mute: s.mute()
        return o
    return f
def back(*picks, mute=False):
    def f(s):
        o = {}; s.open('tutti', 1); put(o, '처음', s.snap()); o['처음 이름표'] = s.marks()
        if mute: s.mute()
        for i, b in enumerate((108, 160, 220)): s.click(f'#play [data-r="{i}"]'); s.run(); s.jump(b + 5.6); s.until(f'__T.app.seq.raw>={b + 6.3}', 9, f'{i + 1}번'); time.sleep(.2); put(o, f'{i + 1}번 들음', s.snap())
        for p in picks: put(o, f'{p + 1}번이 어둡다', s.pick(p))
        time.sleep(1); o['이름표'] = s.marks()
        for q in ('1', '1', '-1'): s.click(f'#play [data-s="{q}"]'); s.run(); time.sleep(.5); put(o, f'대목 {q} {len(o)}', s.snap())
        tell(o, s)
        if mute: s.mute()
        return o
    return f
def four(s):
    o = {}; s.open('four', 0); time.sleep(.4); put(o, '처음', s.snap()); o['처음 이름표'] = s.marks()
    for i in (0, 2, 1, 3): s.click(f'#play [data-f="{i}"]'); s.run(); time.sleep(.5); put(o, f'{i}번 곡', s.snap()); o[f'{i}번 곡의 자리'] = s.js('Math.round(__T.app.seq.raw/4)')
    s.click('#play [data-f="3"]'); time.sleep(.3); put(o, '멈춤', s.snap()); tell(o, s); return o
UN = {'un1': (0, 30), 'un2': (1, 20), 'un3': (2, 26)}
def un(id, *picks, mute=False, see=True):
    def f(s):
        i, b = UN[id]; o = {}; s.open('unheard', 0, with_='{ear:{' + ','.join(f"un{n + 1}:{{ok:1,a:0,n:1}}" for n in range(i)) + '}}'); put(o, '처음', s.snap())
        if mute: s.mute()
        s.click('#play .snd'); s.run(); s.jump(b - 1.2); s.open_choice(o, id)
        for p in picks: put(o, f'{p}번 고름', s.pick(p))
        time.sleep(.6); o['이름표'] = s.marks()
        if see: s.click('#play .snd'); s.run(); time.sleep(.4); put(o, '그림 보며 듣기', s.snap()); s.click('#play .snd'); time.sleep(.3); put(o, '멈춤', s.snap())
        if i < 2: s.click('#btDo'); s.who(i + 2); time.sleep(.9); put(o, '다음', s.snap()) # 마지막 문항 다음은 두 화면이 다른 곳으로 가요
        tell(o, s)
        if mute: s.mute()
        return o
    return f

# ---- 보내기: 문항마다 같은 이름, 같은 값으로 가는지(총점은 차시가 달라 따로 봐요: s5_hub.py)
ITEMS = {'send3': ['두 번째 방울 때 첫 번째 사람', '한 박 밀면 부딪힌 까닭', '두 번째 목소리의 높이', '푸가 주제 붙잡기', '내 번호 여덟 개'], 'send4': ['혼자와 모두 가려듣기', '처음 듣는 곡 1 (파사칼리아)', '처음 듣는 곡 2 (푸가의 기법)', '처음 듣는 곡 3 (조화의 영감)']}
def send(id, ears, more='{}', note='같은 베이스 위에 있어서요'):
    def f(s):
        o = {}; s.open('marks' if id == 'send3' else 'spring', 0, with_=more); s.js(f"{json.dumps(ears)}.forEach((x)=>__T.app.ear(...x)); __T.app.store.save()")
        if s.which == OLD:
            c = 'c3'; k = s.js(f"(()=>{{const a=__T.app;a.go(a.ids.indexOf('{c}'),0);return a.cur.steps.length-1}})()"); s.js(f"__T.again('{c}',{k})"); s.settle(c, k)
        else: s.js(f"__T.again('{id}',0)"); s.settle(id, 0)
        s.g.fill('#note', note); n0 = len(hub_log(s.o)); s.do_('선생님께 보내기'); s.until("/보냈어요/.test(document.querySelector('#st').textContent)", 15, '보냄'); L = [x for x in hub_log(s.o)[n0:] if x.get('type') == 'submit' and x.get('ws') == s.which]; assert len(L) == 1, f'허브에 닿은 제출 {len(L)}개'; a = L[0]['data']['answers']
        for k in ITEMS[id]: o[k] = a.get(k, '(없음)')
        return o
    return f

S3.TESTS = [
    ('bell', 'bell 바로 맞힘', bell(1), 0),
    ('bell', 'bell 틀림 둘과 맞음, 다시 해 보기', bell(0, 0, 2, 1, note=0, redo=True), 0),
    ('bell', 'bell 마지막 음에 달기', bell(2, 1, note=7), 0),
    ('bell', 'bell 소리 끄고', bell(1, mute=True), 0),
    ('air', 'air 바로 맞힘', air(0), 0),
    ('air', 'air 틀림 셋과 맞음', air(2, 1, 3, 0), 0),
    ('mine', 'mine 한 바퀴만', mine('35853535'), 0),
    ('mine', 'mine 세 바퀴', mine('35353533', '58535853', '88535358'), 0),
    ('mine', 'mine 고치기, 다시 짓기, 새로고침', mine_odd, 0),
    ('mine', 'mine 쓸어서 긋기', mine_hand, 0),
    ('friend', 'friend 바로 맞힘', friend(1), 0),
    ('friend', 'friend 내 번호 없이, 틀림 둘과 맞음', friend(0, 2, 1, have=False), 0),
    ('friend', 'friend 파헬벨의 번호, 멈추기, 자리 비움', friend_pa, 0),
    ('friend', 'friend 소리 끄고', friend(1, mute=True), 0),
    ('ans', 'ans 바로 맞힘', ans(0), 0),
    ('ans', 'ans 틀림 둘과 맞음', ans(1, 2, 2, 0), 0),
    ('ans', 'ans 소리 끄고', ans(0, mute=True), 0),
    ('catch', 'catch 넷 다 붙잡음', catch(48, 68, 102, 130), 0),
    ('catch', 'catch 셋과 헛누름 둘(맞음)', catch(40, 48, 62, 68, 130), 0),
    ('catch', 'catch 셋과 헛누름 셋(아님)', catch(40, 48, 62, 68, 82, 130, how='key'), 0),
    ('catch', 'catch 둘(아님)', catch(48, 102, how='tap'), 0),
    ('catch', 'catch 안 누름', catch(), 0),
    ('catch', 'catch 창의 앞 끝과 뒤 끝', catch(45.9, 76.6, 95.8, 138.6), 0),
    ('catch', 'catch 창 바로 밖', catch(45.2, 78, 95.2, 140), 0),
    ('catch', 'catch 잇달아 누름(1.5박 안은 한 번)', catch(47, 47.9, 49.2, 68, 102), 0),
    ('catch', 'catch 듣다가 자리 비움', catch(48, 68, away=1), 0),
    ('nine', 'nine 번호, 마지막 목소리, 포개기', nine, 0),
    ('send3', 'send3 다 맞힘', send('send3', [['bell', True, 1], ['why', True, 1], ['ans', True, 0], ['catch', True, 4, 0]], DIG), 0),
    ('send3', 'send3 틀림', send('send3', [['bell', False, 2], ['bell', True, 1], ['why', False, 0], ['ans', False, 2], ['catch', False, 2, 3]], '{digits:null}', ''), 0),
    # 4차시
    ('call', 'call 세 번 부르고 실험까지', call, 0),
    ('call', 'call 누르다가 자리 비움', call_away, 0),
    ('tutti', 'tutti 비발디와 똑같이', tutti((52, 'u'), (52.6, 88), (109, 'd')), 0),
    ('tutti', 'tutti 계속 누름, 81퍼센트(맞음)', tutti((52.6, 100)), 0),
    ('tutti', 'tutti 계속 누름, 79퍼센트(아님)', tutti((52.6, 99)), 0),
    ('tutti', 'tutti 첫머리만 누름(아님), 단추로', tutti((29.2, 'u'), (52.6, 94), how='button'), 0),
    ('tutti2', 'tutti 거꾸로 누름(아님), 손가락으로', tutti((29.2, 'u'), (52, 'd'), (52.6, 90), (109, 'u'), how='mouse'), 0),
    ('tutti2', 'tutti 듣다가 자리 비움', tutti((52, 'u'), (52.6, 96), (109, 'd'), gone=34), 0),
    ('tutti2', 'tutti 소리 끄고', tutti((52, 'u'), (52.6, 98), (109, 'd'), mute=True), 0),
    ('back', 'back 바로 맞힘', back(2), 0),
    ('back', 'back 틀림 둘과 맞음', back(0, 1, 1, 2), 0),
    ('back', 'back 소리 끄고', back(2, mute=True), 0),
    ('four', 'four 네 곡과 멈추기', four, 0),
    ('un1', 'un1 바로 맞힘', un('un1', 0), 0),
    ('un1', 'un1 틀림 셋과 맞음', un('un1', 1, 2, 3, 0), 0),
    ('un1', 'un1 소리 끄고', un('un1', 0, mute=True), 0),
    ('un2', 'un2 바로 맞힘', un('un2', 2), 0),
    ('un2', 'un2 틀림 셋과 맞음', un('un2', 3, 1, 0, 2), 0),
    ('un3', 'un3 바로 맞힘', un('un3', 3), 0),
    ('un3', 'un3 틀림 셋과 맞음', un('un3', 0, 1, 2, 3), 0),
    ('send4', 'send4 다 맞힘', send('send4', [['tutti', True, 96], ['un1', True, 0], ['un2', True, 2], ['un3', True, 3]]), 0),
    ('send4', 'send4 틀림', send('send4', [['tutti', False, 41], ['un1', False, 1], ['un1', True, 0], ['un2', False, 3], ['un3', False, 0]], '{}', ''), 0),
]
S3.PAIR = [('ch/canon.js', '3/marks.js'), ('ch/mine.js', '3/mine.js'), ('ch/mine.js', '3/friend.js'), ('ch/fugue.js', '3/fugue.js'), ('ch/check.js', '3/send.js'),
           ('ch/spring.js', '4/spring.js'), ('ch/spring.js', '4/tutti.js'), ('ch/check.js', '4/four.js'), ('ch/check.js', '4/unheard.js'), ('ch/check.js', '4/send.js')]

def group(j):
    """묶음 하나: 허브 하나와 크롬 둘. 쓴 글을 모아서 돌려줘요"""
    o, only, port = j; out = io.StringIO(); o.only = [only]; o.hub = f'http://localhost:{port}/'; o.t0 = time.time()
    h = subprocess.Popen([sys.executable, str(ROOT / 'test/mock_hub.py'), str(port)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(60):
            try: hub_log(o); break
            except Exception: time.sleep(.15)
        else: raise RuntimeError('시험용 허브가 켜지지 않음')
        assert h.poll() is None, f'{port} 자리를 다른 것이 쓰고 있음'
        with contextlib.redirect_stdout(out): r = S3.run(o)
    except Exception as e: r = {'못 함': 1}; out.write(f'{only}: {e}\n')
    finally: h.terminate(); h.wait()
    return only, r, out.getvalue(), time.time() - o.t0

if __name__ == '__main__':
    G = list(dict.fromkeys(t[0] for t in S3.TESTS)); a = argparse.ArgumentParser(); a.add_argument('--base', default=os.environ.get('SIL_BASE', 'http://localhost:8810')); a.add_argument('--port', type=int, default=int(os.environ.get('SIL_PORT', 8812))); a.add_argument('--lesson', choices=['3', '4', ''], default='', help='한 차시만'); a.add_argument('--only', default=''); a.add_argument('--name', default=''); a.add_argument('--jobs', type=int, default=4); a.add_argument('--long', action='store_true'); a.add_argument('--list', action='store_true'); a.add_argument('-v', action='store_true'); o = a.parse_args(); only = o.only.split(',') if o.only else ['code'] + (G if not o.lesson else G[:G.index('call')] if o.lesson == '3' else G[G.index('call'):])
    if o.list: [print(t[1]) for t in S3.TESTS]; sys.exit(0)
    bad = S3.code(o.v) if 'code' in only else 0; todo = [g for g in G if g in only]; all_ = {}
    with ProcessPoolExecutor(o.jobs) as ex:
        for g, r, text, sec in ex.map(group, [(o, g, o.port + i % 6) for i, g in enumerate(todo)]):
            print(f'== {g} ({sec:.0f}초)\n{text}', end='', flush=True)
            for k, n in r.items(): all_[k] = all_.get(k, 0) + n
    print(', '.join(f'{k} {n}' for k, n in all_.items() if n)); sys.exit(1 if bad or all_.get('다름') or all_.get('못 함') else 0)
