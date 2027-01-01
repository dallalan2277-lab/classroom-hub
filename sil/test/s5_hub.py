"""[S5] 'sil' 3, 4차시 활동이 허브(선생님 시트)와 제대로 이야기하는지 시험용 가짜 허브로 확인해요.

쓰는 법 (저장소 맨 위에서. 진짜 허브로는 한 번도 보내지 않아요)
  1) python sil/test/serve.py 8810              화면을 여는 서버 (이미 떠 있으면 그대로)
  2) python sil/test/s5_hub.py                  열두 묶음을 차례로 모두
     python sil/test/s5_hub.py --only away,video 골라서. 3차시: away away2 video send reopen switch teacher, 4차시: only4 all4 away4 away4b teacher4
     --shots 폴더                                 멈춘 화면을 그 폴더에 남겨요
  둘을 나란히 돌릴 때는 하나에 SIL_PORT=8819를 주세요.
가짜 허브(test/mock_hub.py, 8818번)는 이 시험이 스스로 띄우고 끝나면 꺼요. 준비: pip install playwright, 크롬.
다른 번호에서 돌릴 때: SIL_BASE(화면 서버), SIL_PORT(이 시험이 띄울 가짜 허브)
1차시 시험(s3_hub.py)의 자리 비움 흉내, 가짜 유튜브, 3차시 도우미(s5.py)를 가져다 써요.
away는 표시한 음과 내 멜로디 짓기, away2는 친구의 번호와 대답하는 목소리(푸가)의 자리 비움이에요.
노래는 시계를 옮겨서(skip) 빨리 들어요. 소리를 귀로 듣지는 않고, 소리 장치에서 울리는 음의 수를 세요.
항목마다 통과 / 실패로 적어요. '살핌'은 통과·실패를 가리지 않고 적어 두기만 해요.
"""
import argparse, json, os, re, subprocess, sys, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent; ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
import s3_hub as H  # noqa: E402
from s3 import hub  # noqa: E402
from s5 import Pupil3, SPY  # noqa: E402

H.BASE = os.environ.get('SIL_BASE', 'http://localhost:8810'); H.PORT = os.environ.get('SIL_PORT', '8818')
# 화면은 ?hub=http://localhost:번호/ 로 열고, 파이썬이 허브에 물을 때는 127.0.0.1을 써요(윈도에서 localhost는 물을 때마다 늦어져요)
PAGE_HUB = f'http://localhost:{H.PORT}/'; H.HUB = f'http://127.0.0.1:{H.PORT}/'
check, note, log, wait_log, SECRET = H.check, H.note, H.log, H.wait_log, H.SECRET
SERVER, OUT = [], set()
MINE, FR = Pupil3.MINE, [5, 3, 5, 8, 5, 3, 5, 3]
words = lambda a: ' '.join(map(str, a))


def start_hub():
    SERVER.append(subprocess.Popen([sys.executable, str(ROOT / 'test' / 'mock_hub.py'), H.PORT]))
    for _ in range(50):
        try: hub(H.HUB, 'log'); return
        except OSError: time.sleep(.1)
    raise RuntimeError('가짜 허브가 뜨지 않았어요')


def stop_hub():
    while SERVER: s = SERVER.pop(); s.terminate(); s.wait()


class Kid(H.Kid, Pupil3):
    fast = True  # s5.py의 skip(b)이 노래의 시계를 옮기게

    def __init__(self, play, o, url='', delay=0, num=(1, 8, 12), name='시험이'):
        super().__init__(play, o, url, delay, num, name)
        self.url = f'{H.BASE}/sil/?hub={PAGE_HUB}{url}'
        self.g.add_init_script(SPY)

    def close(self):
        bad = [u for u in self.outside if 'script.google' in u or 'googleusercontent' in u]
        if bad: check(False, '진짜 허브로 가려는 요청이 없음', bad[:5])
        for u in set(self.outside) - set(bad) - OUT: OUT.add(u); note(f'바깥으로 가려다 막힌 요청(허브 아님): {u}')
        super().close()

    def new_page(self):
        """창(page)을 닫고 같은 context에서 다시 열어요."""
        self.g.close(); g = self.g = self.x.new_page(); g.set_default_timeout(9000); g.set_default_navigation_timeout(60000)
        g.on('pageerror', lambda e: self.errs.append(str(e)[:500])); g.on('console', lambda m: self.errs.append(m.text[:300]) if m.type == 'error' and 'favicon' not in m.text and 'ERR_' not in m.text else None)
        g.on('dialog', lambda d: d.accept()); g.add_init_script(SPY); self.cdp = self.x.new_cdp_session(g)
        self.open(); time.sleep(1.2)

    def act(self, id, k=0):
        """문을 지나지 않고 그 활동의 k번째 단계로."""
        self.js(f"sil.open('{id}',{k})")
        self.until(f"sil.lesson.ph==='act'&&sil.app&&sil.app.ch==='{id}'&&sil.app.st==={k}", 30, f'{id}/{k} 들어가기'); time.sleep(.8)

    def ear_(self): return (self.store() or {}).get('ear', {})
    def made(self): return (self.store() or {}).get('made', {})
    def txt(self, q): return self.js(f"(document.querySelector({json.dumps(q)})||{{}}).innerText||''")
    def playing(self): self.until('sil.app.seq&&sil.app.seq.run', 15, '소리 시작')
    def raw(self): return self.js('sil.app&&sil.app.seq?sil.app.seq.raw:null')
    def on_cells(self): return self.g.locator('.mk.cell.on').count()
    def sounds(self, t=6):
        try: self.g.wait_for_function('sil.app.seq&&sil.app.seq.run&&sil.app.S.live.size>0', timeout=t * 1000); return True
        except Exception: return False
    def noerr(self, tag=''):
        e = [x for x in self.errs if 'Failed to load resource' not in x]
        check(not e, f'{tag}화면 오류 없음', e)


def watch(p, secs):
    live, seq, clip, ctx, end = 0, False, False, set(), time.time() + secs
    while time.time() < end:
        s = p.sound(); ctx.add(s.get('ctx'))
        if s.get('ctx') == 'running': live = max(live, s['live'])
        seq |= s['seq']; clip |= s.get('clip') == 1; time.sleep(.15)
    return {'live': live, 'seq': seq, 'clip': clip, 'ctx': sorted(map(str, ctx))}


