// 우쿨렐레 손 모양 3D — 코드 누르는 왼손을 3D로 보여 준다.
// 좌표(미터): x = 지판 방향(머리 +x, 몸통 -x, 너트 x=0), y = 줄 방향(4번 줄 솔 +y, 1번 줄 라 -y),
// z = 지판 앞면 방향(관객 쪽 +z, 지판 윗면 z=0). 연주자는 -z 쪽에 앉아 +z를 본다(오른손잡이).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ── 코드 데이터 ─────────────────────────────────────────────
// frets: [4번 줄 G, 3번 줄 C, 2번 줄 E, 1번 줄 A] 프렛 번호(0 = 개방현)
// fingers: 같은 순서로 누르는 손가락(1 검지, 2 중지, 3 약지, 4 새끼, 0 = 안 누름)
export const CHORDS = [
  { id: 'C',  name: 'C',  ko: '다장조',          frets: [0, 0, 0, 3], fingers: [0, 0, 0, 3] },
  { id: 'Am', name: 'Am', ko: '가단조',          frets: [2, 0, 0, 0], fingers: [2, 0, 0, 0] },
  { id: 'F',  name: 'F',  ko: '바장조',          frets: [2, 0, 1, 0], fingers: [2, 0, 1, 0] },
  { id: 'G7', name: 'G7', ko: '사장조 딸림7화음', frets: [0, 2, 1, 2], fingers: [0, 2, 1, 3] },
  { id: 'G',  name: 'G',  ko: '사장조',          frets: [0, 2, 3, 2], fingers: [0, 1, 3, 2] },
  { id: 'Em', name: 'Em', ko: '마단조',          frets: [0, 4, 3, 2], fingers: [0, 3, 2, 1] },
  { id: 'Dm', name: 'Dm', ko: '라단조',          frets: [2, 2, 1, 0], fingers: [2, 3, 1, 0] },
  { id: 'D',  name: 'D',  ko: '라장조',          frets: [2, 2, 2, 0], fingers: [1, 2, 3, 0] },
  { id: 'A',  name: 'A',  ko: '가장조',          frets: [2, 1, 0, 0], fingers: [2, 1, 0, 0] },
  { id: 'A7', name: 'A7', ko: '가장조 딸림7화음', frets: [0, 1, 0, 0], fingers: [0, 1, 0, 0] },
  { id: 'C7', name: 'C7', ko: '다장조 딸림7화음', frets: [0, 0, 0, 1], fingers: [0, 0, 0, 1] },
  { id: 'E7', name: 'E7', ko: '마장조 딸림7화음', frets: [1, 2, 0, 2], fingers: [1, 2, 0, 3] },
];
export const STRINGS = [
  { no: 4, ko: '솔', en: 'G', midi: 67 },
  { no: 3, ko: '도', en: 'C', midi: 60 },
  { no: 2, ko: '미', en: 'E', midi: 64 },
  { no: 1, ko: '라', en: 'A', midi: 69 },
];
export const FINGER_NAMES = ['', '검지', '중지', '약지', '새끼'];
export const FINGER_COLORS = ['', '#c0354e', '#a95b00', '#22704f', '#3460c0'];

// ── 악기 치수 ───────────────────────────────────────────────
const SCALE = 0.38;            // 콘서트 우쿨렐레 줄 길이
const FRETS = 15;
const STR_Z_NUT = 0.0030, STR_Z_SADDLE = 0.0048;
const NECK_BACK = -0.022;      // 목 뒷면
const fretX = (n) => -SCALE * (1 - Math.pow(2, -n / 12));
const boardHalf = (x) => 0.0175 + (-x) * 0.017;
const stringY = (i, x) => [0.0140, 0.0047, -0.0047, -0.0140][i] * (1 + (-x) / SCALE * 0.45);
const stringZ = (x) => STR_Z_NUT + (STR_Z_SADDLE - STR_Z_NUT) * Math.min(1, -x / SCALE);
// 누르는 자리: 프렛 바로 뒤(너트 쪽)로 프렛 간격의 30% 지점
const pressX = (f) => fretX(f) + 0.30 * (fretX(f - 1) - fretX(f));

