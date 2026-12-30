// 꼭두각시의 관절: 조각은 모두 원본 그림의 자리(아래로 갈수록 커지는 점)를 그대로 쓰고, 관절마다 돌려서 세상의 자리로 옮겨요.
export const root = (k, ox, oy, X, Y) => [k, 0, 0, -k, X - ox * k, Y + oy * k];
export const put = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
// 부모 m에 매달려 점 (x, y)를 축으로 r만큼(시계 방향) 돌고 sx, sy만큼 늘어난 자리
export const joint = (m, x, y, r, sx = 1, sy = 1) => { const c = Math.cos(r), s = Math.sin(r), a = c * sx, b = s * sx, d = -s * sy, e = c * sy, tx = x - a * x - d * y, ty = y - b * x - e * y; return [m[0] * a + m[2] * b, m[1] * a + m[3] * b, m[0] * d + m[2] * e, m[1] * d + m[3] * e, m[0] * tx + m[2] * ty + m[4], m[1] * tx + m[3] * ty + m[5]]; };
// 부모의 점 (x, y)에 매달리되 부모가 돌아도 따라 돌지 않고 아래로 늘어지는 자리
export const hang = (m, x, y, k, r, sy = 1) => { const p = put(m, x, y), c = Math.cos(r) * k, s = Math.sin(r) * k; return [c, -s, -s * sy, -c * sy, p[0] - c * x + s * sy * y, p[1] + s * x + c * sy * y]; };
