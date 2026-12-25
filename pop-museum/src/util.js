/* 작은 도구들 */
export const h = (tag, attrs = {}, ...kids) => {
  const [t, ...cls] = tag.split('.'), e = document.createElement(t || 'div'); if (cls.length) e.className = cls.join(' ');
  for (const k in attrs) { const v = attrs[k]; if (v == null || v === false) continue; if (k === 'html') e.innerHTML = v; else if (k === 'on') for (const n in v) e.addEventListener(n, v[n]); else if (k === 'style' && typeof v === 'object') for (const p in v) e.style.setProperty(p, v[p]); else if (k === 'class') e.className += (e.className ? ' ' : '') + v; else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat(3)) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)); return e;
};
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1) - 0xAC00; if (c < 0 || c > 11171) return w + b; const j = c % 28; return w + (j && !(j === 8 && a === '으로') ? a : b); };
/* 학생마다 다르지만 다시 열어도 같은 섞기 */
export const shuffled = (a, seed) => { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0; /* 옆 번호끼리 비슷한 순서가 나오지 않게 한 번 더 뒤섞는다 */ s = Math.imul(s ^ s >>> 16, 0x45d9f3b); s = Math.imul(s ^ s >>> 13, 0xc2b2ae35); s = (s ^ s >>> 16) >>> 0; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* 느린 기기인가: 움직임과 그림 해상도를 줄인다 */
export const lite = (() => { const q = new URLSearchParams(location.search); if (q.has('lite')) return true; const m = navigator.deviceMemory || 4, c = navigator.hardwareConcurrency || 4; return m <= 2 || c <= 4 && m <= 3; })();
