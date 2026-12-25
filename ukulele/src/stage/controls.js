// 벽 없는 360° 자유 회전 카메라. 수직 극점에서도 걸리지 않는다.
// 포인터 이벤트는 stage/index.js가 나눠 준다(줄 위에서 시작한 손가락은 연주, 바깥에서 시작한 손가락은 회전).
import * as THREE from 'three';

export function createControls(cam, dom, onChange) {
  const target = new THREE.Vector3();
  const c = { target, minDistance: 0.08, maxDistance: 1.4, touchBoost: 1.2, damping: 0.14, spun: 0, scaled: 0 };      // spun·scaled: 학생이 손으로 돌리고 키운 양(안내가 본다)
  const pointers = new Map();
  let mode = 0; // 0 없음, 1 회전, 2 이동, 3 두 손가락(확대+이동)
  let px = 0, py = 0, pd = 0, velYaw = 0, velPitch = 0, velZoom = 1;
  const velPan = new THREE.Vector3(), step = new THREE.Vector3();
  const off = new THREE.Vector3(), fwd = new THREE.Vector3(), up = new THREE.Vector3(), right = new THREE.Vector3();
  const qYaw = new THREE.Quaternion(), qPitch = new THREE.Quaternion();

  function axes() {
    off.copy(cam.position).sub(target);
    const dist = Math.max(1e-5, off.length());
    fwd.copy(off).divideScalar(-dist);
    up.copy(cam.up).addScaledVector(fwd, -cam.up.dot(fwd));
    if (up.lengthSq() < 1e-8) {
      const flat = Math.abs(fwd.y) < 0.9;
      up.set(0, flat ? 1 : 0, flat ? 0 : 1);
      up.addScaledVector(fwd, -up.dot(fwd));
    }
    up.normalize();
    right.crossVectors(fwd, up).normalize();
    up.crossVectors(right, fwd).normalize();
    return dist;
  }
  function apply(yaw, pitch, zoom, pan) {
    let dist = axes();
    if (yaw || pitch) {
      qYaw.setFromAxisAngle(up, yaw);
      qPitch.setFromAxisAngle(right, pitch);
      qYaw.multiply(qPitch);
      off.applyQuaternion(qYaw);
      cam.up.copy(up).applyQuaternion(qYaw).normalize();
    } else cam.up.copy(up);
    if (zoom !== 1) dist = Math.max(c.minDistance, Math.min(c.maxDistance, dist * zoom));
    off.setLength(dist);
    if (pan) target.add(pan);
    cam.position.copy(target).add(off);
    cam.lookAt(target);
  }
  function addPan(dx, dy) {
    const k = 2 * axes() * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) / Math.max(1, dom.clientHeight);
    velPan.addScaledVector(right, -dx * k).addScaledVector(up, dy * k);
  }
  function pair() {
    const [a, b] = [...pointers.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
  }
  c.down = (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { mode = e.button === 2 || e.button === 1 || e.shiftKey ? 2 : 1; px = e.clientX; py = e.clientY; }
    else if (pointers.size === 2) { mode = 3; const p = pair(); px = p.x; py = p.y; pd = p.d; }
  };
  c.move = (e) => {
    if (!pointers.has(e.pointerId)) return false;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (mode === 3 && pointers.size >= 2) {
      const p = pair();
      addPan(p.x - px, p.y - py); velZoom *= pd / p.d; c.scaled += Math.abs(Math.log(pd / p.d));
      px = p.x; py = p.y; pd = p.d;
    } else if (pointers.size === 1) {
      const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY;
      if (mode === 2) addPan(dx, dy);
      else {
        const s = 2 * Math.PI * (e.pointerType === 'touch' ? c.touchBoost : 1) / Math.max(1, dom.clientHeight);
        velYaw -= dx * s; velPitch -= dy * s; c.spun += Math.hypot(dx, dy);
      }
    }
    onChange();
    return true;
  };
  c.up = (e) => {
    if (!pointers.delete(e.pointerId)) return;
    if (pointers.size === 1) { const [o] = pointers.values(); mode = 1; px = o.x; py = o.y; } else if (!pointers.size) mode = 0;
  };
  c.wheel = (e) => {
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    velZoom *= 0.95 ** (-Math.max(-300, Math.min(300, dy)) / 100); c.scaled += Math.abs(dy) / 1000;
    onChange();
  };
  c.nudge = (yaw, pitch, zoom = 1) => { velYaw += yaw; velPitch += pitch; velZoom *= zoom; onChange(); };
  c.stop = () => { velYaw = velPitch = 0; velZoom = 1; velPan.set(0, 0, 0); };
  // 움직이는 중이면 true
  c.step = () => {
    if (!velYaw && !velPitch && velZoom === 1 && !velPan.lengthSq()) return false;
    const f = c.damping, y = velYaw * f, p = velPitch * f, z = velZoom ** f;
    step.copy(velPan).multiplyScalar(f);
    velYaw -= y; velPitch -= p; velZoom /= z; velPan.sub(step);
    if (Math.abs(velYaw) < 2e-4) velYaw = 0;
    if (Math.abs(velPitch) < 2e-4) velPitch = 0;
    if (Math.abs(velZoom - 1) < 2e-4) velZoom = 1;
    if (velPan.lengthSq() < 1e-9) velPan.set(0, 0, 0);
    apply(y, p, z, step);
    return true;
  };
  return c;
}
