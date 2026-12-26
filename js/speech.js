// Trilingual Web Speech API + Web Audio Sound Effects + Confetti

const state = {
  voices: [],
  selected: {
    en: null,
    yue: null,
    cmn: null,
  },
  userPinned: {
    en: false,
    yue: false,
    cmn: false,
  },
  rate: 0.85,
  audioCtx: null,
};

function getAudioCtx() {
  if (!state.audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) state.audioCtx = new Ctx();
  }
  if (state.audioCtx && state.audioCtx.state === 'suspended') {
    state.audioCtx.resume().catch(() => {});
  }
  return state.audioCtx;
}

export function playChime(type = 'success') {
  const ctx = getAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  if (type === 'success') {
    // Cheerful ascending triad
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.18, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.26);
    });
  } else if (type === 'wrong') {
    // Gentle soft boop (not harsh for K1)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 0.22);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  } else if (type === 'pop') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.08);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }
}

export function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#FF6B9D', '#4CC9F0', '#FFD166', '#52B788', '#FF9F1C', '#9B5DE5'];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 8 + Math.random() * 8,
    h: 6 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 5,
    vy: 3 + Math.random() * 5,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.2,
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 130) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  tick();
}

const ROBOTIC_VOICES_RE = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Fred|Good News|Jester|Junior|Organ|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/i;

export function scoreVoice(v, langKey) {
  let score = 0;
  const name = v.name || '';
  const lang = v.lang || '';

  if (ROBOTIC_VOICES_RE.test(name)) score -= 200;
  if (/Natural|Neural|Online/i.test(name)) score += 120;
  if (/Premium/i.test(name)) score += 100;
  if (/Enhanced/i.test(name)) score += 90;
  if (/Siri/i.test(name)) score += 85;
  if (/Google UK English Female|Google US English/i.test(name)) score += 80;
  else if (/Google/i.test(name)) score += 70;

  if (langKey === 'en') {
    if (/Libby|Sonia|Jenny|Aria|Ava|Allison|Samantha|Serena|Kate|Karen|Moira/i.test(name)) score += 35;
    if (/en[-_]GB/i.test(lang)) score += 15;
    else if (/en[-_]US/i.test(lang)) score += 12;
  } else if (langKey === 'yue') {
    if (/HiuGaai|HiuMaan|WanLung|Sinji|Sin-Ji/i.test(name)) score += 35;
    if (/zh[-_]HK|yue/i.test(lang)) score += 15;
  } else if (langKey === 'cmn') {
    if (/Xiaoxiao|Xiaoyi|Yunxi|Lili|Tingting|Ting-Ting|Meijia/i.test(name)) score += 35;
    if (/zh[-_]CN/i.test(lang)) score += 15;
    else if (/zh[-_]TW/i.test(lang)) score += 10;
  }

  return score;
}

export function getSortedVoicesForLang(voices, langKey) {
  const matchers = {
    en: (v) => /^en/i.test(v.lang),
    yue: (v) => /zh[-_]HK|yue|Cantonese/i.test(`${v.lang} ${v.name}`),
    cmn: (v) => /zh[-_](CN|TW)|cmn|Mandarin/i.test(`${v.lang} ${v.name}`),
  };
  const filtered = voices.filter(matchers[langKey] || (() => true));
  const pool = filtered.length ? filtered : voices;
  return [...pool].sort((a, b) => scoreVoice(b, langKey) - scoreVoice(a, langKey));
}

function pickBestVoice(voices, langKey) {
  if (!voices.length) return null;
  const sorted = getSortedVoicesForLang(voices, langKey);
  return sorted[0] || null;
}

export function initSpeech(onVoicesReady) {
  if (!('speechSynthesis' in window)) return;

  function loadVoices() {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;
    state.voices = voices;

    ['en', 'yue', 'cmn'].forEach((k) => {
      const savedUri = localStorage.getItem(`jasper_voice_${k}`);
      const savedMatch = savedUri ? voices.find((v) => v.voiceURI === savedUri) : null;
      if (savedMatch) {
        state.selected[k] = savedMatch;
        state.userPinned[k] = true;
      } else if (!state.userPinned[k]) {
        state.selected[k] = pickBestVoice(voices, k);
      }
    });

    if (onVoicesReady) onVoicesReady(voices, state.selected);
  }

  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function getVoicesState() {
  return state;
}

export function setVoiceByURI(langKey, uri) {
  const found = state.voices.find((v) => v.voiceURI === uri);
  if (found) {
    state.selected[langKey] = found;
    state.userPinned[langKey] = true;
    localStorage.setItem(`jasper_voice_${langKey}`, uri);
  }
}

export function setSpeechRate(rate) {
  state.rate = Number(rate) || 0.85;
}

/**
 * Speak text in 'en' (English), 'yue' (Cantonese zh-HK), or 'cmn' (Mandarin zh-CN)
 */
export function speak(text, langKey = 'en', onEnd, rateOverride = null) {
  if (!('speechSynthesis' in window) || !text) {
    if (onEnd) onEnd();
    return;
  }

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);

  const langFallback = {
    en: 'en-GB',
    yue: 'zh-HK',
    cmn: 'zh-CN',
  };

  utter.lang = langFallback[langKey] || 'en-GB';
  const voice = state.selected[langKey];
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  }
  utter.rate = rateOverride !== null ? rateOverride : state.rate;
  utter.pitch = 1.0; // Natural human pitch without robotic distortion

  utter.onend = () => {
    if (onEnd) onEnd();
  };
  utter.onerror = () => {
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utter);
}
