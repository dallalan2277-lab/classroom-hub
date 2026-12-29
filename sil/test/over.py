"""page.mjs가 남긴 그림에 글과 단추를 대강 얹어 한 장으로 모아요.  python over.py 너비 높이 이름 칸수
글꼴 원본(Wanted Sans, OFL)은 저장소 밖: 환경 변수 SIL_FONTS 폴더의 wanted.ttf. 줄바꿈과 자리는 실제 화면과 조금 달라요."""
import sys,json,re,os
from PIL import Image,ImageDraw,ImageFont
W,H,out,cols=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],int(sys.argv[4]);H0=os.path.dirname(os.path.abspath(__file__));D=H0+'/out/';I=json.load(open(D+out+'.json'));F=os.path.join(os.environ.get('SIL_FONTS') or os.path.expanduser('~/Documents/BlenderAI/baroque/fonts'),'wanted.ttf');M=H0+'/../fonts/moirai.woff2';cl=lambda a,v,b:max(a,min(b,v))
def f(s,w=600):
    x=ImageFont.truetype(F,round(s));x.set_variation_by_axes([w]);return x
try:
    from fontTools.ttLib import TTFont
    t=TTFont(M);t.flavor=None;t.save(D+'moirai.ttf')
except Exception as e:print(e)
import numpy as np
def shade(im):
    a=np.asarray(im).astype(float);yy,xx=np.mgrid[0:H,0:W]
    if W/H<.95:
        v=np.clip((H-yy)/(.52*H),0,1);k=np.interp(v,[0,.55,1],[.88,.6,0])
    else:
        r=np.hypot(xx/(.62*W),(H-yy)/(.78*H));k=np.interp(r,[0,.38,.72],[.86,.55,0])
    k=k[...,None];return Image.fromarray((a*(1-k)+np.array([6,5,5])*k).astype('uint8'))
port=W/H<.95;low=H<=519;ims=[]
for i,o in enumerate(I):
    im=Image.open(f'{D}{out}-{i}.png').convert('RGB').resize((W,H),Image.LANCZOS);G=shade(im) if not o['say']=='' or True else im;im=G;L=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(L);ink=(251,242,224,255)
    vw=W/100;S={'k':cl(38,12*vw,96) if port else 34 if low else cl(40,5.4*vw,96),'b':cl(22,6*vw,42) if port else 20 if low else cl(23,2.35*vw,42),'s':cl(16,4.2*vw,26) if port else 15 if low else cl(17,1.35*vw,25),'w':cl(14,3.6*vw,20) if port else 14 if low else cl(16,1.1*vw,20)}
    x=18 if port else max(3.4*vw,18);mw=W-36 if port else W*(.38 if low else .31);rows=[]
    for c,t in re.findall(r'<p class="(\w)">(.*?)</p>',o['say']):
        ft=ImageFont.truetype(D+'moirai.ttf',round(S[c])) if c=='k' else f(S[c],800 if c=='b' else 600);lh=S[c]*{'k':1.12,'b':1.32,'s':1.55,'w':1.5}[c];m2=min(mw,29*S[c]) if c=='s' else mw
        for part in t.split('<br>'):
            cur=''
            for w in part.split(' '):
                if d.textlength((cur+' '+w).strip(),ft)>m2:rows.append((cur,ft,lh));cur=w
                else:cur=(cur+' '+w).strip()
            rows.append((cur,ft,lh))
        rows.append(('',ft,S[c]*.45))
    y=H-(max(.03*H,16)+74 if port else 14 if low else max(.036*H,20))-sum(r[2] for r in rows)
    for t,ft,lh in rows:
        if t:d.text((x,y),t,font=ft,fill=ink,stroke_width=0)
        y+=lh
    if o['on'] and o['tip']:d.text((o['tx'],o['ty']),o['tip'],font=f(cl(17,1.3*vw,24),800),fill=ink)
    if o['act']:
        ft=f(17 if low else cl(19,1.4*vw,28),800);w=d.textlength(o['act'],ft)+3*ft.size;h=48 if low else cl(54,4.4*vw,84);X=W-max(2.4*vw,16);Y=H-max(.03*H,16);d.rounded_rectangle([X-w,Y-h,X,Y],18,fill=(246,226,184,255));d.text((X-w/2,Y-h/2),o['act'],font=ft,fill=(42,26,12,255),anchor='mm')
        if o['back']:d.text((18 if port else X-w-12,Y-h/2),'이전 장면',font=f(16,700),fill=ink,anchor='lm' if port else 'rm')
    d.text((W-24,24),'소리 끄기   자료 출처',font=f(16,700),fill=ink,anchor='ra');im.paste(L,(0,0),L);ims.append(im)
k=min(1,1950/(cols*W));w,h=int(W*k),int(H*k);a=Image.new('RGB',(cols*w,-(-len(ims)//cols)*h))
for i,m in enumerate(ims):a.paste(m.resize((w,h),Image.LANCZOS),(i%cols*w,i//cols*h))
a.save(f'{D}{out}.png')
