// 작은 도구들
export const h = (tag, attrs = {}, ...kids) => {
  const [t, ...cls] = tag.split('.'), e = document.createElement(t || 'div'); if (cls.length) e.className = cls.join(' ');
  for (const k in attrs) { const v = attrs[k]; if (v == null || v === false) continue; if (k === 'html') e.innerHTML = v; else if (k === 'on') for (const n in v) e.addEventListener(n, v[n]); else if (k === 'style' && typeof v === 'object') for (const p in v) e.style.setProperty(p, v[p]); else if (k === 'class') e.className += (e.className ? ' ' : '') + v; else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat(3)) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)); return e;
};
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const mod = (v, n) => ((v % n) + n) % n;
export const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const median = (a) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
export const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
export const sd = (a) => { const m = mean(a); return a.length ? Math.sqrt(mean(a.map((v) => (v - m) ** 2))) : 0; };
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1) - 0xAC00; if (c < 0 || c > 11171) return w + b; const j = c % 28; return w + (j && !(j === 8 && a === '으로') ? a : b); }; // josa('킥','이','가') → 킥이
export const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// 기기 수준 0~3: 가루 수·물결·3D 품질을 정한다
export function deviceTier() {
  const q = new URLSearchParams(location.search).get('tier'); if (q != null && q !== '') return clamp(+q | 0, 0, 3);
  let r = ''; try { const c = document.createElement('canvas'), gl = c.getContext('webgl2'); if (!gl) return 0; const x = gl.getExtension('WEBGL_debug_renderer_info'); r = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); const l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } catch { return 0; }
  if (/swiftshader|llvmpipe|software|basic render/i.test(r)) return 0;
  const touch = navigator.maxTouchPoints > 1, mem = navigator.deviceMemory || 4, cores = navigator.hardwareConcurrency || 4;
  if (/Mali-(4|T|G31|G51|G52)|Adreno \(TM\) [345]|PowerVR (Rogue )?G[E6]|SGX/i.test(r) || mem <= 2 || cores <= 4 && touch && mem <= 4) return 1;
  return !touch && /RTX|GTX|RX \d|Radeon Pro|Apple M/i.test(r) ? 3 : 2;
}
// 북과 글을 위아래로 쌓는 화면인가. 눕힌 휴대폰은 폭이 좁아도 나란히 놓는다(css의 @media와 같은 조건)
export const stacked = () => matchMedia('(max-width:640px),(max-width:899px) and (min-height:481px)').matches;
// 그 손가락을 뗄 때 한 번 부른다. 칸 밖에서 떼어도 놓치지 않게 창 전체에서 듣는다
export const lift = (id, f) => { const K = ['pointerup', 'pointercancel'], end = (e) => { if (e.pointerId !== id) return; K.forEach((t) => removeEventListener(t, end, true)); f(e.timeStamp); }; K.forEach((t) => addEventListener(t, end, true)); };
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
