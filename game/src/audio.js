// Tiny WebAudio blips, no assets: a pick tick, a two-note forge, a low wrong
// buzz, and a descending timeout sigh. Silent until the first user gesture
// creates the audio context, and a mute toggle silences it.
export function createAudio() {
  let context = null;
  let muted = false;

  function ensure() {
    if (context === null) {
      try {
        const Ctor = window.AudioContext ?? window.webkitAudioContext;
        context = new Ctor();
      } catch {
        context = null;
      }
    }
    if (context !== null && context.state === 'suspended') context.resume();
    return context;
  }

  function blip(freq, seconds, when, type = 'sine', gain = 0.08) {
    const ctx = ensure();
    if (ctx === null || muted) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, ctx.currentTime + when);
    amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + seconds);
    osc.connect(amp).connect(ctx.destination);
    osc.start(ctx.currentTime + when);
    osc.stop(ctx.currentTime + when + seconds + 0.02);
  }

  return {
    unlock() { ensure(); },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    get muted() { return muted; },
    pick() { blip(660, 0.06, 0); },
    forge() { blip(523, 0.09, 0); blip(784, 0.12, 0.09); },
    correct() { blip(523, 0.1, 0); blip(659, 0.1, 0.09); blip(784, 0.16, 0.18); },
    wrong() { blip(180, 0.18, 0, 'sawtooth', 0.05); },
    timeout() { blip(392, 0.12, 0); blip(262, 0.2, 0.12); },
  };
}
