// 우쿨렐레 손 모양 3D — 코드 누르는 왼손을 3D로 보여 준다.
// 좌표(미터): x = 지판 방향(머리 +x, 몸통 -x, 너트 x=0), y = 줄 방향(4번 줄 솔 +y, 1번 줄 라 -y),
// z = 지판 앞면 방향(관객 쪽 +z, 지판 윗면 z=0). 연주자는 -z 쪽에 앉아 +z를 본다(오른손잡이).
import * as THREE from 'three';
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
  { id: 'Em7', name: 'Em7', ko: '마단조 7화음', frets: [0, 2, 0, 2], fingers: [0, 1, 0, 2], extended: true },
  { id: 'Cmaj7', name: 'Cmaj7', ko: '다장조 장7화음', frets: [0, 0, 0, 2], fingers: [0, 0, 0, 1], extended: true },
  { id: 'D7', name: 'D7', ko: '라장조 딸림7화음 (네 손가락 운지)', frets: [2, 2, 2, 3], fingers: [1, 2, 3, 4], extended: true },
  { id: 'B7', name: 'B7', ko: '나장조 딸림7화음 (비바레 운지)', frets: [4, 3, 2, 0], fingers: [3, 2, 1, 0], extended: true },
  { id: 'Am7', name: 'Am7', ko: '가단조 7화음 (개방현)', frets: [0, 0, 0, 0], fingers: [0, 0, 0, 0], extended: true },
  { id: 'Gsus4', name: 'Gsus4', ko: '사장조 계류4화음', frets: [0, 2, 3, 3], fingers: [0, 1, 2, 3], extended: true },
  { id: 'F#m', name: 'F♯m', ko: '올림바단조', frets: [2, 1, 2, 0], fingers: [2, 1, 3, 0], extended: true },
  { id: 'Gm', name: 'Gm', ko: '사단조', frets: [0, 2, 3, 1], fingers: [0, 2, 3, 1], extended: true },
  { id: 'Csus4', name: 'Csus4', ko: '다장조 계류4화음', frets: [0, 0, 1, 3], fingers: [0, 0, 1, 3], extended: true },
  { id: 'Esus4', name: 'Esus4', ko: '마장조 계류4화음', frets: [4, 4, 0, 0], fingers: [2, 3, 0, 0], extended: true },
  { id: 'Gm7', name: 'Gm7', ko: '사단조 7화음 (부분 바레)', frets: [0, 2, 1, 1], fingers: [0, 2, 1, 1], extended: true,
    barre: { fret: 1, from: 2, to: 3 }, note: '검지로 1프렛의 2번·1번 줄을 함께 누른 뒤 중지로 3번 줄의 2프렛을 눌러요.' },
  { id: 'Gmaj7', name: 'Gmaj7', ko: '사장조 장7화음 (부분 바레)', frets: [0, 2, 2, 2], fingers: [0, 1, 1, 1], extended: true,
    barre: { fret: 2, from: 1, to: 3 }, note: '검지로 2프렛의 3~1번 줄을 함께 눌러요.' },
  { id: 'Cm', name: 'Cm', ko: '다단조 (부분 바레)', frets: [0, 3, 3, 3], fingers: [0, 1, 1, 1], extended: true,
    barre: { fret: 3, from: 1, to: 3 }, note: '검지로 3프렛의 3~1번 줄을 함께 눌러요.' },
  { id: 'Bm7', name: 'Bm7', ko: '나단조 7화음 (풀 바레)', frets: [2, 2, 2, 2], fingers: [1, 1, 1, 1], extended: true,
    barre: { fret: 2, from: 0, to: 3 }, note: '검지로 2프렛의 네 줄을 함께 눌러요.' },
  { id: 'Bb', name: 'B♭', ko: '내림나장조 (부분 바레)', frets: [3, 2, 1, 1], fingers: [3, 2, 1, 1], extended: true,
    barre: { fret: 1, from: 2, to: 3 }, note: '검지로 1프렛의 2번·1번 줄을 함께 누르고 중지로 3번 줄 2프렛, 약지로 4번 줄 3프렛을 눌러요.' },
  { id: 'Bm', name: 'Bm', ko: '나단조 (부분 바레)', frets: [4, 2, 2, 2], fingers: [3, 1, 1, 1], extended: true,
    barre: { fret: 2, from: 1, to: 3 }, note: '검지로 2프렛의 3~1번 줄을 함께 누르고 약지로 4번 줄 4프렛을 눌러요.' },
  { id: 'B', name: 'B', ko: '나장조 (부분 바레)', frets: [4, 3, 2, 2], fingers: [3, 2, 1, 1], extended: true,
    barre: { fret: 2, from: 2, to: 3 }, note: '검지로 2프렛의 2번·1번 줄을 함께 누르고 중지로 3번 줄 3프렛, 약지로 4번 줄 4프렛을 눌러요.' },
];
// 이전 버전의 직접 만든 진행에 저장된 Fmaj7을 복원할 때만 사용한다.
export const SAVED_FMAJ7 = { id: 'Fmaj7', name: 'Fmaj7', ko: '바장조 장7화음', frets: [2, 4, 1, 3], fingers: [2, 4, 1, 3] };
export const BARRE_GUIDE_VIDEO_ID = 'iN6hFTB8nm8';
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
function createRenderer() {
  if (!stage) return null;
  try {
    return new THREE.WebGLRenderer({ antialias: true });
  } catch {
    const notice = document.createElement('p');
    notice.className = 'webgl-notice';
    notice.textContent = '이 기기에서는 3D 손 모양을 표시할 수 없어요. 코드표와 소리로 연습할 수 있어요.';
    stage.appendChild(notice);
    return null;
  }
}
const renderer = createRenderer();
export const webglAvailable = Boolean(renderer);
const labelRenderer = renderer ? new CSS2DRenderer() : null;
if (renderer) {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  labelRenderer.domElement.className = 'labels';
  stage.append(renderer.domElement, labelRenderer.domElement);
}

// ── 그리는 때와 선명도 ──────────────────────────────────────
// 움직이는 것이 있을 때만 그린다. 멈춘 화면을 계속 다시 그리면 태블릿이 뜨거워지고 점점 느려진다.
// 그리는 속도가 느린 기기에서는 움직이는 동안만 선명도를 낮추고, 멈추면 원래 선명도로 한 장을 그려 둔다.
const FULL = Math.min(window.devicePixelRatio || 1, 2);
const RATIOS = [FULL, 1.25, 1, 0.75, 0.6].filter((v, i) => !i || v < FULL);
const ALWAYS = new URLSearchParams(location.search).has('dev'); // 개발용 조절판에서는 값이 바로 보이게 계속 그림
let level = 0;          // 움직이는 동안 쓰는 선명도 단계
let ratio = FULL;       // 지금 화면에 쓰는 선명도
let raf = 0, sharpTimer = 0, drawn = 0, lastNow = 0;
let castDirty = true;   // 손·모형이 움직여 그림자를 다시 만들어야 하는지(시점만 돌릴 때는 그대로 씀)
let slowSum = 0, slowCount = 0;
let started = false, onScreen = true;


const scene = new THREE.Scene();
scene.background = new THREE.Color('#eef1ec');
const camera = new THREE.PerspectiveCamera(35, 1, 0.005, 5);

