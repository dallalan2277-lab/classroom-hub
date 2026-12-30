"""[S14] 작곡가가 나타나는 토막이 느린 기기에서 얼마나 끊기는지 재요. 다른 무거운 일을 멈추고 돌리세요(1분쯤).

  python sil/test/s14_speed.py               그래픽 장치 없이(CPU로만) 그리는 기기
  python sil/test/s14_speed.py --slow 6      이 PC의 그래픽 장치에 CPU만 6배 느리게
  python sil/test/s14_speed.py --base 주소   고치기 전 판을 켜 둔 주소를 주면 같은 자리(문, 당기기, 번지기, 나오기)를 재요
숫자는 한 장에 걸린 시간(ms): 가운데 값(가장 긴 것). 기준은 1초 20장 = 50ms
"""
import argparse, os, sys, time
from playwright.sync_api import sync_playwright
from s3 import Pupil
from s14 import ONE, THEN, TWO
from speed import GAPS, quiet
def run(play, o, id):
    p = Pupil(play, o.base, '', 'mouse', (1180, 820), soft=o.slow == 1); p.url = o.base + '/sil/?teacher'; p.g.add_init_script(f'({GAPS})()'); out = []
    if o.slow > 1: p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': o.slow})
    def cut(name):
        g, n, q = p.js('[__g.splice(0),sil.world?sil.world.N:0,+sil.q.toFixed(2)]'); g = sorted(g); out.append(f'{name} {g[len(g) // 2]:.0f}({g[-1]:.0f})' if g else name + ' -'); return n, q
    p.open(id); new = p.js("fetch('lesson/people.js',{method:'HEAD'}).then(r=>r.ok)"); p.until("sil.st.mode==='pull'", 30); time.sleep(4); p.js('__g.splice(0)'); time.sleep(1.5); cut('문')
    q = p.js("({x:sil.hand.x,y:sil.hand.y,p:sil.path()})"); p.finger('down', q['x'], q['y'])
    for i in range(1, 26): p.finger('move', q['x'] + q['p']['dx'] * i / 25, q['y'] + q['p']['dy'] * i / 25); time.sleep(.06)
    cut('당기기'); time.sleep(1.2); cut('당긴 채'); p.finger('up')
    if new: p.until(TWO, 20); time.sleep(.3); cut('두 문장이 뜨는 동안'); time.sleep(2); cut('읽는 동안'); p.g.keyboard.press('Enter') if p.js("document.activeElement.closest('#tell')?1:0") else p.tap('#tell button'); p.until(THEN, 20); cut('물러나기'); time.sleep(2); cut('물음'); p.g.keyboard.press('Enter') if p.js("document.activeElement.closest('#tell')?1:0") else p.tap('#tell button')
    p.until("sil.lesson.ph==='act'", 30); cut('번지기'); time.sleep(1); p.js(f"__g.splice(0);sil.app.D.done.{id}=1;sil.app.up.finish('done')")
    if new: p.until(ONE, 20); time.sleep(.3); cut('나올 때 모이기'); time.sleep(2.5); cut('나올 때 읽기'); time.sleep(.3); p.tap('#tell button')
    p.until(f"sil.c.step.id!=='{id}'&&sil.st.mode==='pull'", 30); n, r = cut('나가기'); print(id, f'실 {n} 선명도 {r}:', ', '.join(out), p.errs and [e for e in p.errs if '404' not in e] or '', flush=True); p.b.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); a = argparse.ArgumentParser(); a.add_argument('--base', default=os.environ.get('SIL_BASE', 'http://127.0.0.1:8781')); a.add_argument('--slow', type=float, default=1); a.add_argument('--wait', type=float, default=15); a.add_argument('ids', nargs='*'); o = a.parse_args()
    print(quiet(o.wait) or '(PC가 조용함)')
    with sync_playwright() as play:
        for id in o.ids or ['air', 'dido']: run(play, o, id)
