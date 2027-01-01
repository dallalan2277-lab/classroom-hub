"""[S3] 'sil' 학습 화면이 허브(선생님 시트)와 제대로 이야기하는지 시험용 가짜 허브로 확인해요.

쓰는 법 (저장소 맨 위에서. 진짜 허브로는 한 번도 보내지 않아요)
  1) python -m http.server 8781                 화면을 여는 서버 (이미 떠 있으면 그대로)
  2) python sil/test/s3_hub.py                  여섯 가지를 차례로 모두 (2~4분)
     python sil/test/s3_hub.py --only away,video 골라서 (away video send reopen switch packs teacher)
     --shots 폴더                                 실패한 화면을 그 폴더에 남겨요
가짜 허브(test/mock_hub.py, 8784번)는 이 시험이 스스로 띄우고 끝나면 꺼요. 준비: pip install playwright, 크롬.
자리 비움은 화면이 가려진 것처럼, 창이 초점을 잃은 것처럼 '흉내' 내요(창을 띄우지 않는 크롬이라서).
유튜브는 가짜 영상 창으로 바꿔서, 멈추라는 말을 받는지만 봐요. 소리를 귀로 듣지는 않아요.
항목마다 통과 / 실패로 적어요. '살핌'은 통과·실패를 가리지 않고 적어 두기만 해요.
"""
import argparse, json, os, re, subprocess, sys, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent; ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
from s3 import Pupil, hub  # noqa: E402

BASE = os.environ.get('SIL_BASE', 'http://localhost:8781'); PORT = os.environ.get('SIL_PORT', '8784'); HUB = f'http://localhost:{PORT}/'  # 다른 번호에서 돌릴 때: SIL_BASE, SIL_PORT(이 시험이 띄울 가짜 허브)
FAILS, NOTES = [], []
SECRET = '비밀한문장'
NAMES = [['베이스가 풀어 준 순간', '가만히 있는 쪽 듣기 1 (에어)', '가만히 있는 쪽 듣기 2 (봄)', '가만히 있는 쪽 듣기 3 (에어)'],
         ['베이스가 돌아온 자리', '카논은 몇 박 뒤에 겹치면 어울리나'],
         ['두 번째 방울 때 첫 번째 사람', '한 박 밀면 부딪힌 까닭', '두 번째 목소리의 높이', '푸가 주제 붙잡기'],
         ['혼자와 모두 가려듣기', '처음 듣는 곡 1 (파사칼리아)', '처음 듣는 곡 2 (푸가의 기법)', '처음 듣는 곡 3 (조화의 영감)']]
# 차시마다 넣을 가짜 답(모두 맞는 답): 기록 이름 → {a, ok, x}
EAR = [{'home': 5, 'who1': 0, 'who2': 1, 'who3': 0}, {'seam': 2, 'ring': 8}, {'bell': 1, 'why': 1, 'ans': 0, 'catch': 4, 'nofit': 0}, {'tutti': 100, 'un1': 0, 'un2': 2, 'un3': 3}]
FOUND = [{'air': 2}, {'sigh': 0, 'tried': [4, 8]}, {}, {}]

# 가짜 유튜브 창: 받은 명령을 적고, 틀었다·멈췄다를 진짜처럼 알려요
TUBE = """<!DOCTYPE html><body><script>
window.got=[];let st=-1,t=0,live=false;const DELAY=__DELAY__;
const tell=()=>parent.postMessage(JSON.stringify({event:'infoDelivery',info:{playerState:st,currentTime:t,playbackRate:1}}),'*');
addEventListener('message',e=>{let d=JSON.parse(e.data);
 if(d.event==='listening'){if(!live){live=true;setTimeout(()=>{window.ready=true;if(st<0)st=1;tell();setInterval(()=>{if(st===1)t+=.2;tell()},200)},DELAY)}return}
 if(!window.ready){got.push('(놓침)'+d.func);return}
 got.push(d.func);if(d.func==='playVideo')st=1;if(d.func==='pauseVideo')st=2;if(d.func==='seekTo')t=d.args[0];tell()});
</script>"""

HIDE = "(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'hidden'});document.dispatchEvent(new Event('visibilitychange'))})()"
SHOW = "(()=>{delete document.hidden;delete document.visibilityState;delete document.hasFocus;document.dispatchEvent(new Event('visibilitychange'));window.dispatchEvent(new Event('focus'))})()"
BLUR = "(()=>{document.hasFocus=()=>false;window.dispatchEvent(new Event('blur'))})()"


