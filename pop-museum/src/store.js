/* 기록: 이 기기에만 둔다. 학생을 바꾸면 지운다. who는 이 기록의 주인 학번 */
const K = 'pop-museum-v1', HELD = K + ':held', MAPS = ['q', 'seen', 'say', 'pick', 'sent'], fresh = () => ({ who: '', q: {}, seen: {}, say: {}, pick: {}, at: '', sent: {} }), obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
let S = fresh(), closed = false, warned = false, text = null, stuck = false, used = new Set();
const str = (v) => (typeof v === 'string' ? v : ''), get = (k) => { try { return localStorage.getItem(k); } catch { return undefined; } }, teacher = () => !!globalThis.window?.Classroom?.teacher, tell = (n) => queueMicrotask(() => globalThis.document?.dispatchEvent(new Event(n)));
function parse(t) { let o = {}; try { o = obj(JSON.parse(t)); } catch { /* 깨진 기록은 새로 시작한다 */ } const s = { ...fresh(), who: str(o.who), at: str(o.at) }; for (const m of MAPS) s[m] = obj(o[m]); for (const id in s.q) if (!s.q[id] || typeof s.q[id] !== 'object') delete s.q[id]; return s; }
const load = (t) => { text = t; S = parse(t); }; load(get(K));
/* 지금 화면이 읽어 간 칸들. 다른 탭에서 이 칸이 바뀌었을 때만 화면을 다시 그린다 */
const use = (m, id) => { used.add(m + ' ' + id); return S[m][id]; }, shown = () => JSON.stringify([...used].map((u) => { const i = u.indexOf(' '); return i < 0 ? S.at : S[u.slice(0, i)][u.slice(i + 1)] ?? null; }));
/* 차시마다 QR로 새 탭을 열면 앞 차시 탭도 살아 있다. 적기 전과 화면으로 돌아왔을 때 이 기기의 최신 기록을 먼저 받는다.
   그사이 다른 탭에서 학생이 바뀌었으면 받지도 적지도 않고 이 탭을 닫는다. 적어도 되면 true */
function sync() {
  if (closed) return false; const t = get(K); if (t === undefined || t === text) return true; const o = parse(t);
  if (!teacher() && o.who !== S.who) { if (S.who) { closed = true; S = fresh(); tell('pan:other'); } return false; }
  const was = shown(); if (stuck) { /* 저장이 막혔던 동안 이 탭에서 바뀐 칸만 얹는다 */ const p = parse(text), old = p.who === S.who ? p : fresh(); for (const m of MAPS) for (const id in S[m]) if (JSON.stringify(S[m][id]) !== JSON.stringify(old[m][id])) o[m][id] = S[m][id]; o.at = S.at || o.at; text = t; S = o; } else load(t); if (shown() !== was) tell('pan:moved'); return true;
}
globalThis.addEventListener?.('storage', sync); globalThis.addEventListener?.('pageshow', sync); globalThis.document?.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
function put() {
  const t = JSON.stringify(S), go = () => { localStorage.setItem(K, t); text = t; stuck = false; };
  try { try { go(); } catch (e) { /* 자리가 모자라면 따로 둔 앞 학생 기록보다 지금 학생이 먼저다 */ if (!/quota/i.test(e?.name) || !get(HELD)) throw e; localStorage.removeItem(HELD); go(); } } catch { stuck = true; text = get(K); /* 저장이 막힌 기기에서도 수업은 이어진다. 대신 한 번 알린다 */ if (!warned) { warned = true; tell('pan:nosave'); } }
}
const edit = (f) => { const ok = sync(); if (closed) return; f(); if (ok) put(); };
export const store = {
  /* 화면을 새로 그리기 시작한다 */
  view() { used = new Set(); },
  /* 이 탭의 기록이 아직 이 학생의 것인가. 내거나 인쇄하기 전에 묻는다 */
  live: () => { sync(); return !closed; },
  /* 문항 기록: a 고른 답, n 확인한 횟수, f 첫 답, ok 맞힘, first 처음에 맞힘, end 다시 고를 수 없음 */
  q: (id) => use('q', id), answer(id, a, ok, once) { edit(() => { const q = S.q[id] || (S.q[id] = { n: 0, ok: 0, first: 0 }); if (q.ok || q.end) return; q.n++; q.a = a; if (q.n === 1) q.f = a; if (once) q.end = 1; if (ok) { q.ok = 1; if (q.n === 1) q.first = 1; } }); return S.q[id] || { n: 0, ok: 0, first: 0 }; },
  seen: (id) => !!S.seen[id], see(id) { if (!S.seen[id]) edit(() => { S.seen[id] = 1; }); },
  say: (id) => str(use('say', id)), write(id, t) { edit(() => { S.say[id] = String(t).slice(0, 600); }); },
  pick: (id) => use('pick', id), choose(id, v) { edit(() => { S.pick[id] = v; }); },
  get at() { used.add('at'); return S.at; }, set at(v) { edit(() => { S.at = v; }); },
  sent: (n) => use('sent', n), markSent(n) { edit(() => { S.sent[n] = new Date().toISOString(); }); },
  /* 학번을 알게 되면 기록의 주인을 맞춘다. 남의 기록이면 섞지 않고 따로 두었다가 그 학생이 다시 오면 돌려준다. 학번을 아직 모르면(빈 글자) 남의 기록을 치워만 둔다. 기록이 바뀌었으면 true */
  claim(n) {
    if (closed) return false; const k = get(K); if (k !== undefined && k !== text) load(k); if (S.who === n) return false; const was = S.who; let held = {}; try { held = obj(JSON.parse(get(HELD))); } catch { /* 따로 둔 것이 없다 */ } const mine = !!n && held.who === n;
    if (!was && !mine) { S.who = n; put(); return false; }
    const t = JSON.stringify(S), move = () => (was ? localStorage.setItem(HELD, t) : localStorage.removeItem(HELD)); try { move(); } catch { /* 자리가 모자라면 원래 자리를 비우고 옮긴다 */ try { localStorage.removeItem(K); move(); } catch { /* 저장이 막힌 기기 */ } }
    S = parse(mine ? JSON.stringify(held) : null); S.who = n; put(); return true;
  },
  /* 학생을 바꿀 때는 그 학생의 것만, 다음 반을 준비할 때(all)는 모두 지운다 */
  wipe(all) { if (closed && !all) return; const me = S.who, drop = (k) => { if (all || parse(get(k)).who === me) localStorage.removeItem(k); }; closed = true; S = fresh(); try { drop(K); drop(HELD); } catch { /* 무시 */ } },
};
