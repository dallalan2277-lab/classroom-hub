import { normalize } from '../audio/parameters.js';
import { K } from '../learn/curriculum.js';

const tasks = [
  '가락을 틀어요. 필터의 차단 주파수를 맨 아래 가까이 내렸다가 천천히 올려 보세요.',
  '소리를 하나 골라요. ‘이 소리는 이렇게 만들었어요’를 읽고 ‘해 보기’에서 손잡이를 바꿔 보세요.',
  '만들고 싶은 소리를 하나 정하세요. 발진기, 필터, 엔벨로프, LFO 가운데 두 곳에서 손잡이를 하나씩 바꿔 만들고 녹음해 보세요.'
];
const keptTask = '소리 고르기에서 내가 만든 소리를 골라 들어 보세요. 그다음 ‘해 보기’로 한 가지만 바꿔 보세요.';

// Modulation depth belongs to its source even when the slider is also on the destination panel.
function controlPart(id) {
  if (id.startsWith('lfo_') || id.includes('_lfo_')) return 'LFO';
  if (id.includes('envelope_')) return '엔벨로프';
  if (id.startsWith('oscillator_') || id === K.glide) return '발진기';
  if (id.startsWith('filter_')) return '필터';
}

export function makeGuide({ read, allow, save, hasKept, melodyPlaying, focusFilter, focusSound }) {
  const root = document.getElementById('play-guide');
  const get = id => document.getElementById('guide-' + id);
  const task = get('task'), open = get('open'), reopen = get('reopen'), firstAction = get('filter');
  const listen = document.getElementById('listen-once');
  let filterDown = false, heardKept = false, tryParam;
  // 처음 소리와 달라진 부분의 수. 새로 고쳐도 남도록 지금 값에서 센다.
  const partCount = () => {
    const { values, baseline } = read();
    return new Set(Object.keys(values).filter(id => Math.abs(values[id] - baseline[id]) > 1e-6).map(controlPart).filter(Boolean)).size;
  };

  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--play-guide-height', root.offsetHeight + 'px');
  }).observe(root);

  function render() {
    const { guideStep, guideClosed } = read();
    const collapsed = guideClosed || guideStep >= tasks.length;
    root.hidden = false;
    open.hidden = collapsed;
    reopen.hidden = !collapsed;
    firstAction.hidden = guideStep !== 0;
    if (collapsed) return;
    let text = tasks[guideStep];
    if (guideStep === 0) {
      firstAction.textContent = hasKept() ? '소리 고르기' : melodyPlaying() ? '필터로 가기' : '가락 틀고 필터로 가기';
      if (hasKept()) text = keptTask;
      else if (filterDown) text = '이제 차단 주파수를 천천히 올려 보세요.';
    }
    if (guideStep === 2 && partCount() >= 2) text = '두 부분을 바꿨어요. 그 소리로 연주하고 녹음해 보세요.';
    if (task.textContent !== text) task.textContent = text;
  }
  function resetSound() {
    filterDown = false;
    heardKept = false;
    tryParam = null;
    render();
  }
  function advance() {
    read().guideStep++;
    resetSound();
    save();
  }
  get('skip').addEventListener('click', () => {
    if (!allow()) return;
    advance();
    if (open.hidden) listen.focus({ preventScroll: true });
  });
  get('close').addEventListener('click', () => {
    if (!allow()) return;
    read().guideClosed = true;
    render();
    save();
    listen.focus({ preventScroll: true });
  });
  reopen.addEventListener('click', () => {
    if (!allow()) return;
    const state = read();
    state.guideClosed = false;
    if (state.guideStep >= tasks.length) state.guideStep = 0;
    render();
    save();
    (firstAction.hidden ? get('skip') : firstAction).focus({ preventScroll: true });
  });
  firstAction.addEventListener('click', () => {
    if (!allow()) return;
    if (hasKept()) focusSound();
    else focusFilter();
  });

  return {
    render, resetSound,
    heardKept() { heardKept = true; },
    tryControl(id) { tryParam = id; },
    adjusted(id, before, after, hand) {
      const { guideStep, guideClosed } = read();
      if (guideClosed || Math.abs(before - after) < 1e-6) return;
      if (guideStep === 0) {
        if (hasKept()) {
          if (heardKept && hand && tryParam === id) advance();
        } else if (melodyPlaying() && id === K.cut) {
          if (filterDown && after > before && normalize(id, after) >= .49) advance();
          else if (!filterDown && after < before && normalize(id, after) <= .24) {
            filterDown = true;
            render();
          }
        }
      }
      if (guideStep === 1 && hand && tryParam === id) advance();
      if (guideStep === 2) render();
    },
    recorded() {
      if (read().guideStep === 2 && !read().guideClosed && partCount() >= 2) advance();
    }
  };
}

