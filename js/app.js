import {
  ENGLISH_ALPHABET_VOCAB,
  ENGLISH_TOPICS,
  CHINESE_CHARS,
  CHINESE_DEC_CHARS,
  CHINESE_NOV_CHARS,
  CHINESE_OCT_CHARS,
  NUMBERS_1_TO_5,
  SHAPES,
  COLOURS,
  MATH_CONCEPTS_QUIZ,
  MANDARIN_VOCAB_SETS,
  MANDARIN_UNITS,
  SONGS_AND_RHYMES,
  OFFICIAL_REVISION_VIDEOS,
  OFFICIAL_YORK_QUIZZES,
  OFFICIAL_DEC_CHINESE_QUIZZES,
  OFFICIAL_NOV_CHINESE_QUIZZES,
  OFFICIAL_OCT_CHINESE_QUIZZES,
  CAR_TEMPLATES,
  COMMON_KNOWLEDGE_UNITS,
} from './data.js';
import {
  initSpeech,
  speak,
  playChime,
  launchConfetti,
  getVoicesState,
  getSortedVoicesForLang,
  setVoiceByURI,
  setSpeechRate,
} from './speech.js';

const mainEl = document.getElementById('main-content');
const btnHome = document.getElementById('btn-home');
const starCountEl = document.getElementById('star-count');
const celebrationOverlay = document.getElementById('celebration-overlay');
const celebrationTitle = document.getElementById('celebration-title');
const celebrationMsg = document.getElementById('celebration-msg');
const zoomOverlay = document.getElementById('card-zoom-overlay');
const zoomBox = document.getElementById('card-zoom-box');
const zoomVisual = document.getElementById('zoom-visual');
const zoomTitle = document.getElementById('zoom-title');
const zoomSub = document.getElementById('zoom-sub');
const zoomActions = document.getElementById('zoom-actions');

const FX_MAP = {
  fish: 'bubbles', water: 'bubbles', duck: 'bubbles',
  rain: 'rain',
  winter: 'snow', cold: 'frost', 'ice-cream': 'frost',
  fire: 'warm', cake: 'warm', bread: 'warm',
  bird: 'music', mouth: 'music', ear: 'music',
  flower: 'petals', autumn: 'petals', tree: 'petals', grass: 'petals', soil: 'petals',
  sun: 'glow', star: 'glow', moon: 'glow', sunrise: 'glow', key: 'glow', tooth: 'glow', apple: 'glow',
  boy: 'hearts', girl: 'hearts', mother: 'hearts', father: 'hearts', teacher: 'hearts', waving: 'hearts',
  dog: 'hearts', cat: 'hearts', rabbit: 'hearts', lamb: 'hearts', letter: 'hearts',
};

function renderFxParticles(key) {
  const fx = FX_MAP[key] || 'sparkle';
  if (fx === 'bubbles') {
    return `<span class="nb-p nb-p1">🫧</span><span class="nb-p nb-p2">💧</span>`;
  }
  if (fx === 'rain') {
    return `<span class="nb-p nb-rain1">💧</span><span class="nb-p nb-rain2">💧</span><span class="nb-p nb-rain3">💧</span>`;
  }
  if (fx === 'snow' || fx === 'frost') {
    return `<span class="nb-p nb-snow1">❄️</span><span class="nb-p nb-snow2">✨</span>`;
  }
  if (fx === 'warm') {
    return `<span class="nb-p nb-warm1">✨</span><span class="nb-p nb-warm2">🌟</span>`;
  }
  if (fx === 'music') {
    return `<span class="nb-p nb-p1">🎵</span><span class="nb-p nb-p2">🎶</span>`;
  }
  if (fx === 'petals') {
    return `<span class="nb-p nb-petal1">🍃</span><span class="nb-p nb-petal2">✨</span>`;
  }
  if (fx === 'hearts') {
    return `<span class="nb-p nb-p1">💛</span><span class="nb-p nb-p2">✨</span>`;
  }
  return `<span class="nb-p nb-glow1">✨</span><span class="nb-p nb-glow2">⭐</span>`;
}

function renderVisual(item, cls = 'card-img') {
  const key = item.animKey;
  if (key) {
    return `
      <div class="nb-scene ${cls === 'zoom-img' ? 'nb-scene-zoom' : cls.includes('sm') ? 'nb-scene-sm' : ''}">
        <img class="${cls} nb-art" src="images/${key}.jpg" alt="${item.word || item.char || ''}" loading="lazy" />
        ${renderFxParticles(key)}
      </div>
    `;
  }
  if (item.img) {
    return `<img class="${cls}" src="${item.img}" alt="${item.word || item.char || ''}" loading="lazy" />`;
  }
  return item.emoji || '';
}

function renderCountVisual(n) {
  if (!n.animKey && !n.img) return n.emoji;
  return `<div class="num-img-row">${Array.from({ length: n.num }, () => `<img class="num-img nb-art" src="images/${n.animKey}.jpg" alt="${n.en}" />`).join('')}</div>`;
}

let zoomAutoTimer = null;
let zoomNavHandlers = { onPrev: null, onNext: null };
const zoomNavRow = document.getElementById('zoom-nav-row');
const zoomPageBadge = document.getElementById('zoom-page-badge');

function closeZoomCard() {
  if (zoomAutoTimer) {
    clearTimeout(zoomAutoTimer);
    zoomAutoTimer = null;
  }
  zoomNavHandlers = { onPrev: null, onNext: null };
  zoomBox.classList.remove('kaiti-font');
  zoomOverlay.classList.add('hidden');
}

function speakWithAutoShrink(text, lang, rateOverride = null) {
  if (zoomAutoTimer) {
    clearTimeout(zoomAutoTimer);
    zoomAutoTimer = null;
  }
  speak(text, lang, () => {
    if (!zoomOverlay.classList.contains('hidden')) {
      zoomAutoTimer = setTimeout(closeZoomCard, 2500);
    }
  }, rateOverride);
}

function openZoomCard({
  visualHtml,
  title,
  sub = '',
  buttons = [],
  defaultText,
  defaultLang,
  rateOverride = null,
  kaiti = false,
  pageLabel = '',
  onPrev = null,
  onNext = null,
}) {
  zoomBox.classList.toggle('kaiti-font', kaiti);
  zoomVisual.innerHTML = visualHtml;
  zoomTitle.textContent = title;
  zoomSub.textContent = sub;
  zoomActions.innerHTML = buttons
    .map(
      (b, idx) =>
        `<button class="lang-chip ${b.chipClass}" data-zoom-btn="${idx}">${b.label}</button>`
    )
    .join('');

  zoomActions.querySelectorAll('[data-zoom-btn]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const b = buttons[Number(btn.dataset.zoomBtn)];
      speakWithAutoShrink(b.say, b.lang, rateOverride);
    });
  });

  zoomNavHandlers = { onPrev, onNext };
  if (onPrev || onNext) {
    zoomNavRow.classList.remove('hidden');
    zoomPageBadge.textContent = pageLabel;
    document.getElementById('btn-zoom-prev').disabled = !onPrev;
    document.getElementById('btn-zoom-next').disabled = !onNext;
  } else {
    zoomNavRow.classList.add('hidden');
  }

  zoomOverlay.classList.remove('hidden');
  speakWithAutoShrink(defaultText, defaultLang, rateOverride);
}

document.getElementById('btn-zoom-prev').addEventListener('click', (e) => {
  e.stopPropagation();
  if (zoomNavHandlers.onPrev) zoomNavHandlers.onPrev();
});
document.getElementById('btn-zoom-next').addEventListener('click', (e) => {
  e.stopPropagation();
  if (zoomNavHandlers.onNext) zoomNavHandlers.onNext();
});

document.getElementById('btn-zoom-close').addEventListener('click', (e) => {
  e.stopPropagation();
  closeZoomCard();
});
zoomOverlay.addEventListener('click', (e) => {
  if (e.target === zoomOverlay) closeZoomCard();
});

let stars = Number(localStorage.getItem('jasper_k1_stars') || 0);
starCountEl.textContent = stars;

function addStars(n = 1) {
  stars += n;
  localStorage.setItem('jasper_k1_stars', String(stars));
  starCountEl.textContent = stars;
}

function showCelebration(title, msg) {
  celebrationTitle.textContent = title;
  celebrationMsg.textContent = msg;
  celebrationOverlay.classList.remove('hidden');
  playChime('success');
  launchConfetti();
}

document.getElementById('btn-celebration-close').addEventListener('click', () => {
  celebrationOverlay.classList.add('hidden');
});

// Modals
function setupModals() {
  document.getElementById('btn-voice-settings').addEventListener('click', () => {
    document.getElementById('modal-voice').classList.remove('hidden');
  });
  document.getElementById('btn-schedule').addEventListener('click', () => {
    document.getElementById('modal-schedule').classList.remove('hidden');
  });
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).classList.add('hidden');
    });
  });
  document.querySelectorAll('.modal-backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => {
      if (e.target === bg) bg.classList.add('hidden');
    });
  });

  // Rate slider
  const rangeRate = document.getElementById('range-rate');
  const rateVal = document.getElementById('rate-value');
  rangeRate.addEventListener('input', () => {
    rateVal.textContent = rangeRate.value;
    setSpeechRate(rangeRate.value);
  });

  // Test buttons
  document.getElementById('test-voice-en').addEventListener('click', () => {
    speak('Hello Jasper! Let us learn English together!', 'en');
  });
  document.getElementById('test-voice-yue').addEventListener('click', () => {
    speak('哈囉 Jasper！我哋一齊溫習啦！', 'yue');
  });
  document.getElementById('test-voice-cmn').addEventListener('click', () => {
    speak('你好 Jasper！早上好，我们一起来学习吧！', 'cmn');
  });
}

function populateVoiceSelectors(voices, selected) {
  const configs = [
    { id: 'select-voice-en', key: 'en' },
    { id: 'select-voice-yue', key: 'yue' },
    { id: 'select-voice-cmn', key: 'cmn' },
  ];

  configs.forEach(({ id, key }) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const list = getSortedVoicesForLang(voices, key);
    sel.innerHTML = list
      .map(
        (v) =>
          `<option value="${v.voiceURI}" ${selected[key]?.voiceURI === v.voiceURI ? 'selected' : ''}>${v.name} (${v.lang})</option>`
      )
      .join('');
    sel.onchange = () => setVoiceByURI(key, sel.value);
  });
}

