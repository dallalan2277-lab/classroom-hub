/* 이어 붙이기: 여러 판의 마디를 잘라 정한 순서대로 빈틈없이 울린다.
   소리 단추(pads)의 old 자리와 포스터의 deck 자리에 그대로 꽂힌다. 한 번에 하나만 울리도록 부르는 쪽에서 hush로 끈다 */
import { ac, wake, sample, shot, info, near, mainOut, LAYERS } from '../sound.js';
const PRE = .15; export const ALL = { drum: true, bass: true, chord: true, mel: true }; const nm = (p, f) => `${p.id}-${p.tag}-${f}`;
/* 조각 p: {id 판, tag 벌, from 시작 마디, bars 마디 수, on:[켤 연주자](빈 배열이면 침묵), key:{층:다른 파일}, gain, cut 마지막에 비울 박 수, name} */
export class Reel {
  constructor(list = []) { this.make = typeof list === 'function' ? list : null; this.list = this.make ? [] : list; this.subs = new Set(); this.turn = 0; this.jobs = []; this.k = 0; this.T = []; this.playing = false; }
  listen(f) { this.subs.add(f); return () => this.subs.delete(f); }
  say(w) { this.subs.forEach((f) => f(w)); }
  lay(p) { const I = info(p.id, p.tag); return (p.on || LAYERS).map((k) => [k, p.key?.[k] || k]).filter((e) => I?.lay[e[1]]); }
  bar(p) { const I = info(p.id, p.tag); return I.sec / I.bars; }
  len(p) { return p.bars * this.bar(p); }
  get secs() { return this.list.reduce((s, p) => s + this.len(p), 0); }
  /* 포스터가 읽는 값: 지금 조각에서 울리는 연주자와 칸 */
  get cur() { return this.list[this.k]; }
  get on() { return ALL; }
  get slot() { const p = this.cur; if (!p) return {}; return Object.fromEntries((this.playing ? this.lay(p) : LAYERS.filter((k) => info(p.id, p.tag)?.lay[k]).map((k) => [k, k])).map(([k, f]) => [k, { id: p.id, tag: p.tag, key: f }])); }
  get beats() { return info(this.cur?.id, this.cur?.tag)?.beats || 4; }
  get step() { const p = this.cur; if (!p || !this.playing) return 0; return Math.floor(((p.from || 0) + Math.max(0, ac().currentTime - this.T[this.k]) / this.bar(p)) * this.beats * 4); }
  /* 조각 안에서 지금 어디인가(0~1) */
  get part() { const p = this.cur; return p && this.playing ? Math.min(1, Math.max(0, ac().currentTime - this.T[this.k]) / this.len(p)) : 0; }
  async play(k = 0) {
    const turn = ++this.turn; this.cut(); if (this.make) this.list = this.make(); const L = this.list; if (!L.length) return false; L.forEach((p) => { p.tag = near(p.id, p.tag); });
    const names = [...new Set(L.flatMap((p) => this.lay(p).map((e) => nm(p, e[1]))))], got = await Promise.all(names.map(sample)); /* 그사이 멈췄으면 null, 소리 장치가 안 깨어나면 false */ if (turn !== this.turn) return null; const up = await wake(); if (turn !== this.turn) return null; if (!up) return false;
    this.buf = Object.fromEntries(names.map((n, i) => [n, got[i]])); this.k = this.next = k; this.T = []; let t = ac().currentTime + .07; for (let i = k; i < L.length; i++) { this.T[i] = t; t += this.len(L[i]); } this.end = t; this.playing = true; this.pump(); this.say('play'); return true;
  }
  pump() {
    clearTimeout(this.tm); if (!this.playing) return; const c = ac().currentTime; while (this.next < this.list.length && this.T[this.next] < c + .8) this.put(this.next++);
    let i = this.k; while (i + 1 < this.list.length && this.T[i + 1] <= c + .02) i++; if (i !== this.k) { this.k = i; this.say('piece'); } if (c >= this.end) return this.stop('end'); this.tm = setTimeout(() => this.pump(), 50);
  }
  put(i) {
    const p = this.list[i], bar = this.bar(p), I = info(p.id, p.tag), stop = p.bars - (p.cut || 0) / I.beats; this.jobs = this.jobs.filter((j) => j.till > ac().currentTime);
    for (const [, f] of this.lay(p)) for (let b = 0; b < stop;) { const at = ((p.from || 0) + b) % I.bars, n = Math.min(stop - b, I.bars - at), j = shot(this.buf[nm(p, f)], { at: this.T[i] + b * bar, from: PRE + at * bar, dur: n * bar, gain: p.gain ?? 1, to: p.to || mainOut() }); j.till = this.T[i] + (b + n) * bar + .1; this.jobs.push(j); b += n; }
  }
  cut() { this.jobs.forEach((j) => j.stop()); this.jobs = []; }
  stop(why = 'stop') { this.turn++; clearTimeout(this.tm); if (!this.playing) return; this.playing = false; this.cut(); this.buf = {}; /* 큰 소리 묶음을 붙들고 있지 않는다. 다시 틀면 새로 가져온다 */ this.say(why); }
}
/* 포스터를 이 장치에 맞춰 움직이게 한다. 떠날 때 돌려놓는 함수를 준다 */
export function ride(cx, D) { const P = cx.stage.poster, was = P.deck; P.deck = D; const go = () => { P.dirty = true; P.go(); }, un = D.listen(go); go(); return () => { un(); P.deck = was; }; }
/* 귀로 가리기와 견주기에서 쓰는 벌: 새 노래 벌이 모두 있으면 그것을, 하나라도 없으면 모두 아리랑으로 맞춘다 */
export const same = (ids) => (ids.every((id) => info(id, 'nmix')) ? 'nmix' : 'mix');
