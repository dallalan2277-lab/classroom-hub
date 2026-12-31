// 마지막 직조. 네 시간 동안 물든 실이 한 가닥에서 풀려 날실이 되고, 다섯 씨실을 하나씩 건네 내 천을 짜요. 끝에는 모든 날실이 걸려 있던 윗줄을 당겨요. 맨 처음에 당긴 그 실이에요.
// 교사 화면(?teacher)에는 칠판이 더 있어요: 모둠이 부르는 번호가 한 단씩 천이 되고, 함께 울리면 카논이 돼요.
//
// 학생마다 다른 천이라 엔진의 두 모양 사이를 옮기는 방식으로는 그릴 수 없어요. 그래서 걸음의 draw에서 제 무대를 그려요(바람을 넣는 사람과 같은 방식).
//   weaving-parts.js   재료: 곡과 장면, 기록 읽기        weaving-fabric.js  실의 자리를 셈하는 곳
//   weaving-stage.js   보는 눈, 판화, 3D로 그리기         weaving-flat.js    3D가 안 되는 기기의 그리기
//   weaving-song.js    건넬 때 나는 소리와 우리 반 카논    weaving-board.js   칠판에 넣은 번호를 숫자로 보여 주는 장부
// 엔진의 실은 첫 걸음과 끝의 세 걸음에만 보여요. 기록(store.d)은 읽기만 하고, 다 짠 뒤에 done.weaving만 적어요.
import { cl, ez, mix, sm } from '../gl.js'; import { dyed, F as FL } from '../shape.js'; import { ORDER, RAW } from '../order.js'; import { pluck, pull } from '../hands.js'; import { store } from '../../lesson/ui.js'; import { flying, unsent } from '../../lesson/submit.js';
import { PACH, WARP, WEFT, material } from './weaving-parts.js'; import { Fabric, GILT, IVORY, L3, NW, PC, PULL, RB, RAWC, WZ, rgb, shapeOf, zone } from './weaving-fabric.js';
import { ART, Eye, Stage, art, load } from './weaving-stage.js'; import { Flat } from './weaving-flat.js'; import { Canon, Hand } from './weaving-song.js'; import { CSS as LED, Ledger, NTH as TH, recall, remember } from './weaving-board.js';
const $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, clock = () => performance.now(), DYE = '#a9cc3f', TEACH = !!(window.Classroom && window.Classroom.teacher); // DYE: 앞 자리에서 받는 쑥색(js/order.js)
const T2 = (b, s = '', w = '') => `<p class="b">${b}</p>` + (s && `<p class="s">${s}</p>`) + (w && `<p class="w">${w}</p>`), GW = NW / 48, GR = RB / 8; // 실 세 가닥이 한 음이에요

// ---- 무대에서 일어나는 일. G는 장면 내내, u는 걸음마다 새로
const F = new Fabric(), eye = new Eye(); let M = null, C = null, stage = null, flat = null, u = {}, me = '', cc = null, time = 0;
// on 이 장면이 화면에 있는지, pr 매달린 판화 { k, a 밝기, from 들어온 쪽, u 들어온 정도, tie 이끄는 단 }, rows 칠판에 넣은 번호, board 칠판의 천을 보는 중인지, eng 엔진의 실이 보이는 정도, mine 내 실이 보이는 정도, all 남은 실을 한 번에 건넜는지
const G = { on: false, pr: null, rows: [], board: false, eng: 0, mine: 1, all: false, ties: [], prints: [], knots: [], labels: [], digits: false, rec: null, demo: false, LP: [0, 2, 5], tw: 0, lull: false, tall: false, fit: 1, kept: false, due: 0, held: [] }; // kept 앞에 넣은 번호가 남아 있다고 말할지, due '다른 모둠 먼저'로 고른 모둠의 번호, held 보기 번호로 듣는 동안 맡아 둔 덜 찬 단
const port = () => cc.w / cc.h < .95, low = () => !port() && cc.h < 520, px = (P) => { const s = eye.spot(P); return [s[0] * cc.w, s[1] * cc.h]; };
// 칠판에서는 천을 오른쪽으로 비켜 세워 모둠의 이름이 천 바깥에 서게 해요. 좁은 휴대폰에서는 천의 양옆을 넓게 비워요. 매듭이 화면 끝에 붙으면 손가락이 '뒤로 가기'가 돼요
const slim = () => port() && cc.w < 600, EY = () => { const s = F.S, B = G.board, y = (s.y0 - .5 + s.y2) / 2 + .1, o = { e: .02, at: [0, y, 0] }; return port() ? { ...o, ht: 9.6, wd: B ? 8.6 : slim() ? 8.2 : 7.6, sh: B ? [.07, .40] : [0, .34] } : low() ? { ...o, ht: 7.9, wd: 11.5, sh: [.30, 0] } : { ...o, ht: 8.1, wd: B ? 13.2 : 12.2, sh: [B ? .33 : .27, .02] }; };
function lens(c) { cc = c; if (G.tall !== port() || !F.C) { G.tall = port(); F.S = shapeOf(G.tall); F.mid = G.tall ? .64 : .5; F.frame(); } eye.E = EY(); eye.look(c.w, c.h); if (G.fit < 1 && (port() || low())) { const E = eye.E, k = 1 - G.fit, [x, y] = [eye.spot([F.S.hw, 0, 0])[0], eye.spot([0, F.S.y2, 0])[1]]; eye.E = { ...E, ht: E.ht / G.fit, wd: E.wd / G.fit, sh: [port() ? E.sh[0] : E.sh[0] + 2 * (x - .5 - E.sh[0] / 2) * k, E.sh[1] + 2 * (.5 - E.sh[1] / 2 - y) * k] }; eye.look(c.w, c.h); } }
// 글이나 단추가 천을 덮을 만하면 베틀을 그만큼 줄여요. 세로 화면은 위 끝을 그대로 두고 글 위까지, 낮은 화면은 오른쪽 위를 그대로 두고 단추 위, 글 옆까지. 손이 닿아 있는 동안에는 바꾸지 않아요
function room(c, dt) {
  if (!port() && !low()) { G.fit = 1; return; } if (c.st.held || c.st.mode === 'auto') return; let to = 1;
  if (!['v-first', 'v-again', 'v-end'].includes(me)) {
    const box = say.textContent ? say : pad && !pad.hidden ? pad : null; if (!box) return; const S = F.S, at = (x, y) => eye.spot([x, y, 0]); eye.E = EY(); eye.look(c.w, c.h); const t = at(0, S.y2)[1];
    if (port()) to = ((box.getBoundingClientRect().top - 8) / c.h - t) / (at(0, S.y0 - .45)[1] - t); else { const r = at(S.hw, 0)[0]; to = Math.min(((nav.getBoundingClientRect().top - 4) / c.h - t) / (at(0, S.y0 - .1)[1] - t), (r - say.parentElement.getBoundingClientRect().left / c.w - .39) / (r - at(-S.hw - (G.board ? 1.3 : .35), 0)[0])); }
  }
  to = cl(to, .5, 1); G.fit += (to - G.fit) * (1 - Math.exp(-dt * (calm ? 40 : 4))); if (Math.abs(to - G.fit) < .002) G.fit = to;
}
const ease = (k, to, r, dt) => { F.o[k] += (to - F.o[k]) * (1 - Math.exp(-dt * (calm ? 40 : r))); };
// 실 한 가닥이 놓이는 자리: 엔진의 실과 같은 곳(js/order.js의 ONE)
const one = () => { const k = 1.04, x = .085 * k / (cc.w / cc.h); return [eye.at(.5 - x, .5 + .5 * k, 8), eye.at(.5 + x, .5 - .5 * k, 8)]; };

