let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioContext) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioContext = new Ctor();
  }
  if (audioContext.state === "suspended") {
    void audioContext.resume();
  }
  return audioContext;
}

interface BeepOptions {
  frequency?: number;
  duration?: number;
  type?: OscillatorType;
  volume?: number;
}

export function playBeep({ frequency = 440, duration = 0.03, type = "square", volume = 0.05 }: BeepOptions = {}) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.value = frequency;

  const now = ctx.currentTime;
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start(now);
  oscillator.stop(now + duration);
}

export function playKeystroke() {
  playBeep({ frequency: 800 + Math.random() * 200, duration: 0.02, type: "square", volume: 0.04 });
}

export function playConfirm() {
  playBeep({ frequency: 220, duration: 0.15, type: "sawtooth", volume: 0.06 });
}
