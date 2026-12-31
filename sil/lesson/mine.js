// 지금까지 내 실: 다시 열었을 때 처음 보는 화면. 끝까지 한 자리마다 그 곡의 색으로 물든 실이 남아 있고, 그 실에서 이어 가요.
// 손짓 시안이 둘이에요. 주소에 ?my=가, ?my=나를 붙여 견줘요(까닭은 .project/stages/S3.md)
//   나(고른 것) 훑기: 한 가닥에 지나온 색이 차례로 물들어 있어요. 구슬을 실을 따라 밀어 올리면 지나온 곡이 하나씩 울리고, 끝에 닿아 놓으면 하던 곳으로 들어가요
//   가 당기기: 지나온 실이 색마다 한 가닥씩 나란히 걸려 있고, 빛나는 실을 당기면 이어 가요
import { cl } from '../js/gl.js'; import { ALL, ORDER, RAW } from '../js/order.js';
import { store } from './ui.js'; import { did, stale, flying } from './submit.js'; import { state as G, tug, rest, ground, plain, lit, before, enter, app, need, wrap } from './gate.js';
const lerp = (a, b, t) => a + (b - a) * t, WAY = /[?&]my=(가|%EA%B0%80|a)/i.test(location.search) ? '가' : '나';
const real = () => { const C = window.Classroom; return !!(C && C.online && !C.teacher); }; // 정말 보내지는 화면인지(교사 모드와 연습 모드는 보내지 않아요)
// first: 프롤로그(모든 실을 넘겨받는 장면들) 바로 뒤의 자리. 여기부터는 실 한 가닥에서 시작해서 이어 갈 수 있어요
const first = ORDER.map((r) => r.first).lastIndexOf(ALL) + 1, act = ORDER.find((r) => r.kind === 'act'), row = (id) => ORDER.findIndex((r) => r.id === id);