// ---- 화면에 얹는 것: 곡과 사람의 이름(span), 번호 여덟 개(i), 둘째 단추, 칠판의 번호판
const act = $('#act'), nav = $('#nav'), say = $('#say'), tip = $('#tip'); let layer = null, sub = null, pad = null, led = null, memo = null, keys = [];
const CSS = `#vl{position:fixed;inset:0;pointer-events:none}#vl>*{position:absolute;left:0;top:0;opacity:0;white-space:nowrap;font-weight:800;font-style:normal;transition:opacity .25s;text-shadow:0 0 2px #000,0 0 3px #000,0 0 6px #000,0 0 9px #000,0 0 16px #000,0 0 16px #000}#vl span{font-size:clamp(16px,1.25vw,23px)}#vl .on{color:var(--a)}
#vl span::before,body.vt #tip::before{content:'';position:absolute;inset:-.35em -.9em;z-index:-1;background:radial-gradient(closest-side,rgba(6,5,5,.9),rgba(6,5,5,.78) 62%,transparent)}
#vl i{font-size:clamp(18px,1.7vw,32px);color:var(--a);line-height:1.1;padding:.1em .42em;background:radial-gradient(closest-side,rgba(6,5,5,.9),rgba(6,5,5,.8) 62%,transparent)}#vl b{transition:none;left:auto;right:0}#vl b:nth-of-type(1){left:0;height:88px;background:linear-gradient(180deg,rgba(6,5,5,.88),rgba(6,5,5,.66) 48%,transparent)}#vl b:nth-of-type(2){top:auto;bottom:0;width:min(56vw,720px);height:170px;background:radial-gradient(ellipse 100% 100% at 72% 100%,rgba(6,5,5,.88),rgba(6,5,5,.70) 46%,transparent 78%)}
#say .n{font-weight:800;font-size:clamp(26px,2.9vw,54px);line-height:1.2;letter-spacing:.14em;color:var(--a);font-variant-numeric:tabular-nums;white-space:nowrap}
#vsub{background:rgba(8,7,7,.72);box-shadow:inset 0 0 0 1.5px rgba(246,226,184,.55);font-weight:700;font-size:clamp(17px,1.2vw,24px);min-height:clamp(54px,4.4vw,84px);padding:0 1.1em;white-space:nowrap}#vsub[hidden],#vpad[hidden]{display:none}
#vpad{pointer-events:auto;margin-top:.8em;width:clamp(290px,29.5vw,620px)}#vpad .k{display:flex;gap:10px}#vpad .k+.k{margin-top:10px}#vpad .k button{flex:1;touch-action:manipulation}#vpad .d{min-width:64px;min-height:clamp(64px,6.4vw,120px);font-weight:800;font-size:clamp(30px,3.2vw,60px);background:var(--a);color:var(--on)}#vpad .d:active{filter:brightness(.86)}#vpad .e{font-size:clamp(16px,1.5vw,30px);font-weight:700;min-height:clamp(48px,3.6vw,68px);padding:0 .4em;background:rgba(8,7,7,.72);box-shadow:inset 0 0 0 1.5px rgba(246,226,184,.55);white-space:nowrap}#vpad .m{margin:0 0 .6em;font-weight:600;font-size:clamp(17px,1.7vw,34px);line-height:1.4;min-height:2.8em;text-wrap:pretty}#vpad .m:empty{display:none}
/* 칠판의 세 걸음은 뒷자리에서도 읽히게 크게 */.vb #say .b{font-size:clamp(23px,2.7vw,54px)}.vb #say .s{font-size:clamp(17px,1.7vw,34px)}.vb #vl span{font-size:clamp(16px,1.9vw,36px)}.vb #act{font-size:clamp(19px,1.6vw,32px)}.vb #vsub{font-size:clamp(17px,1.5vw,30px)}
@media(max-aspect-ratio:95/100){#say .my{display:flex;align-items:baseline;gap:0 .7em;flex-wrap:wrap}#say .my p{margin-top:.3em}#say .n{font-size:clamp(28px,8vw,60px)}#vsub{position:absolute;right:0;bottom:calc(100% + 10px)}body.vs main{bottom:calc(max(3vh,16px) + 138px)}#vpad{width:auto}#vpad .d{min-height:clamp(58px,14vw,110px);font-size:clamp(28px,7vw,56px)}#vpad .e{font-size:clamp(16px,2.8vw,28px)}#vpad .m{font-size:clamp(16px,3.6vw,30px)}.vb #say .b{font-size:clamp(22px,6vw,48px)}.vb #say .s{font-size:clamp(16px,4.2vw,32px)}.vb #vl span{font-size:clamp(16px,3vw,30px)}}
@media(max-aspect-ratio:95/100) and (max-height:700px){#say .less{display:none}}@media(max-height:519px){#vsub,.vb #vsub{min-height:48px;font-size:17px}.vb #act{font-size:17px}.vb #say .b{font-size:20px}.vb #say .s{font-size:15px}.vb #vl span{font-size:16px}#vpad{margin-top:.3em;width:38vw}#vpad .m{font-size:15px;margin-bottom:.3em}#vpad .d{min-height:54px;font-size:26px}#say .n{font-size:24px}#vl b:nth-of-type(1){height:60px}#vl b:nth-of-type(2){height:100px}}@media(max-height:519px) and (max-aspect-ratio:95/100){#vpad{width:auto}}@media(max-height:519px) and (max-width:700px){#vsub,.vb #vsub{font-size:16px;padding:0 .55em}}@media(prefers-reduced-motion:reduce){#vl>*{transition:none}}` + LED;
function build() {
  if (layer) return; layer = document.createElement('div'); layer.id = 'vl'; layer.setAttribute('aria-hidden', 'true'); layer.innerHTML = `<style>${CSS}</style><b></b><b></b>${'<i></i>'.repeat(8)}${'<span></span>'.repeat(9)}`; document.body.insertBefore(layer, $('#top')); layer.dim = [...layer.querySelectorAll('b')]; layer.num = [...layer.querySelectorAll('i')]; layer.tag = [...layer.querySelectorAll('span')];
  const own = (el) => { el.addEventListener('keydown', (e) => { if ([' ', 'Enter', 'ArrowDown', 'ArrowRight'].includes(e.key)) e.stopPropagation(); }); el.addEventListener('click', wake, true); }; // 엔진은 스페이스와 Enter, 두 화살표를 손짓으로 받아요. 내 단추 위에서는 단추가 눌리게 해요
  sub = document.createElement('button'); sub.type = 'button'; sub.id = 'vsub'; sub.hidden = true; nav.insertBefore(sub, nav.firstChild); sub.addEventListener('click', () => { if (clock() - u.at > 400 && u.sub) u.sub(cc); }); own(sub);
  pad = document.createElement('div'); pad.id = 'vpad'; pad.hidden = true; pad.innerHTML = '<p class="m"></p><div class="k"><button type="button" class="d">3</button><button type="button" class="d">5</button><button type="button" class="d">8</button></div><div class="k"><button type="button" class="e">지우기</button><button type="button" class="e">보기 번호 넣기</button></div>'; pad.setAttribute('aria-live', 'off'); /* 바뀐 것은 read1이 한 번만 읽어요 */ say.after(pad); own(pad); pad.addEventListener('click', (e) => { if (e.detail) $('#hit').focus({ preventScroll: true }); }); /* 손이나 마우스로 누른 뒤의 스페이스가 그 단추를 또 누르지 않게 */ memo = pad.firstChild; keys = [...pad.querySelectorAll('.k button')]; keys.forEach((b, i) => b.addEventListener('click', () => (i < 3 ? key(+b.textContent) : i < 4 ? erase() : !u.sel ? example() : !u.sel.run ? redo(u.sel.k) : u.sel.c && drop()))); led = new Ledger(pad, { pick, redo, turn: (d) => look(shown() + d), other });
}
const second = (t, f) => { u.sub = t ? f : null; if (t) sub.textContent = t; if (!t && document.activeElement === sub) $('#hit').focus({ preventScroll: true }); sub.hidden = !t; document.body.classList.toggle('vs', !!t); };
function tags() {
  const { w, h } = cc, put = (el, o, k) => { if (el.o !== o) el.style.opacity = el.o = o; if (k && el.k !== k) el.style.transform = el.k = k; }, L = G.labels, up = low() ? 46 : 58, shade = +(ez(F.o.un * 1.6) * (1 - F.o.end)).toFixed(2); for (const el of layer.dim) put(el, shade);
  layer.tag.forEach((el, i) => { const l = L[i]; if (!l) return put(el, 0); if (el.t !== l.t || el.w0 !== w) { el.textContent = el.t = l.t; el.w0 = w; el.w = el.offsetWidth; el.h = el.offsetHeight; } if (el.on !== !!l.on) el.classList.toggle('on', el.on = !!l.on); const a = px(l.P()), ox = l.l ? -el.w - 6 - (l.x || 0) : -el.w / 2; put(el, l.dim ? .45 : 1, `translate(${cl(a[0] + ox, 8, w - 8 - el.w).toFixed(1)}px,${Math.max(up, a[1] + (l.y || 0) - el.h / 2).toFixed(1)}px)`); });
  layer.num.forEach((el, c) => { if (!G.digits || L.length) return put(el, 0); const t = String(F.M.digits[c]); if (el.t !== t || el.w0 !== w) { el.textContent = el.t = t; el.w0 = w; el.w = el.offsetWidth; el.h = el.offsetHeight; } const a = px(F.pt((c + .5) / 8, 1.03)); if (a[1] - el.h < up + 4) return put(el, 0); /* 아주 작은 화면에서는 위의 단추와 닿아서 숨겨요. 번호는 금빛 점으로 남아요 */ put(el, 1, `translate(${(a[0] - el.w / 2).toFixed(1)}px,${(a[1] - el.h - 2).toFixed(1)}px)`); });
}
// 안내 글의 자리: 매듭 바로 아래. 글이나 단추와 겹치면 위로 비켜요
function below(c, w, x, y) {
  const th = tip.offsetHeight || 26, X = (v) => cl(v, 12 + w / 2, c.w - 12 - w / 2); let a = X(x), b = y + 32; const R = [nav, say].map((e) => e.getBoundingClientRect()), hits = (r) => r.width && a - w / 2 < r.right + 8 && a + w / 2 > r.left - 8 && b < r.bottom + 6 && b + th > r.top - 6;
  if (b > c.h - 130 || hits(R[0]) || hits(R[1])) { b = y - th - 26; if (hits(R[0])) b = R[0].top - th - 10; if (hits(R[1])) a = X(R[1].right + 12 + w / 2); } return [a, b];
}

// ---- 글
const missing = (k) => (F.M.weft[k] ? '' : ` ${WEFT[k].les}차시의 이 장면 기록이 없어서 실이 물들지 않았어요.`), cut = (k) => (art.lost ? '' : WEFT[k].say[2]), era = (k) => { const e = WEFT[k].say; return T2(e[0], e[1] + missing(k), cut(k)); }; // 판화를 끝내 못 받았으면 판화의 이름도 적지 않아요
const ALL5 = () => T2('다섯 실이<br>모두 지나갔어요.', '표를 산 관객, 왕, 교회와 도시, 악보를 산 사람들, 쾨텐의 영주예요. 가로 실마다 이렇게 반대쪽 끝을 잡은 사람이 있었어요.', cut(4)), ENTER = T2('번호 여덟 개가<br>천의 한 단이 돼요.', '1모둠부터 차례로 번호를 눌러 주세요. 세&nbsp;모둠만 넣어도 함께 울려요.'), NEXT = '다른 반이면 ‘차례’에서 ‘다음 반 준비하기’를 누르세요.';
// 4차시를 아직 못 보냈으면 맨 끝에서 알려 줘요(제출 바로 다음에는 '바로크는 언제 끝났을까요'의 문이 한 번 말해요). 보내는 중이면 답이 온 뒤에 고쳐 말해요
const SEND = ORDER.find((r) => r.kind === 'send' && r.lesson === 4);
function tell(c, html) { const w = unsent(store.d, SEND), f = w && flying(4), id = me; c.text(w ? html.replace('class="s"', 'class="s less"') + `<p class="s">${w}</p>` : html); if (f) { const re = () => setTimeout(() => { if (me === id && c.step.id === id && !c.st.held) tell(c, html); }); f.then(re, re); } }
const warpName = (z) => WARP[z].name + (z === 3 && !F.M.own ? ' (파헬벨의 번호)' : ''), eight = () => `<p class="n">${F.M.digits.join('')}</p>`;

