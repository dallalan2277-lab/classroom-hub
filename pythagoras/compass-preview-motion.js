/* Greek companions: scene-space walking and two-link pointing, no media/network. */
(function(){
'use strict';
if(window.PythMotion) return;
const NS='http://www.w3.org/2000/svg', D=document;
const mq=window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
let enabled=true,current=null,styles=null;
function svg(tag,attrs){const el=D.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el}
function getEl(v){try{return typeof v==='string'?D.querySelector(v):v}catch(e){return null}}
function installStyle(){
 if(styles) return;
 styles=D.createElement('style');styles.id='pyth-motion-style';
 styles.textContent=`
#pyth-motion-layer {position:fixed; inset:0; pointer-events:none!important; z-index:65; overflow:hidden; contain:strict;}
#pyth-motion-layer * {pointer-events:none!important; box-sizing:border-box}
#pyth-motion-layer .pg-walker {position:absolute;top:0;left:0;transform-origin:center bottom; transition-property:transform;transition-timing-function:cubic-bezier(.36,.04,.47,1);will-change:transform;}
#pyth-motion-layer .pg-figure {position:absolute;inset:0;transform-origin:50% 100%}
#pyth-motion-layer .pg-figure svg {display:block;width:100%;height:100%;overflow:visible}
#pyth-motion-layer .pg-arm {position:absolute;inset:0;display:block;width:100%;height:100%;overflow:visible}
#pyth-motion-layer .pg-walking .pg-figure {animation:pg-step .32s ease-in-out infinite alternate}
#pyth-motion-layer .pg-walking .pc-leg {transform-box:fill-box;transform-origin:50% 0;animation:pg-leg .32s ease-in-out infinite alternate;}
#pyth-motion-layer .pg-walking .pc-leg:nth-of-type(even) {animation-direction:alternate-reverse}
@keyframes pg-step {0%{translate:0 0;rotate:-1.8deg}100%{translate:0 -3px;rotate:1.8deg}}
@keyframes pg-leg {0%{transform:rotate(-8deg)}100%{transform:rotate(8deg)}}
@media(prefers-reduced-motion:reduce){#pyth-motion-layer *{animation:none!important;transition:none!important}}`;
 (D.head||D.documentElement).appendChild(styles);
}
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
function dims(){return {w:D.documentElement.clientWidth||window.innerWidth,h:D.documentElement.clientHeight||window.innerHeight}}
function overlap(x,y,w,h,b){return Math.max(0,Math.min(x+w,b.right)-Math.max(x,b.left))*Math.max(0,Math.min(y+h,b.bottom)-Math.max(y,b.top))}
function visible(e){if(!e||typeof e.getBoundingClientRect!=='function'||e.isConnected===false||e.closest('[hidden],[aria-hidden="true"]'))return false;const s=window.getComputedStyle(e);return s.visibility!=='hidden'&&s.display!=='none'&&parseFloat(s.opacity)!==0}
function edgeRect(e,sz){const r=e.getBoundingClientRect(),left=Math.max(3,r.left),right=Math.min(sz.w-3,r.right),top=Math.max(3,r.top),bottom=Math.min(sz.h-3,r.bottom);if(right-left<3||bottom-top<3)return null;return {left,right,top,bottom,w:right-left,h:bottom-top}}
function dock(role){return Array.from(D.querySelectorAll('[data-cast-role]')).find(e=>e.dataset.castRole===role&&visible(e))}
function lamp(layer,pt,mini){
 const span=D.createElement('span');span.className='pg-pin';span.style.cssText='position:absolute;border:2px solid #283e46;outline:2px solid #f5e8bf;border-radius:50%;width:16px;height:16px;background:transparent;transform:translate(-50%,-50%);left:'+pt.x+'px;top:'+pt.y+'px;';
 if(mini){span.style.width='14px';span.style.height='14px'}
 layer.appendChild(span);return span;
}
function pose(rect,sz,k,blocked){
 const W=120*k,H=170*k,cy=rect.top+rect.h*.5,cx=rect.left+rect.w*.5,candidates=[];
 // Sets the fingertip exactly on an edge. The body stays on the OUTSIDE.
 function add(px,py,sx,sy,sign){
 const x=clamp(sx-(sign>0?84:36)*k,4,sz.w-W-4),y=clamp(sy-72*k,4,sz.h-H-4);
 sx=x+(sign>0?84:36)*k;sy=y+72*k;
 const d=Math.hypot(px-sx,py-sy)/k;if(d<12||d>83.5||(px-sx)*sign<-8*k)return;
 const hit=overlap(x,y,W,H,rect);if(hit>W*H*.185)return;
 if(blocked.some(b=>overlap(x,y,W,H,b)>W*H*.06))return;
 candidates.push({x,y,sign,k,p:{x:px,y:py},d,score:hit/(W*H)*3+Math.abs(d-60)/90});
 }
 for(const f of [.5,.28,.72]){const py=rect.top+rect.h*f,px=rect.left+rect.w*f;add(rect.left+2,py,rect.left-59*k,py+9*k,1);add(rect.right-2,py,rect.right+59*k,py+9*k,-1);
 for(const sign of [1,-1]) {add(px,rect.top+2,px-sign*35*k,rect.top-64*k,sign);add(px,rect.bottom-2,px-sign*35*k,rect.bottom+52*k,sign)}}
 return candidates.sort((a,b)=>a.score-b.score)[0]||null;
}
function drawArm(a,skin){
 const {x,y,k,sign,p}=a;const sx=sign>0?84:36,sy=72,tx=(p.x-x)/k,ty=(p.y-y)/k;
 const dx=tx-sx,dy=ty-sy,d=Math.hypot(dx,dy),ex=dx/d,ey=dy/d;
 const l1=39,l2=45,along=(l1*l1-l2*l2+d*d)/(2*d),bend=Math.sqrt(Math.max(0,l1*l1-along*along));
 const jx=sx+along*ex-sign*bend*ey,jy=sy+along*ey+sign*bend*ex;
 const fx=tx-(tx-jx)/l2*9,fy=ty-(ty-jy)/l2*9; // wrist is 9 design units behind the fingertip
 const pic=svg('svg',{viewBox:'0 0 120 170',class:'pg-arm','aria-hidden':'true'});
 function stroke(path,w,color){pic.appendChild(svg('path',{d:path,fill:'none',stroke:color,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'}))}
 const p1='M'+sx+' '+sy+' L'+jx+' '+jy+' L'+fx+' '+fy,p2='M'+fx+' '+fy+' L'+tx+' '+ty;
 stroke(p1,8.5,'#342c29');stroke(p1,5.1,skin);stroke(p2,4.2,'#342c29');stroke(p2,2.3,skin);return pic;
}
function clear(){if(!current)return;const c=current;current=null;c.t.forEach(clearTimeout);if(c.a)c.a.cancel();c.el.remove()}
function later(c,fn,t){c.t.push(setTimeout(()=>{if(current===c)fn()},t))}
function startLayer(){
 installStyle();const el=D.createElement('div');el.id='pyth-motion-layer';el.setAttribute('aria-hidden','true');el.setAttribute('inert','');(D.body||D.documentElement).appendChild(el);
 current={el,t:[],a:null};return current;
}
function point(role,target,options){
 clear();if(!enabled||D.hidden)return false;options=options||{};
 const e=getEl(target);if(!visible(e))return false;const sz=dims(),r=edgeRect(e,sz);if(!r)return false;
 const guide=dock(role);const obstacles=Array.from(D.querySelectorAll('[data-pyth-motion-avoid], [role="dialog"][aria-modal="true"]')).filter(visible).map(el=>el.getBoundingClientRect());
 const k=sz.w<700?.43:.64, sol=pose(r,sz,k,obstacles);
 const c=startLayer();c.el.dataset.role=role;
 const blocked=(pt)=>obstacles.some(b=>pt.x>b.left&&pt.x<b.right&&pt.y>b.top&&pt.y<b.bottom);
 const fallback=()=>{c.el.dataset.phase='static';const pts=[...(sol?[sol.p]:[]),{x:r.left+4,y:r.top+4},{x:r.right-4,y:r.top+4},{x:r.right-4,y:r.bottom-4}];const pt=pts.find(p=>!blocked(p));if(!pt){clear();return false}lamp(c.el,pt,true);later(c,clear,options.manual?1700:1100);return 'static'};
 if(!sol||mq.matches||!window.PythCast||typeof window.PythCast.svg!=='function')return fallback();
 const actor=D.createElement('div'),body=D.createElement('div');actor.className='pg-walker';body.className='pg-figure';actor.style.width=120*k+'px';actor.style.height=170*k+'px';body.innerHTML=window.PythCast.svg(role,'full');if(!body.querySelector('svg'))return fallback();
 body.style.transform=sol.sign<0?'scaleX(-1)':'none';actor.appendChild(body);c.el.appendChild(actor);
 const gr=guide?edgeRect(guide,sz):null;
 const ox=clamp(gr?gr.left+(gr.w-120*k)/2:(sol.sign>0?4:sz.w-120*k-4),2,sz.w-120*k-2),oy=clamp(gr?gr.bottom-170*k:sz.h-170*k-8,2,sz.h-170*k-2);
 const trans=(x,y)=>'translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px)';
 const origin=trans(ox,oy),end=trans(sol.x,sol.y),duration=Math.round(clamp(190+Math.hypot(ox-sol.x,oy-sol.y)*.65,240,740));
 actor.style.transform=origin;
 // WAAPI is event bounded; CSS fallback does one synchronous layout then a transition.
 function legtrip(from,to,ms,done){
 actor.classList.add('pg-walking');actor.style.transform=to;
 if(actor.animate){c.a=actor.animate([{transform:from},{transform:to}],{duration:ms,easing:'cubic-bezier(.36,.04,.47,1)'});}
 else {actor.style.transition='none';actor.style.transform=from;actor.getBoundingClientRect();actor.style.transition='transform '+ms+'ms ease';actor.style.transform=to}
 later(c,()=>{if(c.a)c.a.cancel();c.a=null;actor.classList.remove('pg-walking');done()},ms)
 }
 c.el.dataset.phase='walk';legtrip(origin,end,duration,()=>{
 if(!visible(e)){clear();return}const r2=edgeRect(e,dims());if(!r2||Math.max(Math.abs(r2.left-r.left),Math.abs(r2.top-r.top),Math.abs(r2.right-r.right),Math.abs(r2.bottom-r.bottom))>4){clear();return}
 c.el.dataset.phase='point';const pin=lamp(c.el,sol.p,false);const colors=window.PythCast.colors||{},arm=drawArm(sol,typeof colors[role]==='string'?colors[role]:'#bd7954');actor.appendChild(arm);
 later(c,()=>{pin.remove();arm.remove();c.el.dataset.phase='return';body.style.transform=sol.sign>0?'scaleX(-1)':'none';legtrip(end,origin,Math.max(180,duration*.72),clear)},options.manual?1750:1250);
 });return 'walk';
}
const api=Object.freeze({point,home:clear,cancel:clear,setEnabled(on){enabled=!!on;if(!enabled)clear()}});
window.PythMotion=api;
window.addEventListener('resize',clear,{passive:true});window.addEventListener('scroll',clear,{passive:true,capture:true});
window.addEventListener('popstate',clear);window.addEventListener('hashchange',clear);
D.addEventListener('visibilitychange',clear);D.addEventListener('play',clear,true);
D.addEventListener('keydown',e=>{if(e.key==='Escape')clear()});
if(mq.addEventListener)mq.addEventListener('change',clear);
})();