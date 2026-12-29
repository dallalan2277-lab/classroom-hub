// 나누기 전 커밋 0e02151에서 잰 도구다. S1을 합친 뒤(2026-12-29)에는 World를 부르는 방법이 바뀌어 그대로는 돌지 않는다.
// 어두운 실(sil, WebGL1 방식)과 활동의 실(baroque, WebGL2)을 캔버스 하나에서 번갈아 그려 보는 시험.
// 2026-12-29 앱 안 브라우저에서 돌린 결과: 세 번 오가는 동안 따로 그린 그림과 가장 큰 차이가 255 가운데 1, WebGL 오류 0.
// 쓰는 법: 저장소 맨 위 폴더에서 `python -m http.server 8769 --bind 127.0.0.1`을 켜고 http://localhost:8769/ 의 아무 쪽에서 개발자 도구에 붙여 넣는다.
// S2가 참고할 것: ANGLE_instanced_arrays의 이름을 WebGL2 함수로 이어 주는 몇 줄, sil을 그리기 전의 gl.bindVertexArray(null).
const {World} = await import('/sil/js/world.js'); const {Loom,Batch,Cam,hex} = await import('/baroque/src/loom.js');
const W=800,H=500; const mk=()=>{const c=document.createElement('canvas'); c.style.cssText=`position:fixed;left:-2000px;top:0;width:${W}px;height:${H}px`; document.body.appendChild(c); return c;};
const shim=(gl)=>{const o=gl.getExtension.bind(gl); gl.getExtension=(n)=>n==='ANGLE_instanced_arrays'?{vertexAttribDivisorANGLE:(i,d)=>gl.vertexAttribDivisor(i,d),drawArraysInstancedANGLE:(m,f,n2,p)=>gl.drawArraysInstanced(m,f,n2,p)}:o(n); return gl;};
const wall=hex('#086b63'), th=hex('#f7fff6'), ba=hex('#ffc857');
const batch=()=>{const b=new Batch(200,8,1); for(let i=0;i<120;i++) b.add(-4+i*.07,-1.5,0,-4+i*.07,1.2+Math.sin(i*.2)*.5,0,.02,th,ba); b.add(-5,1.6,0,5,1.6,0,.05,th,th); return b;};
const drawLoom=(L,b)=>{const cam=new Cam(); cam.set({eye:[0,0,7],at:[0,0,0],fov:.8}); L.begin(cam,wall,[40,.03],0,1); L.shadow({z:-.6,w:2,c:hex('#02332f'),a:.3}); L.draw(b,0); L.shadow(null); L.draw(b);};
const drawWorld=(w,gl)=>{ if(gl.bindVertexArray) gl.bindVertexArray(null); w.t=0; w.look(W,H); w.draw(W,H); };
const read=(gl)=>{const p=new Uint8Array(W*H*4); gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,p); return p;};
const diff=(a,b)=>{let s=0,m=0,l=0;for(let j=0;j<a.length;j++){if(j%4===3)continue;const d=Math.abs(a[j]-b[j]);s+=d;if(d>m)m=d;l+=a[j];}const n=a.length*.75;return {mean:+(s/n).toFixed(4),max:m,bright:+(l/n).toFixed(1)};};
const attr={antialias:true,alpha:false,preserveDrawingBuffer:true};
// 따로 그린 것
const c1=mk(), g1=shim(c1.getContext('webgl2',attr)); c1.width=W;c1.height=H; const w1=new World(g1,false); w1.set(3); for(let i=0;i<160;i++) w1.step(1,1/60,true); drawWorld(w1,g1); const soloWorld=read(g1);
const c2=mk(), g2=c2.getContext('webgl2',attr); const L2=new Loom(c2); L2.size=()=>{c2.width!==W&&(c2.width=W);c2.height!==H&&(c2.height=H);return [W,H,1];}; const b2=batch(); drawLoom(L2,b2); const soloLoom=read(g2);
// 한 화면에서 번갈아 그린 것
const c3=mk(), g3=shim(c3.getContext('webgl2',attr)); c3.width=W;c3.height=H; const L3=new Loom(c3); L3.size=()=>[W,H,1]; const w3=new World(g3,false); w3.set(3); for(let i=0;i<160;i++) w3.step(1,1/60,true); const b3=batch(); const res=[];
for(let r=0;r<3;r++){ drawLoom(L3,b3); const a=read(g3); const e1=g3.getError(); drawWorld(w3,g3); const b=read(g3); const e2=g3.getError(); res.push({round:r,loom:diff(soloLoom,a),world:diff(soloWorld,b),e1,e2}); }
[c1,c2,c3].forEach(c=>{const g=c.getContext('webgl2'); const x=g.getExtension('WEBGL_lose_context'); x&&x.loseContext(); c.remove();});
({same:g3===L3.gl, soloLoomBright:diff(soloLoom,soloLoom).bright, soloWorldBright:diff(soloWorld,soloWorld).bright, res})
