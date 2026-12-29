// orchestra/src/band.js(오케스트라 자유 연주)에서 옮겨 온 낱음 연주기. 바뀐 곳: 파일 자리, 맡은 일(role: 멜로디·화음·뜯기·베이스)마다 따로 크기를 맞추는 통로. 고치면 그쪽과 따로 관리해요
import { KEYS, MARK } from './keys.js';

export const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
// how: 소리 내는 법. bow 활, air 숨, pluck 뜯기, bar 나무판, drum 음높이 있는 북, hit 음높이 없는 타악기
// db: 악기 사이 크기 맞춤, br: [여릴 때, 셀 때] 으뜸음의 몇 배까지 밝게 열지, rel: 놓은 뒤 잦아드는 시간, wet: 울림
export const WAY = {
  piccolo: { how: 'air', db: -2.5, br: [3, 12], rel: .1 }, flute: { how: 'air', db: -1, br: [3, 14], rel: .12 }, oboe: { how: 'air', db: -1, br: [5, 20], rel: .09 }, clarinet: { how: 'air', db: -1, br: [3, 18], rel: .1 }, bassoon: { how: 'air', db: -1, br: [5, 30], rel: .1 },
  violin: { how: 'bow', db: -1, br: [4, 22], rel: .16 }, viola: { how: 'bow', db: -1, br: [4, 24], rel: .2 }, cello: { how: 'bow', db: -.5, br: [5, 34], rel: .2 }, bass: { how: 'bow', db: 1, br: [6, 44], rel: .22 }, harp: { how: 'pluck', db: -2, br: [5, 40], rel: .5 },
  horn: { how: 'air', db: -1, br: [2.2, 22], rel: .14 }, trumpet: { how: 'air', db: -1.5, br: [2.6, 24], rel: .1 }, trombone: { how: 'air', db: -1.5, br: [2.6, 30], rel: .11, slide: 1 }, tuba: { how: 'air', db: -1, br: [3, 26], rel: .14 },
  timpani: { how: 'drum', db: -1, rel: .5 }, xylophone: { how: 'bar', db: -4 }, bassdrum: { how: 'hit', db: -.5, rel: .5 }, cymbals: { how: 'hit', db: -5, rel: .9 }, tambourine: { how: 'hit', db: -5, rel: .16 }, triangle: { how: 'hit', db: -6, rel: .7 }, snare: { how: 'hit', db: -4, rel: .2 }, woodblock: { how: 'hit', db: -5 }, castanets: { how: 'hit', db: -6 }, tamtam: { how: 'hit', db: -3 }, whip: { how: 'hit', db: -5 },
};
const lin = (db) => Math.pow(10, db / 20), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), VER = 1;
// 떨림: 녹음은 곧게 펴 두고(audio/play/steady.py) 여기서 매번 조금씩 다르게 살려요. [음높이 흔들림(센트), 크기 흔들림]
const VIB = { piccolo: [6, .05], flute: [8, .08], oboe: [8, .04], clarinet: [0, 0], bassoon: [6, .03], violin: [12, .035], viola: [12, .035], cello: [12, .035], bass: [8, .03], horn: [0, 0], trumpet: [3, .02], trombone: [2, .02], tuba: [0, 0] }, CENT = .000578;

