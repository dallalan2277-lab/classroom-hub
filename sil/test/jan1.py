"""[1월 1일 비평] 고친 것들을 크롬에서 다시 만들어 봐요(.project/stages/jan1-review.md, jan1-fix.md).

  python sil/test/serve.py 8861            (먼저 켜 두기. 주소는 SIL_BASE로 바꿀 수 있어요)
  python sil/test/jan1.py                  모두. 고른 것만: python sil/test/jan1.py late board390
?teacher로 열어서 허브에는 아무것도 보내지 않아요. 유튜브는 가짜 창이에요. 소리를 귀로 듣지는 않아요.
"""
import os, sys, time
from concurrent.futures import ThreadPoolExecutor
os.environ.setdefault('SIL_BASE', 'http://localhost:8861'); os.environ.setdefault('SIL_HUB', 'http://localhost:8863/')
from playwright.sync_api import sync_playwright
from s3_fix import T
from s3_hub import TUBE

WHERE = "document.querySelector('#where').innerText"
def tube(p): p.g.route('**/*youtube*/**', lambda r: r.fulfill(content_type='text/html; charset=utf-8', body=TUBE.replace('__DELAY__', '0')) if 'nocookie' in r.request.url else r.abort())
def late(p):
    "소리 파일이 늦게 올 때 '연주 듣기' 다음에 '영상으로 듣기'를 누르면, 소리가 온 뒤에도 영상만 나온다. 다시 '영상 없이 듣기'를 누르면 화면 소리만 난다"
    tube(p); held, slow = [], [True]; p.g.route('**/*.m4a*', lambda r: held.append(r) if slow[0] else r.continue_())
    def come():
        slow[0] = False
        while held: held.pop().continue_()
    for id, k, label in (('air', 2, '연주 듣기'), ('canon', 1, '연주 듣기'), ('fugue', 2, '처음부터 듣기'), ('tutti', 1, '1번 듣기')):
        for back in (False, True):
            slow[0] = True; p.act(f'{id}/{k}'); p.opt(label); p.until(f"/소리를 준비하고/.test({WHERE})", 8, f'{id} 소리를 기다림'); p.opt('영상으로 듣기'); p.until('sil.app.clip&&sil.app.clip.st===1', 15, f'{id} 영상'); assert held, '소리가 이미 와 있어서 시험이 안 됨'
            if back: p.opt('영상 없이 듣기'); time.sleep(.3)
            come()
            if back: p.until('sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>.5', 15, f'{id} 화면 소리')
            p.g.wait_for_load_state('networkidle'); time.sleep(1.5)
            p.eq(p.js("[!!(sil.app.seq&&sil.app.seq.run),!!document.querySelector('#vid iframe')]"), [back, not back], f"{id} {'영상 없이로 돌아옴' if back else '영상으로 바꿈'} [화면 소리, 영상]"); w = p.js(WHERE); assert '준비하고' not in w, w; p.js('sil.app.oncut&&sil.app.oncut()')
def twice(p):
    "소리를 기다리는 사이에 멈췄다가 다시 눌러도 한 번만 난다. 멈춘 채로 두면 소리가 와도 안 난다"
    held, slow = [], [True]; p.g.route('**/*.m4a*', lambda r: held.append(r) if slow[0] else r.continue_()); n = "(()=>{const A=sil.app;let q=A.seq;window.__n=0;Object.defineProperty(A,'seq',{configurable:true,get:()=>q,set:(v)=>{if(v)__n++;q=v}})})()"
    for again in (True, False):
        slow[0] = True; p.act('canon/1'); p.js(n); p.opt('연주 듣기'); time.sleep(.3); p.opt('멈추기'); time.sleep(.2)
        if again: p.opt('연주 듣기'); time.sleep(.3)
        slow[0] = False
        while held: held.pop().continue_()
        p.g.wait_for_load_state('networkidle'); time.sleep(1.5); p.eq(p.js('[__n,!!(sil.app.seq&&sil.app.seq.run)]'), [int(again), again], '다시 누름' if again else '멈춘 채')