def signals(type, n=0, t=6):
    """허브에 온 신호 가운데 서로 다른 것. 화면이 가려질 때의 '자리 비움'은 돌아온 뒤 똑같은 것이 한 번 더 가고,
    진짜 허브(hub/Code.gs)는 같은 신호를 한 번만 적어요. n개가 될 때까지 잠깐 기다려요."""
    end = time.time() + t
    while True:
        u = {(e['sid'], e['away'], e['t']) for e in log(type)}
        if len(u) >= n or time.time() > end: return u
        time.sleep(.2)


def cut(p, how, tag):
    """자리를 비웠다 돌아와요. 멈춤, 허브의 자리 비움·복귀, 저절로 다시 나지 않음을 살펴요. 돌려주는 값은 멈춘 박."""
    na, nb = len(signals('away')), len(signals('back'))
    p.sounds(); before = p.sound(); check(before['seq'] and before['live'] > 0, f'{tag} 비우기 전에 소리가 나는 중', before)
    if how == '가려짐': p.js(H.HIDE); time.sleep(.6)
    else: p.js(H.BLUR); time.sleep(3.6)
    w = watch(p, .9); at = p.raw()
    check(not w['seq'] and w['live'] == 0, f'{tag} 비운 동안 악보가 멈추고 소리가 안 남', w)
    check(len(signals('away', na + 1)) == na + 1, f"{tag} 허브에 '자리 비움'이 한 번 감", len(signals('away')) - na)
    check(p.g.locator('.cr-warn').count() == 1, f'{tag} 경고 창이 뜸')
    p.back()
    check(len(signals('back', nb + 1)) == nb + 1, f"{tag} 돌아오면 '복귀'가 한 번 감", len(signals('back')) - nb)
    w = watch(p, .9)
    check(not w['seq'] and w['live'] == 0 and p.g.locator('.cr-veil').count() == 0, f'{tag} 돌아와도 소리가 저절로 다시 나지 않고 경고가 닫힘', w)
    check(len(signals('away')) == na + 1 and len(signals('back')) == nb + 1, f"{tag} 그 뒤에 새 '자리 비움'·'복귀'가 더 가지 않음", (len(signals('away')) - na, len(signals('back')) - nb))
    note(f"{tag} 돌아온 뒤 큰 단추: {p.txt('#btDo')!r}, 소리 단추: {p.txt('#play .snd')!r}, 안내: {p.where_text()!r}")
    return at


def resume(p, q, tag, stop=None):
    """학생이 q를 눌러 이어 가요. stop을 주면 끊긴 자리에서 이어지는지도 봐요."""
    time.sleep(.4); p.g.click(q); p.playing(); b0 = p.js('sil.app.seq.b0')
    check(p.sounds(), f'{tag} 학생이 다시 눌러 이어 갈 수 있음', p.sound())
    if stop is None: note(f'{tag} 다시 누르면 {b0:.1f}박부터')
    else: check(abs(b0 - stop) < 1.5, f'{tag} 끊긴 자리에서 이어짐', f'끊긴 {stop:.1f}박, 다시 시작 {b0:.1f}박')


HOWS = ('가려짐', '초점 잃음')


def part(play, o, title, fn, url='', delay=0, login=True):
    """학생 하나로 한 갈래를 해요. 중간에 멈춰도 다음 갈래는 이어서 해요."""
    print(f'  -- {title}', flush=True); hub(H.HUB, 'clear'); p = Kid(play, o, url=url, delay=delay)
    try:
        if login: p.open(); p.login()
        fn(p); p.noerr(f'[{title}] ')
    except Exception as e:
        check(False, f'{title} 중간에 멈춤', str(e)[:700])
        if o.shots: p.shot('stopped')
    finally: p.close()


# ---- 자리 비움
def a_marks(p):
    check(len(wait_log('start')) == 1 and log('start')[0]['ws'] == 'sil' and log('start')[0]['num'] == '10812', "로그인하면 허브에 '시작'이 ws: sil로 옴", log('start'))
    p.act('marks'); p.tap('#play .opt[data-n="3"]'); time.sleep(.4); p.do('셋이 함께 듣기'); p.playing()
    for how in HOWS:
        tag = f'[marks/0 {how}]'; cut(p, how, tag)
        check('bell' not in p.ear_(), f'{tag} 끊긴 듣기는 점수로 적히지 않음', p.ear_())
        check(p.g.locator('#play .opt[data-i]:not([disabled])').count() == 0, f'{tag} 끝까지 안 들은 채로는 보기가 켜지지 않음')
        resume(p, '#btDo', tag)
    p.beat(12.6); p.opened(); p.opt('벌써 다른'); time.sleep(.4); e = p.ear_().get('bell')
    check(bool(e) and e['ok'] == 1 and e['n'] == 1, '[marks/0] 끊겼다 이어 들은 뒤 고른 답이 한 번 적힘', e)


def a_mine(p):
    p.act('mine'); time.sleep(.4)
    for i, d in enumerate(MINE[:5]): p.poke(*p.peg(i, d)); time.sleep(.1)
    p.playing()
    for how in HOWS:
        tag = f'[mine/0 짓는 중 {how}]'; cut(p, how, tag)
        check(p.made().get('cur') == [0] + MINE[:5] + [0] * 3 and p.on_cells() == 5, f'{tag} 고른 다섯 박이 그대로', (p.made(), p.on_cells()))
        resume(p, '#btDo', tag)
    for i, d in enumerate(MINE[5:], 5): p.poke(*p.peg(i, d)); time.sleep(.1)
    p.do('이 바퀴 감기', 30); p.h2('두 번째 바퀴예요'); time.sleep(.6); p.tap('#btSkip'); p.h2('한 사람 몫을'); time.sleep(.8)
    check(p.store()['digits'] == MINE, '[mine/0] 끊겼다 이은 바퀴가 번호로 남음', p.store()['digits'])
    p.g.click('#play .snd'); p.playing()
    for how in HOWS:
        tag = f'[mine/0 내 카논 듣기 {how}]'; cut(p, how, tag)
        check(p.txt('#play .snd') == '내 카논 듣기', f"{tag} 소리 단추가 '내 카논 듣기'로 돌아옴", p.txt('#play .snd'))
        resume(p, '#play .snd', tag)
    check(p.ear_() == {}, '[mine/0] 점수가 없는 활동이라 아무 점수도 안 적힘', p.ear_())


