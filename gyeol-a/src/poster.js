// 그림 포스터: 곡 전체의 결을 마디 넷(긴 곡은 여덟)씩 줄지어 종이에 꽉 차게 찍는다. 색과 선은 모두 곡에서 나온다.
import * as M from './music.js';
import { Field, PAPER } from './field.js';
import { Ink, INK } from './ink.js';
import { KEYNAME } from './panel.js';
export async function poster(song, comp, W = 1654, H = 2339) {
  try { await Promise.all([document.fonts.load('900 100px Hahmlet', song.title || '결'), document.fonts.load('900 100px HahmletMore', song.title || '결'), document.fonts.load('600 30px Wanted', '결')]); } catch (e) { /* 기본 글꼴로 */ }
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.fillStyle = PAPER; g.fillRect(0, 0, W, H);
  const m = 96, t = song.title || '제목 없는 곡', bt = M.barTicks(song), per = song.bars > 16 ? 8 : 4, rows = Math.ceil(song.bars / per); let fs = 250; do { fs -= 6; g.font = `900 ${fs}px Hahmlet, HahmletMore, "Malgun Gothic", serif`; } while (g.measureText(t).width > W - 2 * m && fs > 70);
  g.fillStyle = INK; g.textBaseline = 'alphabetic'; g.fillText(t, m - fs * .04, m + fs * .86); g.font = '600 34px Wanted, "Malgun Gothic", sans-serif'; const y0 = m + fs * 1.02 + 62; g.fillText(`${KEYNAME(song.tonic, song.mode)}   ${song.beats}/4박자   ${song.bars}마디   ♩ = ${song.tempo}`.replace('♩ =', '빠르기'), m, y0);
  const top = y0 + 70, bot = H - 92, gap = 58, rh = (bot - top - gap * (rows - 1)) / rows;
  for (let r = 0; r < rows; r++) {
    const c = document.createElement('canvas'), F = Object.assign(new Field(c, { force2d: true }), { fine: true }), n = per * bt, view = { t0: r * n, t1: (r + 1) * n, y0: -9.4, y1: 15 }; F.view = view; F.size(W, rh, 1); F.set(song, comp, true); F.draw(0);
    const k = document.createElement('canvas'), A = { song, comp, view, field: F, tool: 'print', opt: { names: false }, sel: null, act: null }, I = new Ink(k, A); I.size(W, rh, 1); I.fat = 1.5; I.plain = true; I.draw(null);
    const y = top + r * (rh + gap), left = song.bars - r * per, w = Math.min(1, left / per) * W; g.drawImage(c, 0, 0, w, rh, 0, y, w, rh); g.drawImage(k, 0, 0, w, rh, 0, y, w, rh);
    g.fillStyle = INK; g.font = '800 30px Hahmlet, serif'; for (const S of comp.G.sp) if (S.t0 >= view.t0 && S.t0 < view.t1) g.fillText(M.chordName(S.c, song.mode).rn, Math.max(18, (S.t0 - view.t0) / n * W + 14), y - 12 + (rh > 260 ? rh * .02 : 0));
  }
  return new Promise((ok, no) => cv.toBlob(b => (b ? ok(b) : no(new Error('빈 그림'))), 'image/png'));
}