// ── 장면 ────────────────────────────────────────────────────
const stage = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
stage.appendChild(renderer.domElement);
const labelRenderer = new CSS2DRenderer();
labelRenderer.domElement.className = 'labels';
stage.appendChild(labelRenderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#eef1ec');
const camera = new THREE.PerspectiveCamera(35, 1, 0.005, 5);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.minDistance = 0.08;
controls.maxDistance = 1.2;

// 방 안 조명을 흉내 낸 반사 환경: 광택·금속이 자연스럽게 빛남
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
pmrem.dispose();
scene.add(new THREE.HemisphereLight('#fff6ea', '#7a6a58', 0.7));
const key = new THREE.DirectionalLight('#fff3e2', 2.0);
key.position.set(0.25, 0.35, 0.8);
key.castShadow = true;
const shadowSize = Math.min(innerWidth, innerHeight) < 600 ? 1024 : 2048; // 휴대폰은 가볍게
key.shadow.mapSize.set(shadowSize, shadowSize);
key.shadow.camera.left = -0.16; key.shadow.camera.right = 0.16;
key.shadow.camera.top = 0.16; key.shadow.camera.bottom = -0.16;
key.shadow.camera.near = 0.3; key.shadow.camera.far = 1.6;
key.shadow.bias = -0.0004; key.shadow.normalBias = 0.0008; key.shadow.radius = 4;
scene.add(key, key.target);
const rim = new THREE.DirectionalLight('#ffffff', 0.6);
rim.position.set(-0.4, -0.2, -0.6);
scene.add(rim);

// ── 우쿨렐레 (줄·프렛 위치를 정확히 맞추기 위한 기능용 3D 모형) ──
const uke = new THREE.Group();
scene.add(uke);
const mat = (color, rough = 0.7) => new THREE.MeshStandardMaterial({ color, roughness: rough });
// 나무: 칠한 몸통·머리는 투명 코팅(광택), 지판은 기름 먹인 무광
const woodTop = new THREE.MeshPhysicalMaterial({ color: '#c98f55', roughness: 0.45, clearcoat: 1, clearcoatRoughness: 0.12 });
const woodDark = new THREE.MeshStandardMaterial({ color: '#3a2619', roughness: 0.62 });
const headWood = new THREE.MeshPhysicalMaterial({ color: '#3a2619', roughness: 0.5, clearcoat: 0.8, clearcoatRoughness: 0.18 });
const neckWood = new THREE.MeshPhysicalMaterial({ color: '#9c6338', roughness: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.3 });
const binding = new THREE.MeshPhysicalMaterial({ color: '#f1e6cf', roughness: 0.35, clearcoat: 1 });
const metal = new THREE.MeshStandardMaterial({ color: '#e6e3dc', metalness: 1, roughness: 0.22 });
const stringMat = new THREE.MeshPhysicalMaterial({ color: '#f6f2e4', roughness: 0.25, clearcoat: 0.6, transmission: 0 });
// 나무 무늬 그림을 입힘(그림은 이미지 생성으로 만든 것, 없으면 단색)
import IMG_BOARD from './img/wood-fretboard.jpg';
import IMG_BODY from './img/wood-body.jpg';
import IMG_NECK from './img/wood-neck.jpg';
// 모형의 UV는 미터 단위라, 그림 한 장이 몇 m를 덮을지(tile)로 반복 횟수를 정함. 결은 x(목 방향).
function woodMap(url, tileX, tileY, mats) {
  new THREE.TextureLoader().load(url, (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1 / tileX, 1 / tileY);
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    for (const m of mats) { m.map = t; m.color.set('#ffffff'); m.needsUpdate = true; }
  });
}
woodMap(IMG_BOARD, 0.16, 0.09, [woodDark, headWood]);
woodMap(IMG_BODY, 0.15, 0.15, [woodTop]);
woodMap(IMG_NECK, 0.11, 0.11, [neckWood]);
const boardEnd = fretX(FRETS) - 0.006;

