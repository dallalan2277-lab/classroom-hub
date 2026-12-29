// 이번 곡의 앞 여덟 마디만 비교한다. 편집 기록이나 조각 번호는 조건에 쓰지 않는다.
import * as M from './music.js';
import { SETS } from './sound.js';

const key = JSON.stringify;
const indexes = [0, 1, 2, 3];
const triad = (s, z) => z.p.map((p, i) => M.midi(p, z.src[i], s));
const pitchClasses = notes => notes.map(m => M.mod(m, 12)).sort((a, b) => a - b).join('/');

// 같은 선이라도 새 화음에 맞춘 두 음의 높이가 같아지면 한 음으로 이어진다.
// 이때는 실제로 소리가 나는 칸에서 원래 선의 높이·리듬·끊은 자리를 대조한다.
function drawnLine(s, compiled, bar) {
  const width = M.barTicks(s), left = bar * width, right = left + width;
  const lines = new Map(), samples = [];
  compiled.lead.forEach((voice, v) => {
    for (const n of voice) {
      if (n.t + n.d <= left || n.t >= right) continue;
      const p = n.p, m = s.motifs[p.m];
      if (!lines.has(p)) lines.set(p, { y: M.contour(s, p), cuts: M.cutsOf(s, p) });
      const { y, cuts } = lines.get(p);
      for (let t = Math.max(n.t, left); t < Math.min(n.t + n.d, right); ++t) {
        const k = t - p.t;
        samples.push([v, t - left, y[k], p.dy || 0, !!m.abs, m.r || 0, cuts.has(k)]);
      }
    }
  });
  return samples.length ? key(samples) : null;
}

export function inspect(s, c = M.compile(s)) {
  const bt = M.barTicks(s);
  const first = pitchClasses(triad(s, c.G.at(0)));
  const harmony = [];
  const bars = Array.from({ length: Math.min(8, s.bars) }, (_, i) => {
    const left = i * bt, right = left + bt;
    const chords = [];
    for (let t = left; t < right; t++) {
      const z = c.G.at(t), notes = triad(s, z);
      harmony.push(pitchClasses(notes));
      chords.push([...notes, M.midi(M.bassStep(z.c), z.c, s)]);
    }
    // 또 친 음, 다른 목소리와 쉼도 구별한다. 경계를 가로지르는 음은 이 마디 안의 길이만 센다.
    const melody = c.lead.flatMap((voice, v) => voice
      .filter(n => n.t < right && n.t + n.d > left)
      .map(n => [v, Math.max(0, n.t - left), Math.min(n.t + n.d, right) - Math.max(left, n.t), n.m, n.t < left]));
    return {
      notes: melody.filter(n => !n[4]).length,
      has: melody.length > 0 || harmony.slice(left, right).some(ch => ch !== first),
      rhythm: key(melody.map(n => n.slice(0, 3))),
      harmony: key(chords), melody: key(melody),
    };
  });
  const pair = [], varied = [];
  if (s.bars >= 8) for (const i of indexes) {
    const a = bars[i], b = bars[i + 4];
    const sameH = a.harmony === b.harmony, sameM = a.melody === b.melody;
    // 빈 결 그대로인 두 칸을 '되풀이'로 세지 않는다.
    if (sameH && sameM) {
      if (a.has) pair.push(i);
    } else if (sameH || a.rhythm === b.rhythm ||
        (a.has && b.has && drawnLine(s, c, i) === drawnLine(s, c, i + 4))) {
      // 화음을 당긴 마디를 먼저 짚는다. 그 영향으로 이웃 마디의 멜로디도 움직일 수 있다.
      if (sameH) varied.push(i);
      else varied.unshift(i);
    }
  }
  const left = harmony.slice(bt, 3 * bt).some(x => x !== first);
  const home = harmony[4 * bt - 1] === first;
  const notes = bars.slice(0, 4).reduce((n, bar) => n + bar.notes, 0);
  return { left, home, notes, pair, varied, length: s.bars, changed: harmony.some(x => x !== first) };
}

// 듣기에는 각 마디 첫 화음만 같은 악기·빠르기·세기로 낸다. 학생 곡은 건드리지 않는다.
export function earTask(s, index) {
  const base = indexes.map(i => s.h[i][0]);
  const changed = base.slice();
  const h = base[index].h;
  changed[index] = { h: h + (h <= M.H_MAX - 6 ? 6 : -6) };
  return { index, base, changed };
}

// 완전히 같은 마디는 같은 녹음 버퍼를 복사한다. 달라진 마디의 잔향도 다음 마디에 섞이지 않는다.
export function playback(sound, update) {
  let source, frame, generation = 0, active = false;
  const stop = () => {
    ++generation;
    cancelAnimationFrame(frame);
    if (source) { source.onended = null; source.stop(); source.disconnect(); source = null; }
    if (active) update('stop');
    active = false;
  };
  async function play(s, groups, done) {
    stop();
    const ticket = generation;
    const valid = () => ticket === generation && !document.hidden;
    const rate = 24000, length = Math.round(rate * 1.14), gap = Math.round(rate * .6);
    const clips = new Map(), start = [];
    active = true;
    update('loading');
    try {
      if (!await sound.unlock() || !valid()) throw Error();
      const band = SETS[s.band];
      await Promise.all([...new Set([...band.pad, band.bass])].map(id => sound.band.load(id)));
      if (!valid()) return;
      const out = sound.ctx.createBuffer(2, length * groups.flat().length + gap * (groups.length - 1), rate);
      let offset = 0;
      for (let g = 0; g < groups.length; g++) {
        for (let j = 0; j < groups[g].length; j++) {
          const chord = groups[g][j];
          const id = key(chord);
          if (!clips.has(id)) {
            const one = M.blank({ bars: 1, beats: 3, tempo: 168, mode: s.mode, tonic: s.tonic, band: s.band, h: [[chord]] });
            const clip = await sound.render(one, M.compile(one), rate);
            if (!valid()) return;
            let peak = 0;
            for (let ch = 0; ch < 2; ch++) {
              const a = clip.getChannelData(ch);
              for (let i = 0; i < length; ++i) {
                a[i] *= Math.min(1, (length - i - 1) / (.13 * rate));
                peak = Math.max(peak, Math.abs(a[i]));
              }
            }
            if (!(peak > .0001)) throw Error();
            clips.set(id, clip);
          }
          start.push({ time: offset / rate, g, j });
          for (let ch = 0; ch < 2; ch++) out.copyToChannel(clips.get(id).getChannelData(ch).subarray(0, length), ch, offset);
          offset += length;
        }
        offset += gap;
      }
      if (!valid() || !sound.on) throw Error();
      const src = source = sound.ctx.createBufferSource();
      src.buffer = out;
      src.connect(sound.ctx.destination);
      const at = sound.now + .04;
      let last = -1;
      const show = () => {
        if (!valid()) return;
        if (last + 1 < start.length && sound.heard - at >= start[last + 1].time) {
          const { g, j } = start[++last];
          update('playing', g, j);
        }
        frame = requestAnimationFrame(show);
      };
      src.onended = () => {
        if (!valid()) return;
        src.disconnect();
        source = null;
        cancelAnimationFrame(frame);
        active = false;
        update('end');
        done?.();
      };
      src.start(at);
      show();
    } catch {
      if (ticket === generation) { stop(); update('error'); }
    }
  }
  return { play, stop, get active() { return active; } };
}