// Navigation
function navigate(view) {
  window.speechSynthesis?.cancel();
  btnHome.classList.toggle('hidden', view === 'home');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  switch (view) {
    case 'home':
      renderHome();
      break;
    case 'english':
      renderEnglish();
      break;
    case 'chinese':
      renderChinese();
      break;
    case 'numbers-shapes':
      renderNumbersShapes();
      break;
    case 'math-concepts':
      renderMathConcepts();
      break;
    case 'mandarin':
      renderMandarin();
      break;
    case 'songs':
      renderSongs();
      break;
    case 'knowledge':
      renderKnowledge();
      break;
    case 'school-links':
      renderSchoolLinks();
      break;
    case 'drawing':
      renderDrawing();
      break;
    default:
      renderHome();
  }
}

btnHome.addEventListener('click', () => navigate('home'));

// ==================== HOME VIEW ====================
function renderHome() {
  mainEl.innerHTML = `
    <section class="hero-banner">
      <div class="hero-text">
        <h2>哈囉 Jasper！準備好溫習未呀？ 🌟</h2>
        <p>揀一個遊戲或者生字卡，撳落去就會發聲㗎啦！</p>
      </div>
      <div class="hero-quick-lang">
        <button class="btn-3d btn-blue btn-sm" id="hero-en">🇬🇧 Hello!</button>
        <button class="btn-3d btn-orange btn-sm" id="hero-yue">🇭🇰 你好！</button>
        <button class="btn-3d btn-pink btn-sm" id="hero-cmn">🇨🇳 早上好！</button>
      </div>
    </section>

    <section class="module-grid">
      <div class="module-card bg-blue" data-nav="english">
        <div class="card-emoji">🔤</div>
        <h3>English A–N</h3>
        <p>14個英文字母同生字卡 + 聽音遊戲</p>
        <span class="card-tag">1月11日評估</span>
      </div>

      <div class="module-card bg-orange" data-nav="chinese">
        <div class="card-emoji">🀄</div>
        <h3>中文認讀</h3>
        <p>23個評估字 + 10–12月單元認字</p>
        <span class="card-tag">1月7日評估</span>
      </div>

      <div class="module-card bg-green" data-nav="numbers-shapes">
        <div class="card-emoji">🔢</div>
        <h3>數字・形狀・顏色</h3>
        <p>1–5 中英文數數、4種形狀、5種顏色</p>
        <span class="card-tag">1月12 & 14日</span>
      </div>

      <div class="module-card bg-purple" data-nav="math-concepts">
        <div class="card-emoji">🧠</div>
        <h3>數學概念小遊戲</h3>
        <p>冷熱、大小、長短、高矮、厚薄、上下、內外</p>
        <span class="card-tag">1月13日評估</span>
      </div>

      <div class="module-card bg-pink" data-nav="mandarin">
        <div class="card-emoji">🗣️</div>
        <h3>普通話會話</h3>
        <p>《來說普通話》3組詞彙與單元</p>
        <span class="card-tag">1月7日開始</span>
      </div>

      <div class="module-card bg-teal" data-nav="songs">
        <div class="card-emoji">🎵</div>
        <h3>兒歌與影片區</h3>
        <p>Nursery Rhymes、普通話兒歌、音樂</p>
        <span class="card-tag">13首歌曲</span>
      </div>

      <div class="module-card bg-red" data-nav="knowledge">
        <div class="card-emoji">🌍</div>
        <h3>常識小百科</h3>
        <p>9個常識單元故事與發聲</p>
        <span class="card-tag">1月8日評估</span>
      </div>

      <div class="module-card bg-blue" data-nav="school-links">
        <div class="card-emoji">🏫</div>
        <h3>學校官方溫習連結</h3>
        <p>York 12/11–12/18 評估影片與網上練習</p>
        <span class="card-tag">15個官方資源</span>
      </div>

      <div class="module-card bg-orange" data-nav="drawing">
        <div class="card-emoji">🎨</div>
        <h3>汽車畫畫室</h3>
        <p>Monster Truck、消防車、警車填色與描線</p>
        <span class="card-tag">9款汽車範本</span>
      </div>
    </section>
  `;

  document.getElementById('hero-en').onclick = () => speak('Hello Jasper! Are you ready to play and learn?', 'en');
  document.getElementById('hero-yue').onclick = () => speak('哈囉 Jasper！我哋一齊開心溫習啦！', 'yue');
  document.getElementById('hero-cmn').onclick = () => speak('你好 Jasper！早上好，我们一起学习吧！', 'cmn');

  document.querySelectorAll('[data-nav]').forEach((card) => {
    card.addEventListener('click', () => {
      playChime('pop');
      navigate(card.dataset.nav);
    });
  });
}

