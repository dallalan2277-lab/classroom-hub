// 실제 우쿨렐레 녹음(CC0)의 목록. 줄·프렛마다 따로 녹음한 것이라 같은 음도 줄마다 소리가 다르다. 출처는 ../../rec/CREDITS.md
// 소리는 ukulele/rec/의 보통 mp3 파일이다. 스크립트 안에 글자로 바꿔 넣지 않는다(Windows Defender가 악성 스크립트로 잘못 알고 지운 적이 있다).
// cents = 녹음이 바른 음에서 어긋난 정도(틀 때 되돌린다), gain = 소리 크기 맞춤
export const RECORDINGS = {
  notes: [
    { si: 0, midi: 67, cents: 1, gain: 1, file: 'g0' },
    { si: 0, midi: 68, cents: 3.1, gain: 1, file: 'g1' },
    { si: 0, midi: 69, cents: 1.3, gain: 1, file: 'g2' },
    { si: 0, midi: 70, cents: 0, gain: 1, file: 'g3' },
    { si: 0, midi: 71, cents: 0.1, gain: 1, file: 'g4' },
    { si: 0, midi: 72, cents: -0.2, gain: 1, file: 'g5' },
    { si: 1, midi: 60, cents: 2.6, gain: 1, file: 'c0' },
    { si: 1, midi: 61, cents: 6.3, gain: 1, file: 'c1' },
    { si: 1, midi: 62, cents: 2.5, gain: 1, file: 'c2' },
    { si: 1, midi: 63, cents: 2.8, gain: 1, file: 'c3' },
    { si: 1, midi: 64, cents: -0.4, gain: 1, file: 'c4' },
    { si: 1, midi: 65, cents: 1.8, gain: 1, file: 'c5' },
    { si: 2, midi: 64, cents: 0.9, gain: 1, file: 'e0' },
    { si: 2, midi: 65, cents: 10.8, gain: 1, file: 'e1' },
    { si: 2, midi: 66, cents: 6.6, gain: 1, file: 'e2' },
    { si: 2, midi: 67, cents: 8.8, gain: 1, file: 'e3' },
    { si: 2, midi: 68, cents: 6.7, gain: 1, file: 'e4' },
    { si: 2, midi: 69, cents: 6.7, gain: 1, file: 'e5' },
    { si: 3, midi: 69, cents: 4.3, gain: 1, file: 'a0' },
    { si: 3, midi: 70, cents: 4.9, gain: 1, file: 'a1' },
    { si: 3, midi: 71, cents: 7.2, gain: 1, file: 'a2' },
    { si: 3, midi: 72, cents: 7.4, gain: 1, file: 'a3' },
    { si: 3, midi: 74, cents: 10.3, gain: 1, file: 'a5' },
    { si: 3, midi: 76, cents: 7, gain: 1, file: 'a7' },
  ],
  hits: { chuck: 'chuck', tap: 'tap' },
};
// 조율기만 여는 화면: 누르지 않은 네 줄이면 된다
export const OPEN_ONLY = { notes: RECORDINGS.notes.filter((n) => n.file.endsWith('0')), hits: {} };

const WAIT = [250, 900];                                                      // 놓치면 잠깐 쉬었다가 두 번 더 받는다(교실 와이파이)
async function get(url) {
  for (let k = 0; ; k++) {
    try { const r = await fetch(url); if (!r.ok) throw new Error(`${url} ${r.status}`); return await r.arrayBuffer(); } catch (e) { if (k === WAIT.length || location.protocol === 'file:') throw e; }
    await new Promise((ok) => setTimeout(ok, WAIT[k]));
  }
}
export async function getRecordings(base, { notes, hits }) {
  const [n, h] = await Promise.all([
    Promise.all(notes.map(async (x) => ({ ...x, data: await get(`${base}${x.file}.mp3`) }))),
    Promise.all(Object.entries(hits).map(async ([k, f]) => [k, await get(`${base}${f}.mp3`)])),
  ]);
  return { notes: n, hits: Object.fromEntries(h) };
}
