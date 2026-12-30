"""[S6] 큰 단추를 오래 누르다 떼면 앞 장면으로 되돌아가던 것. 모든 당기기 걸음(프롤로그, 활동의 문, 무대를 바꾸는 줄)을 진짜 크롬에서 손가락으로 해 봐요.

누르던 큰 단추가 사라지면 그 자리로 '이전 장면'이 옮겨 와, 떼던 손가락이 그것을 누른 것이 됐어요(main.js의 back click).

  SIL_BASE=http://localhost:8788 SIL_HUB=http://localhost:8789/ python sil/test/s6_hold.py            모두
  ... python sil/test/s6_hold.py --ids house,r-stage --ms 1300,1700 --size 1180x820
  ... python sil/test/s6_hold.py --old 5636664                                                         그 커밋의 main.js로(고치기 전의 흠이 다시 보이는지)
"""
import argparse, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3_fix import KID, T, press

def ready(p, id): p.g.goto('about:blank'); p.open(id); p.until(f"sil.all&&sil.c.step.id==='{id}'&&sil.st.mode==='pull'"); time.sleep(.5)
def one(p, id, ms):
    "되돌아갔으면 어디로 갔는지, 아니면 빈 글"
    ready(p, id); i = p.js('sil.st.i'); act = p.js('!!sil.c.step.act'); press(p, ms); time.sleep(1.3)
    if act: p.meet(id); p.until("sil.lesson.ph==='act'", 9, f'{id} 들어가기'); time.sleep(.3); k = p.js('sil.app.st'); return '' if p.js('sil.c.step.id') == id and k == 0 else f'{id} {ms}ms → {p.js("sil.c.step.id")}/{k}'
    return '' if p.js('sil.st.i') >= i else f'{id} {ms}ms → {p.js("sil.c.step.id")}'
def still(p):
    "자판과 화면 읽기 프로그램(손가락 누름이 없는 click), 손가락, 마우스로는 '이전 장면'이 그대로 눌린다. 화면을 만진 바로 뒤에도 그렇다"
    bad = []
    for how in ('자판', 'click만', '만진 뒤 click만', '손가락', '마우스'):
        ready(p, 'house'); i = p.js('sil.st.i')
        if how == '자판': p.g.locator('#back').focus(); p.g.keyboard.press('Enter')
        elif how == '손가락': p.tap('#back')
        elif how == '마우스': p.g.locator('#back').click()
        else:
            if '만진' in how: p.finger('down', p.size[0] * .5, p.size[1] * .2); p.finger('up'); time.sleep(.6)
            p.js("document.querySelector('#back').dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1}))")
        time.sleep(.5); p.js('sil.st.i') < i or bad.append(how)
    return bad
def job(a):
    ids, ms, size, old = a; out = []
    with sync_playwright() as play:
        p = T(play, mode='touch', size=size, kid=1)
        try:
            if old: p.g.route('**/sil/js/main.js*', lambda r: r.fulfill(body=old, content_type='text/javascript'))
            p.enter({'at': ['air', 0], 'done': {}, 'seen': {}})
            if ids is None: return [f'이전 장면이 안 눌림: {x}' for x in still(p)], 5, p.errs
            for id in ids:
                for m in ms: out.append(one(p, id, m))
        except Exception as e: out.append(f'실패: {str(e)[:300]}')
        finally: p.close()
        return [x for x in out if x], len(out), p.errs
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); a = argparse.ArgumentParser(); a.add_argument('--ids', default=''); a.add_argument('--ms', default='1300,1700'); a.add_argument('--size', default='1180x820,390x844'); a.add_argument('--old'); o = a.parse_args(); t = time.time(); bad = 0
    with sync_playwright() as play:
        p = T(play, mode='touch'); p.open(); p.until('sil.all'); ids = o.ids.split(',') if o.ids else p.js("sil.U.filter(o=>(o.act||o.hand&&!o.stay)&&!o.auto&&o.id!=='my').map(o=>o.id)"); p.close()
    ms = [int(x) for x in o.ms.split(',')]; print('걸음', len(ids), ' '.join(ids), flush=True)
    old = subprocess.run(['git', 'show', f'{o.old}:sil/js/main.js'], capture_output=True, check=True).stdout.decode('utf-8') if o.old else ''; jobs = [(ids[k::3], ms, tuple(map(int, s.split('x'))), old) for s in o.size.split(',') for k in range(3) if ids[k::3]] + [(None, ms, (1180, 820), old)]
    with ThreadPoolExecutor(4) as pool:
        for (i, _, s, _k), (b, n, e) in zip(jobs, pool.map(job, jobs)): bad += len(b) + len(e); print(f'{"통과" if not b and not e else "실패"} {s[0]}x{s[1]} {n - len(b)}/{n} {b or ""} {e or ""}', flush=True)
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