// ==================== 1. ENGLISH A-N ====================
function renderEnglish() {
  let mode = 'cards';
  let page = 0;
  let pagedMode = true;
  const PAGE_SIZE = 8;

  function openEnZoom(list, idx, overrideSay, overrideLang) {
    const item = list[idx];
    const titleText = item.letter ? `${item.letter} · ${item.word}` : item.word;
    const defaultEn = item.letter ? `${item.letter[0]}, ${item.word}` : item.word;
    const subParts = [item.phonics, item.yue, item.sentenceEn].filter(Boolean);
    openZoomCard({
      visualHtml: renderVisual(item, 'zoom-img'),
      title: titleText,
      sub: subParts.join(' · '),
      defaultText: overrideSay || defaultEn,
      defaultLang: overrideLang || 'en',
      pageLabel: `${idx + 1} / ${list.length}`,
      onPrev: () => openEnZoom(list, (idx - 1 + list.length) % list.length),
      onNext: () => openEnZoom(list, (idx + 1) % list.length),
      buttons: [
        { label: '🔊 EN', say: defaultEn, lang: 'en', chipClass: 'chip-en' },
        ...(item.phonicsSay ? [{ label: `🔤 Phonics ${item.phonics}`, say: item.phonicsSay, lang: 'en', chipClass: 'chip-phonics' }] : []),
        ...(item.sentenceEn ? [{ label: '💬 例句', say: item.sentenceEn, lang: 'en', chipClass: 'chip-sentence' }] : []),
        { label: '粵', say: item.yue, lang: 'yue', chipClass: 'chip-yue' },
        { label: '普', say: item.cmn, lang: 'cmn', chipClass: 'chip-cmn' },
      ],
    });
  }

  function draw() {
    mainEl.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">🔤 English 溫習 (A–N 與主題生字)</h2>
        <div class="tab-group">
          <button class="tab-btn ${mode === 'cards' ? 'active' : ''}" id="tab-en-cards">📖 A–N 生字卡</button>
          <button class="tab-btn ${mode === 'topics' ? 'active' : ''}" id="tab-en-topics">🐾 動物/食物/身體</button>
          <button class="tab-btn ${mode === 'quiz' ? 'active' : ''}" id="tab-en-quiz">🎮 聽音搵圖 (12題)</button>
        </div>
      </div>
      <div id="en-body"></div>
    `;
    document.getElementById('tab-en-cards').onclick = () => { mode = 'cards'; page = 0; draw(); };
    document.getElementById('tab-en-topics').onclick = () => { mode = 'topics'; page = 0; draw(); };
    document.getElementById('tab-en-quiz').onclick = () => { mode = 'quiz'; draw(); };

    const body = document.getElementById('en-body');
    if (mode === 'topics') {
      const flatTopics = ENGLISH_TOPICS.flatMap((g) => g.items);
      let flatOffset = 0;
      body.innerHTML = ENGLISH_TOPICS.map((grp, gIdx) => {
        const startIdx = flatOffset;
        flatOffset += grp.items.length;
        return `
        <h3 style="margin:18px 0 10px">${grp.topic}</h3>
        <div class="cards-grid">
          ${grp.items
            .map(
              (item, iIdx) => `
            <div class="study-card en-topic-card" data-g="${gIdx}" data-i="${iIdx}" data-flat="${startIdx + iIdx}">
              <div class="card-visual">${renderVisual(item)}</div>
              <div class="card-main-text">${item.word}</div>
              <div class="card-sub-text">${item.yue}</div>
              ${item.sentenceEn ? `<div class="card-sentence">${item.sentenceEn}</div>` : ''}
              <div class="lang-btn-row">
                <button class="lang-chip chip-en" data-say="${item.word}" data-lang="en">🔊 EN</button>
                ${item.sentenceEn ? `<button class="lang-chip chip-sentence" data-say="${item.sentenceEn}" data-lang="en">💬</button>` : ''}
                <button class="lang-chip chip-yue" data-say="${item.yue}" data-lang="yue">粵</button>
                <button class="lang-chip chip-cmn" data-say="${item.cmn}" data-lang="cmn">普</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
      }).join('');

      body.querySelectorAll('.en-topic-card').forEach((card) => {
        card.addEventListener('click', (e) => {
          const chip = e.target.closest('.lang-chip');
          const flatIdx = Number(card.dataset.flat);
          openEnZoom(flatTopics, flatIdx, chip?.dataset.say, chip?.dataset.lang);
        });
      });
      return;
    }

    if (mode === 'cards') {
      const totalPages = Math.ceil(ENGLISH_ALPHABET_VOCAB.length / PAGE_SIZE);
      if (page >= totalPages) page = 0;
      const visibleItems = pagedMode
        ? ENGLISH_ALPHABET_VOCAB.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
        : ENGLISH_ALPHABET_VOCAB;
      const baseIdx = pagedMode ? page * PAGE_SIZE : 0;

      body.innerHTML = `
        <div class="cards-grid">
          ${visibleItems
            .map(
              (item, i) => `
            <div class="study-card" data-idx="${baseIdx + i}">
              <div class="card-visual">${renderVisual(item)}</div>
              <div class="card-main-text">${item.letter} · ${item.word}</div>
              <div>
                ${item.phonics ? `<button class="lang-chip chip-phonics" data-say="${item.phonicsSay}" data-lang="en" title="聽 Phonics 發音">🔊 ${item.phonics}</button>` : ''}
                <span class="card-sub-text" style="margin-left:4px">${item.yue}</span>
              </div>
              ${item.sentenceEn ? `<div class="card-sentence">${item.sentenceEn}</div>` : ''}
              <div class="lang-btn-row">
                <button class="lang-chip chip-en" data-say="${item.letter[0]}, ${item.word}" data-lang="en">🔊 EN</button>
                ${item.phonicsSay ? `<button class="lang-chip chip-phonics" data-say="${item.phonicsSay}" data-lang="en">Phonics</button>` : ''}
                ${item.sentenceEn ? `<button class="lang-chip chip-sentence" data-say="${item.sentenceEn}" data-lang="en">💬</button>` : ''}
                <button class="lang-chip chip-yue" data-say="${item.yue}" data-lang="yue">粵</button>
                <button class="lang-chip chip-cmn" data-say="${item.cmn}" data-lang="cmn">普</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="pager-row">
          ${
            pagedMode
              ? `<button class="btn-3d btn-blue btn-sm" id="en-prev-page" ${page === 0 ? 'disabled style="opacity:0.5"' : ''}>⬅️ 上一頁</button>
                 <span class="pager-badge">第 ${page + 1} / ${totalPages} 頁</span>
                 <button class="btn-3d btn-blue btn-sm" id="en-next-page" ${page >= totalPages - 1 ? 'disabled style="opacity:0.5"' : ''}>下一頁 ➡️</button>`
              : ''
          }
          <button class="btn-3d btn-yellow btn-sm" id="en-toggle-paging">${pagedMode ? '📖 全部顯示' : '📄 分頁顯示'}</button>
        </div>
      `;

      if (pagedMode) {
        document.getElementById('en-prev-page').onclick = () => { if (page > 0) { page--; draw(); } };
        document.getElementById('en-next-page').onclick = () => { if (page < totalPages - 1) { page++; draw(); } };
      }
      document.getElementById('en-toggle-paging').onclick = () => { pagedMode = !pagedMode; page = 0; draw(); };

      body.querySelectorAll('.study-card').forEach((card) => {
        card.addEventListener('click', (e) => {
          const chip = e.target.closest('.lang-chip');
          const idx = Number(card.dataset.idx);
          openEnZoom(ENGLISH_ALPHABET_VOCAB, idx, chip?.dataset.say, chip?.dataset.lang);
        });
      });
    } else {
      runListenQuiz(body, {
        items: ENGLISH_ALPHABET_VOCAB,
        total: 12,
        promptFn: (target) => `Listen and tap: "${target.word}"`,
        speakFn: (target) => speak(`Find ${target.word}! ${target.word}`, 'en'),
        optionVisualFn: (opt) => `${renderVisual(opt, 'quiz-img')}<div style="font-weight:700">${opt.word}</div>`,
      });
    }
  }
  draw();
}

// ==================== 2. CHINESE 23 CHARS + OCT/NOV/DEC UNITS ====================
function renderChinese() {
  let mode = 'cards';
  let page = 0;
  let pagedMode = true;
  const PAGE_SIZE = 8;
  const ZH_SLOW_RATE = 0.65;

  function openZhZoom(list, idx, overrideSay, overrideLang) {
    const item = list[idx];
    const cmnSay = item.ttsCmn || `${item.char}，${item.wordCmn}`;
    openZoomCard({
      visualHtml: `<span class="char-big">${item.char}</span><span style="margin-left:18px;display:inline-flex;align-items:center">${renderVisual(item, 'zoom-img')}</span>`,
      title: `${item.words || item.wordCmn}（${item.pinyin || ''}）`,
      sub: `廣東話：${item.wordYue}${item.sentenceCmn ? ` · ${item.sentenceCmn}` : ''}`,
      defaultText: overrideSay || cmnSay,
      defaultLang: overrideLang || 'cmn',
      rateOverride: ZH_SLOW_RATE,
      kaiti: true,
      pageLabel: `${idx + 1} / ${list.length}`,
      onPrev: () => openZhZoom(list, (idx - 1 + list.length) % list.length),
      onNext: () => openZhZoom(list, (idx + 1) % list.length),
      buttons: [
        { label: '🔊 普通話', say: cmnSay, lang: 'cmn', chipClass: 'chip-cmn' },
        ...(item.sentenceCmn ? [{ label: '💬 聽句子', say: item.sentenceCmn, lang: 'cmn', chipClass: 'chip-sentence' }] : []),
        { label: '🔊 廣東話', say: `${item.char}，${item.wordYue}`, lang: 'yue', chipClass: 'chip-yue' },
      ],
    });
  }

  function draw() {
    mainEl.innerHTML = `
      <div class="kaiti-font">
        <div class="section-header">
          <h2 class="section-title">🀄 中文認讀 (評估23字 + 10–12月生字)</h2>
          <div class="tab-group">
            <button class="tab-btn ${mode === 'cards' ? 'active' : ''}" id="tab-zh-cards">📖 評估23字</button>
            <button class="tab-btn ${mode === 'oct' ? 'active' : ''}" id="tab-zh-oct">🎃 10月單元一・二 (15字)</button>
            <button class="tab-btn ${mode === 'nov' ? 'active' : ''}" id="tab-zh-nov">🍂 11月單元二・三 (14字)</button>
            <button class="tab-btn ${mode === 'dec' ? 'active' : ''}" id="tab-zh-dec">📅 12月單元四 (10字)</button>
            <button class="tab-btn ${mode === 'quiz' ? 'active' : ''}" id="tab-zh-quiz">🎮 聽音搵字 (12題)</button>
          </div>
        </div>
        <div id="zh-body"></div>
      </div>
    `;
    document.getElementById('tab-zh-cards').onclick = () => { mode = 'cards'; page = 0; draw(); };
    document.getElementById('tab-zh-oct').onclick = () => { mode = 'oct'; page = 0; draw(); };
    document.getElementById('tab-zh-nov').onclick = () => { mode = 'nov'; page = 0; draw(); };
    document.getElementById('tab-zh-dec').onclick = () => { mode = 'dec'; page = 0; draw(); };
    document.getElementById('tab-zh-quiz').onclick = () => { mode = 'quiz'; draw(); };

    const body = document.getElementById('zh-body');
    if (mode === 'cards' || mode === 'oct' || mode === 'nov' || mode === 'dec') {
      const list =
        mode === 'dec'
          ? CHINESE_DEC_CHARS
          : mode === 'nov'
          ? CHINESE_NOV_CHARS
          : mode === 'oct'
          ? CHINESE_OCT_CHARS
          : CHINESE_CHARS;

      const totalPages = Math.ceil(list.length / PAGE_SIZE);
      if (page >= totalPages) page = 0;
      const visibleItems = pagedMode ? list.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE) : list;
      const baseIdx = pagedMode ? page * PAGE_SIZE : 0;

      body.innerHTML = `
        <div class="cards-grid">
          ${visibleItems
            .map(
              (item, i) => `
            <div class="study-card" data-idx="${baseIdx + i}">
              <div class="card-visual">${renderVisual(item, 'card-img-sm')}</div>
              <div style="display:flex;align-items:center;gap:8px;justify-content:center">
                <div class="char-big">${item.char}</div>
                ${item.pinyin ? `<span class="card-badge-pill">${item.pinyin}</span>` : ''}
              </div>
              <div class="card-sub-text">${item.words || item.wordCmn}（${item.wordYue}）</div>
              ${item.sentenceCmn ? `<div class="card-sentence">${item.sentenceCmn}</div>` : ''}
              <div class="lang-btn-row">
                <button class="lang-chip chip-cmn" data-say="${item.ttsCmn || `${item.char}，${item.wordCmn}`}" data-lang="cmn">🔊 普通話</button>
                ${item.sentenceCmn ? `<button class="lang-chip chip-sentence" data-say="${item.sentenceCmn}" data-lang="cmn">💬</button>` : ''}
                <button class="lang-chip chip-yue" data-say="${item.char}，${item.wordYue}" data-lang="yue">廣東話</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="pager-row">
          ${
            pagedMode
              ? `<button class="btn-3d btn-orange btn-sm" id="zh-prev-page" ${page === 0 ? 'disabled style="opacity:0.5"' : ''}>⬅️ 上一頁</button>
                 <span class="pager-badge">第 ${page + 1} / ${totalPages} 頁</span>
                 <button class="btn-3d btn-orange btn-sm" id="zh-next-page" ${page >= totalPages - 1 ? 'disabled style="opacity:0.5"' : ''}>下一頁 ➡️</button>`
              : ''
          }
          <button class="btn-3d btn-yellow btn-sm" id="zh-toggle-paging">${pagedMode ? '📖 全部顯示' : '📄 分頁顯示'}</button>
        </div>
      `;

      if (pagedMode) {
        document.getElementById('zh-prev-page').onclick = () => { if (page > 0) { page--; draw(); } };
        document.getElementById('zh-next-page').onclick = () => { if (page < totalPages - 1) { page++; draw(); } };
      }
      document.getElementById('zh-toggle-paging').onclick = () => { pagedMode = !pagedMode; page = 0; draw(); };

      body.querySelectorAll('.study-card').forEach((card) => {
        card.addEventListener('click', (e) => {
          const chip = e.target.closest('.lang-chip');
          const idx = Number(card.dataset.idx);
          openZhZoom(list, idx, chip?.dataset.say, chip?.dataset.lang);
        });
      });
    } else {
      runListenQuiz(body, {
        items: [
          ...CHINESE_CHARS,
          ...CHINESE_DEC_CHARS,
          ...CHINESE_NOV_CHARS.slice(0, 8),
          ...CHINESE_OCT_CHARS.slice(0, 6),
        ],
        total: 12,
        promptFn: (target) => `請找出「${target.char}」字`,
        speakFn: (target) => speak(target.ttsCmn ? `請找出「${target.char}」字，${target.ttsCmn}` : `請找出 ${target.char} 字，${target.wordCmn} 的 ${target.char}`, 'cmn', null, ZH_SLOW_RATE),
        optionVisualFn: (opt) => `<div class="char-big">${opt.char}</div><div>${renderVisual(opt, 'card-img-sm')}</div>`,
      });
    }
  }
  draw();
}

// ==================== 3. NUMBERS, SHAPES & COLOURS ====================
function renderNumbersShapes() {
  let mode = 'cards';

  function draw() {
    mainEl.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">🔢 數字・形狀・顏色</h2>
        <div class="tab-group">
          <button class="tab-btn ${mode === 'cards' ? 'active' : ''}" id="tab-ns-cards">📖 溫習卡</button>
          <button class="tab-btn ${mode === 'quiz' ? 'active' : ''}" id="tab-ns-quiz">🎮 聽音搵圖遊戲 (10題)</button>
        </div>
      </div>
      <div id="ns-body"></div>
    `;
    document.getElementById('tab-ns-cards').onclick = () => { mode = 'cards'; draw(); };
    document.getElementById('tab-ns-quiz').onclick = () => { mode = 'quiz'; draw(); };

    const body = document.getElementById('ns-body');
    if (mode === 'quiz') {
      const combined = [
        ...NUMBERS_1_TO_5.map((n) => ({
          label: `${n.num} (${n.en})`,
          say: n.en,
          lang: 'en',
          visual: `<div style="font-size:2.8rem">${n.num}</div>${renderCountVisual(n)}`,
        })),
        ...SHAPES.map((s) => ({
          label: `${s.en} ${s.yue}`,
          say: s.en,
          lang: 'en',
          visual: s.svg,
        })),
        ...COLOURS.map((c) => ({
          label: `${c.en} ${c.yue}`,
          say: c.en,
          lang: 'en',
          visual: `<div class="color-bubble" style="background:${c.hex}"></div>`,
        })),
      ];
      runListenQuiz(body, {
        items: combined,
        total: 10,
        promptFn: (t) => `Listen and find: "${t.label}"`,
        speakFn: (t) => speak(t.say, t.lang),
        optionVisualFn: (opt) => `${opt.visual}<div style="font-weight:700">${opt.label}</div>`,
      });
      return;
    }

    body.innerHTML = `
      <h3 style="margin:12px 0">1️⃣ 數數 1 – 5 (Counting)</h3>
    <div class="cards-grid" style="margin-bottom:28px">
      ${NUMBERS_1_TO_5.map(
        (n, idx) => `
        <div class="study-card" data-ns-type="num" data-ns-idx="${idx}">
          <div class="card-visual">${renderCountVisual(n)}</div>
          <div class="char-big" style="font-size:3rem">${n.num}</div>
          <div class="card-sub-text">${n.en} / ${n.zh}</div>
          <div class="lang-btn-row">
            <button class="lang-chip chip-en" data-say="${n.en}" data-lang="en">EN</button>
            <button class="lang-chip chip-yue" data-say="${n.zh}" data-lang="yue">粵</button>
            <button class="lang-chip chip-cmn" data-say="${n.zh}" data-lang="cmn">普</button>
          </div>
        </div>
      `
      ).join('')}
    </div>

    <h3 style="margin:12px 0">🔺 形狀 (Shapes)</h3>
    <div class="cards-grid" style="margin-bottom:28px">
      ${SHAPES.map(
        (s, idx) => `
        <div class="study-card" data-ns-type="shape" data-ns-idx="${idx}">
          <div class="card-visual">${s.svg}</div>
          <div class="card-main-text">${s.en}</div>
          <div class="card-sub-text">${s.yue}</div>
          <div class="lang-btn-row">
            <button class="lang-chip chip-en" data-say="${s.en}" data-lang="en">EN</button>
            <button class="lang-chip chip-yue" data-say="${s.yue}" data-lang="yue">粵</button>
            <button class="lang-chip chip-cmn" data-say="${s.cmn}" data-lang="cmn">普</button>
          </div>
        </div>
      `
      ).join('')}
    </div>

    <h3 style="margin:12px 0">🎨 顏色 (Colours)</h3>
    <div class="cards-grid">
      ${COLOURS.map(
        (c, idx) => `
        <div class="study-card" data-ns-type="colour" data-ns-idx="${idx}">
          <div class="card-visual"><div class="color-bubble" style="background:${c.hex}"></div></div>
          <div class="card-main-text">${c.en}</div>
          <div class="card-sub-text">${c.yue}</div>
          <div class="lang-btn-row">
            <button class="lang-chip chip-en" data-say="${c.en}" data-lang="en">EN</button>
            <button class="lang-chip chip-yue" data-say="${c.yue}" data-lang="yue">粵</button>
            <button class="lang-chip chip-cmn" data-say="${c.cmn}" data-lang="cmn">普</button>
          </div>
        </div>
      `
      ).join('')}
    </div>
  `;

  mainEl.querySelectorAll('.study-card[data-ns-type]').forEach((card) => {
    card.addEventListener('click', (e) => {
      const chip = e.target.closest('.lang-chip');
      const type = card.dataset.nsType;
      const idx = Number(card.dataset.nsIdx);

      if (type === 'num') {
        const n = NUMBERS_1_TO_5[idx];
        openZoomCard({
          visualHtml: renderCountVisual(n),
          title: `${n.num} · ${n.en}`,
          sub: n.zh,
          defaultText: chip ? chip.dataset.say : n.en,
          defaultLang: chip ? chip.dataset.lang : 'en',
          buttons: [
            { label: '🔊 EN', say: n.en, lang: 'en', chipClass: 'chip-en' },
            { label: '粵', say: n.zh, lang: 'yue', chipClass: 'chip-yue' },
            { label: '普', say: n.zh, lang: 'cmn', chipClass: 'chip-cmn' },
          ],
        });
      } else if (type === 'shape') {
        const s = SHAPES[idx];
        openZoomCard({
          visualHtml: s.svg,
          title: s.en,
          sub: s.yue,
          defaultText: chip ? chip.dataset.say : s.en,
          defaultLang: chip ? chip.dataset.lang : 'en',
          buttons: [
            { label: '🔊 EN', say: s.en, lang: 'en', chipClass: 'chip-en' },
            { label: '粵', say: s.yue, lang: 'yue', chipClass: 'chip-yue' },
            { label: '普', say: s.cmn, lang: 'cmn', chipClass: 'chip-cmn' },
          ],
        });
      } else if (type === 'colour') {
        const c = COLOURS[idx];
        openZoomCard({
          visualHtml: `<div class="color-bubble" style="background:${c.hex}"></div>`,
          title: c.en,
          sub: c.yue,
          defaultText: chip ? chip.dataset.say : c.en,
          defaultLang: chip ? chip.dataset.lang : 'en',
          buttons: [
            { label: '🔊 EN', say: c.en, lang: 'en', chipClass: 'chip-en' },
            { label: '粵', say: c.yue, lang: 'yue', chipClass: 'chip-yue' },
            { label: '普', say: c.cmn, lang: 'cmn', chipClass: 'chip-cmn' },
          ],
        });
      }
    });
  });
  }
  draw();
}

// ==================== 4. MATH CONCEPTS 1-10 ====================
function renderMathConcepts() {
  let qIdx = 0;
  let score = 0;

  function drawQuestion() {
    if (qIdx >= MATH_CONCEPTS_QUIZ.length) {
      showCelebration('數學概念滿分！ 🏆', `Jasper 答啱咗 ${score} / ${MATH_CONCEPTS_QUIZ.length} 題呀！`);
      qIdx = 0;
      score = 0;
      renderMathConcepts();
      return;
    }

    const q = MATH_CONCEPTS_QUIZ[qIdx];
    const pct = Math.round(((qIdx + 1) / MATH_CONCEPTS_QUIZ.length) * 100);

    mainEl.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">🧠 數學概念互動遊戲</h2>
      </div>
      <div class="quiz-box">
        <div class="quiz-progress">
          <span>第 ${qIdx + 1} / ${MATH_CONCEPTS_QUIZ.length} 題</span>
          <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          <span>⭐ ${score}</span>
        </div>

        <div style="color:var(--purple);font-weight:700;margin-bottom:8px">${q.title}</div>
        <div class="quiz-prompt-row">
          <p class="quiz-question">${q.questionYue}<br><small style="color:var(--text-muted);font-size:1rem">${q.questionEn}</small></p>
        </div>
        <div style="display:flex;gap:10px;justify-content:center;margin-bottom:14px">
          <button class="btn-3d btn-orange btn-sm" id="say-q-yue">🔊 廣東話讀題</button>
          <button class="btn-3d btn-blue btn-sm" id="say-q-en">🔊 English</button>
        </div>

        <div class="quiz-options-grid">
          ${q.options
            .map(
              (opt, idx) => `
            <button class="quiz-option-btn" data-opt="${idx}">
              ${opt.visual}
              <strong style="font-size:1.1rem">${opt.label}</strong>
            </button>
          `
            )
            .join('')}
        </div>
        <div class="quiz-feedback" id="math-feedback"></div>
      </div>
    `;

    document.getElementById('say-q-yue').onclick = () => speak(q.questionYue, 'yue');
    document.getElementById('say-q-en').onclick = () => speak(q.questionEn, 'en');

    // Auto-read Cantonese prompt gently
    speak(q.questionYue, 'yue');

    let locked = false;
    mainEl.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        const opt = q.options[Number(btn.dataset.opt)];
        const fb = document.getElementById('math-feedback');
        if (opt.correct) {
          locked = true;
          btn.classList.add('correct');
          fb.innerHTML = '🎉 好叻呀！答啱咗！+1 ⭐';
          fb.style.color = 'var(--green-dark)';
          score++;
          addStars(1);
          playChime('success');
          setTimeout(() => {
            qIdx++;
            drawQuestion();
          }, 1200);
        } else {
          btn.classList.add('wrong');
          fb.innerHTML = '💪 唔緊要，再試多一次呀！';
          fb.style.color = 'var(--red)';
          playChime('wrong');
          setTimeout(() => btn.classList.remove('wrong'), 450);
        }
      });
    });
  }

  drawQuestion();
}

// ==================== 5. MANDARIN ORAL ====================
function renderMandarin() {
  let mode = 'cards';

  function draw() {
    mainEl.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">🗣️ 普通話會話《來說普通話》幼上</h2>
        <div class="tab-group">
          <button class="tab-btn ${mode === 'cards' ? 'active' : ''}" id="tab-cmn-cards">📖 詞彙卡</button>
          <button class="tab-btn ${mode === 'quiz' ? 'active' : ''}" id="tab-cmn-quiz">🎮 普通話聽音遊戲 (10題)</button>
        </div>
      </div>
      <div id="cmn-body"></div>
    `;
    document.getElementById('tab-cmn-cards').onclick = () => { mode = 'cards'; draw(); };
    document.getElementById('tab-cmn-quiz').onclick = () => { mode = 'quiz'; draw(); };

    const body = document.getElementById('cmn-body');
    if (mode === 'quiz') {
      const allMandarin = MANDARIN_VOCAB_SETS.flatMap((s) => s.items);
      runListenQuiz(body, {
        items: allMandarin,
        total: 10,
        promptFn: (t) => `請選出聽到的普通話詞語：「${t.word}」`,
        speakFn: (t) => speak(t.word, 'cmn'),
        optionVisualFn: (opt) => `${renderVisual(opt, 'quiz-img')}<div style="font-weight:700;font-size:1.2rem">${opt.word}</div><div style="font-size:0.9rem;color:var(--text-muted)">${opt.pinyin}</div>`,
      });
      return;
    }

    body.innerHTML = `
      <div style="background:#FFF3CD;padding:14px 18px;border-radius:16px;margin-bottom:20px">
        <strong>📚 課本單元：</strong>
        ${MANDARIN_UNITS.map(
          (u) => `<button class="lang-chip chip-cmn" style="margin:4px;font-size:0.9rem;padding:6px 12px" data-say="${u}">${u} 🔊</button>`
        ).join('')}
      </div>

      ${MANDARIN_VOCAB_SETS.map(
        (set, sIdx) => `
        <h3 style="margin:18px 0 10px">${set.setTitle}</h3>
        <div class="cards-grid">
          ${set.items
            .map(
              (item, iIdx) => `
            <div class="study-card mandarin-card" data-set="${sIdx}" data-item="${iIdx}">
              <div class="card-visual">${renderVisual(item)}</div>
              <div class="card-main-text">${item.word}</div>
              <div class="card-sub-text">${item.pinyin}</div>
              <button class="lang-chip chip-cmn">🔊 普通話</button>
            </div>
          `
            )
            .join('')}
        </div>
      `
      ).join('')}
    `;

    body.querySelectorAll('[data-say]').forEach((btn) => {
      btn.addEventListener('click', () => speak(btn.dataset.say, 'cmn'));
    });

    body.querySelectorAll('.mandarin-card').forEach((card) => {
      card.addEventListener('click', () => {
        const item = MANDARIN_VOCAB_SETS[Number(card.dataset.set)].items[Number(card.dataset.item)];
        openZoomCard({
          visualHtml: renderVisual(item, 'zoom-img'),
          title: item.word,
          sub: item.pinyin,
          defaultText: item.word,
          defaultLang: 'cmn',
          buttons: [
            { label: '🔊 普通話', say: item.word, lang: 'cmn', chipClass: 'chip-cmn' },
          ],
        });
      });
    });
  }
  draw();
}

// ==================== 6. SONGS & VIDEOS ====================
function getYouTubeEmbedUrl(url) {
  try {
    const u = new URL(url.trim());
    if (u.hostname.includes('youtu.be')) {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }
    if (u.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${u.searchParams.get('v')}`;
    }
  } catch {
    return null;
  }
  return null;
}

function renderSongs() {
  const savedUrl = localStorage.getItem('jasper_custom_video_url') || OFFICIAL_REVISION_VIDEOS[0].url;
  const embed = savedUrl ? getYouTubeEmbedUrl(savedUrl) : null;

  mainEl.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">🎵 兒歌與影片溫習區</h2>
    </div>

    <div class="video-embed-box">
      <strong>🎬 學校官方評估影片（2026.12.11）— 一撳即播：</strong>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 14px">
        ${OFFICIAL_REVISION_VIDEOS.map(
          (v) => `<button class="btn-3d btn-purple btn-sm" data-official-yt="${v.youtubeId}" data-official-url="${v.url}">${v.emoji} ${v.title}</button>`
        ).join('')}
      </div>
      <strong>📺 或貼上其他 YouTube 連結：</strong>
      <div class="video-input-row">
        <input type="url" id="custom-video-input" placeholder="貼上 YouTube 連結 (例如 https://www.youtube.com/watch?v=...)" value="${savedUrl}" />
        <button class="btn-3d btn-teal btn-sm" id="btn-load-video">播放影片 ▶️</button>
      </div>
      <div id="video-player-area">
        ${
          embed
            ? `<div class="video-frame-wrap"><iframe src="${embed}" allowfullscreen></iframe></div>`
            : ''
        }
      </div>
    </div>

    <div class="song-grid">
      ${SONGS_AND_RHYMES.map(
        (song, idx) => `
        <div class="song-card">
          <div class="song-card-header">
            <div class="song-icon">${song.emoji}</div>
            <div>
              <div style="font-size:0.8rem;color:var(--text-muted);font-weight:700">${song.category}</div>
              <h3 style="margin:2px 0 0">${song.title}</h3>
            </div>
          </div>
          <div class="song-lyrics">${song.lyrics}</div>
          <div class="song-actions">
            <button class="btn-3d btn-orange btn-sm" data-read-song="${idx}">🔊 朗讀歌詞</button>
            <a class="btn-3d btn-blue btn-sm" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(song.searchQuery)}">🎬 YouTube 搵片</a>
          </div>
        </div>
      `
      ).join('')}
    </div>
  `;

  document.querySelectorAll('[data-official-yt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ytId = btn.dataset.officialYt;
      const url = btn.dataset.officialUrl;
      document.getElementById('custom-video-input').value = url;
      localStorage.setItem('jasper_custom_video_url', url);
      document.getElementById('video-player-area').innerHTML =
        `<div class="video-frame-wrap"><iframe src="https://www.youtube.com/embed/${ytId}" allowfullscreen></iframe></div>`;
    });
  });

  document.getElementById('btn-load-video').addEventListener('click', () => {
    const val = document.getElementById('custom-video-input').value.trim();
    localStorage.setItem('jasper_custom_video_url', val);
    const embedUrl = getYouTubeEmbedUrl(val);
    const area = document.getElementById('video-player-area');
    if (embedUrl) {
      area.innerHTML = `<div class="video-frame-wrap"><iframe src="${embedUrl}" allowfullscreen></iframe></div>`;
    } else {
      area.innerHTML = `<p style="color:var(--red);margin-top:8px">請輸入有效嘅 YouTube 連結！</p>`;
    }
  });

  mainEl.querySelectorAll('[data-read-song]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const song = SONGS_AND_RHYMES[Number(btn.dataset.readSong)];
      speak(song.lyrics.replace(/\n/g, ' '), song.lang);
    });
  });
}

