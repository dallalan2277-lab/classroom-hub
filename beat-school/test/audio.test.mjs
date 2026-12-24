import assert from 'node:assert/strict'
import { createAudio, INSTRUMENTS, EXTRA } from '../src/audio.js'

const close = (a, b, tolerance = 1e-6) =>
  assert.ok(Math.abs(a - b) <= tolerance, `${a} ≠ ${b}`)
class Param {
  value = 1
  ramps = []
  setValueAtTime(value, at) { this.ramps.push([value, at]) }
  linearRampToValueAtTime(value, at) { this.ramps.push([value, at]) }
  exponentialRampToValueAtTime(value, at) { this.ramps.push([value, at]) }
  cancelScheduledValues(at) { this.ramps = this.ramps.filter(r => r[1] < at) }
}
class Node {
  connect(target) { this.target = target }
  disconnect() { this.disconnected = true }
}
class FakeContext {
  currentTime = 0
  sampleRate = 44100
  state = 'suspended'
  destination = new Node()
  sources = []
  async resume() { this.state = 'running' }
  async close() { this.state = 'closed' }
  createGain() { return Object.assign(new Node(), { gain: new Param() }) }
  createStereoPanner() { return Object.assign(new Node(), { pan: new Param() }) }
  createWaveShaper() { return new Node() }
  createAnalyser() { return Object.assign(new Node(), { getFloatTimeDomainData: d => d.fill(.5) }) }
  createBuffer(channels, length, sampleRate) {
    const data = new Float32Array(length)
    return { getChannelData: () => data, length, duration: length / sampleRate, sampleRate }
  }
  createBufferSource() {
    const node = Object.assign(new Node(), {
      playbackRate: new Param(),
      start(t) { this.startAt = t },
      stop(t) { this.stopAt = t }
    })
    this.sources.push(node)
    return node
  }
  async decodeAudioData(name) { return { duration: .3, name } }
}

async function setup(extra = {}) {
  let ctx, timer, ms = 0
  const perf = { now: () => ms, timeOrigin: 1700000000000 }
  const a = createAudio({
    AudioContext: class extends FakeContext {
      constructor() { super(); ctx = this }
    },
    performance: perf,
    setInterval(fn) { timer = fn; return fn },
    clearInterval(fn) { if (timer === fn) timer = null },
    fetch: async () => ({ ok: false }),
    ...extra
  })
  function jump(dt) {
    ctx.currentTime += dt
    ms += 1000 * dt
    timer?.()
    for (const node of ctx.sources) {
      const end = node.startAt + node.buffer.duration / node.playbackRate.value
      if (Math.min(node.stopAt ?? Infinity, end) <= ctx.currentTime) node.onended?.()
    }
  }
  function run(dt) {
    while (dt > .02) { jump(.02); dt -= .02 }
    jump(dt)
  }
  assert.equal(a.state, 'locked')
  assert.equal(await a.unlock(), true)
  assert.equal(a.state, 'running')
  return { a, get ctx() { return ctx }, run, jump, perf }
}

const full = { kick: Array(32).fill(1) }
const tests = []
function test(name, fn) { tests.push([name, fn]) }

test('공유 주소 악기 순서', () => {
  assert.deepEqual(INSTRUMENTS, ['openHat', 'closedHat', 'clap', 'snare', 'kick'])
  assert.deepEqual(EXTRA, ['pedalHat', 'tomHigh', 'tomMid', 'floorTom', 'crash', 'stomp', 'rim', 'click', 'clickHi'])
})

test('예약 간격, 빈칸, 강세, 여린 소리와 마이크로 타이밍', async () => {
  const { a, ctx, run } = await setup()
  a.play({ bpm: 120, pattern: { kick: [true, 2, 3, false, 1] }, micro: { kick: [0, -20, 200] } })
  run(.56)
  const times = ctx.sources.map(n => n.startAt)
  assert.equal(times.length, 4)
  ;[0, .105, .33, .5].forEach((v, i) => close(times[i] - times[0], v))
  assert.deepEqual(ctx.sources.map(n => n.target.gain.value), [.85, 1, .36, .85])
})

test('속도 변경 시 위상 유지, 바뀐 칸 수, 속도 상한', async () => {
  const { a, ctx, run } = await setup()
  a.play({ pattern: full, bpm: 120 })
  run(ctx.sources[0].startAt + .3125)
  const before = a.pos()
  close(before.step, 2.5)
  a.set({ bpm: 60 })
  close(a.pos().phase, before.phase)
  run(.125)
  close(a.pos().step, 3)
  close(ctx.sources.at(-1).startAt, a.now())
  a.set({ steps: 4, bpm: 500 })
  run(60 / 220 / 4)
  assert.equal(a.pos().loop, 1)
  close(a.pos().step, 0)
})

