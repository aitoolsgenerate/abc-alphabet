export type SoundEffect =
  | 'click'
  | 'correct'
  | 'wrong'
  | 'pop'
  | 'flip'
  | 'victory'
  | 'star'
  | 'traceComplete';

class AudioSystem {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private musicStep = 0;
  private musicActive = false;
  private selectedVoice: SpeechSynthesisVoice | null = null;

  public voiceEnabled = true;
  public sfxEnabled = true;
  public musicEnabled = false;
  public speechRate = 0.88;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.pickVoice();
      window.speechSynthesis.addEventListener?.('voiceschanged', () => this.pickVoice());
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private pickVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;
    const english = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
    const preferred =
      english.find((v) => /samantha|google us english|karen|zira|aria|jenny|natural/i.test(v.name)) ||
      english.find((v) => v.lang === 'en-US') ||
      english[0] ||
      voices[0];
    this.selectedVoice = preferred || null;
  }

  public syncSettings(settings: {
    voiceEnabled: boolean;
    sfxEnabled: boolean;
    musicEnabled: boolean;
    speechRate: number;
  }) {
    this.voiceEnabled = settings.voiceEnabled;
    this.sfxEnabled = settings.sfxEnabled;
    this.speechRate = settings.speechRate;
    const shouldPlayMusic = settings.musicEnabled;
    this.musicEnabled = shouldPlayMusic;
    if (shouldPlayMusic && !this.musicActive) {
      this.startMusic();
    } else if (!shouldPlayMusic && this.musicActive) {
      this.stopMusic();
    }
  }

  public speak(text: string, options?: { rate?: number; pitch?: number; interrupt?: boolean }) {
    if (!this.voiceEnabled) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      const synth = window.speechSynthesis;
      const interrupt = options?.interrupt !== false;
      if (interrupt) {
        synth.cancel();
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = options?.rate ?? this.speechRate;
      utterance.pitch = options?.pitch ?? 1.1;
      utterance.volume = 1;
      if (!this.selectedVoice) this.pickVoice();
      if (this.selectedVoice) {
        utterance.voice = this.selectedVoice;
      }
      synth.speak(utterance);
    } catch {
      // Ignore speech errors on restricted devices
    }
  }

  public stopSpeech() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }

  public playSfx(effect: SoundEffect) {
    if (!this.sfxEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const tone = (
      freq: number,
      duration: number,
      type: OscillatorType,
      gainPeak: number,
      startOffset = 0,
      endFreq?: number
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + startOffset + duration);
      }
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.linearRampToValueAtTime(gainPeak, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    switch (effect) {
      case 'click':
        tone(540, 0.07, 'sine', 0.09, 0, 660);
        break;
      case 'flip':
        tone(340, 0.08, 'triangle', 0.08, 0, 520);
        break;
      case 'correct':
        tone(523.25, 0.14, 'triangle', 0.14, 0);
        tone(659.25, 0.14, 'triangle', 0.14, 0.08);
        tone(783.99, 0.24, 'triangle', 0.16, 0.16);
        break;
      case 'wrong':
        tone(280, 0.16, 'sine', 0.11, 0, 210);
        tone(220, 0.22, 'sine', 0.09, 0.12, 180);
        break;
      case 'pop':
        tone(420, 0.06, 'sine', 0.18, 0, 980);
        tone(180, 0.09, 'triangle', 0.14, 0.02, 70);
        break;
      case 'star':
        tone(784, 0.12, 'sine', 0.12, 0);
        tone(1046.5, 0.24, 'sine', 0.14, 0.09);
        break;
      case 'traceComplete':
        tone(523.25, 0.12, 'sine', 0.14, 0);
        tone(659.25, 0.12, 'sine', 0.14, 0.09);
        tone(783.99, 0.14, 'sine', 0.14, 0.18);
        tone(1046.5, 0.3, 'triangle', 0.16, 0.27);
        break;
      case 'victory': {
        const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
        const offsets = [0, 0.1, 0.2, 0.3, 0.44, 0.56];
        notes.forEach((n, idx) => {
          tone(n, idx === notes.length - 1 ? 0.42 : 0.16, 'triangle', 0.15, offsets[idx]);
        });
        break;
      }
    }
  }

  public startMusic() {
    if (this.musicActive || !this.musicEnabled) return;
    if (typeof window === 'undefined') return;
    this.musicActive = true;
    // Gentle cheerful nursery music-box melody (C major pentatonic)
    const melody = [
      523.25, 0, 659.25, 0, 783.99, 659.25, 587.33, 0,
      523.25, 0, 587.33, 659.25, 523.25, 0, 0, 0,
      659.25, 0, 783.99, 0, 880.0, 783.99, 659.25, 0,
      587.33, 0, 523.25, 587.33, 523.25, 0, 0, 0,
    ];
    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled) {
        this.stopMusic();
        return;
      }
      const ctx = this.getContext();
      if (!ctx || ctx.state !== 'running') return;
      const freq = melody[this.musicStep % melody.length];
      this.musicStep++;
      if (freq > 0) {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.36);
      }
    }, 340);
  }

  public stopMusic() {
    this.musicActive = false;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const audio = new AudioSystem();
