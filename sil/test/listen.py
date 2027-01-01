"""[듣기] 영상이 있는 듣기 화면 여섯에서, 영상 없이 듣기가 먼저이고 영상은 눌렀을 때만 열리는지 봐요. 디도(seam)만 거꾸로 영상이 먼저예요(2027-01-01 선생님 말씀).

  python sil/test/serve.py 8861 · python test/mock_hub.py 8863     (먼저 켜 두기. 주소는 SIL_BASE, SIL_HUB로 바꿀 수 있어요)
  python sil/test/listen.py                                        여섯 화면을 네 크기에서
  python sil/test/listen.py --size 390x844 --only canon,end --shots 폴더
  python sil/test/listen.py --look --shots 폴더                     확인하지 않고 첫 화면만 찍어요(고치기 전과 견줄 때)
유튜브는 가짜 창으로 바꿔서 봐요. 진짜 유튜브는 s4_video.py와 s5_video.py가 봐요. 소리를 귀로 듣지는 않아요.
"""
import argparse, os, re, sys, time
from concurrent.futures import ThreadPoolExecutor
os.environ.setdefault('SIL_BASE', 'http://localhost:8861'); os.environ.setdefault('SIL_HUB', 'http://localhost:8863/')
from playwright.sync_api import sync_playwright
from s3 import Pupil
from s3_hub import TUBE

BASE, HUB = os.environ['SIL_BASE'], os.environ['SIL_HUB']
# 이름: (활동, 몇째 단계, 듣기 단추, 옮겨 갈 박, 들은 뒤에도 남는 글)
PLACES = {'air': ('air', 2, '연주 듣기', 9), 'seam': ('seam', 0, '노래 듣기', 20), 'canon': ('canon', 1, '연주 듣기', 20), 'fugue': ('fugue', 2, '처음부터 듣기', 40), 'three': ('tutti', 1, '1번 듣기', 112), 'end': ('tutti', 1, '처음부터 듣기', 60)}
# 눕힌 휴대폰에서 안내 글이 떠 있으면 '이전' 단추의 자리가 영상의 왼쪽 아래 귀퉁이에 8px쯤 걸쳐요. 전부터 그랬고 눌리는 데는 탈이 없어서 그것만 빼고 봐요
ON, OFF = '영상으로 듣기', '영상 없이 듣기'
SEE = """(()=>{const A=sil.app,q=(s)=>document.querySelector(s),a=q('#play .alt'),s=q('#play .snd'),c=a&&getComputedStyle(a),d=getComputedStyle(s),B=[...document.querySelectorAll('#play button,#hud button')].filter(b=>b.offsetParent).map(b=>[b.innerText.trim(),b.getBoundingClientRect()]),hit=[];
for(let i=0;i<B.length;i++){const r=B[i][1];if(r.left<0||r.right>innerWidth+.5||r.bottom>innerHeight+.5)hit.push(B[i][0]+' 화면 밖');for(let j=i+1;j<B.length;j++){const o=B[j][1];if(r.left<o.right-1&&r.right>o.left+1&&r.top<o.bottom-1&&r.bottom>o.top+1)hit.push(B[i][0]+' × '+B[j][0])}}
const V=q('#vid');if(!V.hidden){const v=V.getBoundingClientRect();for(const [n,r] of B)if(n!=='이전'&&r.left<v.right-1&&r.right>v.left+1&&r.top<v.bottom-1&&r.bottom>v.top+1)hit.push(n+' × 영상')}
const P=q('#play'),L=q('#lsay').getBoundingClientRect(),p=P.getBoundingClientRect(),r=a&&a.getBoundingClientRect();return {seq:!!(A.seq&&A.seq.run),raw:A.seq?A.seq.raw:null,clip:A.clip?A.clip.st:null,frame:!!q('#vid iframe'),vid:!q('#vid').hidden,alt:a&&a.innerText.trim(),line:a&&parseFloat(c.borderTopWidth),size:a&&[parseFloat(c.fontSize),parseFloat(d.fontSize)],box:r&&[Math.round(r.width),Math.round(r.height)],main:s.innerText.trim(),who:(q('#play .who')||{}).innerText||'',hit,scroll:P.scrollHeight-P.clientHeight,gap:Math.round(p.top-L.bottom),short:A.short}})()"""