// 벽 없는 360° 자유 회전 카메라(수직 극점에서도 걸리지 않고 연주자 시점까지 자연스럽게 넘어감)
function createFreeControls(cam, dom) {
  const target = new THREE.Vector3();
  const ctrl = { target, minDistance: 0.08, maxDistance: 1.2, rotateSpeed: 1, touchRotateBoost: 1.2, damping: 0.14, onInteract: null };
  const pointers = new Map();
  let mode = 0; // 0: 없음, 1: 회전, 2: 이동, 3: 두 손가락(확대+이동)
  let prevX = 0, prevY = 0, prevDist = 0;
  let velYaw = 0, velPitch = 0, velZoom = 1;
  const velPan = new THREE.Vector3();
  const off = new THREE.Vector3(), fwd = new THREE.Vector3(), up = new THREE.Vector3(), right = new THREE.Vector3();
  const qYaw = new THREE.Quaternion(), qPitch = new THREE.Quaternion();

  function frameAxes() {
    off.copy(cam.position).sub(target);
    const dist = Math.max(1e-5, off.length());
    fwd.copy(off).divideScalar(-dist);
    up.copy(cam.up);
    up.addScaledVector(fwd, -up.dot(fwd));
    if (up.lengthSq() < 1e-8) {
      up.set(0, Math.abs(fwd.y) < 0.9 ? 1 : 0, Math.abs(fwd.y) < 0.9 ? 0 : 1);
      up.addScaledVector(fwd, -up.dot(fwd));
    }
    up.normalize();
    right.crossVectors(fwd, up).normalize();
    up.crossVectors(right, fwd).normalize();
    return dist;
  }
  function applyStep(yaw, pitch, zoomScale, panVec) {
    let dist = frameAxes();
    if (yaw || pitch) {
      qYaw.setFromAxisAngle(up, yaw);
      qPitch.setFromAxisAngle(right, pitch);
      qYaw.multiply(qPitch);
      off.applyQuaternion(qYaw);
      cam.up.copy(up).applyQuaternion(qYaw).normalize();
    } else {
      cam.up.copy(up);
    }
    if (zoomScale !== 1) dist = Math.max(ctrl.minDistance, Math.min(ctrl.maxDistance, dist * zoomScale));
    off.setLength(dist);
    if (panVec && panVec.lengthSq() > 0) target.add(panVec);
    cam.position.copy(target).add(off);
    cam.lookAt(target);
  }
  function addPan(dx, dy) {
    const dist = frameAxes();
    const h = Math.max(1, dom.clientHeight);
    const px = 2 * dist * Math.tan(THREE.MathUtils.degToRad(cam.fov * 0.5)) / h;
    velPan.addScaledVector(right, -dx * px).addScaledVector(up, dy * px);
  }
  function touchPair() {
    const [a, b] = [...pointers.values()];
    return { mx: (a.x + b.x) * 0.5, my: (a.y + b.y) * 0.5, d: Math.hypot(a.x - b.x, a.y - b.y) };
  }
  function stopInertia() { velYaw = 0; velPitch = 0; velZoom = 1; velPan.set(0, 0, 0); }

  // 폰에서 끄는 동작을 브라우저가 스크롤로 가로채지 않게(가로채면 pointercancel로 회전이 끊김)
  dom.style.touchAction = 'none';
  dom.addEventListener('contextmenu', (e) => e.preventDefault());
  dom.addEventListener('pointerdown', (e) => {
    dom.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    ctrl.onInteract?.();
    if (pointers.size === 1) {
      mode = (e.button === 2 || e.button === 1 || e.shiftKey) ? 2 : 1;
      prevX = e.clientX; prevY = e.clientY;
    } else if (pointers.size === 2) {
      mode = 3;
      const p = touchPair();
      prevX = p.mx; prevY = p.my; prevDist = Math.max(1, p.d);
    }
  });
  dom.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const h = Math.max(1, dom.clientHeight);
    if (mode === 1 && pointers.size === 1) {
      const dx = e.clientX - prevX, dy = e.clientY - prevY;
      prevX = e.clientX; prevY = e.clientY;
      // 스마트폰(터치)은 손가락으로 끄는 거리가 짧아 느리게 느껴지므로 감도를 조금 올린다
      const boost = e.pointerType === 'touch' ? ctrl.touchRotateBoost : 1;
      const s = (2 * Math.PI * ctrl.rotateSpeed * boost) / h;
      velYaw -= dx * s;
      velPitch -= dy * s;
      wake();
    } else if (mode === 2 && pointers.size === 1) {
      const dx = e.clientX - prevX, dy = e.clientY - prevY;
      prevX = e.clientX; prevY = e.clientY;
      addPan(dx, dy);
      wake();
    } else if (mode === 3 && pointers.size >= 2) {
      const p = touchPair();
      addPan(p.mx - prevX, p.my - prevY);
      if (p.d > 1 && prevDist > 1) velZoom *= prevDist / p.d;
      prevX = p.mx; prevY = p.my; prevDist = Math.max(1, p.d);
      wake();
    }
  });
  function endPointer(e) {
    pointers.delete(e.pointerId);
    if (pointers.size === 0) mode = 0;
    else if (pointers.size === 1) {
      const [only] = pointers.values();
      mode = 1; prevX = only.x; prevY = only.y;
    }
  }
  dom.addEventListener('pointerup', endPointer);
  dom.addEventListener('pointercancel', endPointer);
  dom.addEventListener('wheel', (e) => {
    e.preventDefault();
    ctrl.onInteract?.();
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    velZoom *= Math.pow(0.95, -Math.max(-300, Math.min(300, dy)) / 100);
    wake();
  }, { passive: false });

  ctrl.stop = stopInertia;
  // 돌리는 관성은 60분의 1초를 기준으로 지난 시간만큼 줄인다(느린 기기에서도 손가락을 똑같이 따라옴).
  // 아직 움직이고 있으면 true
  ctrl.update = (dt = 1 / 60) => {
    if (!velYaw && !velPitch && velZoom === 1 && !velPan.lengthSq()) return false;
    const f = 1 - Math.pow(1 - ctrl.damping, dt * 60);
    const stepYaw = velYaw * f, stepPitch = velPitch * f;
    const stepZoom = Math.pow(velZoom, f);
    const stepPan = velPan.clone().multiplyScalar(f);
    velYaw -= stepYaw; velPitch -= stepPitch;
    velZoom /= stepZoom;
    velPan.sub(stepPan);
    if (Math.abs(velYaw) < 1e-5) velYaw = 0;
    if (Math.abs(velPitch) < 1e-5) velPitch = 0;
    if (Math.abs(velZoom - 1) < 1e-5) velZoom = 1;
    if (velPan.lengthSq() < 1e-10) velPan.set(0, 0, 0);
    applyStep(stepYaw, stepPitch, stepZoom, stepPan);
    return true;
  };
  return ctrl;
}
const controls = renderer ? createFreeControls(camera, renderer.domElement) : null;

// 방 안 조명을 흉내 낸 반사 환경: 광택·금속이 자연스럽게 빛남
if (renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
}
scene.add(new THREE.HemisphereLight('#fff6ea', '#7a6a58', 0.7));
const key = new THREE.DirectionalLight('#fff3e2', 2.0);
key.position.set(0.13, 0.35, 0.8); key.target.position.set(-0.12, 0, 0); // 왼손·오른손 모두 그림자가 지게
key.castShadow = true;
const shadowSize = Math.min(innerWidth, innerHeight) < 600 ? 1024 : 2048; // 휴대폰은 가볍게
key.shadow.mapSize.set(shadowSize, shadowSize);
key.shadow.camera.left = -0.25; key.shadow.camera.right = 0.25;
key.shadow.camera.top = 0.2; key.shadow.camera.bottom = -0.2;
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
const woodReady = [];
function woodMap(url, tileX, tileY, mats) {
  woodReady.push(new THREE.TextureLoader().loadAsync(url).then((t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1 / tileX, 1 / tileY);
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    for (const m of mats) { m.map = t; m.color.set('#ffffff'); m.needsUpdate = true; }
    wake(true);
  }).catch(() => {})); // 그림이 없으면 단색 그대로
}
if (renderer) {
  woodMap(IMG_BOARD, 0.16, 0.09, [woodDark, headWood]);
  woodMap(IMG_BODY, 0.15, 0.15, [woodTop]);
  woodMap(IMG_NECK, 0.11, 0.11, [neckWood]);
}
// 몸통·목·머리·프렛·줄받침은 Blender로 만든 모형(ukulele.glb). 좌표는 이 파일과 같음(너트 x=0, 지판 윗면 z=0).
// 모형의 재질 이름이 위 재질 이름과 같아서, 불러온 뒤 이름대로 바꿔 끼운다.
import UKE_GLB from './vendor/ukulele.glb';
const BODY_TOP = -0.006; // 몸통 앞판 높이(줄 끝 높이 계산에 씀)
const ukeMats = {
  woodTop, woodDark, headWood, neckWood, binding, metal,
  bone: mat('#f3efe4', 0.35), dot: mat('#efe9dc', 0.4), inside: mat('#1b120d', 0.9), bridgeWood: mat('#33211a', 0.55),
};
async function loadUke() {
  const gltf = await new GLTFLoader().parseAsync(UKE_GLB.buffer.slice(UKE_GLB.byteOffset, UKE_GLB.byteOffset + UKE_GLB.byteLength), '');
  // 내보낼 때 붙는 '.001' 같은 꼬리는 떼고 이름으로 찾음, 모르는 이름은 그대로 둠
  const pick = (m) => {
    const k = m && m.name ? m.name.replace(/(?:\.\d+)+$/, '') : '';
    return Object.prototype.hasOwnProperty.call(ukeMats, k) ? ukeMats[k] : m;
  };
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.material = Array.isArray(o.material) ? o.material.map(pick) : pick(o.material);
    o.castShadow = true;
    o.receiveShadow = true;
  });
  uke.add(gltf.scene);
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
// 근접 시점에서는 머리 쪽 이름표가 화면을 벗어나므로 조작 버튼 아래에 모아 표시한다.
const closeStringLabels = document.createElement('div');
closeStringLabels.className = 'close-string-labels';
STRINGS.forEach((s, i) => {
  const el = document.createElement('div');
  el.className = 'lbl-string';
  el.textContent = `${s.no}번 줄 ${s.ko}`;
  closeStringLabels.appendChild(el.cloneNode(true));
  const o = new CSS2DObject(el);
  o.position.set(0.098, stringY(i, 0) * 1.9, 0.004);
  scene.add(o);
});
if (renderer) stage.appendChild(closeStringLabels);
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
import HAND_GLB from './vendor/left-smooth.glb'; // WebXR Input Profiles generic-hand (MIT)를 Blender로 다듬은 판(뼈·역바인드는 원본 그대로), 빌드 때 페이지 안에 넣음
const FINGERS = ['index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'];
const PH = ['phalanx-proximal', 'phalanx-intermediate', 'phalanx-distal', 'tip'];
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const hand = { ready: false };  // 왼손: 코드를 누름
const rhand = { ready: false }; // 오른손: 줄을 침. 같은 왼손 모형을 거울에 비춰(z 뒤집기) 만듦

