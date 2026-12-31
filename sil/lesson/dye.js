// S2 시안(sil/lab/seam/dye.js)에서 고르신 '가'의 번짐을 옮겨 왔어요.
// 바탕: 프롤로그의 어둠과, 잡은 실에서 번져 나오는 곡의 색.
// 색은 둥글게 퍼지지 않아요. 벽도 보이지 않는 곧은 실로 짜여 있어서, 실마다 다른 길이만큼 타고 올라가고 내려가요.
import { full, NOISE } from '../js/gl.js';

const COPY = 'precision mediump float; varying vec2 u; uniform sampler2D TX; void main(){ gl_FragColor=vec4(texture2D(TX,u).rgb,1.); }';
const FRAG = `precision highp float; varying vec2 u; uniform vec2 RES,E,D,O; uniform vec3 W,C; uniform float R,S,CW,FLAT;
${NOISE}
void main(){ vec2 q=(u-O)*vec2(RES.x/RES.y,1.); float g=exp(-dot(q,q)*2.6); vec3 c=film(vec3(.0032,.0030,.0036)+C*g*(.75+.5*fb(u*vec2(RES.x/RES.y,1.)*2.5)));
  float a=FLAT;
  if(R>.5){ vec2 p=gl_FragCoord.xy-E; float s=dot(p,D),n=dot(p,vec2(-D.y,D.x)),sd=step(0.,n),d=abs(n);
    // 벽의 실 한 올: 올마다 번지는 길이가 달라요. 가까운 올끼리는 비슷하게, 그 위에 조금씩 들쭉날쭉하게
    float k=s/CW,i=floor(k),f=fract(k)*2.-1.; float low=ns(vec2(i*.017,3.+sd*41.))*.62+ns(vec2(i*.071,9.+sd*23.))*.38, hi=h2(vec2(i*.37,sd*7.+1.));
    float al=s<0.?-s/(R*1.05+1.):s/max(S,1.); float r=R*sqrt(max(0.,1.-al*al))*(.50+.72*low+.34*hi*hi), b=r-d;
    float edge=2.+R*.012; float on=step(.0001,1.-al*al); a=max(a,smoothstep(-edge,edge*.4,b)*on);
    // 앞서 번지는 물기: 색이 닿기 전에 올 끝이 먼저 어렴풋이 젖어요
    float wet=.30*exp(-max(0.,-b)/(R*.05+3.))*on*smoothstep(0.,30.,R);
    // 앞쪽에서만 올이 보이고, 지나간 자리는 고른 벽이 돼요
    float fr=exp(-max(0.,b)/(R*.10+10.)); vec3 w=W*mix(1.,.62+.30*hi,fr)*mix(1.,1.-.34*f*f,fr); w+=W*fr*(1.-f*f)*hi*.35;
    c=mix(c,w,max(a,wet*(1.-a))); } else c=mix(c,W,a);
  gl_FragColor=vec4(c+(h2(gl_FragCoord.xy)-.5)/255.*1.6,1.); }`;

export class Dye {
  constructor(gl) { this.gl = gl; this.f = full(gl, FRAG); this.g = this.tx = null; }
  free() { this.f.free(); if (this.g) this.g.free(); if (this.tx) this.gl.deleteTexture(this.tx); this.g = this.tx = null; }
  // e: 잡은 끝(화면 픽셀, 위가 0), d: 끝에서 반대쪽으로 가는 방향, R: 번진 길이, S: 실을 따라 간 길이, w: 곡의 벽색
  draw(W, H, { e = [0, 0], d = [-1, 0], R = 0, S = 0, w = [0, 0, 0], q = 1, o = [.5, .5], flat = 0, keep = false }) {
    const gl = this.gl; if (gl.bindVertexArray) gl.bindVertexArray(null); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    // [S12] 느린 기기(keep)에서 색이 번지기 전에는 가만히 있는 어둠이라, 한 번 그린 것을 담아 두고 다시 써요. 눈이 천천히 움직여 빛의 자리가 화면의 0.4%쯤 옮겨 가면 새로 담아요
    const dark = keep && R <= .5 && !flat, k = this.at; if (dark && this.tx && k[0] === W && k[1] === H && Math.hypot(o[0] - k[2], o[1] - k[3]) < .004) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tx); this.g({}); return; }
    this.f({ RES: [W, H], E: [e[0] * q, H - e[1] * q], D: [d[0], -d[1]], O: [o[0], 1 - o[1]], W: w.slice(0, 3), C: [.010, .008, .007], R: R * q, S: S * q, CW: 3.2 * q, FLAT: flat }); if (!dark) return;
    gl.activeTexture(gl.TEXTURE0); if (!this.tx) { this.g = full(gl, COPY); this.tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tx); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }
    gl.bindTexture(gl.TEXTURE_2D, this.tx); gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, 0, 0, W, H, 0); this.at = [W, H, o[0], o[1]];
  }
}
