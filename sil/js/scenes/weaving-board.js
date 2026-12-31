// 칠판의 장부. 모둠이 부른 번호를 숫자로 보여 줘서 그 자리에서 맞는지 볼 수 있고, 누른 번호 하나만 고칠 수 있어요.
// 넣은 번호는 이 탭에만(sessionStorage) 남아요. 새로 고쳐도 그대로 있고, '다음 반 준비하기'를 누르거나 탭을 닫으면 사라져요(lesson/ui.js의 wipe). 이름도 학번도 없는 숫자뿐이에요
import { BOARD } from '../../lesson/ui.js';
export const NTH = ['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째'];
export function remember(rows) { try { if (rows.length) sessionStorage.setItem(BOARD, JSON.stringify(rows)); else sessionStorage.removeItem(BOARD); } catch (e) { /* 저장을 막은 기기 */ } }
// 망가진 것은 버리고, 덜 찬 단은 맨 끝에 있을 때만 받아요. g는 모둠의 번호이고, 겹치면 새로 받게 0으로
export function recall() {
  try {
    const L = JSON.parse(sessionStorage.getItem(BOARD) || '[]').slice(0, 8), seen = new Set(), ok = (r) => r && Array.isArray(r.D) && Array.isArray(r.X) && r.D.length > 0 && r.D.length <= 8 && r.D.every((d) => [3, 5, 8].includes(d));
    return L.filter((r, i) => ok(r) && (r.D.length === 8 || i === L.length - 1)).map((r) => { const g = Number.isInteger(r.g) && r.g > 0 && r.g < 9 && !seen.has(r.g) ? r.g : 0; seen.add(g); return { D: r.D, X: r.D.map((_, i) => r.X[i] === true), g }; });
  } catch (e) { return []; }
}

export const CSS = `#vled{position:relative;margin:0 0 .5em}#vled[hidden],#vled [hidden]{display:none}#vled .r{display:flex;height:clamp(44px,6.1vh,70px);background:linear-gradient(90deg,rgba(246,226,184,.1),rgba(246,226,184,.42) 30%) 0 100%/100% 1.5px no-repeat}#vled button{min-height:0;padding:0;border-radius:10px;font-weight:800;line-height:1;touch-action:manipulation;cursor:pointer}
#vled .g{flex:0 0 3em;text-align:left;font-size:clamp(17px,1.5vw,30px);white-space:nowrap}#vled .c{flex:1;font-size:clamp(25px,2.3vw,46px);color:var(--a);font-variant-numeric:tabular-nums}#vled button:disabled{cursor:default}#vled .r.next .g{opacity:.72}
#vled .c.at{background:rgba(246,226,184,.16);box-shadow:inset 0 -4px 0 var(--a)}#vled .c.fix{background:var(--a);color:var(--on);text-shadow:none}
#vled .o,#vled .t button{font-weight:700;font-size:clamp(16px,1.3vw,26px);white-space:nowrap;box-shadow:inset 0 0 0 1.5px rgba(246,226,184,.4);background:rgba(8,7,7,.6)}#vled .o{flex:5;margin:3px 0 5px .5em}#vled .t i{font-style:normal}#vled .t{position:absolute;right:0;top:0;display:flex;gap:8px;height:44px}#vled .t button{padding:0 .7em}#vled .t button:disabled{visibility:hidden}
/* 전체 화면이 아닌 크롬 창은 높이가 600쯤이에요. 여덟 단이 다 들어가게 줄을 낮춰요 */@media(min-aspect-ratio:95/100) and (max-height:679px){#vled .r{height:clamp(28px,calc((100vh - 300px)/8),44px)}#vled .g{font-size:clamp(17px,1.5vw,26px)}#vled .c{font-size:clamp(22px,min(2.3vw,5vh),34px)}#vled .o{font-size:clamp(15px,1.2vw,18px)}#vpad .m{font-size:clamp(16px,1.45vw,20px)}#vpad .d{min-height:64px;font-size:34px}#vpad .e{min-height:48px;font-size:clamp(16px,1.4vw,20px)}}
/* 한 단만 보이는 화면: 이름 옆에 넘겨 보는 단추, 그 아래에 번호 여덟 개 */#vled.one .r{flex-wrap:wrap;height:auto}#vled.one .g{flex:0 0 38%;margin-right:50%;height:44px}#vled.one .c{flex:0 0 12.5%;height:clamp(46px,5.4vh,80px)}#vled.one .o{flex:0 0 calc(62.5% - .5em)}@media(max-aspect-ratio:95/100){#vled .g{font-size:clamp(17px,3vw,30px)}#vled .c{font-size:clamp(26px,5.6vw,54px)}#vled .o,#vled .t button{font-size:clamp(16px,2.4vw,24px)}}
@media(max-height:519px){#vled{margin:0 0 .2em}#vled.one .g{height:40px;font-size:16px}#vled.one .c{height:40px;font-size:23px}#vled .t{height:38px;gap:5px}#vled .t button,#vled .o{font-size:15px;padding:0 .5em}}@media(max-height:519px) and (max-width:700px){#vled .t i{display:none}}`;