export class Band {
  constructor(S) { this.S = S; this.kits = new Map(); this.bus = new Map(); this.V = new Set(); this.lv = {}; this.big = S.lite ? 34e6 : 72e6; this.cap = S.lite ? 16 : 28; this.used = 0; }
  get on() { return this.S.on; }
  get C() { return this.S.ctx; }
  get now() { return this.S.ctx.currentTime; }
  // ---- 악기 준비: 받아서 풀고, 앞 여백을 표시음으로 재요
  load(id) {
    let k = this.kits.get(id); if (k) { k.at = ++this.used; return k.p; }
    k = { id, at: ++this.used, bytes: 0 }; this.kits.set(id, k);
    k.p = (async () => {
      const r = await fetch(`${this.S.base}a/${id}.m4a?v=${VER}`); if (!r.ok) throw new Error('소리 파일 ' + r.status); const a = await r.arrayBuffer(); if (!this.S.ctx) await this.S.unlock();
      const b = await new Promise((ok, no) => { const p = this.C.decodeAudioData(a, ok, no); if (p && p.catch) p.catch(no); }); if (this.kits.get(id) !== k) return k;
      const d = b.getChannelData(0), n = Math.floor(b.sampleRate * .09); let m = 0, j = 0; for (let i = 0; i < n; i++) { const v = Math.abs(d[i]); if (v > m) { m = v; j = i; } } k.off = m > .05 ? j / b.sampleRate - MARK : 0; k.skip = this.quick(id, d, b.sampleRate, k.off); k.b = b; k.bytes = b.length * 4; this.trim(id); return k;
    })(); k.p.catch(() => { if (this.kits.get(id) === k) this.kits.delete(id); }); return k.p;
  }
  // 시작이 느린 녹음은 앞의 아주 여린 부분을 건너뛰어 손끝에 바로 붙게 해요(가장 많아야 .04초)
  quick(id, d, sr, off) { const M = new Map(); for (const i of KEYS[id].g.sus || []) { const q = KEYS[id].n[i], a = Math.round((q[1] + off) * sr), l = Math.round((q[2] + off) * sr); let p = 0; for (let j = l; j < l + sr * .12; j++) p = Math.max(p, Math.abs(d[j] || 0)); let j = a; const z = a + sr * .06; while (j < z && Math.abs(d[j]) < p * .12) j++; const t = (j - a) / sr; if (t > .012) M.set(q, Math.min(.04, t - .008)); } return M; }
  ready(id) { const k = this.kits.get(id); return !!(k && k.b); }
  // 오래 안 쓴 악기부터 비워요. 지금 무대에 있는 악기(keep)와 울리는 악기는 그대로
  trim(id) { let sum = 0; for (const k of this.kits.values()) sum += k.bytes; const busy = new Set([...this.V].map((v) => v.id)); for (const k of [...this.kits.values()].sort((a, b) => a.at - b.at)) { if (sum <= this.big) break; if (!k.b || k.id === id || busy.has(k.id) || (this.keep && this.keep(k.id))) continue; this.kits.delete(k.id); sum -= k.bytes; } }
  desk(id, role = '') {
    let d = this.bus.get(id + role); if (d) return d; const C = this.C, g = C.createGain(), p = C.createStereoPanner ? C.createStereoPanner() : null, w = C.createGain(); g.gain.value = lin(WAY[id].db + 8.5 + ((this.mix && (this.mix[role] || 0) + (this.mix[id + role] || 0)) || 0)); w.gain.value = .85; if (!this.sum) { this.sum = C.createGain(); this.sum.connect(this.S.dry); this.sumW = C.createGain(); this.sumW.connect(this.S.wet); } if (p) { g.connect(p); p.connect(this.sum); } else g.connect(this.sum); g.connect(w); w.connect(this.sumW); d = { g, p, w, id }; this.bus.set(id + role, d); const o = role && this.bus.get(id); if (o && o.x && p) { d.x = o.x; p.pan.value = clamp(o.x, -.7, .7); } return d;
  }
  // 함께 울리는 악기가 많아지면 전체를 조금씩 낮춰요(둘이면 -2, 넷이면 -5데시벨쯤). 화면마다 한 번
  even() { if (!this.sum) return; const n = Math.max(1, new Set([...this.V].filter((v) => !v.over).map((v) => v.id + (v.no || 0))).size), g = Math.pow(n, -.4); if (Math.abs(g - (this.ev || 1)) < .02) return; this.ev = g; for (const s of [this.sum, this.sumW]) s.gain.setTargetAtTime(g, this.now, .12); }
  pan(id, x) { for (const d of this.bus.values()) if (d.id === id && d.p && Math.abs((d.x || 0) - x) > .04) { d.x = x; d.p.pan.setTargetAtTime(clamp(x, -.7, .7), this.now, .1); } }
  near(k, grp, m) { const L = k.g || KEYS[k.id].g[grp]; let b = null, e = 99; for (const i of L) { const q = KEYS[k.id].n[i], d = Math.abs(q[0] - m); if (d < e) { e = d; b = q; } } return b; }
  // ---- 명령 하나를 at초에. 돌려주는 것은 이어서 부릴 소리(없으면 null)
  hold(id, m, s, at, o = {}) { const k = this.kits.get(id); if (!k || !k.b || !this.S.on) return null; this.room(); return new Held(this, k, m, s, at || this.now, o); }
  // 뜯기·치기: grp는 KEYS의 소리 내는 법, m이 없으면 세기로 골라요
  ping(id, grp, m, s, at, { ring, seat, role } = {}) {
    const k = this.kits.get(id), G = KEYS[id].g[grp]; if (!k || !k.b || !G || !this.S.on) return null; this.room(); at = Math.max(at || 0, this.now); let q, r = 1;
    if (m != null) { let L = G.filter((i) => KEYS[id].n[i][0]); const best = Math.min(...L.map((i) => Math.abs(KEYS[id].n[i][0] - m))); L = L.filter((i) => Math.abs(KEYS[id].n[i][0] - m) < best + .3); const j = L.length > 1 ? (s < .45 ? 0 : 1 + (this.rr = (this.rr || 0) + 1) % (L.length - 1)) : 0; q = KEYS[id].n[L[j]]; r = Math.pow(2, (m - q[0]) / 12); }
    else { const n = G.length, w = s * (n - 1); let j = Math.round(w + (Math.random() - .5) * .9); j = clamp(j, 0, n - 1); if (j === k.last && n > 1) j = j + 1 < n && (w > j || !j) ? j + 1 : Math.max(0, j - 1); k.last = j; q = KEYS[id].n[G[j]]; }
    return new Ping(this, k, q, r * Math.pow(2, (Math.random() - .5) * .06 / 12), m, s, at, ring, seat, role);
  }
  // 떨림(1초에 5~6번)과 느린 흔들림. 여덟 초를 한 번 만들어 두고 음마다 다른 자리에서 틀어요
  life() {
    if (this.lf && this.lf.C === this.C) return this.lf; const sr = 22050, T = 8, n = sr * T, C = this.C, w = 2 * Math.PI / T, one = (f) => { const b = C.createBuffer(1, n, sr), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = f(i / sr); return b; };
    return this.lf = { C, v: one((t) => Math.sin(w * 44 * t + 1.6 * Math.sin(w * 3 * t) + .9 * Math.sin(w * 7 * t + 1)) * (.8 + .16 * Math.sin(w * 2 * t + .6) + .1 * Math.sin(w * 5 * t))), d: one((t) => (Math.sin(w * 3 * t) + Math.sin(w * 5 * t + 2) + .8 * Math.sin(w * 11 * t + 4) + .5 * Math.sin(w * 19 * t + 1)) / 2.4) };
  }
  // 자리가 모자라면 가장 여린 것부터 비켜요
  room() { if (this.V.size < this.cap) return; let w = null, e = 9; const t = this.now; for (const v of this.V) { const l = (v.t0 > t ? 1.2 : v.level(t)) + (v.held && !v.over ? 2 : 0); /* 곧 울릴 예약음은 남겨 둬요 */ if (l < e) { e = l; w = v; } } if (w) w.kill(); }
  // 같은 자리(하프 줄·나무판·북)를 다시 치면 앞 울림을 눌러요
  damp(id, seat, at, f = .05) { for (const v of this.V) if (!v.held && v.id === id && (seat == null || v.seat === seat) && v.t0 < at - .004) v.end(at, f); }
  // 무대에서 내려간 악기의 남은 울림을 거둬요
  hush(id, no, f = .3) { if (this.on) for (const v of [...this.V]) if ((v.no || 0) === no && (!id || (v.id === id && !v.held))) v.halt(f); }
  flush() { this.kits.clear(); }
  silence(f = .05) { if (!this.S.ctx) return; for (const v of [...this.V]) { v.halt(f); if (!this.S.on) v.gone(); } }
  levels(out = {}) { for (const k in out) out[k] = 0; if (!this.S.on) return out; this.even(); const t = this.now; for (const v of this.V) { const l = v.level(t); if (l > (out[v.id] || 0)) out[v.id] = l; } return out; }
}

