"""[S8] '건너간 악보'의 소리. 진짜 크롬에서 울리게 한 음을 받아 적어 옛 악보를 옮겨 적은 표와 하나씩 견주고(S8-1), 세 가닥일 때와 모두일 때의 크기를 재요(S8-2).

표는 .project/facts/score.md 2항(바흐 전집 38권, 1891년)이에요. 화면의 코드(crossing-score.js)를 거치지 않고 표의 글을 여기서 따로 읽어요.

  SIL_BASE=http://localhost:8870 SIL_HUB=http://localhost:8871/ python sil/test/s8_sound.py      35초쯤
"""
import os, re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]; sys.stdout.reconfigure(encoding='utf-8'); base, hub = os.environ.get('SIL_BASE', 'http://localhost:8781'), os.environ.get('SIL_HUB', 'http://localhost:8768/')
STEP = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def midi(s): m = re.fullmatch(r'([A-G])(#|b)?(\d)', s); return STEP[m[1]] + {'#': 1, 'b': -1, None: 0}[m[2]] + 12 * (int(m[3]) + 1)
def line(s, bar, foot, out):
    "한 줄: 음이름옥타브/길이, r 쉼표, +는 함께, (묶음)xN은 16분음표 묶음, 음/8 xN은 되풀이"
    s = re.sub(r'\[[^\]]*\]|=.*$', ' ', s); s = re.sub(r'\(([^)]*)\)x(\d+)', lambda m: ' '.join([' '.join(x + '/16' for x in m[1].split())] * int(m[2])), s); s = re.sub(r'(\S+/8) x(\d+)', lambda m: ' '.join([m[1]] * int(m[2])), s); t = 0
    for n, d in re.findall(r'([A-Gr][^\s/]*)/(\d+\.?)', s):
        for x in ([] if n == 'r' else n.split('+')):
            m = midi(x)
            while foot and m > 62: m -= 12  # 발건반은 가온 다 위의 레까지
            out.add((round(bar * 4 + t, 4), m))
        t += 4 / float(d.rstrip('.')) * (1.5 if d.endswith('.') else 1)
    return t
T = (ROOT / '.project/facts/score.md').read_text('utf-8'); T = T[T.index('## 2. BWV'):T.index('## 3.')]; WANT = {}; odd = []
for n in (24, 25):  # 구간 A: 마디마다 다섯 줄
    WANT[n] = set(); body = re.search(rf'\*\*{n}마디[^\n]*\n```\n(.*?)```', T, re.S)[1]
    for l in body.splitlines(): t = line(re.sub(r'^(오른손|왼손|발)( 위| 아래)?', '', l), 0, l.startswith('발'), WANT[n]); t == (4 if n == 24 else 3) or odd.append((n, l, t))
body = re.search(r'```\n(55 .*?)```', T, re.S)[1].replace('\n    ', ' ')
for l in body.splitlines():  # 구간 B: 한 줄에 오른손, 왼손, 발. 괄호 안의 '아래에 E4+B4/2'는 62마디 셋째 박부터 함께 누르는 음
    n = int(l[:2]); WANT[n] = set(); under = re.search(r'\(아래에 ([^)]*)\)', l); l = re.sub(r'\(아래에 [^)]*\)', '', l)
    for h, s in re.findall(r'(오른손|왼손|발)\s+(.*?)(?=\s+(?:왼손|발)\s|$)', l[2:]): t = line(s, 0, h == '발', WANT[n]); t == 4 or n == 55 or odd.append((n, h, t))
    if under: line('r/2 ' + under[1], 0, False, WANT[n])
