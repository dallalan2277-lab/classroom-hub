// 공유 주소의 비트 순서
export const INSTRUMENTS = ['openHat', 'closedHat', 'clap', 'snare', 'kick']
export const EXTRA = ['pedalHat', 'tomHigh', 'tomMid', 'floorTom', 'crash', 'stomp', 'rim', 'click', 'clickHi']
export const drums = [...INSTRUMENTS, ...EXTRA]

const lengths = {
  kick: .82, snare: .58, clap: .44, openHat: 1.12, closedHat: .17, pedalHat: .25,
  tomHigh: .67, tomMid: .78, floorTom: 1.05, crash: 3.2, stomp: .65, rim: .23,
  click: .085, clickHi: .085
}
const tau = 2 * Math.PI

// 감쇠하는 공명 하나. 처음에만 음높이가 빠르게 내려간다.
function mode(data, sr, hz, amp, decay, bend = 0, fall = .018, phase = 0) {
  if (hz >= sr * .48) return
  const step = tau * hz / sr
  const down = Math.exp(-1 / (sr * fall))
  const damp = Math.exp(-1 / (sr * decay))
  const end = Math.min(data.length, Math.ceil(7 * decay * sr))
  for (let i = 0; i < end; i++) {
    data[i] += amp * Math.sin(phase)
    phase += step * (1 + bend)
    amp *= damp
    bend *= down
  }
}

// 두 저역 통과 필터의 차로 주파수 대역을 고른다.
function noise(data, sr, lo, hi, amp, decay, offset = 0, flutter = 0) {
  const a = 1 - Math.exp(-tau * lo / sr), b = 1 - Math.exp(-tau * hi / sr)
  const damp = Math.exp(-1 / (sr * decay))
  const start = Math.round(offset * sr)
  const end = Math.min(data.length, start + Math.ceil(7 * decay * sr))
  let low = 0, high = 0
  for (let i = start; i < end; i++) {
    const x = Math.random() * 2 - 1
    low += a * (x - low)
    high += b * (x - high)
    const swell = flutter ? 1 + .19 * Math.sin(i * tau * flutter / sr) : 1
    data[i] += (high - low) * amp * swell
    amp *= damp
  }
}