// ---- 걸음에 들어설 때. 이전 장면으로 돌아왔거나 바로 왔으면 그 걸음까지 온 것처럼 천을 차려요
const back = () => { document.body.classList.toggle('vt', !['v-first', 'v-again', 'v-end'].includes(me)); document.body.classList.toggle('vb', ['v-enter', 'v-ring', 'v-heard'].includes(me)); }; // vt 천 위에 뜨는 안내 글의 어두운 바탕, vb 칠판의 큰 글
const into = (f, pre) => (c, jump) => { const anew = jump || !G.on, was = G.board; build(); if (!M) { M = new Hand(c.S); C = new Canon(c.S); } C.stop(); me = c.step.id; u = { at: clock() }; G.on = true; G.labels = []; G.digits = false; pad.hidden = true; back(); second(''); F.hl.fill(0); lens(c); if (G.rec !== store.d) { G.rows = TEACH && !G.rec ? recall() : []; G.kept = G.rows.length > 0; G.rec = store.d; G.demo = false; G.due = 0; G.held = []; } /* '다음 반 준비하기'를 눌러 기록이 새것이면 칠판의 번호도 비워요. 새로 고친 것이면 이 탭에 남긴 번호를 다시 놓아요 */ if (me === 'v-first') G.kept = G.rows.length > 0 && !G.demo; /* 차례에서 이 장면을 다시 열어도 앞의 번호가 남아 있다고 말해요 */ if (G.demo && me !== 'v-ring' && me !== 'v-heard') { G.demo = false; G.rows = G.held; G.held = []; remember(G.rows); u.drop = G.board; G.board = false; } if (anew) { G.pr = null; G.board = false; G.eng = 0; G.mine = 1; G.tw = 0; F.reset(material(store.d)); F.hue = rgb(DYE); pre(c, was); F.Bf = F.B; lens(c); F.frame(); } f(c, anew); const s = c.step; if (s.aria) $('#hit').setAttribute('aria-label', `${s.aria.call ? s.aria() : s.aria}. ${s.how}${s.more ? s.more() : ''}`); };
// n단까지 짠 베틀
const loom = (n, tight = 0) => { Object.assign(F.o, { un: 1, dip: 1, amb: tight ? 1 : .5 + .08 * n, tight }); for (let k = 0; k < n; k++) { F.whole(F.add(F.M.digits, k % 2 ? -1 : 1, F.M.weft[k], true)); F.shedT = -F.shedT; } F.o.shed = F.shedT; if (n && !tight) G.pr = { k: n - 1, a: 1, from: n % 2 ? -1 : 1, u: 1 }; };
const mine = () => { G.board = false; F.reset(material(store.d)); loom(5, 1); };
// 칠판의 천: 넣은 번호 한 벌이 한 단. 다른 모둠의 천이라 날실은 모두 물든 실이에요
const ours = (L = G.rows) => { G.board = true; F.reset({ warp: WARP.map(() => true), weft: WEFT.map(() => true), digits: PACH, own: true }); Object.assign(F.o, { un: 1, dip: 1, amb: .6 }); L.forEach((r) => { const b = F.add(r.D.slice(), 1, true); b.X = r.X.slice(); b.g = r.g || 0; }); F.band.forEach(set); F.B = Math.max(3, F.band.length); };
// b.g: 모둠의 번호. 모둠이 부른 단이 될 때 비어 있는 가장 앞 번호를 받고 그 뒤로는 바뀌지 않아요. 앞의 보기 단을 모둠의 번호로 바꿔 넣어도 다른 모둠의 이름이 밀리지 않게요
const spare = () => { let n = 1; while (F.band.some((b) => b.g === n)) n++; return n; }, set = (b) => { b.ex = b.X.includes(true); b.g = b.ex ? 0 : b.g || spare(); b.s = b.to = b.D.length / 8; b.set = 1; b.r.fill(b.s); F.cells(b); },
  // 다음에 넣을 모둠: 마지막에 넣은 모둠의 다음 번호. '다른 모둠 먼저'를 누르면 아직 안 넣은 앞 모둠부터 차례로 돌아요
  left = () => [1, 2, 3, 4, 5, 6, 7, 8].filter((n) => !F.band.some((b) => b.g === n)), after = () => { const L = left(), m = Math.max(0, ...F.band.map((b) => b.g || 0)); return L.find((n) => n > m) || L[0]; }, due = () => (left().includes(G.due) ? G.due : after()),
  whole = () => F.band.filter((b) => b.D.length === 8), cur = () => { const b = F.band[F.band.length - 1]; return b && b.D.length < 8 ? b : null; };
const rest = (c) => { c.st.mode = 'hold'; document.body.classList.add('rest'); act.hidden = true; second(''); }, ready = (c, mode = 'pull') => { c.st.mode = mode; document.body.classList.remove('rest'); act.hidden = false; c.poke(3); };
const later = (sec, f) => { u.w = sec; u.then = f; }, goTo = (c, id) => c.go(c.st.i + STEPS.findIndex((o) => o.id === id) - STEPS.findIndex((o) => o.id === me)), read = (f, pre) => into((c, anew) => { ready(c, 'wait'); f(c, anew); }, pre); // read: 다 하고 쉬는 걸음. 단추를 기다려요

