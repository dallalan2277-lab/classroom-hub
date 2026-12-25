// 모형(ukulele.glb)에서 가까이 보면 각이 지는 곳을 불러온 뒤에 다시 만든다: 머리판의 윤곽과 울림구멍 속.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

// 머리판 반쪽 윤곽(미터): 너트 쪽에서 꼭대기 가운데의 오목한 곳까지
const SIDE = [[0.0020, 0.0176], [0.0090, 0.0200], [0.0240, 0.0229], [0.0420, 0.0253], [0.0600, 0.0269], [0.0720, 0.0273], [0.0800, 0.0262], [0.0856, 0.0226], [0.0888, 0.0168], [0.0898, 0.0104], [0.0891, 0.0050], [0.0868, 0.0003]];

export function smoothHead(mesh) {
  const curve = new THREE.CatmullRomCurve3(SIDE.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
  const half = curve.getSpacedPoints(44), B = 0.0012, shape = new THREE.Shape();
  // 모서리를 둥글린 만큼 밖으로 나가므로 그만큼 안쪽에서 시작한다
  const pts = half.map((p, i) => { const a = half[Math.max(0, i - 1)], b = half[Math.min(half.length - 1, i + 1)], L = Math.hypot(b.x - a.x, b.y - a.y); return [p.x - (-(b.y - a.y) / L) * -B, p.y - ((b.x - a.x) / L) * B]; });
  pts.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  for (let i = pts.length - 1; i >= 0; i--) if (pts[i][1] > 1e-4) shape.lineTo(pts[i][0], -pts[i][1]);
  shape.closePath();
  const box = mesh.geometry.boundingBox || (mesh.geometry.computeBoundingBox(), mesh.geometry.boundingBox), z0 = box.min.z, depth = box.max.z - box.min.z;
  let g = new THREE.ExtrudeGeometry(shape, { depth: depth - 2 * B, bevelEnabled: true, bevelThickness: B, bevelSize: B, bevelSegments: 4, curveSegments: 1 });
  g.translate(0, 0, z0 + B);
  g = toCreasedNormals(g, 0.7);
  mesh.geometry.dispose(); mesh.geometry = g;
}

// 울림구멍 속: 안이 밝은 나무로 차 보이지 않게 어둡게 막는다
export function darkHole(parent, material) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.0262, 48), material);
  m.position.set(-0.3, 0, -0.0125); m.updateMatrixWorld(); m.matrixAutoUpdate = false;
  parent.add(m);
  return m;
}