// 어디서 이어 갈지. 프롤로그를 보던 중이면 처음부터 봐요(실 한 가닥에서 시작하지 않는 장면이라서). 하던 활동이 있으면 그 단계로 가요.
// 아니면 이 차시에서 들어가 보고 마치지 못한 활동 → 이 자리와 그 뒤 → 다음 차시 순서로, 아직 안 한 첫 자리예요.
// 이 차시를 이미 보냈으면 다음 차시로 넘어가고(보낸 뒤에 고쳤으면 제출부터), 다음 차시가 없을 때만 남겨 둔 것으로 돌아가요. 남은 것이 없으면 end
export function saved() {
  const D = store.d, [id, k] = D.at, n = row(id); if (n < first) return null; const here = ORDER[n], L = here.lesson, sent = !!D.sent[L]; if ((!did(D, here) || (D.found.meet || [])[0] === id /* [S14] 마지막 곡의 작곡가가 말하는 동안 닫았어요(listen.js) */) && D.seen[id]) return { id, k };
  const b = ORDER.slice(0, n).reverse().find((r) => r.file); if (b && b.kind === 'send' && real() && D.seen[b.id] && !did(D, b)) return { id: b.id, k: 0 }; // [S4] 보내지 않고(또는 보낸 뒤 고치고) 다음 차시의 첫 문까지만 갔으면 제출부터
  const out = ORDER.findIndex((r) => r.lesson === L && r.kind === 'send'), rank = (r, i) => (r.lesson !== L ? (i > n ? 2 : 9) : sent ? (r.kind === 'send' ? 0 : i === n && i > out ? 1 /* 제출 뒤에 있는 글을 읽던 중 */ : i < n && r.kind === 'scene' ? 9 : 3) : i >= n ? 1 : r.kind === 'scene' ? 9 : D.seen[r.id] ? 0 : 3);
  const left = ORDER.map((r, i) => ({ r, i, o: i < first || !r.file || did(D, r) ? 9 : rank(r, i) })).filter((x) => x.o < 9).sort((a, b) => a.o - b.o || a.i - b.i)[0]; if (left) return { id: left.r.id, k: 0 };
  const L2 = ORDER.filter((r, i) => i >= first && r.file && did(D, r)); return { id: (L2.pop() || here).id, k: 0, end: true };
}
// 지나온 자리: 프롤로그 하나와, 끝까지 한 곡마다 하나(제출과 귀로 확인처럼 색이 없는 자리는 실에 남지 않아요)
const past = (id) => [{ id: 'one', name: '프롤로그', c: RAW }, ...ORDER.slice(first, row(id) + 1).filter((r) => r.color && store.d.done[r.id]).map((r) => ({ id: r.id, name: r.name, c: r.color }))];
const short = (c, s) => (c.port() ? s.replace(/ \(.*/, '') : s);

// base: 이어 갈 걸음(문이나 장면의 첫 걸음). to: saved()가 돌려준 것. on { go() 장면으로, list() 차례 열기 }
export function mine(c, base, to, on) {
  const r = base.row, z = r.kind === 'send' ? r : ORDER.slice(0, row(r.id)).reverse().find((x) => x.kind === 'send' && x.lesson === r.lesson) || r /* [S15] 끝 화면에서 보냈는지 살필 제출. 제출 뒤에 글이나 장면이 이어져도 안 보냈다고 알려요 */, L = past(to.id), n = L.length, isAct = !!base.act, P = (q, t) => [lerp(q.lo[0], q.hi[0], t), lerp(q.lo[1], q.hi[1], t)], vib = L.map(() => 0); let at = 0, last = -1, up = null;
  // 훑는 길: 화면 높이로 정해요(글과 단추를 피해 아래에서 위로)
  const AT = (y) => { const q = rest(c); return cl((y * c.h - q.lo[1]) / (q.hi[1] - q.lo[1] || 1)); }, A0 = () => AT(c.port() ? .66 : .74), step = () => Math.min(.17, (AT(.15) - A0()) / n), end = () => A0() + step() * n, T = () => lerp(A0(), end(), cl(c.st.p));
  const next = r.name.replace(/ \(.*/, '');
  const fresh = isAct && !store.d.seen[to.id] && ORDER.slice(0, row(to.id)).reverse().find((x) => x.file).kind === 'send'; // [S12] 새 차시의 첫 활동이고 아직 들어가 보지 않았으면 그 문부터. 여는 글을 보고 들어가요
  const leave = () => { if (to.end) return; const A = app(); if (A) A.unmark(); if (isAct && !fresh) { G.k = to.k || 0; enter(c); } else on.go(); };
  const ring = (i) => { if (i < 0 || i >= n || i === last) return; last = i; if (!c.calm) vib[i] = .06; on.chord(L[i].id).forEach((m, k) => c.note(m, .5, { t: c.S.now + k * .07, dur: 2.6 })); }; // 그 곡의 문에서 울리던 화음
  // ---- 나: 훑기
  const slide = {
    ...tug, home: (c) => P(rest(c), T()), tie(c) { c.lead = []; }, down(c) { at = c.st.p; ring(Math.min(n - 1, Math.floor(at * n))); },
    move(c, dx, dy) { const q = rest(c), a = P(q, A0()), b = P(q, end()), x = b[0] - a[0], y = b[1] - a[1], l = x * x + y * y; c.st.tp = cl(at + (dx * x + dy * y) / l); c.hand.fx = c.hand.fy = 0; },
    press(c, dt) { c.st.tp = Math.min(1, c.st.tp + dt * (c.grab.key === 'full' ? .8 : .55)); if (c.grab.key === 'full' && c.st.p > .985) c.up(); },
    up(c, cut) { if (!cut && Math.max(c.st.p, c.st.tp) > .9) { c.st.p = c.st.tp = 1; leave(); } else if (!cut && c.grab.key === 'hold') return 'on'; },
    run(c, dt) { const { st } = c; st.p += (st.tp - st.p) * (1 - Math.exp(-dt * 12)); if (Math.abs(st.tp - st.p) > .001) c.poke(); if (st.held) ring(Math.min(n - 1, Math.floor(st.p * n))); },
    beat: () => 0, far: () => false, path(c) { const q = rest(c), a = P(q, A0()), b = P(q, end()); return { dx: (b[0] - a[0]) * 1.02, dy: (b[1] - a[1]) * 1.02 }; },
    tipAt: (c, w) => { const [x, y] = [c.hand.x, c.hand.y]; return [x + (c.port() ? 24 : 34) + w / 2, y - 14]; },
  };
  const marks = (A, xy) => { L.forEach((s, i) => { const m = A.mark('s' + i, short(c, s.name), { cls: 'my' }); m.at = () => { const [x, y] = xy(i), o = { px: [x, y] }; o.length = 4; o[3] = WAY === '나' ? lerp(.72, 1, cl(c.st.p * n - i + .4)) : .85; return o; }; }); };
  const draw = (c, W, Z) => {
    const { world, st, hand } = c, q = rest(c), D = world.depth([0, 0, 0]), w = c.w, h = c.h, pt = (p) => world.at(p[0] / w, p[1] / h, D); G.main = Math.max(0, G.main - c.dt * 2.2); G.hand = Math.min(1, G.hand + c.dt * 3); plain(); let k = 0; const A = app();
    if (WAY === '가') { G.tint = G.c1 ? cl((st.p - .06) / .62) : 0; ground(c, [hand.x, hand.y], G.dir || [-1, 0], w * (.05 + .75 * st.p)); k = world.W.ln; const gap = Math.min(h * .085, (w * .5 - 40) / n); L.forEach((s, i) => { const d = (n - i) * gap; world.W.lead(k++, pt([q.lo[0] - d, q.lo[1]]), pt([q.hi[0] - d, q.hi[1]]), .75, lit(s.c), 0, vib[i]); }); if (A && !up) { up = 1; marks(A, (i) => { const g = Math.min(c.h * .085, (c.w * .5 - 40) / n), z = P(rest(c), .80 - (i % 4) * .1); return [z[0] - (n - i) * g - 14, z[1]]; }); } } else {
      G.z = 0; ground(c, [hand.x, hand.y], [0, 1], 1); const a0 = A0(), sp = step();
      L.forEach((s, i) => { const a = i ? a0 + sp * i : 0, b = a0 + sp * (i + 1), col = lit(i ? s.c : null), g = st.p * n > i ? 1 : .62; for (let j = -2; j < 3; j++) { const e = j * .8; world.W.lead(k++, pt([P(q, a)[0] + e, P(q, a)[1]]), pt([P(q, b)[0] + e, P(q, b)[1]]), g, col, 0, vib[i]); } vib[i] *= Math.exp(-c.dt * 2.1); if (vib[i] > .002) c.poke(); k = wrap(world.W, k, pt, P(q, b), Math.max(6, h * .009), col, 1.1); });
      world.W.lead(k++, pt(P(q, end())), pt(q.hi), .2, lit(null), 0, 0); if (A && !up) { up = 1; marks(A, (i) => { const z = P(rest(c), A0() + step() * (i + .5)); return [z[0] - 6, z[1]]; }); } if (A && up === 1) { up = 2; if (!to.end) A.mark('to', next, { cls: 'my', at: () => { const z = P(rest(c), end()); return { px: [z[0] + (c.port() ? 0 : 4), z[1] - 2] }; } }); }
    }
    world.W.ln = k; world.fade = G.main * st.fade; world.hand = G.hand * st.fade; world.threads(W, Z); if (A) A.pin();
  };
  // 끝 화면의 글. 정말 보내지는 화면에서는 보냈는지에 따라 달라요
  const bye = () => `<p class="b">오늘은<br>여기까지예요.</p><p class="s">${z.kind !== 'send' || !real() || did(store.d, z) ? (r.lesson < ORDER[ORDER.length - 1].lesson ? '다음 시간에 이 실을 이어서 당겨요.' : '차례에서 언제든 다시 만질 수 있어요.') /* [S5] 마지막 차시에는 다음 시간이 없어요 */ : flying(z.lesson) ? '선생님께 보내는 중이에요.' : stale(store.d, z) ? '보낸 뒤에 고친 내용이 있어요.<br>차례에서 다시 보낼 수 있어요.' : '아직 선생님께 보내지 않았어요.<br>차례에서 보낼 수 있어요.'}</p>`;
  return {
    id: 'my', hand: WAY === '가' && isAct ? tug : slide, draw, solo: true, auto: 0, stay: true, chord: null, bell: base.chord /* [S14] 작곡가가 말할 때 */, to: null, label: to.end ? '차례 보기' : WAY === '가' && isAct ? '실 당기기' : '실 따라가기', tip: to.end ? '' : WAY === '가' && isAct ? '실을 잡고 옆으로 당겨 보세요' : '구슬을 잡고 위로 밀어 올려 보세요',
    now: to.end ? bye() : `<p class="b">지금까지<br>내 실이에요.</p><p class="s">${WAY === '가' && isAct ? '당기면' : '끝까지 밀어 올리면'} ‘${next}’부터 이어져요.</p>`, press: on.list,
    enter(c) { const w = to.end && z.kind === 'send' && flying(z.lesson); if (w) { const re = () => setTimeout(() => { if (c.step.id === 'my') c.text(bye()); }); w.then(re, re); } if (base.enter && isAct) base.enter(c, true); else { G.main = 1; G.hand = 0; G.c0 = before(r); if (isAct) G.c1 = r.color || null; /* [S14] 문에서 들어갈 때처럼 곡의 색으로 물들게 */ } need(c, isAct ? r : act).catch(() => {}); },
    frame: WAY === '가' && isAct ? base.frame : null,
  };
}