def a_friend(p):
    p.act('friend'); p.g.fill('#fr', words(FR)); time.sleep(.5); p.g.click('#both'); p.playing()
    for how in HOWS:
        tag = f'[friend/0 {how}]'; cut(p, how, tag)
        check('why' not in p.ear_() and p.made().get('fr') == FR, f'{tag} 점수 없이 친구 번호만 그대로', (p.ear_(), p.made()))
        check(p.g.locator('#play .snd.run').count() == 0, f'{tag} 소리 단추의 켜짐 표시가 꺼짐')
        note(f"{tag} 끊긴 듣기 뒤의 큰 단추: {p.txt('#btDo')!r}")
        resume(p, '#both', tag)
    p.g.click('#slip'); p.playing(); cut(p, '가려짐', '[friend/0 한 박 밀어 듣기]')
    note(f"[friend/0] 두 가지를 누르자마자 끊어도 큰 단추: {p.txt('#btDo')!r} (눌렀는지만 세고 끝까지 들었는지는 안 봐요)")
    p.do('왜 그럴까요'); p.h2('왜 부딪혔을까요'); time.sleep(.4); p.opt('서로 다른 화음'); time.sleep(.4); e = p.ear_().get('why')
    check(bool(e) and e['ok'] == 1 and e['n'] == 1, '[friend/0] 끊긴 뒤에도 물음까지 가고 고른 답이 한 번 적힘', e)


def a_fugue0(p):
    p.act('fugue'); time.sleep(.4); p.g.click('#play .snd'); p.playing(); time.sleep(1.5)
    for how in HOWS:
        tag = f'[fugue/0 {how}]'; stop = cut(p, how, tag)
        check('ans' not in p.ear_() and p.g.locator('#play .opt[data-i]:not([disabled])').count() == 0, f'{tag} 점수 없고 보기는 아직 잠김', p.ear_())
        resume(p, '#play .snd', tag, stop); time.sleep(1.5)
    p.beat(27, 40); p.opened(); p.opt('더 낮게'); time.sleep(.4); e = p.ear_().get('ans')
    check(bool(e) and e['ok'] == 1 and e['n'] == 1, '[fugue/0] 끊겼다 이어 들은 뒤 고른 답이 한 번 적힘', e)


def a_fugue1(p):
    p.act('fugue', 1); time.sleep(.4); p.g.click('#play .snd'); p.playing()
    for b, how in ((48, '가려짐'), (68, '초점 잃음')):
        tag = f'[fugue/1 {how}]'; p.beat(b); p.do('주제다'); p.until("document.querySelector('#where').innerText.includes('붙잡았어요')", 4, f'{b}박 붙잡기')
        stop = cut(p, how, tag)
        check('catch' not in p.ear_() and '붙잡았어요' not in p.txt('#lsay h2'), f'{tag} 끊긴 회는 점수로 적히지 않고 결과 화면도 안 나옴', p.ear_())
        resume(p, '#play .snd', tag, stop)
    for b in (102, 130): p.beat(b); p.do('주제다'); time.sleep(.3)
    p.skip(147.5); p.h2('4번 붙잡았어요', 40); e = p.ear_().get('catch')
    check(bool(e) and e['ok'] == 1 and e['a'] == 4 and e['n'] == 1, '[fugue/1] 끊기 전에 붙잡은 것까지 네 번이 한 번 적힘', e)


def t_away(play, o):
    part(play, o, 'marks', a_marks); part(play, o, 'mine', a_mine)


def t_away2(play, o):
    part(play, o, 'friend', a_friend); part(play, o, 'fugue/0', a_fugue0); part(play, o, 'fugue/1', a_fugue1)


def t_video(play, o):
    for delay, when in ((0, '영상이 흐르는 중'), (2500, '영상을 여는 중')):
        for how in HOWS:
            tag = f'[fugue/2 {when} {how}]'

            def run(p):
                p.act('fugue', 2); p.g.click('#play .alt')  # 영상으로 듣기
                if delay: p.g.wait_for_selector('#vid iframe'); time.sleep(.7)
                else: p.until('sil.app.clip&&sil.app.clip.st===1', 15, '영상 재생'); time.sleep(.8)
                fr = lambda: next(f for f in p.g.frames if 'youtube-nocookie' in f.url)
                if how == '가려짐': p.js(H.HIDE); time.sleep(delay / 1000 + 1.5)
                else: p.js(H.BLUR); time.sleep(3.6 + delay / 1000)
                got = fr().evaluate('got'); s = p.sound()
                check('pauseVideo' in got and s['clip'] == 2, f'{tag} 자리를 비우면 영상이 멈춤', f'상태 {s} 받은 명령 {got[-8:]}')
                check(len(signals('away', 1)) == 1, f"{tag} 허브에 '자리 비움'이 한 번 감", len(signals('away')))
                p.back(); check(len(signals('back', 1)) == 1, f"{tag} 허브에 '복귀'가 한 번 감", len(signals('back')))
                w = watch(p, 1.2); check(not w['clip'] and not w['seq'] and w['live'] == 0, f'{tag} 돌아와도 저절로 다시 틀리지 않음', w)
                note(f"{tag} 돌아온 뒤 소리 단추: {p.txt('#play .snd')!r}, 안내: {p.where_text()!r}")
                n = len(fr().evaluate('got'))
                p.g.click('#play .snd'); time.sleep(.8)
                if p.sound()['clip'] != 1: p.g.click('#play .snd'); time.sleep(.8); note(f'{tag} 다시 틀려면 단추를 두 번 눌러야 했음')
                s = p.sound(); check(s['clip'] == 1, f'{tag} 돌아와서 다시 틀 수 있음', f"{s} {fr().evaluate('got')[n:]}")
                check(p.ear_() == {}, f'{tag} 점수는 안 적힘', p.ear_())
            part(play, o, tag, run, delay=delay)


