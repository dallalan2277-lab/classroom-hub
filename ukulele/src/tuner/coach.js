// 튜닝 길잡이의 판단. 화면·소리와 떨어져 있어 test/tuner.check.mjs에서 그대로 시험한다.
//
// 지키는 것
//  1. 지금 맞추는 줄은 앱이 정한다. 들린 음에서 줄을 짐작해 조이라고 하지 않는다(다른 줄을 끝없이 조이는 사고를 막는다). 마지막 확인도 한 줄씩 이름을 불러 묻는다.
//  2. 조이거나 푼 뒤 소리가 어떻게 달라졌는지 견준다. 그대로면 다른 줄감개, 거꾸로 갔으면 감긴 방향이 반대인 악기일 수 있다. 화살표는 학생이 답했을 때만 뒤집는다.
//  3. 또렷하고, 막 튕긴 소리이고, 내 악기만큼 큰 소리만 믿는다. 나머지는 '못 들었다'로 둔다. 헷갈리면 화살표를 감추고 묻는다.
export const TARGET = [67, 60, 64, 69];
export const OK = 6;            // 이 안이면 맞은 것(센트). 옆 줄과 함께 쳐도 어긋남이 들리지 않는 크기
const KEEP = 11;                // 다시 확인할 때 봐주는 크기
const HOLD = 0.32;              // 이만큼 이어서 맞아야 한다(초)
const QUIET = 0.22;             // 내 소리의 이만큼이 안 되면(약 -13dB) 옆자리 소리로 본다
const med = (a) => { const b = [...a].sort((x, y) => x - y), n = b.length; return n % 2 ? b[n >> 1] : (b[n / 2 - 1] + b[n / 2]) / 2; };
const four = () => [false, false, false, false];

