import { AnimalSoundKey, Language } from '../types/app';

let audioCtx: AudioContext | null = null;
let isMuted = false;

export function setAudioMuted(muted: boolean) {
  isMuted = muted;
  if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function getAudioMuted(): boolean {
  return isMuted;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playPopSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.08);
  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

export function playCelebrationSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    const start = ctx.currentTime + idx * 0.09;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.16, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.36);
  });
}

let lastBrushSoundAt = 0;
export function playBrushSound() {
  if (isMuted) return;
  const nowMs = Date.now();
  if (nowMs - lastBrushSoundAt < 110) return;
  lastBrushSoundAt = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(280 + Math.random() * 140, now);
  gain.gain.setValueAtTime(0.03, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);
}

export function playMagicSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const sparkleNotes = [587.33, 739.99, 880, 1174.66, 1479.98];
  sparkleNotes.forEach((freq, idx) => {
    const start = ctx.currentTime + idx * 0.055;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.11, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.26);
  });
}

export function playApplauseSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  playCelebrationSound();

  // Synthesize warm short applause claps using filtered noise bursts
  const sampleRate = ctx.sampleRate;
  const clapCount = 9;
  for (let i = 0; i < clapCount; i++) {
    const delay = i * 0.11 + (i % 2 === 0 ? 0 : 0.03);
    const dur = 0.08;
    const bufferSize = Math.floor(sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);
    for (let j = 0; j < bufferSize; j++) {
      data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.3));
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100 + (i % 3) * 350;
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.22, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(ctx.currentTime + delay);
  }
}

export function speakText(text: string, lang: Language) {
  if (isMuted) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    playPopSound();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
    utterance.rate = lang === 'ar' ? 0.85 : 0.9;
    utterance.pitch = 1.08;

    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find((v) =>
      lang === 'ar' ? v.lang.toLowerCase().startsWith('ar') : v.lang.toLowerCase().startsWith('en')
    );
    if (preferred) {
      utterance.voice = preferred;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    playPopSound();
  }
}

export function speakBilingual(textAr: string, textEn: string, primaryLang: Language) {
  if (isMuted) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    playPopSound();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const first = new SpeechSynthesisUtterance(primaryLang === 'ar' ? textAr : textEn);
    first.lang = primaryLang === 'ar' ? 'ar-SA' : 'en-US';
    first.rate = 0.88;
    first.pitch = 1.06;

    const second = new SpeechSynthesisUtterance(primaryLang === 'ar' ? textEn : textAr);
    second.lang = primaryLang === 'ar' ? 'en-US' : 'ar-SA';
    second.rate = 0.88;
    second.pitch = 1.06;

    const voices = window.speechSynthesis.getVoices();
    const v1 = voices.find((v) => v.lang.toLowerCase().startsWith(primaryLang));
    const v2 = voices.find((v) => v.lang.toLowerCase().startsWith(primaryLang === 'ar' ? 'en' : 'ar'));
    if (v1) first.voice = v1;
    if (v2) second.voice = v2;

    window.speechSynthesis.speak(first);
    window.speechSynthesis.speak(second);
  } catch {
    playPopSound();
  }
}

