import { P } from '../inst.js';
const BASE = P({ kick: [0, 8], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14] }), BPM = 96;
export default {
  id: 'make-beats', label: '첫 번째 비트 만들기', title: '박과 비트', minutes: 7,
  goal: '고르게 뛰는 박과 그 위의 무늬를 가려내요', motif: { p: { kick: [0, 8], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14] } },
  tip: '<b>7분.</b> 첫 장면은 화면을 보지 않고 고개나 발로 먼저 박을 찾게 해 주세요. “지금 조용한데 다음 ‘쿵’이 언제 나올지 어떻게 알았죠?”가 이 레슨의 핵심 물음이에요. 일상에서는 “한 박자 쉬고”처럼 박과 박자를 섞어 쓰지만, 이 단원에서는 세는 하나하나를 박, 묶는 틀을 박자로 나눠 써요.',
  scenes: [
    { id: 'find', name: '박 찾기', enter(c) {
      c.stage.ring(); c.stage.pattern(BASE); c.transport({ bpm: BPM, get: () => ({ pattern: BASE }) });
      c.say('고르게 뛰는 것을 찾아 북을 두드려요', '‘듣기’를 누르고 고개를 까딱여 보세요. 일정하게 뛰는 게 느껴지면, 그때마다 북을 두드려요.');
      const g = c.goals([['tap', '듣기를 누르고, 북을 여덟 번 고르게 두드려요']]), line = c.add(c.p('', 'big')), help = c.btn('공을 보며 두드리기', (b) => { helped = true; c.stage.ball({ group: 4 }); b.remove(); all += T.list.length; T.clear(); line.textContent = '공이 떨어질 때마다 북을 두드려요.'; }); let all = 0, helped = false; const WAY = [[.5, '한 박을 둘로 나눠서'], [1, '큰 나사 네 개에 하나씩'], [2, '두 박에 한 번씩'], [4, '한 마디에 한 번씩']];
      const T = c.tap({ sound: 'rim', onTap(i, T) {
        if (g.has('tap')) return; if (!c.audio.playing) { c.toast('먼저 듣기를 눌러 비트를 틀어요'); return; }
        const s = T.steady(), n = T.list.length, k = s ? s.gap / (60 / BPM) : 0, fit = s && s.wobble <= .2 && WAY.find(([v]) => Math.abs(k / v - 1) < .15); g.text('tap', `북을 여덟 번 고르게 두드려요 ${Math.min(8, n)}/8`); if (n < 8) return;
        if (!fit && all + n < 40) { line.textContent = s && s.wobble <= .2 ? '고르게 두드렸어요. 이번에는 낮은 ‘쿵’과 센 ‘딱’이 나는 때에 맞춰 보세요.' : '간격이 조금 들쭉날쭉해요. 낮은 ‘쿵’과 센 ‘딱’에 맞춰 보세요.'; if (!help.isConnected && !helped) c.add(help); return; }
        line.textContent = ''; c.stage.ball({ group: 4 }); help.remove();
        c.say('내가 두드린 것은 박, 드럼이 친 것은 비트', fit ? `검은 가루가 여러분이 두드린 자리예요. ${fit[1]} 고르게 놓였죠? 이렇게 일정하게 뛰는 맥박이 [[박]]이에요.` : '검은 가루가 여러분이 두드린 자리예요. 공이 떨어지는 때와 견주어 보세요. 공처럼 일정하게 뛰는 맥박이 [[박]]이에요.', '색 가루처럼 박 위에 놓여 되풀이되는 무늬를 [[비트]]라고 해요.'); g.ok('tap'); } });
      c.onplay = () => { if (!g.has('tap')) { all += T.list.length; T.clear(); } };
    } },
    { id: 'silent', name: '소리를 다 끄면', enter(c) {
      const off = {}, inst = ['closedHat', 'snare', 'kick']; c.stage.ring(); c.stage.pattern(BASE); c.stage.ball({ group: 4 }); c.transport({ bpm: BPM, get: () => ({ pattern: BASE, getMuted: () => off }) });
      c.say('소리를 하나씩 꺼 보세요', '세 소리를 차례로 끄면 무엇이 사라지고 무엇이 남을까요? 공을 눈으로 따라가세요.');
      const g = c.goals([['off', '듣기를 누르고 세 소리를 모두 꺼요'], ['back', '조용한 동안에도 공에 맞춰 북을 네 번 두드려요'], ['q', '물음에 답해요']]);
      const vs = c.add(c.voices(inst, { change(k, v) { off[k] = !v; look(); } }));
      const look = () => { c.stage.pattern(BASE, { only: inst.filter((k) => !off[k]), ghost: null }); if (inst.every((k) => off[k]) && c.audio.playing && g.ok('off')) { n = 0; c.text('아무 소리도 나지 않아요. 그래도 공은 같은 간격으로 떨어져요. 공에 맞춰 북을 두드려 보세요.'); } };
      c.onplay = look; let n = 0; c.tap({ sound: 'rim', onTap() { if (!g.has('off') || g.has('back') || !c.audio.playing) return; if (!inst.every((k) => off[k])) { c.toast('세 소리를 모두 끄고 두드려요'); return; } if (++n < 4) { g.text('back', `조용한 동안에도 공에 맞춰 두드려요 ${n}/4`); return; } g.ok('back'); inst.forEach((k) => { off[k] = false; vs.set(k, true); }); look(); c.text('드럼이 돌아왔어요. 기다렸다가 제자리에서 다시 만났죠?'); c.add(q); } });
      const q = c.ask({ id: 'm1', concept: '박', q: '소리가 하나도 없던 동안, 박은 어떻게 됐을까요?', options: [
        { t: '소리와 함께 멈췄다', why: '멈췄다면 드럼이 아무 때나 돌아왔을 거예요. 조용한 마디에 박 소리만 넣어 들려줄게요.', act: () => replay() }, { t: '점점 느려졌다', why: '느려졌다면 드럼이 늦게 돌아왔을 거예요. 조용한 마디에 박 소리만 넣어 들려줄게요.', act: () => replay() }, { t: '같은 간격으로 계속 갔다', ok: true, why: '소리가 없어도 박은 계속 가요. 그래서 여럿이 연주해도 다시 만날 수 있어요.' } ], done: () => g.ok('q') });
      const replay = async () => { const two = P({ kick: [0, 8, 32, 40], snare: [4, 12, 36, 44], closedHat: [0, 2, 4, 6, 8, 10, 12, 14, 32, 34, 36, 38, 40, 42, 44, 46] }, 48); await c.play({ pattern: two, steps: 48, bpm: BPM, pulse: true, loops: 1 }); };
    } },
    { id: 'unroll', name: '원을 펴면', enter(c) {
      c.stage.ring(); c.stage.pattern(BASE); c.stage.ball({ group: 4 }); c.transport({ bpm: BPM, get: () => ({ pattern: BASE }) });
      c.say('둥근 북을 줄로 펴 보세요', '소리를 틀어 놓고 막대를 오른쪽 끝까지 밀어요. 가루의 순서가 바뀌는지 잘 보세요.');
      const g = c.goals([['pull', '막대를 끝까지 밀어 북을 펴요'], ['q', '물음에 답해요']]); let top = 0;
      c.add(c.slider({ label: '펴기', min: 0, max: 100, value: 0, format: (v) => (v < 3 ? '둥근 북' : v > 97 ? '칸 판' : ''), ends: ['둥글게', '줄로'], input: (v) => { c.stage.morph(v / 100, true); top = Math.max(top, v); if (top > 96 && g.ok('pull')) { c.text('같은 비트예요. 한 바퀴를 똑같이 나눈 열여섯 칸이 한 줄로 놓였어요. 왼쪽에서 오른쪽으로 읽어요.'); c.add(q); } } }));
      const q = c.ask({ id: 'loop', concept: '비트', q: '맨 오른쪽 칸을 지나면 다음에는 어느 칸으로 갈까요?', options: [
        { t: '거기서 끝난다', why: '소리를 틀고 다시 보세요. 막대가 끝에 닿은 다음 어디로 가나요?' }, { t: '맨 왼쪽 첫 칸으로 돌아간다', ok: true, why: '줄로 보여도 원이에요. 끝나면 처음으로 돌아가 되풀이해요. 그래서 드럼 비트는 한 마디만 만들어도 계속 연주할 수 있어요.' }, { t: '오른쪽에서 왼쪽으로 되돌아온다', why: '북을 다시 둥글게 말아 보세요. 바늘이 거꾸로 도나요?' } ], done: () => g.ok('q') });
    } },
    { id: 'change', name: '무늬 바꾸기', enter(c) {
      c.stage.ring(); const g = c.goals([['edit', '칸을 눌러 세 곳을 바꿔요'], ['hear', '바꾼 비트를 두 바퀴 들어요'], ['q', '물음에 답해요']]);
      c.say('칸을 눌러 무늬를 바꿔 보세요', '칸을 누르면 소리가 들어오고, 다시 누르면 빠져요. 손가락으로 쓱 문질러도 돼요. 틀린 비트는 없어요.');
      const spots = new Set(); let bars = 0; c.grid({ lanes: ['closedHat', 'snare', 'kick'], pattern: c.mem('mine', BASE), onChange(k, i) { c.keep('mine', c.g.pattern); if (k) spots.add(k + i); bars = 0; if (spots.size < 3) g.text('edit', `칸을 눌러 세 곳을 바꿔요 ${spots.size}/3`); else g.ok('edit'); } }); c.onplay = () => { bars = 0; };
      c.stage.pattern(c.g.pattern); c.stage.ball({ group: 4 }); c.transport({ bpm: { value: BPM, min: 70, max: 140 }, pulse: false });
      c.add(c.row(c.btn('처음 비트로', () => { c.g.set(BASE); c.stage.pattern(c.g.pattern); c.keep('mine', BASE); })));
      c.onbeat = (ev) => { if (ev.step === 0 && g.has('edit') && !g.has('hear') && ++bars > 2 && g.ok('hear')) c.add(q); };
      const q = c.ask({ id: 'same', concept: '박', q: '빠르기를 그대로 두고 드럼 무늬만 바꿀 때, 달라지지 않는 것은 무엇일까요?', options: [
        { t: '박이 뛰는 간격', ok: true, why: '무늬는 바뀌었지만 박은 그대로예요. 아래의 ‘박 소리’를 켜서 확인해 보세요.' }, { t: '드럼이 치는 무늬', why: '무늬는 칸을 누를 때마다 바뀌었어요. 공이 떨어지는 간격은 어땠나요?' }, { t: '달라지지 않는 것은 없다', why: '아래의 ‘박 소리’를 켜고 들어 보세요. 칸을 바꿔도 똑같이 들리는 소리가 있어요.' } ], done: () => g.ok('q') });
    } },
  ],
};
