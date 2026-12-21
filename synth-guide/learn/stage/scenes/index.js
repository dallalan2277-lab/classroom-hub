// 장면 찾기: 단계에 맞는 맞춤 장면(./a01.js … ./a07.js, ./recipe.js)이 있으면 그것, 없으면 기본 장면(generic).
// 맞춤 장면 파일은 아직 없을 수 있으므로 한꺼번에 불러 보고 성공한 것만 표에 넣는다.

import { create as generic } from './generic.js';

const NAMES = ['a01', 'a02', 'a03', 'a04', 'a05', 'a06', 'a07', 'recipe'];
const table = {};

const settled = await Promise.allSettled(NAMES.map(name => import('./' + name + '.js')));
settled.forEach((result, index) => {
  const name = NAMES[index];
  if (result.status === 'fulfilled') {
    if (typeof result.value.create === 'function') table[name] = result.value.create;
    else console.error('[scenes] ' + name + '.js 에 create(ctx)가 없어 기본 장면을 써요.');
    return;
  }
  // 파일이 없는 것(가져오기 실패)은 조용히 넘기고, 파일은 있는데 깨진 것(문법 · 실행 오류)은 알린다.
  const reason = result.reason;
  const missing = reason instanceof TypeError && /import|module|fetch|load/i.test(String(reason.message));
  if (!missing) console.error('[scenes] ' + name + '.js 를 불러오지 못해 기본 장면을 써요.', reason);
});

// 단계 → create(ctx) 함수. recipe.js 하나가 r1~r4를 맡는다.
export function sceneFor(step) {
  const key = step?.kind === 'recipe' ? 'recipe' : step?.id;
  return table[key] ?? generic;
}

export { generic };
