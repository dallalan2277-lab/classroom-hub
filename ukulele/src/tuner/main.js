// 튜닝기만 여는 화면(tuner/). 로그인도 기록 전송도 없다. 화면과 판단은 학습 화면의 조율과 같은 파일을 쓴다.
import { h, put, link } from '../ui/dom.js';
import { createSound } from '../sound/engine.js';
import { OPEN_ONLY, getRecordings } from '../sound/samples.js';
import { createListener } from '../sound/listen.js';
import { createStageView, loadScript } from '../ui/stageview.js';
import { data, save } from '../store.js';
import tune from '../ui/tune.js';
import { infoLink } from '../ui/info.js';
//#public
import { createShare } from '../../ukelab/app/share.js';
import { createFoot } from '../../ukelab/app/feedback.js';
//#end

const root = document.getElementById('app'), listeners = new Set();
const sound = createSound({ loadFiles: () => getRecordings(REC, OPEN_ONLY), onState: () => listeners.forEach((f) => f()) });
const app = { solo: true, data, save, sound, onSound: (f) => { listeners.add(f); return () => listeners.delete(f); }, loadScript, go() {}, retitle() {} };
app.mic = createListener(sound);
app.stage = createStageView(app, { file: 'head.js', view: 'head' });
app.screen = tune(app); app.screen.el.classList.add('screen', 'is-tune');

const qr = h('button', { type: 'button', class: 'btn plain qr', 'data-action': 'class-qr', onclick: () => globalThis.QrDock?.toggle() }, 'QR');
const top = h('header', { class: 'top' }, h('span', { class: 'brand' }, '우쿨렐레 조율'), h('span', { class: 'top-gap' }), link('배우기', '../', { cls: 'plain' }), qr);
//#public
app.share = createShare(app, true); delete qr.dataset.action; qr.onclick = () => app.share(); put(qr, '공유');
top.firstChild.replaceWith(h('a', { class: 'brand', href: '/' }, '우쿨랩 조율기')); document.title = '우쿨랩 조율기'; top.querySelector('a.btn').setAttribute('href', '/#chord');
//#end
put(root, top, app.stage.el, h('main', { class: 'panel', id: 'panel', tabindex: '-1' }, app.screen.el));
if (!inClassroom) document.getElementById('panel').append(infoLink());
//#public
document.querySelector('.info-link').replaceWith(createFoot(app));
//#end
root.dataset.screen = 'tune'; root.dataset.solo = '';

for (const t of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(t, () => { if (!sound.running) sound.unlock(); }, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) { app.mic.close(); app.screen.stop(); app.stage.clear(); sound.rest(); } else if (sound.ctx) app.stage.raw?.draw(); });
app.screen.enter([]);
root.classList.add('is-on');
app.stage.boot().finally(() => sound.load());
globalThis.UkeApp = app;
