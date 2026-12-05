import { noiseGenerator } from './synth-dsp.js';

export function drumSamples(rate) {
  const noise = noiseGenerator(0x55ab82cf);
  return [0.46, 0.28, 0.115].map((duration, drum) => {
    const data = new Float32Array(Math.round(duration * rate));
    let phase = 0, low = 0, smooth = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / rate;
      const white = noise();
      low += (white - low) * 0.14;
      smooth += (white - smooth) * 0.48;
      let sound;
      if (drum === 0) {
        phase += (46 + 126 * Math.exp(-t / 0.031)) * 2 * Math.PI / rate;
        sound = 0.68 * Math.sin(phase) * Math.exp(-t / 0.094)
          + 0.09 * (white - low) * Math.exp(-t / 0.006);
      } else if (drum === 1) {
        const body = Math.sin(2 * Math.PI * (184 * t + 0.42 * (1 - Math.exp(-t * 45))))
          + 0.46 * Math.sin(2 * Math.PI * 289 * t);
        sound = 0.24 * body * Math.exp(-t / 0.043) + 0.44 * (white - low) * Math.exp(-t / 0.058);
      } else {
        const metal = [3217, 4679, 6091, 7519, 8187].reduce((sum, hz, index) =>
          sum + Math.sin(2 * Math.PI * hz * t + index * 1.3), 0);
        sound = (0.25 * (white - smooth) + 0.028 * metal) * Math.exp(-t / 0.025);
      }
      data[i] = sound * Math.min(1, i / (rate * 0.001), (data.length - i) / (rate * 0.009));
    }
    return data;
  });
}

export function roomImpulse(rate) {
  const reflections = [[0.012, 0.43], [0.019, -0.32], [0.029, 0.25], [0.041, 0.20], [0.061, -0.11]];
  const noise = noiseGenerator(0x7c7684ef);
  const data = new Float32Array(Math.round(rate * 0.45));
  let low = 0;
  for (let i = 0; i < data.length; i++) {
    const t = i / rate;
    low += (noise() - low) * 0.21;
    data[i] = low * 0.028 * (1 - Math.exp(-t / 0.011)) * (1 - t / 0.45) ** 3;
  }
  for (const [time, strength] of reflections) data[Math.round(rate * time)] += strength;
  return data;
}
