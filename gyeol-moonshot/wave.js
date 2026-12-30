'use strict';
// 음을 놓는 면은 정사영. 각 현의 배음·감쇠를 뒤쪽 메시의 깊이로 보낸다.
class Loom{
 constructor(){
  this.sheet=document.querySelector('#water');this.c=document.querySelector('#scene').getContext('2d');
  this.film=new Daylight(this.sheet);this.quality=1;this.ints=[];this.budget=[];this.springs=new Map();this.prev=0;this.frame=0;this.visible=true;
  this.want=()=>{if(!this.frame&&this.visible&&!document.hidden)this.frame=requestAnimationFrame(t=>this.paint(t))};
  this.sheet.onwebglcontextlost=e=>{e.preventDefault();this.gl=null;this.want()};
  this.sheet.onwebglcontextrestored=()=>{this.init();this.want()};
  this.resize=()=>{
    const r=this.c.canvas.getBoundingClientRect();this.w=r.width;this.h=r.height;this.m=this.w*(innerWidth<=760?.01:.05);this.dx=(this.w-2*this.m)/4;
    this.dpr=Math.min(window.devicePixelRatio||1,2);
    for(let el of [this.c.canvas]){el.width=Math.round(this.w*this.dpr);el.height=Math.round(this.h*this.dpr)}
    this.c.setTransform(this.dpr,0,0,this.dpr,0,0);this.want()
  };
  new ResizeObserver(this.resize).observe(this.c.canvas);
  new IntersectionObserver(entries=>{this.visible=entries[0].isIntersecting;this.want()}).observe(this.c.canvas);
  this.resize();if(!reduced&&!light)this.init()
 }
 init(){}
 x(i){return this.m+(i+.5)*this.dx}
 y(n){return this.h*(.488-(n-2)*.115)}
 my(n){return this.h*(.843-(n-4)*.077)}
 tick(i){return this.m+(i+.5)*this.dx/8}
 strike(i,v){this.film.start();if(!reduced&&!light)this.springs.set(i*3+v,{start:performance.now()});this.want()}
 impulse(i,v,t){const a=this.springs.get(i*3+v);if(!a)return 0;let s=(t-a.start)/1000;if(s>1.13){this.springs.delete(i*3+v);return 0}return Math.exp(-s*3.6)*(.93+.17*Math.cos(22*s))}
 paint(t){
  this.frame=0;if(!this.visible||document.hidden)return;
  const stamp=performance.now(),c=this.c,w=this.w,h=this.h,gl=this.gl;
  const r=audio.run,loc=audio.locate(),p=loc&&!r.blind?{...loc}:null;
  if(p&&r.pair)p.bar=r.places[loc.bar];if(p&&r.blend)p.bar=r.slot+(r.pos>=.5?4:0);
  if(loc)follow(loc);
  if(!reduced&&Math.abs(camera-depthTarget)>.002){camera+=(depthTarget-camera)*.19;this.want()}else camera=depthTarget;
  c.clearRect(0,0,w,h);
  const flock=[],blend=folded&&r?.blend&&!r.waiting,wet=blend?r.pos:0;const song=viewBars(),drawMode=tool!=='pull',focus=sel%4;
  if(p&&r.pair)song[p.bar%4]=r.bars[loc.bar];
  this.film.draw(t,song,p,[0,1,2].map(v=>song.map((_,i)=>this.impulse(i,v,t))),this);
  const line=(x,y,b,d,col,l=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(b,d);c.lineWidth=l;c.strokeStyle=col;c.stroke()};
  const ring=(x,y,r,col,fill,l=1)=>{c.beginPath();c.arc(x,y,r,0,2*Math.PI);if(fill){c.fillStyle=fill;c.fill()}if(col){c.lineWidth=l;c.strokeStyle=col;c.stroke()}};
  c.textAlign='center';c.textBaseline='middle';c.font='600 13px Wanted,sans-serif';
  c.setLineDash([3,5]);
  for(let i=1;i<4;i++){let x=this.m+i*this.dx;line(x,3,x,h-3,'#56371547')}
  c.setLineDash([]);
  for(let i=0;i<4;i++){
   let x=this.x(i);for(let n=0;n< (drawMode?11:7);n++){
    let y=drawMode?this.my(n+4):this.y(n-1);
    if(drawMode||vocal)line(x-4,y,x+4,y,'#5637156b',1.2);
    if(!drawMode&&i===focus&&vocal&&!song[i].h.includes(n-1)){
     c.fillStyle='#505a65';c.fillText(syll(n-1),x-32,y)
    }
   }
   if(drawMode)for(let j=1;j<4;j++){let u=this.m+(i+j/4)*this.dx;line(u,14,u,h-14,'#22324314')}
  }
  for(let v=0;v<3;v++){
   const H=song.map(b=>this.y(b.h[v])),A=song.map((_,i)=>this.impulse(i,v,t));
   const hot=v===voice&&!drawMode?focus:-4;

   c.save();c.globalAlpha=drawMode?.23:1;
   const path=(ar,col,thick,dx=0)=>{c.beginPath();c.moveTo(0,ar[0]);for(let i=0;i<3;i++){
     let x=this.x(i)+dx,d=this.dx;
     c.lineTo(x+.32*d,ar[i]);c.bezierCurveTo(x+.54*d,ar[i],x+.46*d,ar[i+1],x+.68*d,ar[i+1])
    }c.lineTo(w,ar[3]);c.strokeStyle=col;c.lineWidth=thick;c.stroke()};
   if(blend){
    const a=doc.bars.slice(0,4).map(b=>this.y(b.h[v])),b=doc.bars.slice(4).map(b=>this.y(b.h[v]));
    c.save();c.globalAlpha=1-wet;path(a,'#163b70',2.25);c.globalAlpha=wet;path(b,'#9c371c',2.25);c.restore()
   }else if(folded){
    let G=otherBars().map(b=>this.y(b.h[v]));
    const shift=(reduced?0:camera)*19;
    G.forEach((y,i)=>{
     if(H[i]===y)return;
     let x=this.x(i),s=this.dx*.34;
     const grad=c.createLinearGradient(x,H[i],x+shift,y);
     grad.addColorStop(0,'#ed5a1e75');grad.addColorStop(1,'#e9833420');
     c.fillStyle=grad;c.beginPath();c.moveTo(x-s,H[i]);c.lineTo(x+s,H[i]);c.lineTo(x+shift+s*.77,y);c.lineTo(x+shift-s*.77,y);c.fill();
     for(let k=-4;k<=4;k++)line(x+k*s/4,H[i],x+shift+k*s*.77/4,y,'#92401147')
    });
    c.setLineDash([5,5]);path(G,'#556366',1.4);c.setLineDash([]);
    G.forEach((y,i)=>{if(H[i]!==y){
      const x=this.x(i)+camera*(w<700?36:55);line(this.x(i),H[i],x,y,'#ae3510',2);ring(x,y,13,'#2c4660','#fff9e5',1.7);
      c.fillStyle='#314253';c.fillText(syll(otherBars()[i].h[v]),x,y)
    }})
   }
   if(!blend)path(H,'#3c352e',1.9);
   for(let i=0;i<4;i++){
    const x=this.x(i),y=H[i],key=p&& !drawMode?i===p.bar%4&&v===[0,1,2,1,0,2,1,2][p.beat]:i===hot;
    if(key&&!blend){
     line(x-.31*this.dx,y,x+.31*this.dx,y,'#ca3616',2.9);
     const orig=previous?.[sel]?.h[v];
     const to=orig!=null&&orig!==song[i].h[v]?orig:(step===0&&sel===1&&voice===2&&song[1].h[2]===4?5:null);
     if(to!=null&&!folded&&!r){
      let yy=this.y(to);if(yy<y)yy=Math.max(16,yy-Math.min(22,this.h*.054));c.setLineDash([3,4]);line(x,y,x,yy,'#b93f16',2);ring(x,yy,14,'#9e341a','#fff9df',1.7);c.setLineDash([]);
      if(!song[i].h.includes(to)&&!vocal){c.fillStyle='#963207';c.fillText(syll(to),x,yy)}
     }
    }
    if(A[i]>.04){this.want()}
    const pad=pads[i*3+v];
    if(!drawMode){
     const near=song[i].h.some((pitch,j)=>j!==v&&Math.abs(pitch-song[i].h[v])===1);
     const scale=clamp(Math.min(this.dx/113,h/384),.64,1.13)*(near?.78:1);
     const flip=(i+v)%3===1?-1:1,shift=near?(v===1?11:-11):0;
     const hop=!reduced?A[i]*(8+5*Math.sin((t%1000)/52)):0;
     const yy=Math.max(31*scale+1,y-20*scale-hop);
     if(r?.pair)pad.textContent=syll(song[i].h[v]);
     pad.style.left=(x+shift)+'px';pad.style.top=(y-19*scale)+'px';
     if(blend&&doc.bars[i].h[v]!==doc.bars[i+4].h[v]){
      for(let j=0;j<=1;j++){
       const n=doc.bars[i+j*4].h[v],weight=j?wet:1-wet;
       let px=x+(j?1-wet:-wet)*Math.min(41,this.dx*.34);
       const py=Math.max(32,this.y(n)-19*scale-hop*weight);
       flock.push({args:[px,py,v,n,false,A[i]*weight,flip,scale*(.72+.28*weight),false],alpha:.14+.86*weight})
      }
     }else flock.push({args:[x+shift,yy,v,song[i].h[v],key&&!blend,A[i],flip,scale,A[i]>.75],alpha:1})
    }
   }
   c.restore()
  }
  if(drawMode){
   for(let n=4;n<=14;n++){let y=this.my(n);if(w>720){c.fillStyle='#435660';c.fillText(syll(n),this.m*.48,y)}}
   const x=this.tick(beat+focus*8),y=this.my(cursor);
   c.setLineDash([3,3]);line(x,3,x,h-3,'#6d6c6990');c.setLineDash([]);ring(x,y,12,'#a53a0e',null,1.7)
  }
  const melody=(b,old)=>{
   let last;
   b.flatMap(x=>x.m).forEach((n,j)=>{
    if(n==null||old&&song[j>>3].m[j%8]===n){last=null;return}
    let x=this.tick(j)+(old?camera*15:0),y=this.my(n),accent=p&&p.bar%4===Math.floor(j/8)&&p.beat===j%8;
    const tint=old?'#5d6a7780':drawMode?'#8e2d1e':'#144785';
    if(last)line(last.x,last.y,x,y,tint,old?1.5:3.4);
    ring(x,y,accent?10:clamp(this.dx/37,4,7),old?'#6b7479':'#fffdf7',old?'#f8f7f2':accent?'#ed5519':tint,1.6);
    last={x,y}
   })
  };
  c.save();if(!drawMode)c.globalAlpha=.68;
  if(blend){
   c.globalAlpha=1-wet;melody(doc.bars.slice(0,4),false);c.globalAlpha=wet;melody(doc.bars.slice(4),false)
  }else{if(folded)melody(otherBars(),true);melody(song,false)}c.restore();
  for(const item of flock){c.save();c.globalAlpha=item.alpha;bird(c,...item.args);c.restore()}
  if(p){
   const ix=p.bar%4,actual=r.pair?r.bars[loc.bar]:r.bars[p.bar],xx=this.m+this.dx*(ix+(reduced?.5:p.phase));
   if(!reduced){let grad=c.createLinearGradient(xx-65,0,xx,0);grad.addColorStop(0,'#ef662000');grad.addColorStop(1,'#ef66201e');c.fillStyle=grad;c.fillRect(xx-65,0,65,h);line(xx,1,xx,h,'#923816',2)}
   for(let v=0;v<3;v++){
    let y=blend?this.y(doc.bars[ix].h[v]*(1-wet)+doc.bars[ix+4].h[v]*wet):this.y(actual.h[v]);ring(xx,y,5,ink,'#fc6546',1.7)
   }
   if(!reduced&&actual.m[p.beat]!==null&&!blend){
    const m=actual.m[p.beat],n=actual.m[p.beat+1]??m,phase=p.phase*8-p.beat,yy=this.my(m+(n-m)*phase)-15-Math.sin(phase*Math.PI)*9;
    c.save();c.translate(xx,yy);c.rotate(Math.atan2(m-n,2)*.48);c.scale(w<600?.66:.89,w<600?.66:.89);
    const {path}=art(c);path('M-16 -9L18 -2L-9 10L-4 0Z',cream,1.65);path('M-9 10L-7 2L18 -2L-4 0Z','#fc7855',1.25);
    c.restore()
   }
  }
  if(folding>0){
   // 각 마디가 같은 가로 위치에서 x축 주위로 펼쳐진다. 가까운 모서리를 크게 투영한다.
   c.fillStyle='rgba(255,231,157,'+Math.min(.69,folding*2.1)+')';c.fillRect(0,0,w,h);
   for(let i=0;i<4;i++){
    let f=clamp(4*folding-(3-i),0,1);if(!f)continue;
    const xx=this.x(i),b=song[i],angle=(1-f)*1.48;
    const project=(x,y)=>{
      let z=(h-y)*Math.sin(angle),scale=1/(1-z/(4.8*h));
      return [xx+(x-xx)*scale*.965,h-5-(h-y)*Math.cos(angle)*scale*.966]
    };
    const point=(x,y)=>c.lineTo(...project(x,y));
    c.save();c.beginPath();point(xx-this.dx*.475,14);point(xx+this.dx*.475,14);point(xx+this.dx*.475,h-4);point(xx-this.dx*.475,h-4);c.closePath();
    c.fillStyle='#fff8dc';c.fill();c.strokeStyle=ink;c.lineWidth=1.7;c.stroke();c.clip();
    if(f>.29){
     // 박자선·음표·계이름이 종이의 같은 지역 좌표계와 원근 투영을 쓴다.
     const col=u=>xx+(u/8-.5)*this.dx*.95;
     const row=y=>56+(h-116)*clamp(y/h,0,1);
     for(let u=1;u<8;u++)line(...project(col(u),53),...project(col(u),h-53),u===4?'#bba873':'#e4d8b3',u===4?1.6:1);
     c.fillStyle=ink;c.font='800 '+(w<600?14:18)+'px Wanted,sans-serif';c.fillText((i+5)+'마디',...project(xx,34));
     if(f>.56){
      c.beginPath();point(col(0),h-49);point(col(8),h-49);point(col(8),h-4);point(col(0),h-4);c.closePath();c.fillStyle='#253048';c.fill();
      c.fillStyle='#fff8dc';c.font='730 '+(w<600?13:16)+'px Wanted,sans-serif';c.fillText((i+1)+'마디 복사',...project(xx,h-27))
     }
     for(let v=0;v<3;v++){
      let y=row(this.y(b.h[v]));line(...project(col(0),y),...project(col(8),y),'#626773',1.5);
     }
     let prev=null;b.m.forEach((n,j)=>{if(n===null){prev=null;return}let q=project(col(j+.5),row(this.my(n)));
      if(prev)line(...prev,...q,'#085ead',3);ring(...q,w<600?3.2:5,cream,'#085ead',1.4);prev=q
     })
     for(let v=0;v<3;v++){
      const pt=project(xx,row(this.y(b.h[v])));ring(...pt,Math.min(14,this.dx*.115),'#222638',[cream,'#ff9c77','#ffe988'][v],1.5);
      if(f>.61){c.font='750 '+(w<600?12:15)+'px Wanted,sans-serif';c.fillStyle=ink;c.fillText(syll(b.h[v]),...pt)}
     }
    }
    c.restore()
   }
  }
  if(this.springs.size)this.want();
  if(r&&!r.waiting&&!r.blind){if(!reduced&&!light&&this.quality)this.want();else if(!this.slow)this.slow=setTimeout(()=>{this.slow=null;this.want()},100)}
  if(this.prev&&t-this.prev<150&&this.frame){this.budget.push(Math.max(t-this.prev,performance.now()-stamp));
    if(this.budget.length>=35){let mean=this.budget.reduce((a,b)=>a+b)/this.budget.length;this.budget=[];if(mean>40&&this.quality>0&&!reduced){this.quality=Math.max(0,this.quality-.5);this.want()}}}
  this.prev=t
 }
}
