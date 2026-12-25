// 네 줄. 카메라를 향한 얇은 띠로 그리고, 튕기면 누른 자리에서 줄받침까지만 부풀어 흔들린다.
// 실제로 1초에 수백 번 떨리는 줄은 눈에 '부푼 띠'로 보이므로 그 모양을 그대로 계산한다.
import * as THREE from 'three';
import { SCALE, STR_Z_NUT, PEGS, fretX, stringY } from './size.js';

const RADIUS = [0.00046, 0.00058, 0.00052, 0.00042];
const SADDLE_Z = 0.005;
const SEG = 56;

const vert = /* glsl */`
uniform vec3 uA, uB; uniform float uR, uAmp, uStop, uPx, uShade;
varying float vSide, vGrow, vAlong;
#include <common>
#include <logdepthbuf_pars_vertex>
void main() {
  float t = position.x;
  vAlong = t;
  float s = clamp((t - uStop) / (1.0 - uStop), 0.0, 1.0);
  float grow = uAmp * sin(3.14159265 * s);
  vec3 p = mix(uA, uB, t);
  if (uShade > 0.5) p += vec3(0.0012, -0.0016, -0.0024);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec3 dir = normalize((modelViewMatrix * vec4(uB - uA, 0.0)).xyz);
  vec3 side = normalize(cross(dir, normalize(-mv.xyz)));
  float minR = -mv.z * uPx;                 // 멀리서도 한 점보다 가늘어지지 않게
  float r = max(uR, minR) + grow;
  vGrow = grow / max(uR, minR);
  vSide = position.y;
  mv.xyz += side * position.y * r;
  gl_Position = projectionMatrix * mv;
}`;
const frag = /* glsl */`
uniform vec3 uColor; uniform float uShade, uDim;
varying float vSide, vGrow, vAlong;
void main() {
  float e = 1.0 - smoothstep(0.82, 1.0, abs(vSide));
  if (uShade > 0.5) { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.42 * e / (1.0 + vGrow)); return; }
  float round = sqrt(max(0.0, 1.0 - vSide * vSide));
  vec3 still = uColor * (0.42 + 0.62 * round) + vec3(0.28) * pow(round, 14.0);
  // 흔들릴 때: 가운데보다 양 끝에 오래 머무르므로 가장자리가 진하다
  float edge = 0.30 + 0.70 * pow(abs(vSide), 5.0);
  float k = clamp(vGrow * 0.9, 0.0, 1.0);
  vec3 col = mix(still, uColor * 1.08, k);
  float a = mix(1.0, clamp(edge * 2.1 / (1.0 + 0.28 * vGrow), 0.16, 0.95), k);
  gl_FragColor = vec4(col, a * e * uDim);
  #include <colorspace_fragment>
}`;

function strip(seg) {
  const pos = new Float32Array((seg + 1) * 2 * 3), idx = [];
  for (let i = 0; i <= seg; i++) for (let k = 0; k < 2; k++) {
    const o = (i * 2 + k) * 3; pos[o] = i / seg; pos[o + 1] = k ? 1 : -1;
  }
  for (let i = 0; i < seg; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
  return g;
}

export function createStrings(scene, colors) {
  const long = strip(SEG), short = strip(1);
  const px = { value: 0.0005 };
  const items = colors.map((c, i) => {
    const a = new THREE.Vector3(0.002, stringY(i, 0), STR_Z_NUT);
    const b = new THREE.Vector3(-SCALE, stringY(i, -SCALE), SADDLE_Z);
    const peg = PEGS[i];
    const make = (geo, A, B, shade) => {
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
        vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        uniforms: {
          uA: { value: A }, uB: { value: B }, uR: { value: RADIUS[i] }, uAmp: { value: 0 }, uStop: { value: 0 },
          uPx: px, uShade: { value: shade ? 1 : 0 }, uDim: { value: 1 }, uColor: { value: new THREE.Color(c) },
        },
      }));
      m.frustumCulled = false; m.renderOrder = shade ? 3 : 4;
      scene.add(m);
      return m;
    };
    const mesh = make(long, a, b, false), shadow = make(long, a, b, true);
    const head = make(short, a, new THREE.Vector3(peg.x, peg.y, 0.0022), false);
    return { mesh, shadow, head, amp: 0, tau: 0.5, stop: 0 };
  });
  return {
    items,
    ends: (i) => [items[i].mesh.material.uniforms.uA.value, items[i].mesh.material.uniforms.uB.value],
    // 화면에서 적어도 w점 굵기로 보이게 한다(heightPx는 화면 점 기준 높이)
    setPixel(fov, heightPx, w) { px.value = Math.tan(THREE.MathUtils.degToRad(fov / 2)) * 2 / heightPx * w / 2; },
    pluck(i, fret, gain) {
      const s = items[i];
      s.stop = -fretX(fret) / SCALE;
      s.amp = Math.min(0.0030, 0.0011 + 0.0021 * gain) * (0.7 + 0.3 * (1 - s.stop));
      s.tau = 0.62 - 0.3 * s.stop;
    },
    stop(i) { items[i].tau = Math.min(items[i].tau, 0.05); },
    dim(on) { for (const s of items) for (const m of [s.mesh, s.head]) m.material.uniforms.uDim.value = on ? 0.35 : 1; },
    // 줄이 기둥의 안쪽 면에 감겼는지 바깥 면에 감겼는지
    wind(i, outer) { const b = items[i].head.material.uniforms.uB.value; b.y = PEGS[i].y + (outer ? Math.sign(PEGS[i].y) * 0.0062 : 0); },
    // 한 줄만 또렷하게(조율할 때). -1이면 모두
    only(k) { items.forEach((s, i) => { for (const m of [s.mesh, s.head]) m.material.uniforms.uDim.value = k < 0 || i === k ? 1 : 0.28; }); },
    // 아직 흔들리는 줄이 있으면 true
    step(dt) {
      let moving = false;
      for (const s of items) {
        if (s.amp <= 0) continue;
        s.amp *= Math.exp(-dt / s.tau);
        if (s.amp < 0.00003) s.amp = 0; else moving = true;
        s.mesh.material.uniforms.uAmp.value = s.shadow.material.uniforms.uAmp.value = s.amp;
        s.mesh.material.uniforms.uStop.value = s.shadow.material.uniforms.uStop.value = s.stop;
      }
      return moving;
    },
  };
}
