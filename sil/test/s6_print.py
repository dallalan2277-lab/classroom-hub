"""[S6] 학생이 미는 그림판 두 장(1645년 판화를 오린 것)이 여러 처지에서 서 있는지, 못 받으면 실로 짠 배가 대신 서는지 진짜 크롬에서 봐요.

  SIL_BASE=http://localhost:8788 SIL_HUB=http://localhost:8789/ python sil/test/s6_print.py            모두
  ... python sil/test/s6_print.py plain,blocked                                                        고른 것만
오른쪽 탑이 서는 네모에서 밝은 점의 몫을 세요: 종이면 거의 다 밝고, 실이면 사이사이가 어두워요
"""
import io, sys, time
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from playwright.sync_api import sync_playwright
from s3_fix import T, WAKE
from s6 import at, drag, now, past
from s3_mem import LIVE

BOX = (1015, 400, 1075, 590)
def lit(p):
    "탑 자리에서 밝은 점의 몫(0~1)"
    im = Image.open(io.BytesIO(p.g.screenshot())).convert('L').resize(p.size).crop(BOX); h = im.histogram(); return sum(h[48:]) / sum(h)
SAY = "document.querySelector('#say').innerText"
def paper(p, what, t=6):
    end = time.time() + t
    while (k := lit(p)) < .6 and time.time() < end: time.sleep(.3)
    assert k >= .6, f'{what}: 종이가 서 있지 않음 {k:.2f}'; g = p.js('sil.world.gl.getError()'); assert g == 0, f'{what}: getError {g}'; return k
def look(q):
    def f(p): p.url += q; at(p, 'r-push2'); k = paper(p, q or '보통'); drag(p, 1); past(p, 'r-push2'); assert now(p) == 'r-lift', now(p); print(f'     {q or "보통"}: 밝은 점 {k:.2f}, 실 {p.js("sil.world.N")}', flush=True)
    return f
plain = look(''); plain.__doc__ = '보통 화면에서 판화 그림판이 서고, 왼쪽도 밀면 다음으로 간다'
gl1 = look(''); gl1.__doc__ = 'WebGL1만 되는 기기에서도 같다'
light1 = look('&light=1'); light1.__doc__ = '실이 1700가닥인 화면에서도 같다'
light2 = look('&light=2'); light2.__doc__ = '가장 가벼운 화면(1000가닥, 그림자 없음)에서도 같다'
calm = look(''); calm.__doc__ = '움직임 줄이기에서도 같다'
def blocked(p):
    "판화를 못 받으면 실로 짠 배가 서 있고, 글도 판화라고 하지 않으며, 장면을 끝까지 지나간다"
    p.g.route('**/wings.webp', lambda r: r.abort()); at(p, 'r-push'); drag(p, 1); past(p, 'r-push'); p.until("sil.st.mode==='pull'"); time.sleep(.8); k = lit(p); assert k < .6, f'종이가 있음 {k:.2f}'; assert k > .05, f'아무것도 없음 {k:.2f}'; t = p.js(SAY); assert '그림판 한 장이' in t and '판화' not in t, t
    drag(p, 1); past(p, 'r-push2'); print(f'     실로 짠 배: 밝은 점 {k:.2f}', flush=True); p.errs[:] = [e for e in p.errs if 'wings' not in e and 'ERR_FAILED' not in e]
def late(p):
    "판화가 늦게 와도(3초쯤) 먼저 실로 서 있다가 종이로 바뀌고, 글도 그때 판화 이야기로 바뀐다"
    got = []; p.g.route('**/wings.webp', got.append); at(p, 'r-push2', .2); p.g.wait_for_timeout(2500); t = p.js(SAY); assert got and '그림판 한 장이' in t and '판화' not in t, t; k = lit(p); assert k < .6, f'벌써 종이가 있음 {k:.2f}'; [r.continue_() for r in got]; paper(p, '늦게 온 판화', 12); time.sleep(.6); t = p.js(SAY); assert '옛 판화' in t, t
def blink(p):
    "그림 장치가 끊겼다 돌아와도 종이가 다시 선다"
    at(p, 'r-push2'); paper(p, '끊기기 전'); p.blink(); paper(p, '돌아온 뒤')
def back(p):
    "장면을 여러 번 드나들어도 종이가 다시 서고, 그림 장치에 쌓이는 것이 없다"
    at(p, 'r-push2'); paper(p, '처음'); seen = []
    for i in range(4):
        p.js("sil.go(sil.U.findIndex(o=>o.id==='dido'),true)"); time.sleep(1.2); p.js("sil.go(sil.U.findIndex(o=>o.id==='r-push2'),true)"); time.sleep(1); paper(p, f'{i + 1}번 드나든 뒤'); seen.append(p.js('JSON.stringify(__n)'))
    print('     ', seen[0], '→', seen[-1], flush=True); assert seen[1] == seen[-1], seen
ALL = {f: (f, {}) for f in ('plain', 'light1', 'light2', 'blocked', 'late')} | {'blink': ('blink', {'init': WAKE})} | {'gl1': ('gl1', {'mode': 'gl1'}), 'calm': ('calm', {'mode': 'calm'}), 'back': ('back', {'init': LIVE})}
def go(name):
    f, kw = ALL[name]; f = globals()[f]
    with sync_playwright() as play:
        p = T(play, **kw); t = time.time()
        try: f(p); assert not p.errs, p.errs[:3]; print(f'통과 {name}: {f.__doc__}  ({time.time() - t:.0f}초)', flush=True); return 0
        except Exception as e: print(f'실패 {name}: {f.__doc__}\n     {str(e)[:400]}', flush=True); return 1
        finally: p.close()
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); names = sys.argv[1].split(',') if len(sys.argv) > 1 else list(ALL)
    with ThreadPoolExecutor(2) as ex: sys.exit(1 if sum(ex.map(go, names)) else 0)