function taper(x0, x1, h0, h1, depth, zTop, material) {
  const s = new THREE.Shape();
  s.moveTo(x0, -h0); s.lineTo(x1, -h1); s.lineTo(x1, h1); s.lineTo(x0, h0); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false });
  const m = new THREE.Mesh(g, material);
  m.position.z = zTop - depth;
  uke.add(m);
  return m;
}
// 지판과 목
taper(0.004, boardEnd, boardHalf(0), boardHalf(boardEnd), 0.006, 0, woodDark).receiveShadow = true;
{
  const s = new THREE.Shape();
  const h0 = boardHalf(0) - 0.001, h1 = boardHalf(fretX(14)) - 0.001;
  s.moveTo(0.004, -h0); s.lineTo(fretX(14) - 0.02, -h1); s.lineTo(fretX(14) - 0.02, h1); s.lineTo(0.004, h0); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.0035, bevelSegments: 4 });
  const m = new THREE.Mesh(g, neckWood);
  m.position.z = NECK_BACK + 0.004;
  m.receiveShadow = true;
  uke.add(m);
}
// 프렛
for (let n = 1; n <= FRETS; n++) {
  const x = fretX(n), h = boardHalf(x);
  const f = new THREE.Mesh(new THREE.BoxGeometry(0.0016, h * 2, 0.0014), metal);
  f.position.set(x, 0, 0.0007);
  uke.add(f);
}
// 자리표 점(5·7·10·12프렛)
for (const n of [5, 7, 10, 12]) {
  const cx = (fretX(n - 1) + fretX(n)) / 2;
  const ys = n === 12 ? [0.0094, -0.0094] : [0];
  for (const y of ys) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0028, 0.0004, 20), mat('#efe9dc', 0.4));
    d.rotation.x = Math.PI / 2;
    d.position.set(cx, y, 0.0002);
    uke.add(d);
  }
}
// 너트
{
  const nut = new THREE.Mesh(new THREE.BoxGeometry(0.004, boardHalf(0) * 2, 0.0036), mat('#f3efe4', 0.35));
  nut.position.set(0.002, 0, -0.0002 + 0.0018);
  uke.add(nut);
}
// 머리
{
  const s = new THREE.Shape();
  s.moveTo(0.004, -0.019); s.lineTo(0.082, -0.026); s.quadraticCurveTo(0.09, 0, 0.082, 0.026); s.lineTo(0.004, 0.019); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.013, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 2 });
  const m = new THREE.Mesh(g, headWood);
  m.position.z = -0.016;
  uke.add(m);
  // 줄감개
  [[0.030, 0.012], [0.058, 0.014], [0.030, -0.012], [0.058, -0.014]].forEach(([x, y]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.012, 14), metal);
    post.rotation.x = Math.PI / 2; post.position.set(x, y, 0.002);
    uke.add(post);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.005, 20), mat('#f1ede2', 0.4));
    knob.rotation.x = Math.PI / 2; knob.position.set(x, y + Math.sign(y) * 0.000, -0.026);
    uke.add(knob);
  });
}
// 몸통(위·아래 둥근 부분을 부드럽게 이은 윤곽)
const BODY_TOP = -0.006;
{
  const c1 = -0.285, r1 = 0.078, c2 = -0.425, r2 = 0.098, k = 0.035;
  const xs0 = c1 + r1 - 0.0005, xs1 = c2 - r2 + 0.0005;
  const half = (x) => {
    const a = Math.sqrt(Math.max(0, r1 * r1 - (x - c1) ** 2));
    const b = Math.sqrt(Math.max(0, r2 * r2 - (x - c2) ** 2));
    // 부드러운 최댓값: 두 원이 만나는 허리를 V자 대신 둥글게 이음
    const h = a > 0 && b > 0 ? Math.max(k - Math.abs(a - b), 0) / k : 0;
    return Math.max(a, b) + h * h * k / 4;
  };
  const s = new THREE.Shape();
  const N = 80;
  const top = [], bot = [];
  for (let i = 0; i <= N; i++) {
    const t = (1 - Math.cos(Math.PI * i / N)) / 2;
    const x = xs0 + (xs1 - xs0) * t;
    const h = Math.max(0.0005, half(x));
    top.push([x, h]); bot.push([x, -h]);
  }
  s.moveTo(top[0][0], top[0][1]);
  top.slice(1).forEach(([x, y]) => s.lineTo(x, y));
  bot.reverse().forEach(([x, y]) => s.lineTo(x, y));
  s.closePath();
  const hole = new THREE.Path();
  hole.absarc(-0.300, 0, 0.026, 0, Math.PI * 2, true);
  s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.070, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 3, curveSegments: 48 });
  const body = new THREE.Mesh(g, [woodTop, neckWood]); // 앞·뒤판은 무늬 나무, 옆판은 마호가니
  body.position.z = BODY_TOP - 0.003 - 0.070;
  body.receiveShadow = true;
  uke.add(body);
  // 뒤판에는 구멍이 없다: 몸통을 통째로 뚫은 소리구멍의 뒤쪽을 같은 나무로 막음
  {
    const g2 = new THREE.CircleGeometry(0.0262, 48);
    g2.rotateX(Math.PI); // 뒤쪽(-z)을 바라보게
    g2.translate(-0.300, 0, 0);
    const p = g2.attributes.position, uv = g2.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getY(i)); // 뒤판 무늬와 같은 좌표로 이어지게
    const backCap = new THREE.Mesh(g2, woodTop);
    backCap.position.z = body.position.z - 0.003 - 0.0002;
    uke.add(backCap);
  }
  // 소리구멍 둘레 장식 고리
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.0275, 0.0315, 64), binding);
  ring.position.set(-0.300, 0, BODY_TOP + 0.0002);
  uke.add(ring);
  const inside = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.002, 40), mat('#1b120d', 0.9));
  inside.rotation.x = Math.PI / 2; inside.position.set(-0.300, 0, BODY_TOP - 0.060);
  uke.add(inside);
  // 줄받침
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.060, 0.008), mat('#33211a', 0.55)); // 작은 상자라 나무결 그림은 안 입힘
  bridge.position.set(-SCALE - 0.004, 0, BODY_TOP + 0.004);
  uke.add(bridge);
  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.0025, 0.048, 0.003), mat('#f3efe4', 0.35));
  saddle.position.set(-SCALE, 0, BODY_TOP + 0.0095);
  uke.add(saddle);
}
// 줄
const stringMeshes = [];
for (let i = 0; i < 4; i++) {
  const a = new THREE.Vector3(0.004, stringY(i, 0), STR_Z_NUT);
  const b = new THREE.Vector3(-SCALE, stringY(i, -SCALE), BODY_TOP + 0.011);
  const len = a.distanceTo(b);
  const r = [0.00040, 0.00052, 0.00046, 0.00036][i];
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), stringMat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  uke.add(m);
  stringMeshes.push(m);
  // 너트에서 머리 쪽 줄
  const peg = [[0.058, 0.014], [0.030, 0.012], [0.030, -0.012], [0.058, -0.014]][i];
  const c = new THREE.Vector3(peg[0], peg[1], 0.004);
  const len2 = a.distanceTo(c);
  const m2 = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len2, 8), stringMat);
  m2.position.copy(a).add(c).multiplyScalar(0.5);
  m2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), c.clone().sub(a).normalize());
  uke.add(m2);
}
// 줄 이름표(머리 쪽)
const stringLabels = STRINGS.map((s, i) => {
  const el = document.createElement('div');
  el.className = 'lbl-string';
  el.textContent = `${s.no}번 줄 ${s.ko}`;
  const o = new CSS2DObject(el);
  o.position.set(0.098, stringY(i, 0) * 1.9, 0.004);
  scene.add(o);
  return o;
});
// 프렛 번호(지판 아래쪽 가장자리)
for (let n = 1; n <= 5; n++) {
  const el = document.createElement('div');
  el.className = 'lbl-fret';
  el.textContent = `${n}`;
  const o = new CSS2DObject(el);
  o.position.set((fretX(n - 1) + fretX(n)) / 2, -boardHalf(fretX(n)) - 0.007, 0);
  scene.add(o);
}