function basis(f, a) { // f: 손가락 방향, a: 새끼→검지 방향 → 정규 직교 기저
  const F = f.clone().normalize();
  const A = a.clone().sub(F.clone().multiplyScalar(a.dot(F))).normalize();
  const N = new THREE.Vector3().crossVectors(F, A);
  return new THREE.Matrix4().makeBasis(F, A, N);
}

// 손 재질: 반투명이면 손 뒤의 지판·줄이 비쳐 보임(기본 끔, 2026-12-05 선생님)
// 살갗: 가장자리에 붉은 빛이 도는 sheen(속살이 비치는 느낌) + 덜 번들거리게
const handMat = new THREE.MeshPhysicalMaterial({
  color: '#e4ab88', roughness: 0.62, metalness: 0,
  sheen: 1, sheenColor: new THREE.Color('#ff8f73'), sheenRoughness: 0.45,
  specularIntensity: 0.45,
});
handMat.vertexColors = true; // 모형의 정점 색(손끝·마디 붉은 기, 손가락 사이 그늘)
// 가짜 속살 산란(SSS): 빛과 그늘의 경계(빛이 비스듬히 닿는 띠)에 살구빛을 은은하게 더하고,
// 그늘 쪽 주변광을 조금 따뜻하게 → 어두운 면이 회갈색 찰흙처럼 탁해지지 않게
const skinSSS = {
  uSssColor: { value: new THREE.Color('#ff6a45') }, // 띠에 더할 살구·붉은 빛
  uSssWrap: { value: 0.5 },   // 경계 너머로 빛이 번지는 폭(0~1)
  uSssAmount: { value: 0.55 }, // 띠 세기
  uSkinAmbient: { value: new THREE.Color(1.06, 0.97, 0.92) }, // 주변광(그늘 쪽) 색 보정
};
handMat.userData.sss = skinSSS;
handMat.onBeforeCompile = (sh) => {
  Object.assign(sh.uniforms, skinSSS);
  const direct = 'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}';
  const indirect = 'reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );';
  let chunk = THREE.ShaderChunk.lights_physical_pars_fragment;
  if (!chunk.includes(direct) || !chunk.includes(indirect)) return; // three.js가 바뀌면 그냥 기본 살갗
  chunk = chunk.replace(direct, `reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	{ // 가짜 SSS: (n·l + w)/(1 + w) − max(n·l, 0) = 경계 둘레에서 가장 큰 띠, 그림자(directLight.color)도 그대로 따름
		float nl = dot( geometryNormal, directLight.direction );
		float band = saturate( ( nl + uSssWrap ) / ( 1.0 + uSssWrap ) ) - saturate( nl );
		reflectedLight.directDiffuse += band * uSssAmount * directLight.color * uSssColor * BRDF_Lambert( material.diffuseColor );
	}
}`).replace(indirect, 'reflectedLight.indirectDiffuse += irradiance * uSkinAmbient * BRDF_Lambert( material.diffuseColor );');
  sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_pars_fragment>',
    `uniform vec3 uSssColor;\nuniform float uSssWrap;\nuniform float uSssAmount;\nuniform vec3 uSkinAmbient;\n${chunk}`);
  // 엄지두덩의 얇은 주름에서 자체 그림자의 경계만 완화한다. 범위는 손 모형에 표시돼 있다.
  const lighting = THREE.ShaderChunk.lights_fragment_begin.replace(
    /getShadow\( directionalShadowMap\[ i \], [^\n]+?vDirectionalShadowCoord\[ i \] \)/,
    (shadow) => `mix( ${shadow}, 1.0, 0.8 * vThenarShadow )`);
  sh.vertexShader = `attribute float _thenar_shadow; varying float vThenarShadow;\n${sh.vertexShader}`
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvThenarShadow = _thenar_shadow;');
  sh.fragmentShader = `varying float vThenarShadow;\n${sh.fragmentShader}`
    .replace('#include <lights_fragment_begin>', lighting);
};
handMat.customProgramCacheKey = () => 'skin-sss-2';
export function setHandSeeThrough(on) {
  for (const [m, a] of [[handMat, 0.55]]) {
    m.transparent = on;
    m.opacity = on ? a : 1;
    m.depthWrite = !on;
    m.needsUpdate = true;
  }
  wake(true);
}
setHandSeeThrough(false);