# 표를 옮길 때 빠뜨린 음은 표와 견주어서는 못 찾아요. 25마디 셋째 박의 화음은 옛 악보 그림(인쇄된 쪽 번호 159, 셋째 단 둘째 마디)을 2026-12-31에 다시 보고 따로 적어요: 오른손 A4 E4 C4, 왼손 A3, 발 A2
LAST = {69, 64, 60, 57, 45}; have = {m for x, m in WANT[25] if x == 2.0}; have == LAST or odd.append((25, '셋째 박', sorted(have)))
HEAR = '''async (ms)=>{const S=sil.c.S,a=new Float32Array(1024);let s=0,n=0,pk=0;const t=performance.now();while(performance.now()-t<ms){S.an.getFloatTimeDomainData(a);for(const v of a){s+=v*v;n++;pk=Math.max(pk,Math.abs(v))}await new Promise(r=>setTimeout(r,21))}return [10*Math.log10(s/n),20*Math.log10(pk)]}'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required']); g = b.new_page(viewport={'width': 1180, 'height': 820}); bad = []; g.on('pageerror', lambda e: bad.append(str(e)[:120]))
    g.goto(f'{base}/sil/?teacher&hub={hub}#x-pull', wait_until='commit'); g.wait_for_function("window.sil&&sil.all&&sil.c.step.id==='x-pull'", timeout=15000); time.sleep(1); g.mouse.click(400, 60)
    g.wait_for_function("sil.c.S.on&&sil.c.S.ready('o8')&&sil.c.S.ready('of')&&sil.c.S.ready('o4')&&sil.c.S.recs['crossing/vb']", timeout=20000); time.sleep(1)
    g.keyboard.down('Space'); g.wait_for_function("sil.c.step.id==='x-listen'", timeout=8000); g.keyboard.up('Space'); time.sleep(1); tape = g.evaluate(HEAR, 4000)
    PART = g.evaluate("import('/sil/js/scenes/crossing-sound.js').then(m=>({A:m.PART.A.t,B:m.PART.B.t}))"); g.evaluate("(()=>{const S=sil.c.S,f=S.play;window.__p=[];S.play=function(id,m,o){__p.push([o.t,m,id]);return f.call(this,id,m,o)}})()")
    g.evaluate("location.hash='x-all'"); g.wait_for_function("sil.c.step.id==='x-all'"); time.sleep(1.2); three = g.evaluate(HEAR, 4500); time.sleep(8.2); k = g.evaluate('__p.length')
    g.click('#act'); g.wait_for_function("sil.c.step.id==='x-glory'", timeout=8000); g.wait_for_function('__p.some((x,i)=>i>=%d&&x[1]===73)' % k, timeout=8000); L0 = g.evaluate('__p'); t62 = min(t for t, m, _ in L0[k:] if m == 73); now = g.evaluate('sil.c.S.now'); time.sleep(max(0, t62 + 2.2 - now)); every = g.evaluate(HEAR, 3300); time.sleep(1.5); L = g.evaluate('__p'); b.close()
def tm(P, x): i = min(len(P) - 2, int(x)); return P[i] + (P[i + 1] - P[i]) * (x - i)
def bars(P, first, n, t0, a): "악보의 음마다 울려야 하는 때"; return {(round(t0 + tm(P, (n - first) * 4 + x) - tm(P, a), 3), m) for x, m in WANT[n]}
say, miss = [], 0; t0 = min(t for t, *_ in L); z = tm(PART['B'], 28) - tm(PART['B'], 4)
def same(name, want, lo, hi):
    global miss
    got = sorted({(round(t, 3), m) for t, m, _ in L if lo - .02 < t < hi - .02}); left = list(got); lost = []
    for t, m in sorted(want):
        f = [q for q in left if q[1] == m and abs(q[0] - t) < .012]
        if f: left.remove(f[0])
        else: lost.append((round(t - lo, 2), m))
    miss += len(lost) + len(left); say.append(f'{name} 악보의 음 {len(want)}, 울린 음 {len(got)}, 빠진 음 {lost or 0}, 없는 음 {[(round(t - lo, 2), m) for t, m in left] or 0}')
same('56~61마디', set().union(*(bars(PART['B'], 55, n, t0, 4) for n in range(56, 62))), t0, t0 + z)
q = t62 + tm(PART['B'], 32) - tm(PART['B'], 28); same('62마디', bars(PART['B'], 55, 62, t62, 28), t62, q); same('24~25마디', bars(PART['A'], 17, 24, q, 28) | bars(PART['A'], 17, 25, q, 28), q, q + 9)
ok1, ok2 = not miss and not odd, every[0] - three[0] > 3
print('통과' if ok1 else '실패', 'S8-1 음:', ' | '.join(say), '| 표에서 박이 안 맞는 줄', odd or 0); print('통과' if ok2 else '실패', f'S8-2 크기(평균, 꼭대기 dB): 바이올린 녹음 세 가닥 {tape[0]:.1f}, {tape[1]:.1f} | 오르간 세 가닥 {three[0]:.1f}, {three[1]:.1f} | 오르간 모두 {every[0]:.1f}, {every[1]:.1f} | 모두가 {every[0] - three[0]:+.1f}dB'); print('화면 오류:', bad or '없음'); sys.exit(not (ok1 and ok2 and not bad))