// ── 누르는 자리 표시(손가락 번호 동그라미) ──────────────────
const markers = [];
for (let i = 0; i < 4; i++) {
  const el = document.createElement('div');
  el.className = 'lbl-finger';
  const o = new CSS2DObject(el);
  o.visible = false;
  scene.add(o);
  markers.push({ el, o });
}
const openMarks = STRINGS.map((s, i) => {
  const el = document.createElement('div');
  el.className = 'lbl-open';
  el.textContent = '○';
  el.title = '개방현(누르지 않음)';
  const o = new CSS2DObject(el);
  o.position.set(0.012, stringY(i, 0), STR_Z_NUT);
  scene.add(o);
  return o;
});

// ── 손 ─────────────────────────────────────────────────────
import HAND_GLB from './vendor/left.glb'; // WebXR Input Profiles generic-hand (MIT) 사본, 빌드 때 페이지 안에 넣음
const FINGERS = ['index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'];
const PH = ['phalanx-proximal', 'phalanx-intermediate', 'phalanx-distal', 'tip'];
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const hand = { ready: false };

function basis(f, a) { // f: 손가락 방향, a: 새끼→검지 방향 → 정규 직교 기저
  const F = f.clone().normalize();
  const A = a.clone().sub(F.clone().multiplyScalar(a.dot(F))).normalize();
  const N = new THREE.Vector3().crossVectors(F, A);
  return new THREE.Matrix4().makeBasis(F, A, N);
}

// 손 재질: 반투명이면 손 뒤의 지판·줄이 비쳐 보임(기본 켬)
// 살갗: 가장자리에 붉은 빛이 도는 sheen(속살이 비치는 느낌) + 덜 번들거리게
const handMat = new THREE.MeshPhysicalMaterial({
  color: '#e4ab88', roughness: 0.62, metalness: 0,
  sheen: 1, sheenColor: new THREE.Color('#ff8f73'), sheenRoughness: 0.45,
  specularIntensity: 0.45,
});
export function setHandSeeThrough(on) {
  for (const [m, a] of [[handMat, 0.55]]) {
    m.transparent = on;
    m.opacity = on ? a : 1;
    m.depthWrite = !on;
    m.needsUpdate = true;
  }
}
setHandSeeThrough(true);