// ==================== 7. COMMON KNOWLEDGE ====================
function renderKnowledge() {
  mainEl.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">🌍 常識小百科 (9個單元)</h2>
    </div>
    <div class="song-grid">
      ${COMMON_KNOWLEDGE_UNITS.map(
        (u, idx) => `
        <div class="song-card">
          <div class="song-card-header">
            <div class="song-icon">${u.emoji}</div>
            <h3 style="margin:0">${u.unit}</h3>
          </div>
          <div class="song-lyrics">${u.yue}\n\n${u.en}</div>
          <div class="song-actions">
            <button class="btn-3d btn-orange btn-sm" data-ck-yue="${idx}">🔊 廣東話講解</button>
            <button class="btn-3d btn-blue btn-sm" data-ck-en="${idx}">🔊 English</button>
          </div>
        </div>
      `
      ).join('')}
    </div>
  `;

  mainEl.querySelectorAll('[data-ck-yue]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const u = COMMON_KNOWLEDGE_UNITS[Number(btn.dataset.ckYue)];
      speak(u.yue, 'yue');
    });
  });
  mainEl.querySelectorAll('[data-ck-en]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const u = COMMON_KNOWLEDGE_UNITS[Number(btn.dataset.ckEn)];
      speak(u.en, 'en');
    });
  });
}

// ==================== 8. OFFICIAL YORK REVISION LINKS ====================
function renderSchoolLinks() {
  mainEl.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">🏫 學校官方溫習連結 (26-27 N1)</h2>
    </div>

    <h3 style="margin:10px 0">🎬 官方評估影片 (2026.12.11)</h3>
    <div class="song-grid" style="margin-bottom:24px">
      ${OFFICIAL_REVISION_VIDEOS.map(
        (v) => `
        <div class="song-card">
          <div class="song-card-header">
            <div class="song-icon">${v.emoji}</div>
            <div>
              <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700">2026.12.11 YouTube</div>
              <h3 style="margin:2px 0 0">${v.title}</h3>
            </div>
          </div>
          <div class="song-actions">
            <a class="btn-3d btn-teal btn-sm" style="text-decoration:none" target="_blank" rel="noopener" href="${v.url}">▶️ 打開 YouTube 影片</a>
          </div>
        </div>
      `
      ).join('')}
    </div>

    <h3 style="margin:10px 0">📅 12月認讀生字練習連結 (單元四 · 遞交錄音)</h3>
    <div class="song-grid" style="margin-bottom:24px">
      ${OFFICIAL_DEC_CHINESE_QUIZZES.map(
        (q) => `
        <div class="song-card">
          <div class="song-card-header">
            <div class="song-icon">🗣️</div>
            <div>
              <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700">${q.date} · 遞交：${q.due}</div>
              <h3 style="margin:2px 0 0">${q.title}</h3>
            </div>
          </div>
          <div class="song-actions">
            <a class="btn-3d btn-orange btn-sm" style="text-decoration:none" target="_blank" rel="noopener" href="${q.url}">🌐 開啟認字練習</a>
          </div>
        </div>
      `
      ).join('')}
    </div>

    <h3 style="margin:10px 0">🍂 11月認讀生字練習連結 (單元二・三)</h3>
    <div class="song-grid" style="margin-bottom:24px">
      ${OFFICIAL_NOV_CHINESE_QUIZZES.map(
        (q) => `
        <div class="song-card">
          <div class="song-card-header">
            <div class="song-icon">🍁</div>
            <div>
              <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700">${q.date} · 遞交：${q.due}</div>
              <h3 style="margin:2px 0 0">${q.title}</h3>
            </div>
          </div>
          <div class="song-actions">
            <a class="btn-3d btn-orange btn-sm" style="text-decoration:none" target="_blank" rel="noopener" href="${q.url}">🌐 開啟認字練習</a>
          </div>
        </div>
      `
      ).join('')}
    </div>

    <h3 style="margin:10px 0">🎃 10月認讀生字練習連結 (單元一・二)</h3>
    <div class="song-grid" style="margin-bottom:24px">
      ${OFFICIAL_OCT_CHINESE_QUIZZES.map(
        (q) => `
        <div class="song-card">
          <div class="song-card-header">
            <div class="song-icon">🎃</div>
            <div>
              <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700">${q.date} · 遞交：${q.due}</div>
              <h3 style="margin:2px 0 0">${q.title}</h3>
            </div>
          </div>
          <div class="song-actions">
            <a class="btn-3d btn-orange btn-sm" style="text-decoration:none" target="_blank" rel="noopener" href="${q.url}">🌐 開啟認字練習</a>
          </div>
        </div>
      `
      ).join('')}
    </div>

    <h3 style="margin:10px 0">📝 官方網上溫習練習 (2026.12.14 – 12.18)</h3>
    <div class="song-grid">
      ${OFFICIAL_YORK_QUIZZES.map(
        (q) => `
        <div class="song-card">
          <div class="song-card-header">
            <div class="song-icon">${q.subject === 'English' ? '🔤' : q.subject === 'Mathematics' ? '🔢' : '🀄'}</div>
            <div>
              <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700">${q.date} · ${q.subject}</div>
              <h3 style="margin:2px 0 0">${q.title}</h3>
            </div>
          </div>
          <div class="song-actions">
            <a class="btn-3d btn-blue btn-sm" style="text-decoration:none" target="_blank" rel="noopener" href="${q.url}">🌐 開啟學校 Quiz</a>
          </div>
        </div>
      `
      ).join('')}
    </div>
  `;
}

