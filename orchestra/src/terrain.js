// 소리로 된 바닥: 연주하는 악기마다 실제 녹음에서 뽑은 한 주기 파형이 동심원으로 퍼지고, 그 악기 색 빛이 고여요.
import * as THREE from 'three';
export const MAXN = 8;
const FIELD = `
  uniform float uT, uRest; uniform sampler2D uWave; uniform vec4 uP[N]; uniform vec4 uC[N];
  float rest(vec2 q){ float r = length(q - vec2(0., .2)), r2 = length(q - vec2(-6.5, -9.));
    return (sin(r * 5.2) * .5 + sin(r * 10.4 + 1.) * .16 + sin(r2 * 3.1) * .34) * smoothstep(.6, 3.4, r) * (1. - smoothstep(13., 26., r)); }
  // cell: 그물 한 칸 크기(칸보다 잔 물결은 솟지 않게, 가장자리가 톱니로 찢어지지 않아요) · full: 1 = 녹음 그대로의 파형(빛을 받는 결), 0 = 낮은 배음만(실제 솟아오르는 높이)
  float H(vec2 q, float full, float cell){ float h = rest(q) * .026 * uRest;
    for (int i = 0; i < N; i++) { if (uP[i].z < .002) continue; float r = length(q - uP[i].xy); if (r > 5.5) continue;
      float env = smoothstep(.22, .95, r) * (1. - smoothstep(1.6, 5.4, r)) * uP[i].z; vec2 s = textureLod(uWave, vec2(r / uC[i].w - uT * .5, (uP[i].w + .5) / 32.), 0.).rg * 2. - 1.;
      h += mix(s.g, s.r, full) * env * (1. - smoothstep(.07, .26, cell / uC[i].w)) * .115 * clamp(uC[i].w, .3, 1.5); }
    return h; }`;