function synth(ctx, kit, inst, variant) {
  const sr = ctx.sampleRate
  const buffer = ctx.createBuffer(1, Math.ceil(sr * lengths[inst]), sr)
  const data = buffer.getChannelData(0)
  const strong = variant >= 2
  const bright = strong ? 1 : .56
  const pitch = (variant % 2 ? .988 : 1.012) * (strong ? 1.012 : .99)
  const electronic = kit === 'electro'
  const body = kit === 'body'
  const ring = (f, ...args) => mode(data, sr, pitch * f, ...args)
  const hiss = (...args) => noise(data, sr, ...args)
  let peak = .66

  if (inst === 'stomp' || (body && inst === 'kick')) {
    // 뒤꿈치와 발바닥, 뒤이어 울리는 나무 바닥
    ring(74, .81, .092, .28)
    ring(119, .46, .067, .13)
    ring(183, .24, .102)
    ring(308, .16, .043)
    hiss(80, 850, 2.9, .052)
    hiss(480, 3900, 1.25 * bright, .019, .012)
    peak = .86
  } else if (inst === 'kick') {
    ring(electronic ? 49 : 56, 1, electronic ? .164 : .107, electronic ? 2.9 : 1.65, .016)
    if (!electronic) {
      ring(91, .39, .069, .65)
      ring(143, .22, .048, .53)
      ring(217, .12, .038, .22)
      hiss(140, 620, .9, .038)
    }
    ring(1370, .13 * bright, .004, .62, .002)
    hiss(1150, 5400, .83 * bright, .007)
    peak = .9
  } else if (inst === 'clap' || (body && inst === 'snare')) {
    const spacing = electronic ? .011 : inst === 'snare' ? .004 : .008
    for (let i = 0; i < 4; i++) {
      const at = spacing * i * (electronic ? 1 : .86 + Math.random() * .3)
      hiss(740, electronic ? 2400 : 3600, 2.2 - i * .23, .006, at)
      hiss(2400, 8100, bright * .73, .005, at)
    }
    hiss(530, 3700, 1.18, electronic ? .088 : .06, 3 * spacing)
    ring(body ? 640 : 910, .21, .022, .22)
    peak = .8
  } else if (inst === 'snare') {
    ring(electronic ? 181 : 197, .88, .063, .17)
    ring(electronic ? 329 : 322, .55, .044, .11)
    if (!electronic) {
      ring(448, .2, .034, .06)
      ring(736, .17, .028)
    }
    hiss(320, 2450, 1.05, .064)
    hiss(1800, 11200, 1.35 * bright, electronic ? .093 : .077, .002)
    hiss(1300, 7100, 1.14, .012)
    peak = .84
  } else if (inst.endsWith('Hat') || inst === 'crash') {
    const crash = inst === 'crash', open = inst === 'openHat'
    const decay = crash ? .54 : open ? .197 : inst === 'pedalHat' ? .038 : .022
    // 불규칙한 금속 부분음과 서로 다른 감쇠의 마찰음
    const freqs = electronic ? [3197, 4531, 5917, 7349, 8633, 10439] :
      [2711, 3889, 5209, 5663, 6491, 7207, 8179, 9137, 10211, 11651, 13147]
    for (const f of freqs) {
      ring(f * (crash ? .73 : 1), electronic ? .14 : .063,
        decay * (.42 + Math.random() * .59), 0, .01, Math.random() * tau)
    }
    hiss(crash ? 1380 : 4690, 18900, electronic ? .7 : 1.55, decay, 0, open || crash ? 13 : 0)
    hiss(3160, 16500, 1.12 * bright, .012)
    if (crash) hiss(2600, 14000, 1.1, .36, .029, 7)
    if (inst === 'pedalHat') ring(1240, .18, .027)
    peak = crash ? .61 : open ? .48 : .4
  } else if (inst.startsWith('tom') || inst === 'floorTom') {
    const f = { tomHigh: 163, tomMid: 121, floorTom: 82 }[inst]
    ring(f, 1, 14 / f, electronic ? .75 : .27, .037)
    ring(f * 1.59, electronic ? .14 : .47, 8 / f, .19)
    ring(f * 2.17, .21, .042, .19)
    hiss(750, 5400, .88 * bright, .014)
    peak = .82
  } else if (inst === 'rim') {
    ring(463, .67, .029)
    ring(1177, .86, .021)
    ring(1799, .52, .014)
    hiss(1200, 6200, 1.2, .009)
  } else {
    const f = inst === 'clickHi' ? 1440 : 960
    mode(data, sr, f, 1, .012)
    mode(data, sr, f * 1.58, .32, .007)
    peak = .38
  }

  let high = .001
  for (let i = 0; i < data.length; i++) {
    data[i] *= Math.min(1, i / (sr * .00045), (data.length - 1 - i) / (sr * .015))
    high = Math.max(high, Math.abs(data[i]))
  }
  for (let i = 0; i < data.length; i++) data[i] *= peak / high
  return buffer
}

// 악기마다 두 세기 × 두 변주를 한 번에 굽는다. 그동안에는 원음을 바로 쓴다.
async function bake(ctx, Offline, kit, inst, variants) {
  const size = Math.ceil(ctx.sampleRate * lengths[inst])
  const off = new Offline(1, 4 * size, ctx.sampleRate)
  for (let i = 0; i < 4; i++) {
    const raw = variants[i] ??= synth(ctx, kit, inst, i)
    const source = off.createBufferSource()
    source.buffer = raw
    source.connect(off.destination)
    // 작은 연습실의 초기 반사음
    if (kit !== 'electro' && !inst.startsWith('click')) {
      for (const [lag, volume] of [[.009, .1], [.017, .074], [.026, .05]]) {
        const echo = off.createBufferSource(), gain = off.createGain()
        echo.buffer = raw
        gain.gain.value = volume
        echo.connect(gain)
        gain.connect(off.destination)
        echo.start(i * size / ctx.sampleRate + lag, 0, raw.duration - lag)
      }
    }
    source.start(i * size / ctx.sampleRate)
    await new Promise(resolve => setTimeout(resolve, 0))
  }
  const result = await off.startRendering()
  const samples = result.getChannelData(0)
  for (let i = 0; i < 4; i++) {
    const buffer = ctx.createBuffer(1, size, ctx.sampleRate)
    buffer.getChannelData(0).set(samples.subarray(i * size, (i + 1) * size))
    variants[i] = buffer
  }
}

