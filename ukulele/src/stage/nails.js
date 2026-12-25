// 손톱: 모형에는 손톱이 없어, 손끝마다 손톱 자리를 재어 살갗 재질이 그 자리만 매끈하고 밝게 칠하게 한다.
import * as THREE from 'three';

const TIPS = ['thumb', 'index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'];
const HALF_W = [0.0066, 0.0053, 0.0056, 0.0052, 0.0044], HALF_L = [0.0074, 0.0062, 0.0066, 0.0062, 0.0052];

// 꼭짓점마다 '가장 가까운 손톱에서의 자리'(가로, 세로, 손등 쪽인지)를 적어 둔다. 처음 한 번만 계산한다
export function measureNails(mesh, bones, ySign) {
  const n = mesh.geometry.attributes.position.count, out = new Float32Array(n * 3), P = [], v = new THREE.Vector3(), q = new THREE.Quaternion();
  for (let i = 0; i < n; i++) P.push(mesh.localToWorld(mesh.getVertexPosition(i, new THREE.Vector3())));
  const F = TIPS.map((f, k) => {
    const T = bones[`${f}-tip`].getWorldPosition(new THREE.Vector3()), D = bones[`${f}-phalanx-distal`].getWorldPosition(new THREE.Vector3());
    const dir = T.clone().sub(D), len = dir.length(); dir.normalize();
    const up = new THREE.Vector3(0, ySign, 0).applyQuaternion(bones[`${f}-phalanx-distal`].getWorldQuaternion(q)); up.addScaledVector(dir, -up.dot(dir)).normalize();
    return { T, D, dir, len, up, side: new THREE.Vector3().crossVectors(up, dir), end: -1, k };
  });
  const near = P.map((p) => { let b = 0, bd = 1e9; F.forEach((f, k) => { const t = THREE.MathUtils.clamp(v.copy(p).sub(f.D).dot(f.dir), 0, f.len), d = v.copy(f.D).addScaledVector(f.dir, t).distanceTo(p); if (d < bd) { bd = d; b = k; } }); return bd < 0.016 ? b : -1; });
  P.forEach((p, i) => { const f = F[near[i]]; if (f) f.end = Math.max(f.end, v.copy(p).sub(f.T).dot(f.dir)); });
  P.forEach((p, i) => {
    const f = F[near[i]]; if (!f) { out.set([9, 9, -1], i * 3); return; }
    v.copy(p).sub(f.T); const mid = f.end - 0.0012 - HALF_L[f.k];
    out.set([v.dot(f.side) / HALF_W[f.k], (v.dot(f.dir) - mid) / HALF_L[f.k], v.dot(f.up) / 0.004], i * 3);
  });
  mesh.geometry.setAttribute('nail', new THREE.BufferAttribute(out, 3));
}

export const NAIL_VERT = 'attribute vec3 nail; varying vec3 vNail;\n';
export const NAIL_FRAG = 'varying vec3 vNail; float nailMask = 0.0;\n';
// 바탕색: 손톱은 조금 밝은 분홍, 끝은 더 밝게, 둘레는 살짝 그늘지게
export const NAIL_COLOR = `{
  float d = pow( abs( vNail.x ), 2.6 ) + pow( abs( vNail.y ), 2.6 ), front = smoothstep( 0.0, 0.35, vNail.z );
  nailMask = ( 1.0 - smoothstep( 0.86, 1.0, d ) ) * front;
  float rim = smoothstep( 0.8, 1.0, d ) * ( 1.0 - smoothstep( 1.0, 1.55, d ) ) * front;
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.93, 0.60, 0.50 ), nailMask * 0.62 );
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.96, 0.84, 0.75 ), nailMask * smoothstep( 0.62, 0.80, vNail.y ) * 0.75 );
  diffuseColor.rgb *= 1.0 - 0.20 * rim;
}
`;
export const NAIL_ROUGH = 'roughnessFactor = mix( roughnessFactor, 0.26, nailMask );\n';