export function makeTerrain(tier, cast) {
  const seg = [90, 150, 220][tier], N = tier === 0 ? 5 : MAXN, NS = tier === 0 ? 26 : 48;
  const g = new THREE.PlaneGeometry(2, 2, seg, seg), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i), 0, -p.getY(i)); // 화면이 보는 곳은 촘촘, 멀수록 성글게(펼치는 일은 아래 셰이더에서)
  const wave = new THREE.DataTexture(new Uint8Array(256 * 32 * 4).fill(128), 256, 32, THREE.RGBAFormat); wave.wrapS = THREE.RepeatWrapping; wave.minFilter = wave.magFilter = THREE.LinearFilter; wave.needsUpdate = true;
  const vec = (n) => Array.from({ length: n }, () => new THREE.Vector4());
  const u = { uT: { value: 0 }, uWave: { value: wave }, uP: { value: vec(N) }, uC: { value: vec(N) }, uS: { value: vec(NS) }, uSn: { value: 0 }, // uP: x, z, 세기, 파형 줄 · uC: 색, 물결 간격 · uS: 그림자 x, z, 반지름, 진하기
    uHouse: { value: 1 }, uBg: { value: new THREE.Color('#e7eaef') }, uRest: { value: 1 }, uReach: { value: 0 }, uVeil: { value: new THREE.Vector4(1, 2, 0, 0) }, uVh: { value: 128 }, uEye: { value: new THREE.Vector3() }, uMid: { value: new THREE.Vector3(0, -3.4, .36) } }; // uMid: 그물 한가운데 x, z, 촘촘함
  if (cast) Object.assign(u, { uSM: { value: null }, uSX: { value: new THREE.Matrix4() }, uSK: { value: new THREE.Vector4(0, 1, 1, 1) } }); // uSK: 켜짐, 1m가 그림자 지도에서 차지하는 폭(가로·세로), 깊이 1m
  // 진짜 그림자: 빛을 막은 물건이 바닥에서 멀수록 가장자리가 흐려져요
  const CAST = `
      #define TAPS(p) ${/Windows/.test(navigator.userAgent) ? 'textureGrad(uSM, p, vec2(0.), vec2(0.))' : 'textureLod(uSM, p, 0.)'}
      uniform sampler2DShadow uSM; uniform mat4 uSX; uniform vec4 uSK;
      float shade(vec3 w){ if (uSK.x < .5) return 1.; vec3 s = (uSX * vec4(w, 1.)).xyz; if (s.x < .001 || s.y < .001 || s.x > .999 || s.y > .999) return 1.; s.z = min(s.z, .9999) - .0006; float a = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), n1 = 0., n2 = 0., sh = 0.;
        for (int i = 0; i < 5; i++) { float r = sqrt((float(i) + .5) / 5.) * .12, t = a + float(i) * 2.39996; vec2 o = vec2(cos(t), sin(t)) * r * uSK.yz; n1 += TAPS(vec3(s.xy + o, s.z - .16 * uSK.w)); n2 += TAPS(vec3(s.xy + o, s.z - .75 * uSK.w)); }
        float R = .01 + .035 * (1. - n1 * .2) + .075 * (1. - n2 * .2);
        for (int i = 0; i < TAP; i++) { float r = sqrt((float(i) + .5) / float(TAP)) * R, t = a + float(i) * 2.39996; sh += TAPS(vec3(s.xy + vec2(cos(t), sin(t)) * r * uSK.yz, s.z)); }
        return sh / float(TAP); }`;
  const m = new THREE.ShaderMaterial({ uniforms: u, defines: { N, NS, TAP: tier > 1 ? 24 : 14 },
    vertexShader: `${FIELD} uniform vec3 uMid; varying vec3 vW; void main(){ vec2 a = abs(position.xz), c = (uMid.z + 3.2 * (1. - uMid.z) * pow(a, vec2(2.2))) * ${(68 / seg).toFixed(4)}; vec3 p = vec3(0.); p.xz = uMid.xy + sign(position.xz) * (a * uMid.z + pow(a, vec2(3.2)) * (1. - uMid.z)) * 34.; p.y = H(p.xz, 0., max(c.x, c.y)); vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `${FIELD} uniform float uHouse, uReach; uniform vec3 uBg, uEye; uniform vec4 uVeil, uS[NS]; uniform float uVh; uniform int uSn; varying vec3 vW;
      ${cast ? CAST : ''}
      void main(){ vec2 q = vW.xz; float dist = distance(uEye, vW), e = .012 + .0042 * dist; float h = H(q, 1., 0.), hx = H(q + vec2(e, 0.), 1., 0.), hz = H(q + vec2(0., e), 1., 0.); vec2 sl = vec2(h - hx, h - hz) / e; sl *= mix(1., .62, uHouse) / (1. + length(sl) * .55 * uHouse); vec3 n = normalize(vec3(sl.x, 1., sl.y));
        vec3 key = normalize(vec3(-.55, .62, .42)); float d = clamp(dot(n, key), 0., 1.), sky = .5 + .5 * n.y; vec3 alb = vec3(.86, .87, .885);
        float sh = 1.; for (int i = 0; i < NS; i++) { if (i >= uSn) break; vec2 o = q - uS[i].xy; float k = uS[i].z; sh *= 1. - uS[i].w * exp(-dot(o, o) / (k * k)); }
        float cs = ${cast ? 'uHouse > .06 && uReach < 2. ? shade(vW) : 1.' : '1.'};
        vec3 c = alb * uHouse * vec3(.985, .99, 1.02) * (.36 * sky * sky + .533 * pow(d / .62, 1.6) * mix(.3, 1., cs)) * sh;
        vec3 Lc = vec3(0., 1.1, -2.6) - vW; float c2 = dot(Lc, Lc), fc = smoothstep(-.05, .9, Lc.y / sqrt(c2)), wide = 1.95 / (1. + c2 * .052); // 여럿이 모이면 평평한 바닥은 모두 같은 자리에서 비춘 것처럼(합이 물들지 않은 흰빛), 색은 물결의 비탈에만 남아요
        for (int i = 0; i < N; i++) { float a = uP[i].z; if (a < .002) continue; vec3 L = vec3(uP[i].x, 1.1, uP[i].y) - vW; float r2 = dot(L, L), ir = 1. / sqrt(r2), lit = smoothstep(-.05, .9, dot(n, L) * ir); lit = max(0., lit + uReach * (fc - smoothstep(-.05, .9, L.y * ir))); c += alb * uC[i].rgb * a * (lit * .85 + .15) * mix(4.4 / (1. + r2 * 1.15), wide, uReach); }
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float f = smoothstep(8.5, 24., length(q + vec2(0., 3.4))); vec3 bg = sRGBTransferOETF(vec4(uBg, 1.)).rgb;
        // 글이 놓이는 왼쪽과 맨 아래는 배경색으로 비워요(uVeil: 옅어지기 시작·끝나는 가로 자리, 세기, 아래쪽 세기). 끝에 고운 알갱이를 섞어 색 띠가 안 생기게
        if (uVeil.z > 0.) { float x = gl_FragCoord.x, a = x < uVeil.x ? 1. - .18 * x / uVeil.x : .82 * clamp((uVeil.y - x) / (uVeil.y - uVeil.x), 0., 1.), b = uVeil.w * clamp(1. - gl_FragCoord.y / uVh, 0., 1.); f = 1. - (1. - f) * (1. - uVeil.z * (1. - (1. - a) * (1. - b))); }
        gl_FragColor.rgb = mix(gl_FragColor.rgb, bg, f) + (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255.;
      }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 2; return { mesh, u, N, wave };
}
// 배음 세기 배열 → 한 주기 파형 한 줄 (R 전체, G 낮은 배음만)
export function writeWave(tex, row, harm, phase) {
  const mk = (n) => { const v = new Float32Array(256); let mx = 0; for (let i = 0; i < 256; i++) { let s = 0; for (let k = 0; k < Math.min(n, harm.length); k++) s += harm[k] * Math.sin(2 * Math.PI * (k + 1) * i / 256 + (phase ? phase[k] || 0 : k * .6)); v[i] = s; mx = Math.max(mx, Math.abs(s)); } return v.map((x) => x / (mx || 1)); };
  const a = mk(12), b = mk(2); putWave(tex, row, a, b); return { a, b };
}
export function putWave(tex, row, a, b) { const d = tex.image.data; for (let i = 0, o = row * 1024; i < 256; i++, o += 4) { d[o] = 128 + 126 * a[i]; d[o + 1] = 128 + 126 * b[i]; } tex.needsUpdate = true; }
