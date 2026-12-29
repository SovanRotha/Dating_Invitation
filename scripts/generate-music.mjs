// Writes three short original music-box pieces to public/music, so the site has
// royalty-free music from the start. Needs macOS (afconvert makes the .m4a files).
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const RATE = 32000;
const OUT = path.resolve("public/music");
mkdirSync(OUT, { recursive: true });
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Each piece: tempo, chords (one per bar, MIDI notes) and an 8-step melody per bar (null = rest).
const PIECES = {
  "first-light": {
    bpm: 72,
    chords: [[48,55,64],[45,52,60],[41,53,57],[43,50,59],[48,55,64],[45,52,60],[41,53,57],[43,50,59]],
    melody: [
      [76,null,79,null,84,null,83,79],[81,null,null,76,null,72,null,null],[77,null,81,null,84,null,81,77],[79,null,null,74,null,null,null,null],
      [76,null,79,null,84,null,88,86],[84,null,null,81,null,76,null,null],[77,76,74,null,72,null,69,null],[74,null,null,null,71,null,null,null],
    ],
  },
  "slow-walk-home": {
    bpm: 64,
    chords: [[50,57,66],[47,54,62],[43,55,59],[45,52,61],[50,57,66],[42,54,57],[43,55,59],[45,52,61]],
    melody: [
      [78,null,null,81,null,null,86,null],[85,null,83,null,78,null,null,null],[79,null,null,83,null,null,86,null],[85,null,null,null,81,null,null,null],
      [90,null,null,86,null,null,81,null],[85,null,81,null,78,null,null,null],[79,null,78,null,74,null,71,null],[76,null,null,null,73,null,null,null],
    ],
  },
  "paper-hearts": {
    bpm: 84,
    chords: [[41,53,60],[48,55,64],[50,57,65],[46,53,62],[41,53,60],[48,55,64],[46,53,62],[46,53,62]],
    melody: [
      [81,84,null,89,null,84,81,null],[79,null,84,null,88,null,84,null],[81,86,null,89,null,86,null,81],[82,null,86,null,89,null,null,null],
      [93,null,89,null,84,null,81,null],[88,null,84,null,79,null,null,null],[82,null,81,null,77,null,74,null],[77,null,null,null,null,null,null,null],
    ],
  },
};

for (const [name, piece] of Object.entries(PIECES)) {
  const step = 60 / piece.bpm / 2;
  const bar = step * 8;
  const rounds = 3;
  const total = Math.ceil((bar * piece.chords.length * rounds + 4) * RATE);
  const dry = new Float64Array(total);

  const note = (midi, at, gain, decay, soft) => {
    const f = hz(midi);
    const start = Math.floor(at * RATE);
    const length = Math.min(Math.floor(decay * 4 * RATE), total - start);
    for (let i = 0; i < length; i++) {
      const t = i / RATE;
      const env = Math.min(1, t / 0.006) * Math.exp(-t / decay);
      const w = 2 * Math.PI * f * t;
      const tone = soft
        ? Math.sin(w) + 0.3 * Math.sin(2 * w) * Math.exp(-t * 2)
        : Math.sin(w) + 0.35 * Math.sin(3 * w) * Math.exp(-t * 6) + 0.12 * Math.sin(5.4 * w) * Math.exp(-t * 14);
      dry[start + i] += tone * env * gain;
    }
  };

  for (let r = 0; r < rounds; r++) {
    piece.chords.forEach((chord, b) => {
      const at = (r * piece.chords.length + b) * bar;
      const [low, mid, high] = chord;
      [low, mid, high, mid + 12, high, mid, high, mid].forEach((m, i) => note(m, at + i * step, i === 0 ? 0.2 : 0.085, 0.9, true));
      // The first round holds the melody back for two bars, as an introduction.
      if (r === 0 && b < 2) return;
      piece.melody[b].forEach((m, i) => m !== null && note(r === 1 && i === 7 ? m + 12 : m, at + i * step, 0.13, 0.7, false));
    });
  }

  // A small stereo echo gives the notes a room to ring in.
  const data = Buffer.alloc(44 + total * 4);
  data.write("RIFF", 0); data.writeUInt32LE(36 + total * 4, 4); data.write("WAVEfmt ", 8);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(2, 22);
  data.writeUInt32LE(RATE, 24); data.writeUInt32LE(RATE * 4, 28); data.writeUInt16LE(4, 32); data.writeUInt16LE(16, 34);
  data.write("data", 36); data.writeUInt32LE(total * 4, 40);
  const echo = (i, times) => times.reduce((sum, [s, g]) => sum + (dry[i - Math.floor(s * RATE)] ?? 0) * g, 0);
  for (let i = 0; i < total; i++) {
    const fade = Math.min(1, (total - i) / (3 * RATE));
    const l = dry[i] + echo(i, [[0.071, 0.25], [0.193, 0.2], [0.347, 0.13]]);
    const r = dry[i] + echo(i, [[0.097, 0.25], [0.229, 0.2], [0.401, 0.13]]);
    data.writeInt16LE(Math.round(Math.tanh(l * 0.9) * fade * 30000), 44 + i * 4);
    data.writeInt16LE(Math.round(Math.tanh(r * 0.9) * fade * 30000), 46 + i * 4);
  }
  const wav = path.join(OUT, `${name}.wav`);
  writeFileSync(wav, data);
  execFileSync("afconvert", ["-f", "m4af", "-d", "aac", "-b", "96000", wav, path.join(OUT, `${name}.m4a`)]);
  rmSync(wav);
  console.log(`${name}.m4a  ${(total / RATE).toFixed(0)}s`);
}
