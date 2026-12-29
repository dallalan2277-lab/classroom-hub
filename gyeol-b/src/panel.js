// 화면의 글과 단추. 손으로 하는 일마다 단추로 하는 길이 하나씩 있다.
import * as M from './music.js';
import * as E from './edit.js';
import * as Say from './say.js';
import { INKS } from './field.js';
import { SETS } from './sound.js';
import { keyOf } from './score.js';
export const $ = (q, r = document) => r.querySelector(q);
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const b = (act, txt, o = {}) => `<button type="button" data-do="${act}"${o.v != null ? ` data-v="${o.v}"` : ''}${o.on != null ? ` aria-pressed="${!!o.on}"` : ''}${o.off ? ' disabled' : ''}${o.cls ? ` class="${o.cls}"` : ''}${o.label ? ` aria-label="${esc(o.label)}"` : ''}${o.pop ? ` aria-haspopup="dialog" aria-expanded="false"` : ''}>${txt}</button>`;
const seg = (act, L, cur, name) => `<div class="seg" role="group" aria-label="${name}">${L.map(([v, t]) => b(act, t, { v, on: String(v) === String(cur) })).join('')}</div>`;
export const FEEL = [[0, '길게 이어서'], [1, '박마다 뜯기'], [2, '물결처럼'], [3, '춤추듯']], DRUM = [[0, '없음'], [1, '가볍게'], [2, '비트'], [3, '엇박 비트']];
export const TOOLS = { pull: '결 당기기', draw: '멜로디 긋기', breath: '셈여림' };

