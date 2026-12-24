// 기록: 예전 저장 이름(완료 목록·귀 점수)은 그대로 쓰고, 새로 남기는 것은 따로 둔다
const K1 = 'beat-school-progress-v1', K2 = 'beat-school-ear-v1', K3 = 'beat-school-state-v2';
const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {}); // 저장값이 깨져 있어도 화면은 열린다
let closed = false; // 학생을 바꾼 뒤 새로 열릴 때까지는 앞 학생의 것을 다시 쓰지 않는다
const write = (k, v) => { if (closed) return; try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 저장이 막힌 기기에서도 수업은 이어진다 */ } };
const fresh = () => ({ last: null, scene: {}, seen: {}, q: {}, data: {}, sent: '' });
export function createStore(ids) {
  const old = obj(read(K3, {})), S = { done: read(K1, []), ear: read(K2, {}), st: { ...fresh(), ...old, scene: obj(old.scene), seen: obj(old.seen), q: obj(old.q), data: obj(old.data) } };
  for (const id in S.st.q) if (!S.st.q[id] || typeof S.st.q[id] !== 'object') delete S.st.q[id];
  if (!Array.isArray(S.done)) S.done = []; S.done = S.done.filter((x) => ids.includes(x)); S.ear = obj(S.ear);
  const subs = new Set(), say = () => subs.forEach((f) => f());
  const save = () => write(K3, S.st);
  return {
    on: (f) => { subs.add(f); return () => subs.delete(f); },
    get done() { return S.done; }, isDone: (id) => S.done.includes(id),
    complete(id) { if (S.done.includes(id)) return false; S.done.push(id); write(K1, S.done); say(); return true; },
    get ear() { return S.ear; }, setEar(k, v) { S.ear[k] = v; write(K2, S.ear); say(); },
    scene: (id) => (Number.isInteger(S.st.scene[id]) ? S.st.scene[id] : 0), setScene(id, i) { S.st.scene[id] = i; S.st.last = id; save(); },
    seen: (id, s) => !!S.st.seen[id + '/' + s], see(id, s) { if (S.st.seen[id + '/' + s]) return; S.st.seen[id + '/' + s] = 1; save(); say(); },
    get last() { return S.st.last; },
    q: (id) => S.st.q[id], get qs() { return S.st.q; },
    answer(id, ok) { const q = S.st.q[id] || (S.st.q[id] = { first: ok ? 1 : 0, n: 0, ok: 0 }); if (!q.ok) q.n++; if (ok) q.ok = 1; save(); say(); return q; },
    get: (k, d) => S.st.data[k] ?? d, set(k, v) { S.st.data[k] = v; save(); },
    get sent() { return S.st.sent; }, setSent(v) { S.st.sent = v; save(); },
    wipe() { closed = true; S.done = []; S.ear = {}; S.st = fresh(); for (const k of [K1, K2, K3]) try { localStorage.removeItem(k); } catch { /* 무시 */ } say(); },
  };
}
