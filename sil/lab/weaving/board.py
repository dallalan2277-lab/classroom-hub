# 칠판 화면 시험: 모둠 셋과 여덟, 지우기, 보기 번호, 모둠 쉬기, 베이스 빼기, 번호마다 다른 무늬. python board.py [그림을 둘 폴더]
import sys, os, json, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); U = os.environ.get('SIL_URL', 'http://localhost:8940/sil/lab/weaving/'); O = sys.argv[1] if len(sys.argv) > 1 else None; bad = []
def ok(c, t): print('통과' if c else '실패', t); c or bad.append(t)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required']); g = b.new_page(viewport={'width': 1920, 'height': 1080}); er = []; g.on('pageerror', lambda e: er.append(str(e)))
    ev = g.evaluate; w = lambda s, t=15000: g.wait_for_function(s, timeout=t); pic = lambda n: O and g.screenshot(path=f'{O}/{n}.png')
    g.goto(U + '?hand=b'); w('window.lab&&!document.querySelector("#menu").hidden'); g.click('#toboard'); w('lab.id=="enter"&&lab.F.o.un>.95')
    ev("window.L=[];const P=lab.S.play;lab.S.play=function(id,m,o){L.push([id,m,o.bus]);return P.apply(this,[id,m,o])};0")
    for d in '35853853': g.click(f'#pad [data-d="{d}"]'); g.wait_for_timeout(60)
    ok(ev('lab.F.band.length==1&&lab.F.band[0].D.length==8'), '큰 단추로 한 모둠의 번호를 넣음'); ok(not ev('document.querySelector("#act").hidden'), '한 모둠만 넣어도 울릴 수 있음')
    g.keyboard.press('8'); g.keyboard.press('3'); g.wait_for_timeout(200); ok(ev('document.querySelector("#act").hidden'), '번호를 넣는 중에는 울리기 단추가 숨음')
    for _ in range(2): g.click('#del')
    g.wait_for_timeout(200); ok(ev('lab.F.band.length==1'), '지우면 그 단이 사라짐')
    for n in range(2): g.click('#ex'); g.wait_for_timeout(1500)
    ok(ev('lab.F.band.length==3&&lab.F.band.every(b=>b.D.length==8)'), '보기 번호로 세 모둠'); ok(ev('Math.abs(lab.F.fell-1)<.01'), '세 단만으로 천이 다 참')
    g.click('#act'); w('lab.id=="ring"'); end3 = ev('lab.C.end*60/92'); g.wait_for_timeout(1500); h = [0, 0]; n0 = ev('L.length'); g.wait_for_timeout(12500); pic('board3'); ok(ev('lab.C.pos(0)>=0&&lab.C.pos(1)>=0&&lab.C.pos(2)>=0'), '세 모둠이 차례로 들어와 함께 울림')
    a = ev('lab.cloth(.5,.5)'); g.mouse.click(*a); g.wait_for_timeout(200); ok(ev('!!lab.C.off[1]'), '가운데 단을 누르면 그 모둠이 쉼'); g.mouse.click(*a); g.wait_for_timeout(100)
    g.click('#act'); g.wait_for_timeout(400); m = ev('L.length'); g.wait_for_timeout(1500); ok(ev(f'!L.slice({m}).some(x=>x[2]=="low")'), '베이스를 빼면 낮은 소리가 안 남'); g.click('#act'); g.click('#sub'); w('lab.id=="heard"'); g.wait_for_timeout(600); g.click('#sub'); w('lab.id=="enter"')
    for n in range(5): g.click('#ex'); g.wait_for_timeout(1350)
    ok(ev('lab.F.band.length==8&&lab.F.band.every(b=>b.D.length==8)'), '여덟 모둠까지 들어감'); g.keyboard.press('3'); g.wait_for_timeout(100); ok(ev('lab.F.band.length==8'), '아홉째는 들어가지 않음')
    ok(ev('(()=>{const s=new Set();for(let k=0;k<8;k++)s.add(lab.F.map.slice(k*24*144,(k+1)*24*144).join());return s.size})()') == 8, '번호 여덟 개가 모두 다른 무늬'); g.wait_for_timeout(700); pic('board8a')
    g.click('#act'); w('lab.id=="ring"'); end8 = ev('lab.C.end*60/92'); g.wait_for_timeout(17000); pic('board8'); ok(ev('[0,1,2,3,4,5,6,7].every(k=>lab.C.pos(k)>=0)'), '여덟 모둠이 함께 울림'); w('lab.id=="heard"', 30000); ok(True, f'카논이 저절로 끝남 (셋 {end3:.0f}초, 여덟 {end8:.0f}초)')
    ok(ev('Math.max(...lab.C.E.map(e=>e.m))<=88&&Math.min(...lab.C.E.map(e=>e.m))>=38'), '음이 악기의 소리 범위 안'); ok(not er, '오류 없음 ' + (er[0] if er else '')); b.close()
print('모두 통과' if not bad else f'실패 {len(bad)}')
