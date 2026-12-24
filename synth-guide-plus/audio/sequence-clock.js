const lookAheadSeconds = 0.72;

export function sequenceEvents(pattern, start, rate) {
  const beat = 60 / pattern.bpm;
  const events = [];
  for (const [index, [at, note, length]] of pattern.notes.entries()) {
    events.push({ time: at * beat, kind: 'on', note, index });
    // Library durations are sounding lengths, with the articulation gap already applied.
    events.push({ time: (at + length) * beat, kind: 'off', index });
  }
  for (const [drum, hits] of pattern.drums.entries()) {
    for (const at of hits) {
      events.push({ time: at * beat, kind: 'drum', drum, accent: pattern.accent ?? 1 });
    }
  }
  events.sort((a, b) => a.time - b.time);
  const cycleLength = pattern.beats * beat, loops = pattern.loops ?? Infinity;   // loops: how many times the pattern is played
  let position = 0, cycle = 0;
  return {
    cycleLength,
    next(now) {
      const batch = [];
      if (!events.length) return batch;
      if (now - start > (cycle + 2) * cycleLength) {
        cycle = Math.max(cycle, Math.floor((now - start) / cycleLength) - 1);
        position = 0;
      }
      while (cycle < loops) {
        const event = events[position];
        const time = start + cycle * cycleLength + event.time;
        if (time > now + lookAheadSeconds) break;
        if (time >= now - 0.012 || event.kind === 'off') {
          batch.push({ ...event, time, id: 'seq:' + cycle + ':' + event.index, frame: Math.round(time * rate) });
        }
        if (++position === events.length) {
          position = 0;
          cycle++;
        }
      }
      return batch;
    }
  };
}
