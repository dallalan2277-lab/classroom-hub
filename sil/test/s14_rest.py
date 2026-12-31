"""[S14] 2~4차시의 작곡가: 카논, 푸가, 봄, 처음 듣는 곡 셋. 제자리에 나오는지, 답을 하기 전에 화면이 답을 알려 주지 않는지 크롬에서 봐요.

  python sil/test/serve.py 8781 / python test/mock_hub.py 8783   (먼저 켜 두기. 다른 번호면 SIL_BASE, SIL_HUB)
  python sil/test/s14_rest.py           모두. 고른 것만: python sil/test/s14_rest.py secret doors   (--jobs 3: 크롬 셋이 나눠서)
"""
import re, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
import s14
from s14 import CLEAN, ONE, THEN, TWO, T, KID, drag, gate, into, lit, talk
from s3_fix import WAKE, jump

INK = "getComputedStyle(document.querySelector('#say')).color.match(/\\d+/g).slice(0,3).map(Number)" # 장면의 글자색
OUT = 'sil/test/out/s14_rest' # joins가 찍는 그림(저장소에는 안 넣어요)
ANS = (('un1', '돌아오는 베이스', '파사칼리아', '바흐'), ('un2', '다른 목소리', '푸가의', '바흐'), ('un3', '모두', '조화의 영감', '비발디'))
LAST = "document.querySelectorAll('#tell .tale p').length===1&&!document.querySelector('#tell button').hidden&&!document.querySelector('#tell .tale').className.includes('off')"
WHO = re.compile('바흐|비발디|파사칼리아|푸가의|조화의 영감|토스카나|메디치')
# 눈으로 보는 글과 화면 읽기 프로그램이 읽는 글을 모두 모아요. 차례 창과 자료 출처는 학생이 스스로 열 때만 보여서 따로 봐요
SEEN = """(()=>{const out=[],hid=(e)=>{for(;e&&e!==document.body;e=e.parentElement){const s=getComputedStyle(e);if(e.hidden||s.display==='none'||s.visibility==='hidden')return true}return false};
  for(const e of document.querySelectorAll('body *')){if(hid(e)||/^(SCRIPT|STYLE)$/.test(e.tagName))continue;for(const a of ['aria-label','title','alt'])if(e.getAttribute(a))out.push(e.getAttribute(a));for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim())out.push(n.textContent.trim())}return out.join(' | ')+' | '+document.title})()"""

def ask(p, n):
    p.until(f"document.querySelector('#lsay').innerText.includes('{n}번째')&&sil.lesson.ph==='act'", 12, f'{n}번째 문제'); time.sleep(.5)
def answer(p, a, wrong=None, h=None):
    p.opt('듣기'); p.until("(()=>{const b=document.querySelector('#play .opt[data-i]');return b&&!b.disabled})()", 45, '고를 수 있음')
    for x in ([wrong] if wrong else []) + [a]: p.g.locator('#play .opt[data-i]', has_text=x).first.click(); time.sleep(.5)
    p.h2(h or ('들' if wrong else '알아들었어요'))
def miss(p):
    "틀린 답 하나만 고른다"
    p.opt('듣기'); p.until("(()=>{const b=document.querySelector('#play .opt[data-i]');return b&&!b.disabled})()", 45, '고를 수 있음'); p.g.locator('#play .opt[data-i]', has_text='조금 전의 나').first.click(); time.sleep(.5)
def told(p, h='알아들었어요'):
    "답을 고른 뒤의 글과 '누구의 곡인지 보기'가 있고 작곡가의 이름은 아직 없다"
    p.until(f"sil.lesson.ph==='act'&&document.querySelector('#lsay').innerText.includes('{h}')&&document.querySelector('#btDo').innerText==='누구의 곡인지 보기'", 14, '답을 고른 뒤의 글'); time.sleep(.6); s = p.js(SEEN); assert p.js(CLEAN) and not WHO.search(s), s