async function loadHand() {
  const gltf = await new GLTFLoader().parseAsync(HAND_GLB.buffer.slice(HAND_GLB.byteOffset, HAND_GLB.byteOffset + HAND_GLB.byteLength), '');
  const root = gltf.scene;
  root.updateMatrixWorld(true);
  const bones = {};
  root.traverse((o) => {
    if (o.isBone) bones[o.name] = o;
    if (o.isSkinnedMesh) {
      o.frustumCulled = false;
      o.material = handMat;
      o.castShadow = true;
      o.renderOrder = 2;
    }
  });
  const rest = {};
  for (const [n, b] of Object.entries(bones)) rest[n] = { p: b.position.clone(), q: b.quaternion.clone() };
  const P = (n) => rest[n].p;
  const mcp = FINGERS.map((f) => P(`${f}-phalanx-proximal`));
  const mid = mcp.reduce((s, v) => s.add(v), V()).multiplyScalar(0.25);
  const F0 = mid.clone().sub(P('wrist'));
  const A0 = P('index-finger-phalanx-proximal').clone().sub(P('pinky-finger-phalanx-proximal'));
  const B0 = basis(F0, A0);
  // 마디 길이
  const segLen = FINGERS.map((f) => [0, 1, 2].map((k) => P(`${f}-${PH[k]}`).distanceTo(P(`${f}-${PH[k + 1]}`))));
  // 손등 방향 = 뼈의 local +Y 인지 확인(굽는 방향의 반대)
  const ip = bones['index-finger-phalanx-proximal'];
  const yIdx = V(0, 1, 0).applyQuaternion(rest['index-finger-phalanx-proximal'].q);
  const curl = P('index-finger-tip').clone().sub(P('index-finger-phalanx-proximal'))
    .sub(P('index-finger-phalanx-intermediate').clone().sub(P('index-finger-phalanx-proximal')).normalize()
      .multiplyScalar(P('index-finger-tip').clone().sub(P('index-finger-phalanx-proximal')).dot(
        P('index-finger-phalanx-intermediate').clone().sub(P('index-finger-phalanx-proximal')).normalize())));
  const ySign = yIdx.dot(curl) < 0 ? 1 : -1; // 1이면 +Y = 손등
  scene.add(root);
  Object.assign(hand, { ready: true, root, bones, rest, mid, B0, segLen, ySign });
  void ip;
}

// 평면 3마디 IK: 시작점 O에서 목표 T까지, 손바닥 쪽(palm)으로 굽힘. 끝 마디는 가운데 마디의 0.75배만큼 더 굽힘.
function solveFinger(O, T, side, palm, L) {
  const d = T.clone().sub(O);
  const dist = d.length();
  const u = d.clone().normalize();
  let n = side.clone().sub(u.clone().multiplyScalar(side.dot(u))).normalize();
  let v = new THREE.Vector3().crossVectors(n, u);
  if (v.dot(palm) < 0) { v.negate(); n.negate(); }
  const chain = (t2) => {
    let ang = 0, x = 0, y = 0;
    const angs = [0, t2, t2 * tune.dip];
    for (let k = 0; k < 3; k++) { ang += angs[k]; x += L[k] * Math.cos(ang); y += L[k] * Math.sin(ang); }
    return { r: Math.hypot(x, y), beta: Math.atan2(y, x) };
  };
  let lo = 0, hi = tune.curlMax;
  if (chain(0).r <= dist) hi = 0;
  else if (chain(hi).r >= dist) lo = hi;
  else for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (chain(m).r > dist) lo = m; else hi = m; }
  const t2 = (lo + hi) / 2;
  const alpha = -chain(t2).beta;
  const pts = [O.clone()], dirs = [], backs = [];
  let ang = alpha, p = O.clone();
  const angs = [0, t2, t2 * tune.dip];
  for (let k = 0; k < 3; k++) {
    ang += angs[k];
    const c = Math.cos(ang), sn = Math.sin(ang);
    const dir = u.clone().multiplyScalar(c).add(v.clone().multiplyScalar(sn));
    dirs.push(dir);
    // 손등 쪽 = 마디 방향을 굽는 반대로 90° 돌린 방향
    backs.push(u.clone().multiplyScalar(sn).sub(v.clone().multiplyScalar(c)));
    p = p.clone().add(dir.clone().multiplyScalar(L[k]));
    pts.push(p);
  }
  return { pts, dirs, backs };
}

