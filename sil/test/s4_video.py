"""[S4] 2차시의 진짜 유튜브 영상 둘(디도의 탄식, 파헬벨 카논)이 열려서 흘러가는지, 그때 화면이 겹치지 않는지, 누른 것이 영상의 박에 맞게 적히는지 봐요. 인터넷이 있어야 하고 1분쯤 걸려요.

  python sil/test/serve.py 8796 · python test/mock_hub.py 8797
  python sil/test/s4_video.py --out 결과폴더
집이나 교무실 인터넷에서의 결과예요. 학교망에서 유튜브가 열리는지는 알 수 없어요.
"""
import argparse, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
import s3_size as Z
from s4 import BASE, HUB, Pupil2

def one(out, size, n):
    bad = []; say = lambda ok, s: (print(f"  {'통과' if ok else '실패'}  [{size[0]}x{size[1]}] {s}", flush=True), ok or bad.append(s))
    with sync_playwright() as play:
        p = Pupil2(play, BASE, HUB, 'touch', size, num=(3, 9, 1 + n), name='영상'); r = Z.Run(p, size, out)
        try:
            p.open('fill'); p.login()
            for id, label, wait in (('seam/0', '노래 듣기', 31), ('canon/1', '영상으로 듣기', 6)):
                nm = id.split('/')[0]; Z.fresh(p, id); p.until("sil.lesson.ph==='act'", 15); time.sleep(1.2); p.opt(label); t = time.time()
                try: p.until("sil.app.clip&&sil.app.clip.pos!=null", 45, '영상이 흐름')
                except AssertionError: say(False, f'{nm}: 45초 안에 영상이 흐르지 않음(광고이거나 막힘)'); r.measure(f'{nm}-no', .2); continue
                say(True, f'{nm}: 영상이 {time.time() - t:.0f}초 만에 흐름'); r.measure(f'{nm}-video', .5); a = p.js("sil.app.clip.pos"); time.sleep(2); b = p.js("sil.app.clip.pos"); say(b is not None and 1 < b - a < 3.4, f'{nm}: 시각이 흘러감 ({a} → {b})')
                f = r.found[f'{r.n:02d}-{nm}-video']['f']; f = [x for x in f if x['k'] in ('겹침', '밖', '잘림', '단추겹침', '작음', '대비', '가로넘침')]; say(not f, f'{nm}: 영상이 떠 있을 때 겹침·잘림 {f or 0}')
                if nm == 'canon':
                    p.until("sil.app.scene.upto>8.6", 30, '둘째 바퀴'); q = p.js("(()=>{const A=sil.app,h=A.scene.hoopAt(),s=A.L.spot(h[0],h[1],h[2]);return [s.x,s.y]})()"); p.finger('down', *q); p.finger('up'); time.sleep(.3); say(p.js("sil.app.scene.ties.length") == 1, 'canon: 실을 누르면 매듭이 묶임'); r.measure('canon-tie', .1)
                p.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:1}}))"); time.sleep(1); say(p.js("!sil.app.clip||sil.app.clip.pos==null"), f'{nm}: 자리를 비우면 영상이 멈춤'); p.js("document.dispatchEvent(new CustomEvent('classroom:away',{detail:{away:0}}))")
            say(not p.errs, f'화면 오류 {p.errs or 0}')
        except Exception as e: say(False, f'시험이 멈춤: {str(e)[:300]}')
        finally: p.close()
    return not bad

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--out', default='out/s4_video'); a.add_argument('--size', default='390x844,1180x820,1366x768'); o = a.parse_args(); out = Path(o.out); out.mkdir(parents=True, exist_ok=True)
    J = [tuple(map(int, s.split('x'))) for s in o.size.split(',')]
    with ThreadPoolExecutor(3) as ex: r = list(ex.map(lambda j: one(out, j[1], j[0]), enumerate(J)))
    sys.exit(0 if all(r) else 1)