def meet(p, word, who, last):
    "작곡가를 만나 두 문장, 한 문장을 차례로"
    p.do('누구의 곡인지 보기'); p.until(TWO, 12, '두 문장'); s = p.js("document.querySelector('#tell .tale').innerText").replace('\xa0', ' '); assert word in s and who in s, s; time.sleep(.6); p.tap('#tell button'); p.until(LAST, 9, '한 문장'); s = p.js("document.querySelector('#tell .tale').innerText").replace('\xa0', ' '); assert '나중에' in s and '들어 보세요' in s, s; p.eq(p.js("document.querySelector('#tell button').innerText"), last, '단추'); time.sleep(.6); p.tap('#tell button')

def secret(p):
    "처음 듣는 곡: 답을 고르기 전에는 글에도, 읽어 주는 글에도, 받는 그림에도 작곡가와 곡 이름이 없다. 고른 뒤의 글에도 없고 작곡가가 말한다"
    got = []; p.g.on('request', lambda r: got.append(r.url)); gate(p, 'unheard'); s = p.js(SEEN); assert not WHO.search(s), s; drag(p); p.until("sil.lesson.ph==='act'", 12)
    for i, (id, a, word, who) in enumerate(ANS):
        ask(p, i + 1); s = p.js(SEEN); assert not WHO.search(s), (id, WHO.findall(s), s); assert p.js(CLEAN); new = [u for u in got if '/lesson/p/' in u and not (i and 'bach' in u)]; assert not new, ('초상을 먼저 받음', new)
        p.opt('듣기'); time.sleep(2.5); s = p.js(SEEN); assert not WHO.search(s), (id, '듣는 동안', s); p.opt('멈추기'); answer(p, a); s = p.js(SEEN); assert not WHO.search(s), (id, '고른 뒤', s); meet(p, word, who, '다음 문제' if i < 2 else '다음')
    p.until("sil.c.step.id!=='unheard'", 14); assert p.js(CLEAN), '흔적'; p.eq(p.js("sil.app.D.done.unheard"), 1, '마친 기록')
def score(p):
    "카논: 들어갈 때는 악보의 이름 줄만 받고 보여 준다. 여덟 박 늦게 들어오는 줄이 적힌 악보 전체는 활동하는 동안 받아만 두고, 마치고 나올 때만 나온다"
    got = []; p.g.on('request', lambda r: got.append(r.url.split('/')[-1])); talk(p, 'canon'); s = p.js(SEEN); assert not re.search('여덟|8박|두 마디', s), s; assert 'pachelbel-name.webp' in got and 'pachelbel.webp' not in got, got; assert '악보' in p.js("document.querySelector('#tell .face').getAttribute('aria-label')"); into(p); time.sleep(.6); assert 'pachelbel.webp' not in got, got
    p.until("performance.getEntriesByType('resource').some(e=>e.name.endsWith('/pachelbel.webp')&&e.responseEnd)", 12, '활동하는 동안 악보를 받아 둠'); assert p.js("sil.lesson.ph==='act'&&sil.c.step.id==='canon'") and p.js(CLEAN) and p.js("![...document.images].some(i=>i.src.endsWith('/pachelbel.webp'))"), '받아 둔 악보가 보임'
    p.js("sil.app.D.done.canon=1;sil.app.up.finish('done')"); p.until(ONE, 12); time.sleep(.6); assert 'pachelbel.webp' in got, got; assert lit(p) > 30, lit(p)
def doors(p):
    "세 곡의 문: 이름과 두 문장, 물러난 뒤의 글, 활동. 문의 글은 답을 알려 주지 않는다"
    for id, name, who, end in (('canon', '〈카논〉', '파헬벨', '조금 전의 내가'), ('fugue', '〈푸가 사단조〉', '바흐', '다른 목소리가'), ('spring', '〈봄〉', '비발디', '모두가')):
        gate(p, id); s = p.say(); assert name in s and (who in s) == (id == 'fugue'), s; drag(p); p.until(TWO, 9); s = p.js("document.querySelector('#tell .tale').innerText"); assert who in s, s; time.sleep(.7); p.tap('#tell button'); p.until(THEN, 9); s = ' '.join(p.js("document.querySelector('#tell .tale').innerText").split()); assert who in s and end in s, s; time.sleep(.6); p.tap('#tell button'); p.until("sil.lesson.ph==='act'", 12); assert p.js(CLEAN), '흔적'
