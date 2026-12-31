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

export const CSS = `#vled{margin:0 0 .5em}#vled[hidden],#vled .r[hidden]{display:none}#vled .r{display:flex;height:clamp(44px,6.1vh,70px);background:linear-gradient(90deg,rgba(246,226,184,.1),rgba(246,226,184,.42) 30%) 0 100%/100% 1.5px no-repeat}#vled button{min-height:0;padding:0;border-radius:10px;font-weight:800;line-height:1;touch-action:manipulation;cursor:pointer}
#vled .g{flex:0 0 3em;text-align:left;font-size:clamp(17px,1.5vw,30px);white-space:nowrap}#vled .c{flex:1;font-size:clamp(25px,2.3vw,46px);color:var(--a);font-variant-numeric:tabular-nums}#vled button:disabled{cursor:default}#vled .r.next .g{opacity:.72}
#vled .c.at{background:rgba(246,226,184,.16);box-shadow:inset 0 -4px 0 var(--a)}#vled .c.fix{background:var(--a);color:var(--on);text-shadow:none}
@media(max-aspect-ratio:95/100){#vled .r{height:clamp(46px,5.4vh,80px)}#vled .g{font-size:clamp(17px,3vw,30px)}#vled .c{font-size:clamp(26px,5.6vw,54px)}}/* 휴대폰에서는 이름을 위에 적어 숫자 칸을 넓혀요 */@media(max-width:599px) and (min-height:700px){#vled .r{flex-wrap:wrap;height:auto}#vled .g{flex:0 0 100%;height:30px}#vled .c{height:46px}}@media(max-height:519px){#vled{margin:0 0 .2em}#vled .r{height:40px}#vled .g{font-size:16px}#vled .c{font-size:23px}}`;

export class Ledger {
  // pick(k, c): k번째 단의 c번째 번호를 골랐어요. redo(k): 단의 이름을 눌렀어요
  constructor(pad, pick, redo) {
    const el = this.el = document.createElement('div'); el.id = 'vled'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', '넣은 번호'); el.innerHTML = Array.from({ length: 8 }, (_, k) => `<div class="r" data-k="${k}" hidden><button type="button" class="g" tabindex="-1"></button>${Array.from({ length: 8 }, (_, c) => `<button type="button" class="c" data-c="${c}" tabindex="-1"></button>`).join('')}</div>`).join(''); // 자판으로는 화살표로 골라요
    pad.prepend(el); this.R = [...el.children].map((r) => ({ r, g: r.firstChild, c: [...r.querySelectorAll('.c')] })); this.was = '';
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { const k = +b.parentElement.dataset.k; if (b.dataset.c) pick(k, +b.dataset.c); else redo(k); } });
  }
  // L: 보여 줄 단 { k, name, D, next 아직 비어 있는 다음 단인지 }. at: 다음 번호가 들어갈 칸 [k, c], fix: 고치는 중인지
  draw(L, at, fix) {
    const s = JSON.stringify([L, at, fix]); if (s === this.was) return; this.was = s;
    this.R.forEach(({ r, g, c }, k) => { const o = L.find((x) => x.k === k); r.hidden = !o; if (!o) return; r.classList.toggle('next', !!o.next); g.textContent = o.name; g.disabled = !o.D.length; g.setAttribute('aria-label', `${o.name} 번호를 처음부터 다시 넣기`); c.forEach((b, i) => { const d = o.D[i], on = !!at && at[0] === k && at[1] === i; b.textContent = d || ''; b.disabled = !d; b.setAttribute('aria-label', d ? `${o.name} ${NTH[i]} 번호 ${d}` : `${o.name} ${NTH[i]} 칸`); b.classList.toggle('at', on && !fix); b.classList.toggle('fix', on && fix); }); });
  }
}
