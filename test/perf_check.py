"""수업 화면 성능 재기. 기준은 docs/PERFORMANCE_GUIDE.md.

  python test/perf_check.py baroque dance-class#waltz        (폴더 이름, 필요하면 #장)

저장소를 이 컴퓨터 안에서만 열고 교사 모드로 재며, 허브로 가는 신호는 막습니다.
준비: pip install playwright, 크롬. 한 화면에 20초쯤 걸립니다. 다른 무거운 일을 멈추고 한 번에 하나씩 돌리세요.
첫 화면은 CPU 6배 느림·8Mbps·태블릿 크기, '그래픽 없음'은 3D 장치 없이 CPU로만 그리는 상태입니다.
"""
import functools
import http.server
import re
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SOFT = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
LIMIT = {'첫 화면 ms': 4000, '우리 파일 KB': 2500, '펼친 사진 MB': 100, '60Hz 어림 대기 %': 25, '메모리 늘어남 MB': 3}
WATCH = '''window.__lcp=0;new PerformanceObserver(l=>{for(const e of l.getEntries())__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})'''
FPS = '''()=>new Promise(r=>{let n=0,s=0;const f=t=>{if(!s)s=t;else n++;t-s<2500?requestAnimationFrame(f):r(n/(t-s)*1000)};requestAnimationFrame(f)})'''
PHOTO = '''()=>[...document.images].reduce((a,i)=>a+i.naturalWidth*i.naturalHeight*4,0)/1048576'''
LINKS = '''()=>[...new Set([...document.querySelectorAll('a[href^="#"],[data-go]')].map(e=>e.getAttribute('href')||'#'+e.dataset.go))].filter(h=>h.length>1&&!/[?]|^#view$/.test(h)).slice(0,20)'''


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def metrics(cdp):
    return {m['name']: m['value'] for m in cdp.send('Performance.getMetrics')['metrics']}


def heap(cdp):
    cdp.send('HeapProfiler.collectGarbage')
    return metrics(cdp)['JSHeapUsedSize'] / 1048576


def open_page(browser, url, ratio):
    context = browser.new_context(viewport={'width': 1180, 'height': 820}, device_scale_factor=ratio)
    context.route(re.compile(r'script\.google(usercontent)?\.com'), lambda r: r.abort())
    context.add_init_script(WATCH)
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)[:120]))
    cdp = context.new_cdp_session(page)
    cdp.send('Network.enable')
    cdp.send('Performance.enable')
    return context, page, cdp, errors


def check(play, base, target):
    folder, _, chapter = target.partition('#')
    url = f'{base}/{folder.strip("/")}/?teacher' + (f'#{chapter}' if chapter else '')
    out = {}

    browser = play.chromium.launch(channel='chrome', args=['--mute-audio'])
    context, page, cdp, errors = open_page(browser, url, 2)
    own, size = set(), [0]
    cdp.on('Network.responseReceived', lambda e: own.add(e['requestId']) if e['response']['url'].startswith(base) else None)
    cdp.on('Network.loadingFinished', lambda e: size.__setitem__(0, size[0] + (e['encodedDataLength'] if e['requestId'] in own else 0)))
    cdp.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 60, 'downloadThroughput': 1e6, 'uploadThroughput': 5e5})
    cdp.send('Emulation.setCPUThrottlingRate', {'rate': 6})
    page.goto(url, timeout=60000)
    page.wait_for_timeout(4000)
    out['첫 화면 ms'] = page.evaluate('__lcp')
    out['우리 파일 KB'] = size[0] / 1024
    out['펼친 사진 MB'] = page.evaluate(PHOTO)
    before = metrics(cdp)
    fps = page.evaluate(FPS)
    after = metrics(cdp)
    busy = (after['TaskDuration'] - before['TaskDuration']) / (after['Timestamp'] - before['Timestamp']) * 100
    out['60Hz 어림 대기 %'] = busy * min(1, 60 / max(fps, 1))
    cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1})
    links = page.evaluate(LINKS)
    if len(links) > 1:
        seen = []
        for _ in range(3):
            for link in links + links[:1]:
                page.evaluate('h=>{location.hash=h}', link)
                page.wait_for_timeout(120)
            seen.append(heap(cdp))
        out['메모리 늘어남 MB'] = seen[-1] - seen[0]
    context.close()
    browser.close()

    browser = play.chromium.launch(channel='chrome', args=['--mute-audio', *SOFT])
    context, page, cdp, more = open_page(browser, url, 1)
    page.goto(url, timeout=60000)
    page.wait_for_timeout(5000)   # 느린 기기로 알아채고 스스로 가벼워질 시간
    out['그래픽 없음 프레임'] = page.evaluate(FPS)
    context.close()
    browser.close()

    print(f'\n{target}')
    for name, value in out.items():
        bad = value < 20 if name == '그래픽 없음 프레임' else value > LIMIT[name]
        print(f'  {"살펴보기" if bad else "괜찮음  "} {name}: {value:.1f}')
    if '메모리 늘어남 MB' not in out:
        print('  미확인   메모리: 주소(#)로 장을 옮기지 않는 화면이라 따로 확인해야 해요')
    print('  화면 오류:', (errors + more)[:3] or '없음')


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    if len(sys.argv) < 2:
        print(__doc__)
        return
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as play:
        for target in sys.argv[1:]:
            check(play, f'http://127.0.0.1:{server.server_port}', target)
    server.shutdown()


if __name__ == '__main__':
    main()