def bye(p):
    "카논, 푸가, 모두(봄)에서 나올 때 한 문장. 봄의 앞 활동(혼자와 모두)에서 나올 때는 없다"
    for id, word in (('canon', '다른 카논을'), ('fugue', '다른 푸가를'), ('tutti', '다른 협주곡을')):
        p.act(f'{id}/0'); p.js(f"sil.app.D.done.{id}=1;sil.app.up.finish('done')"); p.until(ONE, 12); s = p.js("document.querySelector('#tell .tale').innerText").replace('\xa0', ' '); assert word in s, s; time.sleep(.6); p.tap('#tell button'); p.until(f"sil.c.step.id!=='{id}'", 14); assert p.js(CLEAN), '흔적'
    p.act('spring/0'); p.js("sil.app.D.done.spring=1;sil.app.up.finish('done')"); p.until("sil.c.step.id==='tutti'&&sil.st.mode==='pull'", 14); assert p.js(CLEAN); time.sleep(.6); drag(p); p.until("sil.lesson.ph==='act'", 12); assert p.js(CLEAN), '두 번째 활동에서 또 만남'
def wrong(p):
    "학생: 처음에 틀리게 골라도 작곡가는 맞힌 뒤에만 나오고, 기록은 처음 고른 답 그대로다. 만나는 동안 창을 닫았다 열어도 그대로다"
    p.enter({'at': ['unheard', 0], 'done': {'spring': 1, 'tutti': 1, 'four': 1}, 'seen': {}, 'skip': {}}); p.act('unheard/0'); ask(p, 1); answer(p, '돌아오는 베이스', '모두'); a = p.rec()['ear']; assert list(a) == ['un1'] and not a['un1'].get('ok'), a
    p.do('누구의 곡인지 보기'); p.until(TWO, 12); p.eq(p.rec()['ear'], a, '기록'); assert not p.rec()['done'].get('unheard'), '마친 것으로 적힘'; p.again(); p.js("sil.open('unheard',0)"); told(p, '이제 들렸어요'); p.eq(p.rec()['ear'], a, '다시 연 뒤의 기록')
def skip(p):
    "학생: 답하지 않고 건너뛰면 작곡가도 이름도 나오지 않는다"
    p.enter({'at': ['unheard', 0], 'done': {'spring': 1, 'tutti': 1, 'four': 1}, 'seen': {}, 'skip': {}}); p.act('unheard/0')
    for n in (1, 2, 3): ask(p, n); assert p.js(CLEAN) and not WHO.search(p.js(SEEN)); jump(p); assert 'meet' not in p.rec()['found'], p.rec()['found']
    p.until("sil.c.step.id!=='unheard'", 14, '다음 자리'); assert p.js(CLEAN), '흔적'; assert not p.js("sil.app.heard"), '들은 곡이 남음'
def over(p):
    "선생님: 문제마다 건너뛰면 작곡가 없이 다음 문제로 간다"
    p.act('unheard/0')
    for n in (1, 2, 3): ask(p, n); assert p.js(CLEAN); p.tap('#btSkip'); time.sleep(.4)
    p.until("sil.c.step.id!=='unheard'", 14); assert p.js(CLEAN), '흔적'
def away(p):
    "작곡가를 만나는 동안 차례로 다른 활동에 가면 흔적이 없고, 귀로 확인(1차시)도 처음부터 제대로 열린다"
    p.act('unheard/0'); ask(p, 1); answer(p, '돌아오는 베이스'); p.do('누구의 곡인지 보기'); p.until(TWO, 12); time.sleep(.5); p.js("sil.open('ear1',0)"); p.until("sil.lesson.ph==='act'&&sil.c.step.id==='ear1'", 12); time.sleep(.5); assert p.js(CLEAN), '흔적'; p.eq(p.js("[sil.app.nth,sil.app.heard]"), [0, ''], '남은 자리'); assert '1번째' in p.js("document.querySelector('#lsay').innerText"), p.js("document.querySelector('#lsay').innerText")
    p.opt('듣기'); time.sleep(1); p.js("sil.open('unheard',0)"); ask(p, 2)
