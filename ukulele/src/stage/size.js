// 악기 치수(미터). x = 지판 방향(머리 +x, 너트 x=0, 몸통 -x), y = 줄 방향(4번 줄 솔 +y, 1번 줄 라 -y),
// z = 지판 앞면 방향(지판 윗면 z=0, 보는 사람 쪽 +z). 모형(ukulele.glb)과 같은 좌표다.
export const SCALE = 0.38;            // 콘서트 우쿨렐레 줄 길이
export const STR_Z_NUT = 0.0030, STR_Z_SADDLE = 0.0048;
export const NECK_BACK = -0.022;      // 목 뒷면
export const STRUM_X = -0.234;        // 줄을 치는 자리
export const fretX = (n) => -SCALE * (1 - 2 ** (-n / 12));
export const boardHalf = (x) => 0.0175 - x * 0.017;
export const stringY = (i, x) => [0.0140, 0.0047, -0.0047, -0.0140][i] * (1 - x / SCALE * 0.45);
export const stringZ = (x) => STR_Z_NUT + (STR_Z_SADDLE - STR_Z_NUT) * Math.min(1, -x / SCALE);
// 누르는 자리: 프렛 바로 뒤(너트 쪽)로 프렛 간격의 30% 지점
export const pressX = (f) => fretX(f) + 0.30 * (fretX(f - 1) - fretX(f));
// 줄감개: 바깥 줄(솔·라)은 너트에서 가까운 기둥, 안쪽 줄(도·미)은 먼 기둥에 감긴다. 줄은 기둥 안쪽 면에 닿는다.
export const PEGS = [
  { node: 0, x: 0.030, y: 0.0108 }, { node: 1, x: 0.058, y: 0.0112 },
  { node: 3, x: 0.058, y: -0.0112 }, { node: 2, x: 0.030, y: -0.0108 },
];
