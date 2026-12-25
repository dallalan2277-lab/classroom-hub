/* 시대마다 종이색 하나와 잉크 네 가지, 그리고 색판의 자리 [가운데 x, 바닥 y, 키] */
const K = ['drum', 'bass', 'chord', 'mel'];
const art = (id, m = {}) => Object.fromEntries(K.map((k) => [k, m[k] === null ? null : `img/${m[k] || id + '-' + k}.webp`]).filter((e) => e[1]));
export const LOOK = {
  y1896: { stock: '#C6CCC8', dark: '#23272B', ink: { drum: '#23272B', bass: '#23272B', chord: '#23272B', mel: '#23272B' }, art: {}, put: {} },
  p30: { stock: '#F2B52E', dark: '#2A1420', ink: { drum: '#1E6B63', bass: '#2A1420', chord: '#B8402A', mel: '#C4183C' }, art: art('p30'), put: { drum: [.7, .93, .74], bass: [.3, 1, .9], chord: [.82, 1.03, .66], mel: [.53, 1, .8] }, order: ['drum', 'bass', 'mel', 'chord'] },
  p36: { stock: '#79CDBB', dark: '#14213D', ink: { drum: '#E2562B', bass: '#14213D', chord: '#8A2C6B', mel: '#D21F3C' }, art: art('p36'), put: { drum: [.36, 1, .66], bass: [.78, .98, .82], chord: [.3, .72, .7], mel: [.55, 1.02, .8] }, order: ['chord', 'bass', 'drum', 'mel'] },
  p55: { stock: '#FF9A6B', dark: '#2B1040', ink: { drum: '#2B1040', bass: '#1F6F8B', chord: '#8C1D5A', mel: '#D7263D' }, art: art('p55'), put: { drum: [.3, 1, .8], bass: [.8, 1, .86], chord: [.3, .66, .62], mel: [.58, .98, .72] }, order: ['chord', 'mel', 'bass', 'drum'] },
  p80: { stock: '#BDB8EC', dark: '#231450', ink: { drum: '#231450', bass: '#D2307E', chord: '#1E7FC2', mel: '#E0452F' }, art: art('p80'), put: { drum: [.17, 1.02, .6], bass: [.84, 1.02, .6], chord: [.73, .56, .45], mel: [.4, .72, .62] }, order: ['chord', 'mel', 'drum', 'bass'] },
  p87: { stock: '#F3AFBE', dark: '#3A1230', ink: { drum: '#7A2A55', bass: '#3A1230', chord: '#345E9E', mel: '#A8213F' }, art: art('p87'), put: { drum: [.24, .56, .49], bass: [.82, .9, .64], chord: [.23, 1.02, .48], mel: [.55, 1.01, .82] }, order: ['drum', 'bass', 'chord', 'mel'] },
  p92: { stock: '#D9E34B', dark: '#1B1638', ink: { drum: '#1C49D6', bass: '#1B1638', chord: '#0E8F7E', mel: '#F0318A' }, art: art('p92'), put: { drum: [.33, 1, .74], bass: [.2, .82, .72], chord: [.72, 1.01, .74], mel: [.58, .74, .7] }, order: ['bass', 'mel', 'chord', 'drum'] },
  p08: { stock: '#FF9CCB', dark: '#3B0B4F', ink: { drum: '#3B0B4F', bass: '#1E62D0', chord: '#C81E6E', mel: '#E2401B' }, art: art('p08'), put: { drum: [.19, 1, .76], bass: [.8, 1, .8], chord: [.47, .8, .74], mel: [.58, 1.02, .8] }, order: ['chord', 'bass', 'drum', 'mel'] },
  p13: { stock: '#74BEFF', dark: '#101B4D', ink: { drum: '#101B4D', bass: '#C2187B', chord: '#0C8A72', mel: '#E3411F' }, art: art('p13'), put: { drum: [.28, 1, .78], bass: [.78, 1, .8], chord: [.36, .78, .7], mel: [.6, 1.02, .84] }, order: ['chord', 'bass', 'drum', 'mel'] },
  p22: { stock: '#CFE0D8', dark: '#1C2140', ink: { drum: '#2A4BD0', bass: '#1C2140', chord: '#1F9C7B', mel: '#E5432B' }, art: art('p22'), put: { drum: [.225, 1, .76], bass: [.74, 1.01, .5], chord: [.78, .8, .7], mel: [.45, .96, .82] }, order: ['chord', 'drum', 'bass', 'mel'] },
};
/* 그림이 없는 방(진짜 음반으로만 꾸린 곳)의 종이색 */
Object.assign(LOOK, { y1974: { stock: '#F58A2C', dark: '#2B1206', ink: { drum: '#2B1206', bass: '#2B1206', chord: '#2B1206', mel: '#7A1430' }, art: {}, put: {} }, y1975: { stock: '#B9C48A', dark: '#1F2A14', ink: { drum: '#1F2A14', bass: '#1F2A14', chord: '#1F2A14', mel: '#A3261E' }, art: {}, put: {} }, y2004: { stock: '#A9DDE6', dark: '#0E2A47', ink: { drum: '#0E2A47', bass: '#1E62D0', chord: '#0E2A47', mel: '#D6336C' }, art: {}, put: {} }, y2026: { stock: '#F4C6B4', dark: '#2A1233', ink: { drum: '#2A1233', bass: '#1F5FBF', chord: '#2A1233', mel: '#C4271F' }, art: {}, put: {} } });
/* 포스터 머리글: 그해의 간판장이가 쓴 듯한 글자 그림. 아직 말하면 안 되는 화면은 장면에 plain을 켜서 뗀다 */
for (const [id, src] of Object.entries({ p30: 'letA-p30', p36: 'letA-p36', p55: 'letA-p55', p80: 'letB-p80', p87: 'letB-p87', p92: 'letB-p92', p08: 'letB-p08', p13: 'letB-p13', p22: 'letB-p22' })) LOOK[id].title = { src: `img/${src}.webp`, x: .5, y: .035, w: .9, top: .17, fit: .84, ink: LOOK[id].dark };
/* 1896년 방의 장면 그림. 들리는 사람을 맞힌 뒤에만 건다 */
const room96 = (src, cap) => ({ ...LOOK.y1896, title: { src: 'img/letB-y1896.webp', x: .5, y: .035, w: .9, top: .17, ink: LOOK.y1896.dark }, prints: [{ src: `img/${src}.webp`, x: .5, y: 1, h: .76, ink: LOOK.y1896.dark }], cap });
LOOK.y1896a = room96('scene-singers', '그날 녹음한 세 사람을 상상해 그린 그림'); LOOK.y1896b = room96('scene-fletcher', '녹음한 연구자 플레처를 상상해 그린 그림');
/* 연주자를 다른 시대에서 데려온 판: 그 연주자의 색판·잉크·자리도 함께 데려온다 */
/* 1896년의 짐작 장면: 바이올린 자리에 노래하는 사람을 세운다 */
LOOK.y1896v = { ...LOOK.p30, title: null, art: { ...LOOK.p30.art, mel: 'img/p30x-voice.webp' } };
export function lookFor(look, keys) { const L = LOOK[look] || null; if (!L || !keys) return L; const from = K.filter((k) => Array.isArray(keys[k]) && LOOK[keys[k][0]]?.art[k]); if (!from.length) return L; const o = { ...L, ink: { ...L.ink }, art: { ...L.art }, put: { ...L.put } }; for (const k of from) { const M = LOOK[keys[k][0]]; o.ink[k] = M.ink[k]; o.art[k] = M.art[k]; o.put[k] = M.put[k]; } return o; }
/* 아직 안 찍힌 빈 종이: 귀로 가리기와 그림 없는 장면에서 쓴다 */
export const BLANK = { stock: '#E6EBEE', dark: '#1C2140', ink: { drum: '#1C2140', bass: '#1C2140', chord: '#1C2140', mel: '#1C2140' }, art: {}, put: {} };
/* 줄자가 들르는 곳 */
export const STOPS = [{ y: 1896, id: null, n: '판이 없습니다. 왜일까요?', m: 'cylinder', mn: '녹음한 기계: 원통 축음기' }, { y: 1930, id: 'p30', n: '유행가', m: 'sp', mn: '듣던 기계: 유성기' }, { y: 1936, id: 'p36', n: '재즈송', m: 'sp', mn: '듣던 기계: 유성기' }, { y: 1955, id: 'p55', n: '맘보', m: 'sp', mn: '듣던 기계: 유성기' }, { y: 1980, id: 'p80', n: '전자음 가요', m: 'lp', mn: '듣던 기계: 전축(LP)' }, { y: 1987, id: 'p87', n: '발라드', m: 'tape', mn: '듣던 기계: 카세트' }, { y: 1992, id: 'p92', n: '랩 댄스', m: 'cd', mn: '막 퍼지던 기계: CD 플레이어' }, { y: 2008, id: 'p08', n: '후크송', m: 'mp3', mn: '듣던 기계: MP3 플레이어' }, { y: 2013, id: 'p13', n: '공연장 댄스', m: 'phone13', mn: '듣던 기계: 스마트폰' }, { y: 2023, id: 'p22', n: '클럽 리듬', m: 'phone', mn: '듣던 기계: 스마트폰' }];
