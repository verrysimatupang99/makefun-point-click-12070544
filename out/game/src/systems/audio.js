export class KostAudio {
  constructor() {
    this.context = null;
    this.master = null;
    this.rainGain = null;
    this.enabled = true;
    this.started = false;
  }

  ensure() {
    if (!this.enabled) return null;
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return null;
    if (!this.context) {
      this.context = new AudioContextCtor();
      this.master = this.context.createGain();
      this.master.gain.value = 0.34;
      this.master.connect(this.context.destination);
      this.startRain();
    }
    if (this.context.state === 'suspended') this.context.resume();
    return this.context;
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (this.master) this.master.gain.value = enabled ? 0.34 : 0;
    if (enabled) this.ensure();
  }

  startRain() {
    if (!this.context || this.started) return;
    this.started = true;
    const length = this.context.sampleRate * 2;
    const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      last = last * 0.82 + white * 0.18;
      data[i] = last * 0.8 + white * 0.12;
    }
    const source = this.context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const low = this.context.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = 1350;
    const high = this.context.createBiquadFilter();
    high.type = 'highpass';
    high.frequency.value = 180;
    this.rainGain = this.context.createGain();
    this.rainGain.gain.value = 0.075;
    source.connect(low);
    low.connect(high);
    high.connect(this.rainGain);
    this.rainGain.connect(this.master);
    source.start();
  }

  tone(frequency, duration, type = 'sine', volume = 0.08, when = 0) {
    const context = this.ensure();
    if (!context || !this.enabled) return;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, context.currentTime + when);
    gain.gain.setValueAtTime(0.0001, context.currentTime + when);
    gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + when + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + when + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(context.currentTime + when);
    osc.stop(context.currentTime + when + duration + 0.04);
  }

  noiseBurst(duration = 0.12, volume = 0.06, frequency = 900) {
    const context = this.ensure();
    if (!context || !this.enabled) return;
    const length = Math.max(1, Math.floor(context.sampleRate * duration));
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const source = context.createBufferSource();
    source.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    const gain = context.createGain();
    gain.gain.value = volume;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    source.start();
  }

  play(name) {
    if (!this.enabled) return;
    const patterns = {
      click: () => this.tone(520, 0.055, 'triangle', 0.035),
      look: () => this.tone(340, 0.07, 'sine', 0.032),
      clue: () => { this.tone(470, 0.08, 'sine', 0.045); this.tone(705, 0.11, 'sine', 0.032, 0.055); },
      take: () => { this.noiseBurst(0.08, 0.035, 1500); this.tone(620, 0.1, 'triangle', 0.04, 0.025); },
      use: () => { this.noiseBurst(0.12, 0.045, 700); this.tone(420, 0.12, 'triangle', 0.045, 0.035); },
      wrong: () => { this.tone(155, 0.13, 'sawtooth', 0.035); this.tone(116, 0.12, 'sawtooth', 0.025, 0.06); },
      locked: () => { this.noiseBurst(0.07, 0.055, 420); this.tone(150, 0.06, 'square', 0.025, 0.04); },
      dialogue: () => this.tone(390, 0.06, 'sine', 0.025),
      power: () => { this.tone(110, 0.22, 'sawtooth', 0.035); this.tone(440, 0.2, 'sine', 0.04, 0.1); this.tone(880, 0.16, 'sine', 0.025, 0.2); },
      ending: () => { [262, 330, 392, 523].forEach((note, index) => this.tone(note, 0.42, 'sine', 0.045, index * 0.12)); },
    };
    (patterns[name] ?? patterns.click)();
  }
}
