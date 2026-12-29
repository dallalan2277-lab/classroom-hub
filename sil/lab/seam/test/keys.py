# 단추, 자판, 움직임 줄이기, 크기 바꾸기, 방법 바꾸기
from common import *
W,H=1180,820; R={}
with sync_playwright() as p:
    b,c,pg,err=open_page(p,W,H); pg.wait_for_timeout(500); pg.keyboard.press('Enter'); ph(pg,'gate'); pg.wait_for_timeout(400); R['자판으로 앉기']=True
    pg.keyboard.down(' '); pg.wait_for_timeout(500); pg.keyboard.up(' '); pg.wait_for_timeout(500); R['짧게 누르면 제자리']=pg.evaluate('seam.G.ph')
    pg.keyboard.down(' '); pg.wait_for_timeout(1700); pg.keyboard.up(' '); ph(pg,'act'); R['자판으로 들어가기']=True; pg.wait_for_timeout(300)
    pg.evaluate('document.querySelector("#say").focus()'); pg.keyboard.down(' '); pg.wait_for_function('seam.A.seq&&seam.A.seq.run&&seam.A.seq.raw>2.2',timeout=20000); pg.keyboard.up(' '); pg.wait_for_selector('.opt'); R['자판으로 붙들기']=pg.evaluate('seam.A.D.found.air')
    pg.click('[data-way=yarn]'); pg.wait_for_timeout(2300); R['활동 안에서 나로 바꾸기']=pg.evaluate('[seam.G.way,seam.G.z,seam.G.ph]'); pg.click('[data-way=wall]'); pg.wait_for_timeout(2300); R['다시 가로']=pg.evaluate('[seam.G.way,seam.G.z]')
    pg.set_viewport_size({'width':820,'height':1180}); pg.wait_for_timeout(700); pg.set_viewport_size({'width':W,'height':H}); pg.wait_for_timeout(500)
    pg.click('#btPrev'); ph(pg,'gate'); pg.wait_for_timeout(600); pg.click('#btDo'); ph(pg,'act'); R['단추를 톡 눌러 들어가기']=True; pg.wait_for_timeout(300)
    x=pg.locator('#btDo').bounding_box(); pg.mouse.move(x['x']+20,x['y']+20); pg.mouse.down(); pg.wait_for_timeout(200); pg.mouse.up(); R['오류']=err[:]; b.close()
    b,c,pg,err=open_page(p,W,H,'',reduced_motion='reduce'); sit(pg); pull(pg,W,H); ph(pg,'act'); pg.wait_for_timeout(700); pg.click('#btPrev'); ph(pg,'gate'); pg.wait_for_timeout(500); R['움직임 줄이기']=[pg.evaluate('seam.G.ph'),err]; b.close()
print(json.dumps(R,ensure_ascii=False,indent=1))
