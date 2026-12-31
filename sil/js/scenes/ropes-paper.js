// '무대를 바꾸는 줄'에서 학생이 미는 그림판 두 장. 토렐리가 1645년 파리에서 꾸민 항구 무대의 판화를 윤곽대로 오렸어요(lab/ropes/cut.py, 출처는 CREDITS.md).
// 종이의 자리와 휨은 ropes-stage.js의 board가 정하고, 여기서는 그물에 올려 빛을 비춰요. 발치의 촛불이 아래에서, 무대 안쪽의 빛이 옆에서 와요
import { cl, mix } from '../shape.js'; import { at, off, program, set } from '../gl.js'; import { Sheet, load } from '../../read/paper.js'; import CUT from './ropes-cut.js'; import { board, slot } from './ropes-stage.js';
const SRC = new URL('../../a/ropes/wings.webp', import.meta.url).href;
// 판화를 받아서 풀어 놓기. 그림 장치에 올릴 때 풀면 화면이 한 번 멈춰서(느린 기기에서 0.2초쯤), 할 수 있는 브라우저에서는 뒤에서 미리 풀어 둬요
let got = null; export const bring = () => got || (got = (async () => { if (window.createImageBitmap) try { const r = await fetch(SRC); if (r.ok) return await createImageBitmap(await r.blob(), { premultiplyAlpha: 'premultiply' }); } catch (e) { /* 아래의 옛 방법으로 */ } return load(SRC); })().catch((e) => { got = null; throw e; }));
export class Flats {
  constructor() { this.im = null; this.gl = null; this.sheets = null; }
  // 미리 받아 두기. 못 받으면 실로 짠 배가 그대로 서 있어요
  need(then) { bring().then((im) => { this.im = im; if (then) then(); }, () => {}); }
  // 그림 장치에 올려요. 화면이 새로 만들어졌으면(가벼운 화면, 끊겼다 돌아온 장치) 다시 올려요. 매 장 부르니 isProgram처럼 장치의 대답을 기다리는 것은 쓰지 않아요
  take(gl, world) {
    if (!this.im) return false; if (this.gl && this.world === world) return true; this.drop(); const { im } = this; this.gl = gl; this.world = world; this.P = program(gl, VS, FS, ['p', 'n', 'u']);
    if (this.sheets) this.sheets.forEach((q) => q.wake(gl)); else this.sheets = [[CUT.l, 22], [CUT.r, 20]].map(([r, nx]) => new Sheet(gl, r, im.width, im.height, nx, 14));
    const t = this.tx = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !im.close); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return true;
  }
  // 장면을 떠나면 그림 장치에서 내려요. 받은 그림은 두었다가 돌아오면 다시 올려요
  drop() { const { gl } = this; if (!gl) return; if (!gl.isContextLost() && gl.isProgram(this.P.p)) { gl.deleteProgram(this.P.p); gl.deleteTexture(this.tx); this.sheets.forEach((q) => q.free()); } this.gl = this.tx = this.world = null; }
  // s 무대의 모습, VP 눈, shade 그림자까지 그릴지
  draw(s, VP, fade, shade) {
    const { gl, P } = this, on = s.paper * (s.sink ? 1 : s.dark) * fade; if (on <= .003 || s.sink >= 1) return; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tx); gl.useProgram(P.p); off(gl); set(gl, P, { VP, T: 0, ON: on, MO: s.mm });
    this.sheets.forEach((q, j) => {
      const S = slot(j), wait = cl(1.25 * s.pp[j]), li = mix(j === s.mark ? mix(s.off, 1, s.mk) : s.off * (1 - .40 * s.house - .30 * s.hs), 1, wait * wait * (3 - 2 * wait)); if (li < .01) return;
      // 종이의 모양은 움직였을 때만 다시 셈해요. 바람에 천천히 흔들리는 것은 1초에 스물네 번이면 넉넉해요
      const k = `${Math.round(s.pp[j] * 4e3)} ${Math.round(s.tp[j] * 4e3)} ${s.sink} ${j && !s.calm && s.ww > .002 ? Math.floor(s.t * 24) : 0}`; if (q.k !== k) { q.k = k; q.shape((a, t, o) => board(s, j, a, t, o)); gl.bindBuffer(gl.ARRAY_BUFFER, q.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, q.v); }
      at(gl, 0, q.b, 3, 24, 0); at(gl, 1, q.b, 3, 24, 12); at(gl, 2, q.ub, 2); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, q.ib); set(gl, P, { LI: li, SD: S.s, RC: q.rc });
      for (const sh of shade ? [1, 0] : [0]) { set(gl, P, { SH: sh, OF: sh ? [S.s * .10, -.12, -.10] : [0, 0, 0] }); gl.drawElements(gl.TRIANGLES, q.n, gl.UNSIGNED_SHORT, 0); }
    }); off(gl);
  }
}
const VS = `precision highp float; attribute vec3 p,n; attribute vec2 u; uniform mat4 VP; uniform vec3 OF; varying vec2 vu; varying vec3 vn,vp; void main(){ vu=u; vn=n; vp=p+OF; gl_Position=VP*vec4(vp,1.); }`;
// 잉크 선은 그대로 두고 빛만 자리마다 달라요. 무대 바닥 밑(y < 0)은 그리지 않아요
const FS = `precision highp float; varying vec2 vu; varying vec3 vn,vp; uniform sampler2D T; uniform vec4 RC; uniform float SH,ON,LI,SD,MO;
vec3 film(vec3 x){x=max(x,0.);return pow((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),vec3(.4545));}
void main(){ if(vp.y<0.) discard; if(SH>.5){ gl_FragColor=vec4(0.,0.,0.,texture2D(T,vu,2.6).a*.6*ON); return; }
  vec4 t=texture2D(T,vu,-.5); if(t.a<.01) discard; vec3 c=t.rgb/max(t.a,.01); c=c*c; vec3 n=normalize(vn);
  vec3 a=vec3(-SD*.5,.35-vp.y,1.75); float r=dot(a,a); a=normalize(a); float foot=pow(dot(n,a)*.5+.5,2.)*8./(3.4+r);
  vec3 b=normalize(vec3(-SD*1.8,1.2,.9)); float side=pow(dot(n,b)*.5+.5,3.2), in1=(vu.x-RC.x)/(RC.z-RC.x); in1=SD<0.?in1:1.-in1; // in1 무대 안쪽에 가까운 정도
  vec3 lamp=mix(vec3(1.,.66,.34),vec3(1.,.74,.44),MO)*foot*1.05+mix(vec3(1.,.84,.60),vec3(.66,.84,1.),MO)*side*1.05+.02; lamp*=mix(.42,1.,smoothstep(0.,.75,in1));
  vec3 o=c*lamp*LI*1.25; float e=1.-smoothstep(.35,.98,texture2D(T,vu,1.5).a); o+=vec3(1.,.80,.54)*e*.10*LI; gl_FragColor=vec4(film(o)*t.a,t.a)*ON; }`;
