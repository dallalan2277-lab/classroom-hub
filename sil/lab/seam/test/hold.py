# 붙들기가 baroque처럼 되는지: 일찍 놓기, 조금 버티기, 못 견디고 놓기, 고르기, 기록
from common import *
way=sys.argv[1]; W,H=1180,820
with sync_playwright() as p:
    b,c,pg,err=open_page(p,W,H,'?way=yarn' if way=='yarn' else ''); R={}
    pg.evaluate("localStorage.setItem('baroque-v1','x'); localStorage.removeItem('sil-seam-v1')"); born=pg.evaluate('__born'); sit(pg)
    pull(pg,W,H,.4); pg.wait_for_timeout(700); R['덜 당기면 제자리']=pg.evaluate('seam.G.ph')=='gate'
    pull(pg,W,H); ph(pg,'act'); pg.wait_for_timeout(300)
    hold(pg,W,H,.4); pg.wait_for_timeout(150); R['0에서']=pg.inner_text('#where')
    hold(pg,W,H,1.3); pg.wait_for_timeout(150); R['1에서']=pg.inner_text('#where')
    hold(pg,W,H,2.4); pg.wait_for_selector('.opt'); R['고르기']=pg.eval_on_selector_all('.opt','e=>e.map(x=>x.textContent)')
    R['기록']=pg.evaluate("JSON.parse(localStorage.getItem('sil-seam-v1')).found"); pg.click('.opt[data-i="0"]'); pg.wait_for_timeout(300); R['까닭']=pg.inner_text('#where')
    pg.click('.opt[data-i="2"]'); pg.wait_for_timeout(5200); R['공개']=pg.eval_on_selector_all('.mk','e=>e.map(x=>x.textContent)')
    pg.click('#btDo'); ph(pg,'gate'); pg.wait_for_timeout(700); R['매듭']=pg.eval_on_selector_all('.mk','e=>e.map(x=>x.textContent)'); R['글']=pg.inner_text('#tale')
    pull(pg,W,H); ph(pg,'act'); pg.wait_for_timeout(500); pg.click('#btPrev'); ph(pg,'gate'); R['중간에 나오기']=pg.evaluate("document.querySelector('#tale').dataset.t")
    R['새로고침 없음']=born==pg.evaluate('__born'); R['장치']=pg.evaluate('({...__C,canvas:document.querySelectorAll("canvas").length,glerr:seam.L.gl.getError()})'); R['baroque 기록 그대로']=pg.evaluate("localStorage.getItem('baroque-v1')")=='x'; R['저장 이름']=pg.evaluate('Object.keys(localStorage)'); R['오류']=err
    print(way,json.dumps(R,ensure_ascii=False,indent=1)); b.close()
