/* 교사 화면에만: 우리 반이 부른 아리랑을 1896년 원통의 소리 길로 튼다. 마이크는 단추를 눌렀을 때만 켜지고, 소리는 이 화면의 기억에만 있다가 떠나면 사라진다 */
import { h, clamp } from '../util.js';
import { ac, wake, machine, shot, mainOut, now } from '../sound.js';
export function choir(cx, src) {
  const MAX = 40; let mic = null, rec = null, buf = null, on = null, t = 0, state = 'idle', gone = false; const bar = h('i'), meter = h('div.cl-m', { 'aria-hidden': 'true' }, bar), say = h('p.q-say', { role: 'status' }), go = h('button.btn.big', { type: 'button', on: { click: () => (state === 'rec' ? rec?.stop() : record()) } }), next = h('button.btn', { type: 'button', on: { click: () => (state === 'play' ? stop() : relay()) } });
  const face = (m) => { go.textContent = state === 'rec' ? '녹음 멈추기' : buf ? '다시 녹음하기' : '마이크 켜고 녹음하기'; go.classList.toggle('line', !!buf && state !== 'rec'); go.disabled = state === 'ask' || state === 'play'; next.hidden = !buf; next.disabled = state === 'rec' || state === 'ask'; next.textContent = state === 'play' ? '멈추기' : '1896년에 이어서 듣기'; meter.hidden = state !== 'rec'; if (m !== undefined) say.textContent = m; };
  const type = (v) => { try { if (navigator.audioSession) navigator.audioSession.type = v; } catch { /* 없는 기기 */ } }, shut = () => { clearInterval(t); mic?.getTracks().forEach((x) => x.stop()); mic = null; type('playback'); };
  async function record() {
    cx.app.hush(); cx.deck.stop(); state = 'ask'; face('마이크를 써도 되는지 묻는 창에서 허용을 눌러 주세요.'); await wake(); type('play-and-record');
    try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }); } catch { shut(); state = 'idle'; return face('마이크를 켜지 못했어요. 브라우저의 마이크 허용을 확인해 주세요.'); } if (gone) return shut();
    const part = [], c = ac(), an = c.createAnalyser(), s = c.createMediaStreamSource(mic), d = new Float32Array(1024), t0 = performance.now(); an.fftSize = 1024; s.connect(an); rec = new MediaRecorder(mic); rec.ondataavailable = (e) => { if (e.data.size) part.push(e.data); };
    rec.onstop = async () => { s.disconnect(); shut(); if (gone) return; state = 'ask'; face('소리를 다듬는 중입니다.'); try { const b = await c.decodeAudioData(await new Blob(part).arrayBuffer()); if (gone) return; buf = trim(b); state = 'idle'; face(buf ? '녹음했습니다. 원통에 새긴 것처럼 들어 봅시다.' : '소리가 너무 작았어요. 마이크 가까이에서 다시 불러 주세요.'); if (buf) cx.done(); } catch { state = 'idle'; face('녹음을 읽지 못했어요. 다시 해 주세요.'); } };
    rec.start(); state = 'rec'; face(''); t = setInterval(() => { an.getFloatTimeDomainData(d); let p = 0; for (const x of d) p = Math.max(p, Math.abs(x)); bar.style.width = clamp(p * 160, 2, 100) + '%'; const q = (performance.now() - t0) / 1000; say.textContent = `녹음 중 ${Math.floor(q)}초`; if (q > MAX && rec.state === 'recording') rec.stop(); }, 80);
  }
  /* 앞의 빈 곳을 자르고 가장 큰 소리에 맞춰 키운다 */
  function trim(b) { const c = ac(), a = b.getChannelData(0); let top = 0; for (const x of a) top = Math.max(top, Math.abs(x)); if (top < .012) return null; const i = Math.max(0, a.findIndex((x) => Math.abs(x) > top * .12) - Math.round(b.sampleRate * .15)), o = c.createBuffer(1, b.length - i, b.sampleRate), y = o.getChannelData(0); for (let j = 0; j < y.length; j++) y[j] = a[i + j] * .8 / top; return o; }
  /* 1896년 녹음을 열두 초 들려주고, 끊지 않고 우리 반 소리로 넘어간다. 녹음을 못 불러오면 우리 반 소리만 튼다 */
  async function relay() {
    cx.deck.stop(); state = 'play'; const key = {}, old = new Audio(src), live = () => on && on.key === key; on = { key, old }; face('1896년, 워싱턴'); await wake(); if (!live()) return; /* 소리 장치가 깨는 사이 멈췄거나 떠났다 */ let far = 0, since = 0; /* 녹음이 답 없이 멈춰 있으면 우리 반 소리로 넘어간다 */ try { await Promise.race([old.play(), new Promise((_, no) => setTimeout(no, 8000))]); since = performance.now(); await new Promise((r) => { on.skip = r; const k = setInterval(() => { if (old.currentTime > far) { far = old.currentTime; since = performance.now(); } if (!live() || old.currentTime >= 12 || old.ended || performance.now() - since > 6000) { clearInterval(k); r(); } }, 60); }); } catch { /* 우리 반 소리로 바로 */ } if (!live()) return; old.pause();
    const m = machine('cylinder'); m.out.connect(mainOut()); m.run(true); on.m = m; face(`${new Date().getFullYear()}년, 우리 반`); on.s = shot(buf, { at: now() + .25, dur: buf.duration, to: m.in }); on.s.n.onended = () => { if (live()) stop(); };
  }
  function stop() { const o = on; on = null; if (o) { o.old?.pause(); o.s?.stop(); if (o.m) { o.m.run(false); setTimeout(() => o.m.free(), 300); } } if (state === 'play') state = 'idle'; if (!gone) face(''); }
  cx.hush = () => { if (state === 'play') stop(); }; cx.bye = () => { gone = true; stop(); if (rec?.state === 'recording') rec.stop(); shut(); buf = null; }; face('');
  return h('div.cl', {}, h('div.row', {}, go, next), meter, say, h('p', {}, '녹음은 이 기기의 이 화면에만 잠깐 있습니다. 저장하거나 보내지 않으며, 다른 화면으로 가면 사라집니다.'));
}
