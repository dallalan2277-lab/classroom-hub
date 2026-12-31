// 사슬 모양이 된 바닥에 놓이는 옛 책의 쪽: 푀이예 《콩트르당스 모음》(파리, 1706년) 178쪽. 그림은 lab/dance/page.py가 만들고, 출처와 권리는 CREDITS.md에 있어요.
// 내가 잡고 있던 실이 갈라져 쪽의 가장자리로 가고, 쪽은 바닥 아래 어두운 데에서 그 실에 끌려 올라와요. 책의 좌표와 바닥의 좌표가 같아서 다 올라오면 인쇄된 길이 내가 걸은 자리와 겹쳐요. 내려가면 실은 다시 한 가닥이에요.
import { ez, mix, rnd } from '../shape.js'; import { at, buf, cl, NOISE, off, program, set, sm } from '../gl.js'; import { X, Z } from './dance-hall.js';
const SRC = new URL('../../a/dance/page.webp', import.meta.url).href, BOX = [-3, -2.5, 102.5, 171], DEEP = 12, INK = [1, .86, .62]; // BOX 종이의 왼, 위, 오른, 아래(쪽 너비 100). DEEP 올라오기 전의 깊이
const FEET = new Float32Array(16); let im = null, own = null; // own 지금 화면에 올린 것 { world, P, b }
export const load = () => { if (im) return; im = new Image(); im.onload = () => { im.ready = true; }; im.onerror = () => { im = null; }; im.src = SRC; };
export const ready = () => !!(im && im.ready);
// 다 썼으면 그림 장치에서 지워요. 장치가 끊겼다 돌아오면 world가 새것이고 예전에 만든 것은 못 써요(isProgram이 거짓). 받은 그림은 두었다가 돌아오면 다시 올려요
export function free(world) { if (own) { const { gl } = own.world; if (gl.isProgram(own.P.p)) { gl.deleteProgram(own.P.p); gl.deleteBuffer(own.b); } } own = null; if (world && world.tx[SRC]) { world.gl.deleteTexture(world.tx[SRC]); delete world.tx[SRC]; } }
const low = (p) => -(1 - ez(p)) * DEEP;
// 종이. 바탕 위, 실 아래에 그려요. p 올라온 만큼, lum 방의 밝기, men 춤추는 사람들(발밑에 그늘이 져요), h·q 화면의 높이와 선명도(맨 위의 작은 단추 뒤는 어둡게 가라앉혀요)
export function sheet(world, p, lum, calm, men, h, q) {
  if (p <= .002 || !ready()) return; const { gl } = world; if (!world.tx[SRC]) world.picture(SRC, im); if (own && own.world !== world) free(); if (!own) own = { world, P: program(gl, VS, FS, ['q']), b: buf(gl, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])) };
  men.forEach((o, i) => { FEET[i * 2] = o.x; FEET[i * 2 + 1] = o.z; }); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, world.tx[SRC]); gl.useProgram(own.P.p); off(gl); at(gl, 0, own.b, 2);
  set(gl, own.P, { VP: world.C.VP, R: [X(BOX[0]), Z(BOX[1]), X(BOX[2]), Z(BOX[3])], Y: calm ? 0 : low(p), T: 0, D: FEET, HD: [h - 44 * q, h - 100 * q], SH: sm(.8, 1, p), ON: sm(0, calm ? 1 : .6, p), L: lum * mix(.35, 1, sm(.25, 1, p)) }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
// 쪽을 끌어 올리는 실. from 내가 잡은 실의 두 끝, 이미 적힌 고삐 뒤에 이어 적어요
const PINS = [[0, 0], [.33, 0], [.67, 0], [1, 0], [1, .24], [1, .5], [1, .76], [1, 1], [.67, 1], [.33, 1], [0, 1], [0, .76], [0, .5], [0, .24]];
export function lines(world, p, from, calm) {
  if (p <= .002 || !ready()) return; const { W } = world, k = sm(.02, .62, p), y = calm ? 0 : low(p), [A, B] = from, b = .62 * sm(.02, .3, p);
  PINS.forEach(([u, v], i) => { const x = mix(X(BOX[0] + .8), X(BOX[2] - .8), u), z = mix(Z(BOX[1] + .8), Z(BOX[3] - .8), v), t = i / (PINS.length - 1); for (let j = 0; j < 2 && W.ln < W.X; j++) { const o = (j - .5) * .05 + (rnd(i, j) - .5) * .02, P = [mix(mix(A[0], B[0], t), x, k), mix(A[1], y, k), mix(mix(A[2], B[2], t), z, k)], Q = [mix(mix(A[0], B[0], 1 - t), x * 2.1 + o * 9, k), mix(B[1], 13, k), mix(mix(A[2], B[2], 1 - t), z * 2.1 + (rnd(j, i) - .5) * .5, k)]; W.lead(W.ln++, P, Q, b, INK, -1.5 * k, 0); } });
}
const VS = `precision highp float; attribute vec2 q; uniform mat4 VP; uniform vec4 R; uniform float Y; varying vec2 u,w; void main(){ u=q; w=mix(R.xy,R.zw,q); gl_Position=VP*vec4(w.x,Y,w.y,1.); }`;
// 촛불은 윗자리 왼쪽 하나예요. 가장자리는 옛 종이처럼 아주 조금 비뚤고 얇게 빛나요
const FS = `precision highp float; varying vec2 u,w; uniform sampler2D T; uniform float ON,L,SH; uniform vec2 HD; uniform vec2 D[8]; ${NOISE}
void main(){ vec2 sz=vec2(9.28,15.27), e=min(u,1.-u)*sz; e+=(vec2(ns(w.yy*.7+3.),ns(w.xx*.7+9.))-.5)*.07; float d=.09-length(max(.09-e,0.)), a=smoothstep(.02,.045,d); if(a<.004) discard;
  vec3 c=texture2D(T,u).rgb; c*=c; vec2 g=vec2(ns(w*.55+vec2(.3,0.)),ns(w*.55+vec2(7.,.3)))-.5; vec3 l=vec3(-3.2,5.4,-4.2)-vec3(w.x,0.,w.y); float r=length(l); l/=r; float n=dot(normalize(vec3(g.x*.55,1.,g.y*.55)),l), f=46./(21.+r*r*.48);
  float s=0.; for(int i=0;i<8;i++){ vec2 q=w-D[i]-vec2(.16,.20); s+=exp(-dot(q,q)*3.4); } s=1.-min(.72,s*.72)*SH;
  vec3 o=c*mix(vec3(1.,.66,.40),vec3(1.,.82,.60),smoothstep(.2,1.1,n*f))*n*f*s*L*.33*mix(.16,1.,smoothstep(HD.x,HD.y,gl_FragCoord.y)); o+=vec3(1.,.72,.42)*(1.-smoothstep(.03,.12,d))*.05*L; gl_FragColor=vec4(film(o),1.)*a*ON; }`;
