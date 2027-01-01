'use strict';
// Run explicitly on the user's PC after Voicebox is installed and the local model is ready.
// This program never contacts a non-loopback host, installs anything, or overwrites a clip.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const API = 'http://127.0.0.1:17493';
const MODEL = 'qwen-custom-voice-0.6B';
const ENG = 'qwen_custom_voice';
const PERSONAS = Object.freeze({
  sage: {
    name: 'Pythagoras Compass Sage',
    preset_voice_id: 'Uncle_Fu',
    instructions: '한국어로 말하는 차분하고 친절한 고대 그리스의 스승. 낮고 따뜻한 목소리, 또렷한 발음, 중학생에게 설명하듯 자연스러운 속도. 과장하지 않음.'
  },
  student: {
    name: 'Pythagoras Compass Thalia',
    preset_voice_id: 'Sohee',
    instructions: '한국어로 말하는 호기심 많은 가상의 제자. 명랑하고 또렷한 목소리, 자연스러운 대화와 질문의 억양, 중학생이 편하게 듣는 속도. 과장하지 않음.'
  }
});

function cuesFromFile(file = path.join(__dirname, 'compass-preview-cues.js')) {
  const env = {window:{}};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), env, {filename:path.basename(file),timeout:500});
  const c=env.window.PythCues, items=[];
  if(!c || !c.pages || !Array.isArray(c.events)) throw Error('Cue schema unavailable');
  const add=(id,cue)=>{
    if(!/^[a-z0-9]+-[0-9]{2}$/.test(id)||items.some(x=>x.id===id)||!PERSONAS[cue.role]||typeof cue.text!=='string'||!cue.text.trim()) throw Error('Invalid cue '+id);
    items.push({id,role:cue.role,text:cue.text});
  };
  const order=['start','step1','step2','step3','finish'];
  for(const page of order) {
    if(!Array.isArray(c.pages[page]))throw Error('Missing page '+page);
    c.pages[page].forEach((cue,i)=>add(page+'-'+String(i+1).padStart(2,'0'),cue));
  }
  if(Object.keys(c.pages).length!==order.length)throw Error('Unexpected page');
  c.events.forEach((row,i)=>add('event-'+String(i+1).padStart(2,'0'),row.cue));
  if(items[0].id!=='start-01'||items[1].id!=='start-02'||items.length!==40) throw Error('Cue inventory changed: expected 40 including first two start clips.');
  return items;
}

