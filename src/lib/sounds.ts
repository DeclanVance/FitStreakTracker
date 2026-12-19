// Tiny Web Audio helper: playful, subtle sounds synthesized on the fly.
// No audio files, works offline. Fails silently wherever audio is
// unavailable or blocked (e.g. before the first user gesture).

let ctx: AudioContext | null = null;

function getContext(): AudioContext | null {
  try {
    if (!ctx) {
      const Ctx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      ctx = new Ctx();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(
  freq: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine',
): void {
  const audio = getContext();
  if (!audio) return;
  try {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const start = audio.currentTime + startOffset;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  } catch {
    // audio unavailable; stay silent
  }
}

// Soft "boop" matching the sneaker's bounce, pitch rising slightly like a hop.
export function playBounce(): void {
  tone(392, 0, 0.12, 0.05);
  tone(523.25, 0.06, 0.14, 0.045);
}

// Cheerful two-note pop when an item is logged.
export function playPop(): void {
  tone(523.25, 0, 0.12, 0.06);
  tone(783.99, 0.09, 0.16, 0.055);
}
