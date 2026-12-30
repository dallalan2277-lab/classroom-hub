// baroque/src/pal.js을 옮겨 왔어요(커밋 4c05e02의 것). [S3] 표시가 붙은 곳만 달라요.
// 곡마다 물들인 벽 하나. col은 실 조각의 색(이름은 우리 옛 물감에서 빌렸어요: 꼭두서니·옥색·자주·쪽·연지·치자·쑥·재·소색)
import { hex } from './loom.js';
const P = (wall, ink, soft, a, on, col) => ({ wall, ink, soft, a, on, col: { wall: hex(wall), ...Object.fromEntries(Object.entries(col).map(([k, v]) => [k, hex(v)])) } });
export const PAL = {
  open: P('#c23119', '#fff8ea', '#ffd9c4', '#ffd84a', '#5a1006', { top: '#fff8ea', bass: '#ffd84a', hot: '#5a0f22', shade: '#6d1306' }),
  air: P('#086b63', '#f7fff6', '#bfe6dc', '#ffc857', '#06302d', { top: '#f7fff6', bass: '#ffc857', hot: '#ff5a36', live: '#ffffff', shade: '#02332f' }),
  dido: P('#6b1d44', '#ffeeea', '#eab9c4', '#ff9f80', '#3a0a22', { top: '#ffeeea', bass: '#ff9f80', hot: '#ffe14d', live: '#ffffff', shade: '#2b0519' }),
  canon: P('#1b4fa8', '#fffbe8', '#c6d7f5', '#ffd23f', '#0c2350', { top: '#fffbe8', bass: '#ffd23f', hot: '#ff4d3d', two: '#ff9d8a', three: '#8fe3d4', shade: '#08224f' }),
  mine: P('#f6a5b4', '#2a1238', '#5b3a63', '#2a1238', '#ffe3e8', { top: '#fffaf2', bass: '#2a1238', hot: '#d3121f', one: '#b5123a', two: '#1c4fb0', three: '#07694f', dull: '#c97a90', shade: '#a14a63' }),
  fugue: P('#f1b512', '#1d1a2b', '#4a3c1a', '#b8200e', '#fff6df', { top: '#1d1a2b', bass: '#1d1a2b', sub: '#c7220f', hot: '#c7220f', shade: '#9a6d00' }),
  spring: P('#a9cc3f', '#142a12', '#33501f', '#b0105a', '#fff0f6', { top: '#1d4a22', mid: '#2f6b2a', live: '#c20f62', bass: '#142a12', hot: '#c20f62', shade: '#5f7f14' }),
  blank: P('#d6d8d4', '#23262e', '#4b5058', '#23262e', '#f4f5f2', { top: '#23262e', bass: '#23262e', hot: '#c7220f', sub: '#c7220f', live: '#23262e', shade: '#8b8f8b' }),
  class: P('#f1ebdc', '#1b2233', '#4a4f5c', '#1b4fa8', '#ffffff', { top: '#1b4fa8', bass: '#1b2233', hot: '#c7220f', shade: '#b3a88c', line: '#1b2233' })
};
