// 악기 정보: 색·모양·자리·이름은 모든 화면이 여기 것만 쓴다
export const INST = {
  openHat: { id: 'openHat', name: '열린 하이햇', short: '열린 햇', say: '치이', color: '#7A3BD1', ink: '#6330B0', shape: 'tail', lane: .835, size: .055, wave: [44, 7], key: 'Q', role: '길게 울려 다음 박으로 넘겨 준다' },
  closedHat: { id: 'closedHat', name: '닫힌 하이햇', short: '닫힌 햇', say: '츠', color: '#0F74D6', ink: '#0B5AA8', shape: 'tick', lane: .70, size: .055, wave: [56, 10], key: 'A', role: '시간을 고르게 나누는 눈금' },
  clap: { id: 'clap', name: '박수', short: '박수', say: '짝', color: '#0B9B5E', ink: '#077046', shape: 'cluster', lane: .56, size: .064, wave: [38, 8], key: 'H', role: '스네어와 함께 강세를 더한다' },
  snare: { id: 'snare', name: '스네어', short: '스네어', say: '딱', color: '#F0A000', ink: '#855600', shape: 'burst', lane: .425, size: .078, wave: [30, 6.5], key: 'S', role: '강세로 대답한다' },
  kick: { id: 'kick', name: '킥', short: '킥', say: '쿵', color: '#E2332C', ink: '#B9231D', shape: 'disc', lane: .27, size: .088, wave: [13, 3.6], key: 'D', role: '낮고 무겁게 바닥을 잡는다' },
  stomp: { id: 'stomp', name: '발 구르기', short: '발', say: '쿵', color: '#E2332C', ink: '#B9231D', shape: 'disc', lane: .30, size: .10, wave: [11, 3.2], role: '바닥을 울리는 낮은 소리' },
  rim: { id: 'rim', name: '테 치기', short: '테', say: '탁', color: '#23262E', ink: '#23262E', shape: 'dot', lane: .885, size: .034, wave: [46, 9], role: '박을 짚는 마른 소리' },
};
export const ORDER = ['openHat', 'closedHat', 'clap', 'snare', 'kick'];      // 위에서 아래(높은 소리 → 낮은 소리). 공유 주소 형식의 순서이기도 함
export const EXTRA = {
  tomHigh: { name: '높은 탐', say: '통', color: '#0A93A8', ink: '#08707F', key: 'F' }, tomMid: { name: '중간 탐', say: '동', color: '#0A7FB5', ink: '#086189', key: 'V' },
  floorTom: { name: '플로어탐', say: '둥', color: '#3F51C9', ink: '#3443A8', key: 'C' }, crash: { name: '크래시 심벌', say: '챙', color: '#C48A00', ink: '#7D5800', key: 'G' }, pedalHat: { name: '발 하이햇', say: '칙', color: '#0F74D6', ink: '#0B5AA8', key: 'W' },
};
export const PULSE = '#23262E';
export const blank = (n = 16) => Object.fromEntries(ORDER.map((k) => [k, Array(n).fill(0)]));
// P({kick:[0,8], snare:[4,12]}) → 16칸 무늬. 값이 {4:2}처럼 오면 세기(1 보통 2 강세 3 여리게)
export function P(spec, n = 16) { const p = blank(n); for (const k in spec) { if (!p[k]) p[k] = Array(n).fill(0); if (Array.isArray(spec[k])) spec[k].forEach((i) => { if (i < n) p[k][i] = 1; }); else for (const i in spec[k]) p[k][+i] = spec[k][i]; } return p; }
export const copy = (p, n) => Object.fromEntries(Object.keys(p).map((k) => [k, Array.from({ length: n || p[k].length }, (_, i) => p[k][i] || 0)]));
export const same = (a, b, keys = ORDER) => keys.every((k) => Array.from({ length: Math.max(a[k]?.length || 0, b[k]?.length || 0) }, (_, i) => !!a[k]?.[i] === !!b[k]?.[i]).every(Boolean));
export const hits = (p, k) => (p[k] || []).flatMap((v, i) => (v ? [i] : []));