function setBone(name, pos, dirMinusZ, yAxis) {
  const b = hand.bones[name];
  const Z = dirMinusZ.clone().normalize().negate();
  let Y = yAxis.clone().sub(Z.clone().multiplyScalar(yAxis.dot(Z))).normalize().multiplyScalar(hand.ySign);
  const X = new THREE.Vector3().crossVectors(Y, Z);
  b.position.copy(pos);
  b.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
}

// 손 자세 계산: anchorX = 손가락 뿌리 가운데의 x, tips = 손가락별 끝 목표(4개)
const HAND_A = V(1, 0, 0);              // 새끼→검지 = 머리 쪽
const tune = { mcpY: -0.038, mcpZ: -0.016, fz: 1.2, curlMax: 2.1, dip: 0.75, idleY: 0.022, idleZ: 0.03 }; // 손가락 뿌리 줄의 높이·깊이, 손 기울기, 굽힘 한계, 쉬는 손가락 자리
const handF = () => V(0, 1, tune.fz);   // 손가락이 뻗는 방향(위, 관객 쪽으로 fz만큼)
function calcSlots() {
  const R = basis(handF(), HAND_A).multiply(hand.B0.clone().transpose());
  slotOffset = FINGERS.map((f) => hand.rest[`${f}-phalanx-proximal`].p.clone().sub(hand.mid).applyMatrix4(R).x);
}

function poseHand(anchorX, tips, thumbTarget) {
  const { rest, mid, B0, segLen } = hand;
  const B1 = basis(handF(), HAND_A);
  const R = B1.clone().multiply(B0.clone().transpose());
  const Rq = new THREE.Quaternion().setFromRotationMatrix(R);
  const anchor = V(anchorX, tune.mcpY, tune.mcpZ);
  const rig = (p) => p.clone().sub(mid).applyMatrix4(R).add(anchor);
  // 손목·손바닥뼈: 통째로 옮김
  for (const n of ['wrist', ...FINGERS.map((f) => `${f}-metacarpal`), 'thumb-metacarpal']) {
    const b = hand.bones[n];
    b.position.copy(rig(rest[n].p));
    b.quaternion.copy(Rq).multiply(rest[n].q);
  }
  // 쉬는 자세에서 F0×A0 = 손바닥 쪽이므로 F×A 도 손바닥 쪽(지판을 향함)
  const palm = new THREE.Vector3().crossVectors(handF().normalize(), HAND_A).normalize();
  FINGERS.forEach((f, i) => {
    const O = rig(rest[`${f}-phalanx-proximal`].p);
    const s = solveFinger(O, tips[i], HAND_A, palm, segLen[i]);
    for (let k = 0; k < 3; k++) setBone(`${f}-${PH[k]}`, s.pts[k], s.dirs[k], s.backs[k]);
    setBone(`${f}-tip`, s.pts[3], s.dirs[2], s.backs[2]);
  });
  // 엄지: 쉬는 모양 그대로, 손바닥뼈 마디를 중심으로 끝이 목 뒤 목표를 향하게 돌림
  const tn = ['thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'];
  const base = rig(rest['thumb-metacarpal'].p);
  const tipNow = rig(rest['thumb-tip'].p);
  const turn = new THREE.Quaternion().setFromUnitVectors(tipNow.clone().sub(base).normalize(), thumbTarget.clone().sub(base).normalize());
  const tb = hand.bones['thumb-metacarpal'];
  tb.quaternion.premultiply(turn);
  for (const n of tn) {
    const b = hand.bones[n];
    b.position.copy(rig(rest[n].p).sub(base).applyQuaternion(turn).add(base));
    b.quaternion.copy(Rq).multiply(rest[n].q).premultiply(turn);
  }
}

// 코드 → 목표 자세
function targetsFor(chord) {
  const tips = [null, null, null, null];
  const pressed = [];
  chord.fingers.forEach((fg, si) => {
    if (!fg) return;
    const f = chord.frets[si];
    const x = pressX(f);
    tips[fg - 1] = V(x, stringY(si, x) - 0.0010, stringZ(x) + 0.0062);
    pressed.push({ fg, x });
  });
  // 손 위치: 누르는 손가락이 자기 뿌리 바로 위에 오도록 평균
  const slot = (fg) => slotOffset[fg - 1];
  let anchorX;
  if (pressed.length) anchorX = pressed.reduce((s, p) => s + (p.x - slot(p.fg)), 0) / pressed.length;
  else anchorX = pressX(1) - slot(1);
  // 안 누르는 손가락은 줄 위에 살짝 띄움
  for (let i = 0; i < 4; i++) {
    if (tips[i]) continue;
    const x = anchorX + slot(i + 1) - 0.002;
    tips[i] = V(x, tune.mcpY + tune.idleY - i * 0.003, tune.mcpZ + tune.idleZ);
  }
  const thumb = V(anchorX + slot(2) * 0.4 + 0.008, 0.002, NECK_BACK - 0.012);
  return { anchorX, tips, thumb };
}
let slotOffset = [0.03, 0.01, -0.01, -0.03];

