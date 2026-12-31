"""[S14] 작곡가를 만나는 곡에 들어갈 때와 나올 때 걸리는 시간을 진짜 화면에서 재요. 활동 안의 시간은 재지 않아요(고친 것이 없어서).

  python sil/test/s14_time.py [--lesson 1,2,3,4] [주소 …]     주소를 둘 주면(고치기 전, 고친 뒤) 견줘요. 먼저 serve.py를 켜 두기
화면이 움직이는 시간은 그대로 재고, 읽는 시간은 화면에 뜬 글자 수(빈칸 빼고)로 어림해요: 천천히 1분 200자, 보통 1분 430자. 물러난 뒤의 글도 단추를 누를 때까지 기다려서 읽는 시간에 넣어요. 뜨고 0.6초 안의 누름은 화면이 받지 않아서 그만큼 기다렸다 누르고 뺐어요.
처음 듣는 곡 셋은 답을 고른 뒤의 글부터 다음 문제가 뜰 때까지를 재요. 듣고 고르는 시간은 전과 같아서 넣지 않아요.
"""
import os, sys, time
from playwright.sync_api import sync_playwright

from s14 import T, drag
LESSON = {1: ['air', 'dido'], 2: ['canon'], 3: ['fugue'], 4: ['spring', 'tutti', 'unheard']}
OPEN = "(()=>{const e=document.querySelector('#tell'),b=e&&e.querySelector('button'),t=e&&e.querySelector('.tale');return e&&!e.hidden&&!b.hidden&&!t.className.includes('off')&&t.children.length?t.innerText:''})()"
size = lambda s: len(''.join(s.split()))
def leg(p, end, n):
    "end가 될 때까지 뜨는 글마다 글자를 세고 단추를 눌러요. 화면이 움직인 시간만 돌려줘요"
    t, off, last = time.time(), 0, ''
    while not p.js(end):
        assert time.time() - t < 60, p.where(); s = p.js(OPEN)
        if s and s != last: last = s; n.append(size(s)); time.sleep(.62); off += .62; p.tap('#tell button')
        time.sleep(.03)
    return time.time() - t - off
def one(p, id):
    p.open(id); p.until("sil.st.mode==='pull'"); time.sleep(.9); n = [size(p.say())]; t = time.time(); drag(p); a = time.time() - t + leg(p, "sil.lesson.ph==='act'", n); b = 0
    if id == 'unheard': # 문제와 문제 사이
        for i, x in enumerate(('돌아오는 베이스', '다른 목소리', '모두')):
            p.until(f"document.querySelector('#lsay').innerText.includes('{i + 1}번째')&&sil.lesson.ph==='act'", 12); time.sleep(.5); p.opt('듣기'); p.until("(()=>{const b=document.querySelector('#play .opt[data-i]');return b&&!b.disabled})()", 45); p.g.locator('#play .opt[data-i]', has_text=x).first.click(); p.h2('알아들었어요'); n.append(size(p.js("document.querySelector('#lsay').innerText"))); time.sleep(.5); p.tap('#btDo'); b += leg(p, f"sil.lesson.ph==='act'&&document.querySelector('#lsay').innerText.includes('{i + 2}번째')" if i < 2 else "sil.c.step.id!=='unheard'&&sil.st.mode==='pull'", n)
        return a, b, n
    p.js(f"sil.app.D.done.{id}=1;sil.app.up.finish('done')"); return a, leg(p, f"sil.c.step.id!=='{id}'&&sil.st.mode==='pull'", n), n
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); a = sys.argv[1:]; L = [1, 2, 3, 4]; tot = []
    if '--lesson' in a: i = a.index('--lesson'); L = [int(x) for x in a[i + 1].split(',')]; del a[i:i + 2]
    for url in a or [os.environ.get('SIL_BASE', 'http://127.0.0.1:8781')]:
        tot.append({})
        with sync_playwright() as play:
            p = T(play); p.url = url + '/sil/?teacher'
            for le in L:
                s = [0, 0]
                for id in LESSON[le]:
                    x, y, n = one(p, id); r = [sum(n) / k * 60 for k in (200, 430)]; s = [v + x + y + z for v, z in zip(s, r)]; print(f'{url} {id}: 들어갈 때 움직임 {x:.1f}초, 나올 때(문제 사이) 움직임 {y:.1f}초, 글자 {n} → 천천히 {x + y + r[0]:.0f}초, 보통 {x + y + r[1]:.0f}초', flush=True)
                tot[-1][le] = s; print(f'  {le}차시: 천천히 {s[0]:.0f}초, 보통 {s[1]:.0f}초', flush=True)
            if p.errs: print('오류', p.errs)
            p.close()
    if len(tot) == 2:
        for le in L: print(f'{le}차시에 늘어난 시간: 천천히 {tot[1][le][0] - tot[0][le][0]:.0f}초, 보통 {tot[1][le][1] - tot[0][le][1]:.0f}초')
