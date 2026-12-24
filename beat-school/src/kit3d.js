// 3D 드럼 세트(three.js). '악기가 맡은 일' 레슨에서만 불러온다. 모양은 Blender로 만든 assets/m/kit*.glb
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const V = THREE.Vector3, TAU = Math.PI * 2, UP = new V(0, 1, 0), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const OF = { kick: 'kick', kick_head: 'kick', kick_front: 'kick', kick_beater: 'kick', kick_pedal: 'kick', kick_chain: 'kick', snare: 'snare', snare_head: 'snare', snare_wires: 'snare', stick_L: 'stickL', stick_R: 'stickR', tomHigh: 'tomHigh', tomHigh_head: 'tomHigh', tomMid: 'tomMid', tomMid_head: 'tomMid', floorTom: 'floorTom', floorTom_head: 'floorTom', hat_top: 'hat', hat_bottom: 'hat', hat_stand: 'hat', hat_pedal: 'pedal', crash: 'crash', crash_stand: 'crash', throne: 'throne' };
const HEAD = { kick: 'kick_head', snare: 'snare_head', tomHigh: 'tomHigh_head', tomMid: 'tomMid_head', floorTom: 'floorTom_head' };
const VIEW = { player: { p: [-.04, 1.85, 1.85], t: [-.105, .51, 0], f: 39.2 }, audience: { p: [-.55, 1.2, -2.85], t: [-.17, .365, 0], f: 30.5 } }, REF = 1600 / 1100;
const WAVES = 3, RAD = Math.PI / 180, R0 = { hat: .178, crash: .203, pedal: .07 };
// 채가 닿는 자세(손 위치, 회전). Blender에서 잰 값: 채 끝이 막에 딱 닿는다
const POSE = { hat: { R: [-.4966, .9634, .3814, -.1095, .4351, .0534, .8921] }, snare: { L: [-.4973, .6773, .5425, -.0335, -.289, -.0101, .9567] }, tomHigh: { R: [.0084, .7738, .0226, .1165, .329, -.0409, .9362] }, tomMid: { R: [.2495, .7605, .0848, .1288, .1268, -.0166, .9834] }, floorTom: { R: [.6002, .6655, .5166, -.0865, .1214, .0106, .9888] }, crash: { R: [-.3025, .958, .0201, -.0334, .2922, .0102, .9557] } };

function room(r) { // 반사에 비칠 조명판
  const s = new THREE.Scene(), box = (c, i, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 12), new THREE.ShaderMaterial({ side: 1, vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 d; void main(){ float v = mix(.42, .16, smoothstep(-.5, -.02, d.y)); v = mix(v, .5, smoothstep(0., .1, d.y)); v = mix(v, .34, smoothstep(.2, .5, d.y)); v = mix(v, .95, smoothstep(.6, 1., d.y)); gl_FragColor = vec4(vec3(v) * vec3(.98, .99, 1.02), 1.); }' })));
  box('#fff', 7, 9, 4, [-7, 8, 5]); box('#fff8ee', 5, 2.4, 9, [10, 4, 3]); box('#eef4ff', 4, 10, 3, [2, 7, -10]); box('#fff', 3, 1.4, 8, [-11, 2, -3]);
  const g = new THREE.PMREMGenerator(r), t = g.fromScene(s, .02, .1, 60).texture; g.dispose(); s.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); return t;
}
// 막: 친 자리에서 물결이 번지고, 느리게 보기에서는 막 전체가 오르내린다(원형 막의 가장 낮은 떨림)
function headMaterial(src, R) {
  const m = src.clone(), u = { uT: { value: 0 }, uW: { value: Array.from({ length: WAVES }, () => new THREE.Vector4(0, 0, -99, 0)) }, uK: { value: new THREE.Vector2(26, 7) }, uS: { value: 0 }, uTint: { value: new THREE.Vector4(0, 0, 0, 0) }, uR: { value: R } }; m.roughness = .62; m.roughnessMap = m.metalnessMap = m.aoMap = m.normalMap = null; m.metalness = 0; m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u); s.vertexShader = 'varying vec2 vH; uniform float uS, uR;\nfloat j0(float x){ float q = x * x * .25; return 1. - q + q * q * .25 - q * q * q / 36. + q * q * q * q / 576.; }\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vH = position.xz / uR; float rr = min(1., length(vH) / .92); transformed.y += uS * uR * j0(2.405 * rr);').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n { vec2 p0 = position.xz / uR; float r0 = min(.92, length(p0)); float g0 = -uS * 2.405 * .5 * (2.405 * r0) * (1. - .125 * 5.78 * r0 * r0); vec2 d0 = r0 > .001 ? p0 / r0 : vec2(0.); objectNormal = normalize(objectNormal + vec3(-g0 * d0.x, 0., -g0 * d0.y)); }');
    s.fragmentShader = `varying vec2 vH; uniform float uT; uniform vec4 uW[${WAVES}]; uniform vec2 uK; uniform vec4 uTint;\n` + s.fragmentShader.replace('#include <opaque_fragment>', `
      vec2 g = vec2(0.); for (int i = 0; i < ${WAVES}; i++) { float t = uT - uW[i].z; if (t < 0. || t > 1.2) continue; vec2 d = vH - uW[i].xy; float r = length(d) + 1e-4, f = r - 1.7 * t; g += d / r * cos(uK.x * f) * (exp(-t * uK.y) * exp(-f * f * 8.) + .5 * exp(-t * uK.y * 1.3) * exp(-r * r * 5.)) * uW[i].w; }
      g *= smoothstep(.95, .8, length(vH)); float l = dot(g, normalize(vec2(-.5, -.85))); outgoingLight *= 1. + clamp(l, -.42, .3); outgoingLight = mix(outgoingLight, uTint.rgb * (.55 + .6 * dot(outgoingLight, vec3(.333))), uTint.a * smoothstep(.97, .92, length(vH)));
      #include <opaque_fragment>`);
  }; return m;
}