# ---- 보내기
def items(path):
    """submit.js에 적힌 [기록 이름, 화면 이름]."""
    s = (ROOT / path).read_text(encoding='utf-8'); s = s[s.index('export const ITEMS'):s.index('const AT =')]
    return dict(re.findall(r"\['(\w+)', '([^']+)'", s))


ONE, TWO, THREE, FOUR = H.NAMES
BASE_KEYS = {'제출 차시', '차시별 점수', '안 한 활동', *ONE, *TWO, *THREE, '1차시 한 문장', '2차시 한 문장', '3차시 한 문장', '내 번호 여덟 개'}
ALL_DONE = {'못 견디고 놓은 자리', '에어도 몇 박 뒤에 겹치면 어울리나', '더 탄식처럼 들린 베이스', '들어 본 고리 폭'}


def state(p): return p.js("({st:document.querySelector('#st').innerText,where:document.querySelector('#where').innerText,do:document.querySelector('#btDo').innerText,skip:document.querySelector('#btSkip').innerText})")


def open_send(p, id='send3'):
    p.js(f"sil.open('{id}',0)"); p.until(f"sil.lesson.ph==='act'&&sil.app&&sil.app.ch==='{id}'&&!!document.querySelector('#note')", 30, '제출 화면'); time.sleep(1)


def s_only3(p):
    p.js("sil.open('marks')"); p.marks(); p.mine(); p.friend(); p.fugue(); p.enter('send3')
    note('제출 화면의 글: ' + ' / '.join(x for x in p.txt('#lsay').split('\n') if x.strip())[:500])
    p.g.fill('#note', '가짜 셋째 문장'); press = lambda q='#btDo': H.press(p, q)
    press(); r = log('submit'); d = r[-1]['data'] if r else {}; a = d.get('answers', {})
    check(len(r) == 1 and r[0]['ws'] == 'sil' and r[0]['num'] == '10812' and r[0]['name'] == '시험이' and '보냈어요' in state(p)['st'], '보내기가 한 번 감(ws sil)', (len(r), state(p)))
    check(d.get('score') == 4 and d.get('total') == 10 and d.get('wrong') == [], '점수 4 / 총점 10, 틀린 것 없음', (d.get('score'), d.get('total'), d.get('wrong')))
    check(set(a) == BASE_KEYS, '답에 1~3차시 문항만 있음(4차시 문항, 안 한 것의 값 없음)', f'더 감 {sorted(set(a) - BASE_KEYS)} 빠짐 {sorted(BASE_KEYS - set(a))}')
    check(all(a.get(k) == '안 함' for k in ONE + TWO) and a.get('1차시 한 문장') == a.get('2차시 한 문장') == '안 씀', '앞 차시 문항은 안 함·안 씀', {k: a.get(k) for k in ONE + TWO})
    check(a.get('제출 차시') == '3차시까지', "'제출 차시'가 3차시까지", a.get('제출 차시'))
    check(a.get('차시별 점수') == '1차시 0/4(안 함 4) · 2차시 0/2(안 함 2) · 3차시 4/4', "'차시별 점수'의 값", a.get('차시별 점수'))
    check(all('(맞음)' in a.get(k, '') for k in THREE), '3차시 네 문항의 고른 답', {k: a.get(k) for k in THREE})
    check(a.get('내 번호 여덟 개') == words(MINE), "'내 번호 여덟 개'의 값", a.get('내 번호 여덟 개'))
    check(a.get('3차시 한 문장') == '가짜 셋째 문장', '적은 한 문장이 감', a.get('3차시 한 문장'))
    note('답: ' + json.dumps(a, ensure_ascii=False))

    print('  -- 고쳐서 다시 보내기, 허브가 꺼졌을 때, 실패를 답할 때', flush=True)
    p.g.fill('#note', '고친 문장'); check('고친' in state(p)['st'], "고치면 '고친 내용이 있어요'라고 알림", state(p))
    press('#btDo'); r = log('submit')
    check(len(r) == 2 and r[-1]['data']['attempt'] == 2 and r[-1]['data']['answers']['3차시 한 문장'] == '고친 문장' and '선생님께 보냈어요' in state(p)['st'], '다시 보내기가 두 번째 제출로 감', (len(r), state(p)))
    sent = p.store()['sent'].get('3')
    p.g.fill('#note', '꺼졌을 때 문장'); stop_hub()
    try:
        press('#btDo'); s = state(p)
        check('선생님께 보냈어요' not in s['st'] + s['where'] and '다시' in s['do'] and s['where'], '허브가 꺼져 있으면 실패를 알리고 다시 보내기가 남음', s); note(f'허브 꺼짐 안내: {s}')
        check(p.store()['sent'].get('3') == sent, '실패한 것은 보냄 표시를 새로 저장하지 않음', p.store()['sent'])
    finally: start_hub()
    hub(H.HUB, 'fail?n=1'); press(); s = state(p)
    check('선생님께 보냈어요' not in s['st'] and '다시' in s['do'], '허브가 실패를 답해도 다시 보내기가 남음', s); note(f"허브 실패 안내: {s['where']!r}")
    check(p.store()['sent'].get('3') == sent, '허브가 실패를 답해도 보냄 표시를 새로 저장하지 않음', p.store()['sent'])
    press(); r = log('submit')
    check(len(r) == 1 and r[-1]['data']['answers']['3차시 한 문장'] == '꺼졌을 때 문장' and '선생님께 보냈어요' in state(p)['st'], '허브가 돌아오면 다시 보내기가 감', (r, state(p)))


def s_all4(p):
    p.seed(4); open_send(p); H.press(p, '#btDo'); r = log('submit'); d = r[-1]['data'] if r else {}; a = d.get('answers', {})
    want = BASE_KEYS | ALL_DONE
    later = [k for k in FOUR if k in a] + ([f'{SECRET}4'] if f'{SECRET}4' in json.dumps(a, ensure_ascii=False) else [])
    check(set(a) == want and not later, '네 차시의 답이 다 있어도 1~3차시 답만 감', f'더 감 {sorted(set(a) - want)} 빠짐 {sorted(want - set(a))} 4차시 {later}')
    check(d.get('score') == 10 and d.get('total') == 10 and a.get('제출 차시') == '3차시까지' and a.get('차시별 점수') == '1차시 4/4 · 2차시 2/2 · 3차시 4/4', '점수 10/10, 제출 차시, 차시별 점수', (d.get('score'), d.get('total'), a.get('차시별 점수')))
    check(a.get('3차시 한 문장') == f'{SECRET}3차시', '3차시 한 문장이 감', a.get('3차시 한 문장'))