function keyboard(ctx, voice) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  const harmonics = voice === 'bass' ? [.63, .19, .08] :
    voice === 'pluck' ? [.52, .22, .04, .09, .05] : [.58, .14, .072, .025]
  for (let k = 0; k < harmonics.length; k++) {
    const step = tau * 132 * (k + 1) / ctx.sampleRate
    for (let i = 0; i < data.length; i++) data[i] += harmonics[k] * Math.sin(i * step)
  }
  return buffer
}

export function voiceBank(ctx, Offline, readKit) {
  const dry = new Map(), samples = new Map(), keys = new Map()
  const loading = new Map(), baking = new Map(), last = new Map()
  let retired = false

  function variants(kit, inst) {
    const key = kit + inst
    if (!dry.has(key)) dry.set(key, [])
    return dry.get(key)
  }

  async function warm(kit) {
    if (!Offline) return
    for (const inst of drums) {
      if (retired) return
      try {
        await bake(ctx, Offline, kit, inst, variants(kit, inst))
      } catch { return } // 오프라인 장치가 없으면 필요한 원음만 생성
    }
  }

  function prepare(kit) {
    if (!baking.has(kit)) baking.set(kit, warm(kit))
    if (!loading.has(kit)) loading.set(kit, readKit(ctx, kit).then(value => samples.set(kit, value)))
    return loading.get(kit)
  }

  function drum(kit, inst, vel) {
    const key = kit + inst
    const layer = samples.get(kit)?.[inst]?.find(l => vel <= l.maxVel)
    if (layer?.files.length) {
      const index = layer.files.findIndex(f => f.name === last.get(key))
      const file = layer.files[(index + 1) % layer.files.length]
      last.set(key, file.name)
      return { buffer: file.buffer, gain: layer.gain }
    }
    const pool = variants(kit, inst)
    const index = (vel > .65 ? 2 : 0) + (last.get(key) % 2 === 0 ? 1 : 0)
    last.set(key, index)
    return { buffer: pool[index] ??= synth(ctx, kit, inst, index), gain: 1 }
  }

  function tone(voice) {
    if (!keys.has(voice)) keys.set(voice, keyboard(ctx, voice))
    return keys.get(voice)
  }

  return { prepare, drum, tone, ready: kit => baking.get(kit), retire() { retired = true } }
}

export function sounds(bank, part) {
  const { inst, t, kit, vel, gain, rate = 1, pan = 0, crowd = 1, spread } = part
  if (part.voice) {
    const buffer = bank.tone(part.voice)
    const frequency = 440 * 2 ** ((part.midi - 69) / 12)
    return [{ ...part, buffer, rate: frequency / 132, gain: .36 * vel, pan, end: t + part.len + .14 }]
  }
  const people = Math.min(200, Math.max(1, Math.round(crowd)))
  const count = Math.min(24, people)
  const width = Math.log(people) / Math.log(200)
  const span = spread ?? (.014 + .091 * width)
  const result = []
  for (let i = 0; i < count; i++) {
    const jitter = () => Math.random() * 2 - 1
    const speed = rate * (1 + jitter() * .115 * width)
    const balance = Math.max(-1, Math.min(1, pan + jitter() * .89 * width))
    const strength = Math.min(1, vel * (1 + jitter() * .24 * width))
    const start = t + (i ? span * (i + .38 * jitter()) / count : 0)
    const sample = bank.drum(kit, inst, strength)
    const volume = gain * sample.gain * strength * (1 + width * .52) / Math.sqrt(count)
    result.push({ inst, buffer: sample.buffer, t: start, rate: speed, pan: balance,
      gain: volume, end: start + sample.buffer.duration / speed })
  }
  return result
}

// 실시간과 저장용이 같은 출력단을 쓴다. 작은 소리는 그대로, 큰 소리만 부드럽게 제한한다.
function output(ctx) {
  const input = ctx.createGain()
  const limiter = ctx.createWaveShaper()
  const curve = new Float32Array(8193)
  input.gain.value = .25
  for (let i = 0; i < curve.length; i++) {
    const x = (i / 4096 - 1) * 4
    curve[i] = Math.abs(x) <= .55 ? x : Math.sign(x) * (.55 + .335 * Math.tanh((Math.abs(x) - .55) / .335))
  }
  limiter.curve = curve
  input.connect(limiter)
  limiter.connect(ctx.destination)
  return { input, limiter }
}

