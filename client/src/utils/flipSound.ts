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

const FLIP_VARIANTS: Array<{ key: SoundKey; baseVolume: number }> = [
  { key: 'flip1', baseVolume: 0.72 },
  { key: 'flip2', baseVolume: 0.68 },
  { key: 'flip3', baseVolume: 0.88 },
];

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

async function playKey(key: SoundKey, volume: number, pitchJitter = 0.025): Promise<void> {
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
    source.playbackRate.value = 1 + (Math.random() * 2 - 1) * pitchJitter;

    // Gentle high-shelf warmth so real paper transients sound crisp without harshness
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 13500;
    filter.Q.value = 0.5;

    const gain = ctx.createGain();
    const volJitter = 1 + (Math.random() * 2 - 1) * 0.05;
    gain.gain.value = Math.min(1, volume * volJitter);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(0);
  } catch {
    playFallbackElement(key, volume);
  }
}

export function playBookOpenSound(): void {
  void playKey('open', 0.8, 0.015);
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
  void playKey(chosen.key, chosen.baseVolume, 0.025);
}