def check(ok, what, extra=''):
    print(f"  {'통과' if ok else '실패'}  {what}" + ('' if ok or not extra else f'  → {extra}'), flush=True)
    if not ok: FAILS.append(f'{what} → {extra}')
    return ok


def note(s): print(f'  살핌  {s}', flush=True); NOTES.append(s)


def log(type=None): return [e for e in hub(HUB, 'log') if 'failed' not in e and (type is None or e['type'] == type)]


def wait_log(type, n=1, t=6):
    end = time.time() + t
    while time.time() < end and len(log(type)) < n: time.sleep(.2)
    return log(type)


class Kid(Pupil):
    def __init__(self, play, o, url='', delay=0, num=(1, 7, 12), name='시험이'):
        super().__init__(play, BASE, HUB, 'button', (1180, 820), o.shots, num=num, name=name, url=url)
        self.outside, self.delay = [], delay
        self.g.set_default_navigation_timeout(60000)  # 다른 시험이 함께 돌면 여는 데 오래 걸려요

        def route(r):
            u = r.request.url
            if u.startswith('https://www.youtube-nocookie.com/'): return r.fulfill(content_type='text/html; charset=utf-8', body=TUBE.replace('__DELAY__', str(self.delay)))
            self.outside.append(u); return r.abort()  # 바깥(진짜 허브 포함)으로는 아무것도 못 나가요
        # 이 컴퓨터(localhost)로 가는 것은 가로채지 않아요: 가로채면 시험이 잠깐 쉬는 동안 보내기가 멈춰 서요
        self.x.route(re.compile(r'^https?://(?!localhost[:/])'), route)
        self.g.on('dialog', lambda d: d.accept())

    def seed(self, n, note_text=True):
        """1~n차시의 가짜 답을 이 기기의 기록에 넣어요(화면이 쓰는 것과 같은 저장)."""
        ear = {k: {'a': v, 'ok': True} for i in range(n) for k, v in EAR[i].items()}
        found = {k: v for i in range(n) for k, v in FOUND[i].items()}
        notes = {str(i + 1): f'{SECRET}{i + 1}차시' for i in range(n)} if note_text else {}
        self.js(f"""(async()=>{{const {{store}}=await import('/sil/lesson/ui.js');Object.assign(store.d,{{ear:{json.dumps(ear)},found:{json.dumps(found)},note:{json.dumps(notes, ensure_ascii=False)},
          digits:{json.dumps([3, 5, 8, 3, 5, 8, 3, 5] if n > 2 else None)},done:{{air:1,dido:1,ear1:1}},seen:{{air:5,dido:2}},made:{{x:1}},lines:[[1,2]],sent:{{}}}});store.save()}})()""")

    def store(self): return self.js("JSON.parse(localStorage.getItem('sil-v1')||'null')")
    def dump(self): return self.js("({local:Object.fromEntries(Object.entries(localStorage)),session:Object.fromEntries(Object.entries(sessionStorage))})")
    def where_text(self): return self.js("document.querySelector('#where').innerText")
    def sound(self): return self.js("(()=>{const A=sil.app;if(!A)return{live:0,seq:false,clip:null};return{live:A.S.live.size,seq:!!(A.seq&&A.seq.run),ctx:A.S.ctx&&A.S.ctx.state,clip:A.clip&&A.clip.st}})()")
    def back(self):
        self.js(SHOW); self.g.click('.cr-warn button'); time.sleep(.5)


def step_of(p, name): return p.js(f"(async()=>{{const m=await import('/sil/lesson/1/air.js');return m.default.steps.findIndex(s=>s.name==={json.dumps(name)})}})()")


