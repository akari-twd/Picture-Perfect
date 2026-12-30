import { sound } from '../../utils/sound';

export const CANDY_BGM_URL = '/assets/aistudio/candy-crush-score-ost_71a1ffec.mp3';

export type CandyVoiceKey =
  | 'sweet'
  | 'tasty'
  | 'juicy'
  | 'delicious'
  | 'divine'
  | 'marvelous'
  | 'sugarCrush'
  | 'superSugarCrush';

export const CANDY_VOICE_URLS: Record<CandyVoiceKey, string> = {
  sweet: '/assets/aistudio/sonidos-del-candy-crush-saga-candy-crush-sagas-sounds_a4338274.mp3',
  tasty: '/assets/aistudio/tasty-candy-crush_4ffb4a49.mp3',
  juicy: '/assets/aistudio/juicy-candy-crush_3f203d6f.mp3',
  delicious: '/assets/aistudio/candy-crush-delicious1_ec932228.mp3',
  divine: '/assets/aistudio/divine-candy-crush_b79d7a89.mp3',
  marvelous: '/assets/aistudio/marvelous-candy-crush_6a7abdd6.mp3',
  sugarCrush: '/assets/aistudio/sugar-crush_2a136f96.mp3',
  superSugarCrush: '/assets/aistudio/super-sugar-crush_b3617bbc.mp3',
};

const voiceCache: Partial<Record<CandyVoiceKey, HTMLAudioElement>> = {};
let activeVoice: HTMLAudioElement | null = null;
let activeVoiceKey: CandyVoiceKey | null = null;
let voiceLockedUntil = 0;

function getVoiceAudio(key: CandyVoiceKey): HTMLAudioElement | null {
  if (typeof Audio === 'undefined') return null;
  let el = voiceCache[key];
  if (!el) {
    el = new Audio(CANDY_VOICE_URLS[key]);
    el.preload = 'auto';
    el.volume = key === 'superSugarCrush' ? 0.92 : 0.85;
    voiceCache[key] = el;
  }
  return el;
}

export function preloadCandyAudio(): void {
  if (typeof Audio === 'undefined') return;
  (Object.keys(CANDY_VOICE_URLS) as CandyVoiceKey[]).forEach((key) => {
    const el = getVoiceAudio(key);
    if (el && el.readyState === 0) {
      el.load();
    }
  });
}

export function stopCandyVoice(): void {
  if (activeVoice) {
    try {
      activeVoice.pause();
      activeVoice.currentTime = 0;
    } catch {
      // Ignore media control errors
    }
  }
  activeVoice = null;
  activeVoiceKey = null;
  voiceLockedUntil = 0;
}

export function playCandyVoice(key: CandyVoiceKey, force = false): void {
  if (!sound.enabled) return;
  const now = Date.now();
  // Don't cut off an active Sugar Crush / Super Sugar Crush shout with a smaller combo voice
  if (
    !force &&
    (activeVoiceKey === 'superSugarCrush' || activeVoiceKey === 'sugarCrush') &&
    now < voiceLockedUntil &&
    key !== 'superSugarCrush'
  ) {
    return;
  }

  const audio = getVoiceAudio(key);
  if (!audio) return;

  if (activeVoice && activeVoice !== audio) {
    try {
      activeVoice.pause();
      activeVoice.currentTime = 0;
    } catch {
      // Ignore
    }
  }

  try {
    audio.currentTime = 0;
    audio.volume = key === 'superSugarCrush' ? 0.92 : 0.85;
    activeVoice = audio;
    activeVoiceKey = key;
    voiceLockedUntil =
      key === 'superSugarCrush' ? now + 2200 : key === 'sugarCrush' ? now + 1100 : now + 500;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  } catch {
    // Ignore autoplay errors
  }
}

export function playComboVoice(comboStep: number): void {
  if (comboStep < 2) return;
  if (comboStep === 2) playCandyVoice('sweet');
  else if (comboStep === 3) playCandyVoice('tasty');
  else if (comboStep === 4) playCandyVoice('juicy');
  else if (comboStep === 5) playCandyVoice('delicious');
  else if (comboStep === 6) playCandyVoice('divine');
  else playCandyVoice('marvelous');
}

export function playSugarCrush(isSuper = false): void {
  playCandyVoice(isSuper ? 'superSugarCrush' : 'sugarCrush', true);
}

class CandyMusicController {
  private audio: HTMLAudioElement | null = null;
  private desiredPlaying = false;
  private hiddenPaused = false;
  private volume = 0.55;
  private listenersAttached = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof Audio === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(CANDY_BGM_URL);
      el.loop = true;
      el.preload = 'auto';
      el.volume = this.scaledVolume();
      this.audio = el;
    }
    this.attachListeners();
    return this.audio;
  }

  private scaledVolume(): number {
    return Math.max(0.04, Math.min(1, this.volume) * 0.65);
  }

  private attachListeners() {
    if (this.listenersAttached || typeof window === 'undefined') return;
    this.listenersAttached = true;

    const retryPlay = () => {
      if (this.desiredPlaying && !this.hiddenPaused && this.audio && this.audio.paused) {
        this.audio.volume = this.scaledVolume();
        this.audio.play().catch(() => {});
      }
    };

    window.addEventListener('pointerdown', retryPlay, { passive: true });
    window.addEventListener('keydown', retryPlay, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.hiddenPaused = true;
        if (this.audio && !this.audio.paused) {
          this.audio.pause();
        }
      } else {
        this.hiddenPaused = false;
        retryPlay();
      }
    });
  }

  public sync(enabled: boolean, volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    this.desiredPlaying = enabled;
    const el = this.ensureAudio();
    if (!el) return;

    el.volume = this.scaledVolume();
    if (enabled && !this.hiddenPaused) {
      if (el.paused) {
        el.play().catch(() => {});
      }
    } else if (!el.paused) {
      el.pause();
    }
  }

  public stop(): void {
    this.desiredPlaying = false;
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.currentTime = 0;
      } catch {
        // Ignore
      }
    }
  }
}

export const candyMusic = new CandyMusicController();
