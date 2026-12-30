// Synthesized Web Audio API tactile sound effects — zero external files needed

class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public tap() {
    this.playTone(520, 0.06, 'triangle', 0.09, 0, 620);
  }

  public checkClue(checked: boolean) {
    if (checked) {
      this.playTone(587.33, 0.07, 'sine', 0.1, 0, 783.99);
    } else {
      this.playTone(440, 0.06, 'sine', 0.08, 0, 349.23);
    }
  }

  public correct() {
    this.playTone(523.25, 0.11, 'sine', 0.14, 0);
    this.playTone(659.25, 0.13, 'sine', 0.14, 0.06);
    this.playTone(783.99, 0.18, 'triangle', 0.12, 0.12);
  }

  public wrong() {
    this.playTone(210, 0.14, 'sawtooth', 0.09, 0, 155);
    this.playTone(165, 0.18, 'triangle', 0.11, 0.09, 120);
  }

  public unlock() {
    this.playTone(440, 0.09, 'triangle', 0.12, 0);
    this.playTone(554.37, 0.09, 'triangle', 0.12, 0.07);
    this.playTone(659.25, 0.1, 'triangle', 0.13, 0.14);
    this.playTone(880, 0.22, 'sine', 0.14, 0.21);
  }

  public hint() {
    this.playTone(698.46, 0.1, 'sine', 0.11, 0);
    this.playTone(1046.5, 0.2, 'sine', 0.12, 0.08);
  }

  public eliminate() {
    this.playTone(390, 0.08, 'triangle', 0.09, 0, 290);
  }

  public victory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.09, 0.18, 0.28, 0.42, 0.52];
    const durs = [0.12, 0.12, 0.14, 0.18, 0.12, 0.35];
    notes.forEach((n, i) => {
      this.playTone(n, durs[i], i % 2 === 0 ? 'triangle' : 'sine', 0.14, times[i]);
    });
  }

  public candySwap() {
    this.playTone(360, 0.07, 'sine', 0.08, 0, 520);
  }

  public candyPop(combo = 1) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 987.77, 1046.5, 1174.66];
    const base = scale[Math.min(scale.length - 1, Math.max(0, combo - 1))];
    this.playTone(base, 0.11, 'sine', 0.13, 0, base * 1.18);
    this.playTone(base * 1.25, 0.12, 'triangle', 0.1, 0.045, base * 1.5);
  }

  public candySpecial() {
    this.playTone(440, 0.12, 'triangle', 0.14, 0, 880);
    this.playTone(659.25, 0.16, 'sine', 0.14, 0.06, 1318.5);
    this.playTone(1046.5, 0.22, 'triangle', 0.12, 0.12, 1567.98);
  }

  public candyShuffle() {
    this.playTone(392, 0.07, 'triangle', 0.1, 0, 523.25);
    this.playTone(523.25, 0.07, 'triangle', 0.1, 0.07, 659.25);
    this.playTone(659.25, 0.1, 'sine', 0.1, 0.14, 783.99);
  }
}

export const sound = new SoundEngine();
