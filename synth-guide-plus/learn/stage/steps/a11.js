// 2차시 4단계 '들려주고 설명하기': 1 처음부터 끝까지 듣고 고치기 → 2 제목과 까닭을 쓰고 보내기(점수 없음)
import { pcm16Wave } from '../../../audio/output.js';
import { ROLES, TEXT, josa, pieceText, roleOf, soundOf } from '../../piece.js';
import { studio } from '../studio.js';
import { el, put, words } from '../parts.js';

export default kit => {
  const { sound } = kit, S = studio(kit), now = () => S.piece(), did = () => kit.A.did, sent = () => kit.port.view().sending?.state;
  // 끝까지 들었을 때만 '들어 봤음'으로 적는다.
  async function listen() { if (await kit.hear('song', null, { song: S.whole })) { if (!now().heard) S.edit(piece => { piece.heard = true; }); kit.sync(); } }
  const song = extra => S.toggle('처음부터 듣기', 'song', S.whole, { tap: () => { if (kit.refOn('song')) sound.stop(); else listen(); }, ...extra });

  let why = null, pickBest = null;                 // 까닭을 쓰는 칸, 설명할 소리를 고르는 칸
  function form() {
    const n = el('form', 'ls-line ls-tell-form'), out = el('p', 'ls-line-out'); n.onsubmit = e => e.preventDefault();
    const show = () => { put(reason.firstChild, asking()); out.textContent = pieceText(now(), S.kept()) || '소리를 고르고 까닭을 쓰면 여기에 문장이 나와요.'; kit.sync(); };
    const line = (key, label, hint) => {
      const row = el('label', 'ls-line-how', '<b></b><input type="text" autocomplete="off">'), box = row.lastChild;
      row.firstChild.textContent = label; box.maxLength = TEXT[key]; box.placeholder = hint; box.value = now()[key]; box.oninput = () => { S.edit(piece => { piece[key] = box.value; }); show(); };
      return row;
    };
    const asking = () => { const role = roleOf(now().best); return role ? `왜 ${josa(role.name, ['을', '를'])} ‘${soundOf(now(), role.id, S.kept()).name}’에 맡겼나요?` : '왜 그 소리에 맡겼나요?'; };
    const reason = line('why', asking(), '예(화재 경보): 높고 큰 소리가 되풀이돼서 위험을 바로 알려 줘요'); why = reason.lastChild;
    pickBest = S.choose({
      title: '어느 소리를 설명할까요?', value: () => now().best, list: ROLES.map(role => ({ value: role.id, label: `${role.name} · ${soundOf(now(), role.id, S.kept()).name}` })), pick: value => { S.edit(piece => { piece.best = value; }); show(); }
    });
    n.append(line('title', '음악 제목', '예: 비 오는 날의 우주선'), pickBest, reason, out);
    show(); return n;
  }
  function send() {
    if (now().best && now().why.trim() || did().asked) return kit.port.submit();
    did().asked = true;
    const wrote = !!now().why.trim();
    kit.ask(wrote ? '어느 소리를 설명하는지 아직 안 골랐어요.' : '까닭을 아직 안 썼어요.', wrote ? '고르러 가기' : '쓰러 가기', () => (wrote ? pickBest?.querySelector('input') : why)?.focus(), () => kit.port.submit(), '그대로 보내기');
  }
  // 만든 음악을 WAV 파일로. 기기마다 몇 초 걸린다. 다른 장면으로 가거나 화면을 벗어나면 그만둔다.
  // 다 만든 파일은 들고 있다가, 저절로 받아지지 않는 기기(아이패드 등)에서 한 번 더 누르면 바로 내려받는다.
  let making = false, file = null;
  const mark = () => JSON.stringify([S.whole().parts, S.whole().plan]);
  function give() {
    const link = document.createElement('a'); link.href = file.url; link.download = (now().title.replace(/[\\/:*?"<>|]/g, ' ').trim() || '내 음악') + '.wav'; link.click();
    kit.note('ok', `‘${link.download}’ 파일을 만들었어요. 내려받은 파일에 없으면 단추를 한 번 더 눌러 보세요.`);
  }
  async function keep() {
    if (making) return; if (file?.mark === mark()) return give();
    making = true; sound.stop(); kit.note('info', '파일을 만들고 있어요. 잠깐만 기다려 주세요.');
    const token = sound.token, at = kit.A, step = at.step, what = mark(), here = () => kit.A === at && at.step === step; let done = null;
    try { if (await sound.wake()) done = await sound.band.mixdown(S.whole, () => sound.token === token); } catch (error) { console.error(error); }
    making = false;
    if (!done) { if (!here()) return; if (sound.token === token) kit.note('no', '파일을 만들지 못했어요. 한 번 더 눌러 보세요.'); else kit.note('info', '파일 만들기를 멈췄어요. 다시 눌러 보세요.'); return; }
    if (file) URL.revokeObjectURL(file.url);
    file = { mark: what, url: URL.createObjectURL(new Blob([pcm16Wave([done.x], done.x.length, done.rate)], { type: 'audio/wav' })) }; give();
  }

  const scenes = [{
    wide: true, layout: 'ask four', title: '처음부터 끝까지 들어 보세요', guide: '34초쯤 걸려요. 박이 또렷한가요? 가락이 묻히지 않나요? 달라지는 곳이 있나요? 고치고 싶은 곳이 있으면 언제든 돌아가서 고쳐요.',
    sr: '위에서부터 리듬, 낮은 소리, 가락, 배경이 여덟 토막에 걸쳐 그려져 있고, 세로 선이 지금 울리는 자리를 지나가요.', tags: S.names, intro: () => S.warm(S.whole),
    deck: () => [words('')], lcd: () => kit.refOn('song') ? '처음부터 끝까지 귀 기울여 들어 보세요' : now().heard ? '짝에게 들려주고 물어보세요. 어느 소리가 뒤를 채우나요?' : '음악을 켜 보세요',
    keys: () => [song({ need: () => !now().heard && !kit.refOn('song') }), ...[['소리 고치기', 'a09', 0], ['가락 고치기', 'a10', 0], ['짜임 고치기', 'a10', 2]].map(([label, id, at]) => ({ label, icon: 'undo', soft: true, tap: () => kit.jump(id, at) }))],
    made: () => now().heard, todo: () => now().heard ? '' : kit.refOn('song') ? '끝까지 듣고 있어요' : '처음부터 듣기', light: S.flow(S.whole)
  }, {
    wide: true, layout: 'ask', title: '내 음악을 소개해 보세요', guide: '제목을 붙이고, 소리 하나를 골라 그 일을 맡긴 까닭을 써 보세요. 점수는 없어요.', board: form,
    deck: () => [words('')], lcd: () => kit.port.view().sending?.text ?? '선생님께는 고른 소리 이름과 가락, 짜임, 쓴 글이 가요. 음악 파일은 가지 않아요',
    keys: () => [song(), { label: '음악 파일로 저장하기', icon: 'beat', tap: keep }],
    todo: () => sent() === 'busy' ? '보내고 있어요' : '', next: () => sent() === 'done' ? { label: '자유 연주로', run: kit.finish } : { label: sent() === 'fail' ? '다시 보내기' : '선생님께 보내기', run: send },
    light: (view, snd) => ({ back: S.L.back('moon', snd, .5) })
  }];
  return { color: 'moon', scenes, dials: {}, grips: {}, stay: () => !S.save().submitted2, stock: () => [] };
};
