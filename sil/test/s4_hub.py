"""[S4] 'sil' 2차시 활동이 허브(선생님 시트)와 제대로 이야기하는지 시험용 가짜 허브로 확인해요.

쓰는 법 (저장소 맨 위에서. 진짜 허브로는 한 번도 보내지 않아요)
  1) python sil/test/serve.py 8796              화면을 여는 서버 (이미 떠 있으면 그대로)
  2) python sil/test/s4_hub.py                  일곱 가지를 차례로 모두(5분쯤)
     python sil/test/s4_hub.py --only away,video 골라서 (away video send reopen switch teacher once)
     --shots 폴더                                 멈춘 화면을 그 폴더에 남겨요
가짜 허브(test/mock_hub.py, 8801번)는 이 시험이 스스로 띄우고 끝나면 꺼요. 준비: pip install playwright, 크롬.
다른 번호에서 돌릴 때: SIL_BASE(화면 서버), SIL_PORT(이 시험이 띄울 가짜 허브)
1차시 시험(s3_hub.py)의 자리 비움 흉내, 가짜 유튜브, 2차시 도우미(s4.py)를 그대로 가져다 써요.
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
from s4 import Pupil2, SPY  # noqa: E402

H.BASE = os.environ.get('SIL_BASE', 'http://localhost:8796'); H.PORT = os.environ.get('SIL_PORT', '8801'); # 화면은 ?hub=http://localhost:번호/ 로 열고, 파이썬이 허브에 물을 때는 127.0.0.1을 써요(윈도에서 localhost는 물을 때마다 2초쯤 늦어져서 노래가 그만큼 흘러가요)
PAGE_HUB = f'http://localhost:{H.PORT}/'; H.HUB = f'http://127.0.0.1:{H.PORT}/'
check, note, log, wait_log, SECRET = H.check, H.note, H.log, H.wait_log, H.SECRET
SERVER, OUT = [], set()


def start_hub():
    SERVER.append(subprocess.Popen([sys.executable, str(ROOT / 'test' / 'mock_hub.py'), H.PORT]))
    for _ in range(50):
        try: hub(H.HUB, 'log'); return
        except OSError: time.sleep(.1)
    raise RuntimeError('가짜 허브가 뜨지 않았어요')


def stop_hub():
    while SERVER: s = SERVER.pop(); s.terminate(); s.wait()


class Kid(H.Kid, Pupil2):
    fast = True  # s4.py의 skip(b)이 노래의 시계를 옮기게

    def __init__(self, play, o, url='', delay=0, num=(1, 8, 12), name='시험이'):
        super().__init__(play, o, url, delay, num, name)
        self.url = f'{H.BASE}/sil/?hub={PAGE_HUB}{url}'
        self.g.add_init_script(SPY)

    def close(self):
        # 이 컴퓨터 밖으로 가려던 것은 모두 막았어요. 진짜 허브(구글)로 가려 했으면 실패, 다른 곳은 한 번만 적어 둬요
        bad = [u for u in self.outside if 'script.google' in u or 'googleusercontent' in u]
        if bad: check(False, '진짜 허브로 가려는 요청이 없음', bad[:5])
        for u in set(self.outside) - set(bad) - OUT: OUT.add(u); note(f'바깥으로 가려다 막힌 요청(허브 아님): {u}')
        super().close()

    def act(self, id, k=0):
        """문을 지나지 않고 그 활동의 k번째 단계로."""
        self.js(f"sil.open('{id}',{k})")
        self.until(f"sil.lesson.ph==='act'&&sil.app&&sil.app.ch==='{id}'&&sil.app.st==={k}", 30, f'{id}/{k} 들어가기'); time.sleep(.8)

    def ear(self): return (self.store() or {}).get('ear', {})
    def txt(self, q): return self.js(f"(document.querySelector({json.dumps(q)})||{{}}).innerText||''")
    def playing(self): self.until('sil.app.seq&&sil.app.seq.run', 15, '소리 시작')
    def raw(self): return self.js('sil.app&&sil.app.seq?sil.app.seq.raw:null')
    def sounds(self, t=6):
        """t초 안에 음이 하나라도 울리는지. 이어 들을 때는 끊긴 음을 다시 내지 않아서, 다음 음이 나올 때까지 잠깐 조용해요."""
        try: self.g.wait_for_function('sil.app.seq&&sil.app.seq.run&&sil.app.S.live.size>0', timeout=t * 1000); return True
        except Exception: return False
    def noerr(self, tag=''):
        e = [x for x in self.errs if 'Failed to load resource' not in x]
        check(not e, f'{tag}화면 오류 없음', e)


def watch(p, secs):
    """secs초 동안 살펴서, 울리는 음이 가장 많았던 때와 악보가 흐른 적이 있는지 돌려줘요."""
    live, seq, clip, ctx, end = 0, False, False, set(), time.time() + secs
    while time.time() < end:
        s = p.sound(); ctx.add(s.get('ctx'))
        if s.get('ctx') == 'running': live = max(live, s['live'])
        seq |= s['seq']; clip |= s.get('clip') == 1; time.sleep(.15)
    return {'live': live, 'seq': seq, 'clip': clip, 'ctx': sorted(map(str, ctx))}


def resume(p, q, tag, stop):
    """학생이 q를 눌러 이어 가요. 새로 흐르는 악보가 끊긴 자리에서 시작하는지도 살펴요."""
    p.g.click(q); p.playing(); b0 = p.js('sil.app.seq.b0')
    check(p.sounds(), f'{tag} 학생이 다시 눌러 이어 갈 수 있음', p.sound())
    check(abs(b0 - stop) < 1.5, f'{tag} 끊긴 자리에서 이어짐', f'끊긴 {stop:.1f}박, 다시 시작 {b0:.1f}박')


def cut(p, how, tag):
    """자리를 비웠다 돌아와요. 멈춤, 허브의 자리 비움·복귀, 저절로 다시 나지 않음을 살펴요."""
    na, nb = len(log('away')), len(log('back'))
    p.sounds(); before = p.sound(); check(before['seq'] and before['live'] > 0, f'{tag} 비우기 전에 소리가 나는 중', before)
    if how == '가려짐': p.js(H.HIDE); time.sleep(.6)
    else: p.js(H.BLUR); time.sleep(3.6)
    w = watch(p, 1.2)
    check(not w['seq'] and w['live'] == 0, f'{tag} 비운 동안 악보가 멈추고 소리가 안 남', w)
    check(len(wait_log('away', na + 1)) == na + 1, f"{tag} 허브에 '자리 비움'이 한 번 감", len(log('away')) - na)
    check(p.g.locator('.cr-warn').count() == 1, f'{tag} 경고 창이 뜸')
    p.back()
    check(len(wait_log('back', nb + 1)) == nb + 1, f"{tag} 돌아오면 '복귀'가 한 번 감", len(log('back')) - nb)
    w = watch(p, 1.2)
    check(not w['seq'] and w['live'] == 0 and p.g.locator('.cr-veil').count() == 0, f'{tag} 돌아와도 소리가 저절로 다시 나지 않고 경고가 닫힘', w)
    note(f"{tag} 돌아온 뒤 큰 단추: {p.txt('#btDo')!r}, 소리 단추: {p.txt('#play .snd')!r}, 안내: {p.where_text()!r}")


HOWS = ('가려짐', '초점 잃음')


def to_performance(p):
    """fill/1을 학생처럼 지나가 '노래와 함께 연주하기' 앞까지(s4.py의 fill2 앞부분)."""
    p.h2('다섯 자리에 모두'); time.sleep(.9); p.opt('3'); p.do('다음 숫자 보기'); time.sleep(.4); p.do('5 떼기'); p.do('다음 베이스로')
    p.h2('여기에는 숫자가', 20); time.sleep(2.4); p.chord([3, 5]); p.do('가려 둔 표시 보기'); p.h2('적혀 있어요'); time.sleep(.5); p.do('♯대로'); time.sleep(1.1); p.do('♯ 떼고'); time.sleep(1.1); p.do('♯ 다시'); time.sleep(1.1); p.do('노래 이어 듣기'); p.skip(51.4)
    p.h2('모두 새로 걸어', 25); time.sleep(2.4); p.chord([3, 6]); p.do('노래 이어 듣기'); p.skip(56.4); p.do('연주하러 가기', 25); p.h2('끝까지 연주해'); time.sleep(1.6)
    for i in range(3): p.sweep(i % 2 == 0); time.sleep(.5)


def t_away(play, o):
    hub(H.HUB, 'clear'); p = Kid(play, o)
    try:
        p.open(); p.login()
        check(len(wait_log('start')) == 1 and log('start')[0]['ws'] == 'sil', "로그인하면 허브에 '시작'이 ws: sil로 옴", log('start'))

        print('  -- (a) 돌아오는 자리: 영상 없이 듣는 중', flush=True)
        p.act('seam'); p.listen('노래 듣기'); p.playing(); p.skip(45); p.until('sil.app.seq.raw>=46', 15, '46박')
        # 두 자리(60박, 90박)를 누르고 그때마다 끊어요. 눌러 둔 것이 있어도 끝까지 듣기 전에는 점수로 적히면 안 돼요
        for how, tap, b in zip(HOWS, (59.6, 89.6), (61, 100)):
            tag = f'[seam {how}]'
            p.skip(tap - .6); p.until(f'sil.app.seq.raw>={tap}', 15, f'{tap}박'); p.thread()
            p.skip(b); p.until(f'sil.app.seq.raw>={b + .2}', 15, f'{b}박'); cut(p, how, tag); stop = p.raw()
            check('seam' not in p.ear() and '네 번 돌았어요' not in p.txt('#lsay h2'), f'{tag} 끊긴 회는 점수로 적히지 않고 결과 화면도 안 나옴', p.ear())
            check('이어져요' in p.where_text(), f'{tag} 무엇을 눌러야 이어지는지 알려 줌', p.where_text())
            resume(p, '#play .snd', tag, stop)
            check('번 눌렀어요' in p.where_text(), f'{tag} 이어 가면 몇 번 눌렀는지로 돌아옴', p.where_text())
        p.skip(115); p.h2('네 번 돌았어요', 30); e = p.ear().get('seam')
        check(bool(e) and e['ok'] == 1 and e['a'] == 2 and e['n'] == 1, '끝까지 들은 뒤에야 점수가 한 번 적힘(끊기 전에 누른 것도 셈에 남음)', e)

        print('  -- (b) 사이 채우기: 노래와 함께 연주하는 중', flush=True)
        p.act('fill', 1); to_performance(p); p.do('노래와 함께 연주하기'); p.ready('연주하고 있어요', 15); p.playing(); p.skip(30); p.until('sil.app.seq.raw>=31', 15, '31박')
        for how in HOWS:
            tag = f'[fill/1 {how}]'
            cut(p, how, tag); stop = p.raw(); p.ready('이어서 연주하기'); time.sleep(.4)
            p.g.click('#btDo'); p.playing(); b0 = p.js('sil.app.seq.b0')
            check(p.sounds() and '연주하고' in p.txt('#btDo'), f'{tag} 학생이 다시 눌러 이어 연주할 수 있음', (p.sound(), p.txt('#btDo')))
            note(f'{tag} 끊긴 {stop:.1f}박 → 다시 시작 {b0:.1f}박(베이스가 바뀐 자리부터 다시)')
            p.sweep(True); time.sleep(.4)
        p.skip(59.3); p.until("!sil.app.seq.run", 15, '연주 끝'); time.sleep(.8)
        check('정했어요' in p.txt('#lsay h2') or '빈 자리' in p.txt('#lsay h2'), '끊겼다 이은 연주도 결과 화면까지 감', p.txt('#lsay h2'))

        print('  -- (c) 고리 폭 찾기: 폭을 듣는 중', flush=True)
        p.act('canon'); ten = '#play .opt[data-w="10"]'; time.sleep(.4); p.g.click(ten); p.playing(); time.sleep(1)  # 10박 폭은 14박(9초)을 넘겨 들어야 들은 것으로 세요
        for how in HOWS:
            tag = f'[canon/0 {how}]'; label = p.txt('#btDo'); cut(p, how, tag)
            check('ring' not in p.ear() and p.txt('#btDo') == label, f'{tag} 끊긴 듣기는 들은 것으로 세지 않고 점수도 없음', (label, p.txt('#btDo'), p.ear().get('ring')))
            p.g.click(ten); p.playing()
            check(p.sounds(), f'{tag} 학생이 다시 눌러 들을 수 있음', p.sound())

        print('  -- (d) 진짜 연주: 영상 없이 듣는 중', flush=True)
        p.act('canon', 1); p.listen('연주 듣기'); p.playing(); p.skip(12); p.until('sil.app.seq.raw>=13', 15, '13박')
        for how in HOWS:
            tag = f'[canon/1 {how}]'; cut(p, how, tag); resume(p, '#play .snd', tag, p.raw() if not p.js('sil.app.seq.run') else 0)
        p.noerr()
    finally: p.close()


def t_video(play, o):
    for id, k in (('seam', 0), ('canon', 1)):
        for delay, when in ((0, '영상이 흐르는 중'), (2500, '영상을 여는 중')):
            hub(H.HUB, 'clear'); p = Kid(play, o, delay=delay); tag = f'[{id}/{k} {when}]'
            try:
                p.open(); p.login(); p.act(id, k); p.g.click('#play .snd' if id == 'seam' else '#play .alt')  # 디도만 영상이 먼저, 카논은 '영상으로 듣기'
                if delay: p.g.wait_for_selector('#vid iframe'); time.sleep(.7)
                else: p.until('sil.app.clip&&sil.app.clip.st===1', 15, '영상 재생'); time.sleep(.8)
                fr = lambda: next(f for f in p.g.frames if 'youtube-nocookie' in f.url)
                p.js(H.HIDE); time.sleep(delay / 1000 + 1.5)
                got = fr().evaluate('got'); s = p.sound()
                check('pauseVideo' in got and s['clip'] == 2, f'{tag} 자리를 비우면 영상이 멈춤', f'상태 {s} 받은 명령 {got[-8:]}')
                check(len(wait_log('away')) == 1, f"{tag} 허브에 '자리 비움'이 감", len(log('away')))
                p.back(); check(len(wait_log('back')) == 1, f"{tag} 허브에 '복귀'가 감", len(log('back')))
                w = watch(p, 1.2); check(not w['clip'] and not w['seq'] and w['live'] == 0, f'{tag} 돌아와도 저절로 다시 틀리지 않음', w)
                n = len(fr().evaluate('got'))
                p.g.click('#play .snd'); time.sleep(.8)
                if p.sound()['clip'] != 1: p.g.click('#play .snd'); time.sleep(.8); note(f'{tag} 다시 틀려면 단추를 두 번 눌러야 했음')
                s = p.sound(); check(s['clip'] == 1, f'{tag} 돌아와서 다시 틀 수 있음', f"{s} {fr().evaluate('got')[n:]}")
                if id == 'seam': check('seam' not in p.ear(), f'{tag} 끊긴 영상은 점수로 적히지 않음', p.ear())
                p.noerr(tag + ' ')
            finally: p.close()


# ---- 보내기
def items(path):
    """submit.js에 적힌 [기록 이름, 화면 이름]."""
    s = (ROOT / path).read_text(encoding='utf-8'); s = s[s.index('export const ITEMS'):s.index('const AT =')]
    return dict(re.findall(r"\['(\w+)', '([^']+)'", s))


ONE = H.NAMES[0]; TWO = H.NAMES[1]
BASE_KEYS = {'제출 차시', '차시별 점수', '안 한 활동', *ONE, *TWO, '1차시 한 문장', '2차시 한 문장'}


def state(p): return p.js("({st:document.querySelector('#st').innerText,where:document.querySelector('#where').innerText,do:document.querySelector('#btDo').innerText,skip:document.querySelector('#btSkip').innerText})")


def open_send(p):
    p.js("sil.open('send2',0)"); p.until("sil.lesson.ph==='act'&&sil.app&&sil.app.ch==='send2'&&!!document.querySelector('#note')", 30, '2차시 제출 화면'); time.sleep(1)


def canon_fast(p, widths=((4, 6), (6, 10, 8))):
    """고리 폭 찾기를 학생처럼(시계만 옮겨서) 지나가 여덟 박으로 정해요."""
    def hear(w):
        p.width(w); p.playing(); p.skip(w + 4.6); p.until(f'sil.app.seq&&sil.app.seq.raw>{w + 4.8}', 15, f'{w}박 듣기'); time.sleep(.2)
    for w in widths[0]: hear(w)
    p.do('베이스 부르기'); time.sleep(.8)
    for w in widths[1]: hear(w)
    p.do('8박으로 정하기'); p.h2('여덟 박마다')


def t_send(play, o):
    ours, theirs = items('sil/lesson/submit.js'), items('baroque/src/submit.js')
    ids = ['home', 'who1', 'who2', 'who3', 'seam', 'ring', 'nofit']
    check(all(ours.get(i) == theirs.get(i) for i in ids), '1·2차시 문항 이름이 baroque/src/submit.js와 같음', [(i, ours.get(i), theirs.get(i)) for i in ids if ours.get(i) != theirs.get(i)])

    print('  -- (a) 1차시를 안 한 학생이 2차시만 하고 보냄(학생처럼 해서)', flush=True)
    hub(H.HUB, 'clear'); p = Kid(play, o)
    try:
        p.open(); p.login(); p.js("sil.open('seam')"); p.seam(); p.enter('canon'); canon_fast(p); time.sleep(.5); p.do('다음'); p.h2('베이스는 여덟 음'); p.do('다음')
        p.enter('send2'); body = p.txt('#lsay'); note('제출 화면의 글: ' + ' / '.join(x for x in body.split('\n') if x.strip())[:400])
        p.g.fill('#note', '가짜 둘째 문장'); press = lambda q='#btDo': H.press(p, q)
        press(); r = log('submit'); d = r[-1]['data'] if r else {}; a = d.get('answers', {})
        check(len(r) == 1 and r[0]['ws'] == 'sil' and r[0]['num'] == '10812' and '보냈어요' in state(p)['st'], '보내기가 한 번 감(ws sil)', (len(r), state(p)))
        check(d.get('score') == 2 and d.get('total') == 6 and d.get('wrong') == [], '점수 2 / 총점 6(1차시 4 + 2차시 2), 틀린 것 없음', (d.get('score'), d.get('total'), d.get('wrong')))
        want = BASE_KEYS | {'들어 본 고리 폭'}
        check(set(a) == want, '답에 1~2차시 문항만 있음(3·4차시 문항, 안 한 것의 값 없음)', f'더 감 {sorted(set(a) - want)} 빠짐 {sorted(want - set(a))}')
        check(all(a.get(k) == '안 함' for k in ONE) and a.get('1차시 한 문장') == '안 씀', '안 한 1차시는 모두 안 함·안 씀', {k: a.get(k) for k in [*ONE, '1차시 한 문장']})
        check(a.get('제출 차시') == '2차시까지', "'제출 차시'가 2차시까지", a.get('제출 차시'))
        check(a.get('차시별 점수') == '1차시 0/4(안 함 4) · 2차시 2/2', "'차시별 점수'의 값", a.get('차시별 점수'))
        check(a.get(TWO[0]) == '두 곳 중 2곳 (맞음)' and a.get(TWO[1]) == '8박 (맞음)', '2차시 두 문항의 고른 답', (a.get(TWO[0]), a.get(TWO[1])))
        check(a.get('들어 본 고리 폭') == '4, 6, 8, 10박', "'들어 본 고리 폭'이 감", a.get('들어 본 고리 폭'))
        check(a.get('2차시 한 문장') == '가짜 둘째 문장', '적은 한 문장이 감', a.get('2차시 한 문장'))
        note('답: ' + json.dumps(a, ensure_ascii=False))

        print('  -- 다시 보내기, 허브가 꺼져 있을 때', flush=True)
        p.g.fill('#note', '고친 문장'); check('고친' in state(p)['st'], "고치면 '고친 내용이 있어요'라고 알림", state(p))
        press('#btDo'); r = log('submit')
        check(len(r) == 2 and r[-1]['data']['attempt'] == 2 and r[-1]['data']['answers']['2차시 한 문장'] == '고친 문장' and '선생님께 보냈어요' in state(p)['st'], '다시 보내기가 두 번째 제출로 감', (len(r), state(p)))
        sent = p.store()['sent'].get('2')
        p.g.fill('#note', '꺼졌을 때 문장'); stop_hub()
        try:
            press('#btDo'); s = state(p)
            check('선생님께 보냈어요' not in s['st'] + s['where'] and '다시' in s['do'] and s['where'], '허브가 꺼져 있으면 실패를 알리고 다시 보내기가 남음', s); note(f"허브 꺼짐 안내: {s}")
            check(p.store()['sent'].get('2') == sent, '실패한 것은 보냄 표시를 새로 저장하지 않음', p.store()['sent'])
        finally: start_hub()
        hub(H.HUB, 'fail?n=1'); press(); s = state(p)
        check('선생님께 보냈어요' not in s['st'] and '다시' in s['do'], '허브가 실패를 답해도 다시 보내기가 남음', s)
        press(); r = log('submit')
        check(len(r) == 1 and r[-1]['data']['answers']['2차시 한 문장'] == '꺼졌을 때 문장' and r[-1]['data']['attempt'] == 3 and '선생님께 보냈어요' in state(p)['st'], '허브가 돌아오면 다시 보내기가 감', (r, state(p)))
        p.noerr()
    finally: p.close()

    print('  -- (b) 1차시 기록이 있는 학생이 보냄', flush=True)
    for all_four in (False, True):
        hub(H.HUB, 'clear'); p = Kid(play, o)
        try:
            p.open(); p.login()
            if all_four:
                # 네 차시의 답이 다 있고, 2차시 두 문항은 틀린 상태
                p.seed(4)
                p.js("(async()=>{const {store}=await import('/sil/lesson/ui.js');store.d.ear.seam={a:1,ok:0};store.d.ear.ring={a:10,ok:0};store.save()})()")
                tag = '[네 차시의 답이 다 있음]'
            else: p.seed(1); tag = '[1차시만 함]'
            open_send(p); H.press(p, '#btDo'); r = log('submit'); d = r[-1]['data'] if r else {}; a = d.get('answers', {})
            want = BASE_KEYS | {'못 견디고 놓은 자리'} | ({'더 탄식처럼 들린 베이스', '들어 본 고리 폭'} if all_four else set())  # 3차시의 활동인 '에어도'는 네 차시의 답이 다 있어도 2차시 묶음에 없어야 해요
            check(set(a) == want and not [i for i in (3, 4) if f'{SECRET}{i}' in json.dumps(a, ensure_ascii=False)], f'{tag} 1~2차시 답만 감', f'더 감 {sorted(set(a) - want)} 빠짐 {sorted(want - set(a))}')
            check(a.get('제출 차시') == '2차시까지' and all('(맞음)' in a.get(k, '') for k in ONE) and a.get('1차시 한 문장') == f'{SECRET}1차시', f'{tag} 1차시 답과 문장이 함께 감', a)
            if all_four:
                check(d.get('score') == 4 and d.get('total') == 6 and d.get('wrong') == TWO and a.get('차시별 점수') == '1차시 4/4 · 2차시 0/2', f'{tag} 점수 4/6, 틀린 문항, 차시별 점수', (d.get('score'), d.get('total'), d.get('wrong'), a.get('차시별 점수')))
                check(a.get(TWO[0]) == '두 곳 중 1곳 (맞는 답: 두 곳 모두, 헛누름 세 번 이하)' and a.get(TWO[1]) == '10박 (맞는 답: 8박)', f'{tag} 틀린 답에 맞는 답이 붙음', (a.get(TWO[0]), a.get(TWO[1])))
            else:
                check(d.get('score') == 4 and d.get('total') == 6 and a.get('차시별 점수') == '1차시 4/4 · 2차시 0/2(안 함 2)' and a.get(TWO[0]) == a.get(TWO[1]) == '안 함', f'{tag} 점수 4/6, 안 한 2차시는 안 함', (d.get('score'), d.get('total'), a.get('차시별 점수')))
            p.noerr(tag + ' ')
        finally: p.close()


# ---- 다시 열기
def carry_on(p, tag):
    """새로 고친 뒤 '지금까지 내 실'에서 이어 가요."""
    H.reload(p); p.until("sil.c.step.id==='my'", 20, '지금까지 내 실'); time.sleep(1); p.g.click('#act'); p.on(H.GONE_ON, 20, '실 따라가기'); time.sleep(1.2)
    at = p.js("({step:sil.c.step.id,ph:sil.lesson.ph,k:sil.app&&sil.app.st,h2:(document.querySelector('#lsay h2')||{}).innerText})")
    if at['ph'] != 'act': p.pull(); p.on("sil.lesson.ph==='act'", 20, '문 지나기'); time.sleep(.8)
    at = p.js("({ch:sil.app.ch,k:sil.app.st,h2:(document.querySelector('#lsay h2')||{}).innerText})"); note(f'{tag} 새로 고친 뒤 이어진 자리: {at}')
    return at


def t_reopen(play, o):
    hub(H.HUB, 'clear'); p = Kid(play, o)
    try:
        p.open(); p.login(); p.js("sil.open('seam')"); p.enter('seam'); p.listen('노래 듣기'); p.ready('여기', 40)
        for b in (31, 60.6, 90.6):
            p.skip(b - 2); p.until(f'window.__b&&__b()>={b}', 30, f'{b}박'); p.thread()
        p.skip(115); p.h2('네 번 돌았어요', 30); first = p.ear()['seam']; check(first['ok'] == 1, '돌아오는 자리를 맞힘', first)
        at = carry_on(p, '[seam 결과에서]')
        check(p.ear().get('seam') == first and at['ch'] == 'seam' and at['k'] == 0, 'seam을 한 뒤 새로 고쳐도 하던 자리와 첫 답이 그대로', (at, p.ear()))
        # 다시 하면서 하나도 누르지 않아도 첫 답 점수는 그대로여야 해요
        p.listen('노래 듣기'); p.playing(); p.skip(115); p.h2('네 번 돌았어요', 30); e = p.ear()['seam']
        check(e['ok'] == 1 and e['a'] == 2 and e['n'] == 2, '다시 해서 못 맞혀도 첫 답 점수가 그대로(n만 늘어남)', e)
        p.do('다음'); p.enter('canon'); canon_fast(p); ring = p.ear()['ring']; tried = p.store()['found'].get('tried')
        check(ring['ok'] == 1 and ring['a'] == 8, '고리 폭을 처음에 8박으로 맞힘', ring)
        at = carry_on(p, '[canon/0 정답 뒤]')
        check(p.ear().get('ring') == ring and p.ear()['seam']['ok'] == 1 and p.store()['found'].get('tried') == tried and at['ch'] == 'canon', '정답 뒤 새로 고쳐도 하던 활동, 점수, 들어 본 폭이 그대로', (at, p.ear(), p.store()['found']))
        note(f"[canon/0 정답 뒤] 다시 연 화면의 큰 단추: {p.txt('#btDo')!r}")
        # 다시 하면서 틀린 폭을 먼저 골라도 첫 답은 그대로
        for w in (4, 6): p.width(w); p.playing(); p.skip(w + 4.6); time.sleep(.4)
        p.do('베이스 부르기'); time.sleep(.6)
        for w in (6, 8, 10): p.width(w); p.playing(); p.skip(w + 4.6); time.sleep(.4)
        p.do('10박으로 정하기'); time.sleep(.6); e = p.ear()['ring']
        check(e['ok'] == 1 and e['a'] == 8 and e['n'] == 2, '새로 고친 뒤 틀린 폭을 정해도 첫 답 점수가 그대로', e)
        open_send(p); p.g.fill('#note', '새로 고침 전 문장'); H.press(p, '#btDo'); check('보냈어요' in state(p)['st'], '보내기', state(p)); d0 = p.store()
        H.reload(p); p.until("sil.c.step.id==='my'", 20, '내 실'); time.sleep(1.2); d = p.store()
        check(d['ear'] == d0['ear'] and d['sent'] == d0['sent'] and d['note'] == d0['note'], '보낸 뒤 새로 고쳐도 점수·문장·보냄 표시가 그대로', (d0['sent'], d['sent']))
        note('[보낸 뒤] 내 실 화면의 글: ' + p.txt('#say').replace('\n', ' '))
        open_send(p); s = state(p)
        check('선생님께 보냈어요' in s['st'] and p.g.input_value('#note') == '새로 고침 전 문장', "다시 연 제출 화면에 '보냈어요'와 쓴 글이 있음", s)
        time.sleep(1); check(len(log('submit')) == 1, '새로 고침만으로는 다시 보내지 않음', len(log('submit')))
        check(len(log('start')) == 1, '새로 고침은 새 시작으로 세지 않음', len(log('start')))
        check(len(log('away')) == 0, '새로 고침은 자리 비움으로 세지 않음', log('away'))
        p.noerr()
    finally: p.close()


# ---- 학생 바꾸기
def t_switch(play, o):
    for how in ('이름표', '본인 확인의 아니에요'):
        hub(H.HUB, 'clear'); p = Kid(play, o)
        try:
            p.open(); p.login(); p.seed(2)
            open_send(p); p.g.fill('#note', f'{SECRET}-화면에서 씀')
            d = p.store(); check('seam' in d['ear'] and 'ring' in d['ear'] and d['found'].get('tried') and d['note'].get('2'), f'[{how}] 바꾸기 전에 2차시 기록이 있음', d)
            if how == '이름표':
                H.reload(p); p.until("sil.c.step.id==='my'", 20, '내 실'); time.sleep(.8); p.g.click('.cr-chip')
            else:
                H.age(p, 6); H.reload(p); p.g.wait_for_selector('.cr-who', timeout=8000); time.sleep(.8); p.g.click('.cr-card button.cr-sub')
            p.g.wait_for_selector('#crGrade', timeout=15000); p.g.wait_for_function('window.sil&&sil.st', timeout=30000); time.sleep(1)
            H.wiped(p, how)
            p.who = ((2, 3, 4), '다음이'); p.login(); time.sleep(1.5); d = p.store() or {'ear': {}, 'found': {}, 'note': {}}
            check(not ({'seam', 'ring'} & set(d['ear'])) and not d['found'].get('tried') and not d['note'], f'[{how}] seam·ring·들어 본 폭·적은 문장이 안 남음', d)
            open_send(p); v = p.g.input_value('#note'); sc = p.txt('#lsay .sc b')
            check(v == '' and sc == '0', f'[{how}] 새 학생의 제출 화면은 빈 글, 0점', (v, sc))
            H.press(p, '#btDo'); r = log('submit'); a = r[-1]['data']['answers'] if r else {}
            check(bool(r) and r[-1]['num'] == '20304' and '들어 본 고리 폭' not in a and a.get('2차시 한 문장') == '안 씀' and r[-1]['data']['score'] == 0, f'[{how}] 새 학생이 보낸 것에 앞 학생 답이 없음', r[-1:] )
            p.noerr(f'[{how}] ')
        finally: p.close()


# ---- 교사 모드
def t_teacher(play, o):
    hub(H.HUB, 'clear'); p = Kid(play, o, url='&teacher')
    try:
        p.open(); time.sleep(1); check(p.g.locator('.cr-card').count() == 0, '?teacher는 학번 창이 없음')
        p.act('fill', 0); p.do('노래 듣기'); time.sleep(1.5); p.g.click('#btSkip'); time.sleep(1)
        p.act('fill', 1); p.opt('3'); time.sleep(1)
        p.act('seam'); p.listen('노래 듣기'); p.playing(); p.thread(); p.js(H.HIDE); time.sleep(.8); p.js(H.SHOW); time.sleep(.5)
        p.g.click('#btSkip'); p.h2('네 번 돌았어요', 20)
        p.act('canon', 0); p.width(8); p.playing(); p.js(H.BLUR); time.sleep(3.6); p.js(H.SHOW); time.sleep(.5); p.g.click('#btSkip'); time.sleep(1)
        p.act('canon', 1); p.listen('연주 듣기'); p.playing(); p.tie(); time.sleep(.5); p.do('다음')
        open_send(p); p.g.fill('#note', '교사가 씀'); H.press(p, '#btDo'); s = p.where_text()
        check('교사 모드' in s, '제출하면 교사 모드라 안 보냈다고 알림', s)
        time.sleep(1.5)
        check(hub(H.HUB, 'log') == [], '2차시를 열고 눌러 봐도 허브로 아무것도 안 감', hub(H.HUB, 'log'))
        keys = list(p.dump()['local']); note(f'?teacher에서 생긴 저장 이름: {keys}')
        check('teacher:sil-v1' in keys and 'sil-v1' not in keys, '저장 이름 앞에 teacher:가 붙음', keys)
        p.noerr()
    finally: p.close()


# ---- 새로 고침 없이 이어서: 시작은 한 번
def t_once(play, o):
    hub(H.HUB, 'clear'); p = Kid(play, o)
    try:
        p.open('fill'); p.login(); wait_log('start')
        p.enter('fill'); p.g.click('#btPrev'); p.enter('fill'); note('fill: 문 → 활동 → 실로 돌아가기 → 문 → 활동')
        for id in ('fill', 'seam', 'canon', 'send2'):
            if id != 'fill': p.enter(id)
            for _ in range(3):
                if p.js('sil.lesson.ph') != 'act' or p.js('sil.app.ch') != id: break
                p.js('sil.app.next()'); time.sleep(.6)
            note(f'{id} 지남: {p.js("({step:sil.c.step.id,ph:sil.lesson.ph})")}')
        time.sleep(2)
        check(len(log('start')) == 1, "문→활동→문을 이어 가도 '시작'은 한 번", len(log('start')))
        check(not log('away') and not log('submit'), '그동안 자리 비움·제출은 안 감', (log('away'), log('submit')))
        p.noerr()
    finally: p.close()


TESTS = {'away': t_away, 'video': t_video, 'send': t_send, 'reopen': t_reopen, 'switch': t_switch, 'teacher': t_teacher, 'once': t_once}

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
                print(f'== {name}', flush=True); t0 = time.time()
                try: TESTS[name](play, o)
                except Exception as e: check(False, f'{name} 중간에 멈춤', str(e)[:900])
                print(f'   ({time.time() - t0:.0f}초)', flush=True)
    finally: stop_hub()
    print(f'모두 {time.time() - t:.0f}초')
    print('모두 통과' if not H.FAILS else f'실패 {len(H.FAILS)}개:\n  - ' + '\n  - '.join(H.FAILS)); sys.exit(1 if H.FAILS else 0)
