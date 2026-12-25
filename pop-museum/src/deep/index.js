/* 차시마다 한 파일. 방 id를 열쇠로 */
import { D1 } from './d1.js';
import { D2 } from './d2.js';
import { D3 } from './d3.js';
import { D4 } from './d4.js';
import { D5 } from './d5.js';
export const DEEP = { ...D1, ...D2, ...D3, ...D4, ...D5 };
