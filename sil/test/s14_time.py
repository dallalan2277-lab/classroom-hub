"""[S14] 1차시의 두 곡에 들어갈 때와 나올 때 걸리는 시간을 진짜 화면에서 재요. 활동 안의 시간은 재지 않아요(고친 것이 없어서).

  python sil/test/s14_time.py [주소 …]     주소를 둘 주면(고치기 전, 고친 뒤) 견줘요. 먼저 serve.py를 켜 두기
화면이 움직이는 시간은 그대로 재고, 읽는 시간은 화면에 뜬 글자 수(빈칸 빼고)로 어림해요: 천천히 1분 200자, 보통 1분 430자. 물러난 뒤의 글도 단추를 누를 때까지 기다려서 읽는 시간에 넣어요. 뜨고 0.6초 안의 누름은 화면이 받지 않아서 그만큼 기다렸다 누르고 뺐어요.
"""
import os, sys, time
from playwright.sync_api import sync_playwright

from s14 import ONE, THEN, TWO, T, drag
size = lambda s: len(''.join(s.split()))
def one(p, id, new):
    p.open(id); p.until("sil.st.mode==='pull'"); time.sleep(.9); n = [size(p.js("document.querySelector('#say').innerText"))]; t = time.time(); drag(p)
    if new: p.until(TWO, 12); n.append(size(p.js("document.querySelector('#tell .tale').innerText"))); time.sleep(.6); p.tap('#tell button'); p.until(THEN, 9); n.append(size(p.js("document.querySelector('#tell .tale').innerText"))); time.sleep(.6); p.tap('#tell button')
    p.until("sil.lesson.ph==='act'", 15); a = time.time() - t - 1.2 * new; p.js(f"sil.app.D.done.{id}=1;sil.app.up.finish('done')"); t = time.time()
    if new: p.until(ONE, 12); n.append(size(p.js("document.querySelector('#tell .tale').innerText"))); time.sleep(.6); p.tap('#tell button')
    p.until(f"sil.c.step.id!=='{id}'&&sil.st.mode==='pull'", 20); return a, time.time() - t - .6 * new, n
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); tot = []
    for url in sys.argv[1:] or [os.environ.get('SIL_BASE', 'http://127.0.0.1:8781')]:
        sums = [0, 0]
        with sync_playwright() as play:
            p = T(play); p.url = url + '/sil/?teacher'; new = None
            for id in ('air', 'dido'):
                p.open(id); new = p.js("fetch('lesson/people.js',{method:'HEAD'}).then(r=>r.ok)"); a, b, n = one(p, id, new); r = [sum(n) / k * 60 for k in (200, 430)]; sums = [x + a + b + y for x, y in zip(sums, r)]
                print(f'{url} {id}: 들어갈 때 움직임 {a:.1f}초, 나올 때 움직임 {b:.1f}초, 글자 {n} → 천천히 {a + b + r[0]:.0f}초, 보통 {a + b + r[1]:.0f}초', flush=True)
            bad = [e for e in p.errs if '404' not in e]
            if bad: print('오류', bad)
            p.close()
        tot.append(sums); print(f'  두 곡 합: 천천히 {sums[0]:.0f}초, 보통 {sums[1]:.0f}초')
    if len(tot) == 2: print(f'늘어난 시간: 천천히 {tot[1][0] - tot[0][0]:.0f}초, 보통 {tot[1][1] - tot[0][1]:.0f}초')
