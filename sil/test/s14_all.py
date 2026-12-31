"""[S14] people.js에 모아 둔 모든 곡의 글과 초상이 화면에 들어맞는지 봐요. 빨리 보려고 모두 1차시 에어의 자리에 잠깐 바꿔 끼워 봐요(파일은 안 고쳐요). 제자리에서 나오는 것은 s14.py와 s14_rest.py가 봐요. crossing과 alone은 이야기 장면이라 화면에는 없고 글만 모아 둔 것이에요.

  python sil/test/s14_all.py [--size 1180x820,390x844] [--shots 폴더] [곡 …]     먼저 serve.py를 켜 두기. 다른 번호면 SIL_BASE
살피는 것: 두 문장과 한 문장이 창 안에 있고 단추와 머리말에 닿지 않는지, 초상을 받았는지, 매듭과 작곡가의 실이 글을 지나가지 않는지, 글자가 16px보다 작지 않은지
"""
import argparse, sys, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from s14 import ONE, TWO, T, drag, lit
ALL = ['air', 'dido', 'canon', 'fugue', 'spring', 'crossing', 'un1', 'un2', 'un3', 'alone']
FIT = """()=>{const R=(e)=>{const r=document.createRange();r.selectNodeContents(e);return [...r.getClientRects()]},L=[...document.querySelectorAll('#tell .tale p')].flatMap(R),B=['#tell button','#btIndex','#snd','#btMemo','#btBoard'].map(q=>document.querySelector(q)).filter(b=>b&&b.offsetParent!==null||b&&getComputedStyle(b).position==='absolute').map(b=>b.getBoundingClientRect()),out=[];
  for(const r of L){if(r.left<4||r.right>innerWidth-4||r.top<4||r.bottom>innerHeight-4)out.push('창 밖 '+[r.left,r.right,r.top,r.bottom].map(Math.round));for(const b of B)if(b.width&&r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top)out.push('단추와 겹침 '+Math.round(r.top))}
  const e=sil.lesson.end;if(e)for(let i=0;i<=60;i++){const x=e.e[0]+(e.f[0]-e.e[0])*i/60,y=e.e[1]+(e.f[1]-e.e[1])*i/60,m=i?2:14;if(L.some(r=>x>r.left-m&&x<r.right+m&&y>r.top-m&&y<r.bottom+m)){out.push((i?'실이':'매듭이')+' 글 위에 '+Math.round(x)+','+Math.round(y));break}}
  const f=parseFloat(getComputedStyle(document.querySelector('#tell .tale p')).fontSize);if(f<16)out.push('글자 '+f);return [out,Math.round(f),Math.round(Math.min(...L.map(r=>r.top))),Math.round(Math.max(...L.map(r=>r.right))),new Set(L.map(r=>Math.round(r.top))).size]}"""
def run(size, ids, shots):
    bad = 0
    with sync_playwright() as play:
        p = T(play, 'mouse', size); p.open('air'); p.js("import('/sil/lesson/people.js').then(m=>{window.__p=m;window.__o={...m.PIECES.air};window.__a={...m.PIECES}})")
        for id in ids:
            p.js(f"Object.keys(__p.PIECES.air).forEach(k=>delete __p.PIECES.air[k]);Object.assign(__p.PIECES.air,'{id}'==='air'?__o:__a['{id}']);sil.open('when')"); time.sleep(.3); p.js("sil.open('air')"); p.until("sil.st.mode==='pull'&&sil.c.step.id==='air'"); time.sleep(.8); drag(p); p.until(TWO, 9); time.sleep(.9); r = p.g.evaluate(FIT); y = p.js('sil.hand.y'); b = lit(p)
            if shots: p.g.screenshot(path=f'{shots}/all-{size[0]}-{id}-in.png')
            say = p.js("document.querySelector('#tell button').innerText"); p.js("sil.open('air',0)"); p.until("sil.lesson.ph==='act'", 12); p.js("sil.app.D.done.air=1;sil.app.up.finish('done')"); p.until(ONE, 12); time.sleep(.9); s = p.g.evaluate(FIT)
            if shots: p.g.screenshot(path=f'{shots}/all-{size[0]}-{id}-out.png')
            why = r[0] + ['나올 때: ' + x for x in s[0]] + (['초상이 어두움 %.0f' % b] if b < 24 else []); bad += bool(why); print('실패' if why else '통과', f'{size[0]}x{size[1]}', id, f'글자 {r[1]}px, {r[4]}줄/{s[4]}줄, 글 위 {r[2]}, 매듭 {y:.0f}, 단추 “{say}”', why or '', flush=True)
        if p.errs: bad += 1; print('오류', p.errs)
        p.close()
    return bad
if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--size', default='1180x820,390x844'); a.add_argument('--shots'); a.add_argument('--jobs', type=int, default=2); a.add_argument('ids', nargs='*'); o = a.parse_args(); sizes = [tuple(map(int, s.split('x'))) for s in o.size.split(',')]
    with ThreadPoolExecutor(o.jobs) as ex: n = sum(ex.map(lambda s: run(s, o.ids or ALL, o.shots), sizes))
    print('모두 통과' if not n else f'실패 {n}'); sys.exit(bool(n))