def told(p):
    "디도의 영상이 안 열리면, 화면 소리가 나기 시작한 뒤에도 까닭이 남아 있다가 8초쯤 뒤에 지워진다"
    p.g.route('**/*youtube*/**', lambda r: None); p.act('seam/0'); p.opt('노래 듣기'); p.until('sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>.3', 20, '화면 소리'); time.sleep(1.5); w = p.js(WHERE); assert '영상을 열 수 없어서 화면 소리로' in w, w; p.until(f"{WHERE}===''", 12, '지워짐')
def bell(p):
    "'셋이 함께 듣기'를 누르면 달아 둔 방울을 숨겼다고 말한다. 다시 들을 때는 되풀이하지 않는다"
    p.act('marks/0'); p.tap('#play .opt[data-n="3"]'); time.sleep(.5); p.do('셋이 함께 듣기'); p.until('sil.app.seq&&sil.app.seq.run', 15, '소리'); time.sleep(.5); w = p.js(WHERE); assert '방울은 숨겼어요' in w, w; p.do('다시 듣기'); time.sleep(.8); w = p.js(WHERE); assert '숨겼어요' not in w, w

# 휴대폰에서는 수업 모드를 켜도 보통 모드와 똑같아요: 글자 크기와 (움직이지 않는) 글과 단추의 자리를 견줘요
LOOK = """()=>{const o={};const put=(k,e,box)=>{if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return;const c=getComputedStyle(e),r=e.getBoundingClientRect();o[k]=[c.fontSize,...(box?[r.left,r.top,r.width,r.height].map(Math.round):[])].join(' ')};
document.querySelectorAll('#lsay h2,#lsay p,#lsay dt,#lsay dd,#lsay textarea,#play button,#play p,#hud button,#where').forEach((e,i)=>put(i+' '+(e.innerText||e.id||e.tagName).slice(0,14),e,1));document.querySelectorAll('.mk').forEach((e,i)=>put('mk'+i+' '+e.innerText.slice(0,10),e,0));return o}"""
# 서로 가리거나 잘린 것: 본문의 글줄과 아래 단추, 실에 붙은 이름들
HIT = """()=>{const out=[],L=document.querySelector('#lsay').getBoundingClientRect(),lines=[...document.querySelectorAll('#lsay h2,#lsay p')].flatMap(e=>{const g=document.createRange();g.selectNodeContents(e);return [...g.getClientRects()].filter(r=>r.width>2).map(r=>[r,e.innerText.slice(0,16)])}),over=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-2&&a.bottom>b.top+2;
for(const b of document.querySelectorAll('#play button,#hud button')){if(!b.offsetParent)continue;const r=b.getBoundingClientRect();for(const [l,t] of lines)if(l.top<L.bottom-4&&over(l,r))out.push(t+' × '+b.innerText)}
const M=[...document.querySelectorAll('.mk.nt')].filter(e=>e.innerText&&getComputedStyle(e).visibility!=='hidden').map(e=>{const r=e.getBoundingClientRect(),c=(r.height-parseFloat(getComputedStyle(e).fontSize)*.9)/2/* 줄 간격은 빼고 글자만 */;return [{left:r.left,right:r.right,top:r.top+c,bottom:r.bottom-c},e.innerText]});M.forEach(([a,t],i)=>{if(a.left<0||a.right>innerWidth)out.push(t+' 화면 밖 '+Math.round(a.left));M.slice(i+1).forEach(([b,u])=>over(a,b)&&out.push(t+' × '+u))});
return {out:[...new Set(out)],more:Math.max(0,...lines.map(([l])=>Math.round(l.bottom-L.bottom)))}}"""
ACTS = ['air/0', 'air/2', 'dido/0', 'ear1/0', 'fill/0', 'fill/1', 'seam/0', 'canon/0', 'canon/1', 'send2/0', 'marks/0', 'mine/0', 'friend/0', 'fugue/0', 'fugue/1', 'fugue/2', 'spring/0', 'tutti/0', 'tutti/1', 'four/0', 'unheard/0']
def board(p):
    "휴대폰에서 수업 모드를 켜도 글과 단추의 크기와 자리가 보통 모드와 같고, 글이 잘리거나 가려지지 않는다"
    def both(nm, strict=False):
        on = lambda x: (p.js(f"(()=>{{const b=document.querySelector('#btBoard'),on=document.documentElement.hasAttribute('data-board');if(on!=={str(x).lower()})b.click()}})()"), time.sleep(.5))
        on(False); a, ha = p.js(f'({LOOK})()'), p.js(f'({HIT})()'); on(True); b, hb = p.js(f'({LOOK})()'), p.js(f'({HIT})()')
        if strict and os.environ.get('SHOTS'): p.g.screenshot(path=f"{os.environ['SHOTS']}/{nm.replace('/', '-')}-{p.size[0]}x{p.size[1]}.png")
        on(False); same = lambda x, y: x == y or bool(x and y and x.count('px') == 1 and x.endswith('px') and y.endswith('px') and abs(float(x[:-2]) - float(y[:-2])) < .5) # 움직이는 조각 위의 글자는 그사이 조금 달라져요
        d = {k: (a.get(k), b.get(k)) for k in {**a, **b} if not same(a.get(k), b.get(k))}; assert not d, (nm, '수업 모드에서 달라짐', dict(list(d.items())[:4])); assert hb == ha, (nm, ha, hb); assert not strict or not hb['out'], (nm, hb)
    for h in ACTS: p.act(h); both(h, h in ('seam/0', 'canon/0', 'marks/0'))
    p.act('marks/0'); p.tap('#play .opt[data-n="3"]'); time.sleep(.5); both('marks-bell', True); p.tap('#btSkip'); p.h2('같은 음이 여덟 박마다'); time.sleep(2.5); both('marks-end', True)
