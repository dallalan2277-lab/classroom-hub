'use strict';
// 여울 마을. 구면 위의 집과 나무는 마디를 따라 돌고, 앞뒤 프레이즈를 옮기면 시차가 달라진다.
const ink='#292b3b',red='#fb6546',blue='#1767d7',cream='#fff9e8',leaf='#58ae78',butter='#ffcf36';
const circle=2*Math.PI;
function art(c){
 const paint=(fill,l=1.45,stroke=ink)=>{if(fill){c.fillStyle=fill;c.fill()}if(l){c.lineWidth=l;c.strokeStyle=stroke;c.stroke()}};
 const oval=(x,y,w,h,f,l=1.4,s=ink)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,circle);paint(f,l,s)};
 const path=(d,f,l=1.4,s=ink)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(l){c.strokeStyle=s;c.lineWidth=l;c.stroke(p)}};
 const box=(x,y,w,h,r,f,l=1.4,s=ink)=>{c.beginPath();c.roundRect(x,y,w,h,r);paint(f,l,s)};
 const place=(x,y,k,a=0)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k)};
 return {oval,path,box,place,paint}
}
function cloud(c,x,y,k,flip=1){
 const {path,place}=art(c);
 place(x,y,k);c.scale(flip,1);
 path('M-88 12C-101 9 -91 -2 -73 -2Q-69 -21 -43 -16C-41 -45 -2 -50 10 -27C29 -36 53 -25 50 -7Q78 -10 81 4C95 5 102 13 84 14L-76 14Z','#fffbea',0);
 path('M-77 22H-48M-37 22H9M51 21H83',null,3,'#fffbea');
 c.restore()
}
function house(c,k,t,tone){
 const {path,box,oval}=art(c);let side=k%2===0;
 let wall=[cream,'#f99977','#8ecada','#ffe788','#fff8ed','#f5abcb'][k%6],tile=[red,blue,'#f67848','#cc4835','#197d99'][k%5];
 path('M-19 3L-19 -50L-3 -69L17 -49L17 3Z',wall);
 path('M17 -49L29 -46V1L17 3Z',side?'#e6a365':'#efc99f');
 if(k%3!==2)box(9,-67,7,17,0,wall);
 path('M-2 -70L13 -68L33 -46L17 -47Z',tile);
 if(k%3===0){
  path('M-22 -48V-56H-15V-62H-9V-69H-4V-75H3V-68H9V-62H14V-56H20V-48H-22Z',wall);
  path('M-16 -45H16',null,2)
 }else path('M-23 -49L-2 -74L21 -49L18 -45L-2 -66L-20 -45Z',tile);
 oval(-2,-53,3.6,3.6,side?blue:cream,1.3);
 for(let row=0;row<2;row++)for(let i=0;i<3;i++){
  let x=-14+10*i,y=-40+15*row;
  box(x,y,6.4,10,.8,tone>.45?'#ffdb3b':side?'#27527d':'#fff6d7',1.05);
  path('M'+x+' '+(y+4)+'h6.4',null,1)
 }
 box(-6,-12,9,15,2.6,tile,1.3);oval(.5,-5,.9,.9,cream,0);
 if(k%3!==2){for(let i=0;i<2;i++){const q=t*.24+i*.65;oval(12+Math.sin(q)*6,-70-9*i+Math.cos(q)*3,4+i*1.9,3+i*2,'#fff8e3',0)}}
}
function mill(c,angle){
 const {path,box,oval}=art(c);
 path('M-19 3L-10 -58H10L20 3Z',cream);
 box(-5,-12,10,13,2,blue);box(-4,-27,8,8,1,'#6fcce0');
 path('M-16 -51Q-16 -68 0 -71Q17 -67 16 -51Z',red);
 c.save();c.translate(0,-52);c.rotate(angle);
 for(let i=0;i<4;i++){
  path('M0 0L0 -49H-9L-6 -15H0',cream);
  path('M-8 -42H0M-7 -34H0M-6 -26H0M-6 -19H0',null,.85);c.rotate(Math.PI/2)
 }
 oval(0,0,4,4,butter);c.restore()
}
function tree(c,k){
 const {path,oval}=art(c);
 oval(0,-21,11+k%3*2,15+k%4*3,k%2?'#4eae72':'#91c958');
 path('M0 0V-26M0 -19L5 -24M0 -14L-5 -20',null,1.55)
}
function bird(c,x,y,v,n,focus,flap,dir,k,peek,ghost=false){
 const {path,oval,place}=art(c);
 const colors=[[cream,'#61a2e5'],['#ff9c77','#f56249'],['#ffe988','#ef9940']][v];
 place(x,y,k,flap*.095*dir);
 c.scale(dir,1);
 c.lineCap='round';c.lineJoin='round';
 const [body,wing]=colors;
 if(ghost)c.globalAlpha=.43;
 if(focus&&!ghost){oval(0,0,33,32,'#fff9ecbb',0);c.setLineDash([3,5]);oval(0,0,33,32,null,1.3);c.setLineDash([])}
 // 꼬리와 발
 path('M-14 5Q-29 -2 -31 3Q-29 7 -25 10Q-31 9 -29 13Q-24 18 -12 13Z',wing,1.85);
 path('M-6 16V24L-10 25M7 16V24L3 25',null,2);
 if(v===2){
  path('M-6 -17Q-17 -33 -6 -29L0 -21Q-1 -36 6 -30L6 -18',wing,1.65)
 }else if(v===1)path('M-8 -15Q-18 -26 -10 -24L-6 -22Q-10 -31 -3 -28L2 -19',body,1.8);
 path('M-21 5C-23 -5 -17 -21 -3 -22C13 -25 22 -11 22 2C23 12 16 20 2 20C-11 21 -20 16 -21 5Z',body,1.86);
 if(v===0){
  path('M-19 -9Q-15 -25 -1 -24Q12 -23 17 -13Q9 -16 5 -10Q-1 -15 -6 -9Q-9 -4 -19 -9Z','#83bcec',1.42)
 }
 c.save();c.translate(-14,4);c.rotate(flap*1.4);
 path('M3 -4Q-1 -7 -11 0Q-13 5 -8 5Q-10 12 -5 9Q-3 13 1 7Q5 3 3 -4Z',wing,1.63);c.restore();
 if(peek){
  path('M-4 -7q2 -4 5 0M11 -8q2 -4 5 0',null,1.9)
 }else{
  oval(-2,-7,1.85,2.55,ink,0);oval(13,-8,1.85,2.55,ink,0)
 }
 oval(-8,-3,3.7,1.85,v===1?'#ea544a':'#ff9177',0);
 oval(17,-4,3,1.7,'#ff9474',0);
 path(flap>.38?'M3 -4L7 -7L11 -4L7 1Z':'M3 -5L7 -7L11 -5L7 -2Z',flap>.38?red:'#f18a32',1.33);
 c.scale(dir,1);
 c.fillStyle='#18273a';c.font='820 16px Wanted, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(syll(n),3*dir,9);
 if(flap>.12&&!ghost){
  c.save();c.globalAlpha=flap;path('M-25 -14l-7 -5M-19 -24l-5 -8M24 -13l6 -5',null,2.5);c.restore()
 }
 c.restore()
}
class Daylight{
 constructor(canvas){
  this.canvas=canvas;this.ctx=canvas.getContext('2d');this.lifetime=0;this.until=performance.now()+1350;this.last=0;this.peak=0;this.camera=0;this.wind=0;this.hue=0;this.turn=0
 }
 start(s=1.2){this.until=Math.max(this.until,performance.now()+s*1000);this.peak=.95}
 draw(t,song,p,amps,o){
  const c=this.ctx,w=this.canvas.clientWidth,h=this.canvas.clientHeight;
  const active=!!p||t<this.until||drag||Math.abs(this.camera-camera)>.003||Math.abs(this.hue-(this.goal??0))>.004;
  let dt=Math.min(.056,(t-this.last)/1000);this.last=t;
  const motion=!reduced&&!light;
  if(motion&&active)this.lifetime+=dt;
  const next=p?(p.bar%4+p.phase)/4:(sel%4+.5)/4;
  const lerp=motion?Math.min(.9,dt*6):1;
  this.camera+=(camera-this.camera)*lerp;
  if(p&&!reduced)this.turn+=(p.k/32-this.turn)*lerp;
  else this.turn+=(next-this.turn)*lerp;
  this.wind+=((song.reduce((a,b)=>a+b.h[2]-4,0)*.4+folding*2)-this.wind)*lerp;
  const hue=step===2?.4:step===3?(sel>=4?.83:.43):step===1?.22:Math.max(0,(song[sel%4].h[2]-4)*.26);
  this.goal=hue;this.hue+=(hue-this.hue)*lerp;this.peak*=Math.exp(-dt*3);
  const k=Math.min(1,w/1050),dpr=Math.min(devicePixelRatio,o.quality<1?1:1.65);
  if(this.canvas.width!==Math.round(w*dpr)||this.canvas.height!==Math.round(h*dpr)){this.canvas.width=Math.round(w*dpr);this.canvas.height=Math.round(h*dpr)}
  c.setTransform(dpr,0,0,dpr,0,0);c.lineJoin='round';c.lineCap='round';
  const {path,oval,place,box}=art(c),s=this.lifetime,v=this.hue;
  c.fillStyle='rgb(255,'+Math.round(225-34*v)+','+Math.round(96+42*v)+')';c.fillRect(0,0,w,h);
  const floor=w<761?document.getElementById('stage').getBoundingClientRect().bottom-this.canvas.getBoundingClientRect().top+19:h-40-(folded?53:0),swell=Math.min(w*.078,62),spin=this.turn*.41+this.camera*.095+this.wind*.028;
  const ground=x=>floor-swell*(1-((x-w/2)/(w/2))**2);
  // 먼 구름과 해
  const cm=Math.max(.42,k),drift=Math.sin(s*.39)*32+24*this.camera+13*this.wind;
  cloud(c,w*.026+drift,h*.36,cm*1.47);
  cloud(c,w*.72-drift*.46,h*.18,cm*.85,-1);
  cloud(c,w*.95+drift*.48,h*.56,cm*1.3,-1);
  cloud(c,w*.297+drift*.84,h*.692,cm*.76);
  const sunX=w*(.941+.006*spin),sunY=h*(w>760?.28+.012*v:.362+.012*v);
  place(sunX,sunY+this.peak*3,cm*(.92+.082*this.peak));c.save();c.rotate(s*.09);
  for(let i=0;i<16;i++){box(-2,-57,4,11,2,'#fa8537',0);c.rotate(circle/16)}
  c.restore();oval(0,0,39,39,'#ff9446',1.6);oval(-10,-2,2.5,4,ink,0);oval(10,-2,2.5,4,ink,0);
  path('M-5 6q5 7 10 0',null,1.9);oval(-19,5,5,2.7,'#ff6844',0);oval(19,5,5,2.7,'#ff6844',0);c.restore();
  if(w>670){cloud(c,sunX+51+drift*.43,sunY+40,cm*.49)}
  // Small half-circle flocks flying across the open sky.
  for(let i=0;i<3;i++){
   place(w*(.192+.038*i)+drift,h*(.285+.025*Math.cos(i*4))+2*Math.sin(s*4+i),cm*(.6+i*.1));
   c.scale(1,1+.5*Math.sin(s*4+i));path('M-8 -4Q-1 -4 0 2Q2 -5 9 -4',null,2.2);c.restore()
  }
  // 구면에 놓인 마을을 투영한다.
  const n=Math.max(10,Math.round(w/61)),cameraRadius=w*.83;
  const landscape=(layer)=>{
   const elements=[];
   for(let i=0;i<n*2;i++){
    const theta=(i-n)*1.55/n+spin*(layer?.57:1)+.022*this.wind;
    const x=w*.5+Math.sin(theta)*cameraRadius;
    if(x< -90||x>w+90||Math.cos(theta)<0)continue;
    const depth=Math.cos(theta),y=ground(x)+2+layer*7;
    elements.push({i,x,y,depth,theta})
   }
   for(let {i,x,y,depth,theta} of elements){
    let j=(i*13+layer*7)%37;
    const sz=(.56+(j%5)*.069)*Math.max(.60,k)*depth;
    place(x,y,sz*(layer?1.04:.77),.29*theta);
    if(layer){
     if(j%7===3)mill(c,s*1.1+this.turn*3);else if(j%3!==0)house(c,j,s,amps[1][Math.min(3,Math.max(0,Math.floor(x/w*4)))]);else tree(c,j);
     if(j%4===0){place(24,0,.75);tree(c,j+3);c.restore()}
    }else{oval(0,-12,52,32,j%2?'#acd660':'#70c895',1.7)}
    c.restore()
   }
  };
  landscape(0);landscape(1);
  c.beginPath();c.moveTo(-2,h+4);for(let i=-1;i<=w+4;i+=6)c.lineTo(i,ground(i));c.lineTo(w+8,h+4);
  c.closePath();c.fillStyle='#3e96f4';c.fill();c.strokeStyle=ink;c.lineWidth=1.75;c.stroke();
  for(let i=0;i<14;i++){
   let x=((i+.5)*w/14+spin*112)%w,y=ground(x)+10+((i*31)%24);
   place(x,y,.66+.28*(i%3),0);
   path('M-9 0q4 5 9 0q4 5 9 0',null,1.9,'#bceafd');c.restore()
  }
  if(active&&motion)o.want()
 }
}
