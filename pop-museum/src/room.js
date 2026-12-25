/* 방: 왼쪽 벽에 연주되는 포스터(또는 큰 영상, 소리 단추), 오른쪽에 지금 할 일 하나 */
import { h, calm } from './util.js';
import { Deck, LAYERS } from './sound.js';
import { Poster, onStock } from './poster.js';
import { Strip } from './strip.js';
import { store } from './store.js';
import { stopFilms, pauseFilms } from './film.js';
import { lookFor, BLANK } from './eras.js';
import { filmWall } from './kit.js';
export class Stage {
  constructor(app) {
    this.app = app; this.deck = new Deck(); this.poster = new Poster(this.deck, { onpick: (k) => this.tap(k) }); this.strip = new Strip(this.deck, { tap: (k) => this.tap(k) }); this.poster.hide = () => this.strip.hid; /* 무늬를 가린 연주자는 포스터에서도 움직이지 않는다 */ this.hooks = [];
    this.playB = h('button.play', { type: 'button', on: { click: () => this.flip() } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, '듣기')); this.cap = h('p.poster-cap', { hidden: true }); this.poster.el.append(this.cap); this.under = h('div.under', {}, this.playB, this.strip.el); this.own = h('div.own', { hidden: true });
    this.wall = h('section.wall', { 'aria-label': '듣는 곳' }, this.poster.el, this.under, this.own); this.bench = h('section.bench', { tabindex: '-1', 'aria-label': '지금 할 일' }); this.el = h('main.room', {}, this.wall, this.bench);
    this.deck.listen(() => { const on = this.deck.playing; this.playB.dataset.on = on ? 1 : 0; this.playB.lastChild.textContent = on ? '멈추기' : '듣기'; if (on) { pauseFilms(); this.cx?.hush?.(); const c = this.cx; clearTimeout(this.ht); this.ht = setTimeout(() => { if (this.cx === c && this.deck.playing) c?.heard(); }, 1100); } this.touch(); this.hooks.forEach((f) => f()); });
  }
  tap(k) { if (!this.cx || this.cx.scene.lock || !this.deck.slot[k]) return; this.deck.toggle(k); /* 듣기 단추가 없는 화면에서는 멈출 길이 없으므로 그림이 소리를 새로 켜지 않는다 */ if (this.ear && !this.deck.playing && this.deck.on[k]) this.play(); }
  /* 듣기 단추가 보이는 화면인가 */
  get ear() { return !!this.cx && !this.cx.scene.mute && !this.under.hidden && !this.under.classList.contains('solo'); }
  async play(from) { const c = this.cx; this.app.hush(); this.playB.classList.add('wait'); const my = this.asks = (this.asks || 0) + 1; let ok = false; const job = this.deck.play(from ?? this.deck.rest ?? 0), n = this.deck.turn; try { ok = await job; } catch { if (n !== this.deck.turn) return null; /* 이미 다른 소리로 넘어갔다 */ this.app.toast('소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'); return false; } finally { if (my === this.asks) this.playB.classList.remove('wait'); } if (ok === false && !this.deck.playing && this.cx === c) this.app.toast('소리가 켜지지 않았어요. 듣기를 한 번 더 눌러 주세요.'); return ok; }
  /* 걸린 연주자가 있을 때만 듣기 단추를 보이고 포스터에 손가락 모양을 준다 */
  touch() { const any = LAYERS.some((k) => this.deck.slot[k]); this.playB.hidden = !any; this.poster.el.classList.toggle('can', any && !this.cx?.scene.lock); }
  flip() { if (this.deck.playing) this.deck.stop(); else this.play(); }
  quiet() { this.deck.stop(); stopFilms(); this.cx?.hush?.(); }
  /* 종이와 잉크를 간다. 이름이 없으면 아직 안 찍힌 빈 종이 */
  dress(look, keys) { let L = lookFor(look, keys) || BLANK; if (L.title?.fit && this.cx?.scene.plain && !this.cx.named) L = { ...L, title: null }; const S = document.body.style, sig = (look || '') + (L.title ? '' : '-') + (L === BLANK ? '' : JSON.stringify(L.art)); if (this.look === sig) return; this.look = sig; S.setProperty('--stock', L.stock); S.setProperty('--dark', L.dark); for (const k of LAYERS) S.setProperty('--' + k, onStock(L.ink[k] || L.dark, L.stock)); document.querySelector('meta[name=theme-color]')?.setAttribute('content', L.stock); this.cap.hidden = true; this.poster.el.classList.toggle('capped', !!L.cap); this.poster.show(L).then((ok) => { if (ok === null || this.look !== sig) return; if (ok) { this.cap.textContent = L.cap || ''; this.cap.hidden = !L.cap; } else this.look = ''; /* 못 받은 그림이 있으면 다음에 다시 받는다 */ }); }
  /* 판을 건다: 소리와 포스터를 함께. look을 null로 주면 그림은 감춘 채 소리만 */
  async hang(id, tag = 'ari', keys, look = id, on) { const D = this.deck; this.dress(look, keys); const sig = id + tag + JSON.stringify(keys || 0); if (this.sig === sig) { if (on) D.solo(on); return; } this.sig = sig; if (on) for (const k of LAYERS) D.on[k] = on.includes(k); try { if (!D.id) await D.set(id, tag, keys).load(); else if ((await D.change(id, tag, keys)) === false) { this.strip.face(); this.app.toast('소리가 켜지지 않았어요. 한 번 더 눌러 주세요.'); return false; } } catch { if (this.sig === sig) { this.sig = ''; this.deck.stop(); this.app.toast('소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'); } this.strip.face(); return false; } this.strip.face(); }
  open(room, i) {
    this.leave(); this.playB.classList.remove('wait'); const s = room.scenes[i], gates = []; let free = !!window.Classroom?.teacher || document.body.classList.contains('board');
    const cx = { app: this.app, stage: this, deck: this.deck, room, scene: s, i, key: `${room.id}/${i}`, hook: (f) => this.hooks.push(f), done: (quiet) => { store.see(cx.key); this.app.ready(quiet); if (!quiet) requestAnimationFrame(() => { const b = this.bench; if (b.scrollHeight > b.clientHeight + 8 && !b.querySelector('textarea:focus')) b.scrollTo({ top: b.scrollHeight, behavior: calm() ? 'auto' : 'smooth' }); }); },
      /* 소리를 한 번 들어야 고를 수 있다. hold가 켜져 있으면(견줄 소리가 여럿이면) 모두 들을 때까지 기다린다 */
      gate: (f) => { if (free) f(); else gates.push(f); }, heard: (all) => { if (free || cx.hold && !all) return; free = true; gates.splice(0).forEach((f) => f()); }, print: (ks) => this.strip.print(ks) };
    this.cx = cx; const pan = typeof s.pan === 'function' ? s.pan(cx) : s.pan === undefined ? (room.pan && !s.films ? [room.pan] : null) : s.pan; /* 영상 화면에는 멈출 단추가 없으니 방의 판을 걸지 않는다 */ if (!pan) { this.deck.stop(); this.deck.slot = {}; this.sig = ''; this.strip.face(); } /* 앞 방의 판을 내려놓는다. 안 그러면 포스터를 눌렀을 때 다른 시대의 소리가 난다 */ const own = s.films ? filmWall(cx, s.films) : s.wall ? s.wall(cx) : null;
    this.el.className = 'room' + (s.wide ? ' wide' : '') + (s.kind ? ' ' + s.kind : '') + (s.films ? ' tv' : ''); this.poster.el.hidden = !!(s.wide || s.films || s.bare); this.under.hidden = !!(s.wide || own && !s.both || s.nounder); this.under.classList.toggle('solo', !!(own || s.mute)); this.own.hidden = !own; this.own.replaceChildren(...(own ? [own] : [])); this.wall.hidden = !!s.wide;
    if (pan) { this.hang(pan[0], pan[1], pan[2], pan[3] === undefined ? pan[0] : pan[3], s.on || LAYERS); this.deck.machine(s.machine || 'clean'); const r = s.rate || 1; if (this.deck.rate !== r) this.deck.speed(r); } else this.dress(s.look || room.look || null);
    this.strip.veil(s.veil ? s.veil.filter(() => !(s.veilq || []).every((q) => store.q(q)?.ok)) : []); this.strip.el.hidden = !!s.nostrip; if (s.quiet) this.deck.stop();
    cx.ask = h('h1.ask', {}, s.ask || ''); const body = s.build ? s.build(cx) : null; this.bench.replaceChildren(...[cx.ask, s.sub ? h('p.sub', {}, s.sub) : null, s.body ? h('p.move', {}, h('b', {}, '몸으로'), ' ' + s.body) : null, h('div.work', {}, body)].filter(Boolean)); this.bench.scrollTop = 0; this.app.tip(s.tip); this.touch(); if (s.free) cx.done(true); if (!own && !s.wide) requestAnimationFrame(() => this.poster.fit(true));
  }
  leave() { this.hooks = []; clearTimeout(this.ht); stopFilms(); if (!this.deck.playing) this.deck.stop(); /* 불러오는 중이던 소리가 다음 방에서 울리지 않게 */ const c = this.cx; this.cx = null; if (c) { c.bye?.(); c.scene.leave?.(c); } this.own.replaceChildren(); this.bench.replaceChildren(); /* 첫 화면으로 나가면 방은 가려질 뿐이라, 비워 두어야 늦게 온 소리가 켜지지 않는다 */ }
}