export class Ledger {
  // on.pick(k, c): k번째 단의 c번째 번호를 골랐어요. on.redo(k): 단의 이름을 눌렀어요. on.turn(±1): 앞이나 다음 단을 봐요. on.other(): 다른 모둠의 번호를 먼저 받아요
  constructor(pad, on) {
    const el = this.el = document.createElement('div'); el.id = 'vled'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', '넣은 번호'); el.innerHTML = Array.from({ length: 8 }, (_, k) => `<div class="r" data-k="${k}" hidden><button type="button" class="g" tabindex="-1"></button>${Array.from({ length: 8 }, (_, c) => `<button type="button" class="c" data-c="${c}" tabindex="-1"></button>`).join('')}<button type="button" class="o" hidden>다른 모둠 먼저</button></div>`).join('') + '<div class="t" hidden><button type="button" aria-label="앞 모둠의 번호 보기">앞<i> 모둠</i></button><button type="button" aria-label="다음 모둠의 번호 보기">다음<i> 모둠</i></button></div>'; // 번호는 자판으로는 화살표로 골라요
    pad.prepend(el); this.R = [...el.querySelectorAll('.r')].map((r) => ({ r, g: r.firstChild, c: [...r.querySelectorAll('.c')], o: r.lastChild })); this.t = el.lastChild; this.was = '';
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.parentElement === this.t) return on.turn(b === this.t.firstChild ? -1 : 1); const k = +b.parentElement.dataset.k; if (b.dataset.c) on.pick(k, +b.dataset.c); else if (b.className === 'o') on.other(); else on.redo(k); });
  }
  // L: 보여 줄 단 { k, name, D, next 아직 비어 있는 다음 단인지, other '다른 모둠 먼저'를 놓을지 }. at: 다음 번호가 들어갈 칸 [k, c], fix: 고치는 중인지. turn: 한 단만 보일 때 [앞, 다음]으로 넘길 수 있는지. one: 한 단만 보이는 화면인지
  draw(L, at, fix, turn, one) {
    const s = JSON.stringify([L, at, fix, turn, one]); if (s === this.was) return; this.was = s; this.el.classList.toggle('one', one); this.t.hidden = !turn; if (turn) [...this.t.children].forEach((b, i) => { b.disabled = !turn[i]; });
    this.R.forEach(({ r, g, c, o: x }, k) => { const o = L.find((y) => y.k === k); r.hidden = !o; if (!o) return; r.classList.toggle('next', !!o.next); g.textContent = o.name; g.disabled = !!o.next; g.setAttribute('aria-label', `${o.name} 번호를 처음부터 다시 넣기`); x.hidden = !o.other; c.forEach((b, i) => { const d = o.D[i], on = !!at && at[0] === k && at[1] === i; b.hidden = !!o.other && i > 2; b.textContent = d || ''; b.disabled = !d; b.setAttribute('aria-label', d ? `${o.name} ${NTH[i]} 번호 ${d}` : `${o.name} ${NTH[i]} 칸`); b.classList.toggle('at', on && !fix); b.classList.toggle('fix', on && fix); }); });
  }
}
