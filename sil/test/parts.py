"""장면과 활동의 파일을 받는 차례(js/main.js의 '차례대로 받기')를 봐요. 주소로 뒤의 장면을 바로 열면 남은 파일을 한꺼번에 받기 시작하는데, 그래도 순서와 글이 그대로인지, 늦거나 못 받은 파일이 있어도 막히지 않는지.

  python sil/test/serve.py 8810, python test/mock_hub.py 8811 (먼저 켜 두기. 진짜 허브로는 보내지 않아요)
  SIL_BASE=http://localhost:8810 SIL_HUB=http://localhost:8811/ python sil/test/parts.py              모두(크롬은 한 번에 셋)
  ... python sil/test/parts.py late once          고른 것만
  ... python sil/test/parts.py time               한꺼번에 받기를 뺀 것과 번갈아 다섯 번씩, 첫 자리가 뜨는 때(느린 인터넷과 CPU 6배 느린 흉내). 견주는 데만 써요

  old가 붙은 것은 한꺼번에 받는 줄을 빼고 같은 일을 해요. 달라진 것이 있는지 견주려고요
"""
import re, statistics, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s3_fix import KID, T
from walk import SIL

LINE = re.compile(r"(?m)^if \(location\.hash\.length > 1\) for \(const r of parts\.flat\(\)\).*\n")
SIG = "JSON.stringify([sil.U.map(o=>o.id),sil.LIST.map(s=>s.name),sil.U.map(o=>o.part)])"
ROWS = "import('/sil/js/order.js').then(m=>m.ORDER.filter(r=>r.file).map(r=>r.id))"
FILES = ('lesson/1/gates.js', 'scenes/ropes.js', 'lesson/2/gates.js', 'scenes/dance.js', 'scenes/wind-maker.js', 'scenes/crossing.js', 'lesson/4/gates.js', 'scenes/alone.js', 'scenes/weaving.js')

def plain(p):
    "한꺼번에 받는 줄을 뺀 main.js로 바꿔요"
    raw = (SIL / 'js/main.js').read_text('utf8'); t, n = LINE.subn('', raw); assert n == 1, 'main.js에서 그 줄을 찾지 못함'
    p.g.route('**/js/main.js', lambda r: r.fulfill(body=t, content_type='text/javascript; charset=utf-8'))
def go(p, h='', free=None, wait=2.5):
    "주소로 열고, 붙잡아 둔 파일이 있으면 조금 뒤에 놓아줘요"
    p.g.goto('about:blank'); p.g.goto(p.url + ('#' + h if h else ''))
    if free is not None: time.sleep(wait); free()
    p.until('window.sil&&sil.all', 40, '다 받기')
def sig(p): go(p); return p.js(SIG)
def here(p): return p.js("[sil.c.step.row.id,sil.c.step.id,document.querySelector('#say').innerText.replace(/\\s+/g,' ').slice(0,70)]")

def order(p):
    "어느 자리를 주소로 열어도 그 자리가 뜨고, 걸음과 모양의 순서가 처음부터 연 것과 글자 하나 다르지 않다"
    base = sig(p); bad = []; rows = p.js(ROWS)
    for h in (*rows, 'house', 'r-stage', 'w-end', 'x-two', 'a-solo', 'fugue/2', 'send4/0'):
        go(p, h); time.sleep(.5); a = here(p); id = h.split('/')[0]
        if p.js(SIG) != base or id not in a[:2]: bad.append((h, a))
    print('     연 자리', len(rows) + 7); assert not bad, bad
def late(p):
    "파일 하나가 2.5초 늦어도 순서가 그대로이고 열려던 자리가 뜬다. 모두 거꾸로 와도 같다"
    base = sig(p); bad = []
    for f in FILES:
        kept, n = [], []; p.g.route(re.compile(re.escape(f)), lambda r: (n.append(1), kept.append(r) if kept is not None else r.continue_())) # 놓아준 뒤에 온 것은 그냥 보내요
        def free(): nonlocal kept; k, kept = kept, None; [r.continue_() for r in k]
        go(p, 'alone', free); p.g.unroute_all(); p.old and plain(p)
        if not n or p.js(SIG) != base or here(p)[1] != 'a-first': bad.append((f, len(n), here(p)))
    if not p.old: # 줄이 없으면 하나씩 받으니 거꾸로 오게 할 수 없어요
        kept = []; p.g.route(re.compile(r'scenes/[a-z-]+\.js|lesson/\d/gates\.js'), lambda r: kept.append(r)); go(p, 'alone', lambda: back(p, kept)); p.g.unroute_all()
        if p.js(SIG) != base or here(p)[1] != 'a-first': bad.append(('거꾸로', len(kept), here(p)))
    assert not bad, bad
def back(p, kept):
    t = time.time()
    while time.time() - t < 25 and not p.js('!!(window.sil&&sil.all)'):
        while kept: kept.pop().continue_(); p.g.wait_for_timeout(60)
        p.g.wait_for_timeout(100)
def once(p):
    "파일 하나를 처음 한 번 못 받아도 다시 받아서 순서가 그대로다"
    base = sig(p); bad = []
    for f in FILES:
        n = []; p.g.route(re.compile(re.escape(f)), lambda r: (n.append(1), r.abort() if len(n) == 1 else r.continue_())); go(p, 'alone'); p.g.unroute_all(); p.old and plain(p)
        if len(n) < 2 or p.js(SIG) != base or here(p)[1] != 'a-first': bad.append((f, len(n), here(p)))
    assert not bad and not p.errs, (bad, p.errs)
