// 손짓. 걸음(step)의 hand에 적어요. 적지 않으면 pull이에요. 없는 손짓은 장면 파일 안에서 새로 만들어요.
//
// 손짓은 아래 함수를 가진 물건 하나예요. 모두 c(main.js가 건네는 도구)를 받고, 필요한 것만 적으면 나머지는 pull의 것을 써요.
//   home(c)          매듭이 쉬는 자리 [x, y] (화면의 점)
//   tie(c)           걸음이 시작될 때 매듭에 묶일 실을 골라 c.lead에 담기
//   down(c, x, y)    잡았을 때. 단추나 자판이면 x, y가 0이니 c.grab.key가 있는지로 가려요
//   move(c, dx, dy)  잡은 채 움직였을 때, 잡은 자리에서 간 거리
//   press(c, dt)     단추나 자판으로 하고 있는 동안 매 장(손가락으로 할 때는 안 불려요. 둘 다면 run에서 c.st.held를 봐요). c.grab.key가 'full'이면 톡 누른 것이니 끝까지 하고 c.up()
//   up(c, cut)       놓았을 때. cut이면 다른 탭으로 가는 것처럼 끊긴 것. 'on'을 돌려주면 아직 잡은 것으로 치고 'full'로 끝까지 이어 가요: 큰 단추를 조금 누르다 뗐을 때(c.grab.key가 'hold') 말없이 되돌아가지 않게 pull이 이렇게 해요. 놓는 것에 뜻이 있는 손짓이면 up을 따로 적어요
//   run(c, dt)       쉬거나 잡고 있는 동안 매 장. c.st.p(0~1)를 움직이면 실이 다음 모양으로 가요
//   beat(c)          몇 번째 음까지 왔는지. 바뀔 때마다 걸음의 chord에서 그 음이 울려요
//   far(c)           글을 잠깐 가려도 될 만큼 당겼는지
//   knot(c, x, y, on)매 장 매듭과 묶인 실 그리기
//   tipAt(c, w)      안내 글의 자리 [가운데 x, y]. w는 안내 글의 너비
//   path(c)          시험이 따라 할 손짓 { dx, dy } 또는 { hold: 초 }
//   always           끝까지 간 뒤 쉬는 걸음(stay)에서도 할 수 있는지. 뜯기처럼 c.st.p와 c.lead를 쓰지 않는 손짓만 돼요. 이때는 goal 대신 손짓의 up에서 할 일을 해요
import { cl } from './gl.js'; import { F } from './weave.js';

const reach = (c) => (c.step.len || .3) * c.span(), way = (c) => c.step.dir || [1, 0]; // 끝까지 당기는 거리와 쪽

// ---- 당기기: 빛나는 매듭을 정해진 쪽으로 당기면 실이 따라오고, 놓으면 되돌아가거나 끝까지 가요
// 걸음에 적는 것: rest·port 가로·세로 화면의 매듭 자리, dir 당기는 쪽, len 거리(화면의 짧은 변 기준), any 어느 쪽으로든, both 반대쪽으로도, along 매듭을 실의 끝이 아니라 실의 중간에 묶기
export const pull = {
  home(c) { const o = c.step, r = (c.port() ? o.port : o.rest) || [.7, .6]; return [r[0] * c.w, r[1] * c.h]; },
  // 지금 모양에서 매듭 가까이 있는 실 몇 가닥의 끝을 매듭에 묶어요. 화면 안에 끝이 하나도 없으면(한 가닥처럼) 보이는 실을 모두 살펴 그 중간을 묶어요
  tie(c, along = c.step.along, all = false) {
    const { world, w, h } = c, [hx, hy] = c.home(), A = [0, 0, 0], B = [0, 0, 0], L = [], N = world.N;
    for (let j = 0; j < (all ? N : 420); j++) {
      const i = all ? j : Math.floor(((j * .618034 + c.st.i * .37) % 1) * N), o = i * F; if (world.W.A[o + 3] > 3 && !along) continue; if (world.W.A[o + 7] < .03) continue; world.W.ends(i, A, B);
      for (let e of along ? [.45, .55, .65, .75, .85] : [0, 1]) { if (along) e += .1 * ((j * .77) % 1); const s = world.spot(A.map((a, m) => a + (B[m] - a) * e)), d = Math.hypot((s[0] * w - hx), (s[1] * h - hy)); if (s[0] > 0 && s[0] < 1 && s[1] > 0 && s[1] < 1) L.push([d + 60 * ((j * .37) % 1), i, e]); }
    }
    if (!L.length && !all) return this.tie(c, true, true); L.sort((a, b) => a[0] - b[0]); c.lead = L.slice(0, 26).map((x, j) => ({ i: x[1], e: x[2], v: 0, s: ((j * .618) % 1) }));
  },
  down() { /* 잡은 것만으로는 아무 일도 없어요 */ },
  move(c, dx, dy) {
    const { st, hand, step } = c, L = reach(c), d = way(c), r0 = Math.hypot(dx, dy) || 1, lim = L * 1.05, r1 = r0 < lim ? r0 : lim + (r0 - lim) * .2; hand.fx = dx / r0 * r1; hand.fy = dy / r0 * r1;
    const s = (dx * d[0] + dy * d[1]) / L; st.tp = cl(step.any ? r0 / L : step.both ? Math.max(s, -s) : s, 0, 1.06);
  },
  press(c, dt) { const { st, hand, grab } = c, L = reach(c), d = way(c), all = grab.key === 'full'; st.tp = Math.min(1.02, st.tp + dt * (all ? .85 : .6)); hand.fx = d[0] * st.tp * L; hand.fy = d[1] * st.tp * L; if (all && st.tp >= 1) c.up(); },
  up(c, cut) {
    const { st, step } = c, far = !cut && st.p > .68; if (!cut && !far && c.grab.key === 'hold') return 'on'; if (st.p > .05) { c.lead.forEach((l) => { l.v = .05 * cl(st.p + .3); }); if (st.p < .6 && step.chord) c.note(step.chord[0], .22, { dur: 1.2 }); }
    if (far) c.done(); else st.tp = 0;
  },
  run(c, dt) { const { st } = c; st.p += ((st.held ? cl(st.tp) : 0) - st.p) * (1 - Math.exp(-dt * (st.held ? 9 : 5))); if (Math.abs(st.p - st.tp) > .002) c.poke(); },
  beat: (c) => Math.round(c.st.p * 6),
  far: (c) => c.st.p > .16,
  knot(c) {
    const { world, lead, hand, q } = c; if (!lead.length || hand.a <= .01) return; const A = [0, 0, 0], B = [0, 0, 0]; let z = 0;
    for (const l of lead) { world.W.ends(l.i, A, B); l.P = A.map((a, m) => a + (B[m] - a) * l.e); z += world.depth(l.P) / lead.length; }
    const K = world.at(hand.x / c.w, hand.y / c.h, Math.max(2, z)); lead.forEach((l, j) => { l.v *= Math.exp(-c.dt * 3); world.W.lead(j, K, l.P, .30 + .5 * l.s ** 3, [1, .84, .58], -1.2, l.v); }); world.W.ln = lead.length; world.knot = [hand.x / c.w, hand.y / c.h, (c.st.held ? 58 : 48 + 5 * Math.sin(c.T * 2)) * q, hand.a];
  },
  // 안내 글은 실이 지나가지 않는 오른쪽에. 자리가 없으면 아래에
  tipAt: (c, w) => (document.body.classList.contains('door') && c.hand.x + 24 + w < c.w - 10 ? [c.hand.x + 24 + w / 2, c.hand.y - 14] : [c.hand.x, c.hand.y + 34]),
  path: (c) => ({ dx: way(c)[0] * reach(c) * 1.02, dy: way(c)[1] * reach(c) * 1.02 }),
};