def t_send(play, o):
    ours, theirs = items('sil/lesson/submit.js'), items('baroque/src/submit.js')
    ids = ['home', 'who1', 'who2', 'who3', 'seam', 'ring', 'nofit', 'bell', 'why', 'ans', 'catch']
    check(all(ours.get(i) and ours.get(i) == theirs.get(i) for i in ids), '문항 이름이 baroque/src/submit.js와 같음', [(i, ours.get(i), theirs.get(i)) for i in ids if ours.get(i) != theirs.get(i)])
    part(play, o, '1·2차시를 안 한 학생이 3차시만 하고 보냄', s_only3)
    part(play, o, '네 차시의 답이 다 있는 기록', s_all4)


# ---- 다시 열기
def snap(p):
    d = p.store(); return {k: d[k] for k in ('digits', 'lines', 'made', 'ear')}


def r_partial(p):
    p.act('mine'); time.sleep(.4)
    for i, d in enumerate(MINE[:5]): p.poke(*p.peg(i, d)); time.sleep(.1)
    cur = [0] + MINE[:5] + [0] * 3
    check(p.made().get('cur') == cur, '다섯 박만 채우면 짓던 바퀴가 저장됨', p.made())
    for how, again in (('새로 고친 뒤', lambda: (H.reload(p), time.sleep(1.2))), ('창을 닫고 다시 연 뒤', p.new_page)):
        again()
        check(p.made().get('cur') == cur, f'[{how}] 짓던 다섯 박이 저장에 남음', p.made())
        p.act('mine'); check(p.on_cells() == 5 and p.made().get('cur') == cur, f'[{how}] 짓기 화면에 다섯 박이 다시 보임', (p.on_cells(), p.made()))
    for i, d in enumerate(MINE[5:], 5): p.poke(*p.peg(i, d)); time.sleep(.1)
    p.do('이 바퀴 감기', 30); p.h2('두 번째 바퀴예요'); time.sleep(.6)
    # 둘째 바퀴를 짓다가 새로 고치면: 첫 바퀴와 번호가 남고, '한 바퀴 더 감기'에서 짓던 것이 이어져야 해요
    for i in range(3): p.poke(*p.peg(i, 8)); time.sleep(.1)
    cur2 = [1, 8, 8, 8, 0, 0, 0, 0, 0]
    check(p.made().get('cur') == cur2, '둘째 바퀴 세 박이 저장됨', p.made())
    H.reload(p); time.sleep(1.2); p.act('mine')
    check(p.store()['digits'] == MINE and p.store()['lines'] == [MINE] and p.made().get('cur') == cur2, '둘째 바퀴를 짓다 새로 고쳐도 번호·첫 바퀴·짓던 것이 남음', snap(p))
    p.tap('#more'); time.sleep(.8)
    check(p.on_cells() == 3, "'한 바퀴 더 감기'를 누르면 짓던 세 박이 다시 보임", p.on_cells())


def r_whole(p):
    p.js("sil.open('marks')"); p.marks(); p.mine(); p.friend(); p.fugue()
    d0 = snap(p)
    check(d0['digits'] == MINE and d0['lines'] == [MINE] and d0['made'].get('fr') == FR and all(d0['ear'].get(k, {}).get('ok') == 1 for k in ('bell', 'why', 'ans', 'catch')), '3차시를 마친 뒤 번호·친구 번호·첫 답 점수가 저장됨', d0)
    for how, again in (('새로 고친 뒤', lambda: (H.reload(p), time.sleep(1.2))), ('창을 닫고 다시 연 뒤', p.new_page)):
        again()
        check(snap(p) == d0, f'[{how}] 번호·바퀴·친구 번호·점수가 그대로', (d0, snap(p)))
        p.act('friend'); h = p.txt('#lsay h2').replace('\n', ' ')
        check(p.g.input_value('#fr') == words(FR) and words(MINE) in h, f'[{how}] 친구의 번호 화면에 두 번호가 보임', (p.g.input_value('#fr'), h))
        p.act('mine'); check('한 사람 몫' in p.txt('#lsay h2').replace('\n', ' '), f'[{how}] 짓기 화면이 마친 모습으로 열림', p.txt('#lsay h2'))
        check(snap(p) == d0, f'[{how}] 화면을 열어 본 뒤에도 그대로', (d0, snap(p)))

    print('  -- 다시 해서 틀려도 첫 답이 그대로인지', flush=True)
    first = p.ear_()
    def same(k):
        e = p.ear_().get(k, {}); f = first[k]
        check(e.get('ok') == f['ok'] and e.get('a') == f['a'] and e.get('x') == f.get('x') and e.get('n') == f['n'] + 1, f'{k}: 다시 해서 틀려도 첫 답이 그대로(n만 늘어남)', (f, e))
    p.act('marks'); p.tap('#play .opt[data-n="3"]'); time.sleep(.4); p.do('셋이 함께 듣기'); p.beat(12.6); p.opened(); p.opt('쉬고'); time.sleep(.4); same('bell')
    p.act('friend'); p.g.click('#both'); time.sleep(.6); p.g.click('#slip'); time.sleep(.6); p.do('왜 그럴까요'); time.sleep(.6); p.opt('한꺼번에'); time.sleep(.4); same('why')
    p.act('fugue'); p.g.click('#play .snd'); p.beat(27, 40); p.opened(); p.opt('더 높게'); time.sleep(.4); same('ans')
    p.act('fugue', 1); p.g.click('#play .snd'); p.playing(); p.skip(147.5); p.h2('0번 붙잡았어요', 40); same('catch')


def t_reopen(play, o):
    part(play, o, '짓다 만 바퀴', r_partial)
    part(play, o, '마친 뒤 다시 열기', r_whole)


