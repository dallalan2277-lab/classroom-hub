/* 차시마다 따로 낸다. 점수는 '귀로 가리기'(once)만. 방 안 물음은 첫 답과 몇 번 만에 맞혔는지만, 하지 않은 것은 '안 함'으로 적는다. 앞 차시는 이 기기에 기록이 없을 뿐일 수 있어 '안 함'이라고 적지 않는다 */
import { store } from './store.js';
import { ROOMS } from './rooms/index.js';
import { textOf } from './quiz.js';
const all = (n) => ROOMS.filter((r) => r.lesson === n).flatMap((r) => r.qs || []);
export const quizzes = (n) => all(n).filter((q) => q.once);
export const practice = (n) => all(n).filter((q) => !q.once);
export const says = (n) => ROOMS.filter((r) => r.lesson === n).flatMap((r) => r.says || []);
export function tally(n) { const Q = quizzes(n); let score = 0, did = 0; for (const q of Q) { const a = store.q(q.id); if (a) did++; if (a?.ok) score++; } const any = did || practice(n).some((q) => store.q(q.id)) || says(n).some((s) => (s.get ? s.get() : store.say(s.id))); return { score, total: Q.length, did, any: !!any }; }
export function payload(n) {
  const answers = { '제출 차시': `${n}차시까지` }, wrong = [], per = []; let score = 0, total = 0; const cut = (v) => String(v ?? '').slice(0, 600);
  for (let L = 1; L <= n; L++) {
    const t = tally(L); per.push(!t.any ? (L < n ? `${L}차시 이 기기에 기록 없음` : `${L}차시 안 함`) : t.total ? `${L}차시 ${t.score}/${t.total}` : `${L}차시 활동만`); if (!t.any && L < n) continue; score += t.score; total += t.total;
    for (const q of quizzes(L)) { const a = store.q(q.id); if (!a) { answers[q.label] = '안 함'; wrong.push(q.label); continue; } answers[q.label] = cut(textOf(q, a.a)) + (a.ok ? ' (맞음)' : ' (틀림)'); if (!a.ok) wrong.push(q.label); }
    for (const q of practice(L)) { const a = store.q(q.id); if (a) answers[q.label] = cut(`첫 답: ${textOf(q, a.f)}`) + (a.first ? ' (맞음)' : a.ok ? ` (${a.n}번 만에 맞힘)` : ' (아직 다시 듣는 중)'); }
    for (const s of says(L)) { const v = s.get ? s.get() : store.say(s.id); if (v) answers[s.label] = cut(v); }
  }
  answers['차시별 점수'] = per.join(' · '); return { score, total, wrong, answers };
}
export function bindSubmit(app) {
  const won = (r) => r?.ok && !r.offline && !r.teacher;
  /* 답이 30초를 넘기면 늦다고만 알리고, 뒤늦게라도 받았다는 답이 오면 낸 것으로 적고 late로 알린다 */
  app.submit = async (n, btn, late) => {
    if (!window.Classroom || app.busy || !store.live()) return null; app.busy = true; btn.disabled = true; let r; try { const ask = window.Classroom.submit(payload(n)); r = await Promise.race([ask, new Promise((f) => setTimeout(() => f({ slow: true }), 30000))]); if (r?.slow) ask.then((q) => { if (won(q)) { store.markSent(n); late?.(true); } }, () => {}); } catch { r = { ok: false }; } app.busy = false; btn.disabled = false;
    if (r?.teacher) return '교사 모드라 보내지 않았어요.'; if (r?.offline) return '허브에 연결되지 않아 보내지 못했어요.'; if (won(r)) { store.markSent(n); return true; } if (r?.slow) return '답이 늦어지고 있어요. 조금 기다려 보고, 그대로면 다시 눌러 주세요.'; return '보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.';
  };
}