// 이어지는 소리: 활과 숨, 굴려 치기
class Held {
  constructor(B, k, m, s, at, { grp = 'sus', soft = 0, seat, role } = {}) {
    const C = B.C, W = this.W = WAY[k.id]; Object.assign(this, { B, k, role, id: k.id, m, s, grp, held: true, t0: at, src: [], seat }); this.f = C.createBiquadFilter(); this.f.type = 'lowpass'; this.f.Q.value = .4; this.a = C.createGain(); this.f.connect(this.a); if (grp === 'sus' && VIB[k.id]) this.alive(at); else this.a.connect(B.desk(k.id, role).g);
    this.f.frequency.value = this.cut(s, m); this.a.gain.value = 0; if (soft) this.a.gain.setTargetAtTime(this.amp(s), at, soft / 3); else this.a.gain.setValueAtTime(this.amp(s), at); this.q = B.near(k, grp, m); this.spin(this.q, m, at, soft ? this.q[2] - this.q[1] : 0, soft ? .03 : .004); this.lv = 0; this.lt = at; this.env = [[at, s]]; this.gl = 0; B.V.add(this);
  }
  // 살아 있는 소리: 떨림은 음이 자리 잡은 뒤에 천천히 깊어져요
  alive(at) {
    const C = this.B.C, L = this.B.life(), [c, am] = VIB[this.id], mk = (b, r) => { const s = C.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = r; s.start(at, Math.random() * 7.9); return s; }, link = (s, v, to) => { const g = C.createGain(); g.gain.value = v; s.connect(g); if (to) g.connect(to); return g; };
    this.l = C.createGain(); this.a.connect(this.l); this.l.connect(this.B.desk(this.id, this.role).g); const d = mk(L.d, .85 + Math.random() * .3); this.mod = [d]; this.dg = link(d, 2.6 * CENT, null); this.ln = [this.dg, link(d, .055, this.l.gain)];
    if (c) { const v = mk(L.v, .94 + Math.random() * .12), g = this.vg = link(v, 0, null), h = this.vh = link(v, 0, this.l.gain); this.vd = c * CENT; this.va = am; this.mod.push(v); this.ln.push(g, h); this.deepen(at + .2); }
  }
  deepen(at) { this.vg.gain.setTargetAtTime(this.vd, at, .2); this.vh.gain.setTargetAtTime(this.va, at, .2); }
  // 손가락으로 직접 떨 때는 저절로 떨리는 것을 거둬요
  calm(at) { if (!this.vg || at - (this.cm || -9) < .2) return; this.cm = at; for (const g of [this.vg, this.vh]) { g.gain.cancelScheduledValues(at); g.gain.setTargetAtTime(0, at, .05); } this.deepen(at + .6); }
  amp(s) { return s <= .01 ? 0 : lin(-16 * (1 - s)); }
  cut(s, m) { const b = this.W.br; if (!b || !m) return clamp(1500 + 16000 * s * s, 900, 19000); return clamp(hz(m) * (b[0] + (b[1] - b[0]) * Math.pow(s, 1.7)), 420, 19000); }
  spin(q, m, at, off, fade) {
    const C = this.B.C, s = C.createBufferSource(), g = C.createGain(), d = this.k.off; s.buffer = this.k.b; s.loop = true; s.loopStart = q[2] + d; s.loopEnd = q[3] + d; s.playbackRate.value = m ? Math.pow(2, (m - q[0]) / 12) : 1; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(q[5] || 1, at + fade); s.connect(g); g.connect(this.f); if (this.dg) this.dg.connect(s.playbackRate); if (this.vg) this.vg.connect(s.playbackRate); s.start(at, Math.max(0, q[1] + d + (off || (this.k.skip && this.k.skip.get(q)) || 0))); const u = { s, g, q, at, fade }; this.src.push(u); this.u = u;
    s.onended = () => { try { g.disconnect(); s.disconnect(); if (this.l) for (const x of [this.dg, this.vg]) x && x.disconnect(s.playbackRate); } catch (e) { /* */ } this.src = this.src.filter((x) => x !== u); if (!this.src.length) this.gone(); }; return u;
  }
  // 아직 커지는 중이었으면 커지던 그 크기에서부터 줄여요(딸깍 소리가 나지 않게)
  drop(u, at, f) {
    const G = u.g.gain, F = u.q[5] || 1, p = (at - u.at) / u.fade; if (p <= .02) { G.cancelScheduledValues(u.at); G.setValueAtTime(0, u.at); try { u.s.stop(at + .01); } catch (e) { /* */ } return; }
    G.cancelScheduledValues(at); if (p > 1) G.setValueAtTime(F, at); else G.linearRampToValueAtTime(F * p, at); G.linearRampToValueAtTime(0, at + f); try { u.s.stop(at + f + .02); } catch (e) { /* */ } }
  // 이어서 다른 음으로(숨을 끊지 않고): 시작 부분은 건너뛰고 겹쳐 넘겨요
  to(m, at, f = .045, bite) { if (this.over) return; at = Math.max(at || 0, this.B.now); const u = this.u; if (at < this.t0 + .03) at = this.t0 + .03; this.m = m; this.q = this.B.near(this.k, this.grp, m); this.spin(this.q, m, at, bite ? 0 : Math.max(0, this.q[2] - this.q[1] - .02), f); this.drop(u, at, f * 1.15); this.f.frequency.setTargetAtTime(this.cut(this.s, m), at, .02); this.B.trimSrc(this); }
  // 미끄러지기: 소리를 끊지 않고 음높이만. 너무 멀어지면 가까운 녹음으로 갈아타요
  bend(m, at, k = .016) { if (this.over) return; at = Math.max(at || 0, this.B.now); if (Math.abs(m - Math.round(m)) > .08) this.calm(at); const q = this.B.near(this.k, this.grp, m); if (q !== this.u.q && Math.abs(q[0] - m) + .7 < Math.abs(this.u.q[0] - m)) { const u = this.u; this.q = q; this.spin(q, this.m, at, Math.max(0, q[2] - q[1] - .02), .07); this.drop(u, at, .08); } this.m = m; for (const u of this.src) u.s.playbackRate.setTargetAtTime(Math.pow(2, (m - u.q[0]) / 12), at, k); }
  press(s, at, k = .04) { if (this.over || Math.abs(s - this.s) < .015) return; at = Math.max(at || 0, this.B.now); this.s = s; this.env.push([at, s]); this.a.gain.setTargetAtTime(this.amp(s), at, k); this.f.frequency.setTargetAtTime(this.cut(s, this.m), at, k * 1.2); }
  end(at, f) { if (this.over) return; at = Math.max(at || 0, this.B.now); if (at < this.t0) { this.drop0(); return; } f = f || this.W.rel || .12; this.over = at; this.env.push([at, 0]); this.a.gain.setTargetAtTime(0, at, f / 2.6); for (const u of this.src) try { u.s.stop(at + f * 2.6); } catch (e) { /* */ } }
  kill() { this.halt(.02); this.B.V.delete(this); }
  // 미리 잡아 둔 끝맺음까지 지우고 지금 바로 멈추기
  halt(f = .05) { const t = this.B.now; if (t < this.t0) { this.drop0(); return; } this.over = t; this.env = [[t, 0]]; try { this.a.gain.cancelScheduledValues(t); this.a.gain.setTargetAtTime(0, t, f / 2.6); for (const u of this.src) u.s.stop(t + f * 2.6); } catch (e) { this.gone(); } }
  drop0() { this.over = this.B.now; for (const u of this.src) try { u.s.stop(); } catch (e) { /* */ } this.gone(); } // 예약만 해 두고 아직 울리지 않은 소리는 없던 일로
  gone() { this.B.V.delete(this); try { this.a.disconnect(); this.f.disconnect(); if (this.l) { this.l.disconnect(); for (const s of this.mod) { s.stop(); s.disconnect(); } for (const g of this.ln) g.disconnect(); this.l = null; } } catch (e) { /* */ } }
  // 빛의 크기: 소리를 따로 재지 않고 손짓에서 그대로 셈해요
  level(t) { while (this.env.length && this.env[0][0] <= t) { const s = this.env.shift()[1]; this.gl = s <= .01 ? 0 : .28 + .72 * s; } const d = t - this.lt; if (d > 0) { this.lv += (this.gl - this.lv) * (1 - Math.exp(-d / (this.gl > this.lv ? .045 : .13))); this.lt = t; } return this.lv; }
}
const TAU = { harp: .9, xylophone: .16, timpani: .55, bassdrum: .6, cymbals: 1.1, tambourine: .16, triangle: 1.1, snare: .13, woodblock: .07, castanets: .07, tamtam: 2.4, whip: .08 };
// 한 번 울리고 잦아드는 소리: 뜯기와 치기
class Ping {
  constructor(B, k, q, r, m, s, at, ring, seat, role) {
    const C = B.C; Object.assign(this, { B, k, id: k.id, m, s, t0: at, seat, tau: (TAU[k.id] || .28) * (ring ? Math.min(1, ring) : 1) }); const src = this.src = C.createBufferSource(), a = this.a = C.createGain(), W = WAY[k.id]; src.buffer = k.b; src.playbackRate.value = r; a.gain.value = lin(-17 * (1 - s)) * (q[5] || 1);
    if (s < .8) { const f = this.f = C.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .3; f.frequency.value = m && W.br ? clamp(hz(m) * (W.br[0] + (W.br[1] - W.br[0]) * Math.pow(s / .8, 1.4)), 900, 19000) : 2600 + 15000 * Math.pow(s / .8, 1.6); src.connect(f); f.connect(a); } else src.connect(a);
    a.connect(B.desk(k.id, role).g); src.start(at, Math.max(0, q[1] + k.off), q[4] - q[1]); src.onended = () => this.gone(); B.V.add(this); if (ring) this.end(at + ring, .12);
  }
  end(at, f = .08) { at = Math.max(at || 0, this.B.now); if (this.over && this.over <= at) return; if (at < this.t0) { this.over = at; try { this.src.stop(); } catch (e) { /* */ } this.gone(); return; } this.over = at; this.a.gain.setTargetAtTime(0, at, f / 2.6); try { this.src.stop(at + f * 2.6); } catch (e) { /* */ } }
  halt(f = .05) { const t = this.B.now; if (t < this.t0) { this.over = t; try { this.src.stop(); } catch (e) { /* */ } this.gone(); return; } this.over = t; try { this.a.gain.cancelScheduledValues(t); this.a.gain.setTargetAtTime(0, t, f / 2.6); this.src.stop(t + f * 2.6); } catch (e) { this.gone(); } }
  kill() { this.over = this.B.now; try { this.a.gain.setTargetAtTime(0, this.B.now, .008); this.src.stop(this.B.now + .05); } catch (e) { this.gone(); } this.B.V.delete(this); }
  gone() { this.B.V.delete(this); try { this.a.disconnect(); this.f && this.f.disconnect(); } catch (e) { /* */ } }
  level(t) { if (t < this.t0) return 0; const o = this.over && t > this.over ? Math.exp(-(t - this.over) / .06) : 1; return (.35 + .65 * this.s) * Math.exp(-(t - this.t0) / this.tau) * o; }
}
// 미끄러지며 음을 빨리 바꿀 때 남은 겹침이 쌓이지 않게(이미 거의 사라진 것부터. 미리 잡아 둔 음은 건드리지 않아요)
Band.prototype.trimSrc = function (v) { const t = this.now, L = v.src.filter((u) => u.at <= t); for (const u of L.slice(0, Math.max(0, L.length - 5))) try { u.s.stop(); } catch (e) { /* */ } };
