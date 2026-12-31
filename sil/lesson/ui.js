// baroque/src/ui.js에서 옮겨 왔어요(커밋 4c05e02의 것). [S3] 표시가 붙은 곳만 달라요. 기존 학습지의 기록(baroque-v1)은 읽지도 쓰지도 않아요.
// 화면 도구와 기기에 저장하는 기록
export const $ = (q, r = document) => r.querySelector(q);
export const $$ = (q, r = document) => [...r.querySelectorAll(q)];
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ez = (x) => x * x * (3 - 2 * x);
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
// 음 이름(계이름은 라장조·사단조마다 달라서, 화면에는 음이름을 우리말로)
const NM = ['다', '올림다', '라', '내림마', '마', '바', '올림바', '사', '내림가', '가', '내림나', '나'];
const EN = ['도', '도♯', '레', '미♭', '미', '파', '파♯', '솔', '라♭', '라', '시♭', '시'];
export const nm = (m) => EN[((Math.round(m) % 12) + 12) % 12];
export const nmk = (m) => NM[((Math.round(m) % 12) + 12) % 12];

const KEY = 'sil-v1'; // [S3] 우리가 쓰는 저장 이름은 모두 sil로 시작해요
export const BOARD = 'sil-board'; // [S11] 칠판에 넣은 모둠의 번호(js/scenes/weaving-board.js). 이 탭에만 남고, 기록을 지울 때 함께 지워요
const blank = () => ({ at: ['', 0], seen: {}, ear: {}, lines: [], digits: null, made: {}, note: {}, found: {}, sent: {}, done: {}, skip: {} }); // [S3] done: 끝까지 한 자리(순서 파일의 id). skip: '그냥 넘어가기'로 지나간 단계('id 단계')
const obj = (v, like = {}) => !!v && typeof v === 'object' && Array.isArray(v) === Array.isArray(like);
// 안쪽 값까지 살펴요: 옛 판에서 왔거나 망가진 기록이 화면을 멈추지 않게, 맞는 것만 골라 담아요
const num = (x) => typeof x === 'number' && isFinite(x), pick = (o, ok) => Object.fromEntries(Object.entries(o).filter(([, v]) => ok(v)));
const tidy = (b) => {
  const f = b.found; b.ear = pick(b.ear, (e) => obj(e) && num(e.a)); b.note = pick(b.note, (x) => typeof x === 'string'); b.seen = pick(b.seen, num); b.skip = pick(b.skip, num);
  if (b.digits && !(Array.isArray(b.digits) && b.digits.length === 8 && b.digits.every((x) => [3, 5, 8].includes(x)))) b.digits = null;
  b.found = Object.fromEntries(Object.entries(f).filter(([k, v]) => (k === 'tried' ? Array.isArray(v) : k === 'air' ? v >= 0 && v < 5 : true)));
  b.at = [typeof b.at[0] === 'string' ? b.at[0] : '', num(b.at[1]) ? b.at[1] : 0]; return b;
};
export const store = {
  d: blank(),
  // 망가졌거나 옛 모양인 기록도 열리게: 같은 종류의 값만 옮겨 담아요
  load() { const b = blank(); try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (obj(j)) for (const k in b) if (j[k] != null && (b[k] === null || typeof j[k] === typeof b[k]) && (b[k] === null || typeof b[k] !== 'object' || obj(j[k], b[k]))) b[k] = j[k]; } catch (e) { /* 저장을 막은 기기 */ } return this.d = tidy(b); },
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) { /* */ } this.on && this.on(); },
  wipe() { this.d = blank(); try { localStorage.removeItem(KEY); } catch (e) { /* */ } try { sessionStorage.removeItem(BOARD); } catch (e) { /* */ } }
};
