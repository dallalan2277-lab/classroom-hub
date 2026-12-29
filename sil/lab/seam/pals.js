// 두 방법의 색. 가: baroque의 옥색 벽 그대로. 나: 어둠은 어둠대로 두고 실만 옥색
import { PAL } from './b/pal.js'; import { hex } from './b/loom.js';
export const JADE = [.38, .93, .80], IVORY = [1, .93, .80]; // 어둠 속에서 보이는 옥색 실, 물들기 전의 실
export const DARK = hex('#0b0a0a');
const night = { wall: '#0b0a0a', ink: '#fbf2e0', soft: '#cfe6de', a: '#f6e2b8', on: '#2a1a0c', col: Object.fromEntries(Object.entries({ wall: '#0b0a0a', top: '#74ecd2', bass: '#ffc857', hot: '#ff5a36', live: '#eafff9', shade: '#000000' }).map(([k, v]) => [k, hex(v)])) };
// wT: 잡는 실의 굵기, wB: 베이스, web·webA: 천의 바탕과 올의 진하기
export const WAY = {
  wall: { name: '가', wet: true, pal: PAL.air, wT: .058, wB: .066, web0: 1, webA: 1 },
  yarn: { name: '나', wet: false, pal: night, wT: .040, wB: .048, web0: .55, webA: 1 } };
