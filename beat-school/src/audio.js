import { drums, voiceBank, sounds, mixer } from './voices.js'
export { INSTRUMENTS, EXTRA } from './voices.js'

const clamp = (x, min, max) => Math.max(min, Math.min(max, x))
const mod = (x, n) => (x % n + n) % n
const positive = n => Math.max(1, Math.floor(n) || 1)
const epsilon = 1e-7
const defaultKit = name => ['studio', 'electro', 'body'].includes(name) ? name : 'studio'

function loader(opts) {
  const base = opts.base ?? 'assets/s/'
  const request = opts.fetch ?? globalThis.fetch
  let manifest
  async function get(file) {
    const response = await request(base + file)
    if (!response.ok) throw Error('음원 없음')
    return response
  }
  return async (ctx, kit) => {
    const map = {}
    if (!request || globalThis.location?.protocol === 'file:') return map
    try {
      manifest ??= get('manifest.json').then(r => r.json())
      let list
      try { list = await manifest } catch { manifest = null; return map } // 잠깐 끊긴 것이면 다음에 다시 받는다
      const spec = list.kits[kit]
      if (!spec) return map
      const files = new Map()
      const jobs = []
      for (const inst of drums) {
        if (!Array.isArray(spec[inst]?.layers)) continue
        map[inst] = spec[inst].layers.map(layer => {
          const group = { maxVel: layer.maxVel ?? 1, gain: layer.gain ?? 1, files: [] }
          for (const name of new Set(layer.files)) {
            jobs.push(async () => {
              try {
                if (!files.has(name)) files.set(name, get(name).then(r => r.arrayBuffer())
                  .then(bytes => new Promise((ok, fail) => ctx.decodeAudioData(bytes, ok, fail)?.then(ok, fail))))
                group.files.push({ name, buffer: await files.get(name) })
              } catch { /* 이 파일만 건너뛴다 */ }
            })
          }
          return group
        }).sort((a, b) => a.maxVel - b.maxVel)
      }
      // 저사양 기기에서 디코딩이 한꺼번에 몰리지 않게 한다.
      async function worker() {
        while (jobs.length) await jobs.shift()()
      }
      await Promise.all([worker(), worker(), worker()])
    } catch { /* 녹음이 없으면 합성음 */ }
    return map
  }
}

function wav(data) {
  const channels = data.numberOfChannels, bytes = data.length * channels * 2
  const raw = new ArrayBuffer(44 + bytes), view = new DataView(raw)
  function word(pos, s) {
    for (let i = 0; i < s.length; i++) view.setUint8(pos + i, s.charCodeAt(i))
  }
  const int = (pos, v) => view.setUint32(pos, v, true)
  const short = (pos, v) => view.setInt16(pos, v, true)
  word(0, 'RIFF')
  int(4, 36 + bytes)
  word(8, 'WAVEfmt ')
  int(16, 16)
  short(20, 1)
  short(22, channels)
  int(24, data.sampleRate)
  int(28, data.sampleRate * channels * 2)
  short(32, channels * 2)
  short(34, 16)
  word(36, 'data')
  int(40, bytes)
  for (let k = 0; k < channels; k++) {
    const samples = data.getChannelData(k)
    for (let i = 0; i < samples.length; i++) {
      short(44 + 2 * (i * channels + k), Math.round(clamp(samples[i], -.89, .89) * 32767))
    }
  }
  return raw
}

function playbackSession(keep) {
  const nav = globalThis.navigator
  try {
    if (nav?.audioSession) {
      nav.audioSession.type = 'playback'
      return keep
    }
  } catch { /* 이전 iOS 방식으로 시도 */ }
  try {
    if (/iP(ad|hone|od)/.test(nav?.platform) || (/Mac/.test(nav?.platform) && nav.maxTouchPoints > 1)) {
      if (!keep) {
        const bytes = wav({ numberOfChannels: 1, length: 800, sampleRate: 8000,
          getChannelData: () => new Float32Array(800) })
        keep = new Audio('data:audio/wav;base64,' + btoa(String.fromCharCode(...new Uint8Array(bytes))))
        keep.loop = true
      }
      keep.play()?.catch(() => {})
    }
  } catch { /* 무음 재생이 막혀도 본 소리는 시도 */ }
  return keep
}