export function createCoach({ lowG = false } = {}) {
  // ask: 화살표를 감추고 묻는 중. 'sure' 이 줄이 맞나 · 'arrow' 화살표대로 돌렸나 · 'gauge' 솔 줄이 가장 굵은가
  const s = { si: 0, phase: 'wait', kind: 'pluck', cents: null, dir: 0, size: '', danger: false, heard: -1, high: false, ask: null, sure: false, last: false, final: false,
    done: four(), checked: four(), reversed: four(), known: four(), lowG, gauge: lowG ? 'low' : '' };
  let win = [], seg = null, segAt = -9, ring = null, old = null, lastT = 0, okFor = 0;
  let base = null, best = 0, votedAt = -9, back = 0, tries = 0, same = 0, kindAt = -9, lows = 0, lowAt = null;
  let sized = { at: -9, a: 0 };                                                   // 한 번 튕긴 소리에서 '조금/아주 조금'이 오락가락하지 않게
  let levels = [], refused = 0, faint = 0, okLevel = [0, 0, 0, 0], asked = null;     // asked: '이 줄이 맞나' 물은 소리의 높이
  const goal = (i) => TARGET[i] - (i === 0 && s.lowG ? 12 : 0);

  function forget() { base = null; votedAt = -9; back = 0; same = 0; }
  function clear() { s.cents = null; s.dir = 0; s.size = ''; s.danger = false; s.heard = -1; }
  function aim(i, kind = 'pluck') {
    s.si = i; s.kind = kind; s.sure = false; asked = null; s.ask = null; clear(); forget(); tries = 0;
    win = []; okFor = 0; lows = 0; lowAt = null; seg = null; segAt = -9; old = ring;                // 앞 줄의 남은 울림은 새 소리로 치지 않는다
  }
  function nextOpen(from) { for (let k = 0; k < 4; k++) { const i = (from + k) % 4; if (!s.done[i]) return i; } return -1; }
  function onset(o) { segAt = o.at; seg = { peak: 0, n: 0, off: 0 }; win = []; okFor = 0; }
  // 화살표 없이 말만 한다
  function tell(kind, ask = null) { clear(); s.kind = kind; s.ask = ask; okFor = 0; return true; }

  // p: { midi, clarity, rms, t, noise, mixed }. 화면에 알릴 것이 있으면 true
  function hear(p) {
    const dt = Math.max(0, Math.min(0.1, p.t - lastT)); lastT = p.t;
    if (s.phase === 'done') return false;
    const loud = p.rms > Math.max(0.0032, p.noise * 2.2);
    if (!loud) ring = old = null;
    if (!loud || p.clarity < 0.92 || p.midi < 43 || p.midi > 84) { if (win.length) { win.pop(); okFor = 0; } return false; }
    ring = { m: p.midi, rms: p.rms, t: p.t };
    if (s.kind === 'ok') return false;                                          // 다음 줄로 넘어가기를 기다리는 동안
    if (old) { if (Math.abs(p.midi - old.m) < 0.5 && p.rms < old.rms * 1.6 && p.t - old.t < 5) { old.rms = Math.min(old.rms, Math.max(p.rms, 0.004)); return false; } old = null; }
    // 튕긴 순간을 놓쳤으면(살살 튕긴 때) 이어지는 또렷한 소리로 새 토막을 연다
    if (!seg || p.t - segAt > 3.2) { win.push(p.midi); if (win.length < 6 || Math.max(...win) - Math.min(...win) > 0.12) { if (win.length > 5) win.shift(); return false; } onset({ at: p.t - 0.13 }); }
    if (p.t - segAt < 0.07) return false;                                       // 튕긴 직후에는 음이 잠깐 높게 난다
    if (p.rms > seg.peak) seg.peak = p.rms;
    if (++seg.n === 3) weigh(seg.peak);
    if (seg.skip) return false;
    win.push(p.midi); if (win.length > 7) win.shift();
    if (win.length < 4) return false;
    const m = med(win), spread = Math.max(...win) - Math.min(...win);
    if (spread > 0.35) { okFor = 0; return false; }                              // 말소리처럼 미끄러지는 음, 두 소리가 섞인 때
    return judge(m, spread, dt, p.t, p.mixed);
  }
  // 내 우쿨렐레보다 훨씬 작은 소리는 옆자리 소리다. 내가 멀어진 것이면 학생이 단추(mine)로 알려 준다
  function weigh(peak) {
    if (levels.length >= 2 && peak < med(levels) * QUIET) { seg.skip = true; refused++; faint = peak; return; }
    refused = 0; levels = levels.filter((v) => v > peak * QUIET); levels.push(peak); if (levels.length > 6) levels.shift();
    // 훨씬 큰 소리가 나왔으면 앞서 '맞았다'고 한 작은 소리는 옆자리 것이었다. 그 줄은 다시 맞춘다
    const wrong = [0, 1, 2, 3].filter((k) => s.done[k] && okLevel[k] && okLevel[k] < peak * QUIET);
    for (const k of wrong) { s.done[k] = s.checked[k] = false; okLevel[k] = 0; s.last = false; }
    if (wrong.length && (s.phase === 'check' || !base)) {
      const keep = [seg, segAt], me = wrong.includes(s.si); s.phase = 'wait'; aim(me ? s.si : wrong[0], 'redo');
      if (me) { [seg, segAt] = keep; old = null; } else { seg = { peak: 0, n: 9, off: 0, skip: true }; segAt = keep[1]; }     // 지금 울리는 소리는 다른 줄 것이다
    }
  }

  function gauge() { if (!seg.low) { seg.low = true; lows++; } return lows < 2 ? tell('again') : tell('gauge', 'gauge'); }

  function judge(m, spread, dt, t, mixed) {
    const i = s.si, checking = s.phase === 'check', c = (m - goal(i)) * 100, a = Math.abs(c);
    // 조금 전까지 따라오던 이 줄이 안내대로 움직인 자리라면 다른 줄 높이를 지나가도 이 줄로 본다(해야 할 일이 그대로다)
    const going = !!base && s.known[i] && Math.sign(c) === Math.sign(base.c) && (c - base.c) * base.dir > -20 && Math.abs(c - base.c) < 260;
    // '이 줄만 튕겼어요'라는 대답은 그때 그 높이의 소리에만 통한다. 다른 높이가 나면 다시 살핀다
    const told = s.sure && (asked == null || Math.abs(m - asked) < 1.5); if (told) asked = m; else s.sure = false;
    const ask = (kind) => { asked = m; return tell(kind, 'sure'); };
    // 솔 줄이 낮은 솔 자리를 지나간다: 낮은 솔(Low G) 줄인지, 많이 풀린 보통 줄인지 소리만으로는 모른다. 두 번 들은 뒤 굵기를 묻는다. 묻지 않고 더 조이게 하지 않는다
    if (i === 0 && !s.lowG && !s.gauge && Math.abs(m - 55) < 2.2) return gauge();
    if (!told && !going) {
      // 두 줄을 함께 건드리면 둘이 함께 되풀이되는 훨씬 낮은 음으로 들린다(솔·도는 낮은 도, 미·라는 낮은 라)
      if (mixed || (c < -850 && (Math.abs(m - 48) < 0.8 || Math.abs(m - 45) < 0.8))) return ask('two');
      if (a > 125) { const o = [0, 1, 2, 3].find((k) => k !== i && Math.abs(m - goal(k)) < 0.65); if (o != null) { ask('other'); s.heard = o; s.high = c > 0; return true; } }
      if (i === 0 && s.lowG && Math.abs(m - 67) < 2.2) return gauge();
      // 아주 낮은 소리는 따로 튕긴 두 번이 서로 맞을 때만 믿는다
      if (c < -850) { if (!lowAt || lowAt.at === segAt || Math.abs(c - lowAt.c) > 80) { if (!lowAt || lowAt.at !== segAt) lowAt = { c, at: segAt }; return tell('again'); } }
    }
    s.heard = -1; if (s.ask === 'sure' || s.ask === 'gauge') s.ask = null;

    if (a <= (checking ? KEEP : OK)) {
      s.cents = c; s.ask = null; okFor += dt; s.dir = 0; s.danger = false; s.size = '';
      if (okFor < (checking ? 0.2 : HOLD)) { if (!checking) s.kind = 'near'; return true; }
      if (levels.length < 2) { s.kind = 'once'; return true; }                    // 첫 소리 하나만으로는 내 것인지 옆자리 것인지 모른다
      s.done[i] = true; okLevel[i] = seg.peak; forget();
      if (s.final) s.checked[i] = true;
      if (checking) { const n = s.checked.indexOf(false); if (n < 0) { s.phase = 'done'; s.kind = 'done'; } else aim(n, 'checked'); return true; }
      s.kind = 'ok'; s.last = nextOpen(i) < 0; return true;
    }
    okFor = 0;
    const dir = c < 0 ? 1 : -1;
    if (checking) {
      // 한 줄을 맞추면 목이 조금 휘어 먼저 맞춘 줄이 내려가 있기 쉽다. 많이 어긋났으면 나머지 줄도 다시 확인한다
      if (spread > 0.15 || (seg.off += dt) < 0.3) return false;
      s.phase = 'wait'; s.done[i] = false; s.last = false; if (a > 60) s.checked = four(); else s.checked[i] = false;
      forget(); s.kind = 'drift'; kindAt = segAt;
    }
    s.cents = c; s.danger = c > 100; s.dir = dir;
    if (!s.size || sized.at !== segAt || Math.abs(a - sized.a) > 12) { sized = { at: segAt, a }; s.size = a > 90 && !s.known[i] ? (c > 0 ? 'some' : 'first') : a > 250 && c < 0 ? 'far' : a > 90 ? 'much' : a > 28 ? 'some' : 'tiny'; }   // 첫 번에는 조금만 돌려 방향부터 확인하고, 너무 높은 줄은 끝까지 조금씩만 돌리게 한다
    if (s.done[i] && a > KEEP) s.done[i] = false;
    // 지난번 안내 뒤에 어떻게 달라졌나. 흔들림이 가라앉은 소리로만 견준다
    if (spread < 0.1) {
      if (!base || Math.abs(c - base.c) > 700) { base = { c, at: segAt, dir, t }; best = c; same = 0; }     // 한 번에 이만큼 달라지지는 않는다. 다른 소리였다고 보고 새로 견준다
      else if (segAt > base.at || t - base.t > 0.7) {
        const fresh = segAt > base.at, d = (c - base.c) * base.dir, lost = (c - best) * base.dir, step = Math.abs(c - base.c);
        if (d < -18 || (fresh && lost < -24)) {                                  // 안내와 반대로 움직였다(조금씩 여러 번이어도)
          same = 0; base = { c, at: segAt, dir, t };
          if (votedAt === segAt) return true;                                    // 한 번 튕긴 소리에서는 한 번만 센다
          votedAt = segAt; best = c;
          // 이 줄의 방향을 소리로 확인한 적이 있으면 화살표가 맞다. 그래도 또 반대로 가면 그 확인이 틀렸을 수 있어 묻는다. 이미 높은 줄이 더 높아졌으면 고집하지 않고 바로 묻는다
          if (s.known[i] && c < 60 && ++back < 2) { s.kind = 'back'; kindAt = segAt; return true; }
          s.known[i] = false; back = 0;
          if (tries && !s.ask) { flip(); return true; }                           // '다시 해 볼게요'라고 한 뒤에도 또 반대로 갔다
          s.kind = 'opposite'; s.ask = 'arrow'; return true;
        }
        if (step >= 5) {
          same = 0;
          if (d > 8) { back = tries = 0; if (s.ask) s.ask = null; else learn(i); best = c; }
          else best = base.dir > 0 ? Math.max(best, c) : Math.min(best, c);
          if (dir !== base.dir) best = c;
          base = { c, at: segAt, dir, t }; if (!s.ask) s.kind = 'turn'; return true;
        }
        if (fresh && t - base.t > 1.1) {
          // 돌릴 틈이 있었는데(2.5초) 많이 어긋난 줄이 그대로면 한 번 만에, 아니면 두 번 만에 알린다. 엉뚱한 줄을 자꾸 조이지 않게
          same += a > 28 && t - base.t > 2.5 ? 2 : 1; base = { ...base, at: segAt, t };
          if (same >= (a > 14 ? 2 : 4) && !s.ask) { s.kind = 'same'; kindAt = segAt; return true; }
        }
      }
    }
    if (s.ask) return true;
    if (!(['same', 'flipped', 'back', 'drift'].includes(s.kind) && kindAt === segAt)) s.kind = 'turn';   // 한 번 알린 말은 다음에 튕길 때까지 둔다
    return true;
  }

  // 화살표대로 돌렸더니 맞는 쪽으로 움직였다: 이 줄의 방향은 확인됐다. 두 줄이 거꾸로 감겼고 바르게 감긴 줄이 없으면 남은 줄도 그럴 것으로 본다
  function learn(i) {
    s.known[i] = true;
    const all = s.reversed.filter((v, k) => v && s.known[k]).length >= 2 && !s.reversed.some((v, k) => !v && s.known[k]);
    s.reversed = s.reversed.map((v, k) => (k === i || s.known[k] ? v : all));
  }

  // '화살표대로 돌렸는데 반대로 갔다': 이 줄의 화살표를 뒤집는다
  function flip() { s.reversed[s.si] = !s.reversed[s.si]; s.known[s.si] = false; s.kind = 'flipped'; kindAt = segAt; s.ask = null; tries = 0; forget(); }

  return {
    s, goal, onset, hear, flip,
    get faint() { return refused >= 3; },                                         // 작은 소리만 이어진다
    mine() { levels = [faint, faint]; refused = 0; okLevel = okLevel.map((v) => Math.min(v, faint)); },   // '이게 내 소리예요'
    pick(i) { s.phase = 'wait'; if (i === 0) { s.lowG = false; s.gauge = ''; } aim(i); },     // 솔을 다시 고르면 굵기도 다시 묻는다(잘못 답했을 때 돌아오는 길)
    // 줄감개 모양을 바꿔 골랐다: 앞서 확인한 방향은 다른 그림으로 확인한 것이다. 들은 높이는 그대로 두어 새 화살표가 반대면 한 번 만에 알아챈다
    unlearn() { s.known = four(); s.reversed = four(); if (s.ask === 'arrow') { s.ask = null; s.kind = 'turn'; } tries = back = same = 0; votedAt = -9; },
    // 맞춘 뒤 다음 줄로. 네 줄이 다 맞았으면 확인 단계로 간다
    advance() {
      const n = nextOpen(s.si); if (n >= 0) { s.phase = 'wait'; aim(n); return; }
      const k = s.checked.indexOf(false); if (k < 0) { s.phase = 'done'; s.kind = 'done'; return; }
      s.phase = 'check'; s.final = true; aim(k, 'check');
    },
    keep() { s.kind = 'turn'; s.ask = null; tries++; forget(); },
    sure() { s.sure = true; s.ask = null; s.kind = s.phase === 'check' ? 'check' : 'pluck'; forget(); },
    thick(yes) { s.lowG = yes; s.gauge = yes ? 'low' : 'high'; s.ask = null; s.kind = yes ? 'lowG' : 'pluck'; lows = 0; forget(); },
    // 마이크 없이: 학생이 귀로 견준 결과. rel -1 내 줄이 낮다, 1 높다, 0 같다
    say(rel) { s.cents = null; if (!rel) { s.done[s.si] = true; s.kind = 'ok'; s.dir = 0; s.last = nextOpen(s.si) < 0; } else { s.done[s.si] = false; s.last = false; s.kind = 'turn'; s.dir = -rel; s.size = 'some'; s.danger = false; } },
    // 처음부터. 다른 우쿨렐레일 수 있으므로 감긴 방향과 솔 줄 종류도 잊는다
    reset() {
      s.phase = 'wait'; s.done = four(); s.checked = four(); s.last = s.final = false;
      s.reversed = four(); s.known = four(); s.lowG = false; s.gauge = '';
      levels = []; refused = 0; okLevel = [0, 0, 0, 0]; ring = null; aim(0);
    },
  };
}
