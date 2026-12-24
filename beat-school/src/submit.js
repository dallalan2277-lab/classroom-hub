// 선생님께 보내기: 예전 칸 이름과 점수 뜻(마친 레슨 수 / 11)은 그대로, 이해를 보여 주는 칸을 더한다
import { LESSONS, SESSIONS, CHECKS, MISSIONS, byId } from './lessons/index.js';
export function payload(store) {
  const answers = {}, wrong = []; for (const id of MISSIONS) { const L = byId(id), ok = store.isDone(id); answers[L.label] = ok ? '완료' : '안 함'; if (!ok) wrong.push(L.label); }
  const ear = store.ear; if (ear.missing?.total) answers['사라진 소리 맞힌 수'] = `${ear.missing.score}/${ear.missing.total}`; if (ear.copy && Array.isArray(ear.copy.tries)) answers['따라 만들기 확인 횟수'] = ear.copy.tries.map((t, i) => `${i + 1}번 문제 ${t}회`).join(', ');
  const con = {}, qs = store.qs; for (const id in qs) { const m = id.match(/^([^@]+)@(.+)$/); if (!m) continue; const a = (con[m[2]] ||= [0, 0]); a[1]++; if (qs[id].first) a[0]++; }
  const keys = Object.keys(con); if (keys.length) answers['개념별 처음에 바로 맞힌 문제'] = keys.map((k) => `${k} ${con[k][0]}/${con[k][1]}`).join(' · ');
  for (const s of SESSIONS) { const C = CHECKS[s.no]; if (!C) continue; const got = C.scenes.flatMap((x) => x.qs || []).map((id) => qs[id]).filter(Boolean); if (got.length) answers[`${s.no}차시 확인`] = `${got.filter((q) => q.first).length}/${C.scenes.flatMap((x) => x.qs || []).length} 바로 맞힘`; }
  const say = store.get('why'); if (say) answers['내 비트를 이렇게 만든 까닭'] = String(say).slice(0, 400); const beat = store.get('beatText'); if (beat) answers['내 비트 설명서'] = String(beat).slice(0, 400);
  answers['학습지 판'] = '2'; return { score: MISSIONS.length - wrong.length, total: MISSIONS.length, wrong, answers };
}
export function bindSubmit(app, btn) {
  if (!window.Classroom) { btn.hidden = true; return; } let busy = false;
  btn.addEventListener('click', async () => {
    if (busy) return; busy = true; btn.disabled = true; let p, r; try { p = payload(app.store); r = await Promise.race([window.Classroom.submit(p), new Promise((f) => setTimeout(() => f({ ok: false, late: true }), 30000))]); } catch { r = { ok: false }; } busy = false; btn.disabled = false;
    if (r && r.teacher) app.toast('교사 모드라 기록은 보내지 않았어요.'); else if (r && r.offline) app.toast('허브에 연결되지 않아 기록은 보내지 않았어요.'); else if (r && r.ok) { app.store.setSent(new Date().toISOString()); app.toast(`마친 레슨 ${p.score}/${p.total}개를 선생님께 보냈어요.`); } else app.toast('보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.', 4200);
  });
}
