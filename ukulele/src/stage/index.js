// 3D 우쿨렐레 무대. 화면 어디서나 같은 악기 하나를 쓰고, 카메라가 머리·목·울림구멍 사이를 옮겨 다닌다.
// 바뀐 것이 있을 때만 그린다(손이 움직이거나, 줄이 흔들리거나, 돌려 보는 동안). 가만히 있으면 그리지 않는다.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import UKE_GLB from '../vendor/ukulele.glb';
import IMG_BOARD from '../img/wood-fretboard.jpg';
import IMG_BODY from '../img/wood-body.jpg';
import IMG_NECK from '../img/wood-neck.jpg';
import { SCALE, STR_Z_NUT, STRUM_X, fretX, boardHalf, stringY, stringZ, pressX } from './size.js';
import { createHands } from './hands.js';
import { createStrings } from './strings.js';
import { createPegs } from './pegs.js';
import { createControls } from './controls.js';
import { smoothHead, darkHole } from './shape.js';
import { NAIL_VERT, NAIL_FRAG, NAIL_COLOR, NAIL_ROUGH } from './nails.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const FOV = 30;

// 시점: dir = 보는 쪽에서 악기를 향하지 않고 악기에서 눈을 향하는 방향, up = 화면 위쪽,
// at = 가운데에 둘 자리, w·h = 화면에 꼭 들어와야 하는 너비·높이(미터), follow = 누르는 자리를 따라감
const VIEWS = {
  front:  { dir: [0, -0.02, 1], up: [0, 1, 0], at: [-0.052, -0.014, 0], w: 0.158, h: 0.116, follow: true },
  player: { dir: [-0.10, 0.88, 0.47], up: [0, 0, 1], at: [-0.050, -0.004, -0.004], w: 0.185, h: 0.120, follow: true },
  chart:  { dir: [0, 0, 1], up: [1, 0, 0], at: [-0.052, -0.012, 0], w: 0.105, h: 0.158, follow: true },
  // 조율: 머리를 위로 세우고, 돌릴 줄감개가 있는 쪽으로 조금 돌아가 손잡이가 도는 것이 보이게 한다
  head:   { dir: [-0.06, 0, 1], up: [1, 0, 0], at: [0.041, 0, -0.008], w: 0.100, h: 0.108 },
  headL:  { dir: [-0.10, 0.62, 1], up: [1, 0, 0], at: [0.041, 0.004, -0.010], w: 0.104, h: 0.106 },
  headR:  { dir: [-0.10, -0.62, 1], up: [1, 0, 0], at: [0.041, -0.004, -0.010], w: 0.104, h: 0.106 },
  body:   { dir: [0, -0.10, 1], up: [0, 1, 0], at: [-0.232, 0.010, 0], w: 0.170, h: 0.150 },
  strip:  { dir: [0, 0, 1], up: [0, 1, 0], at: [-0.118, 0, 0], w: 0.15, h: 0.052 },
  both:   { dir: [0, -0.06, 1], up: [0, 1, 0], at: [-0.135, 0.004, 0], w: 0.345, h: 0.150 },
};

//#public
// 공개용 첫 화면: 이름이 인쇄된 종이 위에 악기가 비스듬히 놓인다. 무대의 크기에 따라 넷 가운데 하나를 쓴다.
// ink = 이름의 자리 [왼쪽 끝, 가운데 높이, 너비](무대 크기에 대한 비율). wide만 왼쪽은 본문 선에 맞추고 너비를 높이로 잰다
const HOME = {
  tall:  { dir: [0, -0.10, 1], up: [0.62, 1, 0], at: [-0.138, 0.020, 0], w: 0.285, h: 0.260, ink: [0.03, 0.195, 0.62] },
  small: { dir: [0, -0.10, 1], up: [0.50, 1, 0], at: [-0.145, 0.018, 0], w: 0.300, h: 0.215, ink: [0.03, 0.25, 0.53] },
  mid:   { dir: [0, -0.10, 1], up: [0.42, 1, 0], at: [-0.150, 0.022, 0], w: 0.345, h: 0.290, ink: [0.04, 0.215, 0.80] },
  wide:  { dir: [0, -0.10, 1], up: [0.46, 1, 0], at: [-0.182, 0.034, 0], w: 0.400, h: 0.232, ink: [0, 0.33, 1.12] },
};
VIEWS.home = HOME.tall; VIEWS.both2 = { ...VIEWS.both, at: [-0.135, 0.016, 0] };      // 첫 화면의 두 손: 몸통의 잘록한 허리가 무대 끝에 걸리지 않게 조금 위를 본다
//#end

const FINGER = ['', '검지', '중지', '약지', '새끼손가락'];