async function loadHandInto(h, mirror) {
  const gltf = await new GLTFLoader().parseAsync(HAND_GLB.buffer.slice(HAND_GLB.byteOffset, HAND_GLB.byteOffset + HAND_GLB.byteLength), '');
  const root = gltf.scene;
  root.updateMatrixWorld(true);
  const bones = {};
  root.traverse((o) => {
    if (o.isBone) bones[o.name] = o;
    if (o.isSkinnedMesh) {
      o.frustumCulled = false;
      o.material = handMat;
      // 같은 모형을 오른손에도 쓰므로 운지용 곡면 보정과 주름 그림자 보정은 왼손에만 적용한다.
      if (mirror) o.geometry.getAttribute('_thenar_shadow').array.fill(0);
      else o.morphTargetInfluences[o.morphTargetDictionary.thenar] = 1;
      o.castShadow = true;
      o.receiveShadow = true; // 손가락 사이·손바닥에 스스로 지는 그늘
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
  // 거의 곧은 검지 끝은 조금 뒤로 젖혀질 수 있다. 손바닥 평면으로 손등 방향을 판단한다.
  const palm0 = V().setFromMatrixColumn(B0, 2);
  const side0 = V().setFromMatrixColumn(B0, 1);
  const yIdx = V(0, 1, 0).applyQuaternion(rest['index-finger-phalanx-proximal'].q);
  const ySign = yIdx.dot(palm0) < 0 ? 1 : -1;
  // 손바닥 아치에 따라 마디마다 다른 기본 비틀림을 굽힘 평면에 더한다.
  const rolls = Object.fromEntries(FINGERS.flatMap((f) => PH.map((ph, k) => {
    const n = `${f}-${ph}`;
    const j = Math.min(k, 2);
    const dir = P(`${f}-${PH[j + 1]}`).clone().sub(P(`${f}-${PH[j]}`)).normalize();
    const back = V().crossVectors(dir, side0).normalize();
    if (back.dot(palm0) > 0) back.negate();
    const y = V(0, ySign, 0).applyQuaternion(rest[n].q);
    return [n, Math.atan2(dir.dot(V().crossVectors(back, y)), back.dot(y))];
  })));
  const B0t = B0.clone().transpose();
  const knuckles = mcp.map((p) => p.clone().sub(mid).applyMatrix4(B0t));
  // 거울 손: 이 묶음 안에서는 왼손처럼 자세를 잡고, 묶음을 z로 뒤집어 오른손으로 보이게 함
  const holder = new THREE.Group();
  if (mirror) holder.scale.z = -1;
  holder.add(root);
  scene.add(holder);
  Object.assign(h, { ready: true, root, bones, rest, mid, B0, segLen, ySign, rolls, knuckles, mirror: !!mirror });
}
const loadHand = () => loadHandInto(hand, false);
const loadRightHand = () => loadHandInto(rhand, true);

// 3마디를 t2(가운데)·t2*dip(끝)만큼 굽혔을 때 뿌리→끝 거리 r 과 그 방향 beta
function chainOf(L, t2, dip) {
  let ang = 0, x = 0, y = 0;
  const angs = [0, t2, t2 * dip];
  for (let k = 0; k < 3; k++) { ang += angs[k]; x += L[k] * Math.cos(ang); y += L[k] * Math.sin(ang); }
  return { r: Math.hypot(x, y), beta: Math.atan2(y, x) };
}
function flexForDistance(lengths, dist, dip, curlMax) {
  if (chainOf(lengths, 0, dip).r <= dist) return 0;
  if (chainOf(lengths, curlMax, dip).r >= dist) return curlMax;
  let lo = 0, hi = curlMax;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (chainOf(lengths, mid, dip).r > dist) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
// 평면 3마디 IK: 시작점 O에서 목표 T까지, 손바닥 쪽(palm)으로 굽힘. 끝 마디는 가운데 마디의 dip배만큼 더 굽힘.
function solveFinger(O, T, side, palm, L, dip = tune.dip, curlMax = tune.curlMax, spread = 0) {
  const d = T.clone().sub(O);
  const dist = d.length();
  const u = d.clone().normalize();
  const n = side.clone().sub(u.clone().multiplyScalar(side.dot(u))).normalize();
  const v = new THREE.Vector3().crossVectors(n, u);
  if (v.dot(palm) < 0) v.negate();
  if (spread) v.applyAxisAngle(u, spread);
  const t2 = flexForDistance(L, dist, dip, curlMax);
  const alpha = -chainOf(L, t2, dip).beta;
  const pts = [O.clone()], dirs = [], backs = [];
  let ang = alpha, p = O.clone();
  const angs = [0, t2, t2 * dip];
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

function setBone(h, name, pos, dirMinusZ, yAxis) {
  const b = h.bones[name];
  const Z = dirMinusZ.clone().normalize().negate();
  const Y = yAxis.clone().sub(Z.clone().multiplyScalar(yAxis.dot(Z))).normalize()
    .applyAxisAngle(Z, -h.rolls[name]).multiplyScalar(h.ySign);
  const X = new THREE.Vector3().crossVectors(Y, Z);
  b.position.copy(pos);
  b.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
}

// 손 하나의 자세: anchor = 손가락 뿌리 가운데, F = 손가락이 뻗는 방향, A = 새끼→검지 방향,
// tips = 손가락별 끝 목표(4개), thumbTarget = 엄지 끝이 향할 곳. 모두 장면(세계) 좌표로 받음.
// opt.thumbFlex = 엄지 가운데 마디(MCP) 굽힘(라디안, 0이면 예전처럼 통째로 돌림), opt.thumbDip = 끝 마디는 그 몇 배
function poseHandGeneric(h, anchor0, F0, A0, tips0, thumb0, opt = {}) {
  const L = (v) => (h.mirror ? V(v.x, v.y, -v.z) : v.clone()); // 세계 → 손 묶음 안 좌표
  const anchor = L(anchor0), tips = tips0.map(L), thumbTarget = L(thumb0);
  const B1 = basis(L(F0), L(A0));
  const Fn = V().setFromMatrixColumn(B1, 0), An = V().setFromMatrixColumn(B1, 1);
  const { rest, mid, B0, segLen } = h;
  const R = B1.clone().multiply(B0.clone().transpose());
  const Rq = new THREE.Quaternion().setFromRotationMatrix(R);
  const rig = (p) => p.clone().sub(mid).applyMatrix4(R).add(anchor);
  // 손목·손바닥뼈: 통째로 옮김
  for (const n of ['wrist', ...FINGERS.map((f) => `${f}-metacarpal`), 'thumb-metacarpal']) {
    const b = h.bones[n];
    b.position.copy(rig(rest[n].p));
    b.quaternion.copy(Rq).multiply(rest[n].q);
  }
  // 오른손은 손바닥을 줄에 향한 채 손목 뒤쪽이 몸 쪽에서 이어지도록 기울인다.
  if (opt.wristPitch) {
    h.bones.wrist.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(An, opt.wristPitch));
  }
  // 쉬는 자세에서 F0×A0 = 손바닥 쪽이므로 F×A 도 손바닥 쪽
  const palm = new THREE.Vector3().crossVectors(Fn, An);
  FINGERS.forEach((f, i) => {
    const O = rig(rest[`${f}-phalanx-proximal`].p);
    const index = i === 0 ? opt.barreIndex : null;
    const s = index ? { ...index, pts: [O] } : solveFinger(O, tips[i], An, palm, segLen[i], tune.dip, tune.curlMax, opt.spread?.[i]);
    if (index) index.dirs.forEach((dir, k) => s.pts.push(s.pts[k].clone().addScaledVector(dir, segLen[i][k])));
    for (let k = 0; k < 3; k++) setBone(h, `${f}-${PH[k]}`, s.pts[k], s.dirs[k], s.backs[k]);
    setBone(h, `${f}-tip`, s.pts[3], s.dirs[2], s.backs[2]);
  });
  // 엄지: 손바닥뼈 뿌리에서 끝이 목표 쪽을 향하게 함
  const tn = ['thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'];
  const tp = tn.map((n) => rig(rest[n].p));
  const base = tp[0];
  const aim = thumbTarget.clone().sub(base).normalize();
  // 먼저 쉬는 모양 그대로 통째로 돌려 끝이 목표 쪽을 향하게 함
  const turn = new THREE.Quaternion().setFromUnitVectors(tp[3].clone().sub(base).normalize(), aim);
  const flex = opt.thumbFlex || 0;
  if (!flex) { // 예전 방식: 여기서 끝
    h.bones[tn[0]].quaternion.premultiply(turn);
    for (let k = 1; k < 4; k++) {
      h.bones[tn[k]].position.copy(tp[k].clone().sub(base).applyQuaternion(turn).add(base));
      h.bones[tn[k]].quaternion.copy(Rq).multiply(rest[tn[k]].q).premultiply(turn);
    }
    return;
  }
  // 그다음 마디마다 나눠 굽힘: 같은 평면(쉬는 엄지가 휜 평면) 안에서 손바닥뼈는 방향만 잡고,
  // 가운데 마디 flex·끝 마디 flex*dip 만큼 엄지 살 쪽으로 굽힘(평면이 같아 마디끼리 비틀리지 않음).
  // 끝은 목표 방향 위, 그만큼 굽혔을 때 닿는 거리에 둠(늘 같은 굽힘이라 프레임마다 튀지 않음).
  const dip = opt.thumbDip ?? 0.8;
  const Lt = [0, 1, 2].map((k) => tp[k].distanceTo(tp[k + 1]));
  const tq = tp.map((p) => p.clone().sub(base).applyQuaternion(turn).add(base));
  // 엄지 살 쪽 = 가운데 두 마디가 뿌리→끝 선에서 불룩한 쪽의 반대
  const bulge = tq[1].clone().add(tq[2]).multiplyScalar(0.5).sub(base);
  const pad = bulge.sub(aim.clone().multiplyScalar(bulge.dot(aim))).normalize().negate();
  const T = base.clone().addScaledVector(aim, chainOf(Lt, flex, dip).r);
  const s = solveFinger(base, T, V().crossVectors(aim, pad), pad, Lt, dip, flex + 0.5);
  if (!h.mirror) {
    // 뿌리→끝마디 관절을 축으로 가운데 관절만 돌리면 마디 길이와 넥을 받치는 엄지 끝이 유지된다.
    const axis = s.pts[2].clone().sub(base).normalize();
    const upper = s.pts[1].clone().sub(base);
    const restUpper = tp[1].clone().sub(base);
    const arm = upper.clone().addScaledVector(axis, -upper.dot(axis)).normalize();
    const restArm = restUpper.clone().addScaledVector(axis, -restUpper.dot(axis)).normalize();
    const roll = Math.atan2(axis.dot(V().crossVectors(arm, restArm)), arm.dot(restArm));
    s.pts[1].copy(upper.applyAxisAngle(axis, roll * 0.3).add(base));
    s.dirs[0] = s.pts[1].clone().sub(base).normalize();
    s.dirs[1] = s.pts[2].clone().sub(s.pts[1]).normalize();
  }
  for (let k = 0; k < 4; k++) {
    const j = Math.min(k, 2);
    // 왼손 엄지의 뿌리와 첫 마디에는 쉬는 자세에서 필요한 방향 회전만 적용한다.
    const useRest = !h.mirror && k < 2;
    const reference = useRest ? tp : tq;
    const swing = new THREE.Quaternion()
      .setFromUnitVectors(reference[j + 1].clone().sub(reference[j]).normalize(), s.dirs[j]);
    const b = h.bones[tn[k]];
    b.position.copy(s.pts[k]);
    b.quaternion.copy(swing);
    if (!useRest) b.quaternion.multiply(turn);
    b.quaternion.multiply(Rq).multiply(rest[tn[k]].q);
  }
}

// 손가락 뿌리 줄의 높이·깊이, 손 기울기(fz: 관객 쪽, tilt: 관객이 볼 때 손목→손가락 뿌리가 머리 쪽으로 기우는 각, 라디안),
// 굽힘 한계, 쉬는 손가락이 향하는 자리(줄 위, 검지→새끼로 갈수록 idleStepY만큼 아래·idleStepZ만큼 위)와
// 쉬는 손가락 가운데 마디 굽힘(idleCurl, 검지→새끼로 갈수록 idleCurlStep씩 더 굽힘: 라디안, 손끝이 줄 위 idleMaxZ보다 솟으면 더 굽힘),
// 엄지 마디 굽힘(thumbFlex: 가운데 마디, thumbDip: 끝 마디는 그 몇 배)
const tune = {
  mcpY: -0.038, mcpZ: -0.016, fz: 1.2, tilt: 15 * Math.PI / 180, curlMax: 2.1, dip: 0.75,
  idleY: 0.001, idleZ: 0.005, idleStepY: 0.007, idleStepZ: 0.005, idleCurl: 1.2, idleCurlStep: 0.06, idleCurlGap: 0.03, idleMaxZ: 0.014,
  thumbFlex: 0.42, thumbDip: 0.8,
};
const HAND_A = V(1, 0, 0);
const BOARD_NORMAL = V(0, 0, 1);
const DEG = Math.PI / 180;
// angles는 지판 평면, 앞뒤, 손가락 축 순서로 돌리는 각도(도)다.
// anchor·tips·thumb은 기본 위치에서의 x, y, z 보정(mm)이고 spread는 손가락별 굽힘 방향(도)이다.
// tips와 spread의 순서는 검지, 중지, 약지, 새끼다.
const LEFT_GRIPS = {
  C: { angles: [0.2, -4.3, -0.3], anchor: [-0.2, -1.3, -0.3],
    tips: [[-0.4, 0, 0.2], [0, -0.3, 0], [0, 0, 3.3], [-0.4, 0.2, 0]], thumb: [0.2, 0.2, 2], spread: [-0.2, 0.1, -0.3, 0] },
  Am: { angles: [-2.5, 0.1, 0.5], anchor: [0, -1.5, -3.8],
    tips: [[-0.2, 0, 0.1], [-0.3, 0.5, 2.2], [0.2, -0.1, 0.2], [0.2, -0.4, 0]], thumb: [-0.5, -0.3, 1.5], spread: [0.2, 1.3, 0, -1.9] },
  F: { angles: [-3, 0.6, 3.8], anchor: [0, -4.2, -2.1],
    tips: [[0.1, 0.3, 0.8], [0, 1.1, 1.8], [0, 0.1, -0.2], [0, 0, 0.1]], thumb: [-0.1, -0.3, 1.7], spread: [0.4, 0.1, -0.1, 0.2] },
  G7: { angles: [6.7, -1.1, 6.7], anchor: [0, -2.6, -6.3],
    tips: [[4.3, 0, 0.4], [3.2, 0.5, 2.8], [-3.2, 0.3, 2.3], [-0.8, 0.4, 0.6]], thumb: [0, -2.4, 0.3], spread: [10.6, 10.2, -17.4, 4.7] },
  G: { angles: [4, 0.6, 2.9], anchor: [-0.3, 0.7, -10.4],
    tips: [[9.9, 0, 0.1], [-0.7, 0.3, 3.3], [-0.1, 0, 1.6], [0, 0.1, 0.2]], thumb: [0.6, -1.4, 0.1], spread: [15.2, 0.6, -0.1, 0.7] },
  Em: { angles: [3.9, 0, 3.7], anchor: [-0.4, -0.1, -9.4],
    tips: [[0, 0, 0.2], [0.1, 0, 3.3], [0.1, 0.2, 1.1], [-0.5, 0, -0.1]], thumb: [0, -0.5, 1.1], spread: [-0.7, 0.1, 0, 0.1] },
  Dm: { angles: [-0.6, -0.7, 3.6], anchor: [-0.2, -1.7, -4],
    tips: [[4.3, -0.1, 0.8], [9.4, -0.1, 2.5], [-3.2, 0, 1.8], [-0.4, 0.1, 0.1]], thumb: [0.2, -1.3, 1.3], spread: [9.5, -0.8, -17.6, 0.1] },
  D: { angles: [3.1, -5.4, -4.4], anchor: [2.6, -8.3, 3.2],
    tips: [[10.7, -0.6, -0.4], [-1.9, 0.4, 5.1], [-3.2, -3.5, 2.1], [-0.1, -0.4, 0.2]], thumb: [4.8, -4.4, 2.7], spread: [29.9, 22.9, -39.3, 0.9] },
  A: { angles: [-1.6, 1.1, -0.1], anchor: [-0.2, -2.6, -3.8],
    tips: [[0, 0, 0.3], [0.6, 0.6, 2.1], [0, 0, 0.1], [0, 0, 0.1]], thumb: [0.2, -1.4, 0.8], spread: [0.1, -0.1, -0.1, 0.2] },
  A7: { angles: [0.1, -2.5, 1.5], anchor: [0, -2.7, -0.6],
    tips: [[0.1, 0, 0.7], [0, 0, 0.1], [0, 0, -0.1], [0.1, -0.2, 0]], thumb: [0, -0.4, 1.6], spread: [0.2, 0.1, -0.2, 0] },
  C7: { angles: [-0.4, -0.4, 0.6], anchor: [0.4, -0.4, -5.4],
    tips: [[-0.3, 0.3, 0.9], [0, 0, 0.3], [-0.1, 0.4, 0], [-0.1, -0.2, 0.5]], thumb: [-0.3, -1, 0.9], spread: [0.5, -1, -0.4, 0] },
  E7: { angles: [-6.2, 1.9, 4.3], anchor: [1.4, -6.4, -3],
    tips: [[0, -0.8, 0], [3.9, 0.6, 2.6], [-3.2, 2.3, 1.9], [-0.1, 0.1, -0.4]], thumb: [1.7, -4.5, 0.5], spread: [2.2, 11, -24.9, -0.3] },
  Em7: { angles: [4, 0.6, 2.9], anchor: [0, -1, -6],
    tips: [[8, 0, 1.8], [0, 0.3, 3.3], [0, 0, 0.5], [0, 0, 0.5]], thumb: [0.6, -1.4, 0.1], spread: [12, 0, 0, 0] },
  Cmaj7: { angles: [-0.4, -0.4, 0.6], anchor: [0.4, -1.5, -5.4],
    tips: [[-0.3, 0.3, 2.1], [0, 0, 0.3], [0, 0.4, 0], [0, -0.2, 0.5]], thumb: [-0.3, -1, 0.9], spread: [0.5, -1, 0, 0] },
  // D7은 네 손가락을 각각 쓰므로 약지와 새끼손가락의 굽힘 방향을 벌린다.
  D7: { angles: [3.1, -5.4, -4.4], anchor: [2.6, -8.3, 3.2],
    tips: [[10.7, -0.6, 0.5], [-1.9, 0.4, 5.1], [-3.2, -3.5, 2.5], [0, 0, 3.2]], thumb: [4.8, -4.4, 2.7], spread: [29.9, 22.9, -25, -40] },
  Fmaj7: { angles: [0, 0, 2], anchor: [0, -2, -7],
    tips: [[0, 0, 2.2], [0, 0, 2.5], [0, 0, 3], [0, 0, 3]], thumb: [0, 0, 2], spread: [0, 0, 0, 0] },
  Esus4: { angles: [-0.6, -0.7, 3.6], anchor: [-0.2, -1.7, -4],
    tips: [[4.3, -0.1, 0.8], [5.5, 0.2, 2.7], [-5.8, -0.1, 2.1], [-5, -5, 3]], thumb: [0.2, -1.3, 1.3], spread: [9.5, 13, -17.6, 12] },
  Gm7: { angles: [-12, 23, 0] },
  Gmaj7: { angles: [-10, 22, 8] },
  Cm: { angles: [-10, 22, 8] },
  Bm7: { angles: [-10, 20, 8] },
  Bb: { angles: [-35, 10, 20], spread: [0, -8, -6, 0] },
  Bm: { angles: [-12, 17, 0], spread: [0, 0, -6, 0], middleRestX: -0.10 },
  B: { angles: [-35, 10, 20], spread: [0, -8, -6, 0] },
};
function leftRotation(yaw = 0, pitch = 0, roll = 0) {
  const f = V(Math.tan(tune.tilt), 1, tune.fz)
    .applyAxisAngle(HAND_A, pitch * DEG).applyAxisAngle(BOARD_NORMAL, yaw * DEG).normalize();
  const a = HAND_A.clone().applyAxisAngle(BOARD_NORMAL, yaw * DEG).applyAxisAngle(f, roll * DEG);
  return new THREE.Quaternion().setFromRotationMatrix(basis(f, a));
}
function poseHand({ anchor, rotation, tips, thumb, spread, barreIndex, thumbFlex = tune.thumbFlex }) {
  poseHandGeneric(hand, anchor, V(1, 0, 0).applyQuaternion(rotation), V(0, 1, 0).applyQuaternion(rotation),
    tips, thumb, { thumbFlex, thumbDip: tune.thumbDip, spread, barreIndex });
}

function barreTargets(chord) {
  const { fret, from } = chord.barre;
  const grip = LEFT_GRIPS[chord.id];
  const rotation = leftRotation(...grip.angles);
  const spread = (grip.spread ?? [0, 0, 0, 0]).map((d) => d * DEG);
  const x = pressX(fret), z = stringZ(x);
  const lengths = hand.segLen[0];
  // 검지 끝과 두 마디를 줄 위에 펴고, 지판 밖의 첫 마디만 아래쪽 손바닥에서 올라온다.
  // 세 마디 길이는 손 모형에서 읽은 값을 유지한다.
  const tip = V(x, stringY(from, x) + (from ? -0.0007 : 0.001), z + 0.0053);
  const points = [tip];
  const offsets = [[0.003, -0.029], [0, 0.0012], [0, 0.0018]];
  for (let k = 2; k >= 0; k--) {
    const [dx, dz] = offsets[k];
    const dy = Math.sqrt(lengths[k] ** 2 - dx ** 2 - dz ** 2);
    points.unshift(points[0].clone().add(V(dx, -dy, dz)));
  }
  const dirs = lengths.map((_, k) => points[k + 1].clone().sub(points[k]).normalize());
  const barreIndex = { dirs, backs: dirs.map(() => BOARD_NORMAL) };
  const knuckles = hand.knuckles.map((p) => p.clone().applyQuaternion(rotation));
  const anchor = points[0].clone().sub(knuckles[0]);
  const tips = [tip, null, null, null];
  chord.fingers.forEach((fg, si) => {
    if (fg < 2) return;
    const x = pressX(chord.frets[si]);
    tips[fg - 1] = V(x, stringY(si, x) - 0.001, stringZ(x) + (fg === 3 ? 0.0077 : 0.0085));
  });
  for (let i = 1; i < tips.length; i++) {
    if (tips[i]) continue;
    // 약지가 4번 줄로 가는 Bm에서 쉬는 중지는 약지와 간격을 둔다.
    const rest = V(i === 1 ? grip.middleRestX ?? -0.29 : -0.29, 0.73, 0.62).normalize();
    const reach = chainOf(hand.segLen[i], 1.35 + i * 0.12, tune.dip).r;
    tips[i] = anchor.clone().add(knuckles[i]).addScaledVector(rest, reach);
  }
  const thumb = V(x + 0.004, -0.005, NECK_BACK - 0.0081);
  const thumbRest = ['metacarpal', 'phalanx-proximal', 'phalanx-distal', 'tip'].map((ph) => hand.rest[`thumb-${ph}`].p);
  const thumbBase = thumbRest[0].clone().sub(hand.mid).applyMatrix4(hand.B0.clone().transpose()).applyQuaternion(rotation).add(anchor);
  const thumbLengths = thumbRest.slice(1).map((p, i) => p.distanceTo(thumbRest[i]));
  const thumbFlex = Math.max(0.15, flexForDistance(thumbLengths, thumb.distanceTo(thumbBase), tune.thumbDip, 1.6));
  return { chordId: chord.id, anchor, rotation, tips, thumb, spread, barreIndex, thumbFlex };
}

// 코드 → 목표 자세
function targetsFor(chord) {
  if (chord.barre) return barreTargets(chord);
  const tips = [null, null, null, null];
  const pressed = [];
  chord.fingers.forEach((fg, si) => {
    if (!fg) return;
    const f = chord.frets[si];
    const x = pressX(f);
    tips[fg - 1] = V(x, stringY(si, x) - 0.0010, stringZ(x) + 0.0062);
    pressed.push({ fg, x, f });
  });
  // 기본 손 방향에서, 누르는 손가락이 자기 뿌리 위에 오도록 손 위치를 잡는다.
  const rotation = leftRotation();
  const off = hand.knuckles.map((p) => p.clone().applyQuaternion(rotation));
  const slot = (fg) => off[fg - 1].x;
  let anchorX;
  if (pressed.length) anchorX = pressed.reduce((s, p) => s + (p.x - slot(p.fg)), 0) / pressed.length;
  else anchorX = pressX(1) - slot(1);
  // 한 손가락이 한 프렛을 맡음: 안 누르는 손가락은 자기 프렛 위 줄 쪽을 향해 둥글게 대기.
  // 검지→새끼로 갈수록 계단처럼 조금씩 더 웅크림: 정해 둔 굽힘(idleCurl + i·idleCurlStep)으로 닿는 거리만큼만 뻗음
  // (그 거리가 곧 IK 답이라 손끝이 늘 목표에 정확히 닿음)
  const base = pressed.length ? Math.max(1, Math.min(...pressed.map((p) => p.f - (p.fg - 1)))) : 1;
  let prevCurl = -Infinity;
  for (let i = 0; i < 4; i++) {
    if (tips[i]) continue;
    const x = 0.5 * pressX(base + i) + 0.5 * (anchorX + slot(i + 1));
    const aimAt = V(x, tune.idleY - i * tune.idleStepY, stringZ(x) + tune.idleZ + i * tune.idleStepZ);
    if (!tune.idleCurl) { tips[i] = aimAt; continue; } // 0이면 예전처럼 그 자리에 바로 둠
    const root = V(anchorX, tune.mcpY, tune.mcpZ).add(off[i]);
    const dir = aimAt.sub(root).normalize();
    const L = hand.segLen[i];
    // 굽힘 = 정해 둔 값, 앞 쉬는 손가락보다 idleCurlGap 이상 더, 줄 위 idleMaxZ보다 높이 솟지 않을 만큼 중 가장 큰 것
    let t2 = Math.max(tune.idleCurl + i * tune.idleCurlStep, prevCurl + tune.idleCurlGap);
    if (tune.idleMaxZ && dir.z > 0) {
      const capR = (stringZ(x) + tune.idleMaxZ - root.z) / dir.z;
      if (chainOf(L, t2, tune.dip).r > capR) {
        let lo = t2, hi = tune.curlMax;
        for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (chainOf(L, m, tune.dip).r > capR) lo = m; else hi = m; }
        t2 = hi;
      }
    }
    prevCurl = t2;
    tips[i] = root.clone().addScaledVector(dir, chainOf(L, t2, tune.dip).r);
  }
  const thumb = V(anchorX + slot(2) * 0.4 + 0.008, 0.002, NECK_BACK - 0.012);
  const anchor = V(anchorX, tune.mcpY, tune.mcpZ);
  const grip = LEFT_GRIPS[chord.id];
  const spread = (grip?.spread ?? [0, 0, 0, 0]).map((d) => d * DEG);
  if (grip) {
    rotation.copy(leftRotation(...grip.angles));
    anchor.add(V(...grip.anchor).multiplyScalar(0.001));
    tips.forEach((p, i) => p.add(V(...grip.tips[i]).multiplyScalar(0.001)));
    thumb.add(V(...grip.thumb).multiplyScalar(0.001));
  }
  return { chordId: chord.id, anchor, rotation, tips, thumb, spread };
}

// ── 오른손(치기) ────────────────────────────────────────────
// 치는 자리: 손끝의 두께까지 감안해 지판 끝에서 몸통 쪽으로 여유를 둔다.
// 손은 박마다 쉬지 않고 위아래로 흔들고,
// 치는 칸에서만 검지 손톱이 줄을 스침. 헛치기 칸은 줄에서 띄워 그냥 지나감.
const STRUM_X = -0.234;
const RH = { amp: 0.032, airZ: 0.018, restY: 0.024, restLift: 0.010, wristPitch: 0.28, thumbFlex: 0.36, thumbDip: 0.65 };
const FRONT_AXIS = V(0, 0, 1);
// MCP(뿌리)·PIP(가운데) 굽힘. 끝마디는 가운데 마디에 비례해 더 굽힌다.
const RIGHT_FLEX = [[0.16, 0.62], [0.05, 0.73], [0.02, 0.85], [-0.04, 1.00]];
const strokes = []; // 예약된 칸 {t, down, hit} (소리 시계 기준 시각)
const rs = { y: RH.restY, lift: RH.restLift, turn: 0 };
// dur: 이 칸 길이(초), nextHit: 다음 칸에서 줄을 치는지. 다음 칸이 아직 예약 전이어도 손이 끊기지 않게 함께 받음
export function strumSlot(t, down, hit, dur, nextHit = hit, preview = false) {
  if (rhand.ready) { strokes.push({ t, down, hit, dur, nextHit, preview }); wake(); }
}
export function strumStop() { strokes.length = 0; }
const audioNow = () => (ctx ? ctx.currentTime : 0);
function rightTarget(now) {
  while (strokes.length > 1 && strokes[1].t <= now) strokes.shift();
  const a = strokes[0];
  if (!a || now < a.t) return null;
  const end = strokes[1] ? strokes[1].t : a.t + (a.dur || 0);
  if (now >= end || end - a.t > 1.5) { if (!strokes[1]) strokes.shift(); return null; }
  const b = strokes[1] || { hit: a.nextHit };
  const u = (now - a.t) / (end - a.t);
  // a.t 에 줄 한가운데를 지나고, 내려치기면 아래로 갔다가 b.t 에 다시 한가운데로 올라옴
  const dir = a.down ? -1 : 1;
  const y = dir * RH.amp * Math.sin(Math.PI * u);
  const turn = dir * Math.cos(Math.PI * u);
  const la = a.hit ? 0 : RH.airZ, lb = b.hit ? 0 : RH.airZ;
  const k = Math.min(1, Math.max(0, (u - 0.25) / 0.5));
  return { y, turn, lift: la + (lb - la) * k * k * (3 - 2 * k) };
}
function poseRight(dt, now = audioNow()) {
  const tgt = rightTarget(now);
  const goal = tgt || { y: RH.restY, lift: RH.restLift, turn: 0 };
  const k = 1 - Math.exp(-dt * (tgt ? 40 : 6));
  rs.y += (goal.y - rs.y) * k;
  rs.lift += (goal.lift - rs.lift) * k;
  rs.turn += (goal.turn - rs.turn) * k;
  // 쉬는 자리에 다 왔는지(더 그려도 화면이 달라지지 않음)
  rs.rest = !tgt && Math.abs(goal.y - rs.y) < 1e-5 && Math.abs(goal.lift - rs.lift) < 1e-5 && Math.abs(rs.turn) < 1e-3;
  // 전완은 몸통 위쪽에서 들어오고, 손목은 줄 높이 가까이에서 부채꼴로 회전한다.
  const sweep = rs.y / RH.amp;
  const F = V(0.64, -0.76, 0.10).normalize().applyAxisAngle(FRONT_AXIS, 0.23 * sweep);
  const A = V().crossVectors(FRONT_AXIS, F).normalize().applyAxisAngle(F, -0.15 + 0.06 * rs.turn);
  const palm = V().crossVectors(A, F); // 거울 손이라 손바닥 = -(F×A): 줄 쪽
  const offsets = rhand.knuckles.map((root, i) => {
    const [mcp, pip] = RIGHT_FLEX[i];
    const { r, beta } = chainOf(rhand.segLen[i], pip, tune.dip);
    return F.clone().multiplyScalar(root.x + r * Math.cos(mcp + beta))
      .addScaledVector(A, root.y).addScaledVector(palm, root.z + r * Math.sin(mcp + beta));
  });
  // 손끝은 부드러운 호로 네 줄을 지나고, 헛치기 때는 같은 호를 앞쪽으로 띄운다.
  const x = STRUM_X + 0.006 * sweep - 0.004 * sweep * sweep;
  const index = V(x, rs.y, stringZ(x) + 0.0049 + rs.lift);
  const anchor = index.clone().sub(offsets[0]);
  const tips = offsets.map((offset) => offset.add(anchor));
  const thumb = anchor.clone().addScaledVector(F, 0.025).addScaledVector(A, 0.052).addScaledVector(palm, 0.016);
  poseHandGeneric(rhand, anchor, F, A, tips, thumb, RH);
}

// ── 애니메이션 ──────────────────────────────────────────────
let cur = null, from = null, to = null, t0 = 0;
let DUR = 450;
let posed = true; // 왼손이 목표 자세에 다 왔는지
function goTo(chord, dur = 450) {
  DUR = dur;
  to = targetsFor(chord);
  from = cur ? clonePose(cur) : clonePose(to);
  t0 = performance.now();
  posed = false;
  showMarkers(chord);
}
function clonePose(p) {
  return { chordId: p.chordId, anchor: p.anchor.clone(), rotation: p.rotation.clone(), tips: p.tips.map((v) => v.clone()),
    thumb: p.thumb.clone(), spread: p.spread.slice(), barreIndex: p.barreIndex, thumbFlex: p.thumbFlex };
}
function indexFor(p) {
  if (p.barreIndex) return p.barreIndex;
  const root = hand.knuckles[0].clone().applyQuaternion(p.rotation).add(p.anchor);
  const side = V(0, 1, 0).applyQuaternion(p.rotation);
  const palm = V(0, 0, 1).applyQuaternion(p.rotation);
  return solveFinger(root, p.tips[0], side, palm, hand.segLen[0], tune.dip, tune.curlMax, p.spread[0]);
}
function lerpPose(a, b, t) {
  if (t >= 1) return b;
  const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const arc = Math.sin(Math.PI * t);
  const lift = arc * 0.016;
  const tips = a.tips.map((v, i) => {
    const height = v.distanceToSquared(b.tips[i]) > 0.0005 ** 2 ? lift : 0;
    return v.clone().lerp(b.tips[i], e).add(V(0, 0, height));
  });
  // G와 D 사이에서 중지와 약지가 가까워질 때 서로 다른 높이로 지나간다.
  if ((a.chordId === 'G' && b.chordId === 'D') || (a.chordId === 'D' && b.chordId === 'G')) {
    tips[1].z += 0.007 * arc * arc;
    tips[2].z -= 0.006 * arc * arc;
  }
  const anchor = a.anchor.clone().lerp(b.anchor, e);
  let barreIndex;
  if (a.barreIndex || b.barreIndex) {
    const first = indexFor(a), last = indexFor(b);
    const blend = (key) => first[key].map((v, i) => v.clone().lerp(last[key][i], e).normalize());
    barreIndex = { dirs: blend('dirs'), backs: blend('backs') };
    // 편 검지가 줄에 닿은 채 옆 프렛으로 끌리지 않도록 손 전체를 잠깐 들어 옮긴다.
    anchor.z += lift;
  } else if (a.chordId === 'Esus4' || b.chordId === 'Esus4') {
    // 4프렛 쪽으로 길게 옮길 때 지판 가장자리와 손가락의 간격을 확보한다.
    anchor.z += lift * 0.25;
  }
  return {
    chordId: b.chordId,
    anchor,
    rotation: a.rotation.clone().slerp(b.rotation, e),
    tips,
    thumb: a.thumb.clone().lerp(b.thumb, e),
    spread: a.spread.map((v, i) => v + (b.spread[i] - v) * e),
    barreIndex,
    thumbFlex: THREE.MathUtils.lerp(a.thumbFlex ?? tune.thumbFlex, b.thumbFlex ?? tune.thumbFlex, e),
  };
}
function showMarkers(chord) {
  markers.forEach((m) => { m.o.visible = false; });
  let k = 0;
  chord.fingers.forEach((fg, si) => {
    openMarks[si].visible = chord.frets[si] === 0;
    if (!fg) return;
    const fret = chord.frets[si];
    const isBarre = fg === 1 && chord.barre && si >= chord.barre.from && si <= chord.barre.to;
    const x = isBarre ? pressX(fret) : to?.tips[fg - 1].x ?? pressX(fret);
    const m = markers[k++];
    m.el.textContent = fg;
    m.el.style.background = FINGER_COLORS[fg];
    m.el.title = `${FINGER_NAMES[fg]} · ${STRINGS[si].no}번 줄 ${chord.frets[si]}프렛`;
    m.o.position.set(x, stringY(si, x), stringZ(x) + 0.001);
    m.o.visible = markersOn;
  });
  wake();
}
let markersOn = true;
export function setMarkers(on) { markersOn = on; if (renderer && currentChord) showMarkers(currentChord); }

// ── 시점 ────────────────────────────────────────────────────
const VIEWS = {
  front:  { pos: [-0.02, -0.02, 0.36], look: [-0.03, 0, 0] },
  player: { pos: [-0.06, 0.24, 0.13], look: [-0.03, 0, 0], up: [0, 0, 1] },
  close:  { pos: [-0.13, 0.07, 0.16], look: [-0.035, -0.01, 0] },
  both:   { pos: [-0.10, -0.05, 0.62], look: [-0.12, 0, 0], fixed: true }, // 두 손이 다 보이게
};
let viewAnim = null;
if (controls) controls.onInteract = () => { viewAnim = null; };
function lookQuat(pos, look, up) {
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(pos, look, up));
}
export function setView(name) {
  const v = VIEWS[name];
  if (!controls || !v) return;
  const ax = v.fixed ? v.look[0] : cur ? cur.anchor.x + 0.005 : -0.03;
  const look = V(...v.look).setX(ax);
  const pos = V(...v.pos).setX(ax + (v.pos[0] - v.look[0]));
  const u1 = V(...(v.up || [0, 1, 0])).normalize();
  controls.stop();
  viewAnim = {
    q0: lookQuat(camera.position, controls.target, camera.up),
    q1: lookQuat(pos, look, u1),
    d0: camera.position.distanceTo(controls.target),
    d1: pos.distanceTo(look),
    l0: controls.target.clone(),
    l1: look,
    t0: performance.now(),
  };
  wake();
}

// ── 크기·반복 ──────────────────────────────────────────────
function wake(shadows = false) {
  if (shadows) castDirty = true;
  if (!started || !onScreen || raf) return;
  clearTimeout(sharpTimer);
  raf = requestAnimationFrame(frame);
}
function setRatio(next) {
  if (next === ratio) return;
  ratio = next;
  renderer.setPixelRatio(ratio);
}
function draw() {
  renderer.shadowMap.needsUpdate = castDirty;
  castDirty = false;
  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
}
// 멈춘 뒤 원래 선명도로 한 번
function sharpen() {
  if (raf || !onScreen || ratio === FULL) return;
  setRatio(FULL);
  draw();
}
// 이어서 그린 장면(24장 또는 1.2초)의 평균이 1초 28장보다 느리면 한 단계 낮춘다. 쉬었다 그린 첫 장은 빼고 잰다
function gauge(gap) {
  if (gap > 1500 || level >= RATIOS.length - 1) return;
  slowSum += gap;
  if (++slowCount < 24 && (slowSum < 1200 || slowCount < 6)) return;
  if ( slowSum / slowCount > 36) level++;
  slowSum = slowCount = 0;
}
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  labelRenderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if (started && onScreen) { castDirty = true; draw(); } // 크기를 바꾸면 화면이 지워지므로 바로 다시 그림
  wake();
}
if (renderer) {
  renderer.shadowMap.autoUpdate = false;
  new ResizeObserver(resize).observe(stage);
  // 다른 탭(곡·영상)을 보거나 아래로 내려 손 모형이 안 보이면 그리지 않는다
  new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
    if (onScreen) wake(true);
  }).observe(stage);
  renderer.domElement.addEventListener('webglcontextrestored', () => wake(true));
}

