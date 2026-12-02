// Web Audio paper sound player with zero-latency cached buffers & subtle pitch variation

type SoundKind = 'open' | 'flip';

const SOUND_URLS: Record<SoundKind, string> = {
  open: '/sounds/book-open.wav',
  flip: '/sounds/page-flip.wav',
};

let audioCtx: AudioContext | null = null;
const bufferCache = new Map<SoundKind, AudioBuffer>();
const loadingCache = new Map<SoundKind, Promise<AudioBuffer | null>>();
let lastFlipTimestamp = 0;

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

async function loadBuffer(kind: SoundKind): Promise<AudioBuffer | null> {
  if (bufferCache.has(kind)) return bufferCache.get(kind) ?? null;
  if (loadingCache.has(kind)) return loadingCache.get(kind) ?? null;

  const ctx = getAudioContext();
  if (!ctx) return null;

  const promise = fetch(SOUND_URLS[kind])
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.arrayBuffer();
    })
    .then((raw) => ctx.decodeAudioData(raw))
    .then((decoded) => {
      bufferCache.set(kind, decoded);
      return decoded;
    })
    .catch(() => null);

  loadingCache.set(kind, promise);
  return promise;
}

export function preloadFlipSounds(): void {
  void loadBuffer('open');
  void loadBuffer('flip');
}

function playFallbackElement(kind: SoundKind, volume: number): void {
  try {
    const audio = new Audio(SOUND_URLS[kind]);
    audio.volume = volume;
    audio.play().catch(() => {});
  } catch {
    // Ignore autoplay errors before user gesture
  }
}

async function playKind(kind: SoundKind, volume: number, pitchJitter = 0.05): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) {
    playFallbackElement(kind, volume);
    return;
  }

  const buffer = await loadBuffer(kind);
  if (!buffer) {
    playFallbackElement(kind, volume);
    return;
  }

  try {
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = 1 + (Math.random() * 2 - 1) * pitchJitter;

    const gain = ctx.createGain();
    gain.gain.value = volume;

    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(0);
  } catch {
    playFallbackElement(kind, volume);
  }
}

export function playBookOpenSound(): void {
  void playKind('open', 0.68, 0.02);
}

export function playPageFlipSound(): void {
  const now = performance.now();
  if (now - lastFlipTimestamp < 120) return;
  lastFlipTimestamp = now;
  void playKind('flip', 0.62, 0.06);
}