# ---- 학생 바꾸기
def t_switch(play, o):
    for how in ('이름표', '본인 확인의 아니에요'):
        def run(p, how=how):
            p.seed(3)
            p.js(f"(async()=>{{const {{store}}=await import('/sil/lesson/ui.js');Object.assign(store.d,{{digits:{MINE},lines:[{MINE}],made:{{cur:[1,8,8,0,0,0,0,0,0]}}}});store.save()}})()")
            p.act('friend'); p.g.fill('#fr', words(FR)); time.sleep(.4)
            open_send(p); p.g.fill('#note', f'{SECRET}-화면에서 씀'); H.press(p, '#btDo')
            d = p.store(); check(d['digits'] == MINE and d['made'].get('fr') == FR and d['made'].get('cur') and d['ear'] and d['sent'].get('3'), f'[{how}] 바꾸기 전에 3차시 기록이 있음', d)
            if how == '이름표':
                H.reload(p); p.until("sil.c.step.id==='my'", 20, '내 실'); time.sleep(.8); p.g.click('.cr-chip')
            else:
                H.age(p, 6); H.reload(p); p.g.wait_for_selector('.cr-who', timeout=8000); time.sleep(.8); p.g.click('.cr-card button.cr-sub')
            p.g.wait_for_selector('#crGrade', timeout=15000); p.g.wait_for_function('window.sil&&sil.st', timeout=30000); time.sleep(1)
            H.wiped(p, how)
            p.who = ((2, 3, 4), '다음이'); p.login(); time.sleep(1.5); H.wiped(p, how + ' + 새 학생 로그인')
            old = (words(MINE), words(FR), SECRET, '시험이', '10812')
            def clean(where):
                text = p.js("document.body.innerText+' '+[...document.querySelectorAll('input,textarea')].map(x=>x.value).join(' ')+' '+[...document.querySelectorAll('#marks .mk,#print')].map(x=>x.textContent).join(' ')")
                left = [x for x in old if x in text]; check(not left, f'[{how}] {where}에 앞 학생의 번호·글·이름이 없음', left)
            clean('처음 화면')
            p.act('friend'); check(p.g.input_value('#fr') == '', f'[{how}] 친구의 번호 칸이 비어 있음', p.g.input_value('#fr')); clean('친구의 번호 화면')
            p.act('mine'); check(p.on_cells() == 0, f'[{how}] 짓기 화면에 고른 번호가 하나도 없음', p.on_cells()); clean('짓기 화면')
            hub(H.HUB, 'clear'); open_send(p); v = p.g.input_value('#note'); sc = p.txt('#lsay .sc b')
            check(v == '' and sc == '0', f'[{how}] 새 학생의 제출 화면은 빈 글, 0점', (v, sc)); clean('제출 화면')
            H.press(p, '#btDo'); r = log('submit'); d = r[-1]['data'] if r else {}; a = d.get('answers', {})
            check(bool(r) and r[-1]['num'] == '20304' and a.get('내 번호 여덟 개') == '안 만듦' and a.get('3차시 한 문장') == '안 씀' and d.get('score') == 0 and all(a.get(k) == '안 함' for k in ONE + TWO + THREE) and not (ALL_DONE & set(a)), f'[{how}] 새 학생이 보낸 것에 앞 학생 답이 없음', r[-1:])
        part(play, o, how, run)


# ---- 교사 모드
def t_teacher(play, o):
    def run(p):
        raw = lambda: (p.g.goto(H.BASE + '/sil/style.css'), p.js("Object.fromEntries(Object.entries(localStorage).filter(([k])=>!k.startsWith('teacher:')))"))[1]
        p.g.goto(H.BASE + '/sil/style.css')
        p.js(f"localStorage.setItem('sil-v1',JSON.stringify({{digits:{FR},lines:[{FR}],note:{{3:'학생이 쓴 글'}}}}));localStorage.setItem('classroom:sil',JSON.stringify({{num:'10812',name:'시험이'}}))")
        before = raw(); p.open(); time.sleep(1); check(p.g.locator('.cr-card').count() == 0, '?교사는 학번 창이 없음')

        def passes(id, k, labels=('그림 보기', '건너뛰기')):
            tag = f'[{id}/{k}]'; p.act(id, k); s = p.txt('#btSkip'); ok = s in labels
            check(ok, f"{tag} 답 없이 지나갈 '그림 보기'나 '건너뛰기'가 있음", f"아래 단추 {s!r}, 큰 단추 {p.txt('#btDo')!r}(눌림 {p.g.locator('#btDo').is_enabled()})")
            if not ok: return
            p.g.click('#btSkip'); time.sleep(1.2)
            if p.js('sil.lesson.ph') == 'act' and p.js(f"sil.app.ch==='{id}'&&sil.app.st==={k}"):
                check('다음' in p.txt('#btDo') and p.g.locator('#btDo').is_enabled(), f"{tag} '{s}' 뒤에 '다음'이 켜짐", p.txt('#btDo'))
        passes('marks', 0); passes('marks', 1); passes('mine', 0); passes('friend', 0); passes('fugue', 0); passes('fugue', 1)
        p.act('fugue', 2); p.do('아홉 번 포개기'); p.do('높이 맞추기'); p.do('다음'); check(True, '[fugue/2] 답 없이 포개기 → 높이 맞추기 → 다음')
        # 소리가 나는 중에 자리를 비워도 아무것도 안 가요
        p.act('friend'); p.tap('#pa'); time.sleep(.4); p.g.click('#both'); p.playing(); p.js(H.HIDE); time.sleep(.8); p.js(H.SHOW); p.js(H.BLUR); time.sleep(3.6); p.js(H.SHOW); time.sleep(.5)
        note(f"[friend/0] 번호를 넣고 두 번 눌러 보기 전의 큰 단추: {p.txt('#btDo')!r}")
        check(p.ear_() == {}, '그림 보기·건너뛰기로 지나간 것은 점수로 적히지 않음', p.ear_())
        open_send(p); p.g.fill('#note', '교사가 씀'); H.press(p, '#btDo'); s = p.where_text()
        check('교사 모드' in s, '제출하면 교사 모드라 안 보냈다고 알림', s)
        time.sleep(1.5)
        check(hub(H.HUB, 'log') == [], '3차시를 열고 눌러 봐도 허브로 아무것도 안 감', hub(H.HUB, 'log'))
        keys = list(p.dump()['local']); note(f'?교사에서 보이는 저장 이름: {keys}')
        after = raw()
        check(after == before, '학생 기록(teacher:가 안 붙은 저장)이 한 글자도 안 바뀜', (before, after))
    part(play, o, '교사 모드', run, url='&교사', login=False)


