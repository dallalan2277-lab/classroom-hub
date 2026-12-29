// baroque/src/clip.js을 옮겨 왔어요(커밋 4c05e02의 것). [S3] 표시가 붙은 곳만 달라요.
// 유튜브 연주 영상 하나를 화면에 붙이고, 영상이 알려 주는 시각으로 조각을 같은 박에 움직여요
import { $, esc } from './ui.js';

const HOST = 'https://www.youtube-nocookie.com', now = () => performance.now() / 1000;
export class Clip {
  constructor(A, id, who) {
    Object.assign(this, { A, id, who, box: $('#vid'), st: -1, base: 0, at: 0, rate: 1, vol: 100, heard: false, fresh: false }); this.hear = (e) => { if (!this.fr || e.source !== this.fr.contentWindow || e.origin !== HOST) return; let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; } this.got(d); }; addEventListener('message', this.hear);
  }
  send(func, ...args) { if (this.fr && this.fr.contentWindow) this.fr.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args, id: 1, channel: 'widget' }), HOST); }
  // from초부터 to초까지. on(true/false): 실제로 흘러가는지, end: 끝까지 감, fail: 열 수 없음
  play({ from, to, on, end, fail, alt }) {
    Object.assign(this, { from, to, cbOn: on, cbEnd: end, cbFail: fail, cbAlt: alt, over: false, halt: 0, base: from, at: now() }); clearTimeout(this.dog); clearTimeout(this.nag); this.dog = setTimeout(() => { if (!this.heard) this.bad(); }, 9000); this.nag = setTimeout(() => { if (this.st !== 1 && this.fr) { this.A.where('광고가 나오면 끝날 때까지 기다려요. 계속 멈춰 있으면 영상 없이 들어요.'); this.slow(true); } }, 6500);
    if (this.fr) { this.volume(this.st === 1 ? 0 : 100); this.skip = now() + 4; this.send('seekTo', from, true); this.send('playVideo'); return; }
    this.box.innerHTML = `<iframe title="${esc(this.who)} 연주 영상" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" src="${HOST}/embed/${this.id}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&iv_load_policy=3&hl=ko&start=${Math.floor(from)}&origin=${encodeURIComponent(location.origin)}"></iframe><button type="button" class="opt snd" hidden>영상 없이 듣기</button>`; $('button', this.box).onclick = () => { this.cbAlt && this.cbAlt(); }; this.fr = $('iframe', this.box); this.box.hidden = false; document.body.classList.add('vid'); this.fr.onload = () => { this.hi(); }; this.pre = true; this.A.relay();
  }
  slow(x) { const b = $('button', this.box); if (b && b.hidden === x) { b.hidden = !x; this.A.relay(); } }
  // 말을 걸어야 시각을 보내 줘요
  hi() { let n = 0; clearInterval(this.hel); const f = () => { if (this.heard || n++ > 40 || !this.fr) { clearInterval(this.hel); return; } this.fr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), HOST); }; this.hel = setInterval(f, 250); f(); }
  got(d) {
    if (d.event === 'onError') { this.bad(); return; } this.heard = true; if (d.event === 'onReady' && this.A.S.muted) this.send('mute'); const i = d.info; if (!i || typeof i !== 'object') return; if (i.playbackRate) this.rate = i.playbackRate;
    if (i.currentTime != null) { let t = i.currentTime; if (i.currentTimeLastUpdated_ && this.st === 1) { const lag = Date.now() / 1000 - i.currentTimeLastUpdated_; if (lag > 0 && lag < 1) t += lag * this.rate; } const e = this.time; if (!(this.skip && now() < this.skip && Math.abs(t - this.from) > 1.2)) { this.skip = 0; this.base = this.st !== 1 || Math.abs(t - e) > .3 ? t : e + (t - e) * .3; this.at = now(); } }
    if (i.playerState != null && i.playerState !== this.st) { const was = this.st; this.base = this.time; this.at = now(); this.st = i.playerState; if (this.st === 1 && now() < this.halt) { this.halt = 0; this.send('pauseVideo'); return; } if (this.st === 1) { clearTimeout(this.nag); clearTimeout(this.pz); this.slow(false); if (this.over) { this.over = false; } this.cbOn && this.cbOn(true); } else if (this.st === 0) this.fin(); else if (this.st === 2 && was === 1 && !this.over) { clearTimeout(this.pz); this.pz = setTimeout(() => { if (this.st === 2) this.cbOn && this.cbOn(false); }, 350); } }
  }
  get time() { return this.st === 1 ? this.base + (now() - this.at) * this.rate : this.base; }
  // 지금 들리는 자리(초). 아직 안 흐르면 null
  get pos() { return this.st === 1 && this.fr ? Math.max(this.from - .4, this.time) : null; }
  volume(v) { v = Math.round(v); if (v === this.vol) return; this.vol = v; this.send('setVolume', v); }
  // 그림이 한 번 바뀔 때마다: 앞자락은 소리를 감추고, 끝에서는 줄이며 멈춰요
  step() { if (this.st !== 1 || this.over) return; const t = this.time; if (this.skip) return; this.volume(t < this.from - .12 ? 0 : t > this.to ? Math.max(0, 100 - (t - this.to) / .7 * 100) : 100); if (t > this.to + .7) this.fin(); }
  fin() { if (this.over) return; this.over = true; this.pause(); this.cbEnd && this.cbEnd(); }
  // 여는 중에 멈추면 유튜브가 그 말을 못 듣고 뒤늦게 켜져요: 그때 한 번 더 멈춰요
  pause() { clearTimeout(this.dog); clearTimeout(this.nag); if (this.st !== 1 && this.st !== 2 && this.st !== 0) this.halt = now() + 20; this.send('pauseVideo'); }
  mute(m) { this.send(m ? 'mute' : 'unMute'); }
  bad() { const f = this.cbFail; this.free(); f && f(); }
  free() { removeEventListener('message', this.hear); [this.dog, this.nag, this.pz].forEach(clearTimeout); clearInterval(this.hel); this.fr = null; this.box.innerHTML = ''; this.box.hidden = true; document.body.classList.remove('vid'); if (this.A.clip === this) this.A.clip = null; this.A.relay(); }
}
