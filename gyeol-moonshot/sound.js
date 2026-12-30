'use strict';
// 표본 위치는 원본 악기 파일의 표시음으로 보정한다.
const MIDI = n=>60+12*Math.floor(n/7)+[0,2,4,5,7,9,11][(n%7+7)%7];
const pitches='도레미파솔라시', syll=n=>pitches[(n%7+7)%7];
const clone=x=>JSON.parse(JSON.stringify(x));
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const bar=()=>({h:[0,2,4],m:Array(8).fill(null)});
function report(song){
  const front=song.slice(0,4), ref=front[0].h;
  let pairs=[],diff=[];
  for(let i=0;i<4&&song.length===8;i++){
    const a=song[i],b=song[i+4],h=equal(a.h,b.h),m=equal(a.m,b.m);
    if(h&&m){if(!equal(a.h,ref)||a.m.some(x=>x!==null))pairs.push(i)}
    else if(h||equal(a.m.map(x=>x===null),b.m.map(x=>x===null)))diff.push(i)
  }
  return {away:front.slice(1,3).some(b=>!equal(b.h,ref)),home:equal(front[3].h,ref),
    count:front.flatMap(b=>b.m).filter(x=>x!==null).length,pairs,diff}
}
class Ensemble{
  constructor(){
    this.sources=new Set();this.buffers={};this.pending={};this.ctx=null;this.run=null;this.seq=0;
    this.ready=false;this.volume=.76;this.lead='flute';this.timer=0;this.off={};this.gen=0
  }
  async open(){
    if(!this.ctx){
      const c=this.ctx=new AudioContext({latencyHint:'interactive'});
      this.main=c.createGain();this.main.gain.value=this.volume;
      this.dry=c.createGain();this.dry.connect(c.destination);const mix=c.createDynamicsCompressor();
      mix.threshold.value=-15;mix.knee.value=13;mix.ratio.value=5;mix.attack.value=.005;mix.release.value=.21;
      this.main.connect(mix).connect(c.destination);
      this.send=c.createGain();this.send.gain.value=.135;
      const tail=c.createConvolver(),ir=c.createBuffer(2,c.sampleRate*.84|0,c.sampleRate);
      for(let ch=0;ch<2;ch++){let a=ir.getChannelData(ch);for(let j=520;j<a.length;j++)a[j]=(Math.random()*2-1)*(1-j/a.length)**3.7}
      tail.buffer=ir;this.send.connect(tail).connect(this.main);
    }
    if(this.ctx.state!=='running')await this.ctx.resume()
  }
  load(i){
    if(this.buffers[i])return Promise.resolve();
    if(!this.pending[i])this.pending[i]=(async()=>{
      let str=atob(BANK[i].data),u=new Uint8Array(str.length);
      for(let t=0;t<str.length;t++)u[t]=str.charCodeAt(t);
      let decoder=this.ctx||new OfflineAudioContext(1,1,44100);let b=await decoder.decodeAudioData(u.buffer),a=b.getChannelData(0),k=0;
      for(let t=0;t<b.sampleRate*.09;t++)if(Math.abs(a[t])>Math.abs(a[k]))k=t;
      this.off[i]=Math.abs(a[k])>.05?k/b.sampleRate-.02:0;this.buffers[i]=b;
    })().finally(()=>delete this.pending[i]);
    return this.pending[i]
  }
  async prepare(all=true){
    await this.open();
    await this.load('harp');
    if(all)await Promise.all([this.load('cello'),this.load(this.lead)])
  }
  note(id,n,time,duration,velocity,pan=0,group='song',mode='sus'){
    const c=this.ctx,b=this.buffers[id];if(!b)return;
    const keys=BANK[id],m=MIDI(n),list=keys.g[id==='harp'?'hit':mode];
    const q=list.map(k=>keys.n[k]).reduce((a,v)=>Math.abs(a[0]-m)<Math.abs(v[0]-m)?a:v);
    let s=c.createBufferSource(),g=c.createGain(),k=this.off[id],start=Math.max(c.currentTime,time),rate=2**((m-q[0])/12);
    s.buffer=b;s.playbackRate.value=rate;
    const sustain=q[2]>0&&q[3]>q[2]&&mode!=='pizz';
    if(sustain){s.loop=true;s.loopStart=q[2]+k;s.loopEnd=q[3]+k}
    const len=sustain?duration:Math.min(duration,(q[4]-q[1])/rate-.03);
    const attack=sustain?.026:.004, release=Math.min(len*.36,sustain?.125:.24);
    g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(velocity,start+attack);
    g.gain.setValueAtTime(velocity,start+len-release);g.gain.linearRampToValueAtTime(0,start+len);
    let sink=g;s.connect(g);
    if(c.createStereoPanner){sink=c.createStereoPanner();sink.pan.value=pan;g.connect(sink)}
    if(group==='test'){sink.connect(this.dry)}else if(this.blending&&group==='song'){sink.connect(this.blending)}else{sink.connect(this.main);sink.connect(this.send)}
    const voice={s,g,start,group};this.sources.add(voice);
    s.onended=()=>{this.sources.delete(voice);sink.disconnect();s.disconnect();g.disconnect()};
    s.start(start,Math.max(0,q[1]+k));s.stop(start+len+.015)
  }
  cut(which=()=>true){
    if(!this.ctx)return;let t=this.ctx.currentTime;
    for(const v of this.sources)if(which(v)){
      const g=v.g.gain;
      if(g.cancelAndHoldAtTime)g.cancelAndHoldAtTime(t);else{const current=g.value;g.cancelScheduledValues(t);g.setValueAtTime(current,t)}
      g.linearRampToValueAtTime(0,t+.038);v.s.stop(t+.04);this.sources.delete(v)
    }
  }
  async touch(notes,solo=false){
    const key=++this.gen;
    try{
      await this.prepare(false);
      if(key!==this.gen)return;
      this.cut(v=>v.group==='hand'&&!solo);
      const t=this.ctx.currentTime+.005;
      notes.forEach((n,i)=>this.note('harp',n,t+i*.021,solo?.74:1.32,solo?.52:.35,(i-1)*.13,'hand'));
      this.load('cello').catch(()=>{});this.load(this.lead).catch(()=>{})
    }catch(e){audioError(e)}
  }
  stop(){
    this.seq++;this.gen++;clearInterval(this.timer);this.cut();let old=this.run;this.run=null;
    if(old?.layers)for(const g of old.layers)setTimeout(()=>g.disconnect(),70);
    if(old)old.done(false)
  }
  async start(opts){
    this.stop();let id=this.seq;
    this.run={...opts,waiting:true,id};onTransport();
    try{
      await this.prepare(!opts.audition);
      if(id!==this.seq)return;
      if(opts.blind){await this.blindSequence(opts,id);return}if(opts.blend){
        opts.layers=[0,1].map(()=>{const g=this.ctx.createGain();g.connect(this.main);g.connect(this.send);return g});
        this.run.layers=opts.layers;this.setBlend(this.run.pos,true)
      }
      const t=this.ctx.currentTime+.07;
      Object.assign(this.run,{waiting:false,start:t,tick:0,half:30/opts.bpm});
      this.scheduler();this.timer=setInterval(()=>this.scheduler(),24);onTransport()
    }catch(e){if(this.seq===id){this.stop();audioError(e)}}
  }
  setBlend(pos,init=false){
    const r=this.run;if(!r?.blend)return;r.pos=pos;if(!r.layers)return;
    const a=pos*Math.PI*.5,S=Math.cos(a)+Math.sin(a),norm=Math.max(1,S*.88);
    for(let i=0;i<2;i++){
      const x=(i?Math.sin(a):Math.cos(a))/norm,g=r.layers[i].gain;
      if(init)g.value=x;else g.setTargetAtTime(x,this.ctx.currentTime,.03)
    }
  }
  async blindSequence(opts,id){
    // 각 마디를 독립 렌더링하고 동일한 부분은 복사한다. 잔향·압축 차이가 단서가 되지 않게 한다.
    const c=this.ctx,sr=c.sampleRate,len=Math.round(sr*240/opts.bpm),mix=c.createBuffer(1,len*8,sr);
    const cache=new Map(),out=mix.getChannelData(0);
    for(let i=0;i<8;i++){
      let bar=opts.bars[i],key=bar.h.join('/');
      if(!cache.has(key)){
        const off=new OfflineAudioContext(1,len,sr),a=new Ensemble();
        a.ctx=off;a.off=this.off;a.buffers=this.buffers;a.dry=off.destination;
        bar.h.forEach((n,j)=>a.note('harp',n,.035+j*.013,len/sr-.12,.31,0,'test'));
        cache.set(key,(await off.startRendering()).getChannelData(0))
      }
      out.set(cache.get(key),len*i)
    }
    if(id!==this.seq)return;
    const start=c.currentTime+.1,s=c.createBufferSource(),g=c.createGain();
    s.buffer=mix;g.gain.value=this.volume;s.connect(g).connect(this.dry);
    const voice={s,g,start,group:'ear'};this.sources.add(voice);
    Object.assign(this.run,{start,half:len/sr/8,waiting:false});
    s.onended=()=>{this.sources.delete(voice);s.disconnect();g.disconnect();if(id===this.seq){this.run=null;opts.done(true)}};
    s.start(start);onTransport()
  }
  locate(){
    let r=this.run;if(!r||r.waiting)return null;
    const latency=Math.min(.15,(this.ctx.outputLatency||0)+.007);
    const k=Math.max(0,(this.ctx.currentTime-r.start-latency)/r.half),total=r.ids.length*8;
    let x=r.loop?k%total:Math.min(total-.0001,k);
    return {k,x,bar:r.ids[Math.floor(x/8)],beat:Math.floor(x%8),phase:x%8/8,pass:Math.floor(x/32)}
  }
  scheduler(){
    const r=this.run;if(!r||r.waiting)return;
    const c=this.ctx,t=c.currentTime,N=r.ids.length*8;
    if(!r.loop&&t>r.start+N*r.half+.16){
      clearInterval(this.timer);this.run=null;r.done(true);return
    }
    if(t-r.start-r.tick*r.half>.095)r.tick=Math.ceil((t-r.start)/r.half);
    while((r.loop||r.tick<N)&&r.start+r.tick*r.half<t+.102){
      const index=r.tick%N,j=index%8,i=r.ids[Math.floor(index/8)],b=r.bars[i],at=r.start+r.half*r.tick;
      if(r.audition){
        if(j===0)b.h.forEach((n,v)=>this.note('harp',n,at+.013*v,r.half*7.6,.34))
      }else if(r.blend){
        for(let z=0;z<2;z++){this.blending=r.layers[z];this.renderTick(r.bars[r.slot+z*4],j,at,r.half)}
        this.blending=null
      }else this.renderTick(b,j,at,r.half);
      r.tick++
    }
  }
  renderTick(b,j,t,h){
    // 낮은음은 맨 아래 성부를 한 옥타브 아래에서, 화음은 펼쳐 낸다.
    if(j===0||j===4)this.note('cello',b.h[0]-7,t,h*(j===0?3.96:3.58),j===0?.184:.125,-.14,'song','pizz');
    const v=[0,1,2,1,0,2,1,2][j],gain=[.28,.151,.235,.117,.221,.14,.205,.123][j];
    this.note('harp',b.h[v],t,h*4.7,gain,(v-1)*.23);
    if(b.m[j]!=null){
      const accent=j%4===0?1:j%2===0?.92:.78;
      this.note(this.lead,b.m[j],t+.002,this.lead==='harp'?h*2.65:h*(j%2===0?1.09:.98),(this.lead==='harp'?.53:.245)*accent,.11)
    }
  }
}