export async function create(el, opt) {
  const { stringColors, stringNames, ground = '#ffffff', clock, onPluck, onTurned, onLost, playable = () => true } = opt;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch { return null; }

  // ── 품질 단계: 0 고급, 1 보통, 2 가볍게. 느리면 저절로 한 단계씩 내린다 ──
  const cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 4;
  let tier = opt.tier ?? (cores <= 4 || mem <= 3 ? 1 : 0);
  const MAX_DPR = [2, 1.6, 1.15];
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(ground, 1);
  const canvas = renderer.domElement;
  canvas.className = 'stage-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const labels = document.createElement('div');
  labels.className = 'stage-labels';
  el.append(canvas, labels);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.02, 4);

  // ── 빛 ──
  function buildEnvironment() {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    scene.environment?.dispose?.();
    scene.environment = pmrem.fromScene(room, 0.04).texture;
    room.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    pmrem.dispose();
  }
  buildEnvironment();
  scene.add(new THREE.HemisphereLight('#fff6ea', '#7a6a58', 0.65));
  const key = new THREE.DirectionalLight('#fff3e2', 2.1);
  key.position.set(0.10, 0.42, 0.8); key.target.position.set(-0.12, 0, 0);
  key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -0.27, right: 0.22, top: 0.17, bottom: -0.17, near: 0.3, far: 1.5 });
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.0008; key.shadow.radius = 3;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight('#ffffff', 0.5);
  rim.position.set(-0.4, -0.2, -0.6);
  scene.add(rim);
  // 악기가 놓인 색종이 바닥에 지는 그림자
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9), new THREE.ShadowMaterial({ color: opt.shadowColor || '#000', opacity: 0.15 }));
  floor.position.set(-0.15, 0, -0.088); floor.receiveShadow = true;
  scene.add(floor);

  // ── 재질 ──
  const std = (color, roughness, extra) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
  const phys = (color, roughness, clearcoat, ccr) => new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat, clearcoatRoughness: ccr });
  const MATS = {
    woodTop: [phys('#c98f55', 0.45, 1, 0.12), std('#c98f55', 0.34)],
    neckWood: [phys('#9c6338', 0.5, 0.5, 0.3), std('#9c6338', 0.42)],
    headWood: [std('#3a2619', 0.6, { envMapIntensity: 0.45 }), null],
    binding: [std('#f1e6cf', 0.35), null],
    woodDark: [std('#3a2619', 0.62), null],
    metal: [std('#e6e3dc', 0.22, { metalness: 1 }), null],
    bone: [std('#f3efe4', 0.35), null], dot: [std('#efe9dc', 0.4), null],
    inside: [std('#1b120d', 0.9), null], bridgeWood: [std('#33211a', 0.55), null],
  };
  const texLoader = new THREE.TextureLoader();
  // 모형의 UV는 미터 단위라 그림 한 장이 몇 m를 덮을지로 반복 횟수를 정한다
  const wood = (url, tx, ty, names) => new Promise((done) => {
    texLoader.load(url, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;     // 이어지는 자리의 금이 안 보이게 거울처럼 뒤집어 잇는다
      t.repeat.set(1 / tx, 1 / ty);
      t.anisotropy = Math.min(tier ? 2 : 8, renderer.capabilities.getMaxAnisotropy());
      for (const n of names) for (const m of MATS[n]) if (m) { m.map = t; m.color.set('#ffffff'); m.needsUpdate = true; }
      done();
    }, undefined, done);
  });
  const skin = [
    new THREE.MeshPhysicalMaterial({ color: '#e4ab88', roughness: 0.62, sheen: 1, sheenColor: new THREE.Color('#ff8f73'), sheenRoughness: 0.45, specularIntensity: 0.45 }),
    new THREE.MeshStandardMaterial({ color: '#e6a988', roughness: 0.66 }),
  ];
  // 빛과 그늘의 경계에 살구빛을 더해 살갗처럼 보이게 한다(속살 산란 흉내)
  const sss = { uSssColor: { value: new THREE.Color('#ff6a45') }, uSssWrap: { value: 0.5 }, uSssAmount: { value: 0.55 }, uSkinAmbient: { value: new THREE.Color(1.06, 0.97, 0.92) } };
  for (const m of skin) {
    m.vertexColors = true;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, sss);
      const direct = 'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}';
      const indirect = 'reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );';
      let chunk = THREE.ShaderChunk.lights_physical_pars_fragment;
      if (!chunk.includes(direct) || !chunk.includes(indirect)) return;
      chunk = chunk.replace(direct, `reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	{ float nl = dot( geometryNormal, directLight.direction );
		float band = saturate( ( nl + uSssWrap ) / ( 1.0 + uSssWrap ) ) - saturate( nl );
		reflectedLight.directDiffuse += band * uSssAmount * directLight.color * uSssColor * BRDF_Lambert( material.diffuseColor ); }
}`).replace(indirect, 'reflectedLight.indirectDiffuse += irradiance * uSkinAmbient * BRDF_Lambert( material.diffuseColor );');
      sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_pars_fragment>',
        `uniform vec3 uSssColor;\nuniform float uSssWrap;\nuniform float uSssAmount;\nuniform vec3 uSkinAmbient;\n${chunk}`);
      // 엄지두덩의 얇은 주름에서 자체 그림자의 경계만 누그러뜨린다(범위는 손 모형에 표시돼 있다)
      sh.vertexShader = `attribute float _thenar_shadow; varying float vThenarShadow;\n${sh.vertexShader}`
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvThenarShadow = _thenar_shadow;');
      sh.fragmentShader = `varying float vThenarShadow;\n${sh.fragmentShader}`.replace('#include <lights_fragment_begin>',
        THREE.ShaderChunk.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \], [^\n]+?vDirectionalShadowCoord\[ i \] \)/,
          (s) => `mix( ${s}, 1.0, 0.8 * vThenarShadow )`));
      sh.vertexShader = NAIL_VERT + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvNail = nail;');
      sh.fragmentShader = NAIL_FRAG + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n${NAIL_COLOR}`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${NAIL_ROUGH}`);
    };
    m.customProgramCacheKey = () => 'skin-4';
  }

  // ── 악기와 손 ──
  const uke = new THREE.Group();
  scene.add(uke);
  const swaps = [];   // 품질 단계에 따라 재질을 바꿔 낄 물체
  let pegs = null;    // 줄감개
  async function loadUke() {
    const buf = UKE_GLB.buffer.slice(UKE_GLB.byteOffset, UKE_GLB.byteOffset + UKE_GLB.byteLength);
    const gltf = await new GLTFLoader().parseAsync(buf, '');
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      if (o.name === 'Head') smoothHead(o);
      if (o.name === 'Binding') { o.scale.set(1.011, 1.018, 1); o.position.x += 0.365 * 0.011; }      // 테두리를 조금 넓혀 멀리서 점선처럼 끊겨 보이지 않게
      const name = (o.material?.name || '').replace(/(?:\.\d+)+$/, '');
      if (MATS[name]) { o.material = MATS[name][0]; swaps.push([o, MATS[name]]); }
      o.castShadow = !/Dots|TieHoles|Frets|Binding|Rosette/.test(o.name);
      o.receiveShadow = true;
      o.updateMatrixWorld(); o.matrixAutoUpdate = false;
    });
    uke.add(gltf.scene);
    if (gltf.scene.getObjectByName('Body')) darkHole(gltf.scene, MATS.inside[0]);
    pegs = createPegs(gltf.scene, scene, stringColors);
  }
  const strings = createStrings(scene, stringColors);
  const hands = createHands(scene, skin[0]);
  const { hand, rhand } = hands;

  // ── 화면 글자표(손가락 번호, 줄 이름, 프렛 번호) ──
  const mk = (cls, text = '') => { const n = document.createElement('div'); n.className = cls; n.textContent = text; n.hidden = true; labels.append(n); return n; };
  const fingerTags = [0, 1, 2, 3].map(() => ({ n: mk('tag-finger'), p: V(), on: false }));
  const nextTags = [0, 1, 2, 3].map(() => ({ n: mk('tag-next'), p: V(), on: false }));
  const nameTags = stringNames.map((s, i) => { const n = mk('tag-string'); n.style.setProperty('--s', stringColors[i]); n.append(s.ko); return { n, p: V(), on: true, i }; });
  const fretTags = [1, 2, 3, 4, 5].map((f) => ({ n: mk('tag-fret', `${f}`), p: V((fretX(f - 1) + fretX(f)) / 2, 0, 0), on: true, f }));
  const allTags = [...fingerTags, ...nextTags, ...nameTags, ...fretTags];
  let labelsOn = { fingers: true, names: true, frets: true }, labelsDirty = true;

  // ── 크기 ──
  let W = 0, H = 0;
  function resize() {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, MAX_DPR[tier]);
    if (w === W && h === H && renderer.getPixelRatio() === dpr) return;
    W = w; H = h;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    thick();
    //#public
    VIEWS.home = homeOf(); lay();
    //#end
    if (!turned) place(goal(viewName), true);
    draw();
  }

  // 멀리서 보는 화면에서는 줄이 실낱처럼 가늘어지지 않게 화면 굵기를 받쳐 준다
  function thick() { strings.setPixel(FOV, H, viewName === 'both' || viewName === 'strip' ? 2.6 : 1.4); }

  // ── 시점 ──
  let viewName = 'front', turned = false, viewAnim = null;
  const controls = createControls(camera, canvas, () => { viewAnim = null; endDemo(); if (!turned) { turned = true; onTurned?.(true); } opt.onMoved?.(controls.spun, controls.scaled); wake(); });
  function goal(name) {
    const v = VIEWS[name], dir = V(...v.dir).normalize(), up = V(...v.up);
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(dir, V(), up));
    const at = V(...v.at);
    if (v.follow && to) at.x += Math.max(-0.05, Math.min(0, to.anchor.x + 0.047));   // 4프렛 쪽 코드는 따라간다
    const t = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const d = Math.max(v.h / 2 / t, v.w / 2 / t / camera.aspect);
    return { q, d, at };
  }
  //#public
  // 종이에 인쇄된 이름. 악기와 손의 그림자가 글자 위로 떨어진다. 첫 화면을 떠나면 0.2초에 걸쳐 옅어진다(seen 1 → 0)
  let word = null, print = null, blank = false, inked = 1, seen = opt.view === 'home' ? 1 : 0;
  if (opt.word) {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1024; c.height = 400;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    word = new THREE.Mesh(new THREE.PlaneGeometry(1, c.height / c.width), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false }));
    word.renderOrder = -1; word.visible = false; scene.add(word);
    const ink = () => {
      x.clearRect(0, 0, c.width, c.height); x.font = '400 372px "Uke Disp"'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillStyle = opt.wordColor;
      const m = x.measureText(opt.word), l = m.actualBoundingBoxLeft, w = l + m.actualBoundingBoxRight, k = c.width / w;      // 글자의 잉크가 판의 왼쪽 끝에서 오른쪽 끝까지 꽉 차게
      x.save(); x.translate(l * k, (c.height + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) * k) / 2); x.scale(k, k); x.fillText(opt.word, 0, 0); x.restore(); tex.needsUpdate = true; draw();
    };
    document.fonts.load('400 372px "Uke Disp"', opt.word).then(ink, ink);
  }
  const homeOf = () => (W < 700 ? (W / H < 1.25 ? HOME.tall : HOME.small) : W / H < 2 ? HOME.mid : HOME.wide);
  function lay() {
    if (!word || !W || !H) return;
    word.visible = seen * inked > 0; word.material.opacity = seen * inked; strings.setPixel(FOV, H, viewName.startsWith('both') || viewName === 'strip' ? 2.6 : 1.4 + 1.2 * seen);
    if (viewName !== 'home') return;
    // 화면의 두 점을 종이 면에 쏘아 이름의 자리와 기울기를 정한다. 그래서 크기가 달라도 글자가 늘 반듯하다
    const g = goal('home'), v = VIEWS.home, wide = v === HOME.wide, left = wide ? Math.max(32, (W - 1080) / 2) : Math.max(16, v.ink[0] * W), wpx = v.ink[2] * (wide ? H : W), y = v.ink[1] * H;
    const eye = g.at.clone().add(V(0, 0, g.d).applyQuaternion(g.q)), t = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const ray = (px) => { const d = V((px / W * 2 - 1) * t * W / H, (1 - y / H * 2) * t, -1).applyQuaternion(g.q); return eye.clone().addScaledVector(d, (-0.0885 - eye.z) / d.z); };
    const a = ray(left), b = ray(left + wpx);
    print = { x: left, y, w: wpx }; word.position.copy(a).lerp(b, 0.5); word.scale.setScalar(a.distanceTo(b)); word.rotation.z = Math.atan2(b.y - a.y, b.x - a.x);
  }
  function fade(dt) {
    const want = viewName === 'home' ? 1 : 0; if (!word || (seen === want && inked === (blank ? 0 : 1))) return false;
    if (!blank) inked = Math.min(1, inked + dt / 0.3);
    seen = opt.still?.() ? want : want ? Math.min(1, seen + dt / 0.35) : Math.max(0, seen - dt / 0.2); lay(); return true;
  }
  //#end
  function place(g) {
    controls.target.copy(g.at);
    camera.position.copy(g.at).add(V(0, 0, g.d).applyQuaternion(g.q));
    camera.up.copy(V(0, 1, 0).applyQuaternion(g.q));
    camera.lookAt(g.at);
  }
  // 안내의 시범: 악기가 스스로 살짝 돌거나 커졌다 돌아온다. 세 번 하고 멈추고, 학생이 만지면 바로 비켜 준다
  let demo = null;
  function startDemo(kind, tick) { endDemo(); if (!kind || opt.still?.()) return; viewAnim = null; controls.stop(); demo = { kind, tick, t0: performance.now(), g: goal(viewName) }; wake(); }
  function endDemo() { const d = demo; demo = null; d?.tick?.(null); }
  function stepDemo(now) {
    const t = (now - demo.t0) / 2600; if (t >= 3) { place(demo.g); endDemo(); return; }
    const v = Math.sin(t * 2 * Math.PI) * Math.min(1, t * 4), z = (1 - Math.cos(t * 2 * Math.PI)) / 2, g = demo.g;      // 돌리기는 좌우로, 크게 보기는 한쪽으로만
    if (demo.kind === 'turn') place({ ...g, q: g.q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -0.62 * v)) }); else place({ ...g, d: g.d * (1 - 0.34 * z) });
    demo.tick?.(demo.kind === 'turn' ? v : z);
  }
  function setView(name, { instant = false, dur = 650 } = {}) {
    if (!VIEWS[name]) return; endDemo();
    viewName = name; thick(); floor.visible = !name.startsWith('head');
    //#public
    if (instant || opt.still?.()) seen = name === 'home' ? 1 : 0;
    lay();
    //#end
    if (turned) { turned = false; onTurned?.(false); }
    controls.stop();
    if (instant || opt.still?.()) { viewAnim = null; place(goal(name)); draw(); return; }
    viewAnim = { q0: camera.quaternion.clone(), d0: camera.position.distanceTo(controls.target), a0: controls.target.clone(), t0: performance.now(), dur, g: goal(name) };
    wake();
  }

  // ── 코드 ──
  let cur = null, from = null, to = null, t0 = 0, DUR = 380, chord = null, next = null, poseDirty = true;
  function setChord(c, dur = 380) {
    chord = c;
    if (!hand.ready || !c) return;
    to = hands.targetsFor(c);
    from = cur ? hands.clonePose(cur) : hands.clonePose(to);
    t0 = performance.now(); DUR = opt.still?.() ? 1 : dur;
    tagChord();
    if (!turned && !demo && VIEWS[viewName].follow) {
      const g = goal(viewName);
      if (Math.abs(g.at.x - controls.target.x) > 0.002) viewAnim = { q0: camera.quaternion.clone(), d0: camera.position.distanceTo(controls.target), a0: controls.target.clone(), t0, dur: 500, g };
    }
    wake();
  }
  function tagChord() {
    labelsDirty = true;      // 카메라가 그대로여도 번호는 새 손끝으로 옮긴다
    for (const t of fingerTags) t.on = false;
    for (const t of nextTags) t.on = false;
    if (!chord) return;
    let k = 0;
    chord.fingers.forEach((fg, si) => {
      if (!fg) return;
      const f = chord.frets[si], barre = fg === 1 && chord.barre && si >= chord.barre.from && si <= chord.barre.to;
      const x = barre ? pressX(f) : to?.tips[fg - 1].x ?? pressX(f), t = fingerTags[k++];
      t.p.set(x, stringY(si, x), stringZ(x) + 0.001); t.on = labelsOn.fingers;
      t.n.textContent = fg; t.n.title = `${FINGER[fg]} · ${stringNames[si].ko} 줄 ${f}프렛`;
      t.n.style.setProperty('--s', stringColors[si]);
    });
    k = 0;
    if (next) next.fingers.forEach((fg, si) => {
      if (!fg) return;
      const f = next.frets[si], x = pressX(f), t = nextTags[k++];
      const same = chord.fingers[si] === fg && chord.frets[si] === f;
      t.p.set(x, stringY(si, x), stringZ(x) + 0.001); t.on = !same;
      t.n.textContent = fg; t.n.style.setProperty('--s', stringColors[si]);
    });
  }

  // ── 화면 좌표 ──
  const pr = V();
  function toScreen(p, out) {
    pr.copy(p).project(camera);
    out.x = (pr.x * 0.5 + 0.5) * W; out.y = (0.5 - pr.y * 0.5) * H; out.z = pr.z;
    return out;
  }
  const lines = [0, 1, 2, 3].map(() => ({ a: { x: 0, y: 0 }, b: { x: 0, y: 0 } }));
  const s0 = { x: 0, y: 0, z: 0 }, s1 = { x: 0, y: 0, z: 0 };
  let gap = 30;   // 줄 사이 간격(화면 점)
  const labelPos = V();
  function layoutLabels() {
    for (let i = 0; i < 4; i++) {
      const [a, b] = strings.ends(i);
      // 카메라 뒤로 넘어가는 끝은 앞쪽에서 잘라 계산한다
      clipFront(a, b, lines[i]);
    }
    const mid = Math.abs(lineAt(0, W / 2, H / 2) - lineAt(3, W / 2, H / 2)) / 3;
    gap = Number.isFinite(mid) && mid > 1 ? mid : 30;
    const vertical = viewName === 'chart' || viewName.startsWith('head');
    labels.classList.toggle('is-close', gap < 30);
    //#public
    labels.classList.toggle('is-tight', gap <= 19);
    //#end
    // 세워 볼 때 줄 사이가 이름표보다 좁으면 가운데에서 조금씩 벌린다
    const headX = viewName.startsWith('head') ? -0.006 : 0.0115; let tagMid = 0, tagStep = 0;
    if (vertical) { const at = (i) => { labelPos.set(headX, stringY(i, Math.min(0, headX)), STR_Z_NUT); toScreen(labelPos, s0); return s0.x; }, a = at(0), d = (at(3) - a) / 3; tagMid = a + d * 1.5; tagStep = Math.sign(d) * Math.max(Math.abs(d), gap < 30 ? 27 : 33); }
    for (const t of allTags) {
      let on = t.on;
      if (t.i != null) {
        // 줄 이름은 머리 쪽에서 화면 안에 남도록 줄을 따라 옮긴다
        on = on && labelsOn.names && !turned && (vertical || gap > 19);   // 줄 사이가 좁아 이름이 겹치면 숨긴다
        //#public
        if (t.on && labelsOn.names && !turned && viewName === 'front' && gap > 15) on = true;      // 작은 휴대폰의 코드 화면: 이름을 작게 해서라도 남긴다(어느 줄인지 글로 짚어 주므로)
        //#end
        if (on) {
          const x0 = viewName.startsWith('head') ? -0.006 : viewName === 'body' ? -0.158 : viewName === 'both' ? 0.012 : 0.0115;
          labelPos.set(x0, stringY(t.i, Math.min(0, x0)), STR_Z_NUT);
          toScreen(labelPos, s0);
          if (!vertical) { const m = 20; if (s0.x > W - m) s0.x = W - m; if (s0.x < m) s0.x = m; } else { s0.x = tagMid + (t.i - 1.5) * tagStep; s0.y = Math.min(H - 18, Math.max(18, s0.y)); }
        }
      } else if (t.f != null) {
        on = on && labelsOn.frets && !turned && (viewName === 'front' || viewName === 'chart');
        if (on) {
          const x = t.p.x; labelPos.set(x, boardHalf(x) + (vertical ? 0.0065 : 0.0105), 0);
          toScreen(labelPos, s0);
        }
      } else if (on) toScreen(t.p, s0);
      if (on && (s0.z > 1 || s0.x < -20 || s0.x > W + 20 || s0.y < -20 || s0.y > H + 20)) on = false;
      if (t.n.hidden === on) t.n.hidden = !on;
      if (on) t.n.style.transform = `translate(${s0.x.toFixed(1)}px,${s0.y.toFixed(1)}px) translate(-50%,-50%)`;
    }
  }
  const ca = V(), cb = V();
  function clipFront(a, b, out) {
    ca.copy(a).applyMatrix4(camera.matrixWorldInverse); cb.copy(b).applyMatrix4(camera.matrixWorldInverse);
    const n = -camera.near * 1.5;
    if (ca.z > n && cb.z > n) { out.a.x = out.b.x = out.a.y = out.b.y = -1e4; return; }
    if (ca.z > n) ca.lerp(cb, (ca.z - n) / (ca.z - cb.z)); else if (cb.z > n) cb.lerp(ca, (cb.z - n) / (cb.z - ca.z));
    for (const [p, o] of [[ca, out.a], [cb, out.b]]) {
      p.applyMatrix4(camera.projectionMatrix); o.x = (p.x * 0.5 + 0.5) * W; o.y = (0.5 - p.y * 0.5) * H;
    }
  }
  // 점에서 줄까지의 부호 있는 거리
  function lineAt(i, x, y) {
    const { a, b } = lines[i], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    return ((x - a.x) * dy - (y - a.y) * dx) / L;
  }
  function alongLine(i, x, y) {
    const { a, b } = lines[i], dx = b.x - a.x, dy = b.y - a.y;
    return ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1);
  }

  // ── 손가락으로 치기 ──
  const touches = new Map();
  const lastHit = [0, 0, 0, 0];
  const local = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  function hit(si, gain, now, dir) {
    if (now - lastHit[si] < 70) return;
    lastHit[si] = now;
    onPluck?.(si, Math.max(0.25, Math.min(1, gain)), dir);
  }
  function inBand(p) {
    const d0 = lineAt(0, p.x, p.y), d3 = lineAt(3, p.x, p.y), m = Math.max(36, gap * 0.8);
    const t = alongLine(0, p.x, p.y);
    return t > -0.12 && t < 1.05 && Math.min(d0, d3) < m && Math.max(d0, d3) > -m;
  }
  //#public
  // 첫 화면에서 쓸기로 받을 자리: 마우스는 어디서나, 손가락은 줄보다 72px 넘게 아래만 빼고(거기는 화면을 넘기는 자리). 다른 자세에서는 줄 언저리만
  const reach = (p, type) => { if (viewName !== 'home') return inBand(p); if (type === 'mouse') return true; const a = lineAt(0, p.x, p.y), z = lineAt(3, p.x, p.y); return !(a * z > 0 && Math.abs(z) < Math.abs(a) && Math.abs(z) > 72); };
  //#end
  canvas.style.touchAction = 'none';
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch { /* 이미 뗀 손가락 */ }
    const p = local(e), now = performance.now();
    //#public
    if (viewName === 'home') {
      if (e.button !== 0 || !playable() || !reach(p, e.pointerType)) return;
      touches.set(e.pointerId, { x: p.x, y: p.y, t: now }); let near = -1, nd = Math.max(11, Math.min(26, gap * 0.42));
      for (let i = 0; i < 4; i++) { const d = Math.abs(lineAt(i, p.x, p.y)); if (d < nd) { nd = d; near = i; } }
      if (near >= 0) hit(near, 0.62, now, 0);
      return;
    }
    //#end
    if (e.button === 0 && !e.shiftKey && playable() && inBand(p)) {
      touches.set(e.pointerId, { x: p.x, y: p.y, t: now });
      let best = -1, bd = Math.max(11, Math.min(26, gap * 0.42));
      for (let i = 0; i < 4; i++) { const d = Math.abs(lineAt(i, p.x, p.y)); if (d < bd) { bd = d; best = i; } }
      if (best >= 0) hit(best, 0.62, now, 0);
      return;
    }
    if (opt.canTurn?.() === false) return;
    controls.down(e);      // 시범은 손가락이 실제로 움직일 때 비켜 준다(누르기만 하면 기울어진 채 멈추지 않게)
  });
  canvas.addEventListener('pointermove', (e) => {
    const t = touches.get(e.pointerId);
    if (!t) { controls.move(e); return; }
    const list = e.getCoalescedEvents?.() || [e];
    for (const ev of list.length ? list : [e]) {
      const p = local(ev), now = performance.now();
      const dx = p.x - t.x, dy = p.y - t.y, len = Math.hypot(dx, dy);
      if (len < 0.5) continue;
      const crossed = [];
      for (let i = 0; i < 4; i++) {
        const a = lineAt(i, t.x, t.y), b = lineAt(i, p.x, p.y);
        if ((a < 0) !== (b < 0) && a !== b) crossed.push([a / (a - b), i, b > a ? 1 : -1]);
      }
      crossed.sort((m, n) => m[0] - n[0]);
      const speed = len / Math.max(1, ev.timeStamp && t.ts ? ev.timeStamp - t.ts : now - t.t);  // 점/ms
      for (const [, i, dir] of crossed) hit(i, 0.36 + 0.26 * Math.log2(1 + speed * 30 / gap), now, dir);
      t.x = p.x; t.y = p.y; t.t = now; t.ts = ev.timeStamp;
    }
  });
  const release = (e) => { touches.delete(e.pointerId); controls.up(e); };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('wheel', (e) => { if (opt.canTurn?.() === false) return; e.preventDefault(); controls.wheel(e); }, { passive: false });

  // ── 그리기 ──
  const queue = [];   // 소리 시각에 맞춰 흔들 줄 [{ t, si, fret, gain }]
  let raf = 0, last = 0, active = true, lost = false, slow = 0, frames = 0, drawn = 0;
  const camSeen = new THREE.Matrix4();
  function wake() { if (!raf && active && !lost && W) raf = requestAnimationFrame(frame); }
  function render() {
    camera.updateMatrixWorld();
    if (!camSeen.equals(camera.matrixWorld) || labelsDirty) { camSeen.copy(camera.matrixWorld); labelsDirty = false; layoutLabels(); }
    // 오른손이 치는 동안 그림자는 두 장에 한 번(가장 가벼운 단계에서는 손이 멎은 뒤에)만 다시 만든다
    if (poseDirty && !(rightMoving && (tier > 1 || drawn & 1))) { renderer.shadowMap.needsUpdate = true; poseDirty = false; }
    renderer.render(scene, camera);
    drawn++;
  }
  // 움직이는 것이 없어도 한 번 다시 그린다
  function draw() { labelsDirty = true; poseDirty = true; wake(); }
  let rightMoving = false, rightSettle = 0;
  function frame(now) {
    raf = 0;
    if (!active || lost) { last = 0; return; }
    if (last && now - last < 9.5) { raf = requestAnimationFrame(frame); return; }  // 120Hz 화면에서도 60번이면 충분하다
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    if (last) judge(now - last);
    last = now;
    let busy = false;
    if (demo) { stepDemo(now); busy = true; } else if (viewAnim) {
      const t = Math.min(1, (now - viewAnim.t0) / viewAnim.dur), e = 1 - (1 - t) ** 4, g = viewAnim.g;
      const q = viewAnim.q0.clone().slerp(g.q, e);
      controls.target.lerpVectors(viewAnim.a0, g.at, e);
      camera.position.set(0, 0, viewAnim.d0 + (g.d - viewAnim.d0) * e).applyQuaternion(q).add(controls.target);
      camera.quaternion.copy(q); camera.up.set(0, 1, 0).applyQuaternion(q);
      if (t >= 1) viewAnim = null; else busy = true;
    } else if (controls.step()) busy = true;
    if (hand.ready && to && cur !== to) {
      const t = Math.max(0, Math.min(1, (now - t0) / DUR));
      cur = hands.lerpPose(from, to, t);
      hands.poseHand(cur); poseDirty = true;
      if (t < 1) busy = true;
    }
    if (rhand.ready && rhand.holder.visible) {
      if (hands.strokes.length) { rightSettle = 0.7; rightMoving = true; }
      if (rightSettle > 0) { rightSettle -= dt; hands.poseRight(dt, clock()); poseDirty = true; busy = true; } else rightMoving = false;
    } else { rightMoving = false; rightSettle = 0; }     // 치다가 숨긴 손 때문에 그림자가 굳지 않게
    if (queue.length) {
      const c = clock();
      while (queue.length && queue[0].t <= c) { const p = queue.shift(); if (p.stop) strings.stop(p.si); else strings.pluck(p.si, p.fret, p.gain); }
      busy = true;
    }
    //#public
    if (fade(dt)) busy = true;
    //#end
    if (strings.step(dt)) busy = true;
    if (pegs?.step(dt)) busy = true;
    render();
    if (busy) raf = requestAnimationFrame(frame); else { last = 0; slow = frames = 0; }
  }
  // 이어서 그리는 동안의 시간을 재서, 40장 평균이 24ms를 넘으면 한 단계 가볍게 한다
  function judge(ms) {
    if (ms > 200) return;
    slow += ms; frames++;
    if (frames < 40) return;
    const avg = slow / frames; slow = frames = 0;
    if (avg > 24 && tier < 2 && !opt.lockTier) setTier(tier + 1);
  }
  function setTier(n) {
    tier = n;
    const soft = tier === 0;
    renderer.shadowMap.enabled = true;
    const size = tier === 0 ? 2048 : 1024;
    if (key.shadow.mapSize.x !== size) { key.shadow.mapSize.set(size, size); key.shadow.map?.dispose(); key.shadow.map = null; }
    for (const [o, pair] of swaps) o.material = (!soft && pair[1]) || pair[0];
    for (const h of [hand, rhand]) h.root?.traverse((o) => { if (o.isSkinnedMesh) o.material = skin[soft ? 0 : 1]; });
    opt.onTier?.(tier);
    W = 0; resize(); draw();
  }

  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; onLost?.(true); });
  //#public
  canvas.addEventListener('webglcontextrestored', () => renderer.setClearColor(ground, 1));      // 그래픽 장치가 끊겼다 살아나면 three.js가 바탕을 검정으로 되돌린다
  //#end
  canvas.addEventListener('webglcontextrestored', () => { lost = false; buildEnvironment(); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; } onLost?.(false); draw(); });

  let see = false;
  await Promise.all([loadUke(), hands.load(), wood(IMG_BOARD, 0.16, 0.09, ['woodDark', 'headWood']), wood(IMG_BODY, 0.34, 0.34, ['woodTop']), wood(IMG_NECK, 0.11, 0.11, ['neckWood'])]);
  rhand.holder.visible = false;
  camera.aspect = (el.clientWidth || 3) / (el.clientHeight || 2);
  if (opt.chord) { chord = opt.chord; to = hands.targetsFor(chord); from = hands.clonePose(to); tagChord(); }
  if (opt.view) viewName = opt.view;
  active = false; setTier(tier);
  // 첫 그림에 쓸 셰이더를 옆에서 엮는 동안 화면은 계속 눌린다. 켜는 일(setActive)은 부른 쪽이 한다
  await Promise.race([renderer.compileAsync(scene, camera).catch(() => {}), new Promise((ok) => setTimeout(ok, 4000))]);
  new ResizeObserver(resize).observe(el);

  const api = {
    setChord, setView,
    get view() { return viewName; }, get turned() { return turned; }, get tier() { return tier; }, get frames() { return drawn; }, get strokes() { return hands.strokes.length; },
    setNext(c) { next = c; tagChord(); draw(); },
    setHands({ left, right }) {
      if (left != null && hand.holder.visible !== left) { hand.holder.visible = left; draw(); }
      if (right != null && rhand.holder.visible !== right) { rhand.holder.visible = right; if (right) { hands.poseRight(1, clock()); } draw(); }
    },
    setLabels(o) { labelsOn = { ...labelsOn, ...o }; tagChord(); draw(); },
    setSeeThrough(on) {
      see = on;
      for (const m of skin) { m.transparent = on; m.opacity = on ? 0.5 : 1; m.depthWrite = !on; m.needsUpdate = true; }
      draw();
    },
    get seeThrough() { return see; },
    // 줄 흔들기: when을 주면 소리 시계의 그 시각에 맞춘다
    pluck(si, fret, gain = 0.6, when = null) {
      if (when == null || when <= clock()) { strings.pluck(si, fret, gain); if (queue.length) for (let k = queue.length - 1; k >= 0; k--) if (queue[k].t < clock()) queue.splice(k, 1); } else {
        let k = queue.length; while (k && queue[k - 1].t > when) k--;
        queue.splice(k, 0, { t: when, si, fret, gain });
      }
      wake();
    },
    mute(si, when = null) { if (when == null) strings.stop(si); else { let k = queue.length; while (k && queue[k - 1].t > when) k--; queue.splice(k, 0, { t: when, si, stop: true }); } wake(); },
    clearQueue() { queue.length = 0; hands.strumStop(); wake(); },
    strumSlot(...a) { hands.strumSlot(...a); wake(); },
    // 조율 안내: { si, dir(+1 조이기 -1 풀기 0 가리키기), reversed, amount, reps }. null이면 끈다
    guide(j) { pegs.aim(j); strings.only(j ? j.si : -1); if (j) strings.wind(j.si, !!j.reversed); draw(); },
    setPegType(t) { pegs.setType(t); draw(); },
    setActive(on) { active = on; if (on) { W = 0; resize(); draw(); } else { cancelAnimationFrame(raf); raf = 0; last = 0; } },
    demo: startDemo,
    //#public
    // 첫 화면의 쓸기 시범이 지나갈 길(네 줄을 가로지르는 두 끝, 화면 좌표)과 쓸기로 받을 자리인지
    across: () => { const x = W < 700 ? -0.150 : STRUM_X, at = (i) => { labelPos.set(x, stringY(i, x), stringZ(x)); const o = {}; toScreen(labelPos, o); return o; }; return [at(0), at(3)]; },
    reach: (x, y, type) => reach({ x, y }, type),
    mark: () => (viewName === 'home' && seen === 1 && !viewAnim ? print : null), blank(on) { blank = on; if (on) { inked = 0; lay(); draw(); } else wake(); },      // 인쇄된 이름의 왼쪽 끝·가운데 높이·너비(화면 좌표). 소개 영상의 끝 이름이 여기로 내려앉는 동안 비워 둔다(blank)
    //#end
    nudge: (yaw, pitch, zoom) => controls.nudge(yaw, pitch, zoom),
    draw, setTier,
    checkAll() {
      const names = ['index', 'middle', 'ring', 'pinky'], res = {};
      for (const c of opt.chords || []) {
        const t = hands.targetsFor(c); hands.poseHand(t); hand.root.updateMatrixWorld(true);
        res[c.name] = names.map((f, i) => Math.round(hand.bones[`${f}-finger-tip`].getWorldPosition(V()).distanceTo(t.tips[i]) * 1e6) / 1e3);
      }
      if (cur) hands.poseHand(cur);
      return res;
    },
    debug: { scene, camera, renderer, hands, strings, pegs: () => pegs, controls, VIEWS, lines, gap: () => gap },
  };
  return api;
}

globalThis.UkeStage = { create };
