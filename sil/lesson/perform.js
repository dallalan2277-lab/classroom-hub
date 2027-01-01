// baroque/src/perform.js을 옮겨 왔어요(커밋 4c05e02의 것). [S3], [듣기] 표시가 붙은 곳만 달라요.
// 연주 듣기: 녹음 파일이나 화면이 악보대로 내는 소리로. 연주 영상이 있는 곡(live)은 '영상으로 듣기'로 바꿔 들을 수 있어요. 어느 쪽이든 draw(박)으로 조각이 따라가요
// [듣기] 원본은 영상이 먼저였어요. 2027-01-01 선생님 말씀("영상 없이 듣기를 메인으로 하고 영상 듣기는 서브로")으로, 화면마다 늘 영상 없이 시작하고 영상은 누른 화면에서만 열려요(A.film).
//   가수의 목소리가 영상에만 있는 <디도의 탄식>만은 영상이 먼저예요(video: true. 같은 날 선생님: "디도만 그렇게 해"). 유튜브가 안 열렸던 기기에서는 그다음부터 디도도 화면 소리로 시작해요(A.noVid). 보조 단추의 모습은 lesson.css의 .opt.alt
import { RECS } from './data/recs.js';
import { load, quiet, play, events, beatAt, secAt } from './act.js';
import { esc } from './ui.js';
import { Clip } from './clip.js';

export function perform(A, { rec, live, video, from = 0, end, bpm = 60, tempo, parts, draw, tick, done, what = '', label = '들어 보기', auto = false, slot, g = 1, focus }) {
  const S = A.S, R = RECS[rec] || {}, F = R.file, can = !!(live && R.yt); A.film = can && !!video && !A.noVid; let V = A.film ? R.yt : null; /* [듣기] */ const by = () => (V ? V.who : F ? F.who : what);
  const P = slot || A.play(`<button type="button" class="opt snd">${esc(label)}</button>${can ? `<button type="button" class="opt alt">${V ? '영상 없이 듣기' : '영상으로 듣기'}</button>` : ''}<p class="who">${esc(by())}</p>`), b = P.querySelector('.snd'), alt = P.querySelector('.alt'), who = P.querySelector('.who');
  let on = false, tape = null, last = from, turn = 0; if (F) S.fetchRec(rec); else if (can) A.pre(...new Set(parts.flatMap((p) => p.id))); /* [듣기] 영상 없이 들을 소리를 누르기 전에 받아 둬요 */
  const mine = () => A.clip && A.clip.own === h, set = (x) => { on = x; if (b) { b.classList.toggle('run', x); b.textContent = x ? '멈추기' : label; } };
  const stop = (fin) => { if (!on) return; set(false); if (mine()) { if (A.clip.wait) { A.clip.wait = false; A.where('', false); } /* 여는 중에 멈추면 '여는 중' 글도 지워요 */ if (A.short || (fin && A.port)) A.clip.free(); else A.clip.pause(); } tape && tape.stop(.2); tape = null; A.seq && A.seq.stop(); if (fin) { done && done(); last = from; } };
  // [듣기] 이 화면에서 영상으로 듣기로 했는지(A.film)에 맞춰요. 한 화면에 듣기 단추가 여럿이면('돌아오는 모두') 모두 함께 바뀌어요
  const tune = () => { V = can && A.film ? R.yt : null; if (who) who.textContent = by(); if (alt) alt.textContent = V ? '영상 없이 듣기' : '영상으로 듣기'; }, plain = () => { A.film = false; tune(); if (A.clip) A.clip.free(); };
  const film = () => {
    if (!A.clip || A.clip.id !== V.id) { if (A.clip) A.clip.free(); A.clip = new Clip(A, V.id, V.who); } const c = A.clip; c.own = h; c.wait = true; A.where('연주 영상을 여는 중이에요', false);
    c.play({ from: secAt(V.map, last), to: secAt(V.map, end), on: (x) => { if (!mine()) return; if (x) { c.wait = false; A.where('', false); if (!on) set(true); } else if (on) set(false); }, end: () => { if (mine()) stop(true); }, alt: () => { c.wait = false; set(false); A.noVid = true; plain(); A.where(''); start(last); }, fail: () => { c.wait = false; const w = on, t = '영상을 열 수 없어서 화면 소리로 들려줘요.'; set(false); A.noVid = true; plain(); A.where(t); if (w) start(last, t); } });
  };
  // turn: 소리를 기다리는 사이에 멈추거나 영상으로 바꾸면 앞 누름은 버려요(늦게 온 소리가 영상과 함께 울리지 않게). note: 소리가 나기 시작한 뒤에 보여 줄 말
  const start = async (at = last, note = '') => {
    const my = ++turn; set(true); if (focus) setTimeout(() => { const d = document.querySelector('#btDo'); if (d && !d.disabled && document.activeElement === b) d.focus({ preventScroll: true }); }, 400); last = at >= end - .1 ? from : at; S.unlock(); const gen = A.gen; A.quiet();
    tune(); if (V) { film(); return; }
    if (F) { A.where('소리를 준비하고 있어요', false); try { const t = await S.tape(rec, { from: secAt(F.map, last), to: secAt(F.map, end), g: (F.g || 1) * g, onend: () => stop(true) }); if (A.gen !== gen || !on || my !== turn) { t && t.stop(0); return; } if (!t) set(false); tape = t; } catch (e) { if (my !== turn) return; set(false); } A.where('', false); return; }
    quiet(load(A, ...new Set(parts.flatMap((p) => p.id))).then(() => { if (!on || my !== turn) return; play(A, { bpm, end, events: events(parts), onend: () => stop(true) }).start(last); if (note) { A.where(note); A.later(8000, () => { if (A.wt === note) A.where('', false); }); } }));
  };
  const pos = () => { if (V) { const t = mine() && on ? A.clip.pos : null; return t == null ? null : beatAt(V.map, t); } if (F) return tape ? beatAt(F.map, tape.pos) : null; return on && A.seq && A.seq.run ? A.seq.beat : null; };
  const h = { start, stop, get on() { return on; }, get beat() { return last; }, set beat(x) { last = x; }, seek(x) { last = x; if (on) { if (V) { start(x); return; } stop(); start(x); } }, pos };
  if (b) b.onclick = () => { if (on) stop(); else start(); }; if (alt) alt.onclick = () => { stop(); if (A.film) plain(); else { A.film = true; A.noVid = false; } start(); }; A.oncut = () => stop(); A.off.push(() => { if (mine()) A.clip.free(); });
  A.tick = (dt, t) => { if (mine()) A.clip.step(); const p = pos(); if (p != null) { last = Math.max(from, Math.min(end, p)); if (tempo && !V && !F && A.seq) A.seq.tempo(bpm * tempo(last)); draw && draw(last, dt); } tick && tick(dt, t, last, on); }; if (auto) start(from); return h;
}