// ---- 손 하나: 당기기. st.p는 당긴 만큼. 셋에 하나를 넘겨 놓으면 끝까지 가고, 덜 당기면 돌아와요
const reach = () => Math.min(cc.h * .26, 230), unit = (P = c0()) => { const a = px(P), b = px([P[0] + 1, P[1], P[2]]); return 1 / Math.max(1, b[0] - a[0]); }, c0 = () => (F.P ? F.P[4] : [0, 0, 0]); // unit: 화면의 점 하나가 그 자리(P)에서 얼마인지
const knotAt = (c) => { const P = c.step.at(); return c.step.cord ? P : [P[0], P[1] - c.st.p * reach() * unit(P), P[2]]; };
const finish = (c) => { if (u.done) return; u.done = true; rest(c); c.step.did(c); c.poke(6); };
const haul = {
  ...pull, home: (c) => { lens(c); return px(c.step.at()); }, tie(c) { c.lead = []; }, knot() {}, far: () => false, beat: () => 0,
  down() { u.d = clock(); u.m = 0; }, move(c, dx, dy) { u.m = Math.max(u.m, Math.hypot(dx, dy)); c.st.tp = cl(dy / reach()); if (c.step.cord) F.tug = [dx * unit(), -dy * unit()]; },
  press(c, dt) { const full = c.grab.key === 'full'; c.st.tp = Math.min(1, c.st.tp + dt * (calm ? 6 : full ? 1.25 : .7)); if (c.step.cord) F.tug = [0, -c.st.tp * .9]; if (full && c.st.tp >= 1) c.up(); },
  up(c, cut) { const { st } = c, far = !cut && (st.tp > .35 || (!c.grab.key && clock() - u.d < 320 && u.m < 14)); if (far) { finish(c); return ''; } if (!cut && c.grab.key === 'hold') return 'on'; st.tp = 0; return ''; },
  run(c, dt) { const { st } = c; if (u.done) return; st.p += (st.tp - st.p) * (1 - Math.exp(-dt * (st.held ? 16 : 7))); if (Math.abs(st.tp - st.p) > .002) c.poke(); },
  tipAt: (c, w) => { if (!c.step.at) return [-999, 60]; const [x, y] = px(knotAt(c)); return me === 'v-first' ? [x + (port() ? 26 : 34) + w / 2, y - 14] : below(c, w, x, y); }, path: () => ({ dx: 0, dy: reach() * .9 }),
};
// ---- 손 둘: 금빛 실 건네기. 실의 끝이 손가락을 따라 날실 사이를 지나가요. 놓으면 그 자리에 머물러요
const dirOf = (k) => (k % 2 ? -1 : 1), lip = () => (slim() ? 0 : .03), head = () => { const k = me === 'v-weave1' ? 0 : +me.slice(-1) - 1, b = u.b, L = dirOf(k) > 0; return F.pt(!b || b.s < .01 ? (L ? -lip() : 1 + lip()) : L ? b.s : 1 - b.s, (k + .5) / F.Bf + (b ? b.hv : 0)); };
const cast = {
  ...haul, home: (c) => { lens(c); return px(head()); }, down(c) { u.d = clock(); u.m = 0; u.s0 = null; },
  move(c, dx, dy) {
    const b = u.b; if (!b) return; const g = c.grab, a = onCloth(g.x + dx, g.y + dy), L = b.dir > 0, s = L ? a[0] : 1 - a[0]; u.m = Math.max(u.m, Math.hypot(dx, dy)); if (u.s0 === null) { const o = onCloth(g.x, g.y)[0]; u.s0 = (L ? o : 1 - o) - b.s; if (Math.abs(u.s0) < .12) u.s0 = 0; }
    b.to = Math.max(b.to, Math.min(1.02, s - u.s0 + (s > .97 ? .1 : 0))); b.hv = cl(a[1] - (b.k + .5) / F.Bf, -.10, .10);
  },
  press(c, dt) { const b = u.b; if (!b) return; if (c.grab.key === 'full') { b.to = 1.02; c.up(); } else b.to = Math.min(1.02, Math.max(b.to, b.s) + dt * .6); },
  up(c, cut) { const b = u.b; if (!b) return ''; b.hv = 0; const tap = !c.grab.key && clock() - u.d < 320 && u.m < 14; if (b.to > 1 || (!cut && (tap || b.to > .9))) { b.to = 1.02; return ''; } /* 끝까지 끌었으면 손짓이 끊겨도 건너가요 */ if (!cut && c.grab.key === 'hold') return 'on'; b.to = b.s; return ''; },
  run(c) { const b = u.b; if (b) { c.st.p = b.s; c.st.tp = b.to; } }, tipAt: (c, w) => (u.b && u.b.to > 1 ? [-999, 60] : below(c, w, ...px(head()))), path: () => ({ dx: (px(F.pt(1.06, .5))[0] - px(F.pt(-.03, .5))[0]) * (u.b ? u.b.dir : 1), dy: 0 }),
};
// ---- 손 셋: 다 짠 천 쓸기. 날실을 가로지르면 배운 곡이, 씨실을 가로지르면 시대 장면의 소리가 나요
// 화면의 점이 천의 어디인지. 조금씩 고쳐 가며 찾아요
function onCloth(X, Y) { let s = .5, v = .5; for (let n = 0; n < 7; n++) { const p = px(F.pt(s, v)), a = px(F.pt(s + .01, v)), b = px(F.pt(s, v + .01)), ax = (a[0] - p[0]) * 100, ay = (a[1] - p[1]) * 100, bx = (b[0] - p[0]) * 100, by = (b[1] - p[1]) * 100, D = ax * by - ay * bx || 1, ex = X - p[0], ey = Y - p[1]; s = cl(s + (ex * by - ey * bx) / D, -2, 3); v = cl(v + (ax * ey - ay * ex) / D, -2, 3); } return [s, v]; }
const pair = (a) => { const n = F.near(...a); return n && [Math.floor(n[0] / GW), Math.floor(n[1] / GR)]; }, crossed = (a, b) => { const L = []; for (let i = a; i !== b;) { i += Math.sign(b - a); L.push(i); } return L.slice(-9); };
const read1 = (t) => { $('#live').textContent = t; }; // 화면 읽기 프로그램에게
const tried = () => { u.last = 1; cc.step.tip = ''; cc.poke(3); };
// 물들지 않은 실도 문지르면 옅게 물들어요
function pluckW(i, k = 0) { const z = i >> 3; F.vib.fill(1, i * GW, i * GW + GW); M.warp(z, i & 7, F.M.digits, k * .055); let t = warpName(z); if (F.dyeT[z] < .5) { u.rub = u.rub || {}; u.rub[i] = 1; const n = Object.keys(u.rub).filter((a) => a >> 3 === z).length; t += n > 5 ? ', 옅게 물들었어요' : ', 아직 물들지 않은 실'; if (n > 5) F.dyeT[z] = .55; } else if (F.dyeT[z] < .9) t += ', 옅게 물든 실'; G.labels = [{ P: () => F.pt((z * 8 + 4) / 48, 1.02), y: -34, t, on: 1 }]; tried(); }
function pluckF(j, k = 0) { const z = j >> 3; F.vib.fill(1, NW + j * GR, NW + j * GR + GR); M.weft(z, j & 7, k * .055); G.labels = [{ P: () => F.pt(.5, (z * 8 + 4) / 40), t: WEFT[z].who, on: 1 }]; tried(); }
const phrase = (weft, z) => { u.ph = { weft, z, n: 0, t: 0 }; u.n = weft ? 6 + z : z; read1(weft ? WEFT[z].who : warpName(z)); cc.poke(4); }, line = () => { const n = ((u.n == null ? -1 : u.n) + 1) % 11; phrase(n > 5, n > 5 ? n - 6 : n); };
const wipe = {
  ...haul, always: true, home: (c) => { lens(c); return px(F.pt(.5, .55)); }, tipAt: (c, w) => below(c, w, ...px(F.pt(.5, .55))), run() {}, press(c) { if (c.grab.key === 'full') c.up(); },
  down(c, x, y) { u.d = clock(); u.m = 0; u.l = [x, y]; u.c = c.grab.key ? null : pair(onCloth(x, y)); },
  move(c, dx, dy) { const x = c.grab.x + dx, y = c.grab.y + dy, ex = x - u.l[0], ey = y - u.l[1], a = onCloth(x, y), n = pair(a), o = u.c; u.m += Math.hypot(ex, ey); u.l = [x, y]; F.tiltT = [(a[0] - .5) * .5, (a[1] - .5) * .4]; if (n && o && (n[0] !== o[0] || n[1] !== o[1])) { u.ph = null; if (Math.abs(ex) >= Math.abs(ey) * .9) crossed(o[0], n[0]).forEach(pluckW); else crossed(o[1], n[1]).forEach(pluckF); } u.c = n; },
  up(c, cut) { F.tiltT = [0, 0]; if (cut) return ''; if (c.grab.key) line(); else if (u.c && u.m < 14 && clock() - u.d < 320) phrase(false, u.c[0] >> 3); return ''; }, path: () => { const a = px(F.pt(.5, .5)), b = px(F.pt(.95, .5)); return { dx: b[0] - a[0], dy: 0 }; },
};
// ---- 손 넷: 칠판. 함께 울리는 동안 단을 누르면 그 모둠이 쉬거나 다시 불러요
const idle = { ...haul, always: false, home: (c) => [c.w / 2, c.h / 2], down() {}, move() {}, press() {}, up: () => '', run() {}, path: () => null };
const mute = { ...idle, always: true, down(c, x, y) { u.c = c.grab.key ? null : pair(onCloth(x, y)); }, move(c, dx, dy) { if (Math.hypot(dx, dy) > 30) u.c = null; }, press(c) { if (c.grab.key === 'full') c.up(); }, up(c, cut) { if (cut) return ''; if (c.grab.key) bass(); else if (u.c) quietly(u.c[1] >> 3); return ''; } };
// 번호를 넣는 동안에는 천에서 칸을 눌러 고치고, 천 옆의 이름은 장부의 이름과 같아요. 한 단만 보이는 화면에서는 그 모둠의 번호를 먼저 보여 줘요. 큰 단추와 스페이스는 걸음의 press로 가요
const tagAt = (x, y) => { let k = -1, d = 26; G.labels.forEach((l, i) => { const q = layer.tag[i].getBoundingClientRect(), e = Math.abs(y - (q.top + q.bottom) / 2); if (x > q.left - 8 && x < q.right + 8 && e < d) { d = e; k = i; } }); return k; };
const mend = { ...mute, down(c, x, y) { mute.down(c, x, y); u.tag = u.c || c.grab.key ? -1 : tagAt(x, y); }, move(c, dx, dy) { mute.move(c, dx, dy); if (Math.hypot(dx, dy) > 30) u.tag = -1; }, up(c, cut) { if (cut) return ''; if (c.grab.key) c.step.press(c); else if (u.c) pick(u.c[1] >> 3, Math.floor(u.c[0] / 6)); else if (u.tag >= 0) (wide() ? redo : look)(u.tag); return ''; } };
const quietly = (k) => { if (C.run && F.band.length > 1 && k < F.band.length) C.off[k] = !C.off[k]; }, nth = (n) => { const b = demos() < F.band.length ? F.band.find((x) => x.g === n) : F.band[n - 1]; return b ? b.k : 99; }; // nth: 이름표에 적힌 번호의 단. 모둠이 하나라도 있으면 모둠의 번호로 세요
const bass = () => { if (!C.run) return later(0, () => goTo(cc, 'v-ring')); C.deep = !C.deep; second(C.deep ? '베이스 빼기' : '베이스 넣기', bass); }, EX = [PACH, [8, 3, 8, 3, 8, 3, 8, 5], [3, 5, 8, 5, 8, 3, 5, 8], [5, 8, 5, 3, 5, 8, 3, 5], [8, 5, 3, 5, 8, 5, 3, 8], [3, 8, 5, 8, 3, 5, 8, 3], [5, 3, 8, 5, 3, 8, 5, 5], [8, 8, 5, 5, 3, 3, 5, 8]];
// X: 칸마다 '보기 번호 넣기'로 채웠는지. ex: 그런 칸이 하나라도 있는 단. 글과 이름표가 모둠의 번호라고 말하지 않게 해요
const keep = () => { G.rows = F.band.map((b) => ({ D: b.D.slice(), X: b.X.slice(), g: b.g })); remember(G.rows); cc.poke(3); }, demos = () => F.band.filter((b) => b.ex).length, nameOf = (b) => (b.ex ? `보기 ${F.band.filter((x) => x.k <= b.k && x.ex).length}` : `${b.g}모둠`);
// 칠판의 손짓은 셋이에요. 번호를 누르면 다음 칸에 들어가고, 넣은 번호를 누르면(장부에서도 천에서도) 그 번호 하나만 고치고, 모둠의 이름을 누르면 그 모둠의 여덟 개를 처음부터 다시 넣어요
// u.sel: 고치는 칸 { k 단, c 칸, run 여덟째까지 이어서 다시 넣는지, back 다시 넣다가 다른 번호를 고르기 전의 자리 }
// u.T: 다시 넣는 중인 번호 { k 단, D }. 여덟 개가 다 차야 천의 번호와 바뀌어요. 그 전에 그만두거나 화면을 떠나면 앞의 번호가 그대로 있어요
// u.did: 방금 고친 칸과 앞의 번호. 바로 '지우기'를 누르면 앞의 번호로 되돌리고 그 칸을 다시 골라요. u.st: 고르기를 그만둔 때. 두 번 누른 둘째 것이 다른 일을 하지 않게 잠깐 받지 않아요
// u.see: 한 단만 보이는 화면에서 지금 넣는 단이 아닌 다른 단을 보는 중이면 그 단. 맨 끝의 다음은 아직 빈 단이에요
const nums = (b) => (u.T && u.T.k === b.k ? u.T.D : b.D), half = () => !!(u.T && u.T.D.length), soon = () => clock() - (u.st || -1e4) < 600;
const home = () => { const b = cur(); return b ? b.k : Math.max(0, F.band.length - 1); }, last = () => (cur() || F.band.length > 7 ? F.band.length - 1 : F.band.length), shown = () => (u.sel ? u.sel.k : u.see == null ? home() : u.see), seen = (k) => { u.see = k === home() ? null : k; };
const aloud = () => { const o = u.sel, b = F.band[o.k]; read1(o.run ? (o.c ? `${nameOf(b)}의 ${TH[o.c]} 번호를 이어서 누르세요` : `${nameOf(b)}의 번호를 처음부터 다시 누르세요`) : `${nameOf(b)}의 ${TH[o.c]} 번호 ${nums(b)[o.c]}. 새 번호를 누르세요`); cc.poke(3); };
const fix = (k, c, run) => { const o = u.sel; if (run) u.T = { k, D: [] }; u.sel = { k, c, run, back: run || !o ? null : o.run ? o : o.back }; u.note = ''; u.did = u.see = null; aloud(); }, drop = () => { if (u.sel.run) u.T = null; u.sel = u.sel.back || null; u.did = null; u.st = clock(); u.note = ''; if (u.sel) aloud(); cc.poke(3); }, note = (t) => { u.note = t; read1(t); cc.poke(3); };
const settle = () => { const b = cur(); if (u.ex && b) { while (b.D.length < 8) { b.X.push(true); b.D.push(u.ex.D[b.D.length]); } set(b); keep(); } u.ex = null; }; // 보기 번호가 들어가는 중이었으면 그 단을 바로 채워요
function pick(k, c) { if (me !== 'v-enter') return; settle(); const b = F.band[k], o = u.sel; if (!b || !(c < nums(b).length)) return; if (!o || o.k !== k || o.c !== c) { fix(k, c, false); u.pt = clock(); } else if (!o.run && clock() - (u.pt || -1e4) > 600) drop(); } // 두 번 눌러 고른 것이 바로 풀리지 않게
function redo(k) { if (me !== 'v-enter' || !F.band[k]) return; settle(); fix(k, 0, true); }
function look(k) { if (me !== 'v-enter' || u.T) return; settle(); if (k < 0 || k > last()) return; const b = F.band[k]; u.sel = u.did = null; u.note = ''; seen(k); read1(b ? `${nameOf(b)}, 번호 ${b.D.join(' ')}` : `${due()}모둠, 아직 번호가 없어요`); cc.poke(3); }
function other() { if (me !== 'v-enter' || cur() || u.sel || u.ex) return; const a = after(), L = left(), R = [a, ...L.filter((n) => n < a), ...L.filter((n) => n > a)]; G.due = R[(R.indexOf(due()) + 1) % R.length]; u.note = ''; read1(`${due()}모둠의 번호를 넣을 차례예요`); cc.poke(3); }
function key(d, ex = false) {
  if (me !== 'v-enter') return; if (!ex) settle(); u.note = ''; const o = ex ? null : u.sel; let b = o ? F.band[o.k] : cur(); if (!b) { if (F.band.length >= 8) return note('여덟 단이 다 찼어요. ' + NEXT); const g = ex ? 0 : due(); b = F.add([], 1, true); b.X = []; b.g = g; if (g) G.due = 0; F.B = Math.max(3, F.band.length); }
  const D = nums(b), c = o ? o.c : b.D.length, was = D[c]; D[c] = d; u.kt = clock(); u.did = u.st = u.see = null;
  if (!o || !o.run) { if (o) u.did = { k: b.k, c, d: was, x: b.X[c] }; if (D === b.D) { b.X[c] = ex; set(b); } if (o) u.sel = o.back; } else if (c < 7) u.sel = { ...o, c: c + 1 }; else { b.D = D.slice(); b.X = D.map(() => false); set(b); u.sel = u.T = null; u.did = { k: b.k, c }; }
  if (o && !u.sel && !wide()) seen(b.k); /* 한 단만 보이는 화면에서는 고친 단을 그대로 보여 줘요 */ F.vib.fill(.8, c * PC, c * PC + PC); M.beat(c, 1, D); if (u.sel && !o.run) aloud(); else if (b.D.length === 8 && !u.sel) read1(`${nameOf(b)}, 번호 ${b.D.join(' ')}`); keep();
}
function erase() {
  if (me !== 'v-enter') return; const o = u.sel, was = u.did; u.note = ''; if (was && (!o || o.run)) { const b = F.band[was.k], D = nums(b); if (was.d) { D[was.c] = was.d; if (D === b.D) { b.X[was.c] = was.x; set(b); keep(); } } return fix(was.k, was.c, false); }
  if (o && (!o.run || !o.c)) return drop(); if (u.see != null) { u.see = null; u.st = clock(); return cc.poke(3); } if (soon()) return; if (o) { u.T.D.pop(); u.sel = { ...o, c: o.c - 1 }; return aloud(); } if (!F.band.length) return;
  u.ex = null; const b = F.band[F.band.length - 1]; b.D.pop(); b.X.pop(); if (b.D.length) set(b); else { G.due = b.g; F.drop(b.k); F.B = Math.max(3, F.band.length); } keep();
}
function example() { const b = cur(); if (u.ex || soon()) return; if (!b && F.band.length >= 8) return note('여덟 단이 다 찼어요. ' + NEXT); u.sel = u.did = u.see = null; u.note = ''; u.ex = { D: EX[(b ? b.k : F.band.length) % 8], i: b ? b.D.length : 0, t: 0 }; cc.poke(3); }
// 화살표로 고칠 칸을 골라요. 넓은 화면의 장부는 1모둠이 맨 위, 한 단만 보일 때는 천처럼 1모둠이 맨 아래예요
const wide = () => !port() && cc.w >= 1000 && cc.h >= 520; function step(dx, dy) {
  settle(); const n = F.band.length, o = u.sel; if (!n) return; if (!o) { const b = F.band[Math.min(shown(), n - 1)]; return fix(b.k, b.D.length - 1, false); } const len = (k) => nums(F.band[k]).length; if (dy) { const k = o.k + (wide() ? dy : -dy); if (k >= 0 && k < n && len(k)) fix(k, Math.min(o.c, len(k) - 1), false); return; }
  const c = o.c + dx; if (c >= 0 && c < len(o.k)) fix(o.k, c, false); else if (c > 0 && u.T && u.T.k === o.k) { if (!o.run) drop(); } else if (c < 0 ? o.k > 0 && len(o.k - 1) : o.k < n - 1 && len(o.k + 1)) fix(o.k + dx, c < 0 ? len(o.k - 1) - 1 : 0, false); else if (c > 0) drop();
}
// 장부와 그 아래의 한마디. 넓은 화면에는 넣은 단이 모두, 좁은 화면에는 한 단만 보이고 '앞 모둠'과 '다음 모둠'으로 넘겨 봐요
function paper() {
  const n = F.band.length, b = cur(), o = u.sel, w = whole().length, m = last(), i = n ? Math.min(shown(), m) : 0, one = !wide(), at = o ? [o.k, o.c] : u.ex ? null : b ? [b.k, b.D.length] : n < 8 ? [n, 0] : null, name = (k) => (F.band[k] ? nameOf(F.band[k]) : `${due()}모둠`);
  const L = F.band.map((x) => ({ k: x.k, name: nameOf(x), D: nums(x) })); if (m === n) L.push({ k: n, name: name(n), D: [], next: true, other: !o && !u.ex && left().length > 1 }); led.draw(one ? [L[i]] : L, at, !!o, one && !u.T && !u.ex && m > 0 ? [i > 0, i < m] : null, one);
  const t = u.note || (o ? (o.run && !o.c ? `${name(o.k)}의 번호를 처음부터 다시 누르세요.` : o.run ? `${name(o.k)}의 ${TH[o.c]} 번호를 이어서 누르세요. 여덟 개를 다 넣어야 바뀌어요.` : `${name(o.k)}의 ${TH[o.c]} 번호를 다시 누르세요.`) : u.see != null ? (u.see < n ? `${name(i)}의 번호예요. 고칠 번호를 누르세요.` : `${name(n)}의 번호를 차례로 누르세요.`) : n ? '틀린 번호는 그 번호를 누르고 고치세요.' + (w < 3 ? ' 세\u00a0모둠만 넣어도 함께 울려요.' : '') : ''), e = !o ? [u.see != null && !u.did ? '돌아가기' : '지우기', '보기 번호 넣기'] : o.run && o.c ? ['지우기', '원래 번호로'] : ['그대로 두기', `${name(o.k)} 처음부터`];
  if (memo.textContent !== t) memo.textContent = t; e.forEach((x, j) => { if (keys[3 + j].textContent !== x) keys[3 + j].textContent = x; }); const v = !o && !u.ex && (b || (u.see != null && u.see < n)) ? 'hidden' : ''; if (keys[4].style.visibility !== v) keys[4].style.visibility = v; // 덜 찬 단에서는 '보기 번호 넣기'를 거둬요. '지우기' 옆이라 잘못 누르면 모둠의 단이 보기 번호로 채워져요
}
// 모둠의 이름은 천의 왼쪽 바깥에. 아주 작은 화면에서 단이 글보다 낮으면 숫자만 엇갈려 놓아요
const bands = () => { const thin = Math.abs(px(F.pt(0, 0))[1] - px(F.pt(0, 1))[1]) / F.Bf < (layer.tag[0].h || 24) * .96; return F.band.map((b) => { const t = nameOf(b); return { P: () => F.pt(-.02, (b.k + .5) / F.Bf), t: thin ? t.replace(/[^0-9]/g, '') : t, l: 1, x: thin && b.k % 2 ? 20 : 0, on: C.run ? C.pos(b.k) >= 0 : u.sel || u.see != null ? b.k === shown() : b.D.length < 8, dim: C.run && C.off[b.k] }; }); };
// 화살표로 천의 소리를 고르고, 칠판에서는 번호를 글쇠로 넣어요. 엔진보다 먼저 받아요
addEventListener('keydown', (e) => {
  if (!G.on || !cc || cc.step.draw !== paint || e.altKey || e.ctrlKey || e.metaKey || (e.target.closest && e.target.closest('dialog,.cr-veil,textarea,input,#index'))) return; const n = /^(Numpad|Digit)[0-9]$/.test(e.code) && !e.shiftKey && (me === 'v-enter' || me === 'v-ring'), k = n ? e.code.slice(-1) : e.key, took = () => { e.preventDefault(); e.stopImmediatePropagation(); };
  if (me === 'v-enter') { // 숫자는 글쇠의 자리로 읽어요. 숫자판의 NumLock이 꺼져 있어도 번호가 들어가게. 지우는 글쇠는 누르고 있으면 그 단의 끝까지만 이어서 지워요
    if (k.length === 1 && k >= '0' && k <= '9') { took(); wake(); if (!e.repeat) { if ('358'.includes(k)) key(+k); else note('번호는 3, 5, 8만 있어요.'); } return; }
    if (k === 'Backspace') { took(); wake(); if (!e.repeat) { u.hold = !u.sel && !u.did; erase(); } else if (u.hold && cur()) erase(); return; } if (k === 'Escape' && (u.sel || u.see != null)) { took(); if (u.sel) drop(); else { u.see = null; cc.poke(3); } return; }
    if (k.startsWith('Arrow')) { took(); if (!e.repeat) step((k === 'ArrowRight') - (k === 'ArrowLeft'), (k === 'ArrowDown') - (k === 'ArrowUp')); return; }
  }
  if (me === 'v-ring' && k.length === 1 && k >= '1' && k <= '8') { took(); if (!e.repeat) quietly(nth(+k)); return; }
  if (cc.step.hand !== wipe || !k.startsWith('Arrow')) return; took(); if (e.repeat) return; wake(); if (k === 'ArrowLeft' || k === 'ArrowRight') { const d = k === 'ArrowRight' ? 1 : -1; u.kz = u.kz == null ? (d > 0 ? 0 : 5) : (u.kz + d + 6) % 6; phrase(false, u.kz); } else { const d = k === 'ArrowUp' ? 1 : -1; u.kf = u.kf == null ? (d > 0 ? 0 : 4) : (u.kf + d + 5) % 5; phrase(true, u.kf); }
}, true);

