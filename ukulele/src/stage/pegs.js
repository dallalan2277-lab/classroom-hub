// 줄감개. 손잡이를 몸통에서 떼어 내 실제로 돌리고, 어느 쪽으로 돌릴지 3D 화살표로 보여 준다.
//
// 방향을 정하는 셈은 tuner/turn.js에 있다.
import * as THREE from 'three';
import { PEGS } from './size.js';
import { knobFace, postTurn } from '../tuner/turn.js';

const KNOB_Z = -0.0211, KNOB_Y = 0.0282;          // 손잡이 축 높이, 기둥에서 손잡이 가운데까지
const INK = '#14202b';

export function createPegs(root, scene, colors) {
  const parts = [];     // 줄 순서(솔 도 미 라)
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // 도는 부분(손잡이와 축)의 삼각형만 골라 새 모형으로 만든다
  function split(geo, keepKnob) {
    const pos = geo.attributes.position, idx = geo.index.array, out = [];
    for (let i = 0; i < idx.length; i += 3) {
      const knob = Math.min(...[0, 1, 2].map((k) => Math.abs(pos.getY(idx[i + k])))) > 0.0109;
      if (knob === keepKnob) out.push(idx[i], idx[i + 1], idx[i + 2]);
    }
    const g = geo.clone(); g.setIndex(out);
    return g;
  }
  const metal = new THREE.MeshStandardMaterial({ color: '#e6e3dc', roughness: 0.22, metalness: 1 });
  PEGS.forEach((peg, si) => {
    const node = root.getObjectByName(`Tuner_${peg.node}`), post = root.getObjectByName(`Post_${peg.node}`);
    const body = node.isMesh ? node : node.children.find((c) => c.isMesh);
    const side = Math.sign(peg.y), geo = body.geometry;
    const knobGeo = split(geo, true); knobGeo.translate(0, 0, -KNOB_Z);
    body.geometry = split(geo, false);
    const mat = metal.clone(), spin = new THREE.Group(), hold = new THREE.Group(), mesh = new THREE.Mesh(knobGeo, mat);
    mesh.castShadow = true;
    spin.add(mesh); hold.add(spin); hold.position.set(node.position.x, node.position.y, KNOB_Z);
    scene.add(hold);
    // 줄이 기둥에 감긴 모습: 두 바퀴 반
    const turns = 2.6, pts = [];
    for (let k = 0; k <= 60; k++) { const a = k / 60 * turns * Math.PI * 2; pts.push(V(Math.cos(a) * 0.0030, Math.sin(a) * 0.0030, 0.0016 + 0.0024 * (k / 60))); }
    const wrap = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.00042, 5), new THREE.MeshStandardMaterial({ color: colors[si], roughness: 0.45 }));
    wrap.position.set(node.position.x, node.position.y, 0);
    scene.add(wrap);
    parts.push({ si, side, node, body, post, hold, spin, mat, wrap, x: node.position.x, y: node.position.y });
  });

  // 화살표. 옆 손잡이는 손잡이 둘레를 도는 띠(뒤로 돌아간 부분은 손잡이에 가려져 앞뒤가 바로 읽힌다),
  // 뒤 손잡이는 기둥 둘레 앞면에 놓인 납작한 고리.
  const ink = new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide });
  function curved(at, a0, a1, half, tip, mat = ink) {
    const n = 40, m = 12, p = [], ix = [], put = (a, w) => { p.push(...at(a, -w), ...at(a, w)); };
    for (let i = 0; i <= n; i++) put(a0 + (a1 - a0) * i / n, half);
    for (let i = 0; i <= m; i++) put(a1 + tip * i / m, half * 2.6 * (1 - i / m));
    for (let i = 0; i < n + m + 1; i++) { if (i === n) continue; const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
    return new THREE.Mesh(g, mat);
  }
  const R = 0.0118, RB = 0.0132;
  const around = curved((a, w) => [Math.sin(a) * R, w, Math.cos(a) * R], -1.75, 0.55, 0.0017, 0.72);          // 앞(+z)을 지나 머리 끝(+x) 쪽으로
  const flat = curved((a, w) => [Math.cos(a) * (RB + w), Math.sin(a) * (RB + w), 0], -2.3, 1.1, 0.0016, 0.55, new THREE.MeshBasicMaterial({ color: '#fff7e6', side: THREE.DoubleSide }));   // 앞에서 보아 시계 반대 방향
  const arrow = new THREE.Group(); arrow.add(around, flat); arrow.visible = false; scene.add(arrow);

  let type = 'side', job = null;
  function setType(t) {
    if (t === type) return; type = t;
    for (const p of parts) {
      const back = t === 'back';
      p.body.visible = !back;
      p.hold.rotation.set(back ? -p.side * Math.PI / 2 : 0, 0, 0);
      p.hold.position.set(p.x, p.y, back ? 0 : KNOB_Z);
    }
    aim(job);
  }
  // side: 손잡이 앞면이 가는 쪽, back: 앞에서 본 기둥이 도는 쪽
  const turnOf = (p, j) => (type === 'side' ? knobFace : postTurn)(p.side > 0, j.dir > 0, j.reversed);

  // si 줄의 줄감개를 dir(+1 조이기, -1 풀기, 0 가리키기만) 쪽으로. amount: 한 번에 도는 각도(라디안)
  function aim(j) {
    job = j && { ...j, t: 0 };
    parts.forEach((p) => {
      const on = !!j && p.si === j.si;
      p.mat.color.set(on ? colors[p.si] : '#e6e3dc'); p.mat.metalness = on ? 0.25 : 1; p.mat.roughness = on ? 0.35 : 0.22;
      p.spin.rotation.y = 0;
    });
    arrow.visible = !!(j && j.dir);
    if (!arrow.visible) return;
    const p = parts[j.si], s = turnOf(p, j);
    around.visible = type === 'side'; flat.visible = !around.visible;
    if (around.visible) { arrow.position.set(p.x, p.y + p.side * KNOB_Y, KNOB_Z); arrow.scale.set(s, 1, 1); } else { arrow.position.set(p.x, p.y, 0.0070); arrow.scale.set(1, s, 1); }
  }
  // 천천히 돌았다가 멈추고 되풀이. 세 번 보여 준 뒤에는 화살표만 남긴다
  const CYCLE = 1.9;
  function step(dt) {
    if (!job || !job.dir) return false;
    const p = parts[job.si], s = turnOf(p, job), amount = job.amount || 1.6;
    job.t += dt;
    const reps = job.reps ?? 4, k = Math.min(job.t / CYCLE, reps), u = k - Math.floor(k), e = Math.min(1, u / 0.62), ease = e * e * (3 - 2 * e);
    const a = k >= reps ? 0 : amount * ease;
    p.spin.rotation.y = s * a * (type === 'side' ? 1 : -p.side);       // 뒤 손잡이는 축이 앞뒤로 누워 있어 좌우에 따라 부호가 바뀐다
    return k < reps;
  }
  return { parts, setType, aim, step, arrow, get job() { return job; }, get type() { return type; }, still() { if (job) job.t = 1e9; } };
}