class Kid(Pupil):
    def __init__(self, play, size, shots, n, real=False):
        super().__init__(play, BASE, HUB, 'touch', size, num=(1, 7, 1 + n % 30), name='시험이'); self.out, self.asked, self.bad = shots, [], []
        def route(r):
            u = r.request.url; self.asked.append(u)
            if real and re.search(r'youtube|ytimg|google|gstatic|ggpht', u): return r.continue_()
            return r.fulfill(content_type='text/html; charset=utf-8', body=TUBE.replace('__DELAY__', '0').replace('t=0,live', "t=+new URLSearchParams(location.search).get('start')||0,live")) if 'youtube-nocookie' in u else r.abort()
        self.x.route(re.compile(r'^https?://(?!localhost[:/])'), route)  # 바깥으로는 아무것도 못 나가요(--real이면 유튜브만). 가짜 영상도 진짜처럼 주소의 start초부터 흘러요
    def tube(self): return [u for u in self.asked if 'youtube' in u]
    def see(self): return self.js(SEE)
    def snap(self, name):
        if self.out: os.makedirs(self.out, exist_ok=True); self.g.screenshot(path=f'{self.out}/{name}-{self.size[0]}x{self.size[1]}.png')
    def ok(self, x, what, extra=''):
        if not x: self.bad.append(f'{what} → {extra}')
    def go(self, nm):
        id, k, label, b = PLACES[nm]; self.js(f"sil.open('{id}',{k})"); self.until(f"sil.lesson.ph==='act'&&sil.app&&sil.app.ch==='{id}'&&sil.app.st==={k}", 30, nm); time.sleep(1)
        if nm == 'end': self.js("(()=>{const b=document.querySelector('#play [data-i=\"2\"]');b.disabled=false;b.click()})()"); self.h2('어두운 단조로'); time.sleep(1.2)
    def playing(self, what): self.until('sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw!=null', 30, what); time.sleep(.3)


def dido(p, nm='seam'):
    "디도만 영상이 먼저: 노래 듣기를 누르면 가수의 영상이 열리고, '영상 없이 듣기'는 보조로 남아 있어요"
    id, k, label, b = PLACES[nm]; ok = p.ok; n0 = len(p.tube()); p.go(nm); s = p.see()
    ok(s['alt'] == OFF and s['main'] == label and not s['vid'] and len(p.tube()) == n0, '처음에는 영상으로 듣기이고 영상 없이는 보조(누르기 전에는 유튜브를 안 부름)', s); ok(s['line'] == 0 and s['size'][0] < s['size'][1], '보조 단추는 테두리가 없고 글자가 작음', s); ok(s['box'] and min(s['box']) >= 44, '보조 단추도 손가락으로 누를 만한 크기', s['box']); ok(not s['hit'], '단추가 겹치거나 화면 밖으로 나가지 않음', s['hit']); p.snap(f'{nm}-1')
    p.opt(label); p.until('sil.app.clip&&sil.app.clip.st===1', 20, '영상'); time.sleep(1.5); s = p.see(); ok(s['frame'] and not s['seq'] and s['alt'] == OFF and '애나 데니스' in s['who'] + ('애나 데니스' if s['short'] else ''), '노래 듣기를 누르면 가수의 영상이 열림', s); ok(not s['hit'], '영상이 떠 있을 때 단추가 겹치지 않음', s['hit']); p.snap(f'{nm}-3'); at = p.js("(async()=>{const {RECS}=await import('/sil/lesson/data/recs.js'),{beatAt}=await import('/sil/lesson/act.js');return beatAt(RECS.dido.yt.map,sil.app.clip.pos)})()")
    p.opt(OFF); p.playing('화면 소리'); s = p.see(); ok(not s['frame'] and not s['vid'] and s['alt'] == ON and at - 2 < s['raw'] < at + 6, "'영상 없이 듣기'를 누르면 영상이 닫히고 듣던 자리에서 화면 소리로 이어짐", (s, at)); p.snap(f'{nm}-2')
    p.go(nm); s = p.see(); ok(s['alt'] == OFF and not s['vid'], '나갔다 와도 다시 영상이 먼저', s)
    p.g.route(re.compile('youtube'), lambda r: None); p.opt(label); p.playing('유튜브가 막혔을 때 화면 소리'); s = p.see(); ok(not s['frame'] and s['alt'] == ON, '유튜브가 안 열리면 스스로 화면 소리로 바뀜', s); p.go(nm); s = p.see(); ok(s['alt'] == ON, '안 열렸던 기기에서는 다음부터 화면 소리로 시작', s); p.g.unroute(re.compile('youtube'))
    p.opt(ON); p.until('sil.app.clip&&sil.app.clip.st===1', 20, '다시 영상'); p.go(nm); ok(p.see()['alt'] == OFF, '영상을 다시 고르면 그다음부터 영상이 먼저', p.see()); p.js("sil.app.oncut&&sil.app.oncut()")