// ==================== 9. CAR DRAWING & COLORING STUDIO ====================
function renderDrawing() {
  let selectedCar = CAR_TEMPLATES[0];
  let drawMode = 'color'; // 'color' (bold outline on top) or 'trace' (faded guide)
  let currentColor = '#EF476F';
  let brushSize = 18;
  let history = [];
  let roadPaused = false;
  let mapTheme = 'town'; // 'town' (Happy Town playmat) or 'city' (City Roundabout)

  let garageCars = [];
  try {
    garageCars = JSON.parse(localStorage.getItem('jasper_car_garage') || '[]');
  } catch {
    garageCars = [];
  }

  function saveGarage() {
    try {
      localStorage.setItem('jasper_car_garage', JSON.stringify(garageCars));
    } catch {
      // Keep recent items if storage limit is reached
      if (garageCars.length > 6) {
        garageCars = garageCars.slice(-6);
        localStorage.setItem('jasper_car_garage', JSON.stringify(garageCars));
      }
    }
  }

  const COLORS = [
    { hex: '#EF476F', name: 'Red 紅色' },
    { hex: '#FF9F1C', name: 'Orange 橙色' },
    { hex: '#FFD166', name: 'Yellow 黃色' },
    { hex: '#52B788', name: 'Green 綠色' },
    { hex: '#4CC9F0', name: 'Blue 藍色' },
    { hex: '#9B5DE5', name: 'Purple 紫色' },
    { hex: '#FF6B9D', name: 'Pink 粉紅色' },
    { hex: '#8B5E34', name: 'Brown 啡色' },
    { hex: '#2D3142', name: 'Black 黑色' },
    { hex: '#FFFFFF', name: 'Eraser 擦膠' },
  ];

  mainEl.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">🎨 小畫家・汽車畫畫室</h2>
      <div class="tab-group">
        <button class="tab-btn active" id="mode-color">🖍️ 填色模式 (線條保護)</button>
        <button class="tab-btn" id="mode-trace">✏️ 描線練習 (跟住畫)</button>
      </div>
    </div>

    <div class="draw-studio">
      <div class="car-picker-row" id="car-picker-row">
        ${CAR_TEMPLATES.map(
          (c, idx) => `
          <button class="car-thumb-btn ${idx === 0 ? 'active' : ''}" data-car-idx="${idx}">
            ${c.img ? `<img src="${c.img}" alt="${c.en}" />` : `<div style="font-size:2.4rem;line-height:64px">📄</div>`}
            <span>${c.nameZh}</span>
            <small>${c.en}</small>
          </button>
        `
        ).join('')}
      </div>

      <div class="draw-workspace">
        <div class="car-bilingual-title">
          <div class="zh-name" id="selected-car-zh">${selectedCar.nameZh}（普通話：${selectedCar.cmn}）</div>
          <div class="en-name" id="selected-car-en">${selectedCar.en}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center">
          <button class="lang-chip chip-en" id="car-say-en">🔊 English</button>
          <button class="lang-chip chip-yue" id="car-say-yue">🔊 廣東話</button>
          <button class="lang-chip chip-cmn" id="car-say-cmn">🔊 普通話</button>
        </div>

        <div class="draw-canvas-wrap" id="draw-canvas-wrap">
          <canvas id="draw-canvas" width="600" height="600"></canvas>
          <img id="draw-template-overlay" class="draw-template-overlay" src="${selectedCar.img || ''}" alt="${selectedCar.en}" />
        </div>

        <div class="draw-toolbar">
          ${COLORS.map(
            (col, i) =>
              `<button class="color-swatch ${i === 0 ? 'active' : ''}" data-col="${col.hex}" title="${col.name}" style="background:${col.hex}${col.hex === '#FFFFFF' ? ';border:2px dashed #999' : ''}"></button>`
          ).join('')}
        </div>

        <div class="draw-toolbar">
          <button class="brush-btn" data-size="8">幼筆</button>
          <button class="brush-btn active" data-size="18">中筆</button>
          <button class="brush-btn" data-size="34">粗筆</button>
          <button class="btn-3d btn-yellow btn-sm" id="btn-draw-undo">↩️ 還原</button>
          <button class="btn-3d btn-pink btn-sm" id="btn-draw-clear">🗑️ 清空</button>
          <button class="btn-3d btn-blue btn-sm" id="btn-to-parking">🅿️ 放入停車場</button>
          <button class="btn-3d btn-green btn-sm" id="btn-to-road">🛣️ 放上馬路開車</button>
          <button class="btn-3d btn-purple btn-sm" id="btn-draw-save">💾 下載圖片</button>
        </div>
      </div>
    </div>

    <div class="garage-section">
      <!-- Interactive City Road Playmat Scene -->
      <section class="road-world">
        <div class="road-header">
          <h3>🛣️ 快樂馬路</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <div class="tab-group" style="padding:4px">
              <button class="tab-btn active" id="btn-map-town" style="padding:5px 12px;font-size:0.86rem">🎡 快樂小鎮</button>
              <button class="tab-btn" id="btn-map-city" style="padding:5px 12px;font-size:0.86rem">🏙️ 城市迴旋處</button>
            </div>
            <button class="btn-3d btn-yellow btn-sm" id="btn-toggle-traffic">🚦 紅綠燈：綠燈行駛中</button>
          </div>
        </div>
        <div class="city-map-wrap" id="city-map-wrap">
          <div id="city-map-svg-slot" style="width:100%;height:100%"></div>
          <div class="city-cars-layer" id="city-cars-layer"></div>
        </div>
      </section>

      <!-- Interactive Parking Lot -->
      <section class="parking-lot">
        <div class="parking-header">
          <h3>🅿️ Jasper 嘅汽車停車場</h3>
          <span style="font-size:0.9rem;color:var(--text-muted)">畫完汽車可以泊入嚟或者隨時開出馬路！</span>
        </div>
        <div class="parking-grid" id="parking-grid"></div>
      </section>
    </div>
  `;

  const canvas = document.getElementById('draw-canvas');
  const ctx = canvas.getContext('2d');
  const overlay = document.getElementById('draw-template-overlay');

  function clearCanvas() {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    history = [canvas.toDataURL()];
  }
  clearCanvas();

  function exportArtworkThumb() {
    const out = document.createElement('canvas');
    out.width = 240;
    out.height = 240;
    const octx = out.getContext('2d');
    octx.drawImage(canvas, 0, 0, out.width, out.height);
    if (selectedCar.img && !overlay.classList.contains('hidden')) {
      octx.globalCompositeOperation = 'multiply';
      if (drawMode === 'trace') octx.globalAlpha = 0.35;
      octx.drawImage(overlay, 0, 0, out.width, out.height);
    }
    return out.toDataURL('image/jpeg', 0.86);
  }

  function exportFullPng() {
    const out = document.createElement('canvas');
    out.width = canvas.width;
    out.height = canvas.height;
    const octx = out.getContext('2d');
    octx.drawImage(canvas, 0, 0);
    if (selectedCar.img && !overlay.classList.contains('hidden')) {
      octx.globalCompositeOperation = 'multiply';
      if (drawMode === 'trace') octx.globalAlpha = 0.35;
      octx.drawImage(overlay, 0, 0, out.width, out.height);
    }
    return out.toDataURL('image/png');
  }

  function renderMapSvg() {
    const slot = document.getElementById('city-map-svg-slot');
    if (!slot) return;

    if (mapTheme === 'town') {
      slot.innerHTML = `
        <svg class="city-map-svg" viewBox="0 0 800 620" xmlns="http://www.w3.org/2000/svg">
          <!-- Bright Meadow Green Background -->
          <rect width="800" height="620" fill="#80CB4E"/>
          <!-- River & Pond (Top-left to Center) -->
          <path d="M 190 0 Q 250 40 310 65 L 335 120 Q 280 150 320 210 Q 380 250 440 200 Q 470 140 390 110 L 340 55 Q 290 25 260 0 Z" fill="#6EC6E6"/>
          <ellipse cx="385" cy="175" rx="95" ry="62" fill="#77D0F0"/>
          <!-- Snowy Mountains & Windmills (Top-Right) -->
          <polygon points="490,78 528,16 565,78" fill="#52B788"/><polygon points="514,38 528,16 542,38 534,34 528,40 522,34" fill="#FFFFFF"/>
          <polygon points="548,78 592,10 636,78" fill="#40916C"/><polygon points="574,36 592,10 610,36 600,32 592,38 584,32" fill="#FFFFFF"/>
          <!-- Pine Trees Top-Left -->
          <polygon points="35,76 55,34 75,76" fill="#2D6A4F"/><polygon points="75,72 95,28 115,72" fill="#40916C"/><polygon points="112,78 130,38 148,78" fill="#2D6A4F"/>
          <!-- Hot Air Balloon -->
          <g transform="translate(690, 12)">
            <ellipse cx="30" cy="34" rx="24" ry="30" fill="#EF476F"/>
            <path d="M 30 4 Q 18 34 30 64 Q 42 34 30 4 Z" fill="#FFFFFF"/>
            <rect x="23" y="68" width="14" height="10" rx="2" fill="#8B5E34"/>
          </g>

          <!-- Main Town Roads -->
          <g fill="none" stroke="#8D959E" stroke-width="56" stroke-linecap="round" stroke-linejoin="round">
            <path id="city-path-outer" d="M 155 82 L 635 82 Q 735 82 735 175 L 735 455 Q 735 548 635 548 L 155 548 Q 58 548 58 455 L 58 175 Q 58 82 155 82 Z"/>
            <path id="city-path-roundabout" d="M 220 82 Q 230 265 440 265 L 735 265 L 735 375 L 58 375 L 58 175 Q 58 82 155 82 Z"/>
            <path d="M 555 265 L 555 548"/>
          </g>

          <!-- White Dashed Markings -->
          <g fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-dasharray="14 12" stroke-linecap="round" opacity="0.92">
            <path d="M 155 82 L 635 82 Q 735 82 735 175 L 735 455 Q 735 548 635 548 L 155 548 Q 58 548 58 455 L 58 175 Q 58 82 155 82 Z"/>
            <path d="M 220 82 Q 230 265 440 265 L 735 265"/>
            <path d="M 58 375 L 555 375"/>
            <path d="M 555 265 L 555 548"/>
          </g>

          <!-- White Bridge Railings over River -->
          <rect x="295" y="48" width="76" height="6" fill="#FFFFFF"/><rect x="295" y="108" width="76" height="6" fill="#FFFFFF"/>

          <!-- Farm Windmill & Blue Barn (Left) -->
          <g transform="translate(115, 118)">
            <polygon points="18,62 28,22 52,22 62,62" fill="#FFF3B0" stroke="#D4A373" stroke-width="2"/>
            <polygon points="24,22 40,6 56,22" fill="#457B9D"/>
            <line x1="20" y1="6" x2="60" y2="46" stroke="#1D3557" stroke-width="4" stroke-linecap="round"/>
            <line x1="60" y1="6" x2="20" y2="46" stroke="#1D3557" stroke-width="4" stroke-linecap="round"/>
          </g>
          <g transform="translate(95, 238)">
            <rect x="8" y="28" width="76" height="54" fill="#1D84B5" stroke="#115577" stroke-width="2"/>
            <polygon points="2,30 46,4 90,30" fill="#115577"/>
            <rect x="36" y="54" width="22" height="28" fill="#1D3557"/>
            <rect x="16" y="38" width="16" height="12" fill="#FFFFFF"/><rect x="60" y="38" width="16" height="12" fill="#FFFFFF"/>
          </g>
          <!-- White Farm Fence -->
          <rect x="92" y="324" width="175" height="8" fill="#FFFFFF"/>

          <!-- Factory (Top-Right) -->
          <g transform="translate(462, 112)">
            <rect x="24" y="8" width="14" height="44" fill="#E63946"/>
            <rect x="84" y="2" width="16" height="50" fill="#E63946"/>
            <rect x="108" y="18" width="26" height="34" fill="#4CC9F0"/>
            <rect x="14" y="50" width="190" height="58" rx="4" fill="#FFFFFF" stroke="#ADB5BD" stroke-width="2"/>
            <rect x="24" y="60" width="44" height="16" fill="#495057"/><rect x="78" y="60" width="44" height="16" fill="#495057"/>
          </g>

          <!-- Middle Village Houses -->
          <g transform="translate(274, 278)">
            <rect x="6" y="22" width="42" height="34" fill="#E63946"/><polygon points="2,24 27,4 52,24" fill="#7F1D1D"/>
            <rect x="62" y="14" width="54" height="42" fill="#FFF3B0"/><polygon points="56,16 89,0 122,16" fill="#457B9D"/>
            <rect x="128" y="20" width="46" height="36" fill="#4CC9F0"/><polygon points="124,22 151,4 178,22" fill="#1D3557"/>
          </g>

          <!-- Gas Station (Bottom-Left) -->
          <g transform="translate(116, 412)">
            <rect x="4" y="4" width="110" height="14" rx="4" fill="#FF9F1C"/>
            <rect x="16" y="18" width="8" height="46" fill="#FFFFFF"/><rect x="94" y="18" width="8" height="46" fill="#FFFFFF"/>
            <rect x="34" y="34" width="18" height="30" rx="3" fill="#EF476F"/><rect x="58" y="34" width="18" height="30" rx="3" fill="#EF476F"/>
          </g>

          <!-- Amusement Park Swing Carousel (Bottom-Center) -->
          <g transform="translate(308, 408)">
            <rect x="18" y="64" width="74" height="14" rx="5" fill="#1D84B5"/>
            <rect x="49" y="30" width="12" height="36" fill="#FFD166"/>
            <polygon points="12,32 55,4 98,32" fill="#EF476F" stroke="#FFFFFF" stroke-width="2"/>
            <line x1="20" y1="32" x2="16" y2="54" stroke="#457B9D" stroke-width="2"/>
            <line x1="90" y1="32" x2="94" y2="54" stroke="#457B9D" stroke-width="2"/>
          </g>

          <!-- Hospital (Bottom-Right) -->
          <g transform="translate(596, 304)">
            <rect x="16" y="12" width="66" height="58" rx="4" fill="#FFFFFF" stroke="#CED4DA" stroke-width="2"/>
            <polygon points="10,14 49,0 88,14" fill="#E63946"/>
            <circle cx="49" cy="28" r="10" fill="#4CC9F0"/>
            <path d="M 49 22 V 34 M 43 28 H 55" stroke="#FFFFFF" stroke-width="3"/>
            <rect x="38" y="48" width="22" height="22" fill="#E63946"/>
          </g>

          <!-- Interactive Traffic Lights -->
          <g class="city-traffic-light" transform="translate(212, 54)">
            <rect x="4" y="22" width="4" height="14" fill="#2D3142"/><rect width="12" height="24" rx="4" fill="#2D3142"/>
            <circle class="tl-red" cx="6" cy="7" r="3.5" fill="#555"/><circle class="tl-green" cx="6" cy="17" r="3.5" fill="#52B788"/>
          </g>
          <g class="city-traffic-light" transform="translate(549, 212)">
            <rect x="4" y="22" width="4" height="14" fill="#2D3142"/><rect width="12" height="24" rx="4" fill="#2D3142"/>
            <circle class="tl-red" cx="6" cy="7" r="3.5" fill="#555"/><circle class="tl-green" cx="6" cy="17" r="3.5" fill="#52B788"/>
          </g>
        </svg>
      `;
    } else {
      slot.innerHTML = `
        <svg class="city-map-svg" viewBox="0 0 800 620" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="620" fill="#E9F5DB"/>
          <ellipse cx="145" cy="95" rx="90" ry="52" fill="#B5E48C"/>
          <ellipse cx="670" cy="495" rx="95" ry="55" fill="#B5E48C"/>
          <ellipse cx="290" cy="425" rx="135" ry="135" fill="#B5E48C"/>
          <ellipse cx="585" cy="300" rx="80" ry="60" fill="#B5E48C"/>
          <g fill="none" stroke="#6C757D" stroke-width="58" stroke-linecap="round" stroke-linejoin="round">
            <path id="city-path-outer" d="M 120 155 L 120 90 Q 120 65 155 65 L 680 65 Q 725 65 725 110 L 725 520 Q 725 560 680 560 L 125 560 Q 80 560 80 515 L 80 270 Q 80 230 120 230 L 490 230 Q 530 230 530 270 L 530 560"/>
            <path id="city-path-roundabout" d="M 335 65 L 335 305 A 115 115 0 1 1 334.9 305 Z"/>
            <path d="M 80 180 L 245 180"/><path d="M 450 420 L 725 420"/><path d="M 425 230 L 425 145 L 595 145"/>
          </g>
          <g fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-dasharray="14 12" stroke-linecap="round" opacity="0.9">
            <path d="M 120 155 L 120 90 Q 120 65 155 65 L 680 65 Q 725 65 725 110 L 725 520 Q 725 560 680 560 L 125 560 Q 80 560 80 515 L 80 270 Q 80 230 120 230 L 490 230 Q 530 230 530 270 L 530 560"/>
            <path d="M 335 65 L 335 305 A 115 115 0 1 1 334.9 305"/><path d="M 450 420 L 725 420"/><path d="M 425 230 L 425 145 L 595 145"/>
          </g>
          <rect x="303" y="196" width="64" height="68" fill="#5C636A"/>
          <line x1="305" y1="196" x2="305" y2="264" stroke="#E9ECEF" stroke-width="5"/><line x1="365" y1="196" x2="365" y2="264" stroke="#E9ECEF" stroke-width="5"/>
          <circle cx="335" cy="420" r="78" fill="#99D98C" stroke="#FFFFFF" stroke-width="4"/>
          <rect x="303" y="395" width="64" height="46" rx="5" fill="#FFF3D6" stroke="#D4A373" stroke-width="2.5"/>
          <polygon points="297,397 373,397 365,378 305,378" fill="#EF476F"/>
          <g fill="#FFFFFF" opacity="0.95">
            <rect x="260" y="42" width="6" height="46"/><rect x="272" y="42" width="6" height="46"/><rect x="284" y="42" width="6" height="46"/>
            <rect x="57" y="365" width="46" height="6"/><rect x="57" y="377" width="46" height="6"/><rect x="57" y="389" width="46" height="6"/>
            <rect x="702" y="315" width="46" height="6"/><rect x="702" y="327" width="46" height="6"/><rect x="702" y="339" width="46" height="6"/>
          </g>
          <g class="city-traffic-light" transform="translate(292, 102)">
            <rect x="5" y="24" width="4" height="16" fill="#2D3142"/><rect width="14" height="26" rx="5" fill="#2D3142"/>
            <circle class="tl-red" cx="7" cy="7" r="4" fill="#555"/><circle class="tl-green" cx="7" cy="19" r="4" fill="#52B788"/>
          </g>
          <g class="city-traffic-light" transform="translate(672, 286)">
            <rect x="5" y="24" width="4" height="16" fill="#2D3142"/><rect width="14" height="26" rx="5" fill="#2D3142"/>
            <circle class="tl-red" cx="7" cy="7" r="4" fill="#555"/><circle class="tl-green" cx="7" cy="19" r="4" fill="#52B788"/>
          </g>
        </svg>
      `;
    }
  }

  renderMapSvg();

  document.getElementById('btn-map-town').addEventListener('click', () => {
    mapTheme = 'town';
    document.getElementById('btn-map-town').classList.add('active');
    document.getElementById('btn-map-city').classList.remove('active');
    renderMapSvg();
    renderGarageViews();
  });
  document.getElementById('btn-map-city').addEventListener('click', () => {
    mapTheme = 'city';
    document.getElementById('btn-map-city').classList.add('active');
    document.getElementById('btn-map-town').classList.remove('active');
    renderMapSvg();
    renderGarageViews();
  });

  let roadAnimFrame = null;
  const roadCarEls = new Map();

  function updateTrafficLightsUI() {
    const btn = document.getElementById('btn-toggle-traffic');
    if (btn) {
      btn.textContent = roadPaused ? '🚦 紅綠燈：紅燈停車中（撳我轉綠燈）' : '🚦 紅綠燈：綠燈行駛中（撳我停）';
    }
    document.querySelectorAll('.tl-red').forEach((el) => {
      el.setAttribute('fill', roadPaused ? '#EF476F' : '#555');
    });
    document.querySelectorAll('.tl-green').forEach((el) => {
      el.setAttribute('fill', roadPaused ? '#555' : '#52B788');
    });
  }

  function startCityRoadAnimation() {
    if (roadAnimFrame) cancelAnimationFrame(roadAnimFrame);
    const outerPath = document.getElementById('city-path-outer');
    const roundPath = document.getElementById('city-path-roundabout');
    if (!outerPath || !roundPath) return;

    const outerLen = outerPath.getTotalLength();
    const roundLen = roundPath.getTotalLength();
    let lastTime = performance.now();

    function step(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.getElementById('city-cars-layer')) {
        roadAnimFrame = null;
        return;
      }

      if (!roadPaused) {
        roadCarEls.forEach((meta) => {
          const path = meta.route === 'roundabout' ? roundPath : outerPath;
          const totalLen = meta.route === 'roundabout' ? roundLen : outerLen;
          meta.dist = (meta.dist + meta.speed * dt) % totalLen;
          const pt = path.getPointAtLength(meta.dist);
          meta.el.style.left = `${(pt.x / 800) * 100}%`;
          meta.el.style.top = `${(pt.y / 620) * 100}%`;
        });
      }
      roadAnimFrame = requestAnimationFrame(step);
    }
    roadAnimFrame = requestAnimationFrame(step);
  }

  function renderGarageViews() {
    const carsLayer = document.getElementById('city-cars-layer');
    const parkEl = document.getElementById('parking-grid');

    const roadCars = garageCars.filter((c) => c.location === 'road');
    const parkedCars = garageCars.filter((c) => c.location === 'parking');

    roadCarEls.clear();
    if (!roadCars.length) {
      carsLayer.innerHTML = `<div class="road-empty-banner">馬路仲未有車行駛，畫完撳「🛣️ 放上馬路開車」或者喺停車場開出嚟啦！</div>`;
    } else {
      const outerPath = document.getElementById('city-path-outer');
      const roundPath = document.getElementById('city-path-roundabout');
      const outerLen = outerPath ? outerPath.getTotalLength() : 2000;
      const roundLen = roundPath ? roundPath.getTotalLength() : 1000;

      carsLayer.innerHTML = roadCars
        .map(
          (car) => `
          <div class="city-car-sprite" data-say-car="${car.uid}" id="sprite-${car.uid}">
            <div class="city-car-bubble">
              <img src="${car.dataUrl}" alt="${car.en}" />
            </div>
            <div class="city-car-tag">
              <span>${car.nameZh} · ${car.en}</span>
              <button data-move-park="${car.uid}" title="泊入停車場">🅿️</button>
              <button data-del-car="${car.uid}" title="移走" style="background:#EF476F">✕</button>
            </div>
          </div>
        `
        )
        .join('');

      roadCars.forEach((car, idx) => {
        const el = document.getElementById(`sprite-${car.uid}`);
        const route = idx % 2 === 0 ? 'outer' : 'roundabout';
        const totalLen = route === 'roundabout' ? roundLen : outerLen;
        const initDist = ((idx * 280) % totalLen);
        const path = route === 'roundabout' ? roundPath : outerPath;
        if (path && el) {
          const pt = path.getPointAtLength(initDist);
          el.style.left = `${(pt.x / 800) * 100}%`;
          el.style.top = `${(pt.y / 620) * 100}%`;
          roadCarEls.set(car.uid, {
            el,
            route,
            dist: initDist,
            speed: route === 'roundabout' ? 88 + (idx % 3) * 15 : 115 + (idx % 3) * 18,
          });
        }
      });
    }
    updateTrafficLightsUI();
    startCityRoadAnimation();

    if (!parkedCars.length) {
      parkEl.innerHTML = `<div class="garage-empty">停車場暫時空置，畫完車仔撳「🅿️ 放入停車場」就可以泊好喺度！</div>`;
    } else {
      parkEl.innerHTML = parkedCars
        .map(
          (car, idx) => `
        <div class="parking-bay">
          <span class="bay-badge">P${idx + 1}</span>
          <img src="${car.dataUrl}" alt="${car.en}" />
          <strong>${car.nameZh}</strong>
          <small style="color:var(--blue-dark);font-weight:700">${car.en}</small>
          <div class="lang-btn-row">
            <button class="lang-chip chip-en" data-car-lang="en" data-car-text="${car.en}">EN</button>
            <button class="lang-chip chip-yue" data-car-lang="yue" data-car-text="${car.nameZh}">粵</button>
            <button class="lang-chip chip-cmn" data-car-lang="cmn" data-car-text="${car.cmn}">普</button>
          </div>
          <div class="road-car-actions" style="margin-top:4px">
            <button class="mini-btn mini-btn-drive" data-move-road="${car.uid}">🛣️ 開出馬路</button>
            <button class="mini-btn mini-btn-del" data-del-car="${car.uid}">🗑️</button>
          </div>
        </div>
      `
        )
        .join('');
    }

    // Bind road & parking interactions
    document.querySelectorAll('[data-say-car]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const found = garageCars.find((c) => c.uid === card.dataset.sayCar);
        if (found) {
          playChime('pop');
          speak(`${found.en}!`, 'en');
        }
      });
    });

    document.querySelectorAll('[data-car-lang]').forEach((btn) => {
      btn.addEventListener('click', () => speak(btn.dataset.carText, btn.dataset.carLang));
    });

    document.querySelectorAll('[data-move-road]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = garageCars.find((c) => c.uid === btn.dataset.moveRoad);
        if (found) {
          found.location = 'road';
          saveGarage();
          renderGarageViews();
          playChime('success');
          speak(`${found.en}! Vroom vroom!`, 'en');
        }
      });
    });

    document.querySelectorAll('[data-move-park]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const found = garageCars.find((c) => c.uid === btn.dataset.movePark);
        if (found) {
          found.location = 'parking';
          saveGarage();
          renderGarageViews();
          playChime('pop');
        }
      });
    });

    document.querySelectorAll('[data-del-car]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        garageCars = garageCars.filter((c) => c.uid !== btn.dataset.delCar);
        saveGarage();
        renderGarageViews();
      });
    });
  }

  renderGarageViews();

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  let drawing = false;
  function startDraw(e) {
    e.preventDefault();
    drawing = true;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = brushSize;
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();
  }

  function moveDraw(e) {
    if (!drawing) return;
    e.preventDefault();
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function endDraw() {
    if (!drawing) return;
    drawing = false;
    ctx.closePath();
    if (history.length > 20) history.shift();
    history.push(canvas.toDataURL());
  }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', moveDraw);
  window.addEventListener('mouseup', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', moveDraw, { passive: false });
  window.addEventListener('touchend', endDraw);

  // Car template switching
  document.querySelectorAll('.car-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.car-thumb-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedCar = CAR_TEMPLATES[Number(btn.dataset.carIdx)];
      document.getElementById('selected-car-zh').textContent = `${selectedCar.nameZh}（普通話：${selectedCar.cmn}）`;
      document.getElementById('selected-car-en').textContent = selectedCar.en;
      if (selectedCar.img) {
        overlay.src = selectedCar.img;
        overlay.classList.remove('hidden');
      } else {
        overlay.classList.add('hidden');
      }
      clearCanvas();
      speak(selectedCar.en, 'en');
    });
  });

  // Modes
  document.getElementById('mode-color').addEventListener('click', () => {
    drawMode = 'color';
    document.getElementById('mode-color').classList.add('active');
    document.getElementById('mode-trace').classList.remove('active');
    overlay.classList.remove('tracing-mode');
  });
  document.getElementById('mode-trace').addEventListener('click', () => {
    drawMode = 'trace';
    document.getElementById('mode-trace').classList.add('active');
    document.getElementById('mode-color').classList.remove('active');
    overlay.classList.add('tracing-mode');
  });

  // Trilingual Speech buttons
  document.getElementById('car-say-en').onclick = () => speak(selectedCar.en, 'en');
  document.getElementById('car-say-yue').onclick = () => speak(selectedCar.nameZh, 'yue');
  document.getElementById('car-say-cmn').onclick = () => speak(selectedCar.cmn, 'cmn');

  // Colors & Brush sizes
  document.querySelectorAll('.color-swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      currentColor = sw.dataset.col;
    });
  });
  document.querySelectorAll('.brush-btn').forEach((bb) => {
    bb.addEventListener('click', () => {
      document.querySelectorAll('.brush-btn').forEach((b) => b.classList.remove('active'));
      bb.classList.add('active');
      brushSize = Number(bb.dataset.size);
    });
  });

  // Undo, Clear, Add to Parking / Road, Save
  document.getElementById('btn-draw-undo').addEventListener('click', () => {
    if (history.length <= 1) return;
    history.pop();
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = history[history.length - 1];
  });

  document.getElementById('btn-draw-clear').addEventListener('click', clearCanvas);

  function addArtworkToGarage(location) {
    const item = {
      uid: `car_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      id: selectedCar.id,
      nameZh: selectedCar.nameZh,
      en: selectedCar.en,
      cmn: selectedCar.cmn,
      location,
      dataUrl: exportArtworkThumb(),
    };
    garageCars.unshift(item);
    saveGarage();
    renderGarageViews();
    addStars(2);
    playChime('success');
    if (location === 'road') {
      speak(`${selectedCar.en}! Vroom vroom!`, 'en');
    } else {
      speak(`${selectedCar.nameZh} 泊好車啦！`, 'yue');
    }
  }

  document.getElementById('btn-to-parking').addEventListener('click', () => {
    addArtworkToGarage('parking');
    document.querySelector('.parking-lot').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('btn-to-road').addEventListener('click', () => {
    addArtworkToGarage('road');
    document.querySelector('.road-world').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('btn-toggle-traffic').addEventListener('click', () => {
    roadPaused = !roadPaused;
    updateTrafficLightsUI();
  });

  document.getElementById('btn-draw-save').addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `jasper-${selectedCar.id}.png`;
    link.href = exportFullPng();
    link.click();
    showCelebration('好靚嘅畫作呀 Jasper！ 🎨', '你完成咗自己嘅汽車畫作，仲得到星星獎勵！');
    addStars(2);
  });
}

// ==================== SHARED LISTEN QUIZ HELPER ====================
function runListenQuiz(container, { items, total, promptFn, speakFn, optionVisualFn }) {
  let step = 0;
  let score = 0;

  function pickRound() {
    if (step >= total) {
      showCelebration('好犀利呀 Jasper！ 🌟', `你完成咗 ${total} 題聽音遊戲，得到 ${score} 粒星星！`);
      step = 0;
      score = 0;
      pickRound();
      return;
    }

    const shuffled = [...items].sort(() => Math.random() - 0.5);
    const target = shuffled[0];
    const options = shuffled.slice(0, 3).sort(() => Math.random() - 0.5);
    const pct = Math.round(((step + 1) / total) * 100);

    container.innerHTML = `
      <div class="quiz-box">
        <div class="quiz-progress">
          <span>第 ${step + 1} / ${total} 題</span>
          <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          <span>⭐ ${score}</span>
        </div>
        <div class="quiz-prompt-row">
          <p class="quiz-question">${promptFn(target)}</p>
          <button class="btn-3d btn-orange btn-sm" id="btn-replay-sound">🔊 再聽一次</button>
        </div>
        <div class="quiz-options-grid">
          ${options
            .map(
              (opt, idx) => `
            <button class="quiz-option-btn" data-opt="${idx}">
              ${optionVisualFn(opt)}
            </button>
          `
            )
            .join('')}
        </div>
        <div class="quiz-feedback" id="quiz-fb"></div>
      </div>
    `;

    document.getElementById('btn-replay-sound').onclick = () => speakFn(target);
    speakFn(target);

    let locked = false;
    container.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        const chosen = options[Number(btn.dataset.opt)];
        const fb = document.getElementById('quiz-fb');
        if (chosen === target) {
          locked = true;
          btn.classList.add('correct');
          fb.innerHTML = '🎉 答啱咗！+1 ⭐';
          fb.style.color = 'var(--green-dark)';
          score++;
          addStars(1);
          playChime('success');
          setTimeout(() => {
            step++;
            pickRound();
          }, 1100);
        } else {
          btn.classList.add('wrong');
          fb.innerHTML = '再試下啦！你可以聽多一次 🔊';
          fb.style.color = 'var(--red)';
          playChime('wrong');
          setTimeout(() => btn.classList.remove('wrong'), 400);
        }
      });
    });
  }

  pickRound();
}

// Init
setupModals();
initSpeech(populateVoiceSelectors);
navigate('home');
