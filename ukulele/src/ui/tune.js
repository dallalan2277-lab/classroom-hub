// 튜닝기 화면. 듣고 판단하는 일은 tuner/coach.js가 하고, 여기서는 그 결과를 말·화살표·소리로 옮긴다.
// 학습 화면(#tune)과 튜닝기만 여는 주소(tuner/)가 이 파일을 함께 쓴다.
import { h, icon, button, link, text, show, choice, toTop } from './dom.js';
import { keepAwake } from '../play/awake.js';
import { STRINGS } from '../data/music.js';
import { createCoach, OK } from '../tuner/coach.js';
import { knobFace, postTurn } from '../tuner/turn.js';
import { MIC_SAY, MIC_NOTE, outside } from './say.js';

const LETTER = ['G', 'C', 'E', 'A'], WHERE = ['맨 왼쪽 줄', '왼쪽에서 둘째 줄', '오른쪽에서 둘째 줄', '맨 오른쪽 줄'];
const PEG = ['왼쪽 아래', '왼쪽 위', '오른쪽 위', '오른쪽 아래'];                 // 줄이 가는 줄감개 자리
const AMOUNT = { first: 1.2, far: 3.1, much: 1.6, some: 0.8, tiny: 0.4 };
const OPEN = { id: '', name: '', frets: [0, 0, 0, 0], fingers: [0, 0, 0, 0] };
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export default function create(app) {
  const { sound, mic, stage, data } = app, coach = createCoach(), s = coach.s;
  data.peg = data.peg === 'back' ? 'back' : 'side';
  let mode = 'intro', loop = 0, hop = 0, held = '', want = '', wantAt = 0, aimed = '', lastUse = 0, noisy = 0, tick = 0, reopen = 0, hint = '', opening = false;

  const big = h('p', { class: 'tune-big' }), sub = h('p', { class: 'tune-sub' }), how = h('p', { class: 'sr' });   // how: 그림의 화살표를 말로 옮긴 것
  const dot = h('i', { class: 'rail-dot' }), rail = h('div', { class: 'rail', 'aria-hidden': 'true' }, h('span', {}, '낮음'), h('div', { class: 'rail-line' }, h('i', { class: 'rail-mid' }), dot), h('span', {}, '높음'));
  const keys = STRINGS.map((st, i) => h('button', { type: 'button', class: 'skey', style: { '--s': st.color }, onclick: () => pick(i) }, h('span', { class: 'skey-name' }, st.ko), h('span', { class: 'skey-no' }, LETTER[i]), h('span', { class: 'skey-ok' }, icon('check'))));
  const start = button('마이크로 조율하기', { ic: 'mic', cls: 'main', onclick: listen });
  const byEar = button('귀로 맞추기', { ic: 'sound', onclick: () => ear() });
  const pegs = choice('내 우쿨렐레 줄감개', [['side', '옆으로 나왔어요'], ['back', '뒤로 나왔어요']], data.peg, (v) => { data.peg = v; app.save(); coach.unlearn(); stage.peg(v); held = ''; if (mode === 'intro') aim(true); else paint(true); }, { cls: 'two' });
  const lower = button('내 줄이 낮아요', { onclick: () => said(-1) }), equal = button('같아요', { ic: 'check', cls: 'main', onclick: () => said(0) }), higher = button('내 줄이 높아요', { onclick: () => said(1) });
  const told = (f) => () => { f(); hint = ''; lastUse = performance.now(); paint(true); };      // 물음에 답하면 앞서 띄운 도움말은 지운다
  const sure = button('', { onclick: told(() => coach.sure()) });
  const mine = button('이게 내 소리예요', { onclick: told(() => coach.mine()) });
  const thick = button('가장 굵어요', { onclick: told(() => coach.thick(true)) }), thin = button('가늘어요', { onclick: told(() => coach.thick(false)) });
  const worse = button('돌릴수록 더 멀어져요', { onclick: () => { coach.flip(); held = ''; paint(true); } });       // 귀로 맞출 때: 감긴 방향이 반대인 줄
  const did = button('화살표대로 돌렸어요', { cls: 'main', onclick: told(() => coach.flip()) }), retry = button('다시 해 볼게요', { onclick: told(() => coach.keep()) });
  const go = app.solo ? link('우쿨렐레 배우러 가기', '../', { ic: 'right', cls: 'main' }) : link('코드 잡으러 가기', '#chord', { ic: 'right', cls: 'main' });
  const chordBtn = button('다 함께 쳐서 듣기', { ic: 'sound', onclick: () => stage.strum(OPEN) });
  const again = button('다음 우쿨렐레 맞추기', { ic: 'redo', onclick: () => { coach.reset(); listen(); } });
  const quit = button('그만하기', { ic: 'stop', onclick: () => home() });
  const out = outside();                             // 카카오톡 같은 앱 안에서 열렸으면 진짜 브라우저로 나가는 길
  const btns = { ...(out && { out }), start, byEar, lower, equal, higher, worse, sure, mine, thick, thin, did, retry, go, chordBtn, again, quit };
  const only = (...on) => { for (const [k, b] of Object.entries(btns)) show(b, on.includes(k)); };
  const keyRow = h('div', { class: 'skeys', role: 'group', 'aria-label': '줄 고르기. 누르면 기준음이 나요' }, keys);
  const note = h('p', { class: 'fine' }, MIC_NOTE);
  const el = h('section', { 'aria-label': '조율' }, h('h1', { class: 'sr' }, '우쿨렐레 조율'), h('div', { class: 'tune-head', role: 'status' }, big, sub, how), rail, keyRow, h('div', { class: 'acts' }, out, start, byEar, go, chordBtn, again, did, retry, sure, mine, thick, thin, lower, equal, higher, worse, quit), pegs, note);

  const live = () => mode !== 'intro' && s.phase !== 'done' && s.si >= 0;          // 지금 맞추거나 확인하는 줄이 있다
  // ── 말 ──
  const ko = (i) => STRINGS[i]?.ko || '';
  const TURN = { first: '화살표 쪽으로 조금만 돌리고 다시 튕겨요. 방향부터 확인할게요.', far: '화살표 쪽으로 반 바퀴만 돌리고 다시 튕겨요.', much: '화살표 쪽으로 조금 돌리고 다시 튕겨요.', some: '화살표 쪽으로 아주 조금 돌리고 다시 튕겨요.', tiny: '거의 다 왔어요. 살짝만 돌려요.' };
  // 뒤로 나온 줄감개는 톱니가 없어 조금만 돌려도 소리가 크게 바뀐다
  const BACK = { far: '화살표 쪽으로 조금 돌리고 다시 튕겨요.', much: '화살표 쪽으로 아주 조금 돌리고 다시 튕겨요.', some: '화살표 쪽으로 살짝만 비틀어요.', tiny: '거의 다 왔어요. 힘만 주듯이 살짝 비틀어요.' };
  // 화살표를 못 보는 사람(화면 읽기)과 3D가 안 뜨는 기기에 쓰는 말
  function dirWords() {
    const left = s.si < 2, back = data.peg === 'back', f = (back ? postTurn : knobFace)(left, s.dir > 0, s.reversed[s.si]);
    return `${PEG[s.si]} 줄감개를 ${back ? `앞에서 보아 시계 ${f > 0 ? '반대 ' : ''}방향으로` : `앞면이 ${f > 0 ? '위' : '아래'}로 가게`}`;
  }
  function words() { const w = say2(); if (stage.dead && s.si >= 0 && s.dir && s.kind !== 'ok') { const d = dirWords(); w[1] = s.kind === 'back' ? `${d} 다시 돌려요.` : w[1].includes('화살표 쪽으로') ? w[1].replace('새 ', '').replace('화살표 쪽으로', d) : s.kind === 'turn' ? `${d} 살짝만 돌려요.` : w[1].replace('색칠한 줄감개', `${PEG[s.si]} 줄감개`); } return w; }
  function say2() {
    const i = s.si, up = s.dir > 0, me = `${ko(i)} 줄`;
    if (s.phase === 'done') return ['다 맞았어요', '네 줄을 한 번에 쳐서 들어 봐요.'];
    if (mode === 'mic' && coach.faint) return ['작은 소리만 들려요', '옆자리 소리일 수 있어서 세지 않았어요. 내 우쿨렐레 소리라면 아래를 눌러요.'];
    if (s.ask === 'arrow') return s.danger ? ['멈춰요', '소리가 더 높아졌어요. 방금 화살표 쪽으로 돌렸나요?'] : ['반대로 갔어요', '방금 화살표 쪽으로 돌렸나요?'];
    if (s.danger && s.dir < 0 && ['turn', 'drift', 'flipped', 'back'].includes(s.kind)) return ['멈춰요', `${me}이 너무 높아요. 더 조이면 끊어져요. 화살표 쪽으로 풀어요.`];
    if (mode === 'ear' && s.kind === 'pluck') return [`${ko(i)} 소리예요`, `${WHERE[i]}을 튕겨 견줘 봐요.`];
    switch (s.kind) {
      case 'other': return [`${ko(s.heard)} 줄 소리 같아요`, s.high ? `${me}만 튕겨요. ${me}이 맞다면 너무 높은 거니 더 조이지 말아요.` : `지금은 ${me} 차례예요. ${WHERE[i]}만 튕겨요.`];
      case 'two': return ['두 줄이 함께 났어요', `${me}만 튕겨요. 옆 줄은 손가락을 살짝 대어 막아요.`];
      case 'again': return ['한 번 더 튕겨요', `기준 소리와 많이 달라요. ${me}만 다시 튕겨 확인해요.`];
      case 'redo': return [`${me}부터 다시`, '아까는 옆자리 소리였던 것 같아요. 내 줄을 튕겨요.'];
      case 'gauge': return ['솔 줄이 가장 굵나요?', '네 줄 가운데 솔 줄이 가장 굵으면 낮은 솔(Low G) 줄이에요.'];
      case 'lowG': return ['낮은 솔 줄이네요', '낮은 솔(Low G)에 맞출게요. 다시 튕겨요.'];
      case 'same': return ['소리가 그대로예요', '색칠한 줄감개를 돌리고 있나요? 줄을 따라가서 확인해요.'];
      case 'back': return ['반대로 갔어요', '화살표 쪽이 맞아요. 그쪽으로 다시 돌려요.'];
      case 'flipped': return ['화살표를 바꿨어요', '줄이 반대로 감긴 것 같아요. 새 화살표 쪽으로 조금만 돌려요.'];
      case 'near': return ['그대로', '듣고 있어요.'];
      case 'once': return ['좋아요, 한 번 더', `${me}을 다시 튕겨 확인해요.`];
      case 'ok': return ['맞았어요', ''];
      case 'check': return ['한 번씩 더', `${me}부터 다시 튕겨요. 먼저 맞춘 줄이 조금 풀렸을 수 있어요.`];
      case 'checked': return [`이번에는 ${me}`, `방금 줄은 그대로 맞아요. ${WHERE[i]}을 튕겨요.`];
      case 'drift': return [`${me}만 다시`, `조금 ${up ? '낮아졌' : '높아졌'}어요. 화살표 쪽으로 돌려요. 새 줄은 며칠 동안 잘 풀려요.`];
      case 'turn': return [`${me}을 ${up ? '조여요' : '풀어요'}`, mode === 'ear' ? '화살표 쪽으로 아주 조금 돌리고 다시 견줘요.' : data.peg === 'back' && s.size !== 'first' ? BACK[s.size] : TURN[s.size]];
      default: return [`${me}을 튕겨요`, `${WHERE[i]}이에요. 휴대폰은 우쿨렐레에서 한 뼘 안에 둬요.`];
    }
  }
  function say(a, b) { text(big, a); text(sub, b); text(how, mode !== 'intro' && !stage.dead && live() && s.dir && !s.ask ? dirWords() : ''); big.dataset.len = a.length > 8 ? 'long' : ''; }

  // now: 바로 바꾼다. 아니면 0.16초 넘게 이어질 때만 바꿔 글자가 깜빡이지 않게 한다
  function paint(now) {
    const id = `${s.phase}|${s.kind}|${s.si}|${s.dir}|${s.size}|${s.danger}|${s.ask}|${s.heard}|${coach.faint}|${hint}`;
    if (id !== held) {
      const t = performance.now();
      if (id !== want) { want = id; wantAt = t; }
      if (!now && t - wantAt < 160 && s.kind !== 'ok') { rails(); return; }
      held = id; const w = words(); say(w[0], hint || w[1]); paintKeys(); buttons(); aim();
    }
    rails();
  }
  function rails() {
    const on = mode === 'mic' && s.cents != null && s.phase !== 'done';
    rail.classList.toggle('is-heard', on); rail.classList.toggle('is-ok', on && Math.abs(s.cents) <= OK);
    if (on) dot.style.transform = `translateX(${Math.max(-50, Math.min(50, s.cents / 2)).toFixed(1)}%)`;
    if (s.si >= 0) rail.style.setProperty('--s', STRINGS[s.si].color);
  }
  function paintKeys() {
    keys.forEach((k, i) => {
      const ok = mode !== 'intro' && (s.phase === 'check' ? s.checked[i] : s.done[i] || s.phase === 'done');
      k.classList.toggle('is-ok', ok); k.setAttribute('aria-pressed', String(live() && i === s.si));
      k.setAttribute('aria-label', `${WHERE[i]} ${ko(i)}(${LETTER[i]})${ok ? ', 맞음' : ''}, 기준음 듣기`);
    });
    el.classList.toggle('is-done', s.phase === 'done'); show(pegs, s.phase !== 'done'); el.classList.toggle('is-danger', live() && s.danger && !coach.faint);
  }
  function buttons() {
    if (mode === 'intro') { only('start', 'byEar'); return; }
    if (s.phase === 'done') { only('go', 'chordBtn', 'again'); return; }
    if (mode === 'ear') { only('lower', 'equal', 'higher', s.kind === 'turn' && 'worse', 'quit'); return; }
    if (coach.faint) { only('mine', 'quit'); return; }
    if (s.ask === 'arrow') { only('did', 'retry'); return; }
    if (s.ask === 'gauge') { only('thick', 'thin', 'quit'); return; }
    sure.set(`${ko(s.si)} 줄만 튕겼어요`);
    only('quit', s.ask === 'sure' ? 'sure' : '');
  }
  // 무대: 돌릴 줄감개와 방향
  function aim(force) {
    const on = live(), dir = on && !s.ask && !coach.faint && !['ok', 'near', 'once'].includes(s.kind) ? s.dir : 0;
    const id = on ? `${s.si}|${dir}|${s.reversed[s.si]}|${dir ? s.size : ''}|${data.peg}` : 'off';
    if (id === aimed && !force) return; aimed = id;
    stage.guide(on ? { si: s.si, dir, reversed: s.reversed[s.si], amount: (AMOUNT[s.size] || 1) * (data.peg === 'back' ? 0.4 : 1), reps: 5 } : null);
    const view = !on || data.peg === 'back' ? 'head' : s.si < 2 ? 'headL' : 'headR';
    if (stage.view !== view) stage.setView(view);
  }
  function after() {                                 // 한 줄을 맞춘 뒤 잠깐 보여 주고 다음으로
    clearTimeout(hop); hop = setTimeout(() => { if (mode === 'intro') return; if (mode === 'ear' && s.last) finish(); else { coach.advance(); if (s.phase === 'done') { paint(true); end(); return; } if (mode === 'ear') ring(); } lastUse = performance.now(); paint(true); }, 950);
  }
  function finish() { s.phase = 'done'; s.kind = 'done'; end(); }
  function end() { data.tuned = Date.now(); app.save(); stopLoop(); mic.close(); clearInterval(tick); setTimeout(() => { if (!el.hidden && s.phase === 'done') stage.strum(OPEN); }, 500); }

  // ── 마이크로 ──
  async function listen() {
    stopLoop(); toTop(); if (mode === 'intro') coach.reset(); mode = 'mic'; held = hint = ''; el.dataset.mode = 'mic';
    say('마이크를 켜요', '허용을 물으면 눌러 주세요.'); only('quit'); paintKeys(); aim(true);
    opening = true; const r = await mic.open(); opening = false;
    if (r === 'off' || mode !== 'mic') return;
    if (r !== 'ok') { blocked(r); return; }
    wire(); lastUse = performance.now(); noisy = 0; held = ''; paint(true);
    clearInterval(tick); tick = setInterval(watch, 500);
  }
  // 마이크를 못 켰다: 까닭을 알리고 귀로 맞추는 길을 연다
  function blocked(r) { home(); say('귀로도 맞출 수 있어요', MIC_SAY[r]); only('byEar', 'start', 'out'); }
  function wire() {
    mic.fine = true;
    mic.handlers.onset = (o) => coach.onset(o);
    mic.handlers.pitch = (p) => {
      if (mode !== 'mic') return;
      if (p.rms > Math.max(0.012, p.noise * 1.5) && p.clarity < 0.8) noisy++;
      if (s.phase === 'done') return;
      const was = s.kind, si = s.si;
      if (coach.hear(p)) { lastUse = performance.now(); noisy = 0; hint = ''; }
      if (s.phase === 'done') { paint(true); end(); return; }
      if (s.kind === 'ok' && was !== 'ok') { paint(true); stage.pluck(s.si, 0, 0.8); after(); return; }
      paint(s.kind === 'checked' && s.si !== si);                                 // 새로 들은 것이 없어도 한 번 알린 말이 0.16초를 채우면 바뀌게
    };
    mic.handlers.stop = (why) => blocked(why);
  }
  // 한동안 못 알아들었으면 까닭에 맞는 말을 해 준다
  function watch() {
    if (mode !== 'mic' || !mic.on || s.phase === 'done' || coach.faint || s.ask || performance.now() - lastUse < (s.dir ? 15000 : 7000)) return;      // 묻는 중에는 물음을 덮지 않고, 돌리는 중에는 더 기다린다
    hint = s.dir > 0 && s.cents < -700 ? `줄이 헐렁하면 소리가 안 들려요. ${ko(s.si)} 줄이 팽팽해질 때까지 감은 뒤 튕겨요.` : s.dir ? `돌린 뒤에 ${ko(s.si)} 줄을 또렷하게 튕겨요. 안 들리면 휴대폰을 더 가까이 둬요.` : noisy > 60 ? '주변 소리가 커서 잘 안 들려요. 휴대폰을 울림구멍 바로 앞에 대고 튕겨요.' : `소리가 안 들려요. 휴대폰을 더 가까이 두고 ${s.si >= 0 ? `${ko(s.si)} 줄을 ` : ''}또렷하게 튕겨요.`;
    lastUse = performance.now(); noisy = 0; paint(true);
  }
  // ── 귀로 ──
  function ear() { mic.close(); toTop(); coach.reset(); hint = ''; mode = 'ear'; el.dataset.mode = 'ear'; held = ''; ring(); paint(true); }
  function ring() { stopLoop(); const one = () => { if (s.si >= 0) stage.note(s.si, 0, 0.8); }; one(); loop = setInterval(one, 2800); keepAwake('ear', true); }
  function stopLoop() { clearInterval(loop); loop = 0; keepAwake('ear', false); }
  function said(rel) { if (s.kind === 'ok') return; coach.say(rel); held = ''; paint(true); if (!rel) { stopLoop(); after(); } }

  function pick(i) {
    clearTimeout(hop); clearTimeout(reopen);
    if (mode === 'intro' || s.phase === 'done') { stage.guide({ si: i, dir: 0 }); stage.note(i, 0, 0.8); aimed = ''; return; }
    if (opening && mode === 'mic') { stage.note(i, 0, 0.8); return; }     // 허용을 묻는 동안에는 소리만 들려준다
    coach.pick(i); held = hint = ''; lastUse = performance.now(); paint(true);
    if (mode === 'ear') { ring(); return; }
    // 마이크가 켜져 있으면 기준음을 내는 동안 듣지 않는다. 아이폰은 녹음 중에 소리가 작아지므로 잠깐 껐다 켠다
    if (isIOS) { mic.close(); stage.note(i, 0, 0.8); reopen = setTimeout(async () => { const r = await mic.open(); if (r === 'off' || mode !== 'mic') return; if (r === 'ok') { lastUse = performance.now(); wire(); } else blocked(r); }, 1600); return; }
    stage.note(i, 0, 0.8); own(i);
  }
  // 앱이 낸 소리를 학생의 줄로 듣지 않게: 듣기를 멈추고, 다시 듣기 전에 소리를 막는다
  function own(i) { mic.deafen(1.6); setTimeout(() => sound.mute(i, 0, 0.06), 1250); }
  function home() {
    clearTimeout(hop); clearTimeout(reopen); clearInterval(tick); stopLoop(); mic.close(); mode = 'intro'; el.dataset.mode = 'intro'; coach.reset(); held = hint = '';
    say('우쿨렐레를 세워 들어요', '줄감개가 위로, 앞면이 나를 보게 들면 왼쪽부터 솔\u00a0도\u00a0미\u00a0라예요.');
    only('start', 'byEar'); paintKeys(); rails(); aim(true);
  }
  return {
    el, title: () => '조율', coach,
    enter() { stage.setActive(true); stage.setHands({ left: false, right: false }); stage.setLabels({ fingers: false }); stage.setMode({ tools: false }); stage.setChord(OPEN); stage.peg(data.peg); home(); },
    leave() { home(); mic.fine = false; stage.guide(null); stage.setHands({ left: true }); stage.setLabels({ fingers: true }); },
    stop() { home(); },
    onPluck(si) { if (mode === 'mic' && mic.on) own(si); if (mode === 'intro') { stage.guide({ si, dir: 0 }); aimed = ''; } },
  };
}
