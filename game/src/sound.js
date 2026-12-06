// A pocket orchestra: three tiny WebAudio gestures and a soft room tone.
// Everything is synthesized, nothing is fetched, and silence is the
// fallback whenever audio is unavailable.
let audio = null;

function ensure() {
  if (audio) return audio;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audio = new Ctx();
  } catch {
    return null;
  }
  return audio;
}

function tone(freq, start, length, type, gainValue) {
  const ctx = ensure();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime + start);
    gain.gain.linearRampToValueAtTime(gainValue, ctx.currentTime + start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + length);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + start);
    osc.stop(ctx.currentTime + start + length + 0.05);
  } catch {
    // A quiet room is better than a crashed one.
  }
}

/** Unlock audio on the first gesture; browsers insist on one. */
export function unlockSound() {
  const ctx = ensure();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

export function playClick() {
  tone(620, 0, 0.07, 'triangle', 0.06);
}

export function playChime() {
  tone(880, 0, 0.5, 'sine', 0.1);
  tone(1318, 0.12, 0.6, 'sine', 0.08);
}

export function playCreak() {
  tone(140, 0, 0.5, 'sawtooth', 0.05);
  tone(96, 0.1, 0.6, 'sawtooth', 0.05);
}

export function playFanfare() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.13, 0.5, 'triangle', 0.09));
}