def t_away(play, o):
    hub(HUB, 'clear'); p = Kid(play, o)
    try:
        p.open('air/0'); p.login()
        s = wait_log('start')
        check(len(s) == 1 and s[0]['ws'] == 'sil' and s[0]['name'] == '시험이' and s[0]['num'] == '10712', "로그인하면 허브에 '시작'이 ws: sil로 옴", s)
        p.until("sil.lesson.ph==='act'&&sil.app&&sil.app.st===0", 30, '에어 붙들기'); time.sleep(1.2)
        for n, how in enumerate(('화면이 가려짐', '창이 초점을 잃음'), 1):
            p.grab(); p.until('sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>=1.2', 30, '붙들어서 소리 남')
            before = p.sound()
            check(before['seq'] and before['live'] > 0, f'[{how}] 자리 비우기 전에 소리가 나는 중', before)
            if n == 1: p.js(HIDE)
            else: p.js(BLUR); time.sleep(3.4)
            time.sleep(.9); after = p.sound()
            # 가려지면 소리 장치가 통째로 멎어서, 멈춘 음의 셈은 돌아온 뒤에야 줄어요
            check(not after['seq'] and (after['live'] == 0 or after['ctx'] == 'suspended'), f'[{how}] 자리를 비우면 소리가 멈춤', after)
            note(f"[{how}] 소리 장치 상태: {after['ctx']}")
            check(len(wait_log('away', n)) >= n, f"[{how}] 허브에 '자리 비움'이 옴", len(log('away')))
            check(p.g.locator('.cr-warn').count() == 1, f'[{how}] 경고 창이 뜸')
            p.drop(); p.back()
            check(len(wait_log('back', n)) >= n, f"[{how}] 돌아오면 '복귀'가 옴", len(log('back')))
            check(p.g.locator('.cr-veil').count() == 0, f'[{how}] 경고 창이 닫힘')
            check(p.sound()['live'] == 0, f'[{how}] 돌아와도 앞 소리가 되살아나지 않음', p.sound())
            note(f'[{how}] 돌아온 뒤 안내: {p.where_text()!r}')
        p.grab(); p.until('sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>=4.35', 40, '돌아온 뒤 다시 붙들기'); p.drop()
        p.h2('왜일까요'); check(True, '돌아온 뒤 활동을 이어 해서 다음 물음까지 감')
        check(not p.errs, '화면 오류 없음', p.errs)
    finally: p.close()


def t_video(play, o):
    for delay, when in ((0, '영상이 흐르는 중'), (2500, '영상을 여는 중')):
        hub(HUB, 'clear'); p = Kid(play, o, delay=delay)
        try:
            p.open(); p.login(); k = step_of(p, '연주 듣기'); p.js(f"sil.open('air',{k})")
            p.until(f"sil.lesson.ph==='act'&&sil.app&&sil.app.st==={k}", 30, '연주 듣기'); time.sleep(1)
            p.g.click('#play .alt')  # 영상은 '영상으로 듣기'를 눌러야 열려요
            if delay: p.g.wait_for_selector('#vid iframe'); time.sleep(.7)
            else: p.until('sil.app.clip&&sil.app.clip.st===1', 15, '영상 재생'); time.sleep(.8)
            fr = lambda: next(f for f in p.g.frames if 'youtube-nocookie' in f.url)
            p.js(HIDE); time.sleep(delay / 1000 + 1.5)
            got = fr().evaluate('got'); s = p.sound()
            check('pauseVideo' in got and s['clip'] == 2, f'[{when}] 자리를 비우면 영상이 멈춤', f'상태 {s} 받은 명령 {got[-8:]}')
            btn = p.g.locator('#play .snd').inner_text()
            p.back(); n = len(got); time.sleep(.3)
            note(f'[{when}] 돌아온 뒤 단추 글: {btn!r}, 안내: {p.where_text()!r}')
            p.g.click('#play .snd'); time.sleep(.5)
            if p.sound()['clip'] != 1: p.g.click('#play .snd'); time.sleep(.8); note(f'[{when}] 다시 틀려면 단추를 두 번 눌러야 했음')
            s = p.sound(); check(s['clip'] == 1, f'[{when}] 돌아와서 다시 틀 수 있음', f"{s} {fr().evaluate('got')[n:]}")
            check(not p.errs, f'[{when}] 화면 오류 없음', p.errs)
        finally: p.close()


def open_send(p):
    p.js("sil.open('send1',0)"); p.until("sil.lesson.ph==='act'&&!!document.querySelector('#note')", 30, '제출 화면'); time.sleep(1)


def press(p, q, t=14):
    time.sleep(.45); p.g.click(q)
    p.until("!document.querySelector('#btDo').innerText.includes('보내는 중')", t, '보내기 끝'); time.sleep(.3)


