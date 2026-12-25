// 손 모형과 손 자세 계산. 왼손은 코드를 누르고, 오른손은 같은 모형을 거울에 비춰 줄을 친다.
// 자세 보정값(LEFT_GRIPS 등)은 코드마다 눈으로 맞춘 값이라 숫자를 바꾸면 손끝이 줄에서 떨어질 수 있다.
// 고친 뒤에는 화면을 ?dev로 열고 __stage.checkAll()로 손끝 오차(mm)를 확인한다.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import HAND_GLB from '../vendor/left-smooth.glb';
import { measureNails } from './nails.js';
import { STRUM_X, NECK_BACK, pressX, stringY, stringZ } from './size.js';

const FINGERS = ['index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'];
const PH = ['phalanx-proximal', 'phalanx-intermediate', 'phalanx-distal', 'tip'];
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

function basis(f, a) { // f: 손가락 방향, a: 새끼→검지 방향 → 정규 직교 기저
  const F = f.clone().normalize();
  const A = a.clone().sub(F.clone().multiplyScalar(a.dot(F))).normalize();
  const N = new THREE.Vector3().crossVectors(F, A);
  return new THREE.Matrix4().makeBasis(F, A, N);
}

export function createHands(scene, handMat) {
const hand = { ready: false };  // 왼손: 코드를 누름
const rhand = { ready: false }; // 오른손: 줄을 침. 같은 왼손 모형을 거울에 비춰(z 뒤집기) 만듦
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
  root.traverse((o) => { if (o.isSkinnedMesh) measureNails(o, bones, ySign); });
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
  Object.assign(h, { ready: true, holder, root, bones, rest, mid, B0, segLen, ySign, rolls, knuckles, mirror: !!mirror });
}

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
const RH = { amp: 0.032, airZ: 0.018, restY: 0.024, restLift: 0.010, wristPitch: 0.28, thumbFlex: 0.36, thumbDip: 0.65 };
const FRONT_AXIS = V(0, 0, 1);
// MCP(뿌리)·PIP(가운데) 굽힘. 끝마디는 가운데 마디에 비례해 더 굽힌다.
const RIGHT_FLEX = [[0.16, 0.62], [0.05, 0.73], [0.02, 0.85], [-0.04, 1.00]];
const strokes = []; // 예약된 칸 {t, down, hit} (소리 시계 기준 시각)
const rs = { y: RH.restY, lift: RH.restLift, turn: 0 };
// dur: 이 칸 길이(초), nextHit: 다음 칸에서 줄을 치는지. 다음 칸이 아직 예약 전이어도 손이 끊기지 않게 함께 받음
function strumSlot(t, down, hit, dur, nextHit = hit, preview = false) {
  if (rhand.ready) strokes.push({ t, down, hit, dur, nextHit, preview });
}
function strumStop() { strokes.length = 0; }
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
function poseRight(dt, now) {
  const tgt = rightTarget(now);
  const goal = tgt || { y: RH.restY, lift: RH.restLift, turn: 0 };
  const k = 1 - Math.exp(-dt * (tgt ? 40 : 6));
  rs.y += (goal.y - rs.y) * k;
  rs.lift += (goal.lift - rs.lift) * k;
  rs.turn += (goal.turn - rs.turn) * k;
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

  return {
    hand, rhand, RH, strokes, tune, targetsFor, clonePose, lerpPose, poseHand, poseRight, strumSlot, strumStop,
    load: () => Promise.all([loadHandInto(hand, false), loadHandInto(rhand, true)]),
  };
}