// ── 애니메이션 ──────────────────────────────────────────────
let cur = null, from = null, to = null, t0 = 0;
let DUR = 450;
function goTo(chord, dur = 450) {
  DUR = dur;
  to = targetsFor(chord);
  from = cur ? clonePose(cur) : clonePose(to);
  t0 = performance.now();
  showMarkers(chord);
}
function clonePose(p) { return { anchorX: p.anchorX, tips: p.tips.map((v) => v.clone()), thumb: p.thumb.clone() }; }
function lerpPose(a, b, t) {
  const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const lift = Math.sin(Math.PI * t) * 0.016;
  return {
    anchorX: a.anchorX + (b.anchorX - a.anchorX) * e,
    tips: a.tips.map((v, i) => v.clone().lerp(b.tips[i], e).add(V(0, 0, a.tips[i].distanceTo(b.tips[i]) > 0.0005 ? lift : 0))),
    thumb: a.thumb.clone().lerp(b.thumb, e),
  };
}
function showMarkers(chord) {
  markers.forEach((m) => { m.o.visible = false; });
  let k = 0;
  chord.fingers.forEach((fg, si) => {
    openMarks[si].visible = chord.frets[si] === 0;
    if (!fg) return;
    const x = pressX(chord.frets[si]);
    const m = markers[k++];
    m.el.textContent = fg;
    m.el.style.background = FINGER_COLORS[fg];
    m.el.title = `${FINGER_NAMES[fg]} · ${STRINGS[si].no}번 줄 ${chord.frets[si]}프렛`;
    m.o.position.set(x - 0.0035, stringY(si, x), stringZ(x) + 0.001);
    m.o.visible = markersOn;
  });
}
let markersOn = true;
export function setMarkers(on) { markersOn = on; if (currentChord) showMarkers(currentChord); }

// ── 시점 ────────────────────────────────────────────────────
const VIEWS = {
  front:  { pos: [-0.02, -0.02, 0.36], look: [-0.03, 0, 0] },
  player: { pos: [-0.06, 0.24, 0.13], look: [-0.03, 0, 0], up: [0, 0, 1] },
  close:  { pos: [-0.13, 0.07, 0.16], look: [-0.035, -0.01, 0] },
};
let viewAnim = null;
export function setView(name) {
  const v = VIEWS[name];
  const ax = cur ? cur.anchorX + 0.005 : -0.03;
  const look = V(...v.look).setX(ax);
  const pos = V(...v.pos).setX(ax + (v.pos[0] - v.look[0]));
  viewAnim = { p0: camera.position.clone(), p1: pos, l0: controls.target.clone(), l1: look,
    u0: camera.up.clone(), u1: V(...(v.up || [0, 1, 0])), t0: performance.now() };
}

// ── 크기·반복 ──────────────────────────────────────────────
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  labelRenderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage);