def t_send(play, o):
    hub(HUB, 'clear'); p = Kid(play, o)
    state = lambda: p.js("({st:document.querySelector('#st').innerText,where:document.querySelector('#where').innerText,do:document.querySelector('#btDo').innerText,skip:document.querySelector('#btSkip').innerText})")
    try:
        p.open(); p.login(); p.seed(1, False); open_send(p); p.g.fill('#note', '가짜 한 문장')
        p.x.set_offline(True); press(p, '#btDo'); s = state()
        check('보냈어요' not in s['st'] + s['where'] and '다시' in s['do'], "인터넷이 끊기면 '보냈다'고 하지 않고 다시 보내기가 남음", s); note(f"끊겼을 때 안내: {s['where']!r}")
        check(not (p.store() or {}).get('sent', {}).get('1'), '끊겼을 때 보냄 표시를 저장하지 않음', p.store().get('sent'))
        p.x.set_offline(False); check(not log('submit'), '끊긴 동안 허브에 제출이 안 감', log('submit'))
        time.sleep(1); hub(HUB, 'fail?n=1'); press(p, '#btDo'); s = state()
        check('보냈어요' not in s['st'] + s['where'] and '다시' in s['do'], '허브가 실패하면 보냈다고 하지 않고 다시 보내기가 남음', s); note(f"허브 실패 때 안내: {s['where']!r}")
        press(p, '#btDo'); s = state(); r = log('submit')
        check('보냈어요' in s['st'], "다시 보내면 '보냈어요'", s)
        d = r[-1]['data'] if r else {}
        check(len(r) == 1 and r[0]['ws'] == 'sil' and d.get('score') == 4 and d.get('total') == 4, '허브에 점수 4 / 총점 4', d)
        a = d.get('answers', {})
        check(a.get('제출 차시') == '1차시까지' and a.get('차시별 점수') == '1차시 4/4' and a.get('1차시 한 문장') == '가짜 한 문장' and all(k in a for k in NAMES[0]), '답, 제출 차시, 차시별 점수가 있음', a)
        note('1차시 제출(화면 단추)의 답 이름: ' + ', '.join(a))
        p.g.fill('#note', '고친 문장'); s = state(); check('고친' in s['st'], "고치면 '고친 내용이 있어요'라고 알림", s)
        p.x.set_offline(True); press(p, '#btDo'); s = state()
        check('선생님께 보냈어요' not in s['st'] and '다시' in s['do'], '보낸 뒤 고쳐서 끊긴 채 다시 보내도 보냈다고 하지 않음', s)
        p.x.set_offline(False); press(p, '#btDo'); r = log('submit')
        check('보냈어요' in state()['st'] and r[-1]['data']['attempt'] == 2 and r[-1]['data']['answers']['1차시 한 문장'] == '고친 문장', '다시 보내기가 두 번째 제출로 감', r[-1]['data'])
        errs = [e for e in p.errs if 'Failed to load resource' not in e]
        check(not errs, '화면 오류 없음', errs)
    finally: p.close()


def reload(p):
    p.g.goto(p.url); p.g.wait_for_function('window.sil&&sil.st', timeout=30000)


def age(p, minutes):
    """앱 밖의 같은 주소 파일을 열어, 저장된 시각을 옛날로 바꿔요."""
    p.g.goto(BASE + '/sil/style.css')
    p.js(f"(()=>{{const k='classroom:sil',s=JSON.parse(localStorage.getItem(k));s.seenAt=s.startAt=Date.now()-{minutes}*60000;localStorage.setItem(k,JSON.stringify(s))}})()")


# '내 실'에서 이어 갔는지: 다음 자리가 활동이면 걸음 이름은 그대로인 채 활동 안으로 들어가요
GONE_ON = "sil.c.step.id!=='my'||sil.lesson.ph==='act'"


def t_reopen(play, o):
    hub(HUB, 'clear'); p = Kid(play, o)
    try:
        p.open(); p.login(); p.seed(1); open_send(p); reload(p); p.until("sil.c.step.id==='my'", 20, '지금까지 내 실')
        d = p.store(); h = p.js("document.querySelector('#say').innerText")
        check('내 실' in h, "다시 열면 '지금까지 내 실' 화면", h)
        check(len(d['ear']) == 4 and d['note'].get('1') == f'{SECRET}1차시', '답과 쓴 글이 남아 있음', d)
        time.sleep(1); p.g.click('#act'); p.until(GONE_ON, 20, '실 따라가기'); check(True, "'실 따라가기'로 이어 감")
        age(p, 6); reload(p); p.g.wait_for_selector('.cr-who', timeout=8000)
        check('1학년 7반 12번 시험이' in p.g.locator('.cr-who').inner_text(), '5분 넘게 지나면 본인 확인 창')
        time.sleep(.8); p.g.get_by_role('button', name='네, 저예요').click(); time.sleep(.6)
        check(p.g.locator('.cr-veil').count() == 0 and len(p.store()['ear']) == 4 and p.js('sil.c.step.id') == 'my', "'네'를 누르면 내 실 화면과 답이 그대로", p.js('sil.c.step.id'))
        time.sleep(.5); p.g.click('#act'); p.until(GONE_ON, 20, '확인 뒤 이어 가기'); check(True, '확인 뒤에도 이어 감')
        time.sleep(1); check(len(log('start')) == 1, '같은 날 다시 연 것은 새 시작으로 세지 않음', len(log('start')))
        check(not p.errs, '화면 오류 없음', p.errs)
    finally: p.close()


