// 레슨 차례. id와 label은 저장·제출에 쓰는 이름이라 바꾸지 않는다(화면 제목은 title만 고친다)
import files from 'virtual:lessons';
const all = files.flat().filter((l) => !l.check);
export const SESSIONS = [
  { no: 1, title: '박을 찾고, 묶고, 그 위에 리듬을 놓는다', q: '소리를 다 꺼도 남아 있는 것은 무엇일까요?', lessons: ['make-beats', 'tempo', 'bars', 'we-will-rock-you'] },
  { no: 2, title: '누가, 어디를 세게 치나', q: '원래 가벼운 박을 세게 치면 무슨 일이 생길까요?', lessons: ['sounds', 'backbeats', 'ear-missing', 'rock-and-house'] },
  { no: 3, title: '자리를 옮기면 느낌이 바뀐다', q: '제자리에 없는 소리가 왜 틀린 소리로 들리지 않을까요?', lessons: ['tempo-genre', 'ear-copy', 'syncopation-pop', 'playground'] },
];
export const CHECKS = Object.fromEntries(files.flat().filter((l) => l.check).map((l) => [l.check, l]));
const map = new Map(all.map((l) => [l.id, l])); let no = 0;
for (const s of SESSIONS) { s.lessons = s.lessons.filter((id) => map.has(id)); for (const id of s.lessons) Object.assign(map.get(id), { no: ++no, session: s.no }); }
for (const k in CHECKS) { map.set(CHECKS[k].id, CHECKS[k]); CHECKS[k].session = +k; }
export const LESSONS = SESSIONS.flatMap((s) => s.lessons.map((id) => map.get(id)));
export const byId = (id) => map.get(id);
export const MISSIONS = LESSONS.filter((l) => l.mission !== false).map((l) => l.id);
