"""[S5] 3, 4차시의 진짜 유튜브 영상 둘(바흐 푸가 사단조, 비발디 봄)이 열려서 흘러가는지, 영상이 안 흐를 때 화면 소리로 이어지는지 봐요. 인터넷이 있어야 하고 1분쯤 걸려요.

  python sil/test/serve.py 8810 · python test/mock_hub.py 8811
  python sil/test/s5_video.py --out 결과폴더
집이나 교무실 인터넷에서의 결과예요. 학교망에서 유튜브가 열리는지는 알 수 없어요. 시험이 여는 크롬에는 유튜브가 영상의 앞 60초쯤만 보내 줘서(2026-12-31 확인), 봄의 돌아오는 자리(66초부터)는 여기서 흐르지 않아요.
그때는 '영상 없이 듣기'로 이어지는지만 봐요. 봄 영상이 정말 흐르는지는 보통 브라우저로 ?teacher#tutti/1을 열어 눈으로 봐야 해요.
"""
import argparse, json, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
from s5 import BASE, HUB, Pupil3

def one(out, size, act, n):
    bad = []; say = lambda ok, s: (print(f"  {'통과' if ok else '실패' if ok is False else '살핌'}  [{size[0]}x{size[1]} {act}] {s}", flush=True), ok is not False or bad.append(s)); id, k = act.split('/')
    with sync_playwright() as play:
        p = Pupil3(play, BASE, HUB, 'touch', size, num=(3, 9, 11 + n), name='영상')
        def shot(x): p.g.screenshot(path=str(out / f'{act.replace("/", "-")}-{size[0]}-{x}.png'))
        try:
            p.open(); p.login(); p.js(f"sil.open('{id}',{k})"); p.until(f"sil.lesson.ph==='act'&&sil.app&&sil.app.ch==='{id}'&&sil.app.st==={k}", 30, '들어가기'); time.sleep(1.5)
            p.opt('처음부터' if id == 'fugue' else '1번 듣기'); t = time.time()
            try: p.until("sil.app.clip&&sil.app.clip.pos!=null", 28, '영상이 흐름'); flow = True
            except AssertionError: flow = False
            if flow:
                say(True, f'영상이 {time.time() - t:.0f}초 만에 흐름'); time.sleep(.6); a = p.js('sil.app.clip.pos'); time.sleep(2); b = p.js('sil.app.clip.pos'); say(b is not None and 1 < b - a < 3.4, f'시각이 흘러감 ({a} → {b})'); shot('video')
                hid = p.js("[...document.querySelectorAll('#play button')].filter(b=>b.offsetParent).filter(b=>{const r=b.getBoundingClientRect();return [[.15,.5],[.5,.5],[.85,.5]].some(([x,y])=>{const e=document.elementFromPoint(r.x+r.width*x,r.y+r.height*y);return !e||!b.contains(e)})}).map(b=>b.innerText)"); say(not hid, f'영상이 단추를 가리지 않음 {hid or ""}')
                if id == 'fugue': p.tap('#play .opt[data-e="2"]'); time.sleep(4); c = p.js('sil.app.clip.pos'); say(c is not None and c > b + 20, f'번호를 누르면 영상도 그 자리로 감 ({c})')
                if id == 'fugue': p.tap('#play .opt[data-e="8"]'); p.until("document.querySelector('#who')", 8, '마지막 목소리'); time.sleep(1); p.opt('베이스'); time.sleep(.6); say('베이스가 불러요' in p.js("document.querySelector('#lsay h2').innerText").replace('\n', ' '), '답하면 풀이 글이 보임(눕힌 휴대폰에서는 영상이 닫힘)'); shot('ans')
                p.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:1}}))"); time.sleep(1.2); say(p.js('!sil.app.clip||sil.app.clip.pos==null'), '자리를 비우면 영상이 멈춤'); p.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:0}}))")
            else:
                say(None, f"28초 안에 흐르지 않음(광고이거나 막힘). 안내: {p.js('document.querySelector(`#where`).innerText')!r}"); shot('no'); p.g.click('#vid button'); p.until('sil.app.seq&&sil.app.seq.run', 15, '화면 소리'); say(p.js("!sil.app.clip&&document.querySelector('#vid').hidden"), "'영상 없이 듣기'를 누르면 화면 소리로 이어지고 영상이 닫힘"); shot('plain')
            say(not p.errs, f'화면 오류 {p.errs or 0}')
        except Exception as e: say(False, f'시험이 멈춤: {str(e)[:300]}')
        finally: p.close()
    return not bad

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    a = argparse.ArgumentParser(); a.add_argument('--out', default='out/s5_video'); a.add_argument('--size', default='390x844,844x390,1180x820'); a.add_argument('--act', default='fugue/2,tutti/1'); o = a.parse_args(); out = Path(o.out); out.mkdir(parents=True, exist_ok=True)
    J = [(tuple(map(int, s.split('x'))), c) for s in o.size.split(',') for c in o.act.split(',')]
    with ThreadPoolExecutor(6) as ex: r = list(ex.map(lambda j: one(out, *j[1], j[0]), enumerate(J)))
    print('모두 통과' if all(r) else f'실패 {r.count(False)}'); sys.exit(0 if all(r) else 1)