def place(p, nm):
    if nm == 'seam': return dido(p)
    id, k, label, b = PLACES[nm]; ok = p.ok; n0 = len(p.tube()); p.go(nm); s = p.see()
    ok(s['alt'] == ON and s['main'] == label and not s['vid'], '처음에는 영상 없이 듣기이고 영상은 보조', s); ok(s['line'] == 0 and s['size'][0] < s['size'][1], '영상 단추는 테두리가 없고 글자가 작음', s); ok(s['box'] and min(s['box']) >= 44, '영상 단추도 손가락으로 누를 만한 크기', s['box']); ok(not s['hit'], '단추가 겹치거나 화면 밖으로 나가지 않음', s['hit']); p.snap(f'{nm}-1')
    p.opt(label); p.playing('화면 소리'); ok(not p.see()['frame'] and len(p.tube()) == n0, '듣기를 누르면 유튜브를 부르지 않고 화면 소리가 남', p.tube()[n0:]); p.js(f'(()=>{{const q=sil.app.seq;if(q.raw<{b}){{q.b0+={b}-q.raw;q.h=Math.max(q.h,{b})}}}})()'); time.sleep(1.2); s = p.see(); ok(not s['hit'], '듣는 동안 단추가 겹치지 않음', s['hit']); at = s['raw']; p.snap(f'{nm}-2')
    p.opt(ON); p.until('sil.app.clip&&sil.app.clip.st===1', 20, '영상'); time.sleep(.5); s = p.see(); ok(s['frame'] and not s['seq'] and s['alt'] == OFF, "'영상으로 듣기'를 누르면 영상이 열리고 화면 소리는 멈춤", s); ok(not s['hit'], '영상이 떠 있을 때 단추가 겹치지 않음', s['hit'])
    t = next(f for f in p.g.frames if 'nocookie' in f.url).evaluate('t'); want = p.js(f"(async()=>{{const {{RECS}}=await import('/sil/lesson/data/recs.js'),{{secAt}}=await import('/sil/lesson/act.js'),r=RECS['{dict(air='air', seam='dido', canon='canon', fugue='fugue', three='spring', end='spring')[nm]}'].yt;return secAt(r.map,{at})}})()"); ok(-1 < t - want < 5, '영상은 듣던 자리에서 이어짐', (t, want)); p.snap(f'{nm}-3')
    p.opt(OFF); p.playing('다시 화면 소리'); s = p.see(); ok(not s['frame'] and not s['vid'] and s['alt'] == ON, "'영상 없이 듣기'를 누르면 영상이 닫히고 화면 소리로 이어짐", s); ok(s['raw'] > at - 1, '듣던 자리에서 이어짐', (s['raw'], at))
    if nm == 'three': p.tap('#play [data-r="1"]'); p.until('sil.app.seq&&sil.app.seq.run&&sil.app.seq.raw>=159', 15, '2번'); ok(p.js("[...document.querySelectorAll('#play [data-r]')].map(b=>b.classList.contains('run')).join()") == 'false,true,false', '하나를 누르면 그것만 남')
    p.opt(ON); p.until('sil.app.clip&&sil.app.clip.st===1', 20, '다시 영상'); n1 = len(p.tube()); p.go(nm); s = p.see(); ok(s['alt'] == ON and not s['vid'], '영상으로 듣다가 나갔다 와도 다시 영상 없이 듣기가 먼저', s)
    p.opt(label); p.playing('다시 왔을 때'); ok(not p.see()['frame'] and len(p.tube()) == n1, '다시 와서 들어도 유튜브를 부르지 않음'); p.js("sil.app.oncut&&sil.app.oncut()")


def one(o, size, n):
    L = []
    with sync_playwright() as play:
        p = Kid(play, size, o.shots, n, o.real)
        try:
            p.open('air'); p.login()
            for nm in o.only.split(','):
                p.bad = []
                try:
                    if o.look: p.go(nm); p.snap(f'{nm}-{o.tag}')
                    else: place(p, nm)
                except Exception as e: p.bad.append(f'멈춤: {str(e)[:400]}'); p.snap(f'{nm}-stuck')
                L.append(not p.bad); print(f"  {'통과' if not p.bad else '실패'}  [{size[0]}x{size[1]}] {nm}" + ''.join(f'\n        {b}' for b in p.bad), flush=True)
            if p.errs: L.append(False); print(f'  실패  [{size[0]}x{size[1]}] 화면 오류 {p.errs[:3]}')
        finally: p.close()
    return all(L)


if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--size', default='390x844,844x390,820x1180,1180x820'); a.add_argument('--only', default=','.join(PLACES)); a.add_argument('--shots'); a.add_argument('--look', action='store_true'); a.add_argument('--tag', default='look'); a.add_argument('--real', action='store_true'); a.add_argument('--n', type=int, default=2); o = a.parse_args()
    J = [tuple(map(int, s.split('x'))) for s in o.size.split(',')]
    with ThreadPoolExecutor(o.n) as ex: r = list(ex.map(lambda j: one(o, j[1], j[0]), enumerate(J)))
    sys.exit(0 if all(r) else 1)
