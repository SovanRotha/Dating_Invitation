/** Small sound effects made in the browser, so there are no files to download. */
export type SoundName = "pop" | "chime" | "paper" | "sparkle" | "crack" | "yes" | "soft";

let context: AudioContext | null = null;

function tone(ctx: AudioContext, freq: number, at: number, length: number, gain: number, type: OscillatorType = "sine") {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const start = ctx.currentTime + at;
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0, start);
  amp.gain.linearRampToValueAtTime(gain, start + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + length);
}

function noise(ctx: AudioContext, length: number, freq: number, gain: number) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * length), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2;
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const amp = ctx.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = freq;
  amp.gain.value = gain;
  source.connect(filter).connect(amp).connect(ctx.destination);
  source.start();
}

const recipes: Record<SoundName, (ctx: AudioContext) => void> = {
  pop: (c) => { tone(c, 520, 0, 0.12, 0.12); tone(c, 780, 0.05, 0.14, 0.08); },
  chime: (c) => [784, 988, 1175].forEach((f, i) => tone(c, f, i * 0.08, 0.6, 0.08)),
  soft: (c) => { tone(c, 392, 0, 0.3, 0.08); tone(c, 330, 0.12, 0.4, 0.06); },
  paper: (c) => noise(c, 0.35, 3200, 0.25),
  crack: (c) => { noise(c, 0.09, 1800, 0.6); setTimeout(() => noise(c, 0.12, 1200, 0.45), 90); },
  sparkle: (c) => [1319, 1568, 1976, 2637].forEach((f, i) => tone(c, f, i * 0.06, 0.5, 0.045)),
  yes: (c) => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(c, f, i * 0.1, 1.1, 0.09)),
};

export function playSound(name: SoundName): void {
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    recipes[name](context);
  } catch {
    // Sound is decoration. Without it everything still works.
  }
}