// 장치 시각과 출력 시각의 차이만 완만하게 보정한다.
function clock(ctx, offset, perf) {
  let stamp = -1, fresh = -Infinity, valid = false, delay, previous = 0, audible = offset
  function now() {
    const current = ctx.currentTime
    const wall = perf.now()
    let lag = clamp(ctx.outputLatency || ctx.baseLatency || 0, 0, .5)
    try {
      const ts = ctx.getOutputTimestamp?.()
      if (ts && ts.contextTime > 0 && ts.contextTime <= current && current - ts.contextTime <= .5) {
        if (ts.contextTime !== stamp) {
          valid = stamp >= 0 && ts.contextTime > stamp
          stamp = ts.contextTime
          fresh = wall
        }
        if (valid && wall - fresh < 100) {
          const age = (wall - ts.performanceTime) / 1000
          const estimate = stamp + (age >= 0 && age < .5 ? age : 0)
          if (estimate <= current) lag = current - estimate
        }
      } else valid = false
    } catch { /* 일부 기기에서는 지연 정보만 제공 */ }
    const dt = Math.max(0, current - previous)
    if (delay == null || dt > 1) delay = lag
    else delay += clamp((lag - delay) * (1 - Math.exp(-dt / .1)), -dt * .25, dt * .25)
    previous = current
    audible = Math.max(audible, offset + current - delay)
    return audible
  }
  return now
}

function settings(options) {
  const c = { steps: 16, stepsPerBeat: 4, beatsPerBar: 4, bpm: 100, loops: Infinity,
    pulse: false, pulseGain: 1, swing: 0, swingUnit: 8, startStep: 0, crowd: 1, ...options }
  c.steps = positive(c.steps)
  c.stepsPerBeat = positive(c.stepsPerBeat)
  c.beatsPerBar = positive(c.beatsPerBar)
  c.bpm = clamp(Number.isFinite(+c.bpm) ? +c.bpm : 100, 40, 220)
  c.swing = clamp(c.swing || 0, 0, 1)
  c.loops = positive(c.loops)
  return c
}

// 각 칸의 양 끝을 직선으로 잇고, 화면 시계는 같은 선을 거꾸로 읽는다.
function warp(x, c, inverse = false) {
  if (!c.swing) return x
  const group = c.stepsPerBeat / (c.swingUnit === 16 ? 4 : 2)
  if (!Number.isInteger(group)) return x
  const base = Math.floor(x / c.steps) * c.steps
  const start = base + Math.floor((x - base) / (group * 2)) * group * 2
  if (start + group * 2 > base + c.steps) return x
  if (c.stepsPerBeat === 4 && group === 2) {
    // 8분 스윙은 0·1을 두고 2·3을 같은 양만큼 늦춘다.
    const shift = 2 * c.swing / 3
    const d = x - start
    if (d <= 1) return x
    if (inverse) {
      if (d < 2 + shift) return start + 1 + (d - 1) / (1 + shift)
      if (d < 3 + shift) return x - shift
      return start + 4 - (4 - d) / (1 - shift)
    }
    return x + shift * Math.min(1, d - 1, 4 - d)
  }
  const u = (x - start) / group
  const mid = 1 + c.swing / 3
  const v = inverse ? (u < mid ? u / mid : 1 + (u - mid) / (2 - mid)) :
    (u < 1 ? u * mid : mid + (u - 1) * (2 - mid))
  return start + v * group
}

// 각 구간은 자기 시작 위치를 기억한다. 앞 구간은 늦게 도착한 탭을 채점할 때도 쓴다.
function segment(c, start, index = mod(Math.floor(c.startStep), c.steps)) {
  const unit = 60 / c.bpm / c.stepsPerBeat
  const anchor = warp(index, c)
  const time = i => start + (warp(i, c) - anchor) * unit
  const position = t => warp(anchor + (t - start) / unit, c, true)
  const end = c.loops === Infinity ? Infinity : time(c.steps * c.loops)
  return { c, start, index, time, position, end, until: end, records: new Map() }
}

