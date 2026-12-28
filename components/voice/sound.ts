/** The two sounds of the mixer, made from numbers, so there is no file to load. */

const RATE = 44100;
const BEAT = 0.42;

/** Adds a note that fades, to samples that repeat. `parts` are its overtones: how high, how loud, how long. */
function note(samples: Float32Array, at: number, pitch: number, loud: number, parts: [number, number, number][]) {
  const start = Math.round(at * RATE);
  for (const [times, share, length] of parts) {
    const count = Math.min(samples.length, Math.round(length * 5 * RATE));
    const step = (2 * Math.PI * pitch * times) / RATE;
    for (let i = 0; i < count; i++) {
      // The first few milliseconds rise, or it would click.
      const shape = Math.min(1, i / 180) * Math.exp(-i / (length * RATE));
      samples[(start + i) % samples.length] += Math.sin(step * i) * shape * loud * share;
    }
  }
}

const hertz = (key: number) => 440 * 2 ** ((key - 69) / 12);

export function makeSong(audio: BaseAudioContext) {
  const chords = [[45, 60, 64, 67], [41, 60, 65, 69], [48, 60, 64, 67], [43, 59, 62, 67]];
  const buffer = audio.createBuffer(1, Math.round(chords.length * 4 * BEAT * RATE), RATE);
  const samples = buffer.getChannelData(0);
  chords.forEach(([bass, ...keys], bar) => {
    const at = bar * 4 * BEAT;
    for (const beat of [0, 1.5, 2.5]) note(samples, at + beat * BEAT, hertz(bass), 0.5, [[1, 1, 0.28], [2, 0.3, 0.12]]);
    for (let i = 0; i < 8; i++) {
      const key = keys[[0, 1, 2, 1, 0, 2, 1, 2][i]] + (i % 4 === 3 ? 12 : 0);
      note(samples, at + (i * BEAT) / 2, hertz(key), 0.24, [[1, 1, 0.22], [3, 0.18, 0.07]]);
    }
  });
  return buffer;
}

export function makeBell(audio: BaseAudioContext) {
  const buffer = audio.createBuffer(1, RATE * 4, RATE);
  note(buffer.getChannelData(0), 0, 880, 0.4, [[1, 1, 0.7], [2.76, 0.5, 0.4], [5.4, 0.25, 0.18], [8.9, 0.12, 0.08]]);
  return buffer;
}