function playSweep(
  ctx: AudioContext,
  type: OscillatorType,
  startFreq: number,
  endFreq: number,
  duration: number,
  delay = 0,
  volume = 0.22
) {
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(volume, now + duration * 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playAnimalSound(animal: AnimalSoundKey) {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  switch (animal) {
    case 'lion':
    case 'tiger':
    case 'bear': {
      // Deep resonant growl/roar
      playSweep(ctx, 'sawtooth', 140, 72, 0.55, 0, 0.2);
      playSweep(ctx, 'triangle', 105, 58, 0.55, 0.06, 0.22);
      break;
    }
    case 'elephant': {
      // Brass-like rising trumpet
      playSweep(ctx, 'sawtooth', 260, 520, 0.25, 0, 0.18);
      playSweep(ctx, 'sawtooth', 520, 340, 0.35, 0.24, 0.18);
      break;
    }
    case 'cat': {
      // Cute rising-then-falling meow
      playSweep(ctx, 'triangle', 520, 820, 0.18, 0, 0.2);
      playSweep(ctx, 'triangle', 820, 440, 0.28, 0.17, 0.2);
      break;
    }
    case 'dog': {
      // Double playful woof
      playSweep(ctx, 'sawtooth', 320, 140, 0.12, 0, 0.18);
      playSweep(ctx, 'sawtooth', 360, 150, 0.14, 0.18, 0.2);
      break;
    }
    case 'bird': {
      // Bright melodic chirps
      playSweep(ctx, 'sine', 1200, 1950, 0.09, 0, 0.16);
      playSweep(ctx, 'sine', 1400, 2200, 0.09, 0.12, 0.16);
      playSweep(ctx, 'sine', 1600, 2400, 0.12, 0.25, 0.16);
      break;
    }
    case 'frog': {
      // Ribbit double pulse
      playSweep(ctx, 'square', 160, 340, 0.09, 0, 0.12);
      playSweep(ctx, 'square', 180, 410, 0.12, 0.14, 0.13);
      break;
    }
    case 'sheep': {
      // Vibrato-like baa
      for (let i = 0; i < 4; i++) {
        playSweep(ctx, 'triangle', 290 + (i % 2) * 30, 260, 0.11, i * 0.1, 0.16);
      }
      break;
    }
    case 'horse': {
      // Descending neigh trill
      [780, 720, 640, 560, 450].forEach((f, idx) => {
        playSweep(ctx, 'sawtooth', f, f - 50, 0.09, idx * 0.08, 0.12);
      });
      break;
    }
    case 'monkey': {
      // Playful ooh-aah chatter
      playSweep(ctx, 'sine', 420, 680, 0.11, 0, 0.18);
      playSweep(ctx, 'sine', 460, 760, 0.11, 0.14, 0.18);
      playSweep(ctx, 'sine', 520, 840, 0.13, 0.28, 0.18);
      break;
    }
    case 'fish': {
      // Water bubbles
      playSweep(ctx, 'sine', 340, 780, 0.08, 0, 0.16);
      playSweep(ctx, 'sine', 420, 920, 0.08, 0.11, 0.16);
      playSweep(ctx, 'sine', 500, 1080, 0.09, 0.22, 0.16);
      break;
    }
    case 'whale': {
      // Deep melodic whale song
      playSweep(ctx, 'sine', 220, 340, 0.45, 0, 0.2);
      playSweep(ctx, 'sine', 340, 180, 0.55, 0.42, 0.18);
      break;
    }
    case 'penguin': {
      // Honk-honk
      playSweep(ctx, 'square', 380, 310, 0.12, 0, 0.11);
      playSweep(ctx, 'square', 410, 320, 0.14, 0.16, 0.11);
      break;
    }
    case 'rabbit': {
      // Quick cheerful hops
      playSweep(ctx, 'sine', 420, 760, 0.07, 0, 0.15);
      playSweep(ctx, 'sine', 480, 860, 0.07, 0.11, 0.15);
      playSweep(ctx, 'sine', 560, 960, 0.09, 0.22, 0.15);
      break;
    }
    case 'fox': {
      // Quick yip-yip
      playSweep(ctx, 'triangle', 680, 1020, 0.1, 0, 0.18);
      playSweep(ctx, 'triangle', 740, 1120, 0.12, 0.14, 0.18);
      break;
    }
    case 'camel': {
      // Low desert grunt
      playSweep(ctx, 'sawtooth', 170, 115, 0.32, 0, 0.14);
      playSweep(ctx, 'triangle', 150, 95, 0.35, 0.25, 0.16);
      break;
    }
    case 'giraffe': {
      // Gentle warm hum
      playSweep(ctx, 'sine', 240, 290, 0.3, 0, 0.18);
      playSweep(ctx, 'sine', 290, 250, 0.3, 0.28, 0.16);
      break;
    }
    case 'zebra': {
      // Cheerful bark-whinny
      playSweep(ctx, 'sawtooth', 480, 300, 0.14, 0, 0.14);
      playSweep(ctx, 'sawtooth', 540, 340, 0.16, 0.18, 0.14);
      break;
    }
    case 'turtle': {
      // Gentle playful marimba-like shell taps
      playSweep(ctx, 'sine', 330, 320, 0.1, 0, 0.18);
      playSweep(ctx, 'sine', 440, 430, 0.12, 0.14, 0.18);
      break;
    }
  }
}