def wall(p):
    "칠판 크기에서는 수업 모드의 글이 전처럼 커진다(화면이 낮은 교실 컴퓨터 1280×552도)"
    p.act('canon/0'); f = lambda: p.js("parseFloat(getComputedStyle(document.querySelector('#lsay p')).fontSize)"); a = f(); p.js("document.querySelector('#btBoard').click()"); time.sleep(.4); b = f(); assert b >= 22 and b > a, (a, b)

ALL = {'late': (late, {}), 'late390': (late, {'size': (390, 844)}), 'twice': (twice, {}), 'told': (told, {}), 'bell': (bell, {}), 'bell390': (bell, {'size': (390, 844)}), 'bell844': (bell, {'size': (844, 390)}), 'board390': (board, {'size': (390, 844)}), 'board360': (board, {'size': (360, 740)}), 'board844': (board, {'size': (844, 390)}), 'wall': (wall, {'size': (1920, 1080)}), 'wall552': (wall, {'size': (1280, 552)}), 'wall1180': (wall, {})}
def run(k):
    f, o = ALL[k]; t = time.time()
    with sync_playwright() as play:
        p = T(play, **o)
        try: f(p); r = f'{"통과" if not p.errs else "오류"} {k}: {f.__doc__} {p.errs or ""}'
        except Exception as e: r = f'실패 {k}: {f.__doc__}\n     {str(e)[:900]} {p.errs[:2]}'
        finally: p.close()
    print(f'{r} ({time.time() - t:.0f}초)', flush=True); return r
if __name__ == '__main__':
    with ThreadPoolExecutor(3) as ex: R = list(ex.map(run, sys.argv[1:] or ALL))
    sys.exit(any(not r.startswith('통과') for r in R))
