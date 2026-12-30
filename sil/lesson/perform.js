// baroque/src/perform.js을 옮겨 왔어요(커밋 4c05e02의 것). [S3] 표시가 붙은 곳만 달라요.
// 연주 듣기: 연주 영상(live)·녹음 파일·화면이 악보대로 내는 소리 가운데 하나로. 어느 쪽이든 draw(박)으로 조각이 따라가요
import { RECS } from './data/recs.js';
import { load, quiet, play, events, beatAt, secAt } from './act.js';
import { esc } from './ui.js';
import { Clip } from './clip.js';

export function perform(A, { rec, live, from = 0, end, bpm = 60, tempo, parts, draw, tick, done, what = '', label = '들어 보기', auto = false, slot, g = 1, focus }) {
  const S = A.S, R = RECS[rec] || {}, F = R.file; let V = live && !A.noVid ? R.yt : null; const by = () => (V ? V.who : F ? F.who : what);
  const P = slot || A.play(`<button type="button" class="opt snd">${esc(label)}</button>${live && R.yt ? `<button type="button" class="opt alt">${V ? '영상 없이 듣기' : '영상으로 듣기'}</button>` : ''}<p class="who">${esc(by())}</p>`), b = P.querySelector('.snd'), alt = P.querySelector('.alt'), who = P.querySelector('.who');
  let on = false, tape = null, last = from; if (F && !V) S.fetchRec(rec);
  const mine = () => A.clip && A.clip.own === h, set = (x) => { on = x; if (b) { b.classList.toggle('run', x); b.textContent = x ? '멈추기' : label; } };
  const stop = (fin) => { if (!on) return; set(false); if (mine()) { if (A.clip.wait) { A.clip.wait = false; A.where('', false); } /* 여는 중에 멈추면 '여는 중' 글도 지워요 */ if (A.short || (fin && A.port)) A.clip.free(); else A.clip.pause(); } tape && tape.stop(.2); tape = null; A.seq && A.seq.stop(); if (fin) { done && done(); last = from; } };
  const plain = () => { V = null; if (who) who.textContent = by(); if (alt) alt.textContent = '영상으로 듣기'; if (A.clip) A.clip.free(); };
  const film = () => {
    if (!A.clip || A.clip.id !== V.id) { if (A.clip) A.clip.free(); A.clip = new Clip(A, V.id, V.who); } const c = A.clip; c.own = h; c.wait = true; A.where('연주 영상을 여는 중이에요', false);
    c.play({ from: secAt(V.map, last), to: secAt(V.map, end), on: (x) => { if (!mine()) return; if (x) { c.wait = false; A.where('', false); if (!on) set(true); } else if (on) set(false); }, end: () => { if (mine()) stop(true); }, alt: () => { c.wait = false; set(false); A.noVid = true; plain(); A.where(''); start(last); }, fail: () => { c.wait = false; const w = on; set(false); A.noVid = true; plain(); A.where('영상을 열 수 없어서 화면 소리로 들려줘요.'); if (w) start(last); } });
  };
  const start = async (at = last) => {
    set(true); if (focus) setTimeout(() => { const d = document.querySelector('#btDo'); if (d && !d.disabled && document.activeElement === b) d.focus({ preventScroll: true }); }, 400); last = at >= end - .1 ? from : at; S.unlock(); const gen = A.gen; A.quiet();
    if (V && A.noVid) plain(); /* [S5] 한 화면에 듣기 단추가 여럿일 때('돌아오는 모두'), 하나에서 영상 없이 듣기로 했으면 나머지도 그렇게 */ if (V) { film(); return; }
    if (F) { A.where('소리를 준비하고 있어요', false); try { const t = await S.tape(rec, { from: secAt(F.map, last), to: secAt(F.map, end), g: (F.g || 1) * g, onend: () => stop(true) }); if (A.gen !== gen || !on) { t && t.stop(0); return; } if (!t) set(false); tape = t; } catch (e) { set(false); } A.where('', false); return; }
    quiet(load(A, ...new Set(parts.flatMap((p) => p.id))).then(() => { if (on) play(A, { bpm, end, events: events(parts), onend: () => stop(true) }).start(last); }));
  };
  const pos = () => { if (V) { const t = mine() && on ? A.clip.pos : null; return t == null ? null : beatAt(V.map, t); } if (F) return tape ? beatAt(F.map, tape.pos) : null; return on && A.seq && A.seq.run ? A.seq.beat : null; };
  const h = { start, stop, get on() { return on; }, get beat() { return last; }, set beat(x) { last = x; }, seek(x) { last = x; if (on) { if (V) { start(x); return; } stop(); start(x); } }, pos };
  if (b) b.onclick = () => { if (on) stop(); else start(); }; if (alt) alt.onclick = () => { stop(); if (V) { A.noVid = true; plain(); } else { A.noVid = false; V = R.yt; if (who) who.textContent = by(); alt.textContent = '영상 없이 듣기'; } start(); }; A.oncut = () => stop(); A.off.push(() => { if (mine()) A.clip.free(); });
  A.tick = (dt, t) => { if (mine()) A.clip.step(); const p = pos(); if (p != null) { last = Math.max(from, Math.min(end, p)); if (tempo && !V && !F && A.seq) A.seq.tempo(bpm * tempo(last)); draw && draw(last, dt); } tick && tick(dt, t, last, on); }; if (auto) start(from); return h;
}
