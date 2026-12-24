// 빛 무대의 작은 부품: 단추·아이콘·글 도우미. 네 단계가 함께 쓴다.
export const css = c => `rgb(${c.map(v => Math.round(v * 255))})`;
export const bare = t => t.replace(/[✓✗▶]\s*/g, '');                      // 원문의 '✓ ' '✗ ' '▶ '는 선 아이콘으로 바꿔 그린다
export const hertz = v => (v >= 1000 ? Math.round(v / 100) * 100 : Math.round(v)) + ' Hz';      // 늘 Hz로 적는다(닫는 동안 단위가 바뀌면 숫자가 커진 것처럼 보인다)
export const cutLabel = label => { const i = label.indexOf(' '); return [label.slice(0, i), label.slice(i + 1)]; };
export function el(tag, cls = '', html = '') { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; }
export function button(cls, html, run) { const n = el('button', cls, html); n.type = 'button'; n.onclick = run; return n; }
// 바뀐 것만 고친다(매 프레임 불려도 화면을 다시 짜지 않게).
export const flag = (n, k, on) => { if (n.classList.contains(k) !== !!on) n.classList.toggle(k, !!on); };
export const attr = (n, k, v) => { v = String(v); if (n.getAttribute(k) !== v) n.setAttribute(k, v); };
export const put = (n, t) => { if (n.textContent !== t) n.textContent = t; };

export const icon = (d, cls = '') => `<svg class="ls-ic${cls && ' ' + cls}" viewBox="0 0 20 20" aria-hidden="true">${d}</svg>`;
export const DRAW = {
  play: '<path d="M6.5 4v12L16 10z"/>', stop: '<path d="M5.5 5.5h9v9h-9z"/>', loop: '<path d="M3.5 9A6.6 6.6 0 0 1 15 5.6M16.5 11A6.6 6.6 0 0 1 5 14.4M15.4 2.4v3.4H12M4.6 17.6v-3.4H8"/>',
  undo: '<path d="M4 7.5h8a4.3 4.3 0 0 1 0 8.6H7.5M4 7.5 7.6 4M4 7.5 7.6 11"/>', check: '<path d="m4 10.6 4 4L16.2 6"/>', cross: '<path d="m5 5 10 10M15 5 5 15"/>',
  ring: '<circle cx="10" cy="10" r="6.4"/>', next: '<path d="M3.5 10h13M11.5 5l5 5-5 5"/>', prev: '<path d="M16.5 10h-13M8.500 5l-5 5 5 5"/>',
  hint: '<path d="M7.3 7.3a2.8 2.8 0 1 1 4.1 2.500c-1 .5-1.4 1.1-1.4 2.2M10 15.2v.3"/>', ear: '<path d="M3 8v4M6.5 5.500v9M10 3v14M13.500 6v8M17 8.500v3"/>',
  beat: '<path d="M7 15.500V4.500l9-1.500v10.500M7 15.500a2.200 1.900 0 1 1-4.400 0 2.200 1.900 0 0 1 4.400 0M16 13.500a2.200 1.900 0 1 1-4.400 0 2.200 1.900 0 0 1 4.400 0"/>',
  lock: '<path d="M4.500 9h11v7.500h-11zM7 9V6.500a3 3 0 0 1 6 0V9"/>'
};
export const ICON = Object.fromEntries(Object.entries(DRAW).map(([k, d]) => [k, icon(d)]));
export const MARK = icon(DRAW.check, 'ls-ok'), MISS = icon(DRAW.cross, 'ls-bad');
export const NOTE = { ok: 'check', no: 'cross', tell: 'hint', info: 'hint', hint: 'hint', music: 'ear' };

// 도트 글자판. 장면의 lcd()가 있으면 글이 때마다 바뀐다.
export const words = (text, small = '') => el('div', 'ls-lcd ls-words', `<p>${text}</p>${small ? `<small>${small}</small>` : ''}`);
export const missing = (list, seen) => list.filter(k => !seen.has(k));
export const listen = names => names.length ? `${names.join('·')} 듣기` : '';
// 빛 위의 이름표: [자리, 글, 모양]
export const TAGS = [['hi', '높은 떨림'], ['lo', '낮은 떨림']];