def wiped(p, how):
    all = p.dump(); text = json.dumps(all, ensure_ascii=False); d = p.store()
    note(f'[{how}] 바꾼 뒤 localStorage: ' + json.dumps({k: (v[:160]) for k, v in all['local'].items()}, ensure_ascii=False))
    note(f"[{how}] sessionStorage: {all['session']}")
    check(SECRET not in text and '시험이' not in text and '10712' not in text, f'[{how}] 앞 학생의 글·이름·학번이 어디에도 안 남음', text[:600])
    check(not d or not (d['ear'] or d['note'] or d['done'] or d['found'] or d['lines'] or d['made'] or d['sent'] or d['digits']), f'[{how}] sil-v1의 답·점수·쓴 글이 비어 있음', d)
    other = [k for k in [*all['local'], *all['session']] if not (k.startswith('sil') or k.startswith(('classroom:', 'teacher:')))]
    check(not other, f'[{how}] 우리가 쓰는 저장 이름은 모두 sil로 시작', other)


def t_switch(play, o):
    for how in ('이름표', '본인 확인의 아니에요'):
        hub(HUB, 'clear'); p = Kid(play, o)
        try:
            p.open(); p.login(); p.seed(4); open_send(p); p.g.fill('#note', f'{SECRET}-화면에서 씀')
            p.js("localStorage.setItem('sil_lite','0')")
            if how == '이름표':
                reload(p); p.until("sil.c.step.id==='my'", 20, '내 실'); time.sleep(.8); p.g.click('.cr-chip')
            else:
                age(p, 6); reload(p); p.g.wait_for_selector('.cr-who', timeout=8000); time.sleep(.8); p.g.click('.cr-card button.cr-sub')
            p.g.wait_for_selector('#crGrade', timeout=15000); p.g.wait_for_function('window.sil&&sil.st', timeout=30000); time.sleep(1)
            wiped(p, how)
            check(p.js('sil.c.step.id') != 'my', f'[{how}] 처음부터 시작(내 실 화면이 아님)', p.js('sil.c.step.id'))
            p.who = ((2, 3, 4), '다음이'); p.login(); time.sleep(1.5); wiped(p, how + ' + 새 학생 로그인')
            open_send(p); v = p.g.input_value('#note'); sc = p.g.locator('#lsay .sc b').inner_text()
            check(v == '' and sc == '0', f'[{how}] 새 학생의 제출 화면은 빈 글, 0점', (v, sc))
            check(not p.errs, f'[{how}] 화면 오류 없음', p.errs)
        finally: p.close()


def expect_names(n):
    s = {'제출 차시', '차시별 점수', '안 한 활동', '못 견디고 놓은 자리', *[f'{i}차시 한 문장' for i in range(1, n + 1)], *[x for i in range(n) for x in NAMES[i]]}
    if n > 1: s |= {'더 탄식처럼 들린 베이스', '들어 본 고리 폭'}
    if n > 2: s |= {'내 번호 여덟 개', '에어도 몇 박 뒤에 겹치면 어울리나'}  # 에어는 3차시의 활동이라 3차시 묶음부터 가요
    return s


def send_pack(p, n):
    r = p.js(f"(async()=>{{const {{pack}}=await import('/sil/lesson/submit.js'),{{store}}=await import('/sil/lesson/ui.js');return Classroom.submit(pack({{D:store.d}},{n}))}})()")
    return r, log('submit')