function locationAt(c, index) {
  const step = mod(index, c.steps)
  const beats = Math.floor(step / c.stepsPerBeat)
  return { step, beat: beats % c.beatsPerBar, bar: Math.floor(beats / c.beatsPerBar),
    loop: Math.floor(index / c.steps) }
}

function boundary(s, t, unit) {
  const i = Math.max(s.index, s.position(t)) + epsilon
  const step = mod(i, s.c.steps)
  return s.time(Math.round(i - step) + Math.min(s.c.steps, (Math.floor(step / unit) + 1) * unit))
}

function partsFor(s, i, kit) {
  const c = s.c, step = i % c.steps, t = s.time(i)
  const pattern = c.getPattern ? c.getPattern() : c.pattern
  const muted = c.getMuted ? c.getMuted() : c.muted
  const parts = []
  for (const inst of drums) {
    const value = pattern?.[inst]?.[step]
    if (!value || muted?.[inst] || muted?.has?.(inst)) continue
    const vel = value === 2 ? 1 : value === 3 ? .36 : .85
    const shift = clamp(c.micro?.[inst]?.[step] || 0, -80, 80) / 1000
    const crowd = inst === 'stomp' || inst === 'clap' ? c.crowd : 1
    parts.push({ key: inst, inst, t: Math.max(s.start, t + shift), kit, vel, gain: 1, crowd })
  }
  if (c.pulse && step % c.stepsPerBeat === 0 && c.pulseGain > 0) {
    const inst = step % (c.stepsPerBeat * c.beatsPerBar) === 0 ? 'clickHi' : 'click'
    parts.push({ key: 'pulse', inst, t, kit, vel: .85, gain: c.pulseGain })
  }
  c.tones?.forEach((tone, k) => {
    if (tone.step !== step || tone.vel === 0) return
    const voice = tone.voice || 'keys'
    const len = Math.max(.025, s.time(i + (tone.len ?? 1)) - t)
    parts.push({ key: 'tone' + k, inst: voice, t, kit, voice, vel: tone.vel ?? .65, midi: tone.midi, len })
  })
  return parts
}

function same(a, b) {
  return a.t === b.t && a.vel === b.vel && a.kit === b.kit && a.crowd === b.crowd &&
    a.gain === b.gain && a.inst === b.inst && a.midi === b.midi && a.len === b.len
}