// ---- 소리. 하프시코드는 엔진이 받고, 작은 오르간은 바로크 활동의 것을 함께 써요
let ctx = null, heard = 0; const wake = () => { if (cc) cc.S.unlock().catch(() => {}); }; // 소리는 손이 닿아야 켜져요. 엔진은 실을 잡을 때 켜는데, 칠판에서는 내 단추를 먼저 누를 수 있어요
function voice(c) { const { S } = c; if (!S.ctx || S.deaf) return; if (ctx !== S.ctx) { ctx = S.ctx; M.bus(); } for (const id of ['hf', 'o8']) if (!S.banks[id] && clock() > heard) { heard = clock() + 4000; S.bank(id).then(() => { heard = 0; }, () => {}); return; } }

// ---- 한 단이 끝났을 때
function fin(c, b) { if (!u.pass) return; M.chord([38, 50, 57], .34, .03); F.jig = calm ? 0 : 1; if (u.all && b.k < 4) return; rest(c); later(u.all ? .7 : .35, () => (u.all ? goTo(c, 'v-tight') : c.next())); }
const pass = (k) => ({
  id: `v-weave${k + 1}`, to: 'mute', hand: cast, tip: k % 2 ? '왼쪽으로 건네세요' : '오른쪽으로 건네세요', label: '실 건네기', how: '스페이스를 누르면 실이 건너가요', now: k ? '' : T2('이제 가로 실을<br>세로 실 사이로 건네 보세요.', '가로 실의 반대쪽 끝은 누가 잡고 있을까요?'),
  enter: into((c, anew) => {
    u.pass = true; G.all = false; const go = () => { u.b = F.add(F.M.digits, dirOf(k), F.M.weft[k], true); ready(c); if (k) second('남은 실 한 번에', all); }; if (k) c.text(era(k - 1)); if (k && !anew) { rest(c); later(calm ? .1 : .7, go); } else go();
  }, () => loom(k)),
  tick(c, dt) {
    ease('amb', .5 + .08 * F.band.length, 1, dt); const b = F.band.reduce((m, x) => (x.s < 1 ? m || x : m), null) || F.band[F.band.length - 1]; if (!b || (!u.b && !u.all)) return; if (u.b && u.b.to > 1 && !u.all) { act.hidden = true; second(''); } // 끝까지 건너가는 중이면 단추를 거둬요
    if (!u.all && b.k && b.s > .12 && !u.ask) { u.ask = 1; c.text(T2('이번에는 누가<br>반대쪽 끝을 잡고 있을까요?')); } if (b.s > .02 && (!u.all || b.k === 4)) G.pr = { k: b.k, a: ez((b.s - .05) / .8), from: -b.dir, u: ez(b.s), tie: b };
  },
});
const all = (c) => { if (u.all) return; u.all = G.all = true; rest(c); u.b = null; c.text(T2('남은 실이<br>함께 지나가요.')); for (let k = F.band.length; k < 5; k++) F.add(F.M.digits, dirOf(k), F.M.weft[k], true); F.band.forEach((b, i) => { if (b.s < 1) { b.to = 1.02; b.vmax = .42 - .03 * i; } }); c.poke(6); };

