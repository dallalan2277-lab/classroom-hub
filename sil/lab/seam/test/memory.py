# 열 번 오가며 기억이 얼마나 느는지: 매번 붙들고, 놓고, 고르고, 나오기까지
from common import *
way=sys.argv[1]; N=int(sys.argv[2]); W,H=1180,820
with sync_playwright() as p:
    b,c,pg,err=open_page(p,W,H,'?way=yarn' if way=='yarn' else ''); cd=c.new_cdp_session(pg); cd.send('HeapProfiler.enable')
    def m():
        for _ in range(3): cd.send('HeapProfiler.collectGarbage')
        return round(cd.send('Runtime.getHeapUsage')['usedSize']/1048576,3)
    sit(pg); A=[]
    for i in range(N+1):
        pull(pg,W,H,steps=8,ms=16); ph(pg,'act'); pg.wait_for_timeout(100); hold(pg,W,H,2.05); pg.wait_for_selector('.opt').dispose(); pg.click('.opt[data-i="2"]'); pg.wait_for_timeout(500); pg.click('#btDo'); ph(pg,'gate'); pg.wait_for_timeout(350); A.append((m(),pg.evaluate('[__C.buf,__C.vao,__C.tex,__C.prog,__C.ac,__C.gl,document.getElementsByTagName("*").length]')))
    print(way,'첫 바퀴 뒤',A[0],'\n열 바퀴 더',A[-1],'\n늘어난 MB',round(A[-1][0]-A[0][0],3),'\n',[a[0] for a in A],err[:4]); b.close()