export async function createKit({ url, tier = 2, reduced = false }) {
  const T0 = performance.now(), marks = {}, mk = (k) => { marks[k] = Math.round(performance.now() - T0); };
  const canvas = document.createElement('canvas'); canvas.className = 'k3d'; canvas.setAttribute('aria-hidden', 'true');
  const force = /[?&]kit=3d/.test(location.search), r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: tier > 0, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !force });
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.shadowMap.autoUpdate = false; r.setClearColor(0, 0);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(39, 1, .1, 20); scene.environment = room(r); const key = new THREE.DirectionalLight('#fff7ec', 2.1); key.position.set(-1.7, 3.6, 2.1); key.castShadow = true; key.shadow.mapSize.setScalar(tier > 1 ? 2048 : 1024); Object.assign(key.shadow.camera, { left: -1.7, right: 1.7, top: 1.7, bottom: -1.7, near: .5, far: 8 }); key.shadow.radius = 5; key.shadow.normalBias = .012; key.shadow.bias = -.0004; scene.add(key);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.ShadowMaterial({ opacity: .2, color: '#151a26' })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  mk('gl'); const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url), N = {}, parts = {}; scene.add(gltf.scene); gltf.scene.updateMatrixWorld(true); mk('model');
  gltf.scene.traverse((o) => { const nm = o.name && OF[o.name] ? o.name : null; if (!nm) return; N[nm] = o; o.userData.p0 = o.position.clone(); o.userData.q0 = o.quaternion.clone(); });
  const heads = {}, mats = new Map();
  for (const nm in N) { const id = OF[nm], P = parts[id] ||= { id, nodes: [], mats: new Set(), show: 1, showT: 1 }; P.nodes.push(N[nm]); N[nm].traverse((o) => { if (!o.isMesh) return; o.userData.part = id; o.castShadow = !/stick|chain|beater/.test(nm); o.receiveShadow = true; const k = id + o.material.name; if (!mats.has(k)) { const m = o.material.clone(); m.transparent = true; if (/bronze/.test(m.name)) m.envMapIntensity = 1.15; if (/head/.test(m.name)) { m.roughnessMap = m.metalnessMap = m.aoMap = m.normalMap = null; m.roughness = .62; } mats.set(k, m); P.mats.add(m); } o.material = mats.get(k); }); }
  for (const id in HEAD) { const n = N[HEAD[id]]; if (!n) continue; let d; n.traverse((o) => { if (o.isMesh) d = o; }); d.geometry.computeBoundingBox(); const R = d.geometry.boundingBox.max.x, src = d.material, m = headMaterial(src, R); parts[id].mats.delete(src); d.material = m; d.castShadow = false; parts[id].mats.add(m); heads[id] = { m, u: m.userData.u, d, n, R }; }
  if (parts.throne) N.throne.visible = false;
  const K = { canvas, parts, w: 0, h: 0, view: 'player', dimT: 0, dim: 0, ok: true, az: 0, el: 0, azT: 0, elT: 0, reduced }; let dirty = 3, vm = 0, vT = 0, scale = 1, slow = 0, lag = 0, last = 0, pedalT = 0, pedal = 0, beat = { a: 0, t: -9 }, shake = {}, slowOn = null; const wob = { hat: null, crash: null };
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); K.ok = false; K.onlost && K.onlost(); });

  // ---- 카메라 ----
  const A = new V(), B = new V(), C = new V(), Q = new THREE.Quaternion();
  function aim() {
    const a = VIEW.player, b = VIEW.audience, s = vm * vm * (3 - 2 * vm), T = A.set(...a.t).lerp(B.set(...b.t), s).clone(), pa = new V(...a.p).sub(new V(...a.t)), pb = new V(...b.p).sub(new V(...b.t)); const sa = new THREE.Spherical().setFromVector3(pa), sb = new THREE.Spherical().setFromVector3(pb); let dth = sb.theta - sa.theta; if (dth > 0) dth -= TAU; const sp = new THREE.Spherical(sa.radius + (sb.radius - sa.radius) * s, sa.phi + (sb.phi - sa.phi) * s + K.el, sa.theta + dth * s + K.az);
    cam.position.setFromSpherical(sp).add(T); cam.up.copy(UP); cam.lookAt(T); const asp = K.w / Math.max(1, K.h), f = (a.f + (b.f - a.f) * s) * Math.PI / 180, th = Math.tan(f / 2); cam.fov = 2 * Math.atan(Math.max(th * 1.02, th * REF / asp * .86)) * 180 / Math.PI; cam.aspect = asp; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  }
  K.size = (w, h) => { if (!w || !h) return; K.w = w; K.h = h; r.setPixelRatio(Math.min(devicePixelRatio || 1, [1, 1.5, 2, 2][tier] || 1.5) * scale); r.setSize(w, h, false); aim(); dirty = 3; };
  K.look = (v, now) => { K.view = v; vT = v === 'audience' ? 1 : 0; if (now || reduced) vm = vT; K.azT = K.elT = 0; dirty = 3; };
  K.orbit = (dx, dy) => { K.azT = Math.max(-.7, Math.min(.7, K.azT - dx * .005)); K.elT = Math.max(-.35, Math.min(.28, K.elT - dy * .004)); dirty = 3; };
  // ---- 자리 ----
  const spot = { kick: ['kick_head', 0, .014, 0], snare: ['snare_head', 0, .007, 0], tomHigh: ['tomHigh_head', 0, .005, 0], tomMid: ['tomMid_head', 0, .006, 0], floorTom: ['floorTom_head', 0, .008, 0], hat: ['hat_top', .02, .012, .107], crash: ['crash', .024, .008, .118], pedal: ['hat_pedal', 0, .03, .03] };
  K.screen = (id) => { const s = spot[id]; if (!s || !N[s[0]]) return null; const o = N[s[0]], p = o.localToWorld(A.set(s[1], s[2], s[3])).project(cam), x = (p.x * .5 + .5) * K.w, y = (.5 - p.y * .5) * K.h; const R = heads[id] ? heads[id].R : R0[id], d = cam.position.distanceTo(o.getWorldPosition(C)); return { x, y, r: R / d / Math.tan(cam.fov * Math.PI / 360) * K.h / 2, hide: p.z > 1 }; };
  const ray = new THREE.Raycaster(), M2 = new THREE.Vector2();
  K.pick = (x, y) => { aim(); ray.setFromCamera(M2.set(x / K.w * 2 - 1, 1 - y / K.h * 2), cam); const hit = ray.intersectObject(gltf.scene, true).find((q) => { const p = q.object.userData.part; return p && p !== 'throne' && !/^stick/.test(p); }); let id = hit && hit.object.userData.part, at = null; if (hit && heads[id] && hit.object === heads[id].d) { const q = heads[id].d.worldToLocal(hit.point.clone()); at = [q.x / heads[id].R, q.z / heads[id].R]; } if (!id) { let best = Math.max(44, Math.min(K.w, K.h) * .07); for (const k in spot) { const s = K.screen(k); if (!s) continue; const d = Math.hypot(s.x - x, s.y - y) - s.r * .5; if (d < best) { best = d; id = k; } } } return id ? { id, at } : null; };

  // ---- 소리에 맞춘 움직임 ----
  const waveN = {}; const KW = { kick: [15, 4.2, .9], snare: [30, 6.5, .75], tomHigh: [26, 5, .8], tomMid: [22, 4.6, .8], floorTom: [17, 4, .9] };
  K.strike = (id, vel = .8, t = performance.now() / 1000, at = null) => { dirty = 3; const H = heads[id]; if (H) { const w = H.u.uW.value[waveN[id] = ((waveN[id] || 0) + 1) % WAVES], k = KW[id]; w.set(at ? at[0] : id === 'kick' ? 0 : (Math.random() - .5) * .3, at ? at[1] : (Math.random() - .5) * .3, t, reduced ? 0 : k[2] * (.4 + vel * .7)); H.u.uK.value.set(k[0], k[1]); } if (id === 'kick' && !reduced) beat = { a: 1, t }; if (POSE[id] && !playing && !reduced) { const S = POSE[id].R ? STICK.stickR : STICK.stickL; S.p = POSE[id].R || POSE[id].L; S.t = t; } if (!reduced && (id === 'hat' || id === 'crash')) wob[id] = { t, a: (id === 'crash' ? .15 : pedal > .5 ? .008 : .05) * (.4 + vel * .8) }; shake[id] = t; };
  K.slow = (id, hz, div = 60, amp = .1) => { slowOn = id ? { id, hz: hz / div, amp, t: performance.now() / 1000 } : null; if (!id) for (const k in heads) heads[k].u.uS.value = 0; dirty = 3; };
  K.wave = (t = performance.now() / 1000) => { if (!slowOn) return 0; const q = t - slowOn.t; return Math.exp(-q * .34) * Math.sin(TAU * slowOn.hz * q); };
  K.tint = (id, color, a = .8) => { const H = heads[id]; if (!H) return; const c = new THREE.Color(color); H.u.uTint.value.set(c.r, c.g, c.b, a); dirty = 3; };
  K.pedal = (shut) => { pedalT = shut ? 1 : 0; dirty = 3; };
  K.show = (id, on) => { if (parts[id]) { parts[id].showT = on ? 1 : 0; dirty = 3; } };
  K.shut = () => pedalT > .5;
  // 채: 다음에 칠 때를 미리 알고 들어 올렸다가, 소리가 나는 순간 닿는다. 손으로 칠 때는 닿은 자세에서 튕겨 돌아온다
  const STICK = { stickR: { n: N.stick_R, to: 'hat', p: POSE.hat.R, up: 38, k: 0, t: -9 }, stickL: { n: N.stick_L, to: 'snare', p: POSE.snare.L, up: 46, k: 0, t: -9 } }; let playing = false;
  const near = (row, step, n) => { let nx = Infinity, pv = Infinity; for (let i = 0; i < n; i++) if (row[i]) { const a = ((i - step) % n + n) % n, b = n - a; if (a < nx) nx = a; if ((a === 0 ? 0 : b) < pv) pv = a === 0 ? 0 : b; } return [nx, pv]; };
  const E = new V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), X = new V(1, 0, 0);
  function stick(S, lift, k) { const p = S.p, y = S.to === 'hat' && p === POSE.hat.R ? .026 * (1 - pedal) : 0; E.set(p[0], p[1] + y + .045 * lift, p[2]); q1.set(p[3], p[4], p[5], p[6]).multiply(q2.setFromAxisAngle(X, lift * S.up * RAD)); S.n.position.lerpVectors(S.n.userData.p0, E, k); S.n.quaternion.copy(S.n.userData.q0).slerp(q1, k); if (k < 1) S.n.position.y += .05 * Math.sin(Math.PI * k); }
  // play: { step, rows: {hat, open, snare, kick}, n, sps } 또는 null
  K.tick = (t, dt, play) => {
    if (!K.ok || !canvas.isConnected) return; const wall = performance.now(), gap0 = wall - last; last = wall; if (reduced) play = null; let busy = false; /* 움직임 줄이기: 채와 심벌은 가만히 있고 가루만 소리를 알려 준다 */ const mv = (a, b, k) => { const v = damp(a, b, k, dt); if (Math.abs(v - b) > .0006) busy = true; else return b; return v; };
    vm = Math.abs(vT - vm) > .0004 ? vm + Math.sign(vT - vm) * Math.min(Math.abs(vT - vm), dt / 1.1) : vT; if (vm !== vT) busy = true; K.az = mv(K.az, K.azT, 9); K.el = mv(K.el, K.elT, 9); K.dim = mv(K.dim, K.dimT, 5); pedal = mv(pedal, pedalT, 26);
    playing = !!play; for (const id in STICK) { const S = STICK[id], row = play && play.rows[S.to]; let on = 0, lift = 0; const q = t - S.t; if (row && row.some(Boolean) && parts[S.to].showT) { S.p = S.to === 'hat' ? POSE.hat.R : POSE.snare.L; on = 1; const [a, b] = near(row, play.step, play.n), gap = (a + b) * play.sps, f = a + b ? b / (a + b) : 0; lift = Math.pow(4 * f * (1 - f), .8) * Math.min(1, gap / .42); S.k = mv(S.k, on, 9); } else if (!play && q < .9) { S.k = q < .3 ? 1 : 1 - Math.min(1, (q - .3) / .5) ** 2 * (3 - 2 * Math.min(1, (q - .3) / .5)); lift = q < .3 ? .5 * Math.sin(Math.PI * Math.min(1, q / .3)) : 0; busy = true; } else S.k = mv(S.k, 0, 7); stick(S, lift, S.k); }
    { const row = play && play.rows.kick; let a = 0; if (row && row.some(Boolean) && parts.kick.showT) { const [x, y] = near(row, play.step, play.n), gap = (x + y) * play.sps, f = x + y ? y / (x + y) : 0; a = Math.min(1, gap / .3) * Math.min(1, 6 * Math.min(f, 1 - f)); if (gap > .5) { const s = y * play.sps, e = x * play.sps; a = Math.min(1, s / .12, e / .1); } } else { const q = t - beat.t; a = q < .4 ? Math.min(1, q / .12) : 1; } const g = play || t - beat.t < .4 ? a : 1; pose(g); }
    for (const id in wob) { const w = wob[id], n = N[id === 'hat' ? 'hat_top' : 'crash']; if (!n) continue; let x = 0; if (w) { const q = t - w.t; x = w.a * Math.exp(-q * (id === 'crash' ? 1.5 : 4)) * Math.sin(TAU * (id === 'crash' ? 1.4 : 5.5) * q); if (q > 4) wob[id] = null; else busy = true; } n.quaternion.copy(n.userData.q0).multiply(Q.setFromAxisAngle(A.set(.93, 0, -.37), x)); if (id === 'hat') n.position.y = n.userData.p0.y - .026 * pedal; }
    if (N.hat_pedal) N.hat_pedal.quaternion.copy(N.hat_pedal.userData.q0).multiply(Q.setFromAxisAngle(X, -5.2 * RAD * pedal));
    if (slowOn) { const H = heads[slowOn.id], v = K.wave(t); if (H) H.u.uS.value = v * slowOn.amp; if (t - slowOn.t > 12) K.slow(null); busy = true; }
    for (const id in parts) { const P = parts[id], b = P.show; P.show = mv(P.show, P.showT, 9); if (P.show !== b || P.first == null) { P.first = 1; const a = .07 + .93 * P.show, full = P.show > .985; for (const m of P.mats) { m.opacity = full ? 1 : a; m.depthWrite = P.show > .5; } P.nodes.forEach((n) => n.traverse((o) => { if (o.isMesh && !(heads[id] && o === heads[id].d)) o.castShadow = P.show > .5 && !/^stick/.test(id); })); r.shadowMap.needsUpdate = true; } if (t - (shake[id] || -9) < 1.3) busy = true; }
    if (busy || play) dirty = Math.max(dirty, 2); if (!dirty) return; dirty--; for (const id in heads) heads[id].u.uT.value = t; const L = 1 - K.dim * .93; key.intensity = 2.1 * L; scene.environmentIntensity = L; floor.material.opacity = .2 * L + .25 * K.dim; aim(); const t0 = performance.now(); r.render(scene, cam);
    if (gap0 < 1200) { slow = gap0 > 40 ? slow + Math.min(gap0, 250) : Math.max(0, slow - gap0 * .4); lag = gap0 > 62 ? lag + Math.min(gap0, 250) : Math.max(0, lag - gap0 * .4); } if (slow > 1500) { slow = 0; if (scale > .6) { scale *= .8; K.size(K.w, K.h); lag = 0; } } if (lag > 2600 && scale <= .6 && !force && K.onlost) { lag = 0; K.ok = false; K.onlost(); } K.ms = performance.now() - t0; K.drew = t;
  };
  // 비터와 페달: a=0 막에 닿음, a=1 젖혀짐
  function pose(a) { const c = 1 - a, n = N.kick_beater, p = N.kick_pedal, ch = N.kick_chain; if (n) n.quaternion.copy(n.userData.q0).multiply(Q.setFromAxisAngle(X, -46 * RAD * c)); if (p) p.quaternion.copy(p.userData.q0).multiply(Q.setFromAxisAngle(X, -5.5 * RAD * c)); if (ch) ch.position.y = ch.userData.p0.y - .0273 * c; }
  K.N = N; K.cam = cam; K.wake = () => { dirty = 3; }; r.shadowMap.needsUpdate = true; try { await r.compileAsync(scene, cam); } catch { /* 처음 그릴 때 준비된다 */ } mk('ready'); K.marks = marks;
  return K;
}
