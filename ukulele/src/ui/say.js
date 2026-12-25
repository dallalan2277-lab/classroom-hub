// 여러 화면이 함께 쓰는 문장
import { button, link } from './dom.js';

export const MIC_SAY = {
  denied: '마이크가 막혀 있어요. 주소창 왼쪽의 설정에서 마이크를 허용하고 다시 눌러 주세요.',
  none: '이 기기에서 마이크를 찾지 못했어요.',
  busy: '다른 앱이 마이크를 쓰고 있어요. 그 앱을 닫고 다시 눌러 주세요.',
  unsupported: '이 브라우저에서는 마이크를 쓸 수 없어요. 크롬이나 사파리로 열어 주세요.',
  fail: '마이크를 켜지 못했어요. 다시 눌러 주세요.',
  ended: '마이크가 꺼졌어요. 다시 켜 주세요.',
  silent: '마이크 소리가 들어오지 않아요. 다시 켜 주세요.',
};
export const MIC_NOTE = '마이크 소리는 이 기기 안에서만 듣고, 저장하거나 보내지 않아요.';

// 앱 안의 작은 브라우저(카카오톡·네이버 등)에서는 마이크가 막히기도 한다. 카카오톡은 바깥 브라우저로 바로 열고, 나머지는 주소를 복사해 준다
export function outside() {
  const ua = navigator.userAgent, here = location.href;
  if (/KAKAOTALK/i.test(ua)) return link('크롬·사파리로 열기', `kakaotalk://web/openExternal?url=${encodeURIComponent(here)}`, { ic: 'out', cls: 'main' });
  if (!/NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(ua)) return null;
  const b = button('주소 복사하기', { ic: 'out', cls: 'main', onclick: () => navigator.clipboard?.writeText(here).then(() => b.set('복사했어요. 크롬이나 사파리에 붙여 넣어요', 'check'), () => {}) });
  return b;
}
