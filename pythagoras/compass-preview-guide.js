/* Local companion: automatic context reactions, user-controlled, no remote requests or answers. */
(function(){
'use strict';
function boot(){
 const d=document,view=d.getElementById('view');if(!view||d.getElementById('pc-guide'))return;
 const strip=d.createElement('aside');strip.id='pc-guide';strip.setAttribute('data-pyth-motion-avoid','');strip.setAttribute('aria-label','두 길잡이의 공방 수첩');
 strip.innerHTML='<div class="pc-inner"><div class="pc-top"><span class="pc-legend"><b aria-hidden="true">⌁</b> 공방 수첩 <i aria-hidden="true">/</i> <small>활동에 반응하는 길잡이</small></span><button type="button" id="pc-guide-toggle" aria-controls="pc-body" aria-expanded="true">도우미 끄기</button></div><div id="pc-body"><div class="pc-portraits" aria-hidden="true"><span data-cast-role="sage"></span><span data-cast-role="student"></span></div><div class="pc-copy"><div class="pc-by"><strong id="pc-speaker"></strong><small id="pc-count">자동 안내</small></div><p id="pc-line"></p><p id="pc-voice-status" hidden></p></div><div class="pc-actions"><button id="pc-voice-play" type="button" aria-describedby="pc-voice-status">대사 다시 듣기</button></div></div></div>';
 view.before(strip);const el=id=>d.getElementById(id),stage=el('p-step'),toggle=el('pc-guide-toggle'),voicePlay=el('pc-voice-play'),line=el('pc-line'),speaker=el('pc-speaker'),count=el('pc-count'),voiceStatus=el('pc-voice-status');
 const names={sage:'피타고라스',student:'탈리아'};
 for(const role of Object.keys(names)){const mark=strip.querySelector('[data-cast-role="'+role+'"]');if(window.PythCast&&typeof PythCast.svg==='function'){mark.innerHTML=PythCast.svg(role,'bust');if(PythCast.names&&typeof PythCast.names[role]==='string')names[role]=PythCast.names[role];}else mark.textContent=role==='sage'?'Ε':'Λ';}
 const builtIn=window.PythCues||{pages:{},events:[]},clipIds=new WeakMap();
 for(const [p,seq] of Object.entries(builtIn.pages||{}))seq.forEach((cue,n)=>clipIds.set(cue,p+'-'+String(n+1).padStart(2,'0')));
 (builtIn.events||[]).forEach((row,n)=>clipIds.set(row.cue,'event-'+String(n+1).padStart(2,'0')));
 // These are neutral reactions to already visible outcomes, never predictions or hints to an answer.
 const results=[
 {role:'sage',text:'맞았네. 고른 이유를 떠올려 봐.',target:'#tasksLabel'},
 {role:'student',text:'영상이나 실험에서 근거를 찾아보자.',target:'#tasksLabel'},
 {role:'student',text:'다 해 봤네. 이제 과제로 확인하자.',target:'#tasksLabel'},
 {role:'sage',text:'새 칸이 채워졌네. 다음 막대는?',target:'#slotCount'},
 {role:'student',text:'놓쳤네. 신호를 보고 다시 쳐 봐.',target:'#timing'}];
 results.forEach((cue,n)=>clipIds.set(cue,'result-'+String(n+1).padStart(2,'0')));
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
 let on=true;try{on=sessionStorage.getItem('pcCompanion_v2')!=='off';}catch(_){}
 let page='',lastEar=false,lastDone=false,lastScene='',lastSegmentEnd=false,active=null,activeMute=false,gesture=false,voiceCurrent=null,voiceNotice='',pending=null,jobSerial=0,replyTimer,quietTimer,quietUntil=0;
 const missing=new Set(),spokenAt=new Map(),snapshots=new WeakMap();
 const motion=()=>window.PythMotion,actualPage=()=>d.body.dataset.page||'start';
 const pageCue=(p,i=0)=>builtIn.pages[p]&&builtIn.pages[p][i],eventCue=n=>builtIn.events[n-1]&&builtIn.events[n-1].cue;
 const earNow=()=>actualPage()==='step2'&&stage&&stage.dataset.scene==='studio'&&stage.dataset.ear==='true';
 const mediaPlaying=()=>Array.from(d.querySelectorAll('video,audio')).some(x=>!x.paused&&!x.ended);
 const dialogOpen=()=>{const a=el('done'),b=el('notice');return !!((a&&(a.open||a.hasAttribute('open')))||(b&&!b.hidden));};
 const forgingNow=()=>el('exp3')&&el('exp3').dataset.forging==='true';
 const quietNow=()=>Date.now()<quietUntil||mediaPlaying()||earNow()||dialogOpen()||forgingNow();
 const roleOf=cue=>cue&&cue.role==='sage'?'sage':'student';
 const cueTarget=cue=>cue===eventCue(8)?'#reference':cue&&cue.target;
 function shown(node){return !!(node&&node.isConnected&&!node.closest('[hidden],[inert],[aria-hidden="true"]')&&node.getClientRects().length&&getComputedStyle(node).visibility!=='hidden');}
 function findTarget(cue){const q=cueTarget(cue);if(typeof q!=='string')return null;try{return Array.from(d.querySelectorAll(q)).find(shown)||null;}catch(_){return null;}}
 function allowVoice(cue){return !!(on&&gesture&&cue&&clipIds.has(cue)&&!d.hidden&&!quietNow()&&!activeMute&&cue.target!=='#earT');}
 function updateControls(){
   toggle.textContent=on?'도우미 끄기':'도우미 켜기';toggle.setAttribute('aria-expanded',String(on));strip.dataset.off=on?'false':'true';el('pc-body').hidden=!on;
   voicePlay.disabled=typeof window.Audio!=='function'||(!voiceCurrent&&!allowVoice(active));voicePlay.textContent=voiceCurrent?'대사 멈추기':'대사 다시 듣기';
   voicePlay.title=voiceCurrent?'지금 대사만 멈춥니다.':voicePlay.disabled?'청음·음악·영상이 재생되는 동안에는 기다려요.':'현재 대사를 다시 듣습니다.';
   voiceStatus.textContent=voiceNotice;voiceStatus.hidden=!voiceNotice;
 }
 function stopVoice(message=''){
   const job=voiceCurrent;voiceCurrent=null;delete d.body.dataset.pcSpeaking;
   if(job){try{job.audio.pause();job.audio.removeAttribute('src');job.audio.load();}catch(_){}}
   voiceNotice=message;updateControls();
 }
 function clearReply(){
   clearTimeout(replyTimer);pending=null;jobSerial++;if(motion())motion().cancel();
 }
 function abort(){clearReply();stopVoice();}
 function speak(cue,manual=false){
   if(!allowVoice(cue))return false;
   const id=clipIds.get(cue),last=spokenAt.get(id);
   if(!manual&&last!==undefined&&Date.now()-last<9000)return false;
   stopVoice();
   if(missing.has(id)){stopVoice('이 대사의 음성 파일은 아직 열리지 않아요.');return false;}
   let a;try{a=new window.Audio();}catch(_){stopVoice('이 브라우저에서는 음성 안내를 재생할 수 없어요.');return false;}
   const job={audio:a,cue,id};voiceCurrent=job;updateControls();
   const live=()=>voiceCurrent===job&&active===cue&&allowVoice(cue);
   a.preload='none';a.volume=.78;
   a.addEventListener('playing',()=>{if(!live()){if(voiceCurrent===job)stopVoice();else try{a.pause();}catch(_){}return;}spokenAt.set(id,Date.now());d.body.dataset.pcSpeaking=roleOf(cue);});
   a.addEventListener('ended',()=>{if(voiceCurrent===job)stopVoice();});
   a.addEventListener('error',()=>{if(voiceCurrent===job){missing.add(id);stopVoice('이 대사의 음성 파일은 아직 열리지 않아요.');}});
   try{a.src='compass-preview-voice/'+id+'.wav';const playing=a.play();
      if(playing&&playing.catch)playing.catch(err=>{if(voiceCurrent!==job)return;if(err&&err.name==='NotAllowedError')stopVoice('브라우저가 음성 재생을 제한했어요. 다음 활동에서 다시 시도해요.');else if(err&&err.name==='NotSupportedError'){missing.add(id);stopVoice('이 대사의 음성 파일은 아직 열리지 않아요.');}else stopVoice();});
   }catch(_){if(voiceCurrent===job)stopVoice('음성 재생을 시작하지 못했어요.');}
   return true;
 }
 function display(cue,config={}){
   active=cue;activeMute=!!config.textOnly||earNow()||cue.target==='#earT'||cue===eventCue(1);
   const role=roleOf(cue);strip.dataset.speaker=role;speaker.textContent=names[role];line.textContent=cue.text;count.textContent=config.action?'활동 반응':'자동 안내';updateControls();
 }
 function laterFlush(ms){clearTimeout(replyTimer);replyTimer=setTimeout(flush,Math.max(0,ms));}
 function flush(){
   clearTimeout(replyTimer);const request=pending;
   if(!request||!on||request.serial!==jobSerial||actualPage()!==request.page||d.hidden)return;
   if(earNow()){pending=null;activeMute=true;updateControls();return;}
   const wait=Math.max(request.due,quietUntil)-Date.now();
   if(wait>0){laterFlush(wait+25);return;}
   // No polling while a video, original audio dialog or forging is active.
   if(mediaPlaying()||dialogOpen()||forgingNow()){updateControls();return;}
   if(!gesture){updateControls();return;}
   pending=null;
   let finalCue=request.resolve?request.resolve():request.cue;
   if(finalCue&&finalCue!==active)display(finalCue,request.config);
   const cue=active;if(!cue||activeMute)return;
   if(!(reduced&&reduced.matches)&&motion()){
     const target=findTarget(cue);if(target){const r=target.getBoundingClientRect();if(r.bottom>35&&r.top<innerHeight-25)motion().point(roleOf(cue),target,{manual:false});}
   }
   speak(cue,false);
 }
 function present(cue,config={}){
   if(!on||!cue)return;abort();display(cue,config);
   if(activeMute)return;
   pending={cue,config,resolve:config.resolve,serial:jobSerial,page:actualPage(),due:Date.now()+Math.max(0,Number(config.delay)||0)};
   // Page/quiet state is authoritative. A user action cancels this whole job before requesting another.
   flush();
 }
 function extendQuiet(ms,discard=true){
   quietUntil=Math.max(quietUntil,Date.now()+ms);
   if(discard)abort();else{stopVoice();if(motion())motion().cancel();}
   clearTimeout(quietTimer);quietTimer=setTimeout(()=>{updateControls();flush();},Math.max(0,quietUntil-Date.now())+30);updateControls();
 }
 const audioGuard=[
  ['#play,#donePlay,#finPlay',4800],['#alt',5100],['#hitL,#hitS,#gL,#gS',2800],
  ['#r2 button,#again,#earPlay',2500],['#both,#bars .bar',1850],['#forgeBtn',3150]
 ];
 const videoSelectors='#gv,#gvPoster,#gvReplay,#gvRetry,#chapters .ch,.vid-ref';
 const navSelector='#startBtn,#prevBtn,#nextBtn,#doneEnd,#noticeGo,#status [data-task],[data-go]';
 const quizSelector='#questions button,.task .opt,.task .mratio,.task [data-to],#qNext';
 const otherSelector='#watch,#work,#leaveFilm,#gvToExp,#nowBtn,#reset,#finReset,#noticeBack,#doneKeep';
 function matchRow(b,p){for(const r of builtIn.events||[]){if(r.page&&r.page!=='*'&&r.page!==p)continue;try{if(b.closest(r.selector))return r;}catch(_){}}return null;}
 function isMeaningful(b,p){return !!(matchRow(b,p)||b.closest(navSelector)||b.closest(quizSelector)||b.closest(otherSelector)||b.closest(videoSelectors)||b.closest('#ear')||audioGuard.some(([s])=>b.closest(s)));}
 const stateOf=id=>el(id)&&el(id).dataset.state;
 function slotsFilled(){const text=el('slotCount')&&el('slotCount').textContent||'',m=text.match(/(\d+)\s*\/\s*8/);return m?Number(m[1]):-1;}
 const timing=()=>el('timing')&&el('timing').textContent||'';
 function snapshot(b){
   const opt=b.closest('.task .opt'),card=opt&&opt.closest('.task');
   return {page:actualPage(),opt,card,optOK:!!(opt&&opt.classList.contains('ok')),optNO:!!(opt&&opt.classList.contains('no')),optDisabled:!!(opt&&opt.disabled),cardState:card&&card.dataset.state,a1:stateOf('task-a1'),a2:stateOf('task-a2'),slots:slotsFilled(),timing:timing(),forgeWasActive:forgingNow()};
 }
 function evidenceCue(){const seq=builtIn.pages[actualPage()]||[];return seq[seq.length-1]||seq[0];}
 function actualResult(before,fallback){
   if(!before)return fallback;
   if(before.opt&&before.opt.isConnected&&!before.optDisabled&&before.card){
     const ok=before.opt.classList.contains('ok'),no=before.opt.classList.contains('no');
     if(ok&&!before.optOK&&before.cardState!=='ok'&&before.card.dataset.state==='ok')return results[0];
     if(no&&!before.optNO)return results[1];
   }
   if((before.a1!=='ok'&&stateOf('task-a1')==='ok')||(before.a2!=='ok'&&stateOf('task-a2')==='ok'))return results[2];
   if(fallback===eventCue(16)&&!before.forgeWasActive){
     if(before.slots>=0&&slotsFilled()>before.slots)return results[3];
     if(timing().includes('빗나갔어'))return results[4];
   }
   if(fallback===eventCue(18))return pageCue('step3',3)||fallback;
   return fallback;
 }
 function sync(force=false){
   const p=actualPage(),ear=earNow(),done=!!(el('done')&&(el('done').open||el('done').hasAttribute('open')));
   const scene=stage&&p!=='start'&&p!=='finish'?stage.dataset.scene||'film':'';
   const end=el('gvEnd'),segmentEnd=scene==='film'&&!!end&&!end.hidden;
   const sceneChanged=scene!==lastScene,segmentRising=segmentEnd&&!lastSegmentEnd;
   if(done&&!lastDone)extendQuiet(4800,false);lastDone=done;lastScene=scene;lastSegmentEnd=segmentEnd;
   if(page===p&&lastEar===ear&&!force){
     // Mid-file segments pause the shared video and expose gvEnd instead of raising ended.
     if(on&&!ear&&sceneChanged&&scene==='studio'){present(eventCue(p==='step1'?2:p==='step2'?3:4)||evidenceCue(),{action:true,delay:140});return true;}
     if(on&&!ear&&sceneChanged&&scene==='film'&&!mediaPlaying()){present(pageCue(p,0),{action:true,delay:140});return true;}
     if(on&&!ear&&segmentRising){present(pageCue(p,1)||pageCue(p,0),{action:true,delay:150});return true;}
     updateControls();flush();return false;
   }
   const changed=page!==p;page=p;lastEar=ear;abort();
   if(on)present(ear?pageCue('step2',3):scene==='studio'?(eventCue(p==='step1'?2:p==='step2'?3:4)||pageCue(p,0)):pageCue(page,0),{textOnly:ear,delay:changed?120:80});
   return true;
 }
 function gestureMark(e){if(e.isTrusted!==false)gesture=true;}
 function capture(e){
   gestureMark(e);
   const b=e.target&&e.target.closest?e.target:null;if(!b||strip.contains(b))return;
   const p=actualPage(),special=e.type==='keydown'&&((b.closest('#gL,#gS')&&(e.key==='Enter'||e.key===' '))||(b.closest('#ratios button[aria-pressed="true"]')&&e.key===' '));
   if(e.type==='keydown'&&!special)return;
   if(!isMeaningful(b,p)&&!special)return;
   // The original SVG strike handler repeats while a key is held; extend quiet time without queuing new speech.
   if(e.repeat&&special){if(b.closest('#gL,#gS'))extendQuiet(2800,false);return;}
   const before=snapshot(b);before.forgeKey=!!(special&&b.closest('#ratios button[aria-pressed="true"]'));
   // The original handlers can replace the clicked rod or question button. Preserve action identity before re-render.
   before.row=matchRow(b,p);
   before.kind={video:!!b.closest(videoSelectors),nav:!!b.closest(navSelector),watch:!!b.closest('#watch'),question:!!b.closest('#questions button,.task .mratio'),to:!!b.closest('.task [data-to]'),reset:!!b.closest('#reset,#finReset,#noticeBack'),now:!!b.closest('#nowBtn'),retry:!!b.closest('#gvRetry')};
   snapshots.set(e,before);
   abort();
   if(before.forgeKey)extendQuiet(3150);
   else for(const [s,ms] of audioGuard)if(b.closest(s)){extendQuiet(ms);break;}
 }
 function interact(e){
   gestureMark(e);const b=e.target&&e.target.closest?e.target:null;if(!b||strip.contains(b)||!on)return;
   const before=snapshots.get(e);
   if(e.type==='keydown'&&!before)return;
   if(!before){if(pending)flush();else if(gesture&&active&&!voiceCurrent)updateControls();return;}
   const p=actualPage(),row=before.page===p?before.row:null,kind=before.kind;
   // The original synchronous handler has now updated the public visible page and state.
   if(sync(false)&&before.page!==p)return;
   if(earNow()){present((row&&row.cue.target==='#earT'?row.cue:pageCue('step2',3)),{textOnly:true,action:true});return;}
   const forge=before.forgeKey;
   if(forge){present(eventCue(16),{action:true,delay:600,resolve:()=>actualResult(before,eventCue(16))});return;}
   if(kind.video||mediaPlaying()){present(eventCue(1),{action:true,textOnly:true});return;}
   if(kind.nav){
     // Hash navigation can be asynchronous. Do not speak the outgoing page.
     if(dialogOpen())present(evidenceCue(),{action:true,textOnly:true});return;
   }
   if(before.opt){
     const neutral=evidenceCue(),actual=actualResult(before,neutral);
     present(actual,{action:true,textOnly:actual===neutral,delay:240});return;
   }
   if(kind.watch){present(pageCue(p,0),{action:true,delay:100});return;}
   if(kind.question){present(evidenceCue(),{action:true,delay:250});return;}
   if(kind.to){present(pageCue(p,2)||evidenceCue(),{action:true,delay:200});return;}
   if(kind.reset){present(p==='finish'?pageCue(p,0):evidenceCue(),{action:true,textOnly:true});return;}
   if(kind.now&&!row){present(p==='start'||p==='finish'?pageCue(p,0):evidenceCue(),{action:true,delay:150});return;}
   if(row){
     const cue=row.cue,mayChange=cue===eventCue(5)||cue===eventCue(6)||cue===eventCue(7)||cue===eventCue(8)||cue===eventCue(16)||cue===eventCue(18);
     present(cue,{action:true,delay:Math.max(100,Math.min(1000,cue.delay||0)),textOnly:cue.target==='#earT'||cue===eventCue(1),resolve:mayChange?()=>actualResult(before,cue):null});return;
   }
   if(kind.retry)present(eventCue(1),{textOnly:true,action:true});
 }
 toggle.addEventListener('click',e=>{
   gestureMark(e);on=!on;abort();try{sessionStorage.setItem('pcCompanion_v2',on?'on':'off');}catch(_){}
   if(motion())motion().setEnabled(on);updateControls();if(on)sync(true);
 });
 voicePlay.addEventListener('click',e=>{gestureMark(e);if(voiceCurrent){abort();return;}if(active&&allowVoice(active)){clearReply();speak(active,true);}});
 d.addEventListener('click',capture,true);d.addEventListener('click',interact);
 d.addEventListener('keydown',capture,true);d.addEventListener('keydown',interact);
 d.addEventListener('keydown',e=>{if(e.key==='Escape')abort();},true);
 d.addEventListener('play',()=>{abort();if(on&&page!=='start'&&page!=='finish')present(eventCue(1),{textOnly:true,action:true});},true);
 d.addEventListener('pause',()=>{updateControls();flush();},true);
 d.addEventListener('ended',e=>{updateControls();if(on&&e.target===el('gv')&&!earNow()){if(!sync(false)&&!lastSegmentEnd)present(pageCue(page,1)||pageCue(page,0),{action:true,delay:150});}else flush();},true);
 d.addEventListener('visibilitychange',()=>{if(d.hidden)abort();else updateControls();});
 window.addEventListener('pagehide',abort);
 window.addEventListener('hashchange',()=>setTimeout(()=>sync(false),0));
 const observer=new MutationObserver(()=>sync(false));observer.observe(d.body,{attributes:true,attributeFilter:['data-page']});
 if(stage)observer.observe(stage,{attributes:true,subtree:true,attributeFilter:['data-scene','data-ear','data-forging','hidden']});
 const done=el('done');if(done)observer.observe(done,{attributes:true,attributeFilter:['open']});
 const note=el('notice');if(note)observer.observe(note,{attributes:true,attributeFilter:['hidden']});
 if(motion())motion().setEnabled(on);sync(true);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
