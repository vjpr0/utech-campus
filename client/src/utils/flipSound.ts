// Realistic recorded paper foley sound player (Web Audio API)
// Uses real stereo studio page-turn recordings with multi-variant rotation
// and subtle natural playback variation so consecutive flips never feel robotic.

type SoundKey = 'open' | 'flip1' | 'flip2' | 'flip3';

const SOUND_URLS: Record<SoundKey, string> = {
  open: '/sounds/book-open.wav?v=3',
  flip1: '/sounds/page-flip.wav?v=3',
  flip2: '/sounds/page-flip-2.wav?v=3',
  flip3: '/sounds/page-flip-3.wav?v=3',
};

// Source files are normalized near full scale, so playback volumes stay low for a soft, light paper feel
const FLIP_VARIANTS: Array<{ key: SoundKey; baseVolume: number }> = [
  { key: 'flip1', baseVolume: 0.34 },
  { key: 'flip2', baseVolume: 0.3 },
  { key: 'flip3', baseVolume: 0.5 },
];

const FLIP_PLAYBACK_RATE = 1.06;
const ATTACK_SEC = 0.018;
const RELEASE_SEC = 0.12;

let audioCtx: AudioContext | null = null;
const bufferCache = new Map<SoundKey, AudioBuffer>();
const loadingCache = new Map<SoundKey, Promise<AudioBuffer | null>>();
let lastFlipTimestamp = 0;
let lastVariantIndex = -1;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) {
      audioCtx = new Ctor();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

async function loadBuffer(key: SoundKey): Promise<AudioBuffer | null> {
  if (bufferCache.has(key)) return bufferCache.get(key) ?? null;
  if (loadingCache.has(key)) return loadingCache.get(key) ?? null;

  const ctx = getAudioContext();
  if (!ctx) return null;

  const promise = fetch(SOUND_URLS[key])
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.arrayBuffer();
    })
    .then((raw) => ctx.decodeAudioData(raw))
    .then((decoded) => {
      bufferCache.set(key, decoded);
      return decoded;
    })
    .catch(() => null);

  loadingCache.set(key, promise);
  return promise;
}

export function preloadFlipSounds(): void {
  void loadBuffer('open');
  void loadBuffer('flip1');
  void loadBuffer('flip2');
  void loadBuffer('flip3');
}

function playFallbackElement(key: SoundKey, volume: number): void {
  try {
    const audio = new Audio(SOUND_URLS[key]);
    audio.volume = Math.min(1, Math.max(0, volume));
    audio.play().catch(() => {});
  } catch {
    // Ignore autoplay errors before user gesture
  }
}

async function playKey(
  key: SoundKey,
  volume: number,
  pitchJitter = 0.025,
  baseRate = 1,
): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) {
    playFallbackElement(key, volume);
    return;
  }

  const buffer = await loadBuffer(key);
  if (!buffer) {
    playFallbackElement(key, volume);
    return;
  }

  try {
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const rate = baseRate + (Math.random() * 2 - 1) * pitchJitter;
    source.playbackRate.value = rate;

    // Trim low thump and harsh top so the paper rustle sounds light rather than heavy
    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 220;
    highpass.Q.value = 0.5;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 7800;
    lowpass.Q.value = 0.5;

    // Soft attack/release envelope removes the sharp "slap" at the start and any click at the end
    const gain = ctx.createGain();
    const volJitter = 1 + (Math.random() * 2 - 1) * 0.05;
    const peak = Math.min(1, volume * volJitter);
    const now = ctx.currentTime;
    const duration = buffer.duration / rate;
    const releaseStart = Math.max(now + ATTACK_SEC, now + duration - RELEASE_SEC);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peak, now + ATTACK_SEC);
    gain.gain.setValueAtTime(peak, releaseStart);
    gain.gain.linearRampToValueAtTime(0.0001, now + duration);

    source.connect(highpass);
    highpass.connect(lowpass);
    lowpass.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
  } catch {
    playFallbackElement(key, volume);
  }
}

export function playBookOpenSound(): void {
  void playKey('open', 0.42, 0.015);
}

export function playPageFlipSound(): void {
  const now = performance.now();
  if (now - lastFlipTimestamp < 160) return;
  lastFlipTimestamp = now;

  // Pick a random recorded variant different from the immediately previous one
  let idx = Math.floor(Math.random() * FLIP_VARIANTS.length);
  if (idx === lastVariantIndex && FLIP_VARIANTS.length > 1) {
    idx = (idx + 1 + Math.floor(Math.random() * (FLIP_VARIANTS.length - 1))) % FLIP_VARIANTS.length;
  }
  lastVariantIndex = idx;

  const chosen = FLIP_VARIANTS[idx];
  void playKey(chosen.key, chosen.baseVolume, 0.03, FLIP_PLAYBACK_RATE);
}