function frame(now) {
  raf = 0;
  if (!onScreen) { lastNow = 0; return; }
  const gap = lastNow ? now - lastNow : 0;
  const dt = Math.min(0.2, gap / 1000);
  if (gap && drawn > 8) gauge(gap); // 처음 몇 장은 준비 때문에 느리니 재지 않음
  let moving = ALWAYS;
  if (viewAnim) {
    let t = Math.max(0, Math.min(1, (now - viewAnim.t0) / 600));
    const e = 1 - Math.pow(1 - t, 3);
    const q = viewAnim.q0.clone().slerp(viewAnim.q1, e);
    const d = viewAnim.d0 + (viewAnim.d1 - viewAnim.d0) * e;
    controls.target.lerpVectors(viewAnim.l0, viewAnim.l1, e);
    camera.position.copy(controls.target).add(V(0, 0, d).applyQuaternion(q));
    camera.up.copy(V(0, 1, 0).applyQuaternion(q)).normalize();
    camera.lookAt(controls.target);
    if (t >= 1) viewAnim = null;
    moving = true;
  } else if (controls.update(Math.min(0.2, gap / 1000) || 1 / 60)) {
    moving = true;
  }
  if (hand.ready && to && (!posed || ALWAYS)) {
    const t = Math.max(0, Math.min(1, (now - t0) / DUR));
    cur = lerpPose(from, to, t);
    poseHand(cur);
    posed = t >= 1;
    castDirty = moving = true;
  }
  if (rhand.ready && (strokes.length || !rs.rest)) {
    poseRight(dt);
    castDirty = moving = true;
  }
  setRatio(moving ? RATIOS[level] : ratio);
  draw();
  drawn++;
  if (moving) {
    lastNow = now;
    raf = requestAnimationFrame(frame);
  } else {
    lastNow = 0;
    sharpTimer = setTimeout(sharpen, 160);
  }
}