# ---- 4차시
KEYS4 = BASE_KEYS | {*FOUR, '4차시 한 문장'}
def t_only4(play, o):
    ours, theirs = items('sil/lesson/submit.js'), items('baroque/src/submit.js'); ids = ['tutti', 'un1', 'un2', 'un3']
    check(all(ours.get(i) and ours.get(i) == theirs.get(i) for i in ids), '4차시 문항 이름이 baroque/src/submit.js와 같음', [(i, ours.get(i), theirs.get(i)) for i in ids])
    def run(p):
        p.fast = True; p.js("sil.open('spring')"); p.spring(); p.tutti(); p.four(); p.unheard(); p.lone(); p.enter('send4'); p.g.fill('#note', '가짜 넷째 문장'); H.press(p, '#btDo')
        r = log('submit'); d = r[-1]['data'] if r else {}; a = d.get('answers', {})
        check(len(r) == 1 and r[0]['ws'] == 'sil' and r[0]['num'] == '10812', '보내기가 한 번 감(ws sil)', len(r))
        check(d.get('score') == 4 and d.get('total') == 14, '점수 4 / 총점 14', (d.get('score'), d.get('total')))
        check(set(a) == KEYS4, '답에 1~4차시 문항이 다 있음', f'더 감 {sorted(set(a) - KEYS4)} 빠짐 {sorted(KEYS4 - set(a))}')
        check(a.get('제출 차시') == '4차시까지' and a.get('차시별 점수') == '1차시 0/4(안 함 4) · 2차시 0/2(안 함 2) · 3차시 0/4(안 함 4) · 4차시 4/4', "'제출 차시'와 '차시별 점수'", (a.get('제출 차시'), a.get('차시별 점수')))
        check(all(a.get(k) == '안 함' for k in ONE + TWO + THREE) and all('안 함' not in a.get(k, '안 함') for k in FOUR), '앞 차시 문항은 안 함, 4차시 문항은 답이 있음', {k: a.get(k) for k in ONE + TWO + THREE + FOUR})
        check(a.get('4차시 한 문장') == '가짜 넷째 문장' and a.get('내 번호 여덟 개') == '안 만듦', '한 문장이 가고, 짓지 않은 번호는 안 만듦', (a.get('4차시 한 문장'), a.get('내 번호 여덟 개'))); note('답: ' + json.dumps(a, ensure_ascii=False))
        p.do('이어서 하기'); p.until("sil.lesson.ph!=='act'&&sil.st.mode!=='act'", 20, '제출에서 나오기'); time.sleep(1.2); s = p.js("document.body.innerText"); at4 = p.js('sil.c.step.id'); check('다음 시간' not in s and at4 == 'ending', '마지막 차시를 보낸 뒤 배우는 글로 이어지고, 다음 시간 이야기를 하지 않음', (at4, s[:300]))
        d0 = snap(p)
        for how, again in (('새로 고친 뒤', lambda: (H.reload(p), time.sleep(1.2))), ('창을 닫고 다시 연 뒤', p.new_page)):
            again(); open_send(p, 'send4'); check(snap(p) == d0 and p.g.input_value('#note') == '가짜 넷째 문장' and '보냈어요' in state(p)['st'], f'[{how}] 점수, 글, 보냄 표시가 그대로', (snap(p), p.g.input_value('#note'), state(p)))
    part(play, o, '1~3차시를 안 한 학생이 4차시만 하고 보냄', run)

def t_all4(play, o):
    def run(p):
        p.seed(4); p.js(f"(async()=>{{const {{store}}=await import('/sil/lesson/ui.js');Object.assign(store.d,{{digits:{MINE},lines:[{MINE}]}});store.save()}})()"); d0 = snap(p); p.new_page(); check(snap(p)['digits'] == MINE and snap(p) == d0, '3차시에 지은 번호가 창을 닫고 다시 열어도 남음', snap(p)['digits'])
        open_send(p, 'send4'); H.press(p, '#btDo'); r = log('submit'); d = r[-1]['data'] if r else {}; a = d.get('answers', {}); want = KEYS4 | ALL_DONE
        check(set(a) == want, '네 차시의 답이 다 감', f'더 감 {sorted(set(a) - want)} 빠짐 {sorted(want - set(a))}'); check(d.get('score') == 14 and d.get('total') == 14 and a.get('차시별 점수') == '1차시 4/4 · 2차시 2/2 · 3차시 4/4 · 4차시 4/4', '14/14와 차시별 점수', (d.get('score'), d.get('total'), a.get('차시별 점수'))); check(a.get('내 번호 여덟 개') == words(MINE) and a.get('4차시 한 문장') == f'{SECRET}4차시', '번호 여덟 개와 4차시 한 문장', (a.get('내 번호 여덟 개'), a.get('4차시 한 문장')))
        p.g.fill('#note', '고친 문장'); H.press(p, '#btDo'); r = log('submit'); check(len(r) == 2 and r[-1]['data']['attempt'] == 2 and r[-1]['data']['answers']['4차시 한 문장'] == '고친 문장', '다시 보내기가 두 번째 제출로 감', len(r))
        open_send(p, 'send3'); H.press(p, '#btDo'); b = log('submit')[-1]['data']['answers']; check(b.get('제출 차시') == '3차시까지' and not [k for k in FOUR if k in b], '3차시를 다시 보내도 4차시 답은 안 감', b.get('제출 차시'))
        # 학생이 바뀌면
        H.reload(p); time.sleep(1.5); p.g.click('.cr-chip'); p.g.wait_for_selector('#crGrade', timeout=15000); time.sleep(1); H.wiped(p, '4차시'); p.who = ((2, 3, 4), '다음이'); p.login(); time.sleep(1.5); open_send(p, 'send4'); check(p.g.input_value('#note') == '' and p.txt('#lsay .sc b') == '0', '학생이 바뀌면 4차시 제출 화면이 비어 있음', (p.g.input_value('#note'), p.txt('#lsay .sc b')))
    part(play, o, '네 차시의 답이 다 있는 기록, 다시 보내기, 학생 바꾸기', run)

