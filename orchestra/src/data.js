// 악기 자리·색·모양 데이터. 네 악기군 색(선형 RGB)을 더하면 정확히 흰색(1,1,1)이 돼요 → 투티 = 흰빛.
export const FAMILY = {
  wood:    { name: '목관악기', c: [0.00, 0.42, 0.22], css: '#0a7d5c' },
  strings: { name: '현악기',   c: [0.42, 0.05, 0.08], css: '#c2334d' },
  brass:   { name: '금관악기', c: [0.55, 0.42, 0.02], css: '#8a6a00' },
  perc:    { name: '타악기',   c: [0.03, 0.11, 0.68], css: '#2457e6' },
};
// at: [반지름 m, 각도°(왼쪽 -)] 여러 개면 여러 대. y: 떠 있는 높이(악기 가운데), s: 모아 볼 때 배율, r: 기울임 [x,y,z]°
export const INST = {
  piccolo:    { f: 'wood', ko: '피콜로', en: 'Piccolo', at: [[3.9, -17]], y: 1.5, s: 1.7, r: [8, 14, -14], lr: [0, 10, 74] },
  flute:      { f: 'wood', ko: '플루트', en: 'Flute', at: [[4.05, -7], [4.0, -25.5]], y: 1.36, s: 1.35, r: [8, 12, -12], lr: [0, 10, 74] },
  oboe:       { f: 'wood', ko: '오보에', en: 'Oboe', at: [[4.0, 5], [4.0, 14]], y: 1.12, s: 1.35, r: [14, -6, 6], lr: [0, -8, 5] },
  clarinet:   { f: 'wood', ko: '클라리넷', en: 'Clarinet', at: [[5.05, -13], [5.05, -5]], y: 1.4, s: 1.35, r: [14, 6, -6], lr: [0, 6, -4] },
  bassoon:    { f: 'wood', ko: '바순', en: 'Bassoon', at: [[5.05, 5], [5.05, 14]], y: 1.4, s: 1, r: [0, -10, 16], lr: [0, -8, 6] },
  violin:     { f: 'strings', ko: '바이올린', en: 'Violin', at: [[2.0, -76], [2.0, -46], [2.95, -78], [2.95, -58], [2.95, -39], [3.9, -74], [3.9, -58], [3.95, -42]], y: 1.1, s: 1.3, r: [-10, 24, -10], lr: [-6, 10, 0] },
  viola:      { f: 'strings', ko: '비올라', en: 'Viola', at: [[2.0, -14], [2.0, 16], [2.95, -8], [2.95, 10]], y: 1.02, s: 1.25, r: [-10, 2, 6], lr: [-6, 0, 0] },
  cello:      { f: 'strings', ko: '첼로', en: 'Cello', at: [[2.1, 48], [2.2, 78], [3.1, 34], [3.15, 56], [3.2, 76]], y: 0.66, s: 1, r: [-12, -22, 5], lr: [-6, -8, 0] },
  bass:       { f: 'strings', ko: '더블베이스', en: 'Double bass', at: [[4.5, 52], [4.55, 66], [4.6, 80]], y: 0.97, s: 1, r: [-7, -30, 4], lr: [-6, -14, 0] },
  harp:       { f: 'strings', ko: '하프', en: 'Harp', at: [[5.0, -64]], y: 0.95, s: 1, r: [0, 38, 0], lr: [0, 24, 0] },
  horn:       { f: 'brass', ko: '호른', en: 'Horn', at: [[6.1, -30], [6.1, -22], [6.1, -14]], y: 1.35, s: 1.2, r: [0, 14, 0] },
  trumpet:    { f: 'brass', ko: '트럼펫', en: 'Trumpet', at: [[6.1, -4], [6.1, 4]], y: 1.62, s: 1.35, r: [6, 8, -6], lr: [0, 6, 0] },
  trombone:   { f: 'brass', ko: '트롬본', en: 'Trombone', at: [[6.05, 17], [6.05, 28]], y: 1.5, s: 1, r: [4, 6, -10], lr: [0, 4, 0] },
  tuba:       { f: 'brass', ko: '튜바', en: 'Tuba', at: [[6.05, 40]], y: 1.0, s: 1.05, r: [0, -18, 0] },
  timpani:    { f: 'perc', ko: '팀파니', en: 'Timpani', cel: 19, at: [[7.3, 3]], y: 0.45, s: 1, r: [0, 0, 0] },
  bassdrum:   { f: 'perc', ko: '큰북', en: 'Bass drum', at: [[7.5, 18]], y: 0.75, s: 1, r: [0, -20, 0] },
  cymbals:    { f: 'perc', ko: '심벌즈', en: 'Cymbals', at: [[7.45, -8]], y: 1.5, s: 1.15, r: [0, 0, 0] },
  tambourine: { f: 'perc', ko: '탬버린', en: 'Tambourine', at: [[7.0, -36]], y: 1.55, s: 1.35, r: [10, 18, 0] },
  triangle:   { f: 'perc', ko: '트라이앵글', en: 'Triangle', at: [[7.0, -42.5]], y: 1.5, s: 1.35, r: [0, 18, 0] },
  snare:      { f: 'perc', ko: '작은북', en: 'Snare drum', cel: 20, at: [[7.4, -17]], y: 0.55, s: 1.15, r: [0, 12, 0] },
  woodblock:  { f: 'perc', ko: '우드블록', en: 'Chinese block', at: [[7.3, -24]], y: 1.3, s: 1.5, r: [16, 14, 0] },
  xylophone:  { f: 'perc', ko: '실로폰', en: 'Xylophone', cel: 27, caz: -20, at: [[6.55, -52]], y: 0.47, s: 1, r: [0, 30, 0] },
  castanets:  { f: 'perc', ko: '캐스터네츠', en: 'Castanets', at: [[7.3, -30]], y: 1.5, s: 1.9, r: [10, 14, 0] },
  tamtam:     { f: 'perc', ko: '공(탐탐)', short: '탐탐', en: 'Tam-tam', at: [[7.6, 31]], y: 0.8, s: 1, r: [0, -24, 0] },
  whip:       { f: 'perc', ko: '클래퍼', short: '클래퍼', en: 'Clapper (Whip)', at: [[7.6, 42]], y: 1.4, s: 1.4, r: [0, -20, 10] },
};
export const IDS = Object.keys(INST);
// 같은 무리 안에서도 악기마다 조금씩 다른 빛깔(높고 밝은 악기는 옅게, 낮은 악기는 깊게). 다섯 이하가 따로 울릴 때만 쓰고, 여섯부터는 악기군 빛으로 모여 합이 정확히 흰빛이 돼요. 타악기는 모두 악기군의 파랑.
export const SHADE = {
  piccolo: [.02, .46, .46], flute: [0, .46, .34], oboe: [.07, .47, .12], clarinet: [0, .36, .26], bassoon: [.08, .29, .10],
  violin: [.52, .07, .08], viola: [.43, .05, .115], cello: [.36, .04, .06], bass: [.24, .02, .07], harp: [.50, .14, .22],
  trumpet: [.62, .50, .04], horn: [.55, .34, .04], trombone: [.52, .26, .02], tuba: [.36, .22, .02],
};
export const familyColor = (f) => FAMILY[f].c;
export const colorOf = (id) => SHADE[id] || FAMILY[INST[id].f].c;
// 연주자 자리로 뛰어드는 카메라: [둘러보는 각도, 내려다보는 각도, 화면 높이에서 차지하는 만큼, 몇 번째 연주자]. p는 세로 화면용
export const FOCUS = {
  piccolo: [-16, 10, .6, 0], flute: [14, 17, .62, 1], oboe: [-20, 18, .7, 0], clarinet: [12, 23, .7, 1], bassoon: [-12, 15, .76, 0],
  violin: [-12, 15, .66, 3], viola: [24, 15, .66, 0], cello: [4, 15, .74, 3], bass: [-36, 12, .8, 2], harp: [38, 12, .8, 0],
  horn: [16, 13, .58, 1], trumpet: [-28, 15, .5, 0], trombone: [20, 9, .5, 0], tuba: [28, 15, .66, 0],
  timpani: [-12, 24, .6], bassdrum: [-26, 13, .7], cymbals: [-20, 18, .5], tambourine: [8, 13, .5], triangle: [-24, 13, .66], snare: [-30, 17, .54], woodblock: [-24, 14, .5], xylophone: [36, 26, .66], castanets: [4, 13, .46], tamtam: [-32, 17, .74], whip: [12, 13, .56],
};
// 가까이 볼 때 비스듬히 기울이는 가는 관악기 [x, y, z]°. 넷째 값은 세로 화면(옆으로 넓은 칸)에서 쓰는 z
export const TILT = { oboe: [0, -8, -38, -52], clarinet: [0, 6, 38, 52], flute: [0, 10, 52, 27], piccolo: [0, 10, 52, 27], bassoon: [0, -8, -24, -46] };
// 타악기 무대: 바닥에 서는 것은 x·z만, 손에 드는 것은 떠 있는 높이 y까지(m, 진짜 크기)
export const PERC = {
  land: { d: 8.38, az: 0, el: 25, w: 3.47, h: 3.07, tgt: [0, 0.55, 0], at: {
    timpani: { x: -1.38, z: -3.67, r: [0, 0, 0] }, bassdrum: { x: 0.37, z: -3.85, r: [0, -14, 0] }, tamtam: { x: 1.81, z: -3.95, r: [0, -24, 0] }, xylophone: { x: -0.95, z: 0.08, r: [0, 14, 0] }, snare: { x: 0.07, z: 0.08, r: [0, 10, 0] }, cymbals: { x: 0.62, z: 1.78, y: 1.24, r: [0, 10, 0] }, whip: { x: 1.11, z: 2.04, y: 1.39, r: [0, -14, 8] }, tambourine: { x: -0.59, z: 4.25, y: 1.865, r: [4, 18, 0] }, triangle: { x: -0.2, z: 3.72, y: 1.55, r: [0, 14, 0] }, woodblock: { x: 0.21, z: 4.25, y: 1.84, r: [18, 14, 0] }, castanets: { x: 0.42, z: 5.08, y: 2.43, r: [6, 14, 0] } } },
  port: { d: 14.3, az: 0, el: 27, w: 3.32, h: 3.92, tgt: [0, 0.5, 0], at: {
    timpani: { x: -1.35, z: -3.38, r: [0, 0, 0] }, bassdrum: { x: 0.21, z: -3.45, r: [0, -10, 0] }, tamtam: { x: 1.52, z: -3.51, r: [0, -22, 0] }, xylophone: { x: -1.07, z: 0.1, r: [0, 14, 0] }, snare: { x: 0.01, z: 0.06, r: [0, 10, 0] }, cymbals: { x: 0.6, z: 3.07, y: 1.96, r: [0, 10, 0] }, whip: { x: 1.11, z: 3.43, y: 2.14, r: [0, -14, 8] }, tambourine: { x: -0.66, z: 7.2, y: 3.49, r: [4, 18, 0] }, triangle: { x: -0.25, z: 6.51, y: 3.14, r: [0, 14, 0] }, woodblock: { x: 0.2, z: 7.55, y: 3.74, r: [18, 14, 0] }, castanets: { x: 0.45, z: 8.82, y: 4.55, r: [6, 14, 0] } } },
};