function wavStats(b){
  if(!Buffer.isBuffer(b)||b.length<44||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WAVE')throw Error('Not RIFF/WAVE');
  const end=b.readUInt32LE(4)+8;
  if(end>b.length||end<44)throw Error('Truncated RIFF');
  let fmt=null,data=null;
  for(let off=12;off+8<=end;){
    const tag=b.toString('ascii',off,off+4),n=b.readUInt32LE(off+4),a=off+8,z=a+n;
    if(z>end)throw Error('Truncated '+tag+' chunk');
    if(tag==='fmt '){
      if(n<16||fmt)throw Error('Invalid fmt chunk');
      const type=b.readUInt16LE(a), channels=b.readUInt16LE(a+2), rate=b.readUInt32LE(a+4), byteRate=b.readUInt32LE(a+8), align=b.readUInt16LE(a+12), bits=b.readUInt16LE(a+14);
      const pcm=type===1 || (type===0xfffe&&n>=40&&b.subarray(a+24,a+40).equals(Buffer.from('0100000000001000800000aa00389b71','hex')));
      if(!pcm||![8,16,24,32].includes(bits)||channels<1||channels>2||rate<8000||rate>192000||align!==channels*bits/8||byteRate!==rate*align)throw Error('WAV must be integer PCM, mono or stereo');
      fmt={bits,channels,rate,align};
    }
    if(tag==='data'){
      if(data)throw Error('Ambiguous data chunks');
      data=b.subarray(a,z);
    }
    off=z+(n&1);
  }
  if(!fmt||!data||data.length%fmt.align!==0)throw Error('Missing or misaligned WAV data');
  const seconds=data.length/(fmt.rate*fmt.align),bytes=fmt.bits/8;
  if(seconds<0.20||seconds>45)throw Error('Implausible duration '+seconds.toFixed(3)+' s');
  let sum=0,peak=0,count=0,audible=0;
  for(let k=0;k<data.length;k+=bytes){
    let x;
    switch(fmt.bits){
      case 8:x=(data[k]-128)/128;break;
      case 16:x=data.readInt16LE(k)/32768;break;
      case 24:x=data.readIntLE(k,3)/8388608;break;
      default:x=data.readInt32LE(k)/2147483648;
    }
    const q=Math.abs(x);peak=Math.max(peak,q);sum+=q*q;count++;if(q>=0.002)audible++;
  }
  const rms=Math.sqrt(sum/count),active=audible/count;
  if(peak<0.006||rms<0.0008||active<0.003)throw Error('WAV is silent or almost silent');
  return {seconds:+seconds.toFixed(3),peak:+peak.toFixed(5),rms:+rms.toFixed(5),sampleRate:fmt.rate,channels:fmt.channels,bits:fmt.bits};
}

function payload(role){
  const p=PERSONAS[role];
  return {name:p.name,language:'ko',voice_type:'preset',preset_engine:ENG,default_engine:ENG,preset_voice_id:p.preset_voice_id};
}

async function request(fetcher,method,resource,body,kind='json'){
  if(!/^\/(?:profiles(?:\/[A-Za-z0-9_-]+)?|v1\/audio\/speech)$/.test(resource))throw Error('Refusing unexpected local path');
  const response=await fetcher(API+resource,{
    method,redirect:'error',signal:AbortSignal.timeout(kind==='wav'?900000:45000),
    headers:body?{'Content-Type':'application/json',Accept:kind==='wav'?'audio/wav':'application/json'}:{Accept:'application/json'},
    ...(body?{body:JSON.stringify(body)}:{})
  });
  if(!response.ok){
    // Do not print profile lists, response bodies, or unrelated details.
    throw Error(method+' '+resource+' HTTP '+response.status);
  }
  return kind==='wav'?Buffer.from(await response.arrayBuffer()):await response.json();
}
function listFrom(result){
  if(Array.isArray(result))return result;
  if(result&&Array.isArray(result.profiles))return result.profiles;
  throw Error('Unexpected /profiles list format; no mutation attempted');
}
function exact(list,name){
  const found=list.filter(x=>x&&x.name===name);
  if(found.length>1)throw Error('Duplicate profile name: '+name+'; not choosing arbitrarily');
  return found[0]||null;
}
function unwrap(result){return result&&result.profile?result.profile:result;}
function normalizeId(p) {
  const id=p&&(p.id||p.profile_id);
  if(typeof id!=='string'||!/^[A-Za-z0-9_-]+$/.test(id))throw Error('Profile ID unavailable');
  return id;
}
function missingFields(p,expected){return Object.keys(expected).filter(key=>p[key]===undefined||p[key]===null);}
function verifyFields(p,expected) {
  for(const [k,value] of Object.entries(expected))if(p[k]!==value)throw Error(expected.name+': '+k+' does not match required preset; existing profile preserved');
  return normalizeId(p);
}
async function profiles(fetcher,roles,log=console.log){
  let rows=listFrom(await request(fetcher,'GET','/profiles'));
  const result={};
  for(const role of new Set(roles)){
    const expected=payload(role);let match=exact(rows,expected.name);
    if(!match){
      const created=unwrap(await request(fetcher,'POST','/profiles',expected));
      if(!created||created.name&&created.name!==expected.name)throw Error('Unexpected profile creation response');
      // Verify exact persisted name; never pick an arbitrary profile.
      rows=listFrom(await request(fetcher,'GET','/profiles'));
      match=exact(rows,expected.name);
      if(!match)throw Error('New profile not confirmed: '+expected.name);
      if(created.id&&normalizeId(match)!==created.id)throw Error('Profile identity verification failed: '+expected.name);
      log('CREATED preset '+expected.name);
    }else log('REUSE exact preset '+expected.name);
    if(missingFields(match,expected).length){
      const id=normalizeId(match);
      match=unwrap(await request(fetcher,'GET','/profiles/'+id));
      if(!match||match.name!==expected.name||normalizeId(match)!==id)throw Error('Profile detail did not match '+expected.name);
    }
    result[role]=verifyFields(match,expected);
  }
  if(result.sage&&result.student&&result.sage===result.student)throw Error('Character profiles unexpectedly share an ID');
  return result;
}
async function synth(fetcher,item,ids){
  const voice=ids[item.role];
  if(!voice)throw Error('Missing verified preset '+item.role);
  const b=await request(fetcher,'POST','/v1/audio/speech',{
    model:MODEL,voice,input:item.text,response_format:'wav',instructions:PERSONAS[item.role].instructions
  },'wav');
  return {b,stats:wavStats(b)};
}

function validateFolder(dir){
  try{fs.mkdirSync(dir);}catch(e){if(e.code!=='EEXIST')throw e;}
  const s=fs.lstatSync(dir);
  if(!s.isDirectory()||s.isSymbolicLink())throw Error('Refusing non-directory or symlink '+dir);
}
function existingClip(file){
  let s;try{s=fs.lstatSync(file);}catch(e){if(e.code==='ENOENT')return null;throw e;}
  if(!s.isFile()||s.isSymbolicLink())throw Error('Refusing non-regular clip '+path.basename(file));
  try{return wavStats(fs.readFileSync(file));}
  catch(e){throw Error('Existing clip invalid; not overwriting '+path.basename(file)+': '+e.message);}
}
function writeExclusive(file,b){
  const fd=fs.openSync(file,'wx');
  try{fs.writeFileSync(fd,b);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
}

async function main(args=process.argv.slice(2),fetcher=fetch,log=console.log){
  if(args.some(x=>!['--pilot','--manifest'].includes(x)))throw Error('Usage: node compass-preview-voice-build.cjs [--pilot|--manifest]');
  const items=cuesFromFile();
  if(args.includes('--manifest')){log(JSON.stringify(items,null,2));return;}
  const selected=args.includes('--pilot')?items.slice(0,2):items;
  const folder=path.join(__dirname,'compass-preview-voice');
  validateFolder(folder);
  const pending=[];
  // Preflight all selected filenames before creating any profiles.
  for(const item of selected){
    const file=path.join(folder,item.id+'.wav'),stats=existingClip(file);
    if(stats)log('SKIP valid '+item.id+' '+JSON.stringify(stats));
    else pending.push(item);
  }
  if(!pending.length){log('DONE '+selected.length+' verified clips; no requests');return;}
  const ids=await profiles(fetcher,pending.map(x=>x.role),log);
  let n=selected.length-pending.length;
  for(const item of pending){
    const file=path.join(folder,item.id+'.wav');
    // Guard against an unrelated process creating the file while the previous request was running.
    const prior=existingClip(file);if(prior){n++;log('SKIP valid '+item.id+' '+JSON.stringify(prior));continue;}
    log('GENERATE '+item.id+' ['+item.role+'] '+new Date().toISOString());
    const {b,stats}=await synth(fetcher,item,ids);
    writeExclusive(file,b);
    const final=existingClip(file);
    n++;log('OK '+n+'/'+selected.length+' '+item.id+' '+JSON.stringify({...stats,bytes:b.length}));
    if(!final)throw Error('Persisted clip not found '+item.id);
  }
  log('DONE '+n+'/'+selected.length+' verified clips; '+folder);
}

module.exports={wavStats,cuesFromFile,profiles,synth,payload,main};
if(require.main===module)main().catch(e=>{console.error('BLOCKED '+e.message);process.exitCode=1;});