test('8분·16분 스윙 2 대 1, 중간 위치와 가까운 칸', async () => {
  for (const swingUnit of [8, 16]) {
    const { a, ctx, run } = await setup()
    a.play({ bpm: 120, pattern: full, swing: 1, swingUnit })
    const t = ctx.sources[0].startAt
    run(t + 1 / 12)
    close(a.pos().step, swingUnit === 8 ? 2 / 3 : .5)
    run(.45)
    const times = ctx.sources.map(s => s.startAt)
    const group = swingUnit === 8 ? 2 : 1
    close((times[group] - t) / (times[group * 2] - times[group]), 2)
    if (swingUnit === 8) {
      close(times[1] - t, .125)
      close(times[3] - times[2], .125)
    }
    close(times[4] - t, .5)
    close(a.beatError(times[group] - .015).errStep, -15)
  }
})

test('마디 경계 전환, 칸 경계 전환, 경계에서 중복 재생 방지', async () => {
  const { a, ctx, run } = await setup()
  a.play({ pattern: full, bpm: 120, tag: 'A' })
  const t = ctx.sources[0].startAt
  run(t + 1.95)
  a.play({ pattern: full, bpm: 60, tag: 'B', at: 'bar' })
  assert.equal(a.tag, 'A')
  run(.06)
  assert.equal(a.tag, 'B')
  close(a.pos().step, .04)
  const events = a.drain()
  assert.deepEqual(events.map(e => e.tag), ['A', 'B'])
  close(events.at(-1).t, t + 2)
  assert.equal(ctx.sources.filter(n => Math.abs(n.startAt - t - 2) < 1e-6 && !n.disconnected).length, 1)
  a.play({ pattern: full, bpm: 120, tag: 'C', at: 'step' })
  run(.25)
  assert.equal(a.tag, 'C')
  close(a.drain().at(-1).t, t + 2.25)
})

test('박 경계 전환: 앞 비트의 다음 박에서 새 비트가 첫 박부터 시작한다', async () => {
  const { a, ctx, run } = await setup()
  a.play({ pattern: full, bpm: 120, tag: 'A' })
  const t = ctx.sources[0].startAt
  run(t + .65 - ctx.currentTime)
  a.play({ pattern: { snare: [1] }, bpm: 90, tag: 'B', at: 'beat' })
  assert.equal(a.tag, 'A')
  a.drain()
  run(.37)
  assert.equal(a.tag, 'B')
  const first = a.drain().find(e => e.tag === 'B')
  close(first.t, t + 1)
  assert.equal(first.step, 0)
})

test('첫 소리 전 예약한 전환도 바뀐 속도의 마디 경계를 따른다', async () => {
  const { a, ctx, run } = await setup()
  const tags = []
  a.on('play', tag => tags.push(tag))
  a.play({ tag: 'A', pattern: full, bpm: 120 })
  a.play({ tag: 'B', pattern: full, at: 'bar' })
  const t = ctx.sources[0].startAt
  run(t + .5)
  a.set({ bpm: 60 })
  run(2.99)
  assert.equal(a.tag, 'A')
  run(.02)
  assert.deepEqual(tags, ['A', 'B'])
  close(a.drain().at(-1).t, t + 3.5)
})

test('이미 예약한 음소거와 패턴을 다시 읽고 멈출 때 전부 취소', async () => {
  const { a, ctx, run } = await setup()
  const pattern = { kick: [1, 1] }, muted = {}
  a.play({ getPattern: () => pattern, getMuted: () => muted, bpm: 120 })
  run(.08)
  assert.equal(ctx.sources.length, 2)
  muted.kick = true
  pattern.snare = [0, 2]
  run(.025)
  assert.ok(ctx.sources[1].disconnected)
  assert.equal(ctx.sources[2].target.gain.value, 1)
  a.stop()
  assert.ok(ctx.sources.every(n => n.stopAt - ctx.currentTime < .02))
  assert.equal(a.playing, false)
  assert.equal(a.pos(), null)
  run(1)
  assert.deepEqual(a.drain(), [])
  assert.ok(ctx.sources.every(n => n.disconnected))
})