// ---- 뜯기: 실 한 가닥만 남은 화면에서 그 실을 잡아당겼다 놓아요. 실이 손가락 아래에서 꺾여요
// 걸음에 적는 것: plucked(c, 세기) 뜯었을 때 할 일. 없으면 chord가 울리고 다음 걸음으로 가요
// 실이 지나는 자리: 화면 높이 v(0 위, 1 아래)에서의 [x, y]
const onLine = (c, v) => { const { world, w, h } = c; if (!world || !world.C) return [w * (.5 + (.5 - v) * .1), v * h]; const a = world.spot([.17 * -4, -4, 0]), b = world.spot([.17 * 4, 4, 0]), t = (v - a[1]) / (b[1] - a[1]); return [(a[0] + (b[0] - a[0]) * t) * w, v * h]; };
export const pluck = {
  ...pull, always: true,
  home: (c) => onLine(c, c.port() ? .40 : .46),
  tie(c) { c.lead = []; },
  down(c, x, y) { c.grab.v = c.grab.key ? .46 : cl(y / c.h, .08, .92); },
  move(c, dx, dy) { c.hand.fx = dx; c.hand.fy = dy; },
  press(c, dt) { const { hand, h, grab } = c; hand.fx = Math.min(h * .2, hand.fx + h * .34 * dt); if (grab.key === 'full' && hand.fx >= h * .15) c.up(); },
  up(c, cut) {
    const { hand, grab, st, step } = c, g = Math.hypot(hand.fx, hand.fy) / c.h; c.ring(.05 + .9 * Math.min(.3, g));
    if (step.plucked) { if (!cut) step.plucked(c, g); } else if (!cut && (g > .07 || (grab && grab.key))) { c.strike(.6, .05); st.mode = 'hold'; setTimeout(() => { if (c.step === step && st.mode === 'hold') c.next(); }, c.calm ? 60 : 640); } else c.note(step.chord[0], .35, { dur: 1.6 });
    hand.fx = hand.fy = 0;
  },
  // 가만히 두어도 이따금 숨을 쉬어요
  run(c, dt) { const { st } = c; if (st.held || c.calm) return; st.breath -= dt; if (st.breath < 0) { st.breath = 3.4; c.ring(.018); } },
  beat: (c) => Math.round(Math.hypot(c.hand.fx, c.hand.fy) / (c.h * .06)),
  far: (c) => Math.hypot(c.hand.fx, c.hand.fy) > 40,
  knot(c, x, y, on) {
    if (!on) return; const { world, hand, st, grab, w, h, q } = c, t = onLine(c, grab && st.held ? grab.v : y / h), u = [t[0] / w, t[1] / h]; if (!st.held) { world.knot = [u[0], u[1], (40 + 5 * Math.sin(c.T * 2)) * q, .75 * hand.a]; return; }
    const D = world.depth([0, 0, 0]), P = world.at(u[0], u[1], D), Q = world.at(u[0] + hand.fx / w, u[1] + hand.fy / h, D); world.grab = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]]; world.t0 = cl((P[1] / .986 + 5.4) / 10.8, .02, .98); world.knot = [u[0] + hand.fx / w, u[1] + hand.fy / h, 46 * q, .9 * hand.a];
  },
  tipAt: (c, w) => c.hand.x + w + 34 < c.w ? [c.hand.x + w / 2 + (c.port() ? 24 : 30), c.hand.y - 14] : [c.hand.x, c.hand.y + 34],
  path: (c) => ({ dx: .16 * c.h, dy: .03 * c.h }),
};