// ---- 걸음
// 번호를 넣지 않고 바로 왔으면 보기 번호 세 벌로. 이 두 걸음을 떠나면 비워요(G.demo)
const full = () => G.rows.filter((r) => r.D.length === 8), some = () => { if (!full().length) { G.held = G.rows; G.rows = EX.slice(0, 3).map((D) => ({ D, X: D.map(() => true) })); G.demo = true; } };
const COUNT = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'], clothName = () => (demos() === F.band.length ? '보기 번호로 지은 천' : '우리 반 천');
const BOARD = [
  { id: 'v-enter', to: 'mute', hand: mend, label: '보기 번호 넣기', aria: '우리 반 천', how: '3, 5, 8을 누르면 번호가 들어가고, 화살표로 고칠 번호를 골라요', now: '',
    // 덜 찬 단이 있으면 큰 단추는 쉬어요. 부르는 번호를 받다가 잘못 눌러 보기 번호로 채우거나 음악이 시작되지 않게, 여덟째 번호를 넣은 바로 뒤에 누른 것도 받지 않아요
    press(c) { wake(); const b = cur(); if (u.ex) return; if (half()) note(`번호를 ${COUNT[8 - u.T.D.length]} 개 더 넣으면 ${nameOf(F.band[u.T.k])}의 번호가 바뀌어요.`); else if (b) note(`번호를 ${COUNT[8 - b.D.length]} 개 더 넣으면 한 단이 돼요.`); else if (!whole().length) example(); else if (clock() - (u.kt || 0) > 600) c.next(); },
    enter: read((c, anew) => { G.eng = 0; G.mine = 1; if (!anew) { if (!G.board) { c.st.fade = 0; ours(); F.o.un = calm ? 1 : .05; } else if (F.band.length !== G.rows.length) ours(); /* 다른 걸음은 다 찬 단만 놓아요. 덜 찬 단을 다시 이어 받아요 */ F.Bf = F.B = Math.max(3, F.band.length); } G.pr = null; pad.hidden = false; if (G.kept) note('아까 넣은 번호예요. ' + NEXT); G.kept = false; }, () => ours()),
    tick(c, dt) {
      ease('un', 1.01, 1.6, dt); F.o.un = Math.min(1, F.o.un); ease('amb', .6, 1, dt); ease('tight', 0, 3, dt); if (u.ex) { c.poke(1); u.ex.t += dt; if (u.ex.t > .13) { u.ex.t = 0; key(u.ex.D[u.ex.i++], true); if (u.ex.i >= 8 || !cur()) u.ex = null; } }
      c.text(F.band.length ? '' : ENTER); G.labels = say.textContent ? [] : bands(); /* 앞의 글이 걷힌 다음에 이름을 붙여요 */ paper(); act.hidden = !!cur() || !!u.ex || half(); if (!act.hidden) c.label(whole().length ? '함께 울리기' : '보기 번호 넣기'); for (let k = 0; k < 8; k++) { const on = u.sel && u.sel.k === k; if (on) F.hl[k * 4] = u.sel.c; F.hl[k * 4 + 1] = on ? 1 : 0; }
    } },
  { id: 'v-ring', to: 'mute', hand: mute, label: '멈추고 이어서', aria: clothName, how: '스페이스를 누르면 베이스를 빼거나 넣어요', more: () => (F.band.length < 2 ? '' : demos() < F.band.length ? '. 숫자를 누르면 그 모둠이 쉬거나 다시 불러요' : '. 숫자를 누르면 그 보기 번호가 쉬거나 다시 울려요'), now: '',
    enter: read((c) => { G.board = true; const n = F.band.length, x = demos(); F.B = Math.max(n, 2); C.start(F.band.map((b) => b.D)); c.text(T2(C.two > 1 ? `${x ? '번호 두 벌' : '두 모둠'}씩 함께,<br>여덟 박마다 들어와요.` : n > 1 ? (x ? '번호 한 벌씩 여덟 박<br>늦게 들어와요.' : '모둠마다 여덟 박씩<br>늦게 들어와요.') : x ? '보기 번호의 멜로디가<br>베이스 위에 울려요.' : '한 모둠의 멜로디가<br>베이스 위에 울려요.', (n > 1 ? (x ? '단을 누르면 그 단이 쉬거나 다시 울려요. ' : '단을 누르면 그 모둠이 쉬거나 다시 불러요. ') : '') + '베이스를 빼면 무엇이 사라지는지 들어 보세요.')); second('베이스 빼기', bass); }, () => { some(); ours(full()); }),
    tick(c, dt) { ease('tight', 1, 2, dt); ease('amb', 1, .8, dt); C.step(); G.labels = bands(); for (let k = 0; k < 8; k++) { const p = k < F.band.length ? C.pos(k) : -1; F.hl[k * 4] = p; F.hl[k * 4 + 1] += ((p >= 0 ? 1 : 0) - F.hl[k * 4 + 1]) * (1 - Math.exp(-dt * 6)); F.hl[k * 4 + 2] = F.hl[k * 4 + 1] * .16; } if (C.run) c.poke(.5); else if (C.over) c.next(); else if (!u.cut) { u.cut = 1; c.poke(2); c.text(T2('울리던 음악이<br>멈췄어요.', '‘다시 듣기’를 누르면 처음부터 울려요.')); c.label('이어서'); $('#hit').setAttribute('aria-label', `${clothName()}. 스페이스를 누르면 처음부터 다시 울려요`); second('다시 듣기', () => goTo(c, 'v-ring')); } } }, // 끝까지 울렸으면 다음으로. '차례'를 열거나 자리를 비워 끊겼으면 여기서 기다려요
  { id: 'v-heard', to: 'mute', hand: idle, label: '이어서', aria: clothName, how: '스페이스를 누르면 다음으로 가요', now: '', enter: read((c) => { G.board = true; const n = F.band.length, x = demos(); F.B = Math.max(n, 2); c.text(T2(n < 2 ? '번호 여덟 개가<br>멜로디가 됐어요.' : x ? `번호 ${COUNT[n]} 벌이<br>하나의 음악이 됐어요.` : '서로 듣지 않고 지었는데<br>하나의 음악이 됐어요.', x === n ? '보기 번호로 지은 천이에요. 모둠의 번호를 넣으면 우리 반 천이 돼요.' : n > 1 ? '모두가 같은 베이스를 함께 잡고 있었기 때문이에요.' : '다른 모둠의 번호를 더 넣으면 여러 멜로디가 같은 베이스 위에서 함께 울려요.')); second(x === n ? '번호 넣기' : n < 8 ? '번호 더 넣기' : '다시 듣기', () => { if (x === n) G.demo = true; /* 보기 번호뿐이면 비우고 모둠의 번호를 받아요 */ goTo(c, x === n || n < 8 ? 'v-enter' : 'v-ring'); }); }, () => { some(); ours(full()); F.o.tight = 1; }), tick(c, dt) { ease('tight', 1, 2, dt); G.labels = bands(); } },
];
const end1 = (c, was) => { if (TEACH && was && full().length) { ours(full()); F.o.tight = F.o.amb = 1; F.B = Math.max(2, F.band.length); } else mine(); }, gone = (c, was) => { end1(c, was); Object.assign(F.o, { end: 1, back: 1, amb: .3 }); G.eng = 1; G.mine = 0; };
const STEPS = [
  { id: 'v-first', from: 'first', to: 'mute', hand: haul, tip: '아래로 당기세요', label: '실 당기기', at: () => { const o = one(); return L3(o[0], o[1], F.mid); }, now: '',
    enter: into((c) => { document.body.classList.add('door'); const n = F.M.warp.filter(Boolean).length, all4 = new Set(WARP.filter((_, i) => F.M.warp[i]).map((w) => w.les)).size === 4; c.text(T2(n ? `${all4 ? '네 시간 동안' : '지금까지'}<br>물든 실이에요.` : '아직 물들지 않은<br>실이에요.', n === 6 ? '한 가닥으로 이어진 실을 당겨서 풀어 보세요.' : '이 기기에 기록이 없는 곡의 실은 물들지 않은 채로 함께 걸려요. 당겨서 풀어 보세요.')); F.o.dip = 0; if (TEACH) second('칠판 화면으로', () => goTo(c, 'v-enter')); }, () => { F.o.dip = 0; G.eng = 1; G.mine = 0; }),
    did() { M.chord([38, 50], .5); },
    // 처음에는 엔진의 실이 그대로 있다가, 당기기 시작하면 같은 자리의 내 실이 넘겨받아 풀려요
    tick(c, dt) { const { p } = c.st, o = F.o; if (!u.done) { G.mine = sm(0, .05, p); G.eng = 1 - sm(.04, .09, p); o.un = cl((p - .08) / .92) * PULL; u.K = knotAt(c); o.amb = .2 + .1 * p; F.jig = Math.max(F.jig, p * .3); } else { G.mine = Math.min(1, G.mine + dt * 6); if (G.mine === 1) G.eng = Math.max(0, G.eng - dt * 5); c.st.p = Math.min(1, p + dt); ease('un', 1.02, 1.3, dt); ease('amb', .45, 1, dt); } o.dip = sm(PULL * .5, .9, o.un); const n = Math.min(6, Math.floor((u.done ? .46 + .6 * (o.un - PULL) / (1 - PULL) : p * .46) * 6.6)); for (let j = 0, k = u.k || 0; k < n; k++, j++) { u.k = k + 1; M.warp(k, 0, F.M.digits, j * .09, F.M.warp[k] ? 1 : .3); for (let i = 0; i < NW; i++) if (zone(i) === k) F.vib[i] = .7; } if (o.un > .97 && u.done) { o.un = o.dip = 1; G.eng = 0; G.mine = 1; c.next(); } } },
  ...[0, 1, 2, 3, 4].map(pass),
  { id: 'v-tight', to: 'mute', hand: haul, tip: '아래로 당겨 조이세요', label: '조이기', at: () => F.pt(.5, .5), now: '', enter: into((c, anew) => { c.text(G.all && !anew ? ALL5() : era(4)); if (!anew) { rest(c); later(calm ? .2 : 1.6, () => ready(c)); } }, () => loom(5)), did() { M.chord([38, 50, 57, 62, 66, 69, 74], .55, .06); F.vib.fill(.5); },
    tick(c, dt) { if (!u.done) F.o.tight = c.st.p * .45; else { ease('tight', 1, 3, dt); if (F.o.tight > .985) { F.o.tight = 1; c.next(); } } if (G.pr) G.pr.a = Math.min(G.pr.a, 1 - F.o.tight * 1.6); } },
  { id: 'v-cloth', to: 'mute', hand: wipe, tip: '쓸어 보세요', label: '이어서', aria: '내 천', how: '스페이스를 누르면 한 줄씩 들려요. 왼쪽과 오른쪽 화살표는 곡, 위와 아래 화살표는 시대의 소리예요', now: '',
    enter: read((c) => { G.pr = null; c.step.tip = '쓸어 보세요'; c.text(T2('내 천이<br>완성됐어요.', '천을 옆으로 쓸면 배운 곡이, 위아래로 쓸면 시대의 소리가 울려요.' + (F.dyeT.some((v) => v < .5) ? ' 물들지 않은 세로 실은 문지르면 옅게 물들어요.' : ''), (F.M.weft.some(Boolean) ? '금빛 점은 ' : '점무늬는 ') + (F.M.own ? '내 번호예요. ' : '파헬벨의 번호예요. ') + '3은 점 셋, 5는 다섯, 8은 여덟이에요.' + (F.M.weft.some(Boolean) && !F.M.weft.every(Boolean) ? ' 상아빛 점은 기록이 없어서 물들지 않은 가로 실이에요.' : ''))); G.digits = true; second('한 줄씩 듣기', line); }, mine), tick(c, dt) { ease('amb', 1, .8, dt); } },
  { id: 'v-class', to: 'mute', hand: wipe, label: TEACH ? '칠판 화면으로' : '이어서', aria: '내 천', how: '스페이스를 누르면 내 천이 한 줄씩 들려요', now: '',
    enter: read((c, anew) => { if (!anew && G.board) mine(); c.text(T2('이제 우리 반의 천을<br>함께 짜요.', '모둠에서 한 사람을 정해, 그 사람의 번호 여덟 개를 선생님께 불러 주세요. ' + (TEACH ? '그 여덟 개가 칠판에서 천의 한 단이 돼요.' : '칠판의 음악까지 듣고 나서 ‘이어서’를 누르세요.')) + `<div class="my"><p class="s">${F.M.own ? '내 번호' : '파헬벨의 번호'}</p>${eight()}</div>`); G.digits = true; if (TEACH) second('칠판 없이 이어서', () => goTo(c, 'v-last')); }, mine), tick(c, dt) { ease('amb', 1, .8, dt); } },
  ...(TEACH ? BOARD : []),
  // 모든 날실이 걸려 있던 맨 윗줄. 다시 한 가닥이 되면 엔진의 실에게 자리를 넘겨요
  { id: 'v-last', to: 'last', hand: haul, cord: true, tip: '아래로 당기세요', label: '윗줄 당기기', at: () => (F.P ? F.P[4] : F.pt(.5, 1.05)), now: T2('천의 맨 윗줄을<br>당겨 보세요.', '세로 실이 모두 걸려 있는 한 가닥이에요.'),
    enter: into((c) => { if (u.drop) { c.st.fade = 0; mine(); } F.tiltT = [0, 0]; G.pr = null; G.eng = 0; G.mine = 1; }, end1), did(c) { G.tw = 1; c.text(''); F.vib.fill(.9); M.chord([48, 55, 60, 64, 67, 72, 76], .6, .05); },
    tick(c, dt) { if (!u.done) return; ease('end', 1.02, 1.5, dt); ease('back', 1.02, 1.1, dt); ease('amb', .3, 1, dt); c.st.p = cl(F.o.end); if (F.o.end > .995) { F.o.end = 1; const w = c.world; let d = w ? 0 : 1; if (w) for (let i = 0; i < w.N; i += 280) d += w.W.D[i * 4] / Math.ceil(w.N / 280); u.d1 = d; if (d > .97 || (u.late = (u.late || 0) + dt) > 1.5) G.eng = Math.min(1, G.eng + dt * 5); if (G.eng === 1) G.mine = Math.max(0, G.mine - dt * 6); } if (G.mine === 0) { F.o.back = 1; c.next(); } } },
  // 맨 처음 장면과 같은 실, 같은 손짓
  { id: 'v-again', hand: pluck, tip: '실을 잡아당겼다 놓아 보세요', label: '실 당기기', chord: [48, 55, 60, 64, 67, 72, 76], now: T2('맨 처음에 당긴<br>그 실이에요.', '네 시간의 실이 모두 이 한 가닥에 걸려 있었어요. 한 번 더 당겨 보세요.'), enter: into(() => {}, gone), tick() {} },
  { id: 'v-end', hand: pluck, label: '차례 보기', chord: [48, 55, 60, 64, 67, 72, 76], how: '스페이스를 누르고 있으면 실이 당겨져요', now: '', press: () => $('#btIndex').click(), plucked(c, g) { c.strike(.3 + Math.min(.35, g * 2), .05); },
    enter: read((c) => { tell(c, T2('반대쪽 끝은<br>우리 반이<br>잡고 있어요.', G.board && F.band.length > 1 && !demos() ? '모둠마다 다른 번호가 같은 베이스에 걸려 한 음악이 됐어요.' : '서로 다른 번호도 같은 베이스에 걸면 한 음악이 돼요.')); if (!store.d.done.weaving) { store.d.done.weaving = 1; store.save(); } }, gone), tick(c, dt) { ease('amb', .55, .8, dt); } },
];