export function mixer(ctx, offset = 0) {
  const { input, limiter } = output(ctx)
  const live = new Set(), fading = new Set(), hats = new Set()
  let analyser, meter

  // 예약이 바뀌면 아직 닫히지 않은 하이햇의 감쇠도 되돌린다.
  function choke(open) {
    let at = Infinity
    for (const h of hats) {
      if (h.inst !== 'openHat' && h.t >= open.t && h.t < open.end) at = Math.min(at, h.t)
    }
    if (open.choke === at || open.choke < ctx.currentTime) return
    const p = open.volume.gain
    p.cancelScheduledValues(open.t)
    p.setValueAtTime(open.gain, open.t)
    if (Number.isFinite(at)) {
      p.setValueAtTime(open.gain, at)
      p.linearRampToValueAtTime(0, at + .03)
    }
    open.choke = at
  }

  function add(note) {
    const source = ctx.createBufferSource(), volume = ctx.createGain()
    const { buffer, rate, gain, pan, voice, inst } = note
    const t = Math.max(ctx.currentTime, note.t - offset), end = t + note.end - note.t
    const panner = pan && ctx.createStereoPanner ? ctx.createStereoPanner() : null
    source.buffer = buffer
    source.playbackRate.value = rate
    source.connect(volume)
    if (panner) {
      panner.pan.value = pan
      volume.connect(panner)
      panner.connect(input)
    } else volume.connect(input)
    volume.gain.value = gain
    if (voice) {
      source.loop = true
      const attack = voice === 'keys' ? .014 : .005
      const decay = voice === 'pluck' ? .21 : voice === 'keys' ? .95 : 1.6
      const p = volume.gain
      p.setValueAtTime(0, t)
      p.linearRampToValueAtTime(gain, t + attack)
      p.exponentialRampToValueAtTime(Math.max(.0001, gain * Math.exp(-note.len / decay)), t + note.len)
      p.linearRampToValueAtTime(0, end)
    }
    const item = { t, end, gain, volume, source, inst, choke: Infinity }
    live.add(item)
    function release() {
      live.delete(item)
      fading.delete(item)
      hats.delete(item)
      source.onended = null
      source.disconnect()
      volume.disconnect()
      panner?.disconnect()
    }
    item.release = release
    source.onended = release
    if (inst.endsWith('Hat')) {
      hats.add(item)
      if (inst === 'openHat') choke(item)
      else for (const hat of hats) if (hat.inst === 'openHat') choke(hat)
    }
    source.start(t)
    if (voice) source.stop(end)
    return item
  }

  function cancel(items = live, immediate = false) {
    const now = ctx.currentTime
    if (immediate) for (const item of fading) item.release()
    let rethink = false
    for (const item of items) {
      if (!live.delete(item)) continue
      const { t, source, volume, inst } = item
      if (hats.delete(item) && inst !== 'openHat' && t >= now) rethink = true
      const cut = immediate || t >= now || ctx.state !== 'running'
      if (!cut) {
        fading.add(item)
        const p = volume.gain
        if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(now)
        else {
          const value = p.value
          p.cancelScheduledValues(now)
          p.setValueAtTime(value, now)
        }
        p.linearRampToValueAtTime(0, now + .009)
      }
      try { source.stop(cut ? now : now + .01) } catch { /* 이미 끝난 소리 */ }
      if (cut) item.release()
    }
    if (rethink) for (const hat of hats) if (hat.inst === 'openHat') choke(hat)
  }

  function level() {
    if (!analyser) {
      analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      limiter.connect(analyser)
      meter = new Float32Array(analyser.fftSize)
    }
    analyser.getFloatTimeDomainData(meter)
    let peak = 0
    for (const x of meter) peak = Math.max(peak, Math.abs(x))
    return Math.min(1, peak)
  }

  return { add, cancel, level, disconnect() {
    cancel(live, true)
    input.disconnect()
    limiter.disconnect()
    analyser?.disconnect()
  } }
}
