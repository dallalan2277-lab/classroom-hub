// '건너간 악보'의 실을 세요. 실의 수(2800, 1700, 1000)마다 뭉치별 가닥 수와, 넘치거나 이상한 수(NaN)가 없는지.  node sil/test/s8_count.mjs
globalThis.innerWidth = 1366; globalThis.innerHeight = 768;
const { Stage, state, rest, hook, BACH } = await import('../js/scenes/crossing-stage.js'); let bad = 0;
for (const N of [2800, 1700, 1000]) {
  const s = new Stage(N), n = {}; for (const k in s.G) { const g = k.replace(/\d/, ''); n[g] = (n[g] || 0) + s.G[k].n; }
  const seen = new Set(); for (let i = 0; i < s.size; i++) seen.add(s.id[i]); const twice = s.size - seen.size, top = Math.max(...seen), low = [];
  for (const [w, h] of [[1366, 768], [390, 844]]) { globalThis.innerWidth = w; globalThis.innerHeight = h; const trail = [0, 1, 2].map(() => Array.from({ length: 40 }, (_, i) => [i / 40, 0, 1]));
    for (const t of [state({ trail }), state({ mode: 'hang', trail }), state({ mode: 'hang', h: [...BACH], un: [1, 1, 1], trail }), state({ mode: 'all', h: [...BACH], e: 1, ff: 1, trail, dim: { e: .6, org: 1 } })]) { s.weave(t); s.fin(t); const nan = [...s.O, ...s.E, ...s.X, ...s.XE].findIndex(Number.isNaN), lit = Array.from({ length: N }, (_, i) => s.O[i * 12 + 7]).filter((b) => b > .03).length; if (nan >= 0) bad++; low.push(lit + (nan >= 0 ? '(이상한 수)' : '')); } }
  if (s.over > 0 || twice || top >= N) bad++;
  console.log(N, '쓰는 실', s.size, s.over > 0 ? `넘침 ${s.over}` : '', twice ? `겹친 자리 ${twice}` : '', top >= N ? `끝을 넘은 자리 ${top}` : '', JSON.stringify(n), JSON.stringify(s.Z), '| 빛나는 실', low.join(' '));
}
process.exit(bad ? 1 : 0);
