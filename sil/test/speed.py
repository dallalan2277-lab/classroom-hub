"""느린 기기에서 저절로 가벼워지는지 진짜 시계로 재요. 준비: pip install playwright, 크롬. 다른 무거운 일을 멈추고 돌리세요(1분쯤).

  python sil/test/speed.py                     그래픽 장치 없이(CPU로만) 그리는 기기. 장면마다 1초 간격으로 실의 수, 선명도, 한 장에 걸린 시간
  python sil/test/speed.py --slow 6            거기에 CPU까지 6배 느린 기기
  python sil/test/speed.py --gpu               이 PC의 그래픽 장치. 보통 기기는 가벼워지지 않아야 해요
  python sil/test/speed.py --hash enter,house  고른 걸음만

통과: 마지막에 한 장이 50ms 이하(1초 20장). '가장 가벼운 화면': 더 줄일 것이 없는 데까지 스스로 가벼워졌지만 50ms를 넘어요(1초 20장 기준은 test/perf_check.py가 봐요).
실패: 느린데도 가벼워지지 않았거나, --gpu에서 보통 기기가 가벼워졌거나, 화면 오류.
"""
import argparse, ctypes, os, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent))
from walk import ROOT, SOFT, checkout, serve

GAPS = '''() => { let last = 0; const G = window.__g = []; const f = (t) => { if (last) G.push(t - last); last = t; requestAnimationFrame(f); }; requestAnimationFrame(f); }'''
NOW = '''() => { const g = window.__g.splice(0).sort((a, b) => a - b); return [window.sil && sil.world ? sil.world.N : 0, window.sil ? +sil.q.toFixed(2) : 0, g.length ? Math.round(g[g.length >> 1]) : 0, g.length ? Math.round(g[g.length - 1]) : 0]; }'''


def load(sec=.4):
    """이 PC의 CPU가 지금 얼마나 바쁜지(%). 윈도에서만"""
    if os.name != 'nt':
        return 0
    def read():
        t = [ctypes.c_ulonglong() for _ in range(3)]
        ctypes.windll.kernel32.GetSystemTimes(*(ctypes.byref(x) for x in t))
        return [x.value for x in t]
    a = read()
    time.sleep(sec)
    idle, kernel, user = (y - x for x, y in zip(a, read()))
    return 100 * (1 - idle / max(1, kernel + user))


def quiet(wait):
    """다른 일이 멈출 때까지 기다려요. 못 기다렸으면 그때의 바쁜 정도를 돌려줘요"""
    end, n = time.time() + wait, 0
    while n < 3:
        x = load()
        n = n + 1 if x < 12 else 0
        if time.time() > end:
            return f'(다른 일로 CPU {x:.0f}% 바쁨)'
    return ''


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    A = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    A.add_argument('--hash', default='', help='적지 않으면 손짓이 있는 걸음 모두')
    A.add_argument('--slow', type=float, default=1)
    A.add_argument('--gpu', action='store_true')
    A.add_argument('--ref', default='')
    A.add_argument('--sec', type=int, default=6)
    A.add_argument('--size', default='1180x820')
    A.add_argument('--ratio', type=float, default=1)
    A.add_argument('--wait', type=float, default=20, help='다른 일이 멈추기를 기다릴 시간(초)')
    o = A.parse_args()
    server, base = serve(checkout(o.ref) if o.ref else ROOT)
    w, h = map(int, o.size.split('x'))
    good = True
    print('실의 수 / 선명도 / 한 장 ms(가운데 값, 가장 긴 것)')
    with sync_playwright() as play:
        b = play.chromium.launch(channel='chrome', args=['--mute-audio', *([] if o.gpu else SOFT)])
        names = o.hash.split(',')
        if not o.hash:
            p = b.new_page()
            p.goto(f'{base}/sil/?light=2&teacher&acts=0')
            p.wait_for_function("window.sil&&(sil.all||!('all' in sil))")  # 나누기 전의 판에는 all이 없어요
            names = p.evaluate('sil.U.filter((o)=>!o.auto||o.stay).map((o)=>o.id)')
            p.close()
        for name in names:
            c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=o.ratio)
            p, bad = c.new_page(), []
            p.on('pageerror', lambda e: bad.append(str(e)[:120]))
            p.on('console', lambda m: bad.append(m.text[:120]) if m.type == 'error' else None)
            if o.slow > 1:
                c.new_cdp_session(p).send('Emulation.setCPUThrottlingRate', {'rate': o.slow})
            p.add_init_script(f'({GAPS})()')
            noisy = quiet(o.wait)
            p.goto(f'{base}/sil/?teacher&acts=0#{name}')
            rows, t = [], time.time()
            for k in range(o.sec):
                p.wait_for_timeout(max(0, (t + k + 1 - time.time()) * 1000))
                rows.append(p.evaluate(NOW))
            n, q, m, _ = rows[-1]
            if not n or not p.evaluate('name=>{const o=sil.U[sil.st.i];return o.id===name||!!o.row&&o.row.id===name||sil.U.some((x)=>x.id===name)}', name):
                bad.append('3D로 그려지지 않았거나 그런 걸음이 없어요')
            ok = not bad and m > 0 and ([n, q] == [2800, min(2, o.ratio)] and m <= 50 if o.gpu else m <= 50 or n == 1000)
            good &= ok
            print(('통과' if m <= 50 else '가장 가벼운 화면') if ok else '실패', f'{name:8}', '  '.join(f'{n}/{q}/{m}({x})' for n, q, m, x in rows), bad or '', noisy, flush=True)
            c.close()
        b.close()
    server.shutdown()
    sys.exit(0 if good else 1)


if __name__ == '__main__':
    main()
