// 무대 안의 영상 칸. 유튜브를 보이는 정상 플레이어로 열고, 정한 끝 초에서 멈춘다.
// end 값만으로는 끝에서 안 멈출 때가 있어, 플레이어가 알려 주는 재생 시간을 보고 직접 멈춘다(광고가 나오는 동안에는 본 영상의 시간이 흐르지 않는다).
import { ICON, button, el } from './parts.js';

const HOME = 'https://www.youtube-nocookie.com/embed/';
const clock = s => `${s / 60 | 0}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const join = text => text.replace(/K-pop/g, 'K-\u2060pop');          // 줄 끝에서 K-와 pop이 갈라지지 않게
const send = (frame, message) => frame.contentWindow?.postMessage(JSON.stringify({ id: 'yt', channel: 'widget', ...message }), '*');

// clip = { id, from, to, title, who, note, says(영상 아래의 우리말 설명) }   on = { play(영상을 켰다), seen(끝까지 봤다), shut(닫기를 눌렀다. 있으면 닫기 단추가 늘 보인다) }
export class Film {
  constructor(clip, on = {}) {
    Object.assign(this, { clip, on, frame: null, at: null, done: false });
    const box = this.el = el('figure', 'ls-film');
    this.hole = el('div', 'ls-film-hole');
    this.cover = button('ls-film-cover', `<img alt="" loading="lazy" src="https://i.ytimg.com/vi/${clip.id}/hqdefault.jpg"><span>${ICON.play}<b>영상 보기</b></span>`, () => this.play());
    this.cover.setAttribute('aria-label', `${clip.title} 영상 보기, ${clock(clip.to - clip.from)}`);
    this.hole.append(this.cover);
    const cap = el('figcaption', '', '<b></b><span></span>');
    cap.firstChild.textContent = join(clip.title);
    cap.lastChild.textContent = [clip.who, clock(clip.to - clip.from), clip.note].filter(Boolean).join(' · ');
    this.shut = button('ls-text ls-film-shut', `${ICON.cross}<span>영상 닫기</span>`, () => this.frame ? this.stop() : this.on.shut?.());
    this.shut.hidden = !on.shut;
    box.append(this.hole, cap);
    if (clip.says) { const says = el('p', 'ls-film-says'); says.textContent = join(clip.says); box.append(says); }
    box.append(this.shut);
    this.listen = e => this.hear(e);
  }
  get playing() { return !!this.frame; }
  play() {
    if (this.frame) return;
    this.on.play?.();
    const { id, from, to, title } = this.clip, f = this.frame = document.createElement('iframe');
    this.at = null; this.done = false;
    f.src = `${HOME}${id}?autoplay=1&controls=1&rel=0&playsinline=1&start=${from}&end=${to}&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    f.title = title; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
    // 플레이어가 답할 때까지 되풀이해 부른다. 느린 인터넷에서 한두 번만 부르면 재생 시간을 못 받아 끝에서 멈추지 못한다.
    clearInterval(this.call); let calls = 0; this.call = setInterval(() => { send(f, { event: 'listening' }); if (++calls > 150) clearInterval(this.call); }, 400);
    addEventListener('message', this.listen);
    this.hole.append(f); this.cover.hidden = true; this.shut.hidden = false;
    this.shut.focus({ preventScroll: true });
  }
  hear(event) {
    if (!this.frame || event.source !== this.frame.contentWindow) return;
    let info;
    try { info = (typeof event.data === 'string' ? JSON.parse(event.data) : event.data)?.info; } catch { return; }
    if (!info || typeof info !== 'object') return;
    if (typeof info.currentTime === 'number') { this.at = info.currentTime; clearInterval(this.call); }
    if (!this.done && (this.at !== null && this.at >= this.clip.to - .25 || info.playerState === 0)) {
      this.done = true; send(this.frame, { event: 'command', func: 'pauseVideo', args: [] }); this.on.seen?.();
    } else if (this.done && info.playerState === 1 && this.at < this.clip.to - 1) this.done = false;
  }
  // 화면을 옮기거나 자리를 비우면 영상을 없앤다(소리가 남지 않게).
  stop(quiet = false) {
    if (!this.frame) return;
    const had = this.el.contains(document.activeElement);
    removeEventListener('message', this.listen); clearInterval(this.call);
    this.frame.remove(); this.frame = null; this.cover.hidden = false; this.shut.hidden = !this.on.shut;
    if (had && quiet) this.cover.focus({ preventScroll: true });
    if (!quiet) this.on.shut?.();
  }
}
