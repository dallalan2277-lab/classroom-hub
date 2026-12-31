"""[S11] '마지막 직조'의 걸음마다 화면 크기를 바꿔 가며 글, 이름표, 번호, 단추가 겹치거나 잘리지 않는지, 글자가 4.5:1보다 또렷한지 재요. 재는 법은 s3_size.py의 것 그대로.
멈춘 화면만 재면 움직이는 동안의 겹침을 놓쳐요. 그래서 처음부터 끝까지 0.05초마다 이름표와 안내가 글이나 단추를 지나가는지도 재요(WATCH).

  SIL_BASE=http://localhost:8940 SIL_HUB=http://localhost:8941/ python sil/test/s11_size.py [390x844,1366x768] [nogl] [none] [said]      그림은 sil/test/out/s11_size
  said: 남은 실을 한 번에 건넌 뒤의 글, 모둠에게 하는 말, 칠판에 모둠의 번호를 한 벌, 세 벌, 여덟 벌 넣었을 때의 글만. 크롬은 한 번에 하나만 띄워요
  none: 기록이 없는 학생(물들지 않은 실, 가장 긴 글)
"""
import json, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
import s3_size, s6_size
from s3_fix import T
from s6_size import OLD, one
from s11 import NOGL, NUM, W5, act, at, drag, fill, have, now, record, spot, sub, to, wait

FLAT, NONE = 'nogl' in sys.argv, 'none' in sys.argv; SAID = 'said' in sys.argv; OUT = Path('sil/test/out/s11_size' + ('_nogl' if FLAT else '') + ('_none' if NONE else '')); OUT.mkdir(parents=True, exist_ok=True); s6_size.OUT = OUT; SIZES = [*s3_size.SIZES, '844x390', '590x410', '320x568', '360x640', '768x1024', '1280x720']
LED = lambda x: '#vled' in x['who'] and x['k'] in ('작음', '약간작음') and min(map(int, x['px'].split('x'))) >= 26 # 장부의 숫자 칸은 여덟이 한 줄이라 44px보다 좁은 화면이 있어요. 잘못 짚어도 번호가 바뀌지 않고 고른 칸이 밝아질 뿐이에요
WATCH = '''addEventListener('DOMContentLoaded', () => { const K = 's11-cross', say = document.querySelector('#say'), seen = (e) => { let o = 1; for (; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return 0; o *= +s.opacity; } return o; };
  const lines = (e) => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()].filter((q) => q.width > 1); }; let t0 = performance.now(); if (!say) return;
  setInterval(() => { const t = performance.now(), dt = Math.min(120, t - t0); t0 = t; const L = [...document.querySelectorAll('#vl span,#vl i,#tip')].filter((e) => e.textContent && +e.style.opacity > 0 && seen(e) > .3); if (!L.length) return; const B = [];
    if (seen(say) > .3) for (const e of say.querySelectorAll('p')) for (const q of lines(e)) B.push(['글', q]); for (const e of document.querySelectorAll('#back,#act,#vsub,#vpad button,#top button')) if (!e.hidden && seen(e) > .3) B.push([e.textContent, e.getBoundingClientRect()]);
    L.forEach((e, i) => { const a = lines(e)[0] || e.getBoundingClientRect(), hit = (b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 3; const put = (n) => { const k = (window.sil && sil.c.step.id) + ' | ' + e.textContent + ' | ' + n, m = JSON.parse(sessionStorage[K] || '{}'); m[k] = Math.round((m[k] || 0) + dt); sessionStorage[K] = JSON.stringify(m); };
      if (a.left < 0 || a.right > innerWidth + 1 || a.top < 0 || a.bottom > innerHeight) put('화면 밖'); for (const [n, b] of [...B, ...L.slice(i + 1).map((o) => [o.textContent, o.getBoundingClientRect()])]) if (hit(b)) put(n); }); }, 50); });'''
