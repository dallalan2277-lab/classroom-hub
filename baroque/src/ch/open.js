// 여는 화면: 벽을 가로지르는 천의 한쪽 끝을 잡아당겨요
import { Weave, line } from '../scenes.js';
import { AIR } from '../data/score.js';
import { hold, load, quiet, Batch } from '../act.js';
import { cl, still } from '../ui.js';
import { PAL } from '../pal.js';

const pal = PAL.open;
export default {
  id: 'open', no: '', lesson: 0, name: '반대쪽 끝', work: '실로 만지는 바로크 음악', pal, steps: [{ name: '시작', memo: ['2분, 칠판에서 다 같이', '실 한쪽을 잡아당기면 반대쪽은 어떻게 될까요?', '함께 따라 움직인다는 대답이면 충분해요. “음악에서는 누가 반대쪽을 잡고 있을까요?” 하고 넘어가요.', '바로 시작하기를 눌러요.', '1차시: 여는 화면 2분, 멈춘 손가락 13분, 내려앉는 바닥 25분(반음 펴기를 빼면 21분이고, 그러면 1차시가 44분이에요), 귀로 확인 5분, 제출 3분. 2차시: 조금 전의 나 18분, 내 실 세 바퀴 16분, 제출 4분. 3차시: 대답하는 목소리 12분, 모두를 부르는 손 11분, 처음 듣는 곡 8분, 제출 4분, 남는 시간에 우리 반 카논. 메모에는 답이 있으니 미리 인쇄하거나 휴대폰으로 보세요. 교사 모드에서 인쇄하기를 누르면 모든 단계의 메모가 나와요.', '학생 기기는 소리 끄기로 두고, 칠판에서 듣기를 누를 때 학생도 함께 누르게 하세요. 버티기, 돌아오는 자리, 주제 붙잡기, 귀로 가려듣기는 칠판에서 다 같이 손을 들어 하면 돼요.', '1차시는 다 하면 47분이라 반음 펴기(4분)는 처음부터 빼 두세요. 첫날은 접속하고 학번을 넣는 데 5분쯤 더 걸려요. 그래도 모자라면 세어 걸기에서 첫 화음까지만 각자 하고, 나머지와 사이 채우기는 칠판에서 대신 걸기를 누르며 함께 하세요. 셋 다 점수에 안 들어가요. 학생은 왼쪽 위 장 이름을 누르고 다음 단계로 바로 갈 수 있어요.', '[9음02-01] 음악 요소에 집중해 듣기, [9음02-02] 여러 시대 음악의 특징과 구성 파악하기를 중심으로 하고, 2차시의 멜로디 짓기는 [9음03-03]과 이어져요. 시대의 배경과 역할[9음02-03]은 교과서로 보태 주세요.'], run(A, S) {
    const back = A.back; A.say(`<h1 class="ti" aria-label="반대쪽 끝">${['반', '대', '쪽', '끝'].map((c) => `<span aria-hidden="true">${c}</span>`).join('')}</h1><p class="big">실에는 끝이 두 개 있어요. <br>한쪽은 내가 잡아요. <br>반대쪽은 누가 잡고 있을까요?</p>`, { cls: 'open' });
    // 바흐 에어의 첫 음은 네 박 반 동안 붙들려 있어요. 제목은 그 음에 매달리고, 실의 두 끝은 화면 양쪽 벽에 묶여요
    const HOLD = 78, LOW = 43, PEAK = 83, top = line(AIR.v[0], .2, .3), bass = line(AIR.v[3], .16), W = A.scene = new Weave({ col: pal.col, y0: HOLD, span: 30, ds: .02, fade: .001, wave: 0, show: .55, showTo: .55, live: false, wall: -.75, loop: 'hi', slack: 1.2, loose: true }), tie = new Batch(16, 1, 1), TI = [...A.el.querySelectorAll('.ti span')], h1 = A.el.querySelector('.ti'), big = A.el.querySelector('p.big'); W.zh = W.zl = () => 0;
    const draw = W.draw.bind(W); W.draw = (L) => { draw(L); L.shadow({ z: W.wall, w: 2, c: pal.col.shade, a: .34 }); L.draw(tie, 0); L.shadow(null); L.draw(tie); };
    let H0 = [], g = 0, v = 0, tgt = 0, y0 = 0, held = false, last = 0, U = 100, xL = 0, yT = 0, hang = [];
    // 글자마다 왼쪽·오른쪽 반에서 가장 높은 획을 찾아 실을 걸 자리로 삼아요
    const ink = (ch, fs) => { const c = document.createElement('canvas'), k = 120, n = c.width = c.height = 200, x = c.getContext('2d', { willReadFrequently: true }); x.font = `${k}px Moirai, Wanted`; x.fillText(ch, 20, 140); const m = x.measureText(ch), D = x.getImageData(0, 0, n, n).data, at = (a, b) => { for (let r = 0; r < n; r++) for (let q = a; q < b; q++) if (D[(r * n + q) * 4 + 3] > 90) { let e = q; while (e < b && D[(r * n + e) * 4 + 3] > 90) e++; return [((q + e) / 2 - 20) / k * fs, (r - 140) / k * fs]; } return null; }, w = m.width, mid = 20 + Math.round(w / 2), up = m.fontBoundingBoxAscent / k * fs, dn = m.fontBoundingBoxDescent / k * fs; return { p: [at(18, mid), at(mid, 22 + Math.round(w))].filter(Boolean), base: (h) => (h - up - dn) / 2 + up }; };
    const fit = () => {
      const w = innerWidth, h = innerHeight, roof = document.querySelector('#top').offsetHeight, fs = parseFloat(getComputedStyle(h1).fontSize), I = TI.map((s) => ink(s.textContent, fs)), lh = TI[0].offsetHeight, hi = Math.min(...I.flatMap((i) => i.p.map((p) => i.base(lh) + p[1]))), low = big.getBoundingClientRect().top - 26, r = (PEAK - HOLD) / (HOLD - LOW);
      yT = (roof + 8 + r * low) / (1 + r); const drop = Math.max(12, fs * .085); h1.style.top = `${yT + drop - hi}px`; U = cl(w / 13, 56, 132);
      const right = h1.offsetLeft + TI[3].offsetLeft + TI[3].offsetWidth, ppb = (right + fs * .1 + 30) / 4.5, T0 = cl((w - U * .95 + 30) / ppb, 4.62, 6.9); xL = T0 * ppb - 30; W.webA = A.port || A.short ? .34 : 1; W.key = ''; W.ky = (low - yT) / (HOLD - LOW) / U; W.sx = ppb / U / 1.02; W.clear(); W.T = 0; W.off = 0; W.to(T0, (t) => [bass(t), top(t)]); H0 = W.H.map((q) => q.hi); W.tieY = W.Y(H0[H0.length - 1]);
      hang = TI.flatMap((s, i) => I[i].p.map((p) => [(h1.offsetLeft + s.offsetLeft + p[0] - xL) / U, (drop - hi + I[i].base(lh) + p[1]) / U, i])); const f = .82; A.cam.set({ eye: [0, 0, h / (2 * U * Math.tan(f / 2))], at: [0, 0, 0], fov: f, off: [2 * xL / w - 1, 1 - 2 * yT / h] }); A.vw = A.wd = null; A.seen0 = true; h1.style.setProperty('--sh', `${(.55 * -W.wall * U).toFixed(1)}px ${(.42 * -W.wall * U).toFixed(1)}px`);
    }; fit(); A.onsize = fit; if (document.fonts && document.fonts.load) document.fonts.load('40px Moirai', '반대쪽 끝').then(() => { if (A.scene === W) fit(); }).catch(() => {});
    A.mark('tip', '잡아 보세요', { cls: 'tip ink', dx: A.short ? 74 : 0, at: () => W.loC && [W.loC[0], A.short ? W.loC[1] + .5 : W.loC[1] - .3, W.loC[2]] });
    S.warm('hf'); const notes = [50, 57, 62, 66, 69, 74, 78];
    A.tick = (dt, t) => {
      if (held) { g += (tgt - g) * (1 - Math.exp(-dt * 12)); v = 0; } else { v += (-g * 90 - v * 3.4) * dt; g += v * dt; } const idle = still ? 0 : .4 * Math.sin(t * .7), n = W.H.length, up = (u) => (g + idle) * Math.pow(u, 1.7) + (held ? 0 : g * .5 * Math.sin(u * 14) * u); for (let i = 0; i < n; i++) if (H0[i] != null) W.H[i].hi = H0[i] + up(i / (n - 1));
      // 실이 움직이는 만큼 글자도 따라 움직여요
      const B = tie.clear(), len = W.T * W.sx * 1.02, m = TI.map(() => []); for (const [x, d, i] of hang) { const u = cl(1 + x / len), k = Math.round(u * (n - 1)), y = W.Y(W.H[k] ? W.H[k].hi : HOLD); m[i].push([x, y]); } TI.forEach((s, i) => { const P = m[i], y = P.reduce((a, p) => a + p[1], 0) / P.length || 0; s.style.transform = Math.abs(y) < .002 ? '' : `translateY(${(-y * U).toFixed(1)}px)`; hang.filter((q) => q[2] === i).forEach(([x, d], j) => B.add(x, P[j][1], 0, x, y - d, 0, W.wT * .62, pal.col.top)); });
      if (held && S.ready('hf')) { const k = Math.round(g / 3.2); if (k !== last) { last = k; S.play('hf', notes[cl(3 + k, 0, 6)], { v: .6, bus: 'main' }); } }
    };
    hold(A, { label: null, on: (p) => { held = W.held = true; y0 = p ? A.cam.hit(p.u, p.v, 0)[1] : 0; tgt = p ? 0 : -8; A.mark('tip', null); quiet(load(A, 'hf')); }, move: (p) => { tgt = cl((A.cam.hit(p.u, p.v, 0)[1] - y0) / W.ky, -22, 5); }, off: (p, cut) => { held = W.held = false; if (!cut && S.ready('hf')) [50, 57, 62, 66].forEach((m2, i) => S.play('hf', m2, { v: .62, t: S.now + i * .045, dur: 2.6 })); } });
    A.keyFn = null; if (back) A.skip('이어서 하기', () => { A.back = null; A.go(A.ids.indexOf(back[0]), back[1]); }); A.main('시작하기', () => { A.back = null; A.next(); }); A.where('');
  } }]
};