/* ----- 화음 이름표 줄(결의 위쪽 끝) ----- */
export function cells(A) {
  const host = $('#cells'), s = A.song, sp = A.comp.G.sp, foc = document.activeElement && document.activeElement.closest('#cells button') ? +document.activeElement.dataset.v : null;
  host.innerHTML = sp.map((x, k) => { const n = M.chordName(x.c, s.mode), w = Say.chord(x.c, s.mode).tones.join('·'), on = A.focus && A.focus.span === k && (A.tool === 'pull' || A.cur?.t === x.t0); return `<button type="button" data-do="cell" data-v="${k}" aria-pressed="${!!on}" style="background:${INKS[n.root][0]}" aria-label="${x.bar + 1}마디${x.half ? ' 뒤쪽' : ''} ${esc(Say.cell(x.c, s.mode))}">${x.half ? '' : `<i>${x.bar + 1}</i>`}<b>${n.rn.replace('°', '<sup>°</sup>')}</b><span>${esc(w)}${n.inv && !n.extra ? ' / ' + n.inv : ''}</span></button>`; }).join('');
  $('#mapin').innerHTML = sp.map(x => `<b style="flex:${x.t1 - x.t0};background:${INKS[M.rootOf(x.c.h)][0]}"></b>`).join('');
  place(A); if (foc != null) { const e = host.querySelector(`[data-v="${foc}"]`); if (e) e.focus({ preventScroll: true }); }
}
export function place(A) {
  const w = $('#win'), end = A.comp.end; w.style.left = A.view.t0 / end * 100 + '%'; w.style.width = Math.min(1, (A.view.t1 - A.view.t0) / end) * 100 + '%'; const mp = $('#map'), b0 = Math.round(A.view.t0 / M.barTicks(A.song)) + 1; mp.setAttribute('aria-valuenow', b0); mp.setAttribute('aria-valuemax', A.song.bars); mp.setAttribute('aria-valuetext', `${b0}마디부터`);                                      // 이름표와 조각 단추를 결의 시간 자리에 맞춘다
  const v = A.view, f = t => (t - v.t0) / (v.t1 - v.t0) * 100, sp = A.comp.G.sp; [...$('#cells').children].forEach((e, k) => { const S = sp[k]; if (!S) return; e.style.left = f(S.t0) + '%'; e.style.width = f(S.t1) - f(S.t0) + '%'; e.style.visibility = S.t1 <= v.t0 || S.t0 >= v.t1 ? 'hidden' : ''; e.classList.toggle('tiny', (S.t1 - S.t0) / (v.t1 - v.t0) * innerWidth < 118); });
  { const L = [...$('#cells').children], ok = e => e && e.style.visibility !== 'hidden', f0 = L[A.focus ? A.focus.span : 0], z = ok(f0) ? f0 : L.find(ok); for (const e of L) e.tabIndex = e === z ? 0 : -1; }   // Tab으로 닿는 이름표는 언제나 보이는 것 하나
  [...$('#parts').children].forEach(e => { const a = +e.dataset.a, z = +e.dataset.z; e.style.left = f(a) + '%'; e.style.width = f(z) - f(a) + '%'; e.style.visibility = z <= v.t0 || a >= v.t1 ? 'hidden' : ''; });
}
export function parts(A) {
  const s = A.song, L = E.names(s), two = s.parts.some(p => p.v), host = $('#parts'); document.body.classList.toggle('two', two); const foc = document.activeElement && document.activeElement.closest('#parts button') ? A.sel : null;
  host.innerHTML = L.map(({ p, c, mark }) => { const i = s.parts.indexOf(p), lim = Math.min(M.total(s), ...s.parts.filter(q => q.v === p.v && q.t > p.t).map(q => q.t), E.endOf(s, p)); const w = [p.dy ? `${Math.abs(p.dy)}칸 ${p.dy > 0 ? '위' : '아래'}` : '', p.flip ? '뒤집음' : '', p.rev ? '거꾸로' : ''].filter(Boolean).join(' '); return `<button type="button" data-do="part" data-v="${i}" data-a="${p.t}" data-z="${lim}" class="v${p.v}" aria-pressed="${A.sel === i}" aria-label="${c}${mark ? ' 바꾼' : ''} 조각, ${Math.floor(p.t / M.barTicks(s)) + 1}마디부터${w ? ', ' + w : ''}"><b>${c}${mark ? '′' : ''}</b>${w ? `<span>${w}</span>` : ''}</button>`; }).join('');
  if (foc != null) { const e = host.querySelector(`[data-v="${foc}"]`); if (e) e.focus({ preventScroll: true }); }
}
// 톡 눌러 고른 음(고친 뒤에도 그 자리에 음이 있으면 그대로)
export const picked = A => { const k = A.pick, p = A.song.parts[A.sel]; return (k && p && A.comp.lead[p.v].find(n => n.p === p && n.t <= k.at && k.at < n.t + n.d)) || null; };
export const joint = (A, n) => { const L = A.comp.lead[n.p.v], a = L[L.indexOf(n) - 1]; return !!(n.hard && a && a.p === n.p && a.t + a.d === n.t && a.s === n.s); };
const voice = A => seg('voice', [[0, '첫째 목소리'], [1, '둘째 목소리']], A.voice, '긋는 목소리') + b('names', '계이름 보기', { on: A.opt.names });
/* ----- 아래 띠: 지금 잡은 것으로 할 수 있는 일 ----- */
export function strip(A) {
  const s = A.song, host = $('#acts'); let h = '';
  if (A.idea) h = b('take', '이대로 받기', { cls: 'main' }) + b('nextIdea', '다른 생각') + b('dropIdea', '그만두기');
  else if (A.tool === 'pull' && A.focus) {
    const S = A.comp.G.sp[A.focus.span], i = M.mod(A.focus.j, 3), first = !A.focus.span, two = s.h[S.bar].length === 2, nm = j => `${M.solName(M.strandAt(S.c, j), S.c, s.mode)} 줄`;
    h = seg('scope', [['flow', '이웃도 따라'], ['one', '이 줄만'], ['all', '세 줄 함께']], A.scope, '함께 움직일 줄') + seg('strand', [[1, nm(-2)], [2, nm(-1)], [0, nm(0)]], i, '고른 줄') + `<div class="seg plain" role="group" aria-label="움직이기">${b('pull', '올리기', { v: 1 }) + b('pull', '내리기', { v: -1 }) + b('late', '일찍', { v: -1, off: first }) + b('late', '늦게', { v: 1, off: first })}</div>` + b('split', two ? '마디 합치기' : '마디 나누기') + b('bass', `베이스 ${M.solName(M.bassPc(S.c), S.c, s.mode)}`, { label: `베이스 바꾸기, 지금 ${M.solName(M.bassPc(S.c), S.c, s.mode)}` });
  } else if (A.tool === 'pull') h = seg('scope', [['flow', '이웃도 따라'], ['one', '이 줄만'], ['all', '세 줄 함께']], A.scope, '함께 움직일 줄');
  else if (A.tool === 'draw' && A.sel != null && s.parts[A.sel]) {
    const p = s.parts[A.sel], m = s.motifs[p.m];
    const k = picked(A), j = k && joint(A, k);
    h = (k ? `<div class="seg plain" role="group" aria-label="고른 음">${b('bend', '이 음 올리기', { v: 1 }) + b('bend', '내리기', { v: -1, label: '이 음 내리기' }) + b('erase', '지우기', { label: '이 음 지우기' }) + b('cut', j ? '앞 음과 잇기' : '끊기',  { off: !j && (k.d < 4 || !(M.RHY[m.r || 0].id === 'free' || M.RHY[m.r || 0].orn)) })}</div>` : '') + b('echo', '한 번 더') + b('pop', `리듬: ${M.RHY[m.r || 0].name}`, { v: 'rhythm', pop: 1 }) + b('pop', '모양 바꾸기', { v: 'shape', pop: 1 }) + `<div class="seg plain" role="group" aria-label="조각 옮기기">${b('shift', '위로', { v: 1 }) + b('shift', '아래로', { v: -1 }) + b('slide', '앞으로', { v: -1 }) + b('slide', '뒤로', { v: 1 })}</div>` + b('del', '조각 지우기') + voice(A);
  } else if (A.tool === 'draw') h = voice(A);
  else if (A.tool === 'breath') h = b('swell', '점점 세게', { v: 1 }) + b('swell', '점점 여리게', { v: -1 }) + b('swell', '가운데를 크게', { v: 2 }) + b('swell', '고르게', { v: 0 });
  if (host.dataset.h !== h) { const f = document.activeElement && host.contains(document.activeElement) ? [document.activeElement.dataset.do, document.activeElement.dataset.v] : null; host.innerHTML = h; host.dataset.h = h; { const k = `${A.tool} ${A.sel} ${!!A.idea}`; if (host.dataset.k !== k) { host.dataset.k = k; host.scrollLeft = 0; } } if (f) { const e = [...host.querySelectorAll('button')].find(x => x.dataset.do === f[0] && (x.dataset.v || '') === (f[1] || '')); if (e && !e.disabled) e.focus({ preventScroll: true }); } }
}
/* ----- 펼침 창 ----- */
const row = (t, x) => `<div class="row"><h3>${t}</h3>${x}</div>`;
const KEYS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6], kn = (t, mode) => { const k = keyOf({ tonic: t, mode }); return [k.name.replace('#', '♯').replace('b', '♭'), k.ko]; };   // 이름은 오선보와 같은 표에서(단조는 C♯, G♯)
export const KEYNAME = (t, mode) => { const [a, ko] = kn(t, mode); return `${ko}(${a}${mode ? 'm' : ''})`; };
const n2 = (A, p) => A.song.parts.filter(q => q.m === p.m).length, p2 = (A, p) => (n2(A, p) > 1 ? ` 이 조각이 나오는 ${n2(A, p)}곳이 함께 바뀌어요.` : '');
export const POPS = {
  rhythm: A => { const p = A.song.parts[A.sel]; if (!p) return ''; return `<h2>같은 선, 다른 리듬</h2><p>선의 모양은 그대로 두고 소리 나는 때만 바꿔요. 누르면 바로 들려요.${p2(A, p)}</p>${n2(A, p) > 1 ? b('unlink', '이곳만 따로 바꾸기', { cls: 'wide' }) : ''}<div class="grid">${M.RHY.map((r, i) => b('rhy', r.name, { v: i, on: (A.song.motifs[p.m].r || 0) === i })).join('')}</div><h3>손으로 두드려 넣기</h3><p id="tapsay">아래 판을 원하는 리듬으로 네댓 번 두드려 보세요. 두드린 간격을 재서 음 길이로 바꿔요.</p><button type="button" id="tap" class="pad">여기를 두드리기</button>`; },
  shape: A => { const p = A.song.parts[A.sel]; if (!p) return ''; const m = A.song.motifs[p.m], n = A.song.parts.filter(q => q.m === p.m).length, g = m.abs ? 'abs' : m.g == null ? (A.song.pull < .1 ? 0 : A.song.pull < .5 ? .3 : 1) : m.g < .1 ? 0 : m.g < .5 ? .3 : 1;
    return `<h2>모양 바꾸기</h2>${row('이 자리에서만', `<div class="grid two">${b('flag', '위아래 뒤집기', { v: 'flip', on: !!p.flip }) + b('flag', '거꾸로 돌리기', { v: 'rev', on: !!p.rev })}</div>`)}${row('결에 붙는 힘', `<div class="grid two">${[[0, '손 그대로'], [.3, '살짝 붙게'], [1, '꼭 붙게'], ['abs', '제자리 지키기']].map(([v, t]) => b('grip', t, { v, on: String(v) === String(g) })).join('')}</div>${A.lesson?.exam ? '' : '<p>붙을수록 화음 구성음 위에 앉아요. ‘제자리 지키기’는 화음이 바뀌어도 음을 옮기지 않아요.</p>'}`)}${row('조각', `<div class="grid two">${b('voiceSwap', p.v ? '첫째 목소리로' : '둘째 목소리로') + b('unlink', '따로 떼기', { off: n < 2 })}</div><p>${n > 1 ? `이 조각은 ${n}곳에 나와요. 하나를 휘면 모두 함께 휘어요. 따로 떼면 이곳만 바뀌어요.` : A.lesson?.exam ? '' : '‘한 번 더’로 이어 놓으면 두 조각이 이어져 함께 바뀌어요.'}</p>`)}`; },
  band: A => { const s = A.song; return `<h2>반주와 북</h2>${row('반주', `<div class="grid two">${FEEL.map(([v, t]) => b('feel', t, { v, on: s.feel === v })).join('')}</div>`)}${row('북', `<div class="grid two">${DRUM.map(([v, t]) => b('drum', t, { v, on: s.drum === v })).join('')}</div>`)}${row('악기', `<div class="grid three">${SETS.map((x, v) => b('band', x.name, { v, on: s.band === v })).join('')}</div>`)}${row(`빠르기 <output id="tempoOut">${s.tempo}</output>`, `<input type="range" id="tempo" min="50" max="168" step="2" value="${s.tempo}" aria-label="빠르기(1분에 몇 박)">`)}`; },
  set: A => { const s = A.song; return `<h2>곡의 틀</h2>${row('조', `<div class="grid six">${KEYS.map(v => b('key', kn(v, s.mode)[0], { v, on: s.tonic === v, label: kn(v, s.mode)[1] })).join('')}</div>`)}${row('음계', `<div class="grid two">${b('mode', '장조', { v: 0, on: !s.mode }) + b('mode', '단조', { v: 1, on: !!s.mode })}</div>`)}${row('박자', `<div class="grid two">${b('meter', '4/4', { v: 4, on: s.beats === 4 }) + b('meter', '3/4', { v: 3, on: s.beats === 3 })}</div>`)}${row(`길이: ${s.bars}마디`, `<div class="grid two">${b('longer', '똑같이 이어 붙이기', { v: 'same', off: s.bars >= 32 }) + b('longer', '빈 4마디 더하기', { v: 'blank', off: s.bars >= 32 }) + b('longer', '뒤 4마디 떼기', { v: 'cut', off: s.bars <= 4 })}</div>`)}`; },
  songs: A => `<h2>들어 보고 고쳐 보기</h2><p>열어도 지금 곡은 ‘자라온 길’에 남아요.</p><div class="list">${A.songs.map((x, i) => `<button type="button" data-do="open" data-v="${i}"><b>${x.name}</b><span>${x.about}</span></button>`).join('')}<button type="button" data-do="open" data-v="new"><b>빈 결에서 시작</b><span>평평한 여덟 마디</span></button></div>`,
  log: A => { const L = A.store.log; return `<h2>자라온 길</h2><p>고칠 때마다 한 줄씩 남아요. 누르면 그때의 곡으로 돌아가요.</p>${A.store.can(-1) ? `<div class="list">${b('ab', A.ab ? '바꾼 뒤로 돌아오기' : '바꾸기 전 듣기', { on: A.ab })}</div>` : ''}<ol class="log" reversed>${L.map((x, i) => `<li><button type="button" data-do="back" data-v="${i}"${i === A.store.i ? ' aria-current="step"' : ''}>${esc(Say.logText(A, i))}</button></li>`).reverse().join('')}</ol>`; },
  send: A => `<h2>내보내기</h2><div class="list">${b('link', '<b>주소로 보내기</b><span>곡이 주소 안에 들어가요. 서버에 남지 않아요.</span>') + b('wav', '<b>소리 파일 (WAV)</b><span>지금 들리는 그대로</span>') + b('poster', '<b>그림 포스터 (PNG)</b><span>내 곡의 결을 인쇄용으로</span>') + b('staff', '<b>오선보로 보기</b><span>멜로디와 화음 기호, 인쇄 가능</span>') + b('mid', '<b>MIDI 파일</b><span>다른 음악 프로그램에서 열기</span>') + b('xml', '<b>MusicXML 파일</b><span>악보 프로그램에서 열기</span>')}</div><div id="linkbox"></div>`,
};