def never(p):
    "끝내 못 받는 파일은 그 장면만 빠지고 나머지는 순서대로 이어진다. 열려던 장면을 못 받으면 처음부터 시작한다"
    go(p); ids = p.js('[...new Set(sil.U.map(o=>o.row.id))]'); bad = []
    for f, gone in (('scenes/dance.js', ['dance']), ('scenes/crossing.js', ['crossing']), ('scenes/alone.js', ['alone']), ('scenes/alone-stage.js', ['alone']), ('scenes/weaving-stage.js', ['weaving']), ('lesson/2/gates.js', ['fill', 'seam', 'canon', 'send2'])):
        p.errs.clear(); p.g.route(re.compile(re.escape(f)), lambda r: r.abort()); go(p, 'alone'); p.g.unroute_all(); p.old and plain(p); time.sleep(.4)
        got, a, told = p.js('[...new Set(sil.U.map(o=>o.row.id))]'), here(p), [e for e in p.errs if '건너뛰어요' in e]; want = ids[0] if 'alone' in gone else 'alone'
        if got != [i for i in ids if i not in gone] or a[0] != want or len(told) != len(gone) or len(p.errs) != len(told): bad.append((f, a, p.errs, [i for i in ids if i not in got]))
        print('     못 받음', f, '→', a[0], a[1], '| 알림', len(told))
    p.errs.clear(); assert not bad, bad
def resume(p):
    "주소 없이 다시 열면(이어하기) 하던 자리에 서고, 뒤 차시의 자리도 그대로 찾아간다"
    seen = []
    for at, done in ((['air', 1], ['when']), (['canon', 0], ['when', 'air', 'bass', 'ropes', 'dido', 'heart', 'ear1', 'send1', 'fill', 'seam']), (['fugue', 1], ['marks', 'mine', 'friend', 'wind-maker']), (['unheard', 0], ['spring', 'tutti', 'crossing', 'four'])):
        p.enter({'at': at, 'done': {k: 1 for k in done}, 'seen': {k: 2 for k in (*done, at[0])}, 'ear': {}}) if not seen else p.seed({'at': at, 'done': {k: 1 for k in done}, 'seen': {k: 2 for k in (*done, at[0])}, 'ear': {}})
        time.sleep(.6); a = here(p); seen.append(a); print('     기록', at, '→', a[1], '|', a[2]); assert a[0] == at[0], (at, a)
def jump(p):
    "받는 동안 다른 자리를 고르면 나중에 고른 곳으로 간다. 주소를 바꿔도 같다"
    base = sig(p); kept = []; p.g.route(re.compile(r'lesson/4/gates\.js'), lambda r: kept.append(r)); p.g.goto('about:blank'); p.g.goto(p.url + '#crossing'); time.sleep(1.5)
    [r.continue_() for r in kept]; p.g.unroute_all(); p.old and plain(p); p.until("window.sil&&sil.c.step.id==='x-first'", 30, '처음 연 곳'); p.js("location.hash='wind-maker'"); p.until("sil.c.step.id==='w-first'", 15, '바꾼 주소'); p.js("void sil.open('dido')"); p.until("sil.c.step.id==='dido'", 15, '고른 자리'); p.until('sil.all', 30); p.eq(p.js(SIG), base, '순서')

ALL = {n: f for f in (order, late, once, never, resume, jump) for n in (f.__name__, f.__name__ + '-old')}
def run(k):
    f, t = ALL[k], time.time()
    with sync_playwright() as play:
        p = T(play, **(KID if f is resume else {})); p.old = k.endswith('-old'); p.old and plain(p)
        try: f(p); e = [x for x in p.errs if 'ontext' not in x]; return f'{"통과" if not e else "오류"} {k}: {f.__doc__} {e or ""} ({time.time() - t:.0f}초)'
        except Exception as e: return f'실패 {k}: {f.__doc__} ({time.time() - t:.0f}초)\n     {str(e)[:1500]} {p.errs[:3]}'
        finally: p.close()
def timing(at=('air', 'fill', 'wind-maker', 'crossing', 'alone'), laps=5):
    with sync_playwright() as play:
        R = {}
        for lap in range(laps):
            for old in (lap % 2 == 0, lap % 2 != 0):
                for h in at:
                    p = T(play); p.old = old; old and plain(p); p.cdp.send('Network.enable'); p.cdp.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 60, 'downloadThroughput': 1e6, 'uploadThroughput': 5e5}); p.cdp.send('Emulation.setCPUThrottlingRate', {'rate': 6})
                    p.g.goto(p.url + '#' + h); p.g.wait_for_function(f"window.sil&&sil.c.step.row.id==='{h}'&&(window.__t=window.__t||performance.now())", timeout=60000); R.setdefault((h, old), []).append(p.js('__t') / 1000); p.close()
        for h in at: a, b = R[h, True], R[h, False]; print(f'{h:12} 전 {statistics.median(a):.1f}초 ({min(a):.1f}~{max(a):.1f}) → 뒤 {statistics.median(b):.1f}초 ({min(b):.1f}~{max(b):.1f})')
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); a = sys.argv[1:]
    if a == ['time']: timing(); sys.exit()
    with ThreadPoolExecutor(3) as ex: R = list(ex.map(run, a or ALL))
    print('\n'.join(R)); sys.exit(any(not r.startswith('통과') for r in R))