// ---- 매 장
const breath = () => (calm ? .5 : .5 + .5 * Math.sin(time * 3.2));
function each(c, dt) {
  const { st } = c, q = c.q; time += dt; if (!layer || me !== c.step.id) return; if (!G.on) { G.on = true; back(); if (u.sub) { sub.hidden = false; document.body.classList.add('vs'); } pad.hidden = me !== 'v-enter'; } // 자리를 비웠다 돌아온 때
  room(c, dt); lens(c); voice(c); F.frame(); if (u.w != null && (u.w -= dt) <= 0) { u.w = null; u.then(); } else if (u.w != null) c.poke();
  const p = u.ph; if (p) { c.poke(); p.t += dt; while (p.n < 8 && p.t >= p.n * .23) { p.weft ? pluckF(p.z * 8 + p.n) : pluckW(p.z * 8 + p.n); p.n++; } if (p.n > 7) u.ph = null; }
  const id = me; c.step.tick(c, dt); if (me !== id) c.step.tick(c, 0); const o = c.step, held = st.held && o.hand !== pluck;
  F.step(dt, (b, n) => { if (G.board) return; const L = F.band.find((x) => x.s < 1 && x.to > 0) || b; if (b === L) M.beat(n, u.all ? 1 : b.k, F.M.digits); }, (b) => fin(c, b));
  // 당기던 윗줄은 놓으면 떨리다 멎어요
  if (o.hand === pluck) F.tug = c.world || !st.held ? F.tug.map((v) => v * (calm ? 0 : -Math.exp(-dt * 5) * Math.cos(dt * 60))) : [c.hand.fx * unit(), -c.hand.fy * unit()]; else if (!held || !o.cord) F.tug = F.tug.map((v) => v * (G.tw && !calm ? -Math.exp(-dt * 5) * Math.cos(dt * 60) : Math.exp(-dt * 10))); if (Math.hypot(...F.tug) < .004) { F.tug = [0, 0]; G.tw = 0; }
  const pr = art.lost ? null : G.pr, gap = pr ? .50 * pr.a * ez(pr.u) : 0; F.o.gap += (gap - F.o.gap) * (1 - Math.exp(-dt * 5)); const e0 = px(F.pt(0, .5)), e1 = px(F.pt(1, .5)); F.pp = Math.abs(e1[0] - e0[0]) * q / NW;
  const O1 = one(); F.fill(O1, u.K); const P = F.P = F.cord(O1), un = cl(F.o.un), wd = (2800 / (c.world ? c.world.N : 2800)) ** .5258, T = G.ties = [], f = ez(un * 3), end = ez(F.o.end), col = L3(F.o.dip < 1 ? L3(F.hue, RAWC, F.o.dip) : RAWC, rgb(RAW), end), cb = mix(mix(1.35, .9, f), 1.35, end) * (c.world ? G.mine : 1), cw = mix(mix(.017 * wd, .026, f), .017 * wd, end);
  for (let i = 0; i < 8; i++) T.push([P[i], P[i + 1], col, cb, cw, F.jig * .02]);
  // 판화와, 그것을 이끄는 금빛 실
  G.prints = []; if (pr && pr.a > .01) {
    const S1 = F.S, r = ART[WEFT[pr.k].art], rh = r[3] / r[2], yf = F.pt(.5, F.fell)[1], hh = S1.y2 - yf, w = Math.min(hh * .37 / rh, 1.75), a = 1 - pr.u, X = { id: WEFT[pr.k].art, c: [mix(pr.from * (S1.hw + 3), 0, pr.u), yf + hh * .57 + a * 1.2, -.75], w, ry: a * .7 * pr.from, rz: a * -.16 * pr.from + F.jig * .03 * Math.sin(time * 9), a: pr.a }, b = pr.tie; G.prints.push(X);
    if (b && b.s > .01) { const L = b.dir > 0; T.push([F.pt(L ? -.06 : 1.06, (b.k + .5) / F.Bf), [X.c[0] + (L ? -1 : 1) * w * .8, X.c[1] - w * rh * .55, X.c[2]], F.M.weft[pr.k] ? GILT : RAWC, 1.4 * pr.a * (1 - F.o.tight), .030, F.jig * .006]); }
  }
  // 손에 잡히는 매듭과 빛의 자리. 빛은 손을 따라와요
  const br = breath(); G.knots = []; let K = null; if ((st.mode === 'pull' || (held && !u.done)) && o.hand !== pluck) K = o.hand === cast ? (u.b && u.b.s < 1 ? head() : null) : o.hand === haul ? knotAt(c) : null; else if (o.hand === wipe && !u.last && o.tip) K = F.pt(.5, .55); if (K) { const s = eye.spot(K); G.knots.push([s[0], s[1], 46 + 7 * br, 1, o.hand === cast ? [1, .74, .36] : [1, .86, .62]]); }
  const g = held && c.grab && !c.grab.key, lp = g ? eye.at((c.grab.x + (o.hand === wipe ? u.l[0] - c.grab.x : c.hand.fx)) / c.w, (c.grab.y + (o.hand === wipe ? u.l[1] - c.grab.y : c.hand.fy)) / c.h, 7) : K ? [K[0], K[1] + .4, 3.2] : [1.2, 2.6, 3.4]; G.LP = L3(G.LP, lp, 1 - Math.exp(-dt * 4)); if (K && !g) G.LP[2] = Math.max(G.LP[2], 2);
  tags(); const mv = F.busy || u.done || u.all || G.tw || Math.hypot(...F.tug) > .01 || Math.abs(F.o.gap - gap) > .004 || Math.abs(F.B - F.Bf) > .003 || C.run; if (mv) c.poke(.4); G.lull = !mv && !held && st.fade > .98; if (!c.world) { if (!flat) flat = new Flat(); flat.cv.hidden = false; flat.draw(c.w, c.h, Math.min(c.q, 1.5), F, scene(c)); } else if (flat) { flat.free(); flat = null; }
}
// 무대의 바탕빛은 앞뒤 장면의 것에서 시작해 돌아가요
const scene = (c) => { const y = Math.max(1 - ez(F.o.un * 1.4), ez(F.o.end)), m = eye.spot(eye.E.at), e = c.world ? c.world.spot([0, .05, 0]) : [.5, .5]; return { eye, ties: G.ties, prints: G.prints, knots: G.knots, LP: G.LP, fade: c.st.fade, q: c.q, bg: { C: L3([.0060, .0042, .0030], [.010, .008, .007], y), O: [mix(m[0], e[0], y), mix(1 - m[1], 1 - e[1], y)] } }; };
// 엔진의 실 한 가닥을 내 무대 위에. world.threads와 같지만, 뜯을 때 손가락 아래에서 꺾여요
function thread(world, w, h, fade) { const { gl, C, N, W } = world, k = .0112 * (2800 / Math.min(2800, N)) ** .5258; gl.disable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, world.blank); if (world.knot) world.glow(w, h); W.draw({ VP: C.VP, RES: [w, h], PX: C.px, WD: [k, k], T0: world.t0, GV: world.grab, EY: C.eye, FADE: fade, HAND: world.hand, DM: 0, TX: 0, PA: 0, PB: 0, MX: 0, PG: 1, PR: [0, 0, 1, 1], KW: [0, 0], KK: [0, 0] }); }
function clear() { if (stage) stage.free(); stage = null; }
function paint(c, w, h) {
  const { world, st } = c, id = w + h * 1e5; if (me !== c.step.id) return world.draw(w, h); if (G.lull && stage && stage.world === world && stage.at === id && (G.odd = !G.odd)) return; // 손을 기다리는 동안에는 매듭의 빛만 숨 쉬니 두 장에 한 번만 그려요
  if (!stage || stage.world !== world || stage.gl !== world.gl) { clear(); stage = new Stage(world); } stage.at = id; eye.look(w, h); stage.draw(w, h, F, scene(c)); if (G.eng > .001) thread(world, w, h, st.fade * G.eng);
}

