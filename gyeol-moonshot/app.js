'use strict';
const $=id=>document.getElementById(id),qsa=s=>[...document.querySelectorAll(s)],bind=(id,fn)=>$(id).onclick=fn;
const paths={
 pencil:'M4 20l5-1L21 7l-4-4L5 15z M14 6l4 4',undo:'M9 5L3 11l6 6M4 11h9q8 0 8 8',redo:'M15 5l6 6-6 6m5-6h-9q-8 0-8 8',
 sliders:'M3 7h3m6 0h9M3 17h10m6 0h2M12 7a3 3 0 1 0-6 0 3 3 0 1 0 6 0M19 17a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
 folder:'M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20',
 ab:'M3 8h17l-4-4m5 12H4l4 4',right:'M3 12h17m-6-6 6 6-6 6',wave:'M2 13c3 0 3-9 6-9s4 16 7 16 4-9 7-9',
 erase:'M13 19H7L2 14l12-12 8 8-9 9H22M8 8l8 8',down:'M12 3v18m-6-6 6 6 6-6',up:'M12 21V3m-6 6 6-6 6 6',
 layers:'M2 8l10-5 10 5-10 5zM2 13l10 5 10-5M2 18l10 5 10-5',first:'M5 5v14M20 5L8 12l12 7Z',play:'M7 4L20 12 7 20Z',stop:'M6 6h12v12H6z',
 repeat:'M4 10V8a2 2 0 0 1 2-2h14l-3-3m3 3-3 3m3 5v2a2 2 0 0 1-2 2H4l3 3m-3-3 3-3',
 tempo:'M4 21h16L14 3h-4zM12 16 21 4M8 16h8',speaker:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q6 7 0 14',mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6',x:'M5 5l14 14M5 19 19 5'
};
function icon(name){return '<svg viewBox="0 0 24 24" fill="'+(['stop','play'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'}
qsa('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const pressed=(el,value)=>el.setAttribute('aria-pressed',String(value));
const key='yeoul-local-1',fresh=()=>({title:'이름 없는 곡',bars:Array.from({length:4},bar),step:0,bpm:92,lead:'flute',reason:'',written:'',ear:null});
const valid=b=>Array.isArray(b)&&[4,8].includes(b.length)&&b.every(x=>x&&Array.isArray(x.h)&&x.h.length===3&&x.h.every((v,i)=>Number.isInteger(v)&&Math.abs(v-2*i)<=1&&(!i||v>x.h[i-1]))&&Array.isArray(x.m)&&x.m.length===8&&x.m.every(n=>n===null||Number.isInteger(n)&&n>=4&&n<=14));
let storageOK=true,doc=fresh(),archive=[];
try{const s=JSON.parse(localStorage.getItem(key));if(s&&valid(s.doc.bars)){doc=s.doc;archive=s.archive||[]}}catch{storageOK=false}
let step=doc.step,sel=1,voice=2,beat=0,cursor=8,tool=step===2?'draw':'pull',folded=false,depthTarget=0,camera=0;
let folding=0,foldDrag=null,foldRAF=0;
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,light=new URLSearchParams(location.search).has('2d'),vocal=false;
let audio=new Ensemble(),undo=[],redo=[],previous=null,loop=false,drag=null,noticeTimer,view=null,check=null,playingBar=-1,shownTick=-1,saveTimer;
audio.lead=doc.lead;
const hasBack=()=>doc.bars.length===8, offset=()=>sel>=4?4:0;
const viewBars=()=>doc.bars.slice(offset(),offset()+4),otherBars=()=>doc.bars.slice(4-offset(),8-offset());
const names=b=>b.h.map(syll).join(' · '),tag=n=>n<0?'낮은 시':n>6?'높은 '+syll(n):syll(n);
const pads=Array.from({length:12},(_,k)=>{
 const el=document.createElement('button');el.className='pad';el.dataset.index=k;$('pads').append(el);return el
});
const loom=new Loom();
audio.load('harp').catch(()=>{});
function say(t){$('spoken').textContent=t}
function tell(t,ms=2100){const el=$('notice');el.textContent=t;el.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.classList.remove('show'),ms)}
function audioError(){let msg='악기 소리를 열 수 없어요. 크롬이나 사파리에서 다시 열어 주세요.';tell(msg,5000);if($('earmsg'))$('earmsg').textContent=msg}
function save(){
 try{localStorage.setItem(key,JSON.stringify({doc,archive}));storageOK=true}
 catch{storageOK=false;tell('자동 저장이 꺼져 있어요. 내 곡에서 파일로 보관하세요.',4200)}
}
const snapshot=()=>({bars:clone(doc.bars),sel,voice,beat,cursor});
function commit(s,message){
 if(equal(s.bars,doc.bars))return;
 undo.push(s);if(undo.length>80)undo.shift();redo=[];previous=s.bars;
 if(audio.run?.pair||audio.run?.blend)audio.stop();
 if(check&&!equal(check.source,doc.bars.slice(0,4).map(b=>b.h)))check=null;
 if(audio.run&&!audio.run.audition&&doc.bars.length!==s.bars.length)audio.stop();
 save();refresh();if(message)say(message)
}
function historyStep(from,to){
 if(!from.length)return;
 const s=from.pop();to.push(snapshot());previous=clone(doc.bars);
 if(audio.run?.audition||doc.bars.length!==s.bars.length)audio.stop();
 doc.bars.splice(0,doc.bars.length,...s.bars);sel=s.sel;voice=s.voice;beat=s.beat;cursor=s.cursor;
 if(!hasBack()){folded=false;depthTarget=0}check=null;save();refresh();tell(from===undo?'되돌렸어요.':'다시 적용했어요.')
}
function change(n,direct=false){
 let b=doc.bars[sel],old=b.h[voice],next=clamp(n,voice*2-1,voice*2+1);
 if(next===old||b.h.includes(next)){if(!direct)tell('이 음은 여기까지예요. 다른 새도 움직여 보세요.');return false}
 b.h[voice]=next;loom.strike(sel%4,voice);audio.touch(b.h);
 say((sel+1)+'마디에서 '+syll(old)+' 대신 '+syll(next)+'. 지금 화음은 '+names(b));return true
}
function adjust(d){
 let s=snapshot(),b=doc.bars[sel];
 if(tool==='pull'){if(!change(b.h[voice]+d))return}
 else{cursor=clamp((b.m[beat]??cursor)+d,4,14);b.m[beat]=cursor;audio.touch([cursor],true);tool='draw'}
 commit(s);refresh()
}
function mode(m){if(m==='draw'&&step<2)step=doc.step=2;tool=m;refresh();say(m==='pull'?'화음을 움직여요.':'멜로디를 그리거나 한 음씩 놓아요.')}
function select(i,v=voice){
 sel=clamp(i,0,doc.bars.length-1);voice=v;depthTarget=folded?(sel<4?-.65:.65):0;
 $('depth').value=sel<4?0:100;cursor=doc.bars[sel].m[beat]??cursor
}
function nav(n){
 if(n===4){record();return}
 step=doc.step=n;
 if(n!==3){select(sel%4);folded=false;depthTarget=0}else if(hasBack()){folded=true;select(sel%4+4)}
 tool=n===2?'draw':'pull';save();refresh()
}
function copyBars(){
 if(hasBack())return;
 cancelAnimationFrame(foldRAF);folding=0;const s=snapshot();doc.bars.push(...clone(doc.bars));step=doc.step=3;folded=true;select(5);voice=2;tool='pull';
 camera=reduced?depthTarget:-.9;commit(s);audio.touch(doc.bars[sel].h);loom.strike(sel%4,2);say('네 마디가 뒤에 포개졌어요. 뒤의 한 음을 당겨 보세요.')
}
function headline(){
 const b=doc.bars[sel],r=report(doc.bars);
 let title,desc,next;
 if(step===0){
  const start=equal(doc.bars.slice(0,4),[bar(),bar(),bar(),bar()]);
  const v=b.h[voice],z=previous?.[sel]?.h[voice],first=sel===1&&voice===2&&v===4;
  if(start&&first){title='두 번째 <em>솔</em>을 올려 봐요';desc='솔을 부르는 새를 라까지 당겨요. 도와 미도 바뀔까요?'}
  else if(z!=null&&z!==v){title=syll(z)+'에서 <em>'+syll(v)+'</em>로 바뀌었어요';const stayed=b.h.filter((k,i)=>k===previous[sel].h[i]).map(syll);desc=(sel+1)+'마디'+(stayed.length?'에서 '+stayed.join(' · ')+'는 그대로예요.':'의 화음이에요.')+' 전후를 들어 보세요.'}
  else{title=(sel+1)+'마디에서 <em>'+syll(v)+'</em> 음을 움직여 보세요';desc='새를 누르면 세 음이 함께 울려요. 위아래로 한 칸씩 움직여요.'}
  next='화음 잇기'
 }else if(step===1){
  title=r.away&&r.home?'처음 화음으로 돌아왔어요':'떠났다가 돌아오는 네 마디';
  desc=!r.away?'2·3마디의 음을 당겨 첫 화음과 다르게 만들어 보세요.':!r.home?'1마디와 4마디의 세 음을 같게 맞춰 보세요.':'1마디와 4마디를 눌러 듣고, 그 사이에 어떤 느낌이 들었는지 생각해 보세요.';
  next='멜로디 긋기'
 }else if(step===2){
  title='멜로디를 그려 봐요';desc=tool==='erase'?'지울 음을 문지르세요. 멜로디를 누르면 다시 그릴 수 있어요.':'선율을 그린 뒤 오른쪽 아래 접어 복제를 왼쪽으로 당겨 봐요.';next='되풀이하기'
 }else{
  title=hasBack()?(folded?'앞뒤 마디를 포개 봐요':'어디를 같게, 어디를 다르게 할까요?'):'네 마디를 한 번 더 펼쳐 보세요';
  desc=!hasBack()?'오른쪽 아래 종이 귀퉁이를 왼쪽으로 당기거나 눌러요.':folded?'앞뒤 막대를 밀어 소리를 섞고, 빈 원을 눌러 반대쪽 음을 가져와요.':'같은 부분도 남기고, 뒤 네 마디에서 한 곳을 바꿔 보세요.';
  next=hasBack()?'내 기록':'접어 복제'
 }
 $('task').innerHTML=title;$('tip').textContent=desc;$('next').querySelector('span').textContent=next;
 const canCompare=!!previous?.[sel]&&!equal(previous[sel],b);
 $('compare').hidden=folded&&!canCompare&&!audio.run?.pair;
 $('compare').querySelector('span').textContent=audio.run?.pair?'멈추기':canCompare?'전후 듣기':folded?'짝 비교':'화음 듣기'
}
function rebuildTrack(){
 if($('track').children.length!==doc.bars.length){
  $('track').replaceChildren();$('track').className=hasBack()?'wide':'';
  doc.bars.forEach((_,i)=>{const e=document.createElement('button');e.onclick=()=>{select(i);refresh();perform(i)};$('track').append(e)})
 }
 doc.bars.forEach((b,i)=>{
  const el=$('track').children[i];el.classList.toggle('here',i===(playingBar<0?sel:playingBar));
  el.setAttribute('aria-label',(i+1)+'마디부터 듣기, '+names(b));
  let chart=b.h.map((n,j)=>'<path d="M0 '+(23-4*n)+'h58" stroke="'+(n===2*j?'#81939a':'#bc4218')+'" stroke-width="1.5"/>').join('');
  b.m.forEach((n,k)=>{if(n!=null)chart+='<circle cx="'+(4+k*7)+'" cy="'+(29-(n-4)*2.6)+'" r="2.7" fill="#162638"/>'});
  el.innerHTML=(i+1)+'<svg viewBox="0 0 58 32" aria-hidden="true">'+chart+'</svg>'
 })
}
function refresh(){
 $('title').querySelector('span').textContent=doc.title;
 qsa('nav button').forEach((e,i)=>{if(i===step)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current')});
 $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
 for(let id of ['pull','draw','erase'])pressed($(id),tool===id);
 $('erase').hidden=tool==='pull';$('pads').hidden=tool!=='pull';
 $('crease').hidden=hasBack()||(!step&&!undo.length&&equal(doc.bars,[bar(),bar(),bar(),bar()]));$('next').hidden=!hasBack()&&step===3;$('layer').hidden=!hasBack();$('depthTools').hidden=!folded;
 pressed($('front'),sel<4);pressed($('back'),sel>=4);pressed($('fold'),folded);
 $('match').disabled=sel<4||equal(doc.bars[sel%4],doc.bars[sel%4+4]);
 $('selected').textContent=tool==='pull'?(sel+1)+'마디 · '+syll(doc.bars[sel].h[voice]):(sel+1)+'마디 '+(beat/2+1)+'박 '+syll(cursor);
 $('speed').querySelector('strong').textContent=doc.bpm;
 $('scene').setAttribute('aria-label',tool==='pull'?'화음 연주판, '+(sel+1)+'마디 '+names(doc.bars[sel]):'멜로디 편집, '+(sel+1)+'마디 '+(beat/2+1)+'박 '+tag(cursor));
 $('volume').value=Math.round(audio.volume*100);pressed($('muter'),!audio.volume);$('muter').setAttribute('aria-label',audio.volume?'소리 끄기':'소리 켜기');$('muter').innerHTML=icon(audio.volume?'speaker':'mute');pressed($('repeat'),loop);
 viewBars().forEach((b,i)=>{
  const pos=offset()+i;
  let e=$('ruler').children[i];if(!e){e=document.createElement('button');$('ruler').append(e)}
  const diff=folded&&!equal(b,otherBars()[i]);
  e.innerHTML='<b>'+(folded?(i+1)+' ↔ '+(i+5):(pos+1)+'마디')+'</b><span>'+b.h.map(syll).join(' · ')+'</span>';
  e.setAttribute('aria-label',(pos+1)+'마디 '+names(b)+(folded?(diff?' 차이 있음':' 같음'):'')+' 듣기');
  e.className=(sel===pos?'selected ':'')+(diff?'different':'');e.onclick=()=>{select(pos);audio.touch(b.h);for(let v=0;v<3;v++)loom.strike(i,v);refresh()};
  b.h.forEach((n,v)=>{
   let pad=pads[i*3+v],active=pos===sel&&voice===v;pad.textContent=syll(n);
   pad.setAttribute('aria-label',(pos+1)+'마디 '+['아래','가운데','위'][v]+' 음 '+syll(n)+', 위아래 화살표로 변경');
   pad.style.setProperty('--line',active?'#c94612':'#455f6e');pad.style.setProperty('--dark',active?'#ba380d':'#263e4b');pressed(pad,active)
  })
 });
 headline();rebuildTrack();loom.want()
}
function onTransport(){
 const r=audio.run; $('play').innerHTML=icon(r?'stop':'play');
 const a=r?'멈추기':'재생';$('play').setAttribute('aria-label',a);$('play').title=a+' (스페이스)';
 if(!r){$('indicator').textContent='';$('indicator').hidden=true;depthTarget=folded?(sel<4?-.65:.65):0;playingBar=shownTick=-1;for(let el of $('track').children)el.style.removeProperty('--prog');$('indicator').hidden=true;refresh()}
 else {headline();loom.want()}
}
function perform(start=0){
 const ids=doc.bars.map((_,i)=>i).slice(start);
 audio.start({ids,bars:doc.bars,bpm:doc.bpm,loop,done:onTransport})
}
function pair(a,b,plain=false,labels=['바꾸기 전','바꾼 후'],places=[sel,sel]){
 if(audio.run?.pair){audio.stop();return}
 const ids=b?[0,1]:[0];audio.start({pair:true,labels,places,ids,bars:clone(b?[a,b]:[a]),bpm:plain?149:doc.bpm,audition:plain,done:onTransport})
}
function compare(){
 const a=previous?.[sel],b=doc.bars[sel];
 if(a&&!equal(a,b))pair(a,b,equal(a.m,b.m));
 else if(folded)paired();else pair(b,null,true,[(sel+1)+'마디'])
}
function paired(){const j=sel%4;pair(doc.bars[j],doc.bars[j+4],false,[(j+1)+'마디',(j+5)+'마디'],[j,j+4])}
function follow(p){
 const run=audio.run;if(!run||run.blind)return;
 const pos=run.pair?run.places[p.bar]:run.blend?run.slot+(run.pos>=.5?4:0):p.bar;
 const snd=run.pair?run.bars[p.bar]:run.bars[pos];
 const label=run.pair?run.labels[p.bar]:run.blend?'앞 '+Math.round(100-run.pos*100)+'% · 뒤 '+Math.round(100*run.pos)+'%':(pos+1)+'마디 연주 중';
 if($('indicator').textContent!==label){$('indicator').hidden=false;$('indicator').textContent=label}
 if(playingBar!==pos||run.last!==p.bar||!$('ruler').children[pos%4].classList.contains('singing')){
  run.last=p.bar;
  if(playingBar>=0)$('track').children[playingBar]?.style.removeProperty('--prog');
  playingBar=pos;
  if(!drag&&!run.blend&&!run.pair&&Math.floor(pos/4)!==Math.floor(sel/4)){
   if(!reduced){$('scene').animate([{opacity:.68,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:300})}
   select(pos);refresh();if(!reduced)$('ruler').animate([{opacity:.5,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:270})
  }
  for(let i=0;i<$('track').children.length;i++)$('track').children[i].classList.toggle('here',i===playingBar);
  for(let i=0;i<4;i++){
   const e=$('ruler').children[i],active=i===pos%4;e.classList.toggle('singing',active);
   e.querySelector('b').textContent=active?(pos+1)+'마디':folded?(i+1)+' ↔ '+(i+5):(i+offset()+1)+'마디';
   e.querySelector('span').textContent=names(active?snd:viewBars()[i])
  }
  $('selected').textContent=(pos+1)+'마디 · '+syll(snd.h[voice]);
  if(folded&&run.pair)depthTarget=pos<4?-.68:.68
 }
 const el=$('track').children[pos];if(el)el.style.setProperty('--prog',reduced?'100%':(p.phase*100)+'%');
 if(shownTick!==Math.floor(p.k)){shownTick=Math.floor(p.k);loom.strike(pos%4,[0,1,2,1,0,2,1,2][p.beat])}
}
function point(e){const r=$('scene').getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function paintNotes(x,y){
 const j=clamp(Math.floor((x-loom.m)/loom.dx*8),0,31),n=clamp(Math.round(4+(.843-y/loom.h)/.077),4,14),start=drag.last??j;
 if(drag.last===j&&drag.n===n)return;
 for(let k=Math.min(j,start);k<=Math.max(j,start);k++){
  const z=j===start?n:Math.round(drag.n+(n-drag.n)*(k-start)/(j-start));
  doc.bars[offset()+Math.floor(k/8)].m[k%8]=tool==='erase'?null:z
 }
 drag.last=j;drag.n=n;sel=offset()+Math.floor(j/8);beat=j%8;cursor=n;
 if(tool!=='erase'&&(performance.now()-drag.at>55||!drag.at)){
  const notes=drag.bar!==sel&&!audio.run?doc.bars[sel].h.concat([n]):[n];
  audio.touch(notes,true);drag.bar=sel;drag.at=performance.now();loom.strike(sel%4,2)
 }
 loom.want()
}
$('stage').onpointerdown=e=>{
 if(drag||foldDrag||e.target.closest('#crease')||e.button!==0)return;
 const {x,y}=point(e),i=clamp(Math.floor((x-loom.m)/loom.dx),0,3);
 if(audio.run?.pair||audio.run?.blend)audio.stop();
 const target=e.target.closest('.pad');drag={id:e.pointerId,s:snapshot(),x,y,off:offset()};$('stage').setPointerCapture(e.pointerId);
 if(tool!=='pull'){
  if(folded&&tool==='draw'){
   const k=clamp(Math.floor((x-loom.m-camera*15)/loom.dx*8),0,31),j=k>>3,n=otherBars()[j].m[k%8],b=viewBars()[j];
   if(n!==null&&n!==b.m[k%8]&&Math.abs(y-loom.my(n))<11){
    b.m[k%8]=n;beat=k%8;select(j+offset());commit(drag.s);audio.touch([n],true);drag=null;refresh();return
   }
  }
  paintNotes(x,y);return
 }
 const index=target?Number(target.dataset.index):null,j=index!==null?Math.floor(index/3):i;
 const b=viewBars()[j];
 if(folded&&Math.abs(x-loom.x(j)-camera*(loom.w<700?36:55))<21){
  const other=otherBars()[j],v=other.h.findIndex((n,k)=>n!==b.h[k]&&Math.abs(y-loom.y(n))<20);
  if(v>=0&&!b.h.includes(other.h[v])){select(offset()+j,v);change(other.h[v]);commit(drag.s);drag=null;refresh();return}
 }
 const v=target?index%3:b.h.map(n=>Math.abs(y-loom.y(n))).reduce((a,dist,k,ds)=>dist<ds[a]?k:a,0);
 select(offset()+j,v);drag.n=b.h[v];drag.v=v;drag.strum=!target&&Math.abs(x-loom.x(j))>25;
 vocal=!drag.strum;audio.touch(drag.strum?[drag.n]:b.h,drag.strum);loom.strike(j,v);refresh()
};
$('stage').onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const {x,y}=point(e);
 if(tool!=='pull'){
  if(folded&&tool==='draw'){
   const k=clamp(Math.floor((x-loom.m-camera*15)/loom.dx*8),0,31),j=k>>3,n=otherBars()[j].m[k%8],b=viewBars()[j];
   if(n!==null&&n!==b.m[k%8]&&Math.abs(y-loom.my(n))<11){
    b.m[k%8]=n;beat=k%8;select(j+offset());commit(drag.s);audio.touch([n],true);drag=null;refresh();return
   }
  }
  paintNotes(x,y);return
 }
 if(drag.strum){
  const j=clamp(Math.floor((x-loom.m)/loom.dx),0,3);
  let v=viewBars()[j].h.findIndex(n=>Math.abs(loom.y(n)-y)<19);
  if(v>=0&&(sel%4!==j||v!==voice)){select(offset()+j,v);audio.touch([doc.bars[sel].h[v]],true);loom.strike(j,v);refresh()}
 }else{
  const n=clamp(drag.n+Math.round((drag.y-y)/(.115*loom.h)),voice*2-1,voice*2+1);
  if(n!==doc.bars[sel].h[voice]&&change(n,true))refresh()
 }
};
function release(e,cancel){
 if(!drag||drag.id!==e.pointerId)return;
 const d=drag;drag=null;vocal=false;
 if(cancel)doc.bars.splice(0,doc.bars.length,...d.s.bars);
 else commit(d.s);
 refresh()
}
$('stage').onpointerup=e=>release(e,false);$('stage').onpointercancel=e=>release(e,true);$('stage').onlostpointercapture=e=>release(e,true);
pads.forEach((el,k)=>{
 el.onclick=e=>{if(e.detail===0){select(offset()+Math.floor(k/3),k%3);audio.touch(doc.bars[sel].h);loom.strike(sel%4,voice);refresh()}};
 el.onkeydown=e=>{if(e.key.startsWith('Arrow'))select(offset()+Math.floor(k/3),k%3)}
});
function noteAt(remove=false){
 if(tool==='pull'){audio.touch(doc.bars[sel].h);return}
 const s=snapshot(),b=doc.bars[sel];b.m[beat]=remove||tool==='erase'?null:cursor;
 if(b.m[beat]!==null)audio.touch([cursor],true);commit(s);refresh()
}
window.addEventListener('keydown',e=>{
 if($('panel').open||drag||e.altKey)return;
 const k=e.key,edit=$('stage').contains(e.target),ctrl=e.ctrlKey||e.metaKey;
 if(ctrl&&['z','y'].includes(k.toLowerCase())){e.preventDefault();if(k.toLowerCase()==='y'||e.shiftKey)historyStep(redo,undo);else historyStep(undo,redo);return}
 if(k==='Escape'){audio.stop();return}
 if(k===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();$('play').click();return}
 if(!edit)return;
 if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();adjust(k==='ArrowUp'?1:-1);say($('scene').ariaLabel)}
 else if(k==='ArrowLeft'||k==='ArrowRight'){
  e.preventDefault();let d=k==='ArrowLeft'?-1:1;
  if(tool==='pull'){select(sel+d);pads[sel%4*3+voice].focus()}
  else{let j=clamp(sel*8+beat+d,0,doc.bars.length*8-1);beat=j%8;select(Math.floor(j/8))}
  refresh();say($('scene').getAttribute('aria-label'))
 }else if(e.target===$('scene')&&['Enter','Delete','Backspace'].includes(k)){e.preventDefault();noteAt(k!=='Enter')}
});
bind('lower',()=>adjust(-1));bind('raise',()=>adjust(1));bind('selected',()=>noteAt());
for(let id of ['pull','draw','erase'])bind(id,()=>mode(tool===id&&id==='erase'?'draw':id));
bind('undo',()=>historyStep(undo,redo));bind('redo',()=>historyStep(redo,undo));
qsa('nav button').forEach((b,i)=>b.onclick=()=>nav(i));
// 접은 직후 같은 자리에 나타나는 편집 버튼에 터치 클릭이 전달되지 않게 한다.
if(window.PointerEvent)$('crease').addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
$('crease').onpointerdown=e=>{
 if(drag||foldDrag||e.button!==0)return;
 e.stopPropagation();cancelAnimationFrame(foldRAF);folding=0;foldDrag={x:e.clientX,id:e.pointerId};$('crease').setPointerCapture(e.pointerId)
};
$('crease').onpointermove=e=>{
 if(foldDrag?.id!==e.pointerId)return;
 folding=clamp((foldDrag.x-e.clientX)/loom.w*1.45,0,1);
 $('crease').style.opacity=String(Math.max(0,1-folding*12));
 const j=3-Math.min(3,Math.floor(folding*4));
 if(foldDrag.last!==j){foldDrag.last=j;audio.touch(doc.bars[j].h,true);loom.strike(j,2)}loom.want()
};
$('crease').onpointerup=e=>{
 if(foldDrag?.id!==e.pointerId)return;
 const ok=folding>.32||Math.abs(foldDrag.x-e.clientX)<8;foldDrag=null;$('crease').style.opacity='';if(!ok){releasePage();return}folding=0;
 if(ok){copyBars();$('back').focus({preventScroll:true})}loom.want()
};
function releasePage(){
  $('crease').style.opacity='';
  foldDrag=null;audio.gen++;audio.cut(v=>v.group==='hand');
  const fall=()=>{folding*=.73;if(reduced||folding<.01)folding=0;loom.want();if(folding)foldRAF=requestAnimationFrame(fall)};
  cancelAnimationFrame(foldRAF);fall()
}
$('crease').onpointercancel=releasePage;
$('crease').onclick=e=>{if(e.detail===0){copyBars();$('back').focus({preventScroll:true})}};

bind('next',()=>step===3&&!hasBack()?copyBars():nav(step+1));bind('compare',compare);
bind('play',()=>audio.run?audio.stop():perform());bind('home',()=>perform());
bind('repeat',()=>{loop=!loop;if(audio.run&&!audio.run.pair)audio.run.loop=loop;pressed($('repeat'),loop)});
bind('front',()=>{select(sel%4);refresh()});bind('back',()=>{select(sel%4+4);refresh()});
bind('fold',()=>{folded=!folded;select(sel);refresh()});
bind('listenPair',paired);bind('match',()=>{const s=snapshot();doc.bars[sel]=clone(doc.bars[sel%4]);commit(s);audio.touch(doc.bars[sel].h)});
$('depth').oninput=e=>{
 const pos=Number(e.target.value)/100,j=sel%4,old=sel;
 sel=j+(pos>=.5?4:0);depthTarget=(pos-.5)*1.3;
 if(old!==sel){loom.strike(j,voice);refresh()}
 auditionDepth(pos,j);loom.want()
};
let blendTimer=0;
function auditionDepth(pos,j){
 clearTimeout(blendTimer);
 if(!folded||!hasBack())return;
 if(audio.run?.blend&&audio.run.slot===j)audio.setBlend(pos);
 else audio.start({blend:true,pos,slot:j,bars:doc.bars,ids:[j],bpm:doc.bpm,loop:true,done:onTransport});
 blendTimer=setTimeout(()=>{if(audio.run?.blend&&!holding)audio.stop()},1480)
}
let holding=false;
$('depth').onpointerdown=()=>{holding=true;auditionDepth(Number($('depth').value)/100,sel%4)};
$('depth').onpointerup=$('depth').onpointercancel=()=>{holding=false;clearTimeout(blendTimer);blendTimer=setTimeout(()=>{if(audio.run?.blend)audio.stop()},625)};
let lastVolume=.76;
function volume(x){audio.volume=x;if(x>0)lastVolume=x;if(audio.main)audio.main.gain.setTargetAtTime(x,audio.ctx.currentTime,.015);refresh()}
$('volume').oninput=e=>volume(Number(e.target.value)/100);bind('muter',()=>volume(audio.volume?0:lastVolume));
document.addEventListener('visibilitychange',()=>{if(document.hidden){audio.stop();if(drag)release({pointerId:drag.id},true)}else loom.want()});
refresh();

// 글과 듣기 기록은 파일에서 제외한다. 마디별로 음과 리듬을 먼저 대조한다.
function panel(title,body,which){
 if(drag)release({pointerId:drag.id},true);
 audio.stop();view=which;$('heading').textContent=title;$('content').innerHTML=body;
 const p=$('panel');if(!p.open)p.showModal();p.scrollTop=0
}
function closePanel(){if(audio.run)audio.stop();$('panel').close();view=null}
bind('close',closePanel);$('panel').addEventListener('cancel',()=>{audio.stop();view=null});
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function record(){
 const r=report(doc.bars),h=hasBack(),source=doc.bars.slice(0,4).map(b=>b.h);
 const describe=indices=>indices.map(i=>(i+1)+'·'+(i+5)+'마디').join(', ');
 const evidence=[
 [r.away&&r.home,r.away?(r.home?'처음 화음에서 떠났다가 4마디에 돌아왔어요.':'4마디가 첫 화음과 달라요.'):'2·3마디가 첫 화음과 같아요.'],
 [r.count>=2,'앞 네 마디에 멜로디 음이 '+r.count+'개 있어요.'],
 [r.pairs.length,r.pairs.length?describe(r.pairs)+'는 그대로 되풀이했어요.':h?'그대로 되풀이한 부분을 찾아보세요.':'뒤 네 마디가 아직 없어요.'],
 [r.diff.length,r.diff.length?describe(r.diff)+'에서 되풀이를 바꿨어요.':'앞뒤 마디의 차이를 살펴보세요.']
 ];
 if(!check||!equal(check.source,source)){
  const previousEar=doc.ear&&equal(doc.ear.source,source)?doc.ear:null;
  check={source:clone(source),target:previousEar?.target??Math.floor(Math.random()*4),answered:previousEar?.answer??null,heard:!!previousEar}
 }
 const e=check;
 panel('내 기록','<p>음악의 느낌은 내가 설명해요. 여기서는 내 곡에서 확인할 수 있는 변화만 살펴봐요.</p><ul>'+evidence.map(([ok,msg])=>'<li><b>'+(ok?'확인':'살펴보기')+'</b>　'+msg+'</li>').join('')+'</ul><div class="row"><button id="recall">내 곡 다시 듣기</button></div><p id="recallState" role="status"></p><hr>'+
 '<h3>어느 마디가 다르게 들렸나요?</h3><p>내 곡의 앞 네 화음을 두 번 들어요. 두 번째에 한 마디만 달라져요.</p><div class="row"><button class="primary" id="earStart">두 연주 듣기</button><button id="newEar">새 문제</button></div><div id="answers" class="row">'+[1,2,3,4].map(i=>'<button disabled>'+i+'마디</button>').join('')+'</div><p role="status" id="earmsg"></p><hr>'+
 '<label for="reason"><b>어느 마디의 무엇을, 왜 바꿨나요?</b></label><textarea id="reason" maxlength="400" rows="3" placeholder="내가 들은 느낌을 한 문장으로 남겨요."></textarea><p id="stored"></p><div class="row"><button id="return">내 곡 고치기</button><button class="primary" id="done">기록 마치기</button></div>','record');
 const answers=qsa('#answers button');
 const j=r.diff[0]??0;
 $('recall').textContent=h?(j+1)+'·'+(j+5)+'마디 다시 듣기':'내 곡 다시 듣기';
 bind('recall',()=>{
  if(audio.run){audio.stop();return}
  const button=$('recall'),text=button.textContent;
  const ids=h?[j,j+4]:[0,1,2,3];
  const plan={bars:doc.bars,bpm:doc.bpm,ids,done:()=>{onTransport();button.textContent=text;if($('recallState'))$('recallState').textContent='';if(view==='record')update()}};
  audio.start(plan);button.textContent='멈추기';$('earStart').disabled=true;button.scrollIntoView({block:'center'});
  const tick=()=>{if(audio.run?.ids!==ids||view!=='record'){if($('earStart'))$('earStart').disabled=false;return}
   const q=audio.locate();if(q)$('recallState').textContent='지금 듣는 곳　'+(q.bar+1)+'마디　'+names(doc.bars[q.bar]);setTimeout(tick,90)};
  tick()
 });
 function update(){
  answers.forEach((b,i)=>{b.disabled=!e.heard||e.answered!==null||!!audio.run;pressed(b,i===e.answered)});
  $('earStart').textContent=audio.run?'멈추기':e.heard?'다시 듣기':'두 연주 듣기';
  $('earmsg').textContent=e.answered!==null?(e.answered===e.target?'맞아요. ':'고른 곳은 '+(e.answered+1)+'마디예요. ')+(e.target+1)+'마디가 달라졌어요.':e.heard?'달라진 한 마디를 골라 보세요.':'두 연주를 끝까지 들으면 마디를 고를 수 있어요.'
 }
 const msg=()=>{$('stored').textContent=!storageOK?'이 기기에서 자동 저장을 할 수 없어요.':doc.reason&&!equal(doc.written,doc.bars)?'글을 쓴 뒤 곡이 바뀌었어요. 다시 확인해 보세요.':'이 기기에만 저장해요. 까닭은 선생님과 함께 읽어요.'};
 $('reason').value=doc.reason;$('reason').oninput=ev=>{doc.reason=ev.target.value;doc.written=clone(doc.bars);save();msg()};
 bind('done',()=>{doc.written=clone(doc.bars);save();closePanel();tell(storageOK?'내 기록을 이 기기에 남겼어요.':'자동 저장을 사용할 수 없어요.')});bind('return',closePanel);msg();update();
 answers.forEach((b,i)=>b.onclick=()=>{if(!e.heard||e.answered!==null||audio.run)return;e.answered=i;doc.ear={source:clone(source),answer:i,target:e.target};save();update()});
 bind('newEar',()=>{audio.stop();e.target=(e.target+1+Math.floor(Math.random()*3))%4;e.heard=false;e.answered=null;doc.ear=null;save();update()});
 bind('earStart',()=>{
  if(audio.run){audio.stop();return}
  const base=source.map(h=>({h:clone(h)})),second=clone(base),ch=second[e.target].h;
  ch[2]=ch[2]===5?4:5;
  const plan={bars:base.concat(second),ids:[0,1,2,3,4,5,6,7],bpm:168,audition:true,blind:true,done:finished=>{
   onTransport();if(finished)e.heard=true;if(view==='record'){update();if(!finished)$('earmsg').textContent='연주를 멈췄어요. 다시 들을 수 있어요.'}
  }};
  audio.start(plan);update();$('earmsg').textContent='첫 번째 연주를 준비해요.';
  const progress=()=>{if(audio.run?.bars!==plan.bars||view!=='record')return;let p=audio.locate();if(p)$('earmsg').textContent=(p.pass?'두':'첫')+' 번째 연주 · '+(p.bar%4+1)+'마디';setTimeout(progress,95)};progress()
 })
}
function rename(){
 panel('곡 이름','<label for="newName">제목</label><input id="newName" maxlength="30" autocomplete="off"><div class="row"><button class="primary" id="setName">이 이름으로 저장</button></div>','rename');
 $('newName').value=doc.title;$('newName').select();$('newName').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('setName').click()};
 bind('setName',()=>{doc.title=$('newName').value.trim()||'이름 없는 곡';save();closePanel();refresh()})
}
function download(blob,name){
 const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
async function bounce(){
 const go=$('bounce');go.disabled=true;go.textContent='연주 파일을 만드는 중…';
 try{
  await audio.prepare();
  const sr=44100,h=30/doc.bpm,total=Math.ceil((doc.bars.length*8*h+1.9)*sr);
  const off=new OfflineAudioContext(2,total,sr),mix=new Ensemble();
  mix.ctx=off;mix.buffers=audio.buffers;mix.off=audio.off;mix.lead=doc.lead;
  mix.main=off.createGain();mix.main.gain.value=.84;mix.main.connect(off.destination);mix.send=off.createGain();
  doc.bars.forEach((b,i)=>{for(let j=0;j<8;j++)mix.renderTick(b,j,.08+h*(8*i+j),h)});
  const data=await off.startRendering(),L=data.getChannelData(0),R=data.getChannelData(1);
  const raw=new ArrayBuffer(44+4*total),d=new DataView(raw);
  const txt=(k,str)=>[...str].forEach((v,i)=>d.setUint8(k+i,v.charCodeAt(0)));
  const u=(k,v)=>d.setUint32(k,v,true),s=(k,v)=>d.setInt16(k,v,true);
  txt(0,'RIFF');u(4,36+total*4);txt(8,'WAVEfmt ');u(16,16);s(20,1);s(22,2);u(24,sr);u(28,sr*4);s(32,4);s(34,16);txt(36,'data');u(40,total*4);
  let peak=.01;for(let i=0;i<total;i++)peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));
  for(let i=0;i<total;i++){s(44+i*4,L[i]*30200/peak);s(46+i*4,R[i]*30200/peak)}
  download(new Blob([raw],{type:'audio/wav'}),doc.title+'.wav')
 }catch{if($('filemsg'))$('filemsg').textContent='소리 파일을 만들 수 없어요. 곡 파일을 보관한 뒤 크롬에서 다시 시도하세요.'}
 finally{go.disabled=false;go.textContent='연주 저장 · WAV'}
}
function swap(next,i=-1){
 if(i>=0)archive.splice(i,1);archive.unshift(doc);doc=next;undo=[];redo=[];check=previous=null;step=doc.step;
 folded=false;select(1,2);tool=step===2?'draw':'pull';audio.lead=doc.lead;save();closePanel();refresh()
}
function files(){
 panel('내 곡','<p><b>'+esc(doc.title)+'</b>　'+doc.bars.length+'마디</p><div class="row"><button class="primary" id="export">곡 파일 저장</button><button id="bounce">연주 저장 · WAV</button></div><p>곡 파일에는 제목과 악보, 빠르기와 악기만 담아요. 내 기록은 이 기기에 남아요.</p><div class="row"><button id="import">곡 파일 열기</button><button id="new">새 곡 시작</button></div><input type="file" id="openFile" accept=".json" hidden><p id="filemsg" class="alert" role="status"></p><hr><h3>이 기기에 보관한 곡</h3><p>'+(storageOK?'다른 곡을 열어도 지금 곡은 여기에 남아요.':'이 기기는 저장할 수 없어요. 곡 파일을 내려받으세요.')+'</p><div class="row" id="archive"></div>','files');
 archive.forEach((item,i)=>{const el=document.createElement('button');el.textContent=item.title+' · '+item.bars.length+'마디';el.onclick=()=>swap(item,i);$('archive').append(el)});
 bind('new',()=>swap(fresh()));bind('bounce',bounce);
 bind('export',()=>{const {title,bars,bpm,lead}=doc;download(new Blob([JSON.stringify({yeoul:1,title,bars,bpm,lead})],{type:'application/json'}),title+'.yeoul.json')});
 bind('import',()=>$('openFile').click());
 $('openFile').onchange=async ev=>{
  try{
   const f=ev.target.files[0];if(!f||f.size>65536)throw Error();
   const p=JSON.parse(await f.text());
   if(p.yeoul!==1||!valid(p.bars)||typeof p.title!=='string'||!Number.isInteger(p.bpm)||p.bpm<54||p.bpm>156||!['flute','cello','harp'].includes(p.lead))throw Error();
   swap({...fresh(),title:p.title.slice(0,30),bars:p.bars.map(({m,h})=>({h,m})),lead:p.lead,bpm:p.bpm,step:p.bars.length===8?3:1})
  }catch{$('filemsg').textContent='여울에서 저장한 곡 파일(.yeoul.json)을 골라 주세요.'}
 }
}
function config(){
 panel('소리와 화면','<label for="tempo">빠르기　<b id="rate">'+doc.bpm+'</b> BPM</label><input id="tempo" type="range" min="54" max="156" value="'+doc.bpm+'"><label for="instrument">멜로디 악기</label><select id="instrument"><option value="flute">플루트</option><option value="harp">하프</option><option value="cello">첼로</option></select><label for="level">음량</label><input type="range" id="level" min="0" max="100"><label><input type="checkbox" id="motion"> 움직임 줄이기</label><label><input type="checkbox" id="basic"> 가볍게 그리기</label><hr><h3>연주 방법</h3><p>새를 위아래로 당기면 한 음이 바뀌어요. 새가 없는 곳에서 줄을 쓸어 보세요. 곡을 바꾸지 않고 손으로 연주할 수 있어요.</p><p>화음은 Tab으로 음을 골라 방향키로 바꿔요. 멜로디는 연주판에서 좌우로 자리를 고르고 위아래로 음을 바꿔요. Enter로 놓고 Delete로 지워요.</p><p>되풀이에서 앞뒤를 포개면 점선은 다른 쪽 음이에요. 앞뒤 조절 막대를 넘나들며 차이를 들어요.</p><hr><p>녹음 악기 · Versilian Studios 및 아이오와대학교. <a href="CREDITS.txt" target="_blank" rel="noopener">출처와 사용 조건</a></p>','config');
 $('instrument').value=doc.lead;$('instrument').onchange=e=>{doc.lead=audio.lead=e.target.value;save()};
 $('tempo').oninput=e=>{doc.bpm=Number(e.target.value);$('rate').textContent=doc.bpm;save();refresh()};
 $('level').value=audio.volume*100;$('level').oninput=e=>volume(Number(e.target.value)/100);
 $('basic').checked=light;$('motion').checked=reduced;
 $('basic').onchange=e=>{light=e.target.checked;loom.want()};
 $('motion').onchange=e=>{reduced=e.target.checked;loom.springs.clear();loom.want()}
}
bind('config',config);bind('speed',config);bind('files',files);bind('title',rename);
if(!storageOK)tell('이 브라우저는 자동 저장이 꺼져 있어요. 내 곡에서 곡 파일을 저장해 주세요.',5500);

// 급하게 편집 도구를 바꾼 뒤 바로 긋는 터치에서는 click이 생략되기도 한다.
for(const name of ['pull','draw','erase']){
 const el=$(name);
 let touchedAt=-Infinity;
 el.addEventListener('pointerup',e=>{
  if(e.pointerType!=='touch'||!e.isPrimary||drag)return;
  const r=el.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
  touchedAt=performance.now();el.click()
 });
 el.addEventListener('click',e=>{if(e.detail>0&&performance.now()-touchedAt<450){e.preventDefault();e.stopImmediatePropagation()}},true)
}