def home(p):
    "작곡가를 만난 뒤 두 번째 문제에서 실로 돌아가면 문으로 가고, 다시 들어가면 두 번째 문제부터다"
    p.act('unheard/0'); ask(p, 1); answer(p, '돌아오는 베이스'); meet(p, '파사칼리아', '바흐', '다음 문제'); ask(p, 2); p.tap('#btPrev'); p.until("sil.c.step.id==='unheard'&&sil.st.mode==='pull'", 12); assert p.js(CLEAN); time.sleep(.9); drag(p); ask(p, 2); assert p.js(CLEAN)
def whole(p):
    "문마다 실이 화면 끝까지 이어져 있다(뒤 장면의 눈을 미리 당겨 오지 않는다)"
    p.open(); p.until('sil.all', 30)
    for id in ('air', 'dido', 'canon', 'fugue', 'spring', 'tutti', 'unheard'): p.js(f"sil.open('{id}')"); p.until(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'"); r = p.js("[sil.c.step.a,sil.c.step.b]"); p.eq(r[0], r[1], id)
    p.js("sil.open('fugue')"); p.until("sil.st.mode==='pull'"); time.sleep(.9); drag(p); p.until(TWO, 9); time.sleep(.6); p.tap('#tell button'); p.until(THEN, 9); time.sleep(.8); r = p.js("import('/sil/lesson/gate.js').then(m=>{const r=m.rest(sil.c);return [r.lo[1],r.hi[1],innerHeight]})"); assert r[0] > r[2] and r[1] < 0, r
def five(p):
    "처음 듣는 곡 셋을 끝까지(이 판의 기기로)"
    p.act('unheard/0')
    for i, (id, a, word, who) in enumerate(ANS): ask(p, i + 1); answer(p, a); meet(p, word, who, '다음 문제' if i < 2 else '다음')
    p.until("sil.c.step.id!=='unheard'", 14); assert p.js(CLEAN), '흔적'
def resume(p):
    "학생: 곡을 하다 창을 닫고 다시 열어도 '지금까지 내 실'에서 작곡가를 만나고 활동으로 들어간다. 처음 듣는 곡은 하던 문제에서 이어지고 답한 뒤에 만난다"
    done = {'fill': 1, 'seam': 1, 'canon': 1, 'fugue': 1}
    for id, who in (('canon', '파헬벨'), ('fugue', '바흐'), ('spring', '비발디')):
        s14.my(p, id, {'done': {k: 1 for k in done if k != id}, 'seen': {id: 1}}); p.until(TWO, 9, f'{id} 두 문장'); s = p.js("document.querySelector('#tell .tale').innerText"); assert who in s, s; time.sleep(.6); into(p)
    p.seed({'at': ['unheard', 0], 'done': {'spring': 1, 'tutti': 1, 'four': 1}, 'seen': {}, 'skip': {}}); p.act('unheard/0'); ask(p, 1); answer(p, '돌아오는 베이스'); meet(p, '파사칼리아', '바흐', '다음 문제'); ask(p, 2)
    p.again(); p.until("sil.c.step.id==='my'&&sil.st.mode==='pull'", 20, '지금까지 내 실'); assert not re.search('푸가의|바흐', p.js(SEEN)), p.js(SEEN); time.sleep(.9); p.tap('#act'); ask(p, 2); answer(p, ANS[1][1]); meet(p, '푸가', '바흐', '다음 문제'); ask(p, 3); assert p.js(CLEAN)
def opening(p):
    "학생: 제출한 뒤 다음 시간에 다시 열면 새 차시의 첫 활동은 그 문의 여는 글부터 나온다. 들어가 본 활동이면 문을 거치지 않고 하던 자리로 간다"
    for n, id, say in ((1, 'fill', '그 사이가'), (2, 'marks', '조금 전의 내가'), (3, 'spring', '〈봄〉')):
        rec = {'done': {f'send{n}': 1}, 'sent': {str(n): 1}}; s14.my(p, id, rec); p.until(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'", 12, f'{id}의 문'); time.sleep(.9); t = p.js(SEEN); assert say in t, t; drag(p); p.until(f"(sil.app&&sil.app.ch==='{id}')||{TWO}", 12, f'{id}로 들어감')
        s14.my(p, id, {**rec, 'seen': {id: 1}}); p.until(f"(sil.app&&sil.app.ch==='{id}')||{TWO}", 12, f'{id}로 바로'); assert say not in p.js(SEEN), p.js(SEEN)
def reopen(p): p.again(); p.until("sil.c.step.id==='my'&&sil.st.mode==='pull'", 20, '지금까지 내 실'); time.sleep(.9); p.tap('#act')
def unmet(p):
    "학생: 답을 고른 뒤 작곡가를 만나기 전에, 또는 작곡가가 말하는 동안 창을 닫거나 실로 돌아가도, 다시 들어가면 그 곡부터 이어져 작곡가를 만난다. 틀린 답만 고르고 닫으면 답을 알려 주지 않고 그 문제부터다. 다 만난 곡은 되풀이하지 않는다. 마지막 곡도 같다"
    back = lambda: reopen(p)
    p.enter({'at': ['unheard', 0], 'done': {'spring': 1, 'tutti': 1, 'four': 1}, 'seen': {}, 'skip': {}}); p.act('unheard/0')
    for i, (id, a, word, who) in enumerate(ANS):
        ask(p, i + 1); h = '알아들었어요'
        if i != 1: # 첫 곡과 마지막 곡은 틀린 답부터
            h = '이제 들렸어요'; miss(p); e = p.rec()['ear'][id]; assert not e['ok'], e; back(); ask(p, i + 1); assert not WHO.search(p.js(SEEN)); p.eq(p.rec()['ear'][id], e, f'{id}: 틀리고 닫았다 연 뒤의 답')
        answer(p, a, h=h); assert (p.rec()['ear'][id]['ok'] == 0) == (i != 1), p.rec()['ear']; e = p.rec()['ear']; back(); told(p, h); p.eq(p.rec()['ear'], e, f'{id}: 닫았다 연 뒤의 답')
        if not i: p.tap('#btPrev'); p.until("sil.c.step.id==='unheard'&&sil.st.mode==='pull'", 12); time.sleep(.9); drag(p); told(p, h)
        p.do('누구의 곡인지 보기'); p.until(TWO, 12); time.sleep(.5); back(); told(p, h); p.do('누구의 곡인지 보기'); p.until(TWO, 12); time.sleep(.6); p.tap('#tell button'); p.until(LAST, 9); time.sleep(.5); back(); told(p, h); p.eq(p.rec()['ear'], e, f'{id}: 말하는 동안 닫았다 연 뒤의 답')
        meet(p, word, who, '다음 문제' if i < 2 else '다음')
        if i < 2: ask(p, i + 2); back()
    p.until("!['unheard','my'].includes(sil.c.step.id)", 14); p.eq(p.js("sil.app.D.done.unheard"), 1, '마친 기록'); assert 'meet' not in p.rec()['found'], p.rec()['found']; p.again(); p.until("sil.c.step.id==='my'&&sil.st.mode==='pull'", 20); time.sleep(.9); p.tap('#act'); time.sleep(2.5); assert p.js("sil.c.step.id") != 'unheard', '다 만난 뒤에 또 돌아감'
    # 다 마친 뒤에 다시 해 보는 것은 이어 하기에 남기지 않아요
    p.act('unheard/0'); ask(p, 1); answer(p, ANS[0][1], h='이제 들렸어요'); assert 'meet' not in p.rec()['found'], p.rec()['found']; p.act('unheard/0'); ask(p, 1)
def last(p):
    "학생: 마지막 곡에서 틀린 답만 고르고 넘어간 뒤 닫았다 열면 첫 곡이 아니라 그 곡부터다. 앞에서 건너뛴 곡만 남았으면 그 곡만 하고 '했어요'가 된다"
    E = lambda *L: {f'un{i}': {'ok': 1, 'a': [0, 0, 2, 3][i], 'n': 1} for i in L}; base = {'at': ['unheard', 0], 'done': {'spring': 1, 'tutti': 1, 'four': 1}, 'seen': {}, 'skip': {}}; OUTSIDE = "!['unheard','my'].includes(sil.c.step.id)"
    p.enter({**base, 'ear': E(1, 2)}); p.act('unheard/0'); ask(p, 3); miss(p); jump(p); p.until(OUTSIDE, 14, '넘어감'); assert not p.rec()['done'].get('unheard'), '마친 것으로 적힘'; reopen(p); ask(p, 3); answer(p, ANS[2][1], h='이제 들렸어요'); meet(p, ANS[2][2], ANS[2][3], '다음'); p.until(OUTSIDE, 14); p.eq([p.rec()['done'].get('unheard'), 'meet' in p.rec()['found']], [1, False], '마지막 곡을 마친 기록')
    p.seed({**base, 'ear': E(2, 3), 'skip': {'unheard 0': 1}}); p.act('unheard/0'); ask(p, 1); answer(p, ANS[0][1]); meet(p, ANS[0][2], ANS[0][3], '다음'); p.until(OUTSIDE, 14); p.eq([p.rec()['done'].get('unheard'), 'meet' in p.rec()['found'], sorted(p.rec()['ear'])], [1, False, ['un1', 'un2', 'un3']], '건너뛴 곡을 마친 기록')
def story(p, first, to, sec=60):
    "이야기 장면의 걸음 first부터 단추로만 지나 다음 자리 to까지"
    p.js(f"sil.open('{first}')"); time.sleep(.8); t = time.time()
    while p.js('sil.c.step.id') != to and time.time() - t < sec:
        if p.js("sil.st.mode==='pull'||sil.st.mode==='wait'") and p.js("(()=>{const b=document.querySelector('#act');return b&&!b.hidden&&!b.disabled&&b.innerText.trim()!==''})()"): p.tap('#act')
        time.sleep(.5)
    p.eq(p.js('sil.c.step.id'), to, '다음 자리'); p.until("sil.st.mode==='pull'", 12); time.sleep(1.2)
def joins(p):
    "이야기 장면과 이어지는 곳: 장면 → 작곡가가 있는 문 → 활동, 작곡가가 물러난 뒤 → 장면의 첫 걸음, 장면 → 다음 문. 흔적이 없고 실이 이어지고 화면 오류가 없다"
    p.shots = p.shots or OUT; p.open('canon'); p.until('sil.all', 30)
    for first, id, name, who in (('d-thread', 'canon', '〈카논〉', '파헬벨'), ('w-gold', 'fugue', '〈푸가 사단조〉', '바흐')):
        story(p, first, id); s = p.say(); assert name in s and (who in s) == (id == 'fugue') and not p.js("document.body.classList.contains('telling')||(document.querySelector('#tell')||{innerText:''}).innerText.trim()"), s; p.shot(f'j-{id}-gate'); r = p.js("[sil.c.step.a,sil.c.step.b]"); p.eq(r[0], r[1], id); drag(p, up=False); p.shot(f'j-{id}-pull'); p.finger('up'); p.until(TWO, 9); s = p.js("document.querySelector('#tell .tale').innerText"); assert who in s, s; time.sleep(.7); p.shot(f'j-{id}-meet'); into(p); assert p.js(CLEAN)
    for id, to, hand in (('friend', 'w-first', 0), ('tutti', 'x-first', 1), ('unheard', 'a-first', 0)):
        p.js(f"sil.open('{id}',0)"); p.until(f"sil.lesson.ph==='act'&&sil.c.step.id==='{id}'", 15); time.sleep(.7); p.js(f"sil.app.D.done.{id}=1;sil.app.up.finish('done')")
        if hand: p.until(ONE, 12); time.sleep(.6); assert p.js("getComputedStyle(document.querySelector('#tip')).visibility") == 'hidden', '남은 안내 글'; p.shot(f'j-{id}-part'); p.tap('#tell button')
        if id == 'friend': # 사이에 배우는 글(S15)이 있어요. 읽고 지나가요
            p.until("sil.c.step.id==='point'&&sil.st.mode==='pull'", 20, 'point'); time.sleep(1.2); assert p.js(CLEAN) and min(p.js(INK)) > 180, p.js(INK); p.tap('#act'); p.until("document.body.classList.contains('reading')", 8, '배우는 글')
            while p.js("document.body.classList.contains('reading')&&sil.c.step.id==='point'"): p.tap('#read .next') if p.js("!!document.querySelector('#read.in .next')") else None; time.sleep(.8)
        p.until(f"sil.c.step.id==='{to}'&&sil.st.mode==='pull'", 20, to); time.sleep(1.2); p.shot(f'j-{to}'); assert p.js(CLEAN) and p.js("!sil.lesson.end&&!sil.lesson.ears&&!sil.lesson.face"), '작곡가의 흔적'; c = p.js(INK); assert min(c) > 180, ('장면의 글이 어두움', to, c); p.tap('#act'); p.until(f"sil.c.step.id!=='{to}'", 15, f'{to} 다음 걸음')
    for first, id in (('x-thread', 'four'), ('a-gold', 'send4')): story(p, first, id); p.shot(f'j-{id}-gate'); assert p.js(CLEAN); r = p.js("[sil.c.step.a,sil.c.step.b]"); p.eq(r[0], r[1], id); drag(p); p.until("sil.lesson.ph==='act'", 14)
    p.tap('#btSkip'); p.reading('ending'); p.until("sil.c.step.id==='v-first'&&sil.st.mode==='pull'", 20, '마지막 직조'); time.sleep(1.2); p.shot('j-v-first'); assert p.js(CLEAN) and p.js("!sil.lesson.end&&!sil.lesson.ears&&!sil.lesson.face"), '작곡가의 흔적'; c = p.js(INK); assert min(c) > 180, ('장면의 글이 어두움', c); p.tap('#act'); p.until("sil.c.step.id==='v-weave1'", 15, '첫 실 다음 걸음') # [S11] 제출, 배우는 글, 마지막 직조
    assert not p.errs, p.errs
def tug(p):
    "나올 때와 문제 사이에서 작곡가가 말하는 동안 실을 조금 끌었다 놓아도 멈추지 않고 단추로 이어진다. 크게 당기면 단추 없이 넘어간다(1차시는 s14.py)"
    def pull(n):
        q = p.js("[sil.hand.x,sil.hand.y]"); p.finger('down', *q)
        for i in range(1, n + 1): p.finger('move', q[0] + 22 * i, q[1] - 6 * i); time.sleep(.02)
        time.sleep(.3); p.finger('up'); time.sleep(.5)
    for id in ('canon', 'fugue', 'tutti'):
        for n in ((2, 15) if id == 'canon' else (2,)):
            p.act(f'{id}/0'); p.js(f"sil.app.D.done.{id}=1;sil.app.up.finish('done')"); p.until(ONE, 12); time.sleep(.7); pull(n)
            if n == 2: assert p.js(ONE), f'{id}: 조금 끌었는데 글이 넘어감'; p.tap('#tell button')
            p.until(f"sil.c.step.id!=='{id}'", 9, f'{id}: {"조금 끌었다 놓고 단추" if n == 2 else "크게 당기기"} 뒤의 다음 자리'); assert p.js(CLEAN), '흔적'
    p.act('unheard/0'); ask(p, 1); answer(p, ANS[0][1]); p.do('누구의 곡인지 보기'); p.until(TWO, 12); time.sleep(.7); pull(2); assert p.js(TWO), '두 문장이 넘어감'; p.tap('#tell button'); p.until(LAST, 9, '한 문장'); time.sleep(.7); pull(15); ask(p, 2); assert p.js(CLEAN), '흔적'
def late(p):
    "초상을 못 받거나 늦게 받아도 앞에 만난 작곡가의 얼굴이 새 작곡가의 글 옆에 나오지 않는다. 늦게 오면 그때 모인다"
    held = []; p.act('tutti/0'); p.js("sil.app.D.done.tutti=1;sil.app.up.finish('done')"); p.until(ONE, 12); time.sleep(1); a = lit(p); assert a > 28, a; p.shot('비발디'); p.tap('#tell button'); p.until("sil.c.step.id!=='tutti'", 14)
    p.g.route('**/p/bach.webp*', lambda r: r.abort()); p.js("sil.open('unheard',0)"); ask(p, 1); answer(p, ANS[0][1]); p.do('누구의 곡인지 보기'); p.until(TWO, 12); time.sleep(1.4); b = lit(p); p.shot('못 받음'); p.tap('#tell button'); p.until(LAST, 9); time.sleep(.6); p.tap('#tell button'); ask(p, 2)
    p.g.unroute('**/p/bach.webp*'); p.g.route('**/p/bach.webp*', lambda r: held.append(r)); answer(p, ANS[1][1]); p.do('누구의 곡인지 보기'); p.until(TWO, 12); time.sleep(1.4); c = lit(p); p.shot('늦음'); assert held, '초상을 부탁하지 않음'; held[0].continue_(); time.sleep(2.6); d = lit(p); p.shot('늦게 옴'); print(f'   밝기: 비발디 {a:.0f}, 못 받음 {b:.0f}, 늦음 {c:.0f}, 온 뒤 {d:.0f}'); assert b < 22 and c < 22 and d > 28, (a, b, c, d)
    p.errs[:] = [e for e in p.errs if 'ERR_FAILED' not in e] # 일부러 막은 초상
def lateflat(p): "같은 것을 3D 없이"; late(p)
def latelite(p): "같은 것을 가벼운 화면에서"; late(p)
def nogl(p): "3D 없이 다섯 곡을 만나고 처음 듣는 곡 셋을 끝까지"; doors(p); bye(p); five(p)
def webgl1(p): "WebGL2가 없는 기기에서"; doors(p); bye(p); five(p)
def touch(p): "손가락으로"; doors(p); five(p)
def key(p): "자판으로 처음 듣는 곡 셋"; five(p)
def calm(p): "움직임 줄이기에서"; doors(p); bye(p); five(p)
def memo(p):
    "수업 메모: 곡마다 작곡가 이야기가 있고, 디도에는 이탈리아 오페라의 네 음 이야기가 있다. 칠판에는 안 나온다"
    for id, words in (('dido', ('〈미친 척하는 여인〉', '네 음')), ('canon', ('작곡가',)), ('fugue', ('작곡가',)), ('spring', ('작곡가',)), ('unheard', ('작곡가', '1번', '2번', '3번'))):
        p.act(f'{id}/0'); p.tap('#btMemo'); time.sleep(.3); s = p.js("document.querySelector('#strip').innerText"); assert all(w in s for w in words), (id, s)
    p.act('dido/0'); s = p.js(SEEN); assert '미친 척' not in s and '이탈리아' not in s, s

NO2 = "{const H=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t==='webgl2'?null:H.call(this,t,...a)}}"
KIDS = {'wrong', 'skip', 'resume', 'opening', 'unmet', 'last'}; MODE = {'nogl': 'nogl', 'touch': 'touch', 'key': 'key', 'calm': 'calm', 'tug': 'touch', 'lateflat': 'nogl'}; INIT = {'webgl1': NO2, 'latelite': "try{sessionStorage.setItem('sil_lite','1')}catch(e){}"}
ALL = [secret, score, doors, bye, wrong, skip, over, away, home, resume, opening, unmet, last, whole, joins, tug, late, lateflat, latelite, nogl, webgl1, touch, key, calm, memo]
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); s14.KIDS, s14.MODE, s14.INIT = KIDS, MODE, INIT; a = sys.argv[1:]; j = int(a[a.index('--jobs') + 1]) if '--jobs' in a else 1; pick = [f for f in ALL if f.__name__ in a] or ALL
    with ThreadPoolExecutor(j) as ex: r = list(ex.map(s14.run, pick))
    print('모두 통과' if all(r) else f'실패 {r.count(False)}'); sys.exit(0 if all(r) else 1)