def job(a):
    size, half = a; w, h = map(int, size.split('x'))
    with sync_playwright() as play:
        p = T(play, mode='touch', size=(w, h), init=WATCH + (NOGL if FLAT else '')); r = s3_size.Run(p, (w, h), OUT); have(p, {} if NONE else record())
        def snap(name, sec=.6): time.sleep(sec); r.found[name] = one(p, r, name)
        def go(): time.sleep(max(0, .95 - .6)); p.tap('#act')
        def weave():
            at(p, 'v-first'); snap('00first', .3); drag(p, .8, up=False); snap('01pull', .5); p.finger('up')
            for k, id in enumerate(W5): to(p, id, 9, 'pull'); snap(f'{k + 2:02d}w{k + 1}', .9); drag(p, .55, up=False); snap(f'{k + 2:02d}w{k + 1}b', .8) if k in (0, 3) else time.sleep(.1); p.finger('up'); time.sleep(.6); drag(p)
        def mine():
            to(p, 'v-tight', 9, 'pull'); snap('07tight', .5); go(); to(p, 'v-cloth', 9, 'wait'); snap('08cloth', 1.2); a, b = spot(p, .1, .5), spot(p, .4, .5); p.finger('down', *a); [(p.finger('move', a[0] + (b[0] - a[0]) * i / 12, a[1]), time.sleep(.03)) for i in range(1, 13)]; p.finger('up'); snap('09pluck', .3); a, b = spot(p, .5, .1), spot(p, .5, .9); p.finger('down', *a); [(p.finger('move', a[0], a[1] + (b[1] - a[1]) * i / 12), time.sleep(.03)) for i in range(1, 13)]; p.finger('up'); snap('10era', .3); go(); to(p, 'v-class', 5)
        def class_():
            go(); to(p, 'v-enter', 5); snap('12enter', 1.4)
            for n in range(1, 9 if w * h > 5e5 else 6): p.tap('#vpad .e:nth-child(2)'); wait(p, f'q.bands.length==={n}&&q.bands[{n - 1}].D.length===8', 6); time.sleep(.5)
            snap('13full', .8); p.tap('#act'); to(p, 'v-ring', 5); snap('14ring', 6); go(); to(p, 'v-heard', 5); snap('15heard', .8)
        def tail(): go(); to(p, 'v-last', 5, 'pull'); snap('16last', .9); drag(p, .7, up=False); snap('17tug', .4); p.finger('up'); to(p, 'v-again', 9); snap('18again', 1); go(); to(p, 'v-end', 6); snap('19end', 1.2)
        def board(): at(p, 'v-class'); snap('11class', .9)
        def said():
            def ring(k): time.sleep(.9); p.tap('#act'); to(p, 'v-ring', 5); snap(f'{k}ring', 1.2)
            at(p, 'v-weave2', 1.2); p.tap('#vsub'); to(p, 'v-tight', 9, 'pull'); snap('07all', .8); at(p, 'v-class'); snap('11class', .9)
            at(p, 'v-enter', 1.4); snap('18enter', .1); fill(p, NUM); fill(p, NUM[:3]); snap('19part', .8); [(p.tap('#vpad .e:nth-child(1)'), time.sleep(.06)) for _ in range(3)]; p.tap('#vled .r:not([hidden]) .c'); snap('19mend', .8); p.tap('#vpad .e:nth-child(1)'); ring('20one'); go(); to(p, 'v-heard', 5); snap('21one', .8); time.sleep(.4); p.tap('#vsub'); to(p, 'v-enter', 5); time.sleep(.6)
            fill(p, NUM[::-1]); time.sleep(.3); fill(p, NUM); ring('22three'); p.tap('#btIndex'); time.sleep(.6); p.tap('#index .x'); snap('23cut', 1); go(); to(p, 'v-heard', 5); snap('24three', .8); time.sleep(.4); p.tap('#vsub'); to(p, 'v-enter', 5); time.sleep(.6)
            for _ in range(5): fill(p, NUM); time.sleep(.3)
            snap('24full', .8)
            ring('25eight'); go(); to(p, 'v-heard', 5); snap('26eight', .8)
        for n, f in ((('said', said),) if half == 2 else (('weave', weave), ('mine', mine)) if half == 0 else (('board', board), ('class', class_), ('tail', tail))): r.step(n, f)
        cross = {k: v for k, v in json.loads(p.js("sessionStorage['s11-cross']||'{}'")).items() if v > 120}; errs = p.errs; p.close() # 글이 바뀌며 스치는 두어 장은 봐줘요
    return size, r, errs, cross
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); t = time.time(); bad = 0; s3_size.print = lambda *a, **k: None; want = [a for a in sys.argv[1:] if a not in ('nogl', 'none', 'said')]
    with ThreadPoolExecutor(1) as pool:
        for size, r, errs, cross in pool.map(job, [(z, k) for z in (want[0].split(',') if want else SIZES) for k in ((2,) if SAID else (0, 1))]):
            f = [(k, {a: b for a, b in x.items() if a not in ('dis',)}) for k, v in r.found.items() for x in v['f'] if not OLD(x) and not LED(x)]; bad += len(f) + len(r.fail) + len(errs) + len(cross); print(f'{"통과" if not f and not r.fail and not errs and not cross else "실패"} {size} {"말" if SAID else "앞" if "00first" in r.found else "뒤"}: 화면 {len(r.found)}개, 찾은 것 {len(f)}, 지나가며 겹친 것(걸음 | 이름표 | 무엇과: 밀리초) {cross}, 못 간 자리 {r.fail}, 화면 오류 {errs}', flush=True); [print('    ', *x) for x in f]
            L = [Image.open(OUT / s).convert('RGB') for s in r.shots]; k = 640 / max(L[0].size); L = [i.resize((int(i.width * k), int(i.height * k))) for i in L]; n = 8 if L[0].width < L[0].height else 5; S = Image.new('RGB', (n * L[0].width, -(-len(L) // n) * L[0].height)); [S.paste(i, (j % n * i.width, j // n * i.height)) for j, i in enumerate(L)]; S.save(OUT / f'sheet-{size}-{"c" if SAID else "a" if "00first" in r.found else "b"}.jpg', quality=88)
    print(f'{time.time() - t:.0f}초'); sys.exit(1 if bad else 0)