test('숨긴 탭의 긴 공백을 건너뛰고 화면 신호는 최근 250ms만 한 번씩 전달', async () => {
  const { a, ctx, run, jump } = await setup()
  const seen = []
  const off = a.on('step', event => seen.push(event))
  a.play({ pattern: full, bpm: 180 })
  run(.62)
  assert.equal(seen.length, 0)
  const batch = a.drain()
  assert.equal(batch.length, 3)
  assert.deepEqual(seen, batch)
  assert.ok(batch.every((e, i) => a.now() - e.t <= .25 && (!i || batch[i - 1].t < e.t)))
  assert.deepEqual(a.drain(), [])
  off()
  const count = ctx.sources.length
  jump(90.13)
  assert.deepEqual(a.drain(), [])
  const recent = ctx.sources.slice(count)
  assert.ok(recent.length <= 4 && recent.length > 0)
  assert.ok(recent.every(n => n.startAt >= ctx.currentTime))
  run(.18)
  assert.ok(a.drain().length > 0)
  assert.equal(seen.length, 3)
})

test('출력 지연, 늦게 처리한 입력 시각, 박과 칸의 부호 있는 오차', async () => {
  const { a, ctx, run, perf } = await setup()
  ctx.outputLatency = .06
  run(1.2)
  a.now()
  a.play({ pattern: full, bpm: 120 })
  const t = ctx.sources[0].startAt
  run(.8)
  const stamp = (t + .06 + .483) * 1000
  close(a.tapTime({ timeStamp: stamp }), t + .483, .0001)
  close(a.tapTime({ timeStamp: perf.timeOrigin + stamp }), t + .483, .0001)
  const result = a.beatError(t + .612)
  assert.equal(result.beat, 1)
  assert.equal(result.step, 5)
  close(result.errBeat, 112)
  close(result.errStep, -13)
  ctx.getOutputTimestamp = () => ({ contextTime: ctx.currentTime - .09, performanceTime: perf.now() })
  run(1)
  close(a.now(), ctx.currentTime - .09, .001)
  const last = a.now()
  ctx.getOutputTimestamp = () => ({ contextTime: ctx.currentTime + 2 })
  run(.01)
  assert.ok(a.now() >= last && a.now() - last < .015)
})

test('비교 듣기 정상 종료, 여운, 중단과 완료 콜백', async () => {
  const { a, ctx, run } = await setup()
  let ended = 0
  const promise = a.clip({ pattern: full, steps: 4, bpm: 120, bars: 2, tail: .2, onEnd: () => ended++ })
  run(ctx.sources[0].startAt + .99)
  assert.equal(a.drain().at(-1).loop, 1)
  run(.15)
  assert.equal(a.playing, true)
  run(.07)
  assert.equal(await promise, 'ended')
  assert.equal(ended, 1)
  assert.equal(ctx.sources.length, 8)
  const second = a.clip({ pattern: full, onEnd: () => ended++ })
  a.stop()
  assert.equal(await second, 'stopped')
  assert.equal(ended, 1)
  const last = a.clip({ pattern: full, bpm: 180, steps: 1, tail: 0 })
  run(.14)
  assert.equal(await last, 'ended')
  assert.equal(a.drain().length, 1)
  assert.deepEqual(a.drain(), [])
})

test('3박과 6/8의 박·마디, 첫 박 클릭, 재생 시작 칸', async () => {
  for (const [beatsPerBar, stepsPerBeat] of [[3, 4], [2, 6]]) {
    const { a, ctx, run } = await setup()
    a.play({ steps: 24, beatsPerBar, stepsPerBeat, bpm: 120, pulse: true, startStep: 6 })
    run((6 / stepsPerBeat) * .5 + .055)
    const e = a.drain().at(-1)
    assert.deepEqual([e.step, e.beat, e.bar], [12, 0, 1])
    assert.equal(e.hits[0].inst, 'clickHi')
    assert.equal(ctx.sources.length, 2)
    run(.5)
    assert.equal(a.pos().beat, 1)
    assert.equal(a.pos().bar, 1)
    assert.equal(a.drain().at(-1).hits[0].inst, 'click')
  }
})