// ── 소리(줄을 튕긴 소리를 계산으로 합성) ──────────────────────
let ctx = null;
export function audio() {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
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
let practiceBus = null, previewBus = null;
const practiceRinging = [null, null, null, null];
const previewRinging = [null, null, null, null];
const previewSources = new Set();
function createAudioBus() {
  const gain = ctx.createGain();
  gain.connect(ctx.destination);
  return gain;
}
function practiceOutput() {
  return practiceBus ??= createAudioBus();
}
export function silencePractice() {
  if (!practiceBus) return;
  const b = practiceBus;
  practiceBus = null;
  b.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
  setTimeout(() => b.disconnect(), 400);
  practiceRinging.fill(null);
}
export function silencePreview() {
  if (previewBus) {
    previewBus.gain.setValueAtTime(0, ctx.currentTime);
    previewBus.disconnect();
    previewBus = null;
  }
  for (const source of previewSources) source.stop();
  previewSources.clear();
  previewRinging.fill(null);
  for (let i = strokes.length - 1; i >= 0; i--) {
    if (strokes[i].preview) strokes.splice(i, 1);
  }
}
export function warmChords(chords) { audio(); chords.forEach((c) => c.frets.forEach((f, si) => pluckBuffer(STRINGS[si].midi + f))); }
function pluck(midi, when, gain, si, isPractice = false) {
  const src = ctx.createBufferSource();
  src.buffer = pluckBuffer(midi);
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, when);
  g.gain.exponentialRampToValueAtTime(0.001, when + 2.1);
  const damp = ctx.createGain();
  const bus = isPractice ? practiceOutput() : (previewBus ??= createAudioBus());
  const ringing = isPractice ? practiceRinging : previewRinging;
  src.connect(g).connect(damp).connect(bus);
  if (!isPractice) previewSources.add(src);
  src.onended = () => {
    damp.disconnect();
    if (ringing[si] === damp) ringing[si] = null;
    if (!isPractice) previewSources.delete(src);
  };
  src.start(when);
  src.stop(when + 2.2);
  const old = ringing[si];
  if (old) old.gain.setTargetAtTime(0, when, 0.012);
  ringing[si] = damp;
}
export function strum(chord, { lowG = false, animate = true } = {}) {
  audio();
  const resumed = ctx.state === 'running' ? Promise.resolve() : ctx.resume();
  silencePreview();
  const now = ctx.currentTime + 0.03;
  const hit = now + 0.2; // 오른손이 위에서 내려와 줄에 닿는 때
  if (animate && (!strokes.length || strokes[strokes.length - 1].t < ctx.currentTime)) {
    strumStop();
    strumSlot(now - 0.2, false, false, 0.2 + hit - now, true, true);
    strumSlot(hit, true, true, 0.4, false, true);
    strumSlot(hit + 0.4, false, false, 0.4, false, true);
  }
  chord.frets.forEach((f, si) => pluck(STRINGS[si].midi + f - (lowG && si === 0 ? 12 : 0), hit + si * 0.045, 0.45, si));
  return resumed;
}
// 박자 연습용: 정해진 시각에 내려치기(down: 4번 줄→1번 줄) / 올려치기(1번 줄→4번 줄)
export function strumAt(chord, when, dir = 'down', accent = false) {
  audio();
  const order = dir === 'up' ? [3, 2, 1, 0] : [0, 1, 2, 3];
  const gap = dir === 'up' ? 0.018 : 0.022;
  const gain = (dir === 'up' ? 0.26 : 0.36) * (accent ? 1.25 : 1);
  order.forEach((si, k) => pluck(STRINGS[si].midi + chord.frets[si], when + k * gap, gain, si, true));
}
// 헛치기 '스윽' 소리: 손이 줄 위를 스치듯 지나가는 작은 바람 소리
let noiseBuf = null;
export function brushAt(when, down = true) {
  audio();
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.12), ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = noiseBuf;
  f.type = 'bandpass'; f.frequency.value = down ? 2400 : 3200; f.Q.value = 0.8;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(0.05, when + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, when + 0.1);
  src.connect(f).connect(g).connect(practiceOutput());
  src.onended = () => g.disconnect();
  src.start(when); src.stop(when + 0.12);
}
// 메트로놈 '똑' 소리
export function clickAt(when, accent = false) {
  audio();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.value = accent ? 1760 : 1180;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(accent ? 0.35 : 0.22, when + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
  o.connect(g).connect(practiceOutput());
  o.onended = () => g.disconnect();
  o.start(when); o.stop(when + 0.06);
}
export function pluckString(si, fret) {
  audio();
  const resumed = ctx.state === 'running' ? Promise.resolve() : ctx.resume();
  pluck(STRINGS[si].midi + fret, ctx.currentTime + 0.02, 0.6, si);
  return resumed;
}

// ── 시작 ────────────────────────────────────────────────────
let currentChord = null;
export function setChord(chord, dur) { currentChord = chord; if (hand.ready) goTo(chord, dur); }
export const ready = (async () => {
  if (!renderer) return;
  resize();
  const v = VIEWS.front;
  camera.position.set(...v.pos); controls.target.set(...v.look);
  await Promise.all([loadUke(), loadHand(), loadRightHand(), ...woodReady]);
  if (currentChord) goTo(currentChord);
  // 셰이더를 뒤에서 미리 준비한다(첫 장면에서 화면이 얼지 않게). 안 되거나 오래 걸리면 그냥 그림
  try {
    await Promise.race([renderer.compileAsync(scene, camera), new Promise((r) => setTimeout(r, 5000))]);
  } catch { /* 그릴 때 준비함 */ }
  started = true;
  if (currentChord) goTo(currentChord);
  setView('front');
  wake(true);
})();
// 개발용: 모든 코드에서 누르는 손가락 끝이 목표에서 얼마나 떨어지는지(mm)
function checkAll() {
  if (!hand.ready) return {};
  const res = {};
  for (const c of CHORDS) {
    const t = targetsFor(c);
    poseHand(t);
    hand.root.updateMatrixWorld(true);
    res[c.name] = FINGERS.map((f, i) => {
      const p = new THREE.Vector3();
      hand.bones[`${f}-tip`].getWorldPosition(p);
      return Math.round(p.distanceTo(t.tips[i]) * 1000);
    }).join(' ');
  }
  return res;
}
export const debug = { Raycaster: THREE.Raycaster, DoubleSide: THREE.DoubleSide, checkAll, rhand, RH, strokes, poseRight, strumSlot, strumStop, goTo: (c) => goTo(c), wake, stats: () => ({ drawn, level, ratio, idle: !raf }), tune, hand, scene, camera, renderer, key, controls, targetsFor, poseHand, fretX, pressX, stringY };
