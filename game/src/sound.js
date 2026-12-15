// Tiny WebAudio sound effects, synthesised so the game ships no audio files.
// Every call is a no-op until the first user gesture unlocks the context.
let ctx = null;

export function unlockAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return;
  }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    ctx = null;
  }
}

function tone(freq, start, length, type, gain) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.02);
}

export function soundFind(combo) {
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.14);
}

export function soundWrong() {
  tone(196, 0, 0.22, 'triangle', 0.16);
  tone(147, 0.08, 0.26, 'triangle', 0.14);
}

export function soundHint() {
  tone(880, 0, 0.14, 'sine', 0.1);
  tone(1174, 0.1, 0.2, 'sine', 0.1);
}

export function soundClear() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.11, 0.34, 'sine', 0.15));
}

export function soundOver() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.16, 0.36, 'triangle', 0.14));
}

export function soundTick() {
  tone(1046, 0, 0.06, 'square', 0.045);
}