// 가운데 모양에서는 엔진의 실이 어두워요. 자리는 한 가닥 그대로예요
const line0 = dyed(DYE), dark = { ...line0, still: '', make: (n) => { const o = line0.make(n); for (let i = 0; i < n; i++) o[i * FL + 7] = 0; return o; } };
art.ready = () => { if (cc && G.on) cc.poke(2); };
export default {
  shapes: { first: line0, mute: dark, last: dyed(RAW) },
  steps: STEPS.map((o) => ({ dir: [0, 0], ...o, frame: each, draw: paint })),
  need: (c) => { load(); c.S.warm('o8', 'hf'); },
  hush: () => { G.on = false; if (C) C.stop(); u.ph = u.ex = null; if (layer) { for (const el of [...layer.dim, ...layer.num, ...layer.tag]) el.style.opacity = el.o = 0; sub.hidden = pad.hidden = true; document.body.classList.remove('vs', 'vt', 'vb'); } if (flat) { flat.free(); flat = null; } clear(); if (cc) cc.poke(1); }, // 그리기가 쉬고 있었으면 깨워요. 숨긴 번호판과 단추는 다음 장에서 돌아와요
};
// 시험이 들여다보는 자리(test/s11*.py)
export const peek = () => ({ id: me, un: F.o.un, tight: F.o.tight, end: F.o.end, eng: G.eng, mine: G.mine, bands: F.band.map((b) => ({ D: b.D.join(''), s: b.s, gold: !!b.gold })), warp: F.M.warp, weft: F.M.weft, digits: F.M.digits.join(''), own: F.M.own, pr: G.pr && { k: G.pr.k, a: G.pr.a }, labels: G.labels.map((l) => l.t), sel: u.sel ? [u.sel.k, u.sel.c, u.sel.run] : null, see: u.see == null ? null : u.see, note: memo ? memo.textContent : '', led: led ? led.R.filter((x) => !x.r.hidden).map((x) => x.g.textContent + ' ' + x.c.map((b) => b.textContent || '_').join('')) : [], run: !!(C && C.run), art: !!art.im, flat: !!flat, done: !!u.done, busy: F.busy });
export const inside = () => ({ C, M, u }); export { F, G, eye, px, onCloth };