def a_spring(p):
    p.act('spring'); p.grab(); p.playing(); time.sleep(1.2)
    for how in HOWS: tag = f'[spring/0 {how}]'; cut(p, how, tag); p.drop(); time.sleep(.5); p.grab(); p.playing(); check(p.sounds(), f'{tag} 다시 누르면 소리가 남', p.sound()); time.sleep(1)
    p.drop()
def a_tutti(p):
    p.act('spring'); p.js('sil.app.noVid=true'); p.act('tutti'); p.grab(); p.playing(); time.sleep(1.2)
    for how in HOWS: tag = f'[tutti/0 {how}]'; cut(p, how, tag); check('tutti' not in p.ear_(), f'{tag} 끊긴 회는 점수로 적히지 않음', p.ear_()); p.drop(); time.sleep(.5); p.grab(); p.playing(); note(f"{tag} 다시 누르면 {p.js('sil.app.seq.b0'):.1f}박부터"); time.sleep(1.2)
    p.drop(); p.noerr('[tutti/0] ')
def a_back(p):
    p.act('spring'); p.js('sil.app.noVid=true'); p.act('tutti', 1); time.sleep(.4); p.g.click('#play [data-r="0"]'); p.playing(); time.sleep(1.2)
    for how in HOWS: tag = f'[tutti/1 {how}]'; cut(p, how, tag); time.sleep(.4); p.g.click('#play [data-r="0"]'); p.playing(); check(p.sounds(), f'{tag} 다시 누르면 소리가 남', p.sound()); time.sleep(1)
def a_four(p):
    p.act('four'); time.sleep(.4); p.g.click('#play [data-f="1"]'); p.playing(); time.sleep(1.2); cut(p, '가려짐', '[four/0 가려짐]'); p.g.click('#play [data-f="1"]'); p.playing(); check(p.sounds(), '[four/0] 다시 누르면 소리가 남', p.sound())
def a_unheard(p):
    p.act('unheard'); time.sleep(.4); p.g.click('#play .snd'); p.playing(); time.sleep(1.2)
    for how in HOWS: tag = f'[unheard/0 {how}]'; cut(p, how, tag); check('un1' not in p.ear_(), f'{tag} 점수 없음', p.ear_()); resume(p, '#play .snd', tag); time.sleep(1.2)  # 원본처럼 '다시 듣기'는 처음부터예요
    p.beat(30.3, 40); p.opened(); p.opt('돌아오는 베이스'); time.sleep(.4); e = p.ear_().get('un1'); check(bool(e) and e['ok'] == 1 and e['n'] == 1, '[unheard/0] 끊겼다 이어 들은 뒤 고른 답이 한 번 적힘', e)
def t_away4(play, o): part(play, o, '혼자와 모두', a_spring); part(play, o, '귀로 가려듣기', a_tutti)
def t_away4b(play, o): part(play, o, '돌아오는 모두', a_back); part(play, o, '반대쪽 끝을 잡은 넷', a_four); part(play, o, '처음 듣는 곡', a_unheard)

def t_teacher4(play, o):
    def run(p):
        p.open(); time.sleep(1); names = {}
        for id, k in (('spring', 0), ('tutti', 0), ('tutti', 1), ('unheard', 0)):
            p.act(id, k); s = p.txt('#btSkip'); d = p.txt('#btDo'); check(s in ('그림 보기', '건너뛰기') or (p.g.locator('#btDo').is_enabled() and '다음' in d), f'[{id}/{k}] 답 없이 지나갈 수 있음', (s, d))
            names[id, k] = p.txt('#lsay')
        s = names['unheard', 0]; check(not any(x in s for x in ('바흐', '비발디', '파사칼리아', '푸가의 기법', '조화의 영감')), '처음 듣는 곡의 이름과 작곡가가 답하기 전에 안 보임', s)
        p.act('four'); check(p.g.locator('#btDo').is_enabled(), '[four/0] 바로 다음으로 갈 수 있음'); open_send(p, 'send4'); H.press(p, '#btDo'); check('교사 모드' in p.where_text(), '제출하면 교사 모드라 안 보냈다고 알림', p.where_text()); time.sleep(1.5); check(hub(H.HUB, 'log') == [], '허브로 아무것도 안 감', hub(H.HUB, 'log'))
    part(play, o, '4차시 교사 모드', run, url='&교사', login=False)


TESTS = {'only4': t_only4, 'all4': t_all4, 'away4': t_away4, 'away4b': t_away4b, 'teacher4': t_teacher4, 'away': t_away, 'away2': t_away2, 'video': t_video, 'send': t_send, 'reopen': t_reopen, 'switch': t_switch, 'teacher': t_teacher}

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    a = argparse.ArgumentParser(); a.add_argument('--only', default=','.join(TESTS)); a.add_argument('--shots'); o = a.parse_args()
    try: urllib.request.urlopen(H.HUB + 'log', timeout=1); sys.exit(f'{H.PORT}번에 이미 무언가 떠 있어요. 끄거나 끝난 뒤에 다시 해 주세요.')
    except OSError: pass
    t = time.time()
    try:
        start_hub()
        with sync_playwright() as play:
            for name in o.only.split(','):
                print(f'== {name}', flush=True); t0 = time.time(); n0 = len(H.FAILS)
                try: TESTS[name](play, o)
                except Exception as e: check(False, f'{name} 중간에 멈춤', str(e)[:900])
                print(f'   ({time.time() - t0:.0f}초, 실패 {len(H.FAILS) - n0})', flush=True)
    finally: stop_hub()
    print(f'모두 {time.time() - t:.0f}초')
    print('모두 통과' if not H.FAILS else f'실패 {len(H.FAILS)}개:\n  - ' + '\n  - '.join(H.FAILS)); sys.exit(1 if H.FAILS else 0)