export function createAudio(opts = {}) {
  const Context = opts.AudioContext ?? globalThis.AudioContext ?? globalThis.webkitAudioContext
  const Offline = opts.OfflineAudioContext ?? globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext
  const perf = opts.performance ?? globalThis.performance
  const readKit = loader(opts)
  const startTimer = opts.setInterval ?? setInterval
  const endTimer = opts.clearInterval ?? clearInterval
  const listeners = new Map()
  let ctx, bank, bus, keep, rate, timer, state = 'locked', kit = 'studio', generation = 0, halts = 0
  let offset = 0, now = () => 0, session = null, lastTick = 0, ahead = .1
  let remaining = [], retryDevice = false
  const raw = () => offset + ctx.currentTime

  function on(name, callback) {
    if (!listeners.has(name)) listeners.set(name, new Set())
    const group = listeners.get(name)
    group.add(callback)
    return () => group.delete(callback)
  }
  function emit(name, value) {
    for (const callback of listeners.get(name) || []) callback(value)
  }
  function notify(next) {
    if (state === next) return
    state = next
    emit('state', state)
  }
  function deviceChanged() {
    if (state === 'locked') return
    if (ctx.state !== 'running' || ctx.sampleRate !== rate) {
      notify('suspended')
      stop(true)
    } else notify('running')
  }

  async function unlock() {
    const token = ++generation, before = halts
    keep = playbackSession(keep)
    try {
      if (!ctx || ctx.state === 'closed' || ctx.sampleRate !== rate || retryDevice) {
        if (ctx) {
          offset = now()
          ctx.onstatechange = null
          stop(true)
          bus?.disconnect()
          bank?.retire()
          if (ctx.state !== 'closed') ctx.close()?.catch(() => {})
        }
        ctx = new Context({ latencyHint: 'interactive' })
        retryDevice = false
        rate = ctx.sampleRate
        now = clock(ctx, offset, perf)
        bus = mixer(ctx, offset)
        bank = voiceBank(ctx, Offline, readKit)
        ctx.onstatechange = deviceChanged
      }
      if (ctx.state !== 'running') {
        // 전화 뒤 resume이 끝없이 기다리는 경우를 피한다.
        let timeout
        try {
          await Promise.race([ctx.resume(), new Promise(resolve => { timeout = setTimeout(resolve, 900) })])
        } finally { clearTimeout(timeout) }
      }
      // 누를 때와 뗄 때 겹쳐 불려도 소리가 켜졌으면 모두 켜진 것이다. 기다리는 사이 자리를 비웠을 때만 거둔다
      if (before !== halts) return false
      if (ctx.state === 'running') {
        now()
        bank.prepare(kit)
        notify('running')
        return true
      }
    } catch { /* 다음 손짓에서 다시 시도 */ }
    if (token === generation) {
      retryDevice = !!ctx
      notify(ctx ? 'suspended' : 'locked')
    }
    return false
  }

  async function setKit(name) {
    kit = defaultKit(name)
    if (bank) {
      const ready = bank.prepare(kit)
      if (session) tick()
      await ready
    }
    if (name === kit) emit('kit', kit)
  }

  function hit(inst, { vel = .85, at = null, pan = 0, rate = 1, gain = 1, kit: selected = kit,
    crowd = 1, spread } = {}) {
    if (state !== 'running' || !drums.includes(inst) || vel <= 0 || rate <= 0) return
    const part = { inst, t: Math.max(raw(), at ?? 0), pan, gain, rate, kit: defaultKit(selected),
      vel: clamp(vel, 0, 1), crowd, spread }
    if (part.kit !== kit) bank.prepare(part.kit)
    for (const note of sounds(bank, part)) bus.add(note)
  }

  function current(t) {
    if (!session) return null
    const list = session.list
    let k = list.length - 1
    while (k > 0 && list[k].start > t + epsilon) k--
    return list[k]
  }

  function finish(reason) {
    if (!session) return
    const done = session
    if (reason === 'ended') remaining = collect(done.list, now())
    session = null
    endTimer(timer)
    done.resolve?.(reason)
    emit('stop', reason)
    if (reason === 'ended') done.list[done.list.length - 1].c.onEnd?.()
  }
  function stop(immediate = false) {
    remaining = []
    bus?.cancel(undefined, immediate)
    finish('stopped')
  }
  function halt() {
    generation++
    halts++
    notify('locked')
    keep?.pause()
    stop(true)
    if (ctx?.state === 'running') ctx.suspend?.()?.catch(() => {})
  }

  function trim(s, cut) {
    s.until = Math.min(s.until, cut)
    for (const [i, record] of s.records) {
      if (record.t + epsilon < cut) continue
      for (const part of record.parts.values()) bus.cancel(part.nodes)
      s.records.delete(i)
    }
  }

  function queue(old, c) {
    const unit = c.at === 'step' ? 1 : old.c.stepsPerBeat * (c.at === 'beat' ? 1 : old.c.beatsPerBar)
    const cut = Math.min(old.end, boundary(old, raw(), unit))
    const list = session.list
    for (const future of list.splice(list.indexOf(old) + 1)) trim(future, -Infinity)
    old.until = old.end
    trim(old, cut)
    list.push(segment(c, cut))
  }

  function begin(options, resolve) {
    if (state !== 'running') {
      resolve?.('stopped')
      return
    }
    const c = settings(options)
    remaining = []
    if (c.kit) bank.prepare(c.kit)
    const old = current(raw()) // 귀에는 아직 앞 소리가 들려도, 이미 내보낸 구간은 되돌리지 않는다
    if (old && ['step', 'beat', 'bar'].includes(c.at) && raw() < old.end) {
      queue(old, c)
      session.resolve?.('stopped')
      session.resolve = resolve
    } else {
      if (session) stop()
      const first = segment(c, raw() + .04)
      session = { list: [first], resolve, announced: first }
      lastTick = raw()
      timer = startTimer(tick, 22)
      emit('play', c.tag)
    }
    tick()
  }

  function set(changes) {
    if (!session) return
    const t = now(), old = current(raw())
    const c = settings({ ...old.c, ...changes })
    const timing = ['steps', 'bpm', 'stepsPerBeat', 'beatsPerBar', 'swing', 'swingUnit']
    if (timing.some(k => c[k] !== old.c[k]) && t < old.until) {
      const cut = Math.max(t, old.start)
      const index = old.position(cut)
      const p = locationAt(old.c, index)
      const next = segment(c, cut, p.loop * c.steps + mod(p.step, c.steps))
      const list = session.list
      const k = list.indexOf(old)
      const pending = list[k + 1]
      // 이미 출력 장치로 넘어간 타격은 다시 치거나 끊지 않는다.
      for (const [i, record] of old.records) {
        const began = Math.min(record.t, ...Array.from(record.parts.values(), p => p.t)) // 앞당긴 소리는 칸보다 먼저 울린다
        if (record.t < cut - epsilon || began > raw() + epsilon) continue
        const j = Math.ceil(next.index - epsilon) + i - Math.ceil(index - epsilon)
        old.records.delete(i)
        next.records.set(j, record)
      }
      trim(old, cut)
      if (cut === old.start) list[k] = next
      else list.splice(k + 1, 0, next)
      if (pending) queue(next, pending.c)
      if (session.announced === old) session.announced = next
    } else old.c = c
    tick()
  }

  // 예약 창 안의 칸을 다시 읽되 달라진 타격만 교체한다.
  function schedule(s, i, at, horizon) {
    const t = s.time(i)
    let record = s.records.get(i)
    if (!record) {
      if (t < at - epsilon) return
      record = { t, parts: new Map(), sent: false }
      s.records.set(i, record)
    }
    const parts = record.parts
    const wanted = partsFor(s, i, s.c.kit ?? kit)
    for (const [key, part] of parts) {
      if (part.t < at - epsilon) continue
      const replacement = wanted.find(p => p.key === key)
      if (!replacement || !same(part, replacement)) {
        bus.cancel(part.nodes)
        parts.delete(key)
      }
    }
    for (const part of wanted) {
      if (parts.has(part.key) || part.t > horizon || part.t < at - epsilon) continue
      part.nodes = sounds(bank, part).map(bus.add)
      parts.set(part.key, part)
    }
  }

  function tick() {
    if (!session || state !== 'running') return
    if (ctx.state !== 'running' || ctx.sampleRate !== rate) return deviceChanged()
    const at = raw(), heard = now()
    ahead = clamp(Math.max(ahead * .97, (at - lastTick) * 2.5), .1, .25)
    lastTick = at
    const active = current(heard)
    if (session.announced !== active) {
      session.announced = active
      emit('play', active.c.tag)
      if (!session) return
    }
    const list = session.list
    const last = list[list.length - 1]
    if (heard + epsilon >= last.until + (last.c.tail || 0)) {
      finish('ended')
      return
    }
    while (list.length > 1 && list[0].until < heard - 2) list.shift()
    const horizon = at + ahead
    for (const s of list) {
      for (const [i, r] of s.records) if (r.t < heard - .25) s.records.delete(i)
      if (s.until < at - .08 || s.start > horizon + .08) continue
      // 현재 시각에서 바로 찾으므로 긴 탭 정지 뒤에도 밀린 칸을 재생하지 않는다.
      const first = Math.ceil(Math.max(s.index, s.position(at - .08)) - epsilon)
      const limit = Math.min(horizon + .08, s.until - epsilon)
      for (let i = first; s.time(i) <= limit; i++) schedule(s, i, at, horizon)
    }
  }

  function pos() {
    const heard = now(), s = current(heard)
    if (!s) return null
    const index = s.position(clamp(heard, s.start, s.until))
    const p = locationAt(s.c, Math.abs(index - Math.round(index)) < epsilon ? Math.round(index) : index)
    return { ...p, phase: p.step / s.c.steps, steps: s.c.steps }
  }

  function collect(list, heard) {
    const events = []
    for (const s of list) {
      for (const [i, r] of s.records) {
        if (r.sent || r.t > heard + epsilon) continue
        r.sent = true
        if (r.t + .25 + epsilon < heard) continue
        const hits = Array.from(r.parts.values(), ({ inst, vel }) => ({ inst, vel }))
        events.push({ t: r.t, ...locationAt(s.c, i), hits, tag: s.c.tag })
      }
    }
    events.sort((a, b) => a.t - b.t)
    return events
  }

  function drain() {
    const heard = now()
    const events = session ? collect(session.list, heard) : remaining.filter(e => e.t >= heard - .25)
    remaining = []
    for (const event of events) emit('step', event)
    return events
  }

  function tapTime(event) {
    const heard = now()
    let stamp = event.timeStamp
    if (stamp > 1e12) stamp -= perf.timeOrigin
    return heard - (perf.now() - stamp) / 1000
  }

  function beatError(t) {
    if (!session) return null
    const result = {}
    for (const key of ['beat', 'step']) {
      let best = Infinity
      for (const s of session.list) {
        const stride = key === 'beat' ? s.c.stepsPerBeat : 1
        const position = s.position(clamp(t, s.start, s.until))
        const step = mod(position, s.c.steps)
        const base = Math.round(position - step)
        const lower = Math.floor(step / stride) * stride
        for (const i of [base + lower, base + Math.min(s.c.steps, lower + stride)]) {
          const target = s.time(i)
          if (target < s.start - epsilon || target > s.until + epsilon) continue
          const error = t - target
          if (Math.abs(error) >= Math.abs(best)) continue
          best = error
          result[key] = locationAt(s.c, i)[key]
        }
      }
      result[key === 'beat' ? 'errBeat' : 'errStep'] = best * 1000
    }
    return result
  }

  async function render(options) {
    const c = settings({ loops: 1, ...options })
    if (!Number.isFinite(c.loops)) throw RangeError('저장할 반복 횟수를 정해 주세요.')
    const selected = defaultKit(c.kit ?? kit)
    const synth = bank ?? voiceBank(new Offline(1, 1, 44100), Offline, readKit)
    await synth.prepare(selected)
    await synth.ready(selected)
    const s = segment(c, 0)
    const notes = []
    let end = s.end + Math.max(0, c.tail ?? .4)
    for (let i = s.index; i < c.steps * c.loops; i++) {
      for (const part of partsFor(s, i, selected)) {
        for (const note of sounds(synth, part)) {
          notes.push(note)
          end = Math.max(end, note.end + .04)
        }
      }
    }
    const offline = new Offline(2, Math.ceil(end * 44100), 44100)
    const mix = mixer(offline)
    notes.sort((a, b) => a.t - b.t)
    try {
      for (const note of notes) mix.add(note)
      const result = await offline.startRendering()
      return new Blob([wav(result)], { type: 'audio/wav' })
    } finally {
      mix.disconnect()
    }
  }

  return {
    unlock, on, setKit, hit, set, halt, pos, drain, tapTime, beatError, render,
    play: options => begin(options),
    stop: () => stop(),
    clip({ bars = 1, tail = .4, ...options }) {
      return new Promise(resolve => begin({ ...options, loops: bars, tail }, resolve))
    },
    crowd: (inst, n, options = {}) => hit(inst, { ...options, crowd: n }),
    now: () => now(),
    level: () => state === 'running' ? bus.level() : 0,
    get playing() { return !!session },
    get state() { return state },
    get tag() { return current(now())?.c.tag }
  }
}