function frame(now) {
  if (viewAnim) {
    let t = Math.min(1, (now - viewAnim.t0) / 600);
    const e = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(viewAnim.p0, viewAnim.p1, e);
    controls.target.lerpVectors(viewAnim.l0, viewAnim.l1, e);
    camera.up.lerpVectors(viewAnim.u0, viewAnim.u1, e).normalize();
    if (t >= 1) viewAnim = null;
  }
  if (hand.ready && to) {
    const t = Math.max(0, Math.min(1, (now - t0) / DUR));
    cur = lerpPose(from, to, t);
    poseHand(cur.anchorX, cur.tips, cur.thumb);
  }
  controls.update();
  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// ── 소리(줄을 튕긴 소리를 계산으로 합성) ──────────────────────
let ctx = null;
export function audio() {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
const bufCache = new Map(); // 같은 음은 한 번만 계산(태블릿이 버벅이지 않게)
function pluckBuffer(midi) {
  if (bufCache.has(midi)) return bufCache.get(midi);
  const freq = 440 * Math.pow(2, (midi - 69) / 12);
  const sr = ctx.sampleRate, len = Math.floor(sr * 2.2);
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);
  const N = Math.round(sr / freq);
  const ring = new Float32Array(N);
  for (let i = 0; i < N; i++) ring[i] = Math.random() * 2 - 1;
  let idx = 0, prev = 0;
  for (let i = 0; i < len; i++) {
    const nxt = (idx + 1) % N;
    const v = 0.996 * 0.5 * (ring[idx] + ring[nxt]);
    ring[idx] = v; d[i] = v * 0.6 + prev * 0.4; prev = v;
    idx = nxt;
  }
  bufCache.set(midi, buf);
  return buf;
}
let bus = null; // 연습 소리가 모이는 곳: 멈추면 이것만 줄이면 예약된 소리까지 꺼짐
function out(toBus) {
  if (!toBus) return ctx.destination;
  if (!bus) { bus = ctx.createGain(); bus.connect(ctx.destination); }
  return bus;
}
export function silencePractice() {
  if (!bus || !ctx) return;
  const b = bus; bus = null;
  b.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
  setTimeout(() => b.disconnect(), 400);
  ringing.fill(null);
}
export function warmChords(chords) { audio(); chords.forEach((c) => c.frets.forEach((f, si) => pluckBuffer(STRINGS[si].midi + f))); }
const ringing = [null, null, null, null]; // 줄마다 지금 울리는 소리(다시 치면 앞소리를 멈춤)
function pluck(midi, when, gain = 0.5, si = -1, toBus = false) {
  const src = ctx.createBufferSource();
  src.buffer = pluckBuffer(midi);
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, when);
  g.gain.exponentialRampToValueAtTime(0.001, when + 2.1);
  const damp = ctx.createGain();
  src.connect(g).connect(damp).connect(out(toBus));
  src.onended = () => damp.disconnect();
  src.start(when);
  src.stop(when + 2.2);
  if (si >= 0) {
    const old = ringing[si];
    if (old) old.gain.setTargetAtTime(0, when, 0.012);
    ringing[si] = damp;
  }
}
export function strum(chord) {
  audio();
  const now = ctx.currentTime + 0.03;
  chord.frets.forEach((f, si) => pluck(STRINGS[si].midi + f, now + si * 0.045, 0.45, si));
}
// 박자 연습용: 정해진 시각에 내려치기(down: 4번 줄→1번 줄) / 올려치기(1번 줄→4번 줄)
export function strumAt(chord, when, dir = 'down', accent = false) {
  audio();
  const order = dir === 'up' ? [3, 2, 1, 0] : [0, 1, 2, 3];
  const gap = dir === 'up' ? 0.018 : 0.022;
  const gain = (dir === 'up' ? 0.26 : 0.36) * (accent ? 1.25 : 1);
  order.forEach((si, k) => pluck(STRINGS[si].midi + chord.frets[si], when + k * gap, gain, si, true));
}
// 메트로놈 '똑' 소리
export function clickAt(when, accent = false) {
  audio();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.value = accent ? 1760 : 1180;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(accent ? 0.35 : 0.22, when + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
  o.connect(g).connect(out(true));
  o.onended = () => g.disconnect();
  o.start(when); o.stop(when + 0.06);
}
export function pluckString(si, fret) {
  audio();
  pluck(STRINGS[si].midi + fret, ctx.currentTime + 0.02, 0.6, si);
}

// ── 시작 ────────────────────────────────────────────────────
let currentChord = null;
export function setChord(chord, dur) { currentChord = chord; if (hand.ready) goTo(chord, dur); }
export const ready = (async () => {
  resize();
  const v = VIEWS.front;
  camera.position.set(...v.pos); controls.target.set(...v.look);
  requestAnimationFrame(frame);
  await loadHand();
  calcSlots(); // 손가락 뿌리 사이 간격(실제 손 모형 기준)
  if (currentChord) goTo(currentChord);
  setView('front');
})();
// 개발용: 모든 코드에서 누르는 손가락 끝이 목표에서 얼마나 떨어지는지(mm)
function checkAll() {
  const res = {};
  for (const c of CHORDS) {
    const t = targetsFor(c);
    poseHand(t.anchorX, t.tips, t.thumb);
    hand.root.updateMatrixWorld(true);
    res[c.name] = FINGERS.map((f, i) => {
      const p = new THREE.Vector3();
      hand.bones[`${f}-tip`].getWorldPosition(p);
      return Math.round(p.distanceTo(t.tips[i]) * 1000);
    }).join(' ');
  }
  return res;
}
export const debug = { checkAll, calcSlots, goTo: (c) => goTo(c), tune, hand, scene, camera, controls, targetsFor, poseHand, fretX, pressX, stringY };
