// 공개용(우쿨랩)에만 쓰는 작은 글. 수업용에는 들어가지 않는다(build.cjs의 inClassroom)
import { h } from './dom.js';
export const infoLink = () => h('a', { class: 'info-link', href: '/info/' }, '이용 안내와 개인정보');
