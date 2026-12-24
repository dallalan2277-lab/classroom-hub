// 자유 연주의 「짐작하고 설명 보기」. 켜 두면 새 소리를 고를 때 설명을 읽기 전에 어느 부분이 한 일인지 먼저 짐작해 본다.
// 안 해도 되는 활동이라 처음에는 꺼져 있고, 점수도 선생님께 보내는 것도 없다. 켜고 끈 것만 이 기기에 남는다.
import { josa } from '../learn/piece.js';

const PARTS = ['발진기', '필터', '엔벨로프', 'LFO'];

// sound() = 지금 소리(part 가장 크게 일한 부분, also 함께 일한 부분), listen() = 한 번 듣기, allowed() = 지금 눌러도 되는가
export function createGuess({ $, sound, isOn, turn, listen, allowed }) {
  const told = new Set(), box = $('sound-guess'), said = $('guess-said'), sw = $('guess-switch');
  let asking = false;
  const main = one => PARTS.filter(part => one.part.split(' + ').includes(part));
  function paint() {
    sw.checked = isOn(); box.hidden = !asking; $('sound-detail').hidden = asking;
    if (asking) said.hidden = true;
  }
  function tell(text) {
    told.add(sound().id); asking = false; said.textContent = text; paint(); said.hidden = !text;
    $('sound-how-title').focus({ preventScroll: true });
  }
  function answer(part) {
    const one = sound(), parts = main(one), both = parts.map((name, i) => i < parts.length - 1 ? josa(name, ['과', '와']) + ' ' : name).join('');
    tell(parts.includes(part)
      ? parts.length > 1 ? `맞아요. ${josa(both, ['이', '가'])} 함께 한 일이에요.` : `맞아요. ${josa(part, ['이', '가'])} 가장 크게 일했어요.`
      : one.also?.includes(part) ? `${part}도 함께 일했어요. 그래도 가장 크게 일한 부분은 ${josa(both, ['이에요', '예요'])}.`
        : `이 소리에서 가장 크게 일한 부분은 ${josa(both, ['이에요', '예요'])}. 설명을 읽고 다시 들어 보세요.`);
  }
  for (const n of box.querySelectorAll('[data-part]')) n.addEventListener('click', () => { if (allowed()) answer(n.dataset.part); });
  $('guess-listen').addEventListener('click', () => { if (allowed()) listen(); });
  $('guess-skip').addEventListener('click', () => { if (allowed()) tell(''); });
  sw.addEventListener('change', () => {
    if (!allowed()) { sw.checked = isOn(); return; }
    turn(sw.checked); told.add(sound().id);                 // 지금 소리는 이미 설명을 보았다. 다음에 고르는 소리부터 묻는다.
    asking = false; paint(); said.textContent = sw.checked ? '다음에 고르는 소리부터 먼저 짐작해 봐요.' : ''; said.hidden = !sw.checked;
  });
  return {
    // 소리를 새로 골랐다. mine = 손잡이로 바꾼 소리(묻지 않는다)
    chosen(mine) {
      if (mine) told.add(sound().id);                        // 바꾼 소리의 설명에 본디 소리의 답이 나온다
      asking = isOn() && !mine && !told.has(sound().id); said.hidden = true; paint();
    },
    paint,
    reset() { told.clear(); told.add(sound().id); asking = false; said.hidden = true; paint(); }
  };
}