def t_packs(play, o):
    hub(HUB, 'clear'); p = Kid(play, o)
    try:
        p.open(); p.login()
        for full, ns in ((False, (1, 2, 3, 4)), (True, (1, 2, 3, 4))):
            for n in ns:
                p.seed(4 if full else n)
                r, L = send_pack(p, n); d = L[-1]['data'] if L else {}; a = d.get('answers', {})
                tag = f"{n}차시 보내기({'4차시까지 답이 다 있는 상태' if full else f'{n}차시까지만 한 상태'})"
                total = [4, 6, 10, 14][n - 1]; by = ' · '.join(f'{i + 1}차시 {len(NAMES[i])}/{len(NAMES[i])}' for i in range(n))
                check(r.get('ok') and d.get('score') == total and d.get('total') == total and not d.get('wrong'), f'{tag}: 점수·총점 {total}', (r, d.get('score'), d.get('total'), d.get('wrong')))
                check(a.get('제출 차시') == f'{n}차시까지' and a.get('차시별 점수') == by, f'{tag}: 제출 차시·차시별 점수', (a.get('제출 차시'), a.get('차시별 점수')))
                want = expect_names(n); later = [i for i in range(n + 1, 5) if f'{SECRET}{i}' in json.dumps(a, ensure_ascii=False)]
                check(set(a) == want and not later, f'{tag}: 그 차시까지의 답만', f'더 감 {sorted(set(a) - want)} 빠짐 {sorted(want - set(a))} 뒤 차시 글 {later}')
                if not full and n in (1, 4): note(f'{n}차시 제출의 답 이름: ' + ', '.join(a))
        p.seed(4); open_send(p); press(p, '#btDo'); a = log('submit')[-1]['data']['answers']
        check(set(a) == expect_names(1), '답이 다 있는 상태에서 화면의 1차시 제출 단추도 1차시 답만', sorted(set(a) ^ expect_names(1)))
        check(not p.errs, '화면 오류 없음', p.errs)
    finally: p.close()


def t_teacher(play, o):
    hub(HUB, 'clear'); p = Kid(play, o, url='&teacher')
    try:
        p.open(); time.sleep(1); check(p.g.locator('.cr-card').count() == 0, '?teacher는 학번 창이 없음')
        p.seed(1); open_send(p); press(p, '#btDo'); s = p.where_text()
        check('교사 모드' in s, '제출하면 교사 모드라 안 보냈다고 알림', s)
        p.js(HIDE); time.sleep(.8); p.js(SHOW); p.js(BLUR); time.sleep(3.6); p.js(SHOW); time.sleep(1)
        check(hub(HUB, 'log') == [], '아무것도 전송되지 않음', hub(HUB, 'log'))
        keys = list(p.dump()['local']); note(f'?teacher에서 생긴 저장 이름: {keys}')
        check('teacher:sil-v1' in keys and 'sil-v1' not in keys, '저장 이름 앞에 teacher:가 붙음', keys)
        p.g.click('#btIndex'); p.g.click('#btLite'); time.sleep(.8); keys = list(p.dump()['local'])
        check(all(k.startswith('teacher:') for k in keys), "?teacher에서 '가벼운 화면'을 바꿔도 학생 쪽 저장을 안 건드림", keys)
        check(not p.errs, '화면 오류 없음', p.errs)
    finally: p.close()


TESTS = {'away': t_away, 'video': t_video, 'send': t_send, 'reopen': t_reopen, 'switch': t_switch, 'packs': t_packs, 'teacher': t_teacher}

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    a = argparse.ArgumentParser(); a.add_argument('--only', default=','.join(TESTS)); a.add_argument('--shots'); o = a.parse_args()
    try: urllib.request.urlopen(HUB + 'log', timeout=1); sys.exit(f'{PORT}번에 이미 무언가 떠 있어요. 끄거나 끝난 뒤에 다시 해 주세요.')
    except OSError: pass
    server = subprocess.Popen([sys.executable, str(ROOT / 'test' / 'mock_hub.py'), PORT])
    try:
        for _ in range(50):
            try: hub(HUB, 'log'); break
            except OSError: time.sleep(.1)
        with sync_playwright() as play:
            for name in o.only.split(','):
                print(f'== {name}', flush=True); t0 = time.time()
                try: TESTS[name](play, o)
                except Exception as e: check(False, f'{name} 중간에 멈춤', str(e)[:900])
                print(f'   ({time.time() - t0:.0f}초)', flush=True)
    finally: server.terminate(); server.wait()
    print('모두 통과' if not FAILS else f'실패 {len(FAILS)}개:\n  - ' + '\n  - '.join(FAILS)); sys.exit(1 if FAILS else 0)