test('하이햇 끊기, 합주 상한, 자리 비움과 장치 재생성', async () => {
  const box = await setup()
  const { a, ctx, run } = box
  a.hit('openHat')
  a.hit('pedalHat', { at: .1 })
  close(ctx.sources[0].target.gain.ramps.at(-1)[1], .13)
  a.crowd('clap', 200)
  assert.equal(ctx.sources.length, 26)
  close(a.level(), .5)
  run(.3)
  const before = a.now()
  a.halt()
  assert.equal(a.state, 'locked')
  assert.ok(ctx.sources.every(n => n.disconnected))
  a.hit('kick')
  a.play({ pattern: full })
  assert.equal(ctx.sources.length, 26)
  assert.equal(await a.unlock(), true)
  ctx.state = 'interrupted'
  ctx.onstatechange()
  assert.equal(a.state, 'suspended')
  assert.equal(await a.unlock(), true)
  ctx.state = 'closed'
  ctx.onstatechange()
  await a.unlock()
  assert.notEqual(ctx, box.ctx)
  assert.ok(a.now() >= before)
  const second = box.ctx
  second.sampleRate = 48000
  await a.unlock()
  assert.notEqual(second, box.ctx)
})

test('녹음 세기 선택과 파일 번갈아 치기, 누락 악기는 합성', async () => {
  const layers = [
    { maxVel: .5, files: ['soft'], gain: .8 },
    { maxVel: 1, files: ['a', 'b', 'missing'] }
  ]
  const fetch = async path => ({
    ok: !path.endsWith('missing'),
    json: async () => ({ version: 1, kits: { studio: { kick: { layers } } } }),
    arrayBuffer: async () => path.split('/').at(-1)
  })
  const { a, ctx } = await setup({ fetch })
  await a.setKit('studio')
  for (const vel of [.3, .8, .8, .8]) a.hit('kick', { vel })
  close(ctx.sources[0].target.gain.value, .24)
  assert.deepEqual(ctx.sources.map(n => n.buffer.name), ['soft', 'a', 'b', 'a'])
  a.hit('snare')
  assert.ok(ctx.sources.at(-1).buffer.getChannelData(0).some(x => x !== 0))
})

test('누를 때와 뗄 때 겹쳐 켜도 둘 다 켜지고, 기다리는 사이 자리를 비우면 켜지지 않는다', async () => {
  for (const leave of [false, true]) {
    let open
    const a = createAudio({
      AudioContext: class extends FakeContext {
        resume() { return new Promise(resolve => { open = () => { this.state = 'running'; resolve() } }) }
      },
      setInterval: () => 1, clearInterval() {}, fetch: async () => ({ ok: false })
    })
    const down = a.unlock(), up = a.unlock()
    if (leave) a.halt()
    open()
    assert.deepEqual(await Promise.all([down, up]), [!leave, !leave])
    assert.equal(a.state, leave ? 'locked' : 'running')
  }
})

test('소리가 늦게 들리는 기기에서 경계 바로 뒤에 또 바꿔도 이미 난 첫 박은 끊기지 않는다', async () => {
  for (const change of [a => a.play({ pattern: full, bpm: 120, tag: 'C', at: 'bar' }), a => a.set({ bpm: 90 })]) {
    const { a, ctx, run } = await setup()
    ctx.outputLatency = .15
    run(1.2)
    a.now()
    a.play({ pattern: full, bpm: 120, tag: 'A' })
    const t = ctx.sources[0].startAt
    run(1)
    a.play({ pattern: full, bpm: 120, tag: 'B', at: 'bar' })
    run(t + 2.03 - ctx.currentTime)
    assert.equal(a.tag, 'A') // 귀에는 아직 앞 소리
    const first = ctx.sources.filter(n => Math.abs(n.startAt - t - 2) < 1e-6 && !n.disconnected)
    assert.equal(first.length, 1)
    change(a)
    assert.equal(first[0].stopAt, undefined)
    run(.2)
    assert.equal(a.tag, 'B')
    const gaps = ctx.sources.filter(n => n.stopAt === undefined && n.startAt > t + 1.9).map(n => n.startAt).sort((x, y) => x - y)
    assert.ok(gaps.slice(1).every((v, i) => v - gaps[i] < .18 && v - gaps[i] > .1), gaps.join())
  }
})

test('녹음 목록을 한 번 못 받아도 다음에 다시 받는다', async () => {
  let calls = 0
  const fetch = async path => {
    if (path.endsWith('manifest.json') && !calls++) throw Error('끊김')
    return { ok: true, json: async () => ({ kits: { studio: { kick: { layers: [{ files: ['a'] }] } } } }), arrayBuffer: async () => 'a' }
  }
  const { a } = await setup({ fetch })
  await a.setKit('studio')
  await a.setKit('electro')
  await a.setKit('studio')
  assert.ok(calls > 1)
})

for (const [name, fn] of tests) {
  await fn()
  console.log('통과', name)
}
