// 악기 재질 — Blender 쪽 orch.py와 같은 이름. 꼭짓점마다 재질 값을 실어 악기 한 종류를 한 번에 그려요.
import * as THREE from 'three';
// name: [r,g,b (linear), roughness, metalness, 결(0 없음 1 곧은결 2 불꽃결)]
export const MAT = {
  brass: [.94, .56, .18, .15, 1, 0], brass_raw: [.7, .45, .19, .32, 1, 0], goldplate: [.98, .62, .24, .16, 1, 0], silver: [.93, .925, .91, .12, 1, 0], nickel: [.7, .68, .64, .17, 1, 0], steel: [.56, .57, .59, .26, 1, 0],
  copper: [.86, .37, .2, .16, 1, 0], bronze: [.76, .5, .23, .28, 1, 0], bronze_dark: [.2, .12, .062, .42, 1, 0], string_steel: [.7, .7, .7, .3, 1, 0], string_wound: [.74, .66, .52, .35, 1, 0],
  grenadilla: [.017, .013, .012, .27, 0, 0], ebony: [.016, .0135, .0125, .36, 0, 0], cork: [.5, .3, .14, .85, 0, 0], cane: [.72, .52, .24, .5, 0, 0], thread_red: [.42, .016, .03, .6, 0, 0], ivory: [.82, .78, .68, .35, 0, 0],
  black_metal: [.02, .02, .022, .4, .5, 0], black_lacquer: [.012, .012, .013, .12, 0, 0], rubber: [.03, .03, .03, .8, 0, 0], leather: [.11, .05, .025, .6, 0, 0], felt: [.86, .83, .76, .95, 0, 0], felt_red: [.5, .03, .04, .95, 0, 0],
  drumhead: [.84, .81, .74, .42, 0, 0], drumhead_coated: [.88, .875, .85, .7, 0, 0], pearl_red: [.45, .012, .02, .16, 0, 0], shell_white: [.86, .85, .82, .2, 0, 0], horsehair: [.86, .8, .66, .55, 0, 0],
  spruce: [.54, .2, .046, .2, 0, 1], maple_flame: [.36, .088, .017, .18, 0, 2], maple_red: [.2, .022, .012, .16, 0, 2], rosewood: [.24, .066, .026, .3, 0, 1], boxwood: [.5, .27, .09, .35, 0, 1], maple_pale: [.66, .45, .23, .4, 0, 1], walnut: [.16, .07, .03, .35, 0, 1], harp_maple: [.55, .27, .09, .22, 0, 2],
  plaster: [.8, .8, .8, .62, 0, 0],
};
// 가장 먼저 떨리는 곳의 재질(떨리는 부품이 따로 나뉘어 있지 않은 모형에서 '떨리는 곳 보기'에 써요)
export const VIBMAT = { violin: /^string_/, viola: /^string_/, cello: /^string_/, bass: /^string_/, harp: /^(string_|ivory|thread_red)/, timpani: /^drumhead/, bassdrum: /^drumhead/, snare: /^drumhead/, tambourine: /^(drumhead|bronze|silver)/, xylophone: /^rosewood/, triangle: /^steel/, cymbals: /^bronze/, tamtam: /^bronze/, castanets: /^grenadilla/, woodblock: /^maple_pale/, whip: /^maple_pale/, oboe: /^cane/, bassoon: /^cane/, clarinet: /^cane/, flute: /^goldplate/, piccolo: /^goldplate/ };
const DITHER = 'fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))))';
// 공용 재질: 진짜 재질(re)은 소리가 시작되는 곳에서부터 번지고, 빛(gl)은 그 악기가 내는 색빛이에요.
// 규칙: 석고는 빛의 색을 입고, 진짜 악기는 제 색을 보여 줘요(색빛은 바닥에서 되비치는 만큼만).
export function instrumentMaterial({ close = false, vib = false, grain = close } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 1, envMapIntensity: 1 }); if (!close) m.defines = { ...m.defines, INST: 1 }; if (grain) m.defines = { ...m.defines, GRAIN: 1 };
  m.userData.u = { uReal: { value: 0 }, uGlow: { value: new THREE.Color(0, 0, 0) }, uO: { value: new THREE.Vector4(0, 0, 0, 1) }, uHouse: { value: 1 }, uXray: { value: 0 }, uShow: { value: 1 }, uPulse: { value: new THREE.Vector4(0, 0, 0, 0) }, uLip: { value: new THREE.Vector4(0, 0, 0, 0) }, uEdge: { value: new THREE.Vector2(0, 0) } }; // uLip: 입이 닿는 곳(점, 반지름) · uEdge: 활이 글자판 앞에서 사라지는 곳(px)
  if (vib) Object.assign(m.userData.u, { uVb: { value: new THREE.Vector4(0, 0, 0, 1) }, uVa: { value: 0 }, uVs: { value: 0 }, uVt: { value: 1 } });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, m.userData.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      ${vib ? 'uniform vec4 uVb, uPulse; uniform float uVa, uVs, uVt;' : ''}
      attribute vec4 aAlb; attribute vec4 aMat; varying vec4 vAlb; varying vec4 vMat; varying vec3 vLoc; varying vec2 vG; attribute vec2 aUv;
      #ifdef USE_INSTANCING
      attribute vec4 aInst; attribute float aFade; varying vec4 vInst; varying float vFade;
      #endif`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vAlb = vec4(aAlb.rgb * aAlb.rgb, aAlb.a); vMat = aMat; vLoc = position; vG = aUv;
      ${vib ? `{ vec3 o = position - uVb.xyz; float R = uVb.w; if (uVt < 1.5) { float t = clamp(o.y / R * .5 + .5, 0., 1.); transformed.x += sin(t * 3.1416) * uVs * uVa * R * .016 * (mod(floor(position.x * 260.), 2.) * 2. - 1.); transformed += normal * uPulse.w * R * .007; } else if (uVt < 2.5) { float r = length(o) / R; transformed += normal * (1. - smoothstep(0., 1., r)) * uVs * uVa * R * .05; } else transformed += normal * uVs * uVa * R * .05; }` : ''}
      #ifdef USE_INSTANCING
      vInst = aInst; vFade = aFade;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vAlb; varying vec4 vMat; varying vec3 vLoc; varying vec2 vG; uniform float uReal, uHouse, uXray, uShow; uniform vec3 uGlow; uniform vec4 uO, uPulse, uLip; uniform vec2 uEdge; float gReal, gEdge, gLit, gKey; vec3 gGl;
      #ifdef INST
      varying vec4 vInst; varying float vFade;
      #endif
      float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      {
        #ifdef INST
        float re = vInst.w; vec3 gl = vInst.rgb; float sw = vFade;
        #else
        float re = uReal; vec3 gl = uGlow; float sw = uShow; if (uEdge.y > 0.) sw *= smoothstep(uEdge.x, uEdge.y, gl_FragCoord.x);
        #endif
        if (sw < .996 && ${DITHER} > sw) discard;
        float y = distance(vLoc, uO.xyz) / uO.w + (n2(vLoc.xy * 34.) + n2(vLoc.zy * 34.) - 1.) * .05;
        float e = re * 1.24 - .12; gGl = gl; gReal = smoothstep(y - .035, y + .035, e); gEdge = re > .001 && re < .999 ? smoothstep(.07, 0., abs(e - y)) : 0.;
        gLit = mix(uHouse, 1., gReal * .92 * saturate(max(gl.r, max(gl.g, gl.b)) * 1.5)); // 진짜 악기가 연주하면 그 악기만 비추는 흰 조명이 켜져요
        vec3 alb = vAlb.rgb;
        #ifdef GRAIN
        vec2 fw = fwidth(vG);
        if (vMat.z > .2 && gReal > 0.) { // 나뭇결: 화면에서 너무 촘촘해지는 결은 스스로 옅어져요
          float g = (n2(vG * vec2(5., 760.)) - .5) * .55 * (1. - smoothstep(.2, .65, fw.y * 760.)) + (n2(vG * vec2(8., 230.) + 7.) - .5) * .5 * (1. - smoothstep(.25, .8, fw.y * 230.)) + (n2(vG * vec2(2.5, 42.) + 3.) - .5) * .42;
          if (vMat.z > .6) { float sw2 = dot(normalize(vViewPosition), vec3(1., 0., 0.)) * 1.4, f = n2(vec2(vG.x * 88. + n2(vG * vec2(16., 34.)) * 1.7 + sw2, vG.y * 9.)); g = g * .62 + (smoothstep(.22, .78, f) - .55) * .62 * (1. - smoothstep(.3, .9, fw.x * 88.)); }
          alb *= mix(vec3(.44, .33, .27), vec3(1.2, 1.24, 1.32), saturate(g + .62)) ; }
        #endif
        diffuseColor.rgb = mix(vec3(.59, .6, .62), alb, gReal) * mix(mix(.2, .35, gReal), 1., vAlb.a);
      }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.7, vMat.x + (n2(vLoc.xy * 42. + vLoc.z * 31.) - .5) * .05 * vMat.y, gReal);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vMat.y * gReal;')
      .replace('#include <aomap_fragment>', `
        { float ao = vAlb.a; gKey = min(1.2, dot(reflectedLight.directDiffuse, vec3(1.)) / max(.03, dot(diffuseColor.rgb, vec3(1.)))); reflectedLight.directDiffuse *= mix(.025, 1., gLit); reflectedLight.directSpecular *= mix(.02, 1., gLit) * mix(.5, 1., ao); reflectedLight.indirectDiffuse *= mix(.25, 1., ao) * mix(.055, 1., gLit); reflectedLight.indirectSpecular *= mix(.3, 1., ao) * mix(.1, 1., gLit) * mix(1., 1.25, gReal * (1. - vMat.y)); }`)
      .replace('#include <opaque_fragment>', `
        { vec3 N = normalize(normal), Vv = normalize(vViewPosition); float up = inverseTransformDirection(N, viewMatrix).y; float fr = pow(1. - saturate(dot(N, Vv)), mix(3.4, 2.5, gReal));
          float wrap = saturate(.62 - .5 * up); vec3 base = mix(diffuseColor.rgb, mix(diffuseColor.rgb, vec3(1.), .35), metalnessFactor);
          { vec3 tn = diffuseColor.rgb / max(.001, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b))); outgoingLight *= mix(vec3(1.), mix(vec3(1.), tn, .42) * 1.06, metalnessFactor * (1. - smoothstep(.12, .75, max(outgoingLight.r, outgoingLight.g)))); } // 어두운 쪽 금속은 서로 비쳐서 더 붉고 진해요(올리브빛 막기)
          outgoingLight += gGl * mix(base * 1.3 * (wrap * 1.02 + .1 + gKey * 1.05) + fr * .5, base * wrap * .42 + fr * .2 * mix(1., .5, metalnessFactor), gReal) * mix(.4, 1., vAlb.a);
          outgoingLight *= 1. + .75 * (1. - uHouse) * (1. - gReal) * (1. - saturate(max(gGl.r, max(gGl.g, gGl.b)) * 3.)); // 어두운 무대의 석고: 고르는 단추라서 형태가 보일 만큼
          outgoingLight += gEdge * (gGl * .8 + vec3(1., .96, .9) * .9);
          if (uXray > .5) outgoingLight = mix(outgoingLight, vec3(.9, .91, .93) * uHouse, .5);
          if (uPulse.w > 0.) { float pw = uLip.w > 0. ? 1. - smoothstep(uLip.w * .75, uLip.w, distance(vLoc, uLip.xyz)) : 0.; outgoingLight = mix(min(outgoingLight, vec3(1.1)), uPulse.rgb * (.62 + .55 * fr + .3 * up) + min(outgoingLight, vec3(1.)) * .12, uPulse.w * max(vMat.w, pw)); } }
        #include <opaque_fragment>`);
    if (!s.fragmentShader.includes('gGl * mix')) console.warn('shader hook miss');
  };
  m.customProgramCacheKey = () => 'inst' + (close ? 1 : 0) + (vib ? 'v' : '') + (grain ? 'g' : '');
  return m;
}
export function studioEnv(renderer) {
  // 반사에 비칠 조명판: 흰 천장 띠 + 옆 세로 띠 + 어두운 지평선(금속 윤곽이 또렷해져요)
  const sc = new THREE.Scene(); const mk = (c, i, w, h, p) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); o.position.set(...p); o.lookAt(0, 0, 0); sc.add(o); };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.ShaderMaterial({ side: 1, vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: 'varying vec3 d; void main(){ float y = d.y; float v = mix(.7, .3, smoothstep(-1., -.45, y)) * (1. - .55 * smoothstep(-.25, .6, d.x)); v = mix(v, .07 + .12 * smoothstep(.2, 1., d.z), smoothstep(-.42, -.05, y)); v = mix(v, .42, smoothstep(.0, .12, y)); v = mix(v, .22, smoothstep(.2, .5, y)); v = mix(v, .8, smoothstep(.62, 1., y)); gl_FragColor = vec4(vec3(v) * vec3(.97, .985, 1.03), 1.); }' })); sc.add(sky);
  mk('#ffffff', 9, 9, 4, [-7, 8, 7]); mk('#fff6ea', 7, 2.2, 9, [10, 3, 4]); mk('#eef4ff', 5, 10, 3, [3, 7, -10]); mk('#ffffff', 3.4, 1.4, 8, [-11, 2, -3]); mk('#fdfbf6', 2.4, 8, 2.4, [-2, 1.4, 12]); mk('#fffdf8', 5.5, 1.5, 7, [5.2, 2.6, 9.5]);
  const p = new THREE.PMREMGenerator(renderer); const t = p.fromScene(sc, .012, .1, 60).texture; p.dispose(); sc.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); return t;
}
