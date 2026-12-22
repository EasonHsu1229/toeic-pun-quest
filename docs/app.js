/* 諧音單字大冒險 (TOEIC Pun Quest) — Interactive Parent-Kid Vocabulary Game Engine */
(function () {
  'use strict';

  const THEMES = window.TOEIC_THEMES || [];
  const THEME_IDS = THEMES.map(t => t.id);
  const THEME_MAP = Object.fromEntries(THEMES.map(t => [t.id, t]));
  const SUB_EMOJIS = ['💡', '✨', '🌟', '🐾', '🎯', '🚀', '🎈', '🍀'];

  const TIERS = [
    { id: 'vip', label: '⭐ 精選 120', full: '⭐ 柴柴精選諧音 (120 字)', maxLevel: 0 },
    { id: 'lv1', label: '🌱 基礎 1,000', full: '🌱 Lv.1 基礎入門 (1,000 字)', maxLevel: 1 },
    { id: 'lv2', label: '📘 常用 2,500', full: '📘 Lv.2 日常常用 (2,500 字)', maxLevel: 2 },
    { id: 'lv3', label: '💼 多益 5,000', full: '💼 Lv.3 多益核心 (5,000 字)', maxLevel: 3 },
    { id: 'lv4', label: '🚀 進階 7,500', full: '🚀 Lv.4 進階職場 (7,500 字)', maxLevel: 4 },
    { id: 'all', label: '👑 全部 10,000', full: '👑 全部常用字 (10,000 字)', maxLevel: 5 }
  ];
  const TIER_MAP = Object.fromEntries(TIERS.map(t => [t.id, t]));

  // Hydrate all 10,000 offline words (120 handcrafted VIP + 9,880 ECDICT Traditional Chinese)
  const VOCAB = (window.TOEIC_VOCAB || []).map(w => ({ ...w, vip: true, tier: 1 }));
  const RAW_10K = window.TOEIC_VOCAB_10K_PACK || [];
  for (let i = 0; i < RAW_10K.length; i++) {
    const row = RAW_10K[i];
    const id = 121 + i;
    VOCAB.push({
      id,
      vip: false,
      word: row[0],
      phonetic: '/' + row[1] + '/',
      pos: row[2],
      zh: row[3],
      theme: THEME_IDS[row[4]] || 'life',
      level: row[5],
      tier: row[5],
      emoji: row[6],
      subEmoji: SUB_EMOJIS[id % SUB_EMOJIS.length],
      pun: row[7],
      story: null,
      example: null,
      exampleZh: null
    });
  }
  const VOCAB_BY_ID = new Map(VOCAB.map(w => [w.id, w]));

  const PREFIX_HINTS = [
    ['un', 'un-（不、反向）'], ['re', 're-（再次、回）'], ['pre', 'pre-（預先、之前）'],
    ['dis', 'dis-（分開、否定）'], ['mis', 'mis-（錯誤）'], ['over', 'over-（過度、上方）'],
    ['under', 'under-（不足、下方）'], ['inter', 'inter-（之間、互相）'], ['trans', 'trans-（跨越、轉換）'],
    ['sub', 'sub-（在下面、次級）'], ['super', 'super-（超級、之上）'], ['auto', 'auto-（自動、自己）'],
    ['tele', 'tele-（遠距離）'], ['micro', 'micro-（微小）'], ['multi', 'multi-（多重）'],
    ['co', 'co-（共同、一起）'], ['ex', 'ex-（向外、前任）'], ['in', 'in-（向內、不）']
  ];
  const SUFFIX_HINTS = [
    ['tion', '-tion（名詞動作）'], ['sion', '-sion（名詞狀態）'], ['ment', '-ment（名詞結果）'],
    ['ness', '-ness（性質名詞）'], ['able', '-able（可以…的）'], ['ible', '-ible（能夠…的）'],
    ['ful', '-ful（充滿…的）'], ['less', '-less（沒有…的）'], ['ous', '-ous（具有…的）'],
    ['ive', '-ive（…傾向的）'], ['ist', '-ist（專家、人）'], ['ize', '-ize（使成為…）'],
    ['ly', '-ly（副詞方式）'], ['er', '-er（做…的人或物）']
  ];

  function getWordStory(w) {
    if (w.story) return w.story;
    const lw = w.word.toLowerCase();
    const parts = [];
    if (lw.length >= 5) {
      for (const [pf, desc] of PREFIX_HINTS) {
        if (lw.startsWith(pf) && lw.length - pf.length >= 3) { parts.push(`字首 ${desc}`); break; }
      }
      for (const [sf, desc] of SUFFIX_HINTS) {
        if (lw.endsWith(sf) && lw.length - sf.length >= 3) { parts.push(`字尾 ${desc}`); break; }
      }
    }
    const rootNote = parts.length ? `（${parts.join(' + ')}）` : '';
    const mainMeaning = w.zh.split('；')[0];
    return `唸起來像「${w.pun}」，邊唸邊聯想「${mainMeaning}」的畫面${rootNote}！`;
  }

  function getWordExample(w) {
    if (w.example) return { en: w.example, zh: w.exampleZh || '' };
    const mainMeaning = w.zh.split('；')[0];
    if (w.pos.startsWith('v')) {
      return { en: `Try to use "${w.word}" in a sentence today.`, zh: `試著今天用「${w.word}（${mainMeaning}）」造一個句子吧！` };
    }
    if (w.pos.startsWith('adj')) {
      return { en: `This is a very ${w.word} example to remember.`, zh: `這是一個很好記的「${mainMeaning}」形容詞例子。` };
    }
    return { en: `Let us remember the word "${w.word}" together!`, zh: `一起把「${w.word}（${mainMeaning}）」這個常用字記下來吧！` };
  }

  function getWordPool(tierKey = null, themeId = null) {
    const key = tierKey || activeProfile().vocabTier || 'all';
    const tier = TIER_MAP[key] || TIER_MAP.all;
    return VOCAB.filter(w => {
      if (themeId && w.theme !== themeId) return false;
      if (key === 'vip') return w.vip;
      return w.vip || w.tier <= tier.maxLevel;
    });
  }

  function sampleRandom(pool, count, excludeId = null) {
    const len = pool.length;
    if (len === 0) return [];
    const out = [];
    const seen = new Set();
    if (excludeId !== null) seen.add(excludeId);
    const limit = Math.min(count, excludeId !== null ? len - 1 : len);
    let guard = 0;
    while (out.length < limit && guard < limit * 12 + 50) {
      guard++;
      const item = pool[Math.floor(Math.random() * len)];
      if (!seen.has(item.id)) {
        seen.add(item.id);
        out.push(item);
      }
    }
    if (out.length < limit) {
      for (let i = 0; i < len && out.length < limit; i++) {
        if (!seen.has(pool[i].id)) {
          seen.add(pool[i].id);
          out.push(pool[i]);
        }
      }
    }
    return out;
  }

  const STORAGE_KEY = 'toeic_pun_quest_v1';

  // ==================== Helpers ====================
  function todayStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== Native Android Bridge & Audio ====================
  const hasAndroid = () => typeof window.AndroidBridge !== 'undefined' && window.AndroidBridge !== null;

  function vibrate(ms = 18) {
    try {
      if (hasAndroid() && typeof window.AndroidBridge.vibrate === 'function') {
        window.AndroidBridge.vibrate(ms);
      } else if (navigator.vibrate) {
        navigator.vibrate(ms);
      }
    } catch (_) {}
  }

  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  const SFX = {
    playTone(freq, dur, type = 'sine', vol = 0.14, delay = 0) {
      if (state.muted) return;
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        const start = ctx.currentTime + delay;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(vol, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      } catch (_) {}
    },
    pop() {
      if (state.muted) return;
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t = ctx.currentTime;
        osc.frequency.setValueAtTime(380, t);
        osc.frequency.exponentialRampToValueAtTime(860, t + 0.09);
        gain.gain.setValueAtTime(0.16, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.12);
      } catch (_) {}
      vibrate(14);
    },
    correct() {
      this.playTone(523.25, 0.14, 'triangle', 0.16, 0);
      this.playTone(659.25, 0.14, 'triangle', 0.16, 0.08);
      this.playTone(783.99, 0.24, 'triangle', 0.18, 0.16);
      vibrate(25);
    },
    wrong() {
      this.playTone(240, 0.16, 'sine', 0.14, 0);
      this.playTone(190, 0.22, 'sine', 0.14, 0.1);
      vibrate(45);
    },
    click() {
      this.playTone(600, 0.05, 'sine', 0.08, 0);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => this.playTone(n, 0.26, 'triangle', 0.16, i * 0.09));
      vibrate(60);
    }
  };

  // Unlock Web Audio on first iOS Safari user gesture
  ['touchstart', 'pointerdown', 'click'].forEach(evt => {
    window.addEventListener(evt, () => {
      try { getAudioCtx(); } catch (_) {}
    }, { once: true, passive: true });
  });

  let cachedEnVoice = null;
  function pickEnglishVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return cachedEnVoice;
    cachedEnVoice =
      voices.find(v => /en[-_]US/i.test(v.lang) && /Samantha|Alex|Ava|Allison|Google US/i.test(v.name)) ||
      voices.find(v => /en[-_]US/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      null;
    return cachedEnVoice;
  }
  if ('speechSynthesis' in window) {
    pickEnglishVoice();
    window.speechSynthesis.onvoiceschanged = pickEnglishVoice;
  }

  function speakWord(text, slow = false) {
    if (!text) return;
    const p = activeProfile();
    const rate = slow ? 0.68 : (p.id === 'kid' ? 0.82 : 1.0);
    try {
      if (hasAndroid() && typeof window.AndroidBridge.speak === 'function') {
        window.AndroidBridge.speak(text, rate);
        return;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = rate;
        const v = pickEnglishVoice();
        if (v) u.voice = v;
        window.speechSynthesis.speak(u);
      }
    } catch (_) {}
  }

  // Register offline Service Worker on HTTPS/localhost (for iOS/iPadOS PWA)
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // ==================== Confetti Engine ====================
  const confettiCanvas = document.getElementById('confettiCanvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let confettiParticles = [];
  let confettiRAF = null;

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeConfetti);
  resizeConfetti();

  function launchConfetti(count = 55, originY = 0.35) {
    const colors = ['#FFB703', '#FB8500', '#16A34A', '#0EA5E9', '#F43F5E', '#8B5CF6'];
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: confettiCanvas.width * (0.15 + Math.random() * 0.7),
        y: confettiCanvas.height * originY,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 10 - 3,
        size: 6 + Math.random() * 7,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 14,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }
    if (!confettiRAF) tickConfetti();
  }

  function tickConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles = confettiParticles.filter(p => p.life > 0);
    for (const p of confettiParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.36;
      p.rot += p.vrot;
      p.life -= 0.014;
      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rot * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      confettiCtx.restore();
    }
    if (confettiParticles.length > 0) {
      confettiRAF = requestAnimationFrame(tickConfetti);
    } else {
      confettiRAF = null;
    }
  }

  // ==================== Persistent State ====================
  function defaultProfile(id, name, emoji, dailyGoal, vocabTier) {
    return {
      id,
      name,
      emoji,
      dailyGoal,
      vocabTier,
      stars: 0,
      streak: 0,
      checkInDates: [],
      todayDate: todayStr(),
      todayDoneIds: [],
      mastered: {},
      favorites: {},
      bubbleHighScore: 0
    };
  }

  function defaultState() {
    return {
      activeProfileId: 'kid',
      muted: false,
      profiles: {
        kid: defaultProfile('kid', '小冒險家', '🐣', 5, 'lv1'),
        adult: defaultProfile('adult', '大冒險家', '🦁', 10, 'all')
      }
    };
  }

  function loadState() {
    try {
      let raw = null;
      if (hasAndroid() && typeof window.AndroidBridge.loadState === 'function') {
        raw = window.AndroidBridge.loadState();
      }
      if (!raw) raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = defaultState();
        const merged = {
          ...def,
          ...parsed,
          profiles: {
            kid: { ...def.profiles.kid, ...(parsed.profiles && parsed.profiles.kid) },
            adult: { ...def.profiles.adult, ...(parsed.profiles && parsed.profiles.adult) }
          }
        };
        // Reset todayDoneIds if date changed
        const t = todayStr();
        ['kid', 'adult'].forEach(pid => {
          if (merged.profiles[pid].todayDate !== t) {
            merged.profiles[pid].todayDate = t;
            merged.profiles[pid].todayDoneIds = [];
          }
        });
        return merged;
      }
    } catch (_) {}
    return defaultState();
  }

  let state = loadState();

  function saveState() {
    try {
      const json = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, json);
      if (hasAndroid() && typeof window.AndroidBridge.saveState === 'function') {
        window.AndroidBridge.saveState(json);
      }
    } catch (_) {}
  }

  function activeProfile() {
    return state.profiles[state.activeProfileId] || state.profiles.kid;
  }

  function recordWordPracticed(wordId, addStar = 2) {
    const p = activeProfile();
    const t = todayStr();
    if (p.todayDate !== t) {
      p.todayDate = t;
      p.todayDoneIds = [];
    }
    if (!p.todayDoneIds.includes(wordId)) {
      p.todayDoneIds.push(wordId);
    }
    p.mastered[wordId] = Math.min(3, (p.mastered[wordId] || 0) + 1);
    p.stars += addStar;

    // Auto check-in once dailyGoal reached
    if (p.todayDoneIds.length >= p.dailyGoal && !p.checkInDates.includes(t)) {
      p.checkInDates.push(t);
      p.streak = computeStreak(p.checkInDates);
      p.stars += 15;
    }
    saveState();
  }

  function computeStreak(dates) {
    const set = new Set(dates);
    let streak = 0;
    let d = 0;
    while (set.has(todayStr(-d))) {
      streak++;
      d++;
    }
    if (streak === 0 && set.has(todayStr(-1))) {
      d = 1;
      while (set.has(todayStr(-d))) {
        streak++;
        d++;
      }
    }
    return streak;
  }

  // ==================== Illustrated SVG Scene Badge ====================
  function renderSceneBadge(wordObj, compact = false) {
    const th = THEME_MAP[wordObj.theme] || THEMES[0];
    const svgBg = getThemeBackdropSVG(wordObj.theme, th.color, th.soft);
    return `
      <div class="scene-badge ${compact ? 'compact' : ''}" style="background:${th.soft};">
        ${svgBg}
        <span class="main-emoji">${wordObj.emoji}</span>
        <span class="sub-emoji">${wordObj.subEmoji}</span>
      </div>
    `;
  }

  function getThemeBackdropSVG(themeId, color, soft) {
    const patterns = {
      office: `<circle cx="95" cy="24" r="24" fill="${color}" opacity="0.22"/><rect x="10" y="76" width="96" height="40" rx="12" fill="${color}" opacity="0.16"/><circle cx="22" cy="28" r="7" fill="#FFFFFF" opacity="0.8"/>`,
      travel: `<path d="M0 78 Q58 55 116 78 L116 116 L0 116 Z" fill="${color}" opacity="0.2"/><circle cx="26" cy="26" r="14" fill="#FFFFFF" opacity="0.75"/><circle cx="42" cy="28" r="10" fill="#FFFFFF" opacity="0.75"/><path d="M16 54 Q58 34 100 44" stroke="${color}" stroke-width="2.5" stroke-dasharray="5 5" fill="none" opacity="0.45"/>`,
      money: `<circle cx="58" cy="58" r="44" fill="${color}" opacity="0.14"/><circle cx="22" cy="24" r="6" fill="#FFB703" opacity="0.6"/><circle cx="94" cy="30" r="8" fill="#FFB703" opacity="0.5"/><circle cx="26" cy="92" r="5" fill="${color}" opacity="0.35"/>`,
      dining: `<rect x="0" y="0" width="24" height="116" fill="${color}" opacity="0.1"/><rect x="48" y="0" width="24" height="116" fill="${color}" opacity="0.1"/><rect x="96" y="0" width="24" height="116" fill="${color}" opacity="0.1"/><circle cx="58" cy="60" r="38" fill="#FFFFFF" opacity="0.72"/>`,
      talk: `<ellipse cx="58" cy="54" rx="44" ry="34" fill="#FFFFFF" opacity="0.78"/><circle cx="24" cy="22" r="9" fill="${color}" opacity="0.2"/><circle cx="96" cy="26" r="6" fill="${color}" opacity="0.25"/>`,
      career: `<polygon points="58,10 70,40 102,42 78,62 86,94 58,76 30,94 38,62 14,42 46,40" fill="${color}" opacity="0.14"/><circle cx="58" cy="58" r="32" fill="#FFFFFF" opacity="0.65"/>`,
      tech: `<rect x="14" y="16" width="88" height="84" rx="22" fill="${color}" opacity="0.12"/><path d="M0 90 Q30 74 58 90 T116 90 L116 116 L0 116 Z" fill="${color}" opacity="0.18"/>`,
      life: `<circle cx="92" cy="24" r="18" fill="#FFB703" opacity="0.35"/><path d="M0 86 Q40 62 74 82 T116 74 L116 116 L0 116 Z" fill="${color}" opacity="0.22"/>`
    };
    return `<svg class="scene-bg" viewBox="0 0 116 116" xmlns="http://www.w3.org/2000/svg">${patterns[themeId] || patterns.office}</svg>`;
  }

  // ==================== Toast & Modal ====================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toastEl');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2000);
  }

  function openModal(html) {
    const bd = document.getElementById('modalBackdrop');
    const card = document.getElementById('modalCard');
    card.innerHTML = html;
    bd.classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.add('hidden');
  }

  document.getElementById('modalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modalBackdrop') closeModal();
  });

  // ==================== Navigation & Screen Router ====================
  let currentTab = 'home';
  let activeSession = null; // { type: 'daily'|'bubble'|'spell'|'quiz'|'theme_study', ... }
  let bubbleAnimRAF = null;
  let bubbleTimerInt = null;

  function stopBackgroundTimers() {
    if (bubbleAnimRAF) { cancelAnimationFrame(bubbleAnimRAF); bubbleAnimRAF = null; }
    if (bubbleTimerInt) { clearInterval(bubbleTimerInt); bubbleTimerInt = null; }
  }

  function updateHeader() {
    const p = activeProfile();
    const pill = document.getElementById('profileSwitchBtn');
    pill.className = `profile-pill ${p.id === 'kid' ? 'kid-active' : 'adult-active'}`;
    document.getElementById('profileEmoji').textContent = p.emoji;
    document.getElementById('profileName').textContent = p.name;
    document.getElementById('soundToggleBtn').textContent = state.muted ? '🔇' : '🔊';
    const curTier = TIER_MAP[p.vocabTier] || TIER_MAP.all;
    document.getElementById('headerSubtitle').textContent =
      `⭐ ${p.stars} · ${curTier.label} / 共 ${VOCAB.length.toLocaleString()} 字`;
  }

  function setTab(tab) {
    stopBackgroundTimers();
    activeSession = null;
    currentTab = tab;
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.getElementById('bottomNav').classList.remove('hidden');
    renderCurrentView();
  }

  function renderCurrentView() {
    updateHeader();
    const main = document.getElementById('mainView');
    main.scrollTop = 0;
    if (activeSession) {
      if (activeSession.type === 'daily_cards' || activeSession.type === 'theme_cards') renderFlashcardSession();
      else if (activeSession.type === 'daily_quiz' || activeSession.type === 'quiz') renderQuizSession();
      else if (activeSession.type === 'bubble') renderBubbleGame();
      else if (activeSession.type === 'spell') renderSpellGame();
      return;
    }
    if (currentTab === 'home') renderHome();
    else if (currentTab === 'games') renderGamesHub();
    else if (currentTab === 'themes') renderThemesHub();
    else if (currentTab === 'book') renderWordbook();
  }

  // ==================== 1. HOME SCREEN ====================
  function renderHome() {
    const main = document.getElementById('mainView');
    const p = activeProfile();
    const kid = state.profiles.kid;
    const adult = state.profiles.adult;
    const t = todayStr();

    const pDone = p.todayDoneIds.length;
    const pGoal = p.dailyGoal;
    const pChecked = p.checkInDates.includes(t);
    const masteredCount = Object.values(p.mastered).filter(v => v >= 2).length;
    const curTier = TIER_MAP[p.vocabTier] || TIER_MAP.all;
    const activePoolCount = getWordPool().length;

    // Last 7 days stamp trail
    const dayNames = ['日', '一', '二', '三', '四', '五', '六'];
    let stampsHtml = '';
    for (let i = 6; i >= 0; i--) {
      const ds = todayStr(-i);
      const dt = new Date();
      dt.setDate(dt.getDate() - i);
      const checked = p.checkInDates.includes(ds);
      stampsHtml += `
        <div class="stamp-day ${checked ? 'checked' : ''} ${i === 0 ? 'today' : ''}">
          <div>${i === 0 ? '今天' : '週' + dayNames[dt.getDay()]}</div>
          <div class="s-circle">${checked ? '✓' : (i === 0 ? '★' : '·')}</div>
        </div>
      `;
    }

    main.innerHTML = `
      <!-- Family Daily Status Board -->
      <div class="family-strip">
        ${renderFamilyCard(kid, state.activeProfileId === 'kid', t)}
        ${renderFamilyCard(adult, state.activeProfileId === 'adult', t)}
      </div>

      <!-- Offline 10,000-Word Difficulty Scope Selector -->
      <div class="filter-pills" style="margin-bottom:10px;">
        ${TIERS.map(tr => `
          <button class="chip ${(p.vocabTier || 'all') === tr.id ? 'active' : ''}" data-tier="${tr.id}">${tr.label}</button>
        `).join('')}
      </div>

      <!-- Daily Adventure Hero -->
      <section class="daily-hero">
        <div class="daily-hero-top">
          <div>
            <h2>${pChecked ? '🎉 今日冒險打卡完成！' : `☀️ ${esc(p.name)}的每日任務`}</h2>
            <p>${
              pChecked
                ? `太棒了！已收集 ${p.stars} 顆星星，目前詞庫：<b>${curTier.label}</b>（${activePoolCount.toLocaleString()} 字）`
                : `今天只要記住 <b>${pGoal} 個單字</b> 就能蓋印章！目前範圍：<b>${curTier.label}</b>`
            }</p>
          </div>
          <img src="mascot.png" alt="柴柴" class="hero-mascot" />
        </div>

        <div class="week-stamps">${stampsHtml}</div>

        <button class="btn btn-sun" id="startDailyBtn">
          ${pChecked ? '🚀 再來一輪每日特訓' : `🌟 開始今日冒險 (${pDone}/${pGoal})`}
        </button>
      </section>

      <!-- Quick Family Play -->
      <div class="section-title">
        <h3>🎮 親子馬上開玩</h3>
        <span>已熟 ${masteredCount} / ${VOCAB.length.toLocaleString()} 離線字</span>
      </div>

      <div class="game-grid">
        <button class="game-tile wide" id="homePkBtn">
          <div class="g-icon" style="background:#FFFFFF;">⚔️</div>
          <div>
            <h4>親子雙人同樂 PK 賽</h4>
            <p>把手機或 iPad 平放桌上，大人小朋友一人一邊搶答，可從 10,000 常用字自由分級出題！</p>
          </div>
        </button>

        <button class="game-tile" id="homeBubbleBtn">
          <div class="g-icon" style="background:#E0F2FE;">🫧</div>
          <h4>諧音泡泡大作戰</h4>
          <p>戳破正確泡泡連擊加分！最高 ${p.bubbleHighScore} 分</p>
        </button>

        <button class="game-tile" id="homeSpellBtn">
          <div class="g-icon" style="background:#DCFCE7;">🧩</div>
          <h4>拼字小列車</h4>
          <p>看圖示與諧音提示，把字母裝上火車！</p>
        </button>
      </div>
    `;

    main.querySelectorAll('.family-card').forEach(el => {
      el.addEventListener('click', () => {
        SFX.click();
        state.activeProfileId = el.dataset.pid;
        saveState();
        renderCurrentView();
        showToast(`已切換為 ${activeProfile().emoji} ${activeProfile().name}`);
      });
    });

    main.querySelectorAll('[data-tier]').forEach(el => {
      el.addEventListener('click', () => {
        SFX.pop();
        p.vocabTier = el.dataset.tier;
        saveState();
        renderCurrentView();
        showToast(`詞庫範圍：${TIER_MAP[p.vocabTier].full}`);
      });
    });

    document.getElementById('startDailyBtn').addEventListener('click', () => {
      SFX.pop();
      startDailyQuest();
    });
    document.getElementById('homePkBtn').addEventListener('click', () => {
      SFX.pop();
      openPKSetupModal();
    });
    document.getElementById('homeBubbleBtn').addEventListener('click', () => {
      SFX.pop();
      startBubbleGame();
    });
    document.getElementById('homeSpellBtn').addEventListener('click', () => {
      SFX.pop();
      startSpellGame();
    });
  }

  function renderFamilyCard(prof, isSelected, t) {
    const done = prof.todayDoneIds.length;
    const pct = Math.min(100, Math.round((done / prof.dailyGoal) * 100));
    const isChecked = prof.checkInDates.includes(t);
    return `
      <div class="family-card ${isSelected ? 'selected' : ''}" data-pid="${prof.id}">
        <div class="f-head">
          <span class="f-name">${prof.emoji} ${esc(prof.name)}</span>
          <span class="f-badge ${isChecked ? 'done' : ''}">${isChecked ? '已打卡 ✓' : `${done}/${prof.dailyGoal}`}</span>
        </div>
        <div class="f-stats">
          <span>🔥 ${prof.streak} 天</span>
          <span>⭐ ${prof.stars}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${isChecked ? 'mint' : ''}" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }

  // ==================== 2. GAMES HUB ====================
  function renderGamesHub() {
    const main = document.getElementById('mainView');
    const p = activeProfile();
    main.innerHTML = `
      <div class="section-title" style="margin-top:4px;">
        <h3>🎮 互動單字遊戲廳</h3>
        <span>${p.emoji} ${esc(p.name)}模式</span>
      </div>

      <div class="game-grid">
        <button class="game-tile wide" id="hubPkBtn">
          <div class="g-icon" style="background:#FFFFFF;">⚔️</div>
          <div>
            <h4>親子雙人同樂 PK 賽</h4>
            <p>上下分割雙人螢幕！家長小孩面對面搶答，先奪勝者獲得金牌獎盃 🏆</p>
          </div>
        </button>

        <button class="game-tile" id="hubBubbleBtn">
          <div class="g-icon" style="background:#E0F2FE;">🫧</div>
          <h4>諧音泡泡大作戰</h4>
          <p>浮動彩色泡泡＋連擊加分！訓練瞬間聽音與諧音反應</p>
        </button>

        <button class="game-tile" id="hubSpellBtn">
          <div class="g-icon" style="background:#DCFCE7;">🧩</div>
          <h4>拼字小列車</h4>
          <p>聽發音、看圖示與諧音梗，把打亂字母排成正確單字</p>
        </button>

        <button class="game-tile" id="hubQuizBtn">
          <div class="g-icon" style="background:#FFF3DC;">🎯</div>
          <h4>聽音快問快答</h4>
          <p>自動唸出英文，配對超萌圖示卡，附「諧音求救」按鈕</p>
        </button>

        <button class="game-tile" id="hubDailyBtn">
          <div class="g-icon" style="background:#EDE9FE;">🃏</div>
          <h4>諧音閃卡特訓</h4>
          <p>先看趣味諧音故事＋例句發音，馬上接互動隨堂小考</p>
        </button>
      </div>

      <div class="card" style="margin-top:14px; background:#FFFDF7;">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:28px;">💡</span>
          <div>
            <div style="font-weight:900;font-size:14px;">親子共學小撇步</div>
            <div style="font-size:12px;font-weight:700;color:var(--ink-muted);line-height:1.45;margin-top:2px;">
              小朋友模式會自動放慢英文語速並展開諧音梗提示；爸爸媽媽切到「大冒險家」模式就能挑戰標準語速與多益進階詞！
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('hubPkBtn').addEventListener('click', () => { SFX.pop(); openPKSetupModal(); });
    document.getElementById('hubBubbleBtn').addEventListener('click', () => { SFX.pop(); startBubbleGame(); });
    document.getElementById('hubSpellBtn').addEventListener('click', () => { SFX.pop(); startSpellGame(); });
    document.getElementById('hubQuizBtn').addEventListener('click', () => { SFX.pop(); startQuizGame(); });
    document.getElementById('hubDailyBtn').addEventListener('click', () => { SFX.pop(); startDailyQuest(); });
  }

  // ==================== 3. THEME ISLANDS ====================
  function renderThemesHub() {
    const main = document.getElementById('mainView');
    const p = activeProfile();
    const cardsHtml = THEMES.map(th => {
      const words = VOCAB.filter(w => w.theme === th.id);
      const done = words.filter(w => (p.mastered[w.id] || 0) >= 2).length;
      const pct = Math.round((done / words.length) * 100);
      return `
        <div class="theme-card" data-theme="${th.id}">
          <div class="t-top">
            <div class="t-ico" style="background:${th.soft};">${th.icon}</div>
            <span class="t-count" style="background:${th.soft};color:${th.accent};">${done}/${words.length}</span>
          </div>
          <h4>${th.name}</h4>
          <p>${th.desc}</p>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;background:${th.color};"></div>
          </div>
        </div>
      `;
    }).join('');

    main.innerHTML = `
      <div class="section-title" style="margin-top:4px;">
        <h3>🗺️ 8 大冒險主題島</h3>
        <span>共 ${VOCAB.length.toLocaleString()} 個離線字</span>
      </div>
      <div class="theme-list">${cardsHtml}</div>
    `;

    main.querySelectorAll('.theme-card').forEach(el => {
      el.addEventListener('click', () => {
        SFX.click();
        openThemeActionModal(el.dataset.theme);
      });
    });
  }

  function openThemeActionModal(themeId) {
    const th = THEME_MAP[themeId];
    const allInTheme = VOCAB.filter(w => w.theme === themeId).length;
    const poolInTheme = getWordPool(null, themeId).length;
    const curTier = TIER_MAP[activeProfile().vocabTier] || TIER_MAP.all;
    openModal(`
      <div style="text-align:center;">
        <div style="width:68px;height:68px;margin:0 auto 10px;border-radius:20px;background:${th.soft};display:flex;align-items:center;justify-content:center;font-size:36px;">${th.icon}</div>
        <h2 style="margin:0 0 4px;font-size:21px;font-weight:900;">${th.name}</h2>
        <p style="margin:0 0 16px;font-size:13px;font-weight:700;color:var(--ink-muted);">${th.en} · 全島 ${allInTheme.toLocaleString()} 字（${curTier.label} 範圍 ${poolInTheme.toLocaleString()} 字）</p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="btn btn-sun" id="mThemeStudy">🃏 諧音閃卡學習 (5 字一組)</button>
          <button class="btn btn-sky" id="mThemeBubble">🫧 玩這座島的泡泡大作戰</button>
          <button class="btn btn-mint" id="mThemeSpell">🧩 玩這座島的拼字小列車</button>
          <button class="btn btn-berry" id="mThemePK">⚔️ 用這座島來場親子 PK</button>
        </div>
      </div>
    `);

    document.getElementById('mThemeStudy').onclick = () => { closeModal(); startDailyQuest(themeId); };
    document.getElementById('mThemeBubble').onclick = () => { closeModal(); startBubbleGame(themeId); };
    document.getElementById('mThemeSpell').onclick = () => { closeModal(); startSpellGame(themeId); };
    document.getElementById('mThemePK').onclick = () => { closeModal(); startPKGame({ themeId, tierKey: activeProfile().vocabTier || 'lv1', showPun: true, targetScore: 5 }); };
  }

  // ==================== 4. ILLUSTRATED 10,000-WORD WORDBOOK ====================
  let bookFilter = 'vip';
  let bookQuery = '';
  let bookLimit = 50;

  function renderWordbook() {
    const main = document.getElementById('mainView');
    const p = activeProfile();
    const q = bookQuery.trim().toLowerCase();

    const filtered = [];
    for (let i = 0; i < VOCAB.length; i++) {
      const w = VOCAB[i];
      if (!q) {
        if (bookFilter === 'vip' && !w.vip) continue;
        else if (bookFilter === 'fav' && !p.favorites[w.id]) continue;
        else if (bookFilter === 'mastered' && (p.mastered[w.id] || 0) < 2) continue;
        else if (bookFilter === 'lv1' && w.tier !== 1) continue;
        else if (bookFilter === 'lv2' && w.tier !== 2) continue;
        else if (bookFilter === 'lv3' && w.tier !== 3) continue;
        else if (bookFilter === 'lv4' && w.tier !== 4) continue;
        else if (bookFilter === 'lv5' && w.tier !== 5) continue;
        else if (THEME_MAP[bookFilter] && w.theme !== bookFilter) continue;
      } else {
        // When typing a search query, search across ALL 10,000 words!
        if (!w.word.toLowerCase().includes(q) && !w.zh.includes(q) && !w.pun.includes(q)) continue;
      }
      filtered.push(w);
    }

    const shown = filtered.slice(0, bookLimit);

    const pills = [
      { id: 'vip', label: '⭐ 精選諧音 (120)' },
      { id: 'all', label: `👑 全部 (${VOCAB.length.toLocaleString()})` },
      { id: 'lv1', label: '🌱 Lv.1 基礎' },
      { id: 'lv2', label: '📘 Lv.2 常用' },
      { id: 'lv3', label: '💼 Lv.3 多益' },
      { id: 'lv4', label: '🚀 Lv.4 進階' },
      { id: 'lv5', label: '🔥 Lv.5 達人' },
      { id: 'fav', label: '❤️ 我的最愛' },
      { id: 'mastered', label: '🏆 已熟悉' },
      ...THEMES.map(t => ({ id: t.id, label: `${t.icon} ${t.name.slice(0, 4)}` }))
    ];

    main.innerHTML = `
      <div class="search-bar">
        <input type="text" class="search-input" id="bookSearch" placeholder="🔍 搜尋 10,000 離線單字（英文 / 中文 / 諧音）..." value="${esc(bookQuery)}" />
      </div>
      <div class="filter-pills">
        ${pills.map(pl => `<button class="chip ${bookFilter === pl.id && !q ? 'active' : ''}" data-filter="${pl.id}">${pl.label}</button>`).join('')}
      </div>
      <div style="font-size:12px;font-weight:800;color:var(--ink-muted);margin:0 2px 8px;display:flex;justify-content:space-between;">
        <span>${q ? `全庫搜尋「${esc(bookQuery)}」` : (pills.find(x => x.id === bookFilter) || pills[0]).label}</span>
        <span>顯示 ${shown.length} / ${filtered.length.toLocaleString()} 字</span>
      </div>
      <div id="bookList">
        ${shown.length === 0
          ? `<div class="card" style="text-align:center;color:var(--ink-muted);font-weight:800;">找不到符合的單字，試試別的關鍵字或分類吧！</div>`
          : shown.map(w => {
              const th = THEME_MAP[w.theme] || THEMES[0];
              const m = p.mastered[w.id] || 0;
              const starStr = m >= 2 ? '🏆' : (m === 1 ? '🌱' : '');
              const badge = w.vip ? '⭐' : `Lv.${w.tier}`;
              return `
                <div class="word-row" data-wid="${w.id}">
                  <div class="wr-ico" style="background:${th.soft};">${w.emoji}</div>
                  <div class="wr-body">
                    <div class="wr-top">
                      <span class="wr-en">${w.word}</span>
                      <span class="pos-tag" style="font-size:10px;padding:1px 6px;">${badge}</span>
                      <span class="wr-zh">${w.zh}</span>
                      <span>${starStr}${p.favorites[w.id] ? '❤️' : ''}</span>
                    </div>
                    <div class="wr-pun">💡 諧音「${w.pun}」— ${getWordStory(w)}</div>
                  </div>
                  <button class="icon-btn speak-mini" data-word="${w.word}" aria-label="唸出單字">🔊</button>
                </div>
              `;
            }).join('')
        }
        ${filtered.length > shown.length
          ? `<button class="btn btn-soft" id="loadMoreWordsBtn" style="margin-top:8px;">⬇️ 載入更多單字（還有 ${(filtered.length - shown.length).toLocaleString()} 字）</button>`
          : ''
        }
      </div>
    `;

    const searchEl = document.getElementById('bookSearch');
    searchEl.addEventListener('input', (e) => {
      bookQuery = e.target.value;
      bookLimit = 50;
      renderWordbook();
      const el2 = document.getElementById('bookSearch');
      el2.focus();
      el2.setSelectionRange(bookQuery.length, bookQuery.length);
    });

    main.querySelectorAll('.chip').forEach(el => {
      el.addEventListener('click', () => {
        SFX.click();
        bookQuery = '';
        bookFilter = el.dataset.filter;
        bookLimit = 50;
        renderWordbook();
      });
    });

    main.querySelectorAll('.speak-mini').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        SFX.click();
        speakWord(btn.dataset.word);
      });
    });

    main.querySelectorAll('.word-row').forEach(row => {
      row.addEventListener('click', () => {
        SFX.click();
        const w = VOCAB_BY_ID.get(Number(row.dataset.wid));
        if (w) openWordDetailModal(w);
      });
    });

    const moreBtn = document.getElementById('loadMoreWordsBtn');
    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        SFX.click();
        bookLimit += 60;
        const scrollY = main.scrollTop;
        renderWordbook();
        main.scrollTop = scrollY;
      });
    }
  }

  function openWordDetailModal(w) {
    const p = activeProfile();
    const isFav = !!p.favorites[w.id];
    const story = getWordStory(w);
    const ex = getWordExample(w);
    speakWord(w.word);
    openModal(`
      <div style="text-align:center;">
        ${renderSceneBadge(w)}
        <div class="word-en" style="font-size:30px;">${w.word}</div>
        <div class="word-meta">
          <span class="pos-tag">${w.pos}</span>
          <span class="pos-tag">${w.vip ? '⭐ 精選諧音' : `Lv.${w.tier}`}</span>
          <span>${w.phonetic}</span>
        </div>
        <div class="audio-row">
          <button class="audio-btn" id="mdSpeakNorm">🔊 標準發音</button>
          <button class="audio-btn slow" id="mdSpeakSlow">🐢 慢速發音</button>
        </div>
        <div class="word-zh-big">${w.zh}</div>
        <div class="pun-box">
          <div class="pun-header">
            <span class="pun-label">💡 諧音記憶法</span>
            <span class="pun-highlight">${w.pun}</span>
          </div>
          <p class="pun-story">${story}</p>
        </div>
        <div class="example-box" id="mdSpeakEx">
          <p class="ex-en">🔊 ${ex.en}</p>
          <p class="ex-zh">${ex.zh}</p>
        </div>
        <div style="display:flex;gap:10px;margin-top:14px;">
          <button class="btn btn-soft" id="mdFavBtn" style="flex:1;">${isFav ? '❤️ 已收藏' : '♡ 收藏單字'}</button>
          <button class="btn btn-sun" id="mdCloseBtn" style="flex:1;">記住了！</button>
        </div>
      </div>
    `);
    document.getElementById('mdSpeakNorm').onclick = () => speakWord(w.word, false);
    document.getElementById('mdSpeakSlow').onclick = () => speakWord(w.word, true);
    document.getElementById('mdSpeakEx').onclick = () => speakWord(ex.en, false);
    document.getElementById('mdFavBtn').onclick = () => {
      SFX.pop();
      p.favorites[w.id] = !p.favorites[w.id];
      saveState();
      openWordDetailModal(w);
      if (currentTab === 'book') renderWordbook();
    };
    document.getElementById('mdCloseBtn').onclick = closeModal;
  }

  // ==================== 5. DAILY ADVENTURE (FLASHCARDS -> INTERACTIVE QUIZ) ====================
  function pickWordsForSession(count, themeId = null) {
    const p = activeProfile();
    let pool = getWordPool(null, themeId);
    if (pool.length < count) pool = themeId ? VOCAB.filter(w => w.theme === themeId) : VOCAB;
    // Fast sample unmastered words first without sorting all 10,000
    const unmastered = pool.filter(w => (p.mastered[w.id] || 0) < 2);
    const source = unmastered.length >= count ? unmastered : pool;
    return sampleRandom(source, count);
  }

  function startDailyQuest(themeId = null) {
    const p = activeProfile();
    const count = themeId ? 5 : Math.min(p.dailyGoal, 10);
    const words = pickWordsForSession(count, themeId);
    activeSession = {
      type: 'daily_cards',
      themeId,
      words,
      idx: 0,
      punOpen: p.id === 'kid'
    };
    document.getElementById('bottomNav').classList.add('hidden');
    renderCurrentView();
  }

  function renderFlashcardSession() {
    const main = document.getElementById('mainView');
    const s = activeSession;
    const p = activeProfile();
    const w = s.words[s.idx];
    const pct = Math.round(((s.idx + 1) / s.words.length) * 100);
    const isFav = !!p.favorites[w.id];
    const story = getWordStory(w);
    const ex = getWordExample(w);

    speakWord(w.word);

    main.innerHTML = `
      <div class="stage-bar">
        <button class="icon-btn" id="exitSessionBtn" aria-label="返回">←</button>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <span class="stage-pill">記憶卡 ${s.idx + 1}/${s.words.length}</span>
      </div>

      <div class="flashcard-wrap">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span class="pos-tag">${THEME_MAP[w.theme].icon} ${THEME_MAP[w.theme].name} · ${w.vip ? '⭐精選' : `Lv.${w.tier}`}</span>
          <button class="icon-btn" id="fcFavBtn" style="width:36px;height:36px;font-size:17px;">${isFav ? '❤️' : '♡'}</button>
        </div>

        ${renderSceneBadge(w)}

        <div class="word-en">${w.word}</div>
        <div class="word-meta">
          <span class="pos-tag">${w.pos}</span>
          <span>${w.phonetic}</span>
        </div>

        <div class="audio-row">
          <button class="audio-btn" id="fcSpeakNorm">🔊 標準唸</button>
          <button class="audio-btn slow" id="fcSpeakSlow">🐢 慢速唸</button>
        </div>

        <div class="word-zh-big">${w.zh}</div>

        ${s.punOpen
          ? `
            <div class="pun-box">
              <div class="pun-header">
                <span class="pun-label">💡 柴柴諧音記憶法</span>
                <span class="pun-highlight">${w.pun}</span>
              </div>
              <p class="pun-story">${story}</p>
            </div>
          `
          : `
            <button class="btn btn-soft" id="fcRevealPun" style="margin-bottom:12px;">
              💡 點我揭曉超好記諧音梗！
            </button>
          `
        }

        <div class="example-box" id="fcSpeakEx">
          <p class="ex-en">🔊 ${ex.en}</p>
          <p class="ex-zh">${ex.zh}</p>
        </div>
      </div>

      <div style="display:flex;gap:10px;">
        ${s.idx > 0 ? `<button class="btn btn-soft" id="fcPrevBtn" style="flex:1;">上一張</button>` : ''}
        <button class="btn btn-sun" id="fcNextBtn" style="flex:2;">
          ${s.idx === s.words.length - 1 ? '🎯 記好了！進入互動闖關' : '下一張 →'}
        </button>
      </div>
    `;

    document.getElementById('exitSessionBtn').onclick = () => { SFX.click(); setTab(currentTab); };
    document.getElementById('fcSpeakNorm').onclick = () => speakWord(w.word, false);
    document.getElementById('fcSpeakSlow').onclick = () => speakWord(w.word, true);
    document.getElementById('fcSpeakEx').onclick = () => speakWord(ex.en, false);
    document.getElementById('fcFavBtn').onclick = () => {
      SFX.pop();
      p.favorites[w.id] = !p.favorites[w.id];
      saveState();
      renderFlashcardSession();
    };
    const revBtn = document.getElementById('fcRevealPun');
    if (revBtn) {
      revBtn.onclick = () => {
        SFX.pop();
        s.punOpen = true;
        renderFlashcardSession();
      };
    }
    const prevBtn = document.getElementById('fcPrevBtn');
    if (prevBtn) {
      prevBtn.onclick = () => {
        SFX.click();
        s.idx--;
        s.punOpen = p.id === 'kid';
        renderFlashcardSession();
      };
    }
    document.getElementById('fcNextBtn').onclick = () => {
      SFX.pop();
      if (s.idx < s.words.length - 1) {
        s.idx++;
        s.punOpen = p.id === 'kid';
        renderFlashcardSession();
      } else {
        // Transition into interactive quiz for these exact words!
        startQuizGame(null, s.words, true);
      }
    };
  }

  // ==================== 6. SOUND & PUN BLITZ QUIZ ====================
  function startQuizGame(themeId = null, customWords = null, isDaily = false) {
    const words = customWords ? shuffle(customWords) : pickWordsForSession(8, themeId);
    activeSession = {
      type: isDaily ? 'daily_quiz' : 'quiz',
      isDaily,
      words,
      idx: 0,
      score: 0,
      combo: 0,
      answered: false,
      showPunHint: false,
      lastCorrect: false,
      pickedId: null,
      options: []
    };
    prepareQuizQuestion();
    document.getElementById('bottomNav').classList.add('hidden');
    renderCurrentView();
  }

  function prepareQuizQuestion() {
    const s = activeSession;
    const target = s.words[s.idx];
    const distPool = getWordPool();
    const distractors = sampleRandom(distPool.length >= 10 ? distPool : VOCAB, 3, target.id);
    s.options = shuffle([target, ...distractors]);
    s.answered = false;
    s.showPunHint = false;
    s.pickedId = null;
    // Alternate modes: even = listen & read English -> pick icon + Chinese; odd = Pun + Icon -> pick English!
    s.mode = s.idx % 2 === 0 ? 'en2zh' : 'pun2en';
  }

  function renderQuizSession() {
    const main = document.getElementById('mainView');
    const s = activeSession;
    const w = s.words[s.idx];
    const pct = Math.round(((s.idx) / s.words.length) * 100);
    const story = getWordStory(w);

    if (!s.answered && s.mode === 'en2zh') {
      speakWord(w.word);
    }

    main.innerHTML = `
      <div class="stage-bar">
        <button class="icon-btn" id="quizExitBtn">←</button>
        <div class="progress-track"><div class="progress-fill mint" style="width:${pct}%"></div></div>
        <span class="stage-pill">🔥 ${s.combo} · ${s.idx + 1}/${s.words.length}</span>
      </div>

      <div class="flashcard-wrap" style="padding:18px 15px;">
        ${s.mode === 'en2zh'
          ? `
            <div style="font-size:12px;font-weight:900;color:var(--sky-dark);margin-bottom:6px;">🎯 聽發音選圖卡</div>
            <div class="word-en" style="font-size:32px;">${w.word}</div>
            <div class="word-meta"><span>${w.phonetic}</span></div>
            <div class="audio-row" style="margin-bottom:8px;">
              <button class="audio-btn" id="qSpeakNorm">🔊 再聽一次</button>
              <button class="audio-btn slow" id="qSpeakSlow">🐢 慢速唸</button>
            </div>
            ${s.showPunHint
              ? `<div class="pun-box" style="margin:8px 0 0;"><div class="pun-header"><span class="pun-label">💡 諧音提示</span><span class="pun-highlight">${w.pun}</span></div></div>`
              : `<button class="btn btn-soft btn-sm" id="qPunHintBtn">💡 諧音求救</button>`
            }
          `
          : `
            <div style="font-size:12px;font-weight:900;color:var(--coral-dark);margin-bottom:6px;">💡 看圖示＋諧音猜英文單字</div>
            ${renderSceneBadge(w, true)}
            <div class="word-zh-big" style="margin:4px 0 8px;">${w.zh}</div>
            <div class="pun-box" style="margin:0;">
              <div class="pun-header">
                <span class="pun-label">💡 諧音梗線索</span>
                <span class="pun-highlight">${w.pun}</span>
              </div>
              <p class="pun-story">${story}</p>
            </div>
          `
        }

        <div class="options-grid">
          ${s.options.map(opt => {
            let cls = '';
            if (s.answered) {
              if (opt.id === w.id) cls = 'correct';
              else if (opt.id === s.pickedId) cls = 'wrong';
            }
            return `
              <button class="opt-btn ${cls}" data-oid="${opt.id}" ${s.answered ? 'disabled' : ''}>
                ${s.mode === 'en2zh'
                  ? `<span class="opt-ico">${opt.emoji}</span><span class="opt-txt">${opt.zh}</span>`
                  : `<span class="opt-txt" style="font-size:18px;">${opt.word}</span><span class="opt-sub">${opt.phonetic}</span>`
                }
              </button>
            `;
          }).join('')}
        </div>

        ${s.answered
          ? `
            <div class="feedback-banner ${s.lastCorrect ? 'ok' : 'err'}">
              ${s.lastCorrect ? '🎉 答對了！+2 ⭐' : `💪 差一點！正確答案是 <b>${w.word} (${w.zh})</b>`}
              <div style="margin-top:4px;">💡 諧音「<b>${w.pun}</b>」：${story}</div>
            </div>
            <button class="btn btn-sun" id="qNextBtn" style="margin-top:12px;">
              ${s.idx === s.words.length - 1 ? '🏆 查看闖關成績' : '下一題 →'}
            </button>
          `
          : ''
        }
      </div>
    `;

    document.getElementById('quizExitBtn').onclick = () => { SFX.click(); setTab(currentTab); };
    const sn = document.getElementById('qSpeakNorm');
    if (sn) sn.onclick = () => speakWord(w.word, false);
    const ss = document.getElementById('qSpeakSlow');
    if (ss) ss.onclick = () => speakWord(w.word, true);
    const ph = document.getElementById('qPunHintBtn');
    if (ph) ph.onclick = () => { SFX.pop(); s.showPunHint = true; renderQuizSession(); };

    main.querySelectorAll('.opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (s.answered) return;
        const oid = Number(btn.dataset.oid);
        s.answered = true;
        s.pickedId = oid;
        s.lastCorrect = oid === w.id;
        speakWord(w.word);
        if (s.lastCorrect) {
          SFX.correct();
          s.score++;
          s.combo++;
          recordWordPracticed(w.id, 2);
          if (s.combo >= 3) launchConfetti(22, 0.45);
        } else {
          SFX.wrong();
          s.combo = 0;
        }
        renderQuizSession();
      });
    });

    const nb = document.getElementById('qNextBtn');
    if (nb) {
      nb.onclick = () => {
        SFX.click();
        if (s.idx < s.words.length - 1) {
          s.idx++;
          prepareQuizQuestion();
          renderQuizSession();
        } else {
          finishSessionSummary(s.score, s.words.length, s.isDaily ? '每日闖關完成！' : '聽音快問快答完成！');
        }
      };
    }
  }

  function finishSessionSummary(score, total, title) {
    const p = activeProfile();
    const checkedToday = p.checkInDates.includes(todayStr());
    SFX.fanfare();
    launchConfetti(75, 0.3);
    openModal(`
      <div style="text-align:center;">
        <img src="mascot.png" alt="柴柴慶祝" style="width:84px;height:84px;border-radius:50%;border:3px solid #FFF;box-shadow:0 6px 14px rgba(0,0,0,0.14);margin-bottom:8px;" />
        <h2 style="margin:0 0 6px;font-size:22px;font-weight:900;">🏆 ${title}</h2>
        <p style="margin:0 0 14px;font-size:15px;font-weight:800;color:var(--coral-dark);">
          答對 ${score} / ${total} 題 · 目前累積 ⭐ ${p.stars} 顆星！
        </p>
        ${checkedToday
          ? `<div class="feedback-banner ok" style="margin-bottom:14px;">🎉 今日打卡印章已蓋下！連續天數 🔥 ${p.streak} 天！</div>`
          : `<div class="feedback-banner" style="background:#FFF3DC;color:#7C5214;margin-bottom:14px;">再練 ${Math.max(0, p.dailyGoal - p.todayDoneIds.length)} 個單字就能完成今日打卡囉！</div>`
        }
        <div style="display:flex;gap:10px;">
          <button class="btn btn-soft" id="sumHomeBtn" style="flex:1;">回首頁</button>
          <button class="btn btn-sun" id="sumAgainBtn" style="flex:1;">再玩一次</button>
        </div>
      </div>
    `);
    document.getElementById('sumHomeBtn').onclick = () => { closeModal(); setTab('home'); };
    document.getElementById('sumAgainBtn').onclick = () => { closeModal(); startDailyQuest(); };
  }

  // ==================== 7. BUBBLE POP ARCADE GAME ====================
  function startBubbleGame(themeId = null) {
    stopBackgroundTimers();
    const p = activeProfile();
    let pool = getWordPool(null, themeId);
    if (pool.length < 10) pool = themeId ? VOCAB.filter(w => w.theme === themeId) : VOCAB;
    activeSession = {
      type: 'bubble',
      pool,
      timeLeft: p.id === 'kid' ? 60 : 45,
      score: 0,
      combo: 0,
      target: null,
      promptMode: 'en', // 'en' or 'zh'
      bubbles: [],
      running: true
    };
    document.getElementById('bottomNav').classList.add('hidden');
    renderCurrentView();
  }

  function renderBubbleGame() {
    const main = document.getElementById('mainView');
    const s = activeSession;
    main.innerHTML = `
      <div class="bubble-hud">
        <button class="icon-btn" id="bubExitBtn">←</button>
        <div class="hud-chip">⏱️ <span id="bubTime">${s.timeLeft}</span>s</div>
        <div class="hud-chip">🔥 x<span id="bubCombo">0</span></div>
        <div class="hud-chip" style="background:#FFF3DC;">⭐ <span id="bubScore">0</span></div>
      </div>

      <div class="bubble-prompt" id="bubPromptBox">
        <div class="bp-label" id="bubLabel">戳破對應的泡泡！</div>
        <div class="bp-target" id="bubTarget">...</div>
        <div class="bp-hint" id="bubHint">...</div>
      </div>

      <div class="bubble-arena" id="bubArena"></div>
    `;

    document.getElementById('bubExitBtn').onclick = () => {
      stopBackgroundTimers();
      SFX.click();
      setTab('games');
    };
    document.getElementById('bubPromptBox').onclick = () => {
      if (s.target) speakWord(s.target.word);
    };

    spawnBubbleRound();

    bubbleTimerInt = setInterval(() => {
      if (!s.running) return;
      s.timeLeft--;
      const tEl = document.getElementById('bubTime');
      if (tEl) tEl.textContent = s.timeLeft;
      if (s.timeLeft <= 0) {
        s.running = false;
        stopBackgroundTimers();
        const p = activeProfile();
        if (s.score > p.bubbleHighScore) {
          p.bubbleHighScore = s.score;
          saveState();
        }
        SFX.fanfare();
        launchConfetti(70, 0.35);
        openModal(`
          <div style="text-align:center;">
            <div style="font-size:52px;margin-bottom:6px;">🫧🏆</div>
            <h2 style="margin:0 0 6px;font-size:22px;font-weight:900;">泡泡大作戰結束！</h2>
            <p style="margin:0 0 14px;font-size:16px;font-weight:900;color:var(--sky-dark);">
              本次得分：${s.score} 分 · 最高紀錄：${p.bubbleHighScore} 分
            </p>
            <div style="display:flex;gap:10px;">
              <button class="btn btn-soft" id="bDoneHome">回遊戲廳</button>
              <button class="btn btn-sky" id="bDoneRetry">再戰一局！</button>
            </div>
          </div>
        `);
        document.getElementById('bDoneHome').onclick = () => { closeModal(); setTab('games'); };
        document.getElementById('bDoneRetry').onclick = () => { closeModal(); startBubbleGame(); };
      }
    }, 1000);

    function animateBubbles() {
      if (!s.running) return;
      const arena = document.getElementById('bubArena');
      if (!arena) return;
      const W = arena.clientWidth;
      const H = arena.clientHeight;
      const D = 102;
      const minDist = D + 6;
      const active = s.bubbles.filter(b => !b.popped);

      for (const b of active) {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < 6) { b.x = 6; b.vx = Math.abs(b.vx); }
        if (b.x > W - D - 6) { b.x = W - D - 6; b.vx = -Math.abs(b.vx); }
        if (b.y < 6) { b.y = 6; b.vy = Math.abs(b.vy); }
        if (b.y > H - D - 6) { b.y = H - D - 6; b.vy = -Math.abs(b.vy); }
      }

      // Elastic pairwise separation so bubbles never overlap
      for (let i = 0; i < active.length; i++) {
        for (let j = i + 1; j < active.length; j++) {
          const a = active[i];
          const b = active[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.1;
          if (dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = (minDist - dist) * 0.52;
            a.x = Math.max(6, Math.min(W - D - 6, a.x - nx * overlap));
            a.y = Math.max(6, Math.min(H - D - 6, a.y - ny * overlap));
            b.x = Math.max(6, Math.min(W - D - 6, b.x + nx * overlap));
            b.y = Math.max(6, Math.min(H - D - 6, b.y + ny * overlap));
            // Swap velocity components along collision normal
            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const vn = rvx * nx + rvy * ny;
            if (vn < 0) {
              a.vx += vn * nx;
              a.vy += vn * ny;
              b.vx -= vn * nx;
              b.vy -= vn * ny;
            }
          }
        }
      }

      for (const b of active) {
        b.el.style.transform = `translate(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px)`;
      }
      bubbleAnimRAF = requestAnimationFrame(animateBubbles);
    }
    bubbleAnimRAF = requestAnimationFrame(animateBubbles);
  }

  function spawnBubbleRound() {
    const s = activeSession;
    const arena = document.getElementById('bubArena');
    if (!arena) return;
    arena.innerHTML = '';

    const chosen = sampleRandom(s.pool, 6);
    const target = chosen[0];
    s.target = target;
    s.promptMode = Math.random() < 0.55 ? 'en' : 'zh';

    const lbl = document.getElementById('bubLabel');
    const tgt = document.getElementById('bubTarget');
    const hnt = document.getElementById('bubHint');

    if (s.promptMode === 'en') {
      lbl.textContent = '🔊 聽發音，戳破對應的中文圖示泡泡！';
      tgt.textContent = `${target.word} 🔊`;
      hnt.textContent = `💡 諧音提示：「${target.pun}」`;
      speakWord(target.word);
    } else {
      lbl.textContent = '💡 看諧音與中文，戳破對應的英文泡泡！';
      tgt.textContent = `${target.emoji} ${target.zh}`;
      hnt.textContent = `💡 諧音提示：「${target.pun}」`;
    }

    const palette = ['#FFE5B4', '#D1FAE5', '#DBEAFE', '#FCE7F3', '#EDE9FE', '#FFEDD5'];
    const W = Math.max(300, arena.clientWidth);
    const H = Math.max(320, arena.clientHeight);
    const cols = 3;
    const cellW = (W - 12) / cols;
    const cellH = (H - 12) / 2;

    s.bubbles = shuffle(chosen).map((item, i) => {
      const el = document.createElement('button');
      el.className = 'bubble-node';
      el.style.setProperty('--b-bg', palette[i % palette.length]);
      const shortZh = item.zh.split('；')[0];
      el.innerHTML = s.promptMode === 'en'
        ? `<span class="b-ico">${item.emoji}</span><span class="b-txt">${shortZh}</span>`
        : `<span class="b-ico">${item.subEmoji}</span><span class="b-txt" style="font-size:13px;">${item.word}</span>`;

      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = 8 + col * cellW + Math.random() * Math.max(4, cellW - 112);
      const y = 8 + row * cellH + Math.random() * Math.max(4, cellH - 112);
      const speed = activeProfile().id === 'kid' ? 0.55 : 0.9;
      const node = {
        word: item,
        el,
        x,
        y,
        vx: (Math.random() < 0.5 ? -1 : 1) * (speed * (0.6 + Math.random() * 0.6)),
        vy: (Math.random() < 0.5 ? -1 : 1) * (speed * (0.6 + Math.random() * 0.6)),
        popped: false
      };

      el.addEventListener('click', () => {
        if (!s.running || node.popped) return;
        if (item.id === target.id) {
          node.popped = true;
          el.classList.add('popped');
          s.combo++;
          const gain = 10 + Math.min(20, s.combo * 2);
          s.score += gain;
          recordWordPracticed(target.id, 1);
          SFX.pop();
          if (s.combo % 3 === 0) {
            SFX.correct();
            launchConfetti(18, 0.5);
          }
          document.getElementById('bubScore').textContent = s.score;
          document.getElementById('bubCombo').textContent = s.combo;
          setTimeout(() => { if (s.running) spawnBubbleRound(); }, 260);
        } else {
          SFX.wrong();
          s.combo = 0;
          document.getElementById('bubCombo').textContent = '0';
          el.style.background = '#FECDD3';
          setTimeout(() => { el.style.background = ''; }, 300);
        }
      });

      arena.appendChild(el);
      return node;
    });
  }

  // ==================== 8. LETTER TRAIN SPELLING GAME ====================
  function startSpellGame(themeId = null) {
    const p = activeProfile();
    let pool = getWordPool(null, themeId);
    if (pool.length < 10) pool = themeId ? VOCAB.filter(w => w.theme === themeId) : VOCAB;
    // For kid mode, pick slightly shorter friendly words first
    if (p.id === 'kid') {
      const shortPool = pool.filter(w => w.word.length <= 8);
      if (shortPool.length >= 6) pool = shortPool;
    } else {
      const midPool = pool.filter(w => w.word.length <= 12);
      if (midPool.length >= 6) pool = midPool;
    }
    const words = sampleRandom(pool, 6);
    activeSession = {
      type: 'spell',
      words,
      idx: 0,
      score: 0,
      filled: [],
      tiles: [],
      showPun: p.id === 'kid',
      solved: false
    };
    initSpellWord();
    document.getElementById('bottomNav').classList.add('hidden');
    renderCurrentView();
  }

  function initSpellWord() {
    const s = activeSession;
    const w = s.words[s.idx];
    const letters = w.word.toLowerCase().split('');
    s.tiles = shuffle(letters.map((ch, i) => ({ id: i, ch, used: false })));
    s.filled = [];
    s.solved = false;
    s.showPun = activeProfile().id === 'kid';
    // Kid mode automatically reveals first letter!
    if (activeProfile().id === 'kid') {
      const firstTile = s.tiles.find(t => t.ch === letters[0] && !t.used);
      if (firstTile) {
        firstTile.used = true;
        s.filled.push(firstTile);
      }
    }
    speakWord(w.word);
  }

  function renderSpellGame() {
    const main = document.getElementById('mainView');
    const s = activeSession;
    const w = s.words[s.idx];
    const targetLetters = w.word.toLowerCase().split('');
    const pct = Math.round((s.idx / s.words.length) * 100);
    const story = getWordStory(w);

    main.innerHTML = `
      <div class="stage-bar">
        <button class="icon-btn" id="spExitBtn">←</button>
        <div class="progress-track"><div class="progress-fill mint" style="width:${pct}%"></div></div>
        <span class="stage-pill">🚂 ${s.idx + 1}/${s.words.length}</span>
      </div>

      <div class="flashcard-wrap" style="padding:18px 14px;">
        ${renderSceneBadge(w, true)}
        <div class="word-zh-big" style="margin:2px 0 8px;">${w.zh}</div>
        <div class="audio-row" style="margin-bottom:10px;">
          <button class="audio-btn" id="spSpeakNorm">🔊 聽發音</button>
          <button class="audio-btn slow" id="spSpeakSlow">🐢 慢速</button>
        </div>

        ${s.showPun
          ? `<div class="pun-box" style="margin-bottom:10px;"><div class="pun-header"><span class="pun-label">💡 諧音提示</span><span class="pun-highlight">${w.pun}</span></div><p class="pun-story">${story}</p></div>`
          : `<button class="btn btn-soft btn-sm" id="spPunBtn" style="margin-bottom:8px;">💡 看諧音提示</button>`
        }

        <div class="train-slots" id="trainSlots">
          ${targetLetters.map((_, i) => {
            const tile = s.filled[i];
            return `<div class="train-car ${tile ? 'filled' : ''}" data-slot="${i}">${tile ? tile.ch : ''}</div>`;
          }).join('')}
        </div>

        ${!s.solved
          ? `
            <div class="letter-bank">
              ${s.tiles.map(t => `
                <button class="letter-tile ${t.used ? 'used' : ''}" data-tid="${t.id}">${t.ch}</button>
              `).join('')}
            </div>
            <div style="display:flex;gap:8px;justify-content:center;">
              <button class="btn btn-soft btn-sm" id="spClearBtn">↺ 重排</button>
              <button class="btn btn-sky btn-sm" id="spHintLetterBtn">✨ 幫我填一個字母</button>
            </div>
          `
          : `
            <div class="feedback-banner ok">🎉 拼字小列車出發啦！<b>${w.word}</b> (${w.phonetic}) +3 ⭐</div>
            <button class="btn btn-sun" id="spNextBtn" style="margin-top:12px;">
              ${s.idx === s.words.length - 1 ? '🏆 完成拼字冒險' : '下一台列車 →'}
            </button>
          `
        }
      </div>
    `;

    document.getElementById('spExitBtn').onclick = () => { SFX.click(); setTab('games'); };
    document.getElementById('spSpeakNorm').onclick = () => speakWord(w.word, false);
    document.getElementById('spSpeakSlow').onclick = () => speakWord(w.word, true);
    const pb = document.getElementById('spPunBtn');
    if (pb) pb.onclick = () => { SFX.pop(); s.showPun = true; renderSpellGame(); };

    // Tap filled slot to pop back
    main.querySelectorAll('.train-car.filled').forEach(slotEl => {
      slotEl.addEventListener('click', () => {
        if (s.solved) return;
        const idx = Number(slotEl.dataset.slot);
        const removed = s.filled.splice(idx, 1)[0];
        if (removed) removed.used = false;
        SFX.click();
        renderSpellGame();
      });
    });

    // Tap letter tile
    main.querySelectorAll('.letter-tile').forEach(btn => {
      btn.addEventListener('click', () => {
        if (s.solved) return;
        const tid = Number(btn.dataset.tid);
        const tile = s.tiles.find(t => t.id === tid);
        if (!tile || tile.used) return;
        const nextPos = s.filled.length;
        // Friendly check: if wrong letter at this spot, gentle wiggle & sound!
        if (tile.ch !== targetLetters[nextPos]) {
          SFX.wrong();
          btn.style.background = '#FECDD3';
          setTimeout(() => { btn.style.background = ''; }, 260);
          return;
        }
        tile.used = true;
        s.filled.push(tile);
        SFX.pop();
        if (s.filled.length === targetLetters.length) {
          s.solved = true;
          s.score++;
          recordWordPracticed(w.id, 3);
          SFX.correct();
          speakWord(w.word);
          launchConfetti(28, 0.45);
        }
        renderSpellGame();
      });
    });

    const clr = document.getElementById('spClearBtn');
    if (clr) clr.onclick = () => {
      SFX.click();
      s.tiles.forEach(t => { t.used = false; });
      s.filled = [];
      renderSpellGame();
    };

    const hintBtn = document.getElementById('spHintLetterBtn');
    if (hintBtn) hintBtn.onclick = () => {
      const nextPos = s.filled.length;
      if (nextPos >= targetLetters.length) return;
      const needed = targetLetters[nextPos];
      const match = s.tiles.find(t => !t.used && t.ch === needed);
      if (match) {
        match.used = true;
        s.filled.push(match);
        SFX.pop();
        if (s.filled.length === targetLetters.length) {
          s.solved = true;
          s.score++;
          recordWordPracticed(w.id, 2);
          SFX.correct();
          speakWord(w.word);
          launchConfetti(24, 0.45);
        }
        renderSpellGame();
      }
    };

    const nextBtn = document.getElementById('spNextBtn');
    if (nextBtn) nextBtn.onclick = () => {
      SFX.click();
      if (s.idx < s.words.length - 1) {
        s.idx++;
        initSpellWord();
        renderSpellGame();
      } else {
        finishSessionSummary(s.score, s.words.length, '拼字小列車大成功！');
      }
    };
  }

  // ==================== 9. PARENT VS KID SPLIT-SCREEN PK BATTLE ====================
  let pkState = null;

  function openPKSetupModal() {
    const curTier = activeProfile().vocabTier || 'lv1';
    openModal(`
      <div style="text-align:center;">
        <div style="font-size:44px;margin-bottom:4px;">⚔️👨‍👧</div>
        <h2 style="margin:0 0 4px;font-size:21px;font-weight:900;">親子雙人同樂 PK 賽</h2>
        <p style="margin:0 0 14px;font-size:13px;font-weight:700;color:var(--ink-muted);">
          把手機或 iPad 平放桌上，上方 (${esc(state.profiles.kid.name)}) 與下方 (${esc(state.profiles.adult.name)}) 面對面搶答！
        </p>

        <div style="text-align:left;margin-bottom:10px;">
          <label style="font-size:12px;font-weight:900;color:var(--ink-muted);">單字難度等級</label>
          <select id="pkTierSel" class="search-input" style="width:100%;margin-top:4px;">
            ${TIERS.map(t => `<option value="${t.id}" ${t.id === curTier ? 'selected' : ''}>${t.full}</option>`).join('')}
          </select>
        </div>

        <div style="text-align:left;margin-bottom:12px;">
          <label style="font-size:12px;font-weight:900;color:var(--ink-muted);">主題分類</label>
          <select id="pkThemeSel" class="search-input" style="width:100%;margin-top:4px;">
            <option value="all">🌈 全部 8 大主題混合出題</option>
            ${THEMES.map(t => `<option value="${t.id}">${t.icon} ${t.name}</option>`).join('')}
          </select>
        </div>

        <div style="display:flex;gap:8px;margin-bottom:14px;">
          <label style="flex:1;background:#FFF3DC;padding:10px;border-radius:14px;font-size:13px;font-weight:800;display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" id="pkPunChk" checked /> 💡 顯示諧音提示
          </label>
          <select id="pkTargetSel" class="search-input" style="width:110px;">
            <option value="5">先得 5 分</option>
            <option value="7" selected>先得 7 分</option>
          </select>
        </div>

        <button class="btn btn-berry" id="pkGoBtn">🔥 開始親子對決！</button>
      </div>
    `);

    document.getElementById('pkGoBtn').onclick = () => {
      const tierKey = document.getElementById('pkTierSel').value;
      const themeId = document.getElementById('pkThemeSel').value;
      const showPun = document.getElementById('pkPunChk').checked;
      const targetScore = Number(document.getElementById('pkTargetSel').value);
      closeModal();
      startPKGame({ tierKey, themeId: themeId === 'all' ? null : themeId, showPun, targetScore });
    };
  }

  function startPKGame(cfg) {
    let pool = getWordPool(cfg.tierKey || 'lv1', cfg.themeId || null);
    if (pool.length < 10) pool = cfg.themeId ? VOCAB.filter(w => w.theme === cfg.themeId) : VOCAB;
    pkState = {
      pool,
      tierKey: cfg.tierKey || 'lv1',
      themeId: cfg.themeId || null,
      showPun: cfg.showPun,
      targetScore: cfg.targetScore || 7,
      p1Score: 0, // bottom (adult)
      p2Score: 0, // top (kid)
      round: 0,
      locked: false,
      p1Cool: false,
      p2Cool: false,
      word: null,
      options: []
    };
    document.getElementById('pkOverlay').classList.remove('hidden');
    nextPKRound();
  }

  function nextPKRound() {
    if (!pkState) return;
    pkState.round++;
    pkState.locked = false;
    pkState.p1Cool = false;
    pkState.p2Cool = false;
    pkState.word = sampleRandom(pkState.pool, 1)[0];
    const others = sampleRandom(pkState.pool.length >= 10 ? pkState.pool : VOCAB, 3, pkState.word.id);
    pkState.options = shuffle([pkState.word, ...others]);
    speakWord(pkState.word.word);
    renderPKOverlay();
  }

  function renderPKOverlay() {
    const ov = document.getElementById('pkOverlay');
    if (!pkState) return;
    const w = pkState.word;
    const kidName = `${state.profiles.kid.emoji} ${esc(state.profiles.kid.name)}`;
    const adultName = `${state.profiles.adult.emoji} ${esc(state.profiles.adult.name)}`;

    const renderPips = (score) => Array.from({ length: pkState.targetScore }, (_, i) =>
      `<span class="pk-pip ${i < score ? 'won' : ''}"></span>`
    ).join('');

    const renderHalf = (playerKey, label, score, extraCls) => `
      <div class="pk-half ${extraCls}">
        <div class="pk-header">
          <span class="pk-player-tag">${label} (${score}/${pkState.targetScore})</span>
          <div class="pk-pips">${renderPips(score)}</div>
        </div>
        <div class="pk-prompt">
          <div class="pk-word"><span>${w.emoji}</span><span>${w.word}</span></div>
          ${pkState.showPun ? `<div class="pk-pun">💡 諧音「${w.pun}」</div>` : ''}
        </div>
        <div class="pk-opts">
          ${pkState.options.map(opt => `
            <button class="pk-btn" data-player="${playerKey}" data-oid="${opt.id}">
              ${opt.zh}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    ov.innerHTML = `
      ${renderHalf('p2', kidName, pkState.p2Score, 'top-player')}
      <div class="pk-divider">
        <button class="pk-div-btn" id="pkExitBtn">✕ 結束</button>
        <span>第 ${pkState.round} 回合 · 搶答！</span>
        <button class="pk-div-btn" id="pkSpeakBtn">🔊 重唸</button>
      </div>
      ${renderHalf('p1', adultName, pkState.p1Score, 'bottom-player')}
    `;

    document.getElementById('pkExitBtn').onclick = () => {
      SFX.click();
      pkState = null;
      ov.classList.add('hidden');
    };
    document.getElementById('pkSpeakBtn').onclick = () => speakWord(w.word);

    ov.querySelectorAll('.pk-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!pkState || pkState.locked) return;
        const player = btn.dataset.player;
        const oid = Number(btn.dataset.oid);
        if ((player === 'p1' && pkState.p1Cool) || (player === 'p2' && pkState.p2Cool)) return;

        if (oid === w.id) {
          pkState.locked = true;
          btn.classList.add('hit-ok');
          SFX.correct();
          if (player === 'p1') pkState.p1Score++;
          else pkState.p2Score++;
          launchConfetti(28, player === 'p2' ? 0.2 : 0.8);

          // Award stars to both profiles for practicing together!
          state.profiles.kid.stars += 1;
          state.profiles.adult.stars += 1;
          saveState();

          if (pkState.p1Score >= pkState.targetScore || pkState.p2Score >= pkState.targetScore) {
            const winner = pkState.p2Score >= pkState.targetScore ? kidName : adultName;
            setTimeout(() => {
              SFX.fanfare();
              launchConfetti(90, 0.5);
              openModal(`
                <div style="text-align:center;">
                  <div style="font-size:56px;margin-bottom:6px;">🏆🎉</div>
                  <h2 style="margin:0 0 6px;font-size:24px;font-weight:900;">${winner} 獲勝！</h2>
                  <p style="margin:0 0 14px;font-size:15px;font-weight:800;color:var(--ink-muted);">
                    最終比數：${kidName} ${pkState.p2Score} : ${pkState.p1Score} ${adultName}
                  </p>
                  <div style="display:flex;gap:10px;">
                    <button class="btn btn-soft" id="pkEndExit">返回遊戲廳</button>
                    <button class="btn btn-berry" id="pkEndRematch">再戰一場！</button>
                  </div>
                </div>
              `);
              document.getElementById('pkEndExit').onclick = () => {
                closeModal();
                pkState = null;
                ov.classList.add('hidden');
                updateHeader();
              };
              document.getElementById('pkEndRematch').onclick = () => {
                closeModal();
                startPKGame({ themeId: null, showPun: pkState.showPun, targetScore: pkState.targetScore });
              };
            }, 650);
          } else {
            setTimeout(() => nextPKRound(), 900);
          }
        } else {
          SFX.wrong();
          btn.classList.add('hit-err');
          if (player === 'p1') pkState.p1Cool = true;
          else pkState.p2Cool = true;
          setTimeout(() => {
            if (!pkState) return;
            btn.classList.remove('hit-err');
            if (player === 'p1') pkState.p1Cool = false;
            else pkState.p2Cool = false;
          }, 800);
        }
      });
    });
  }

  // ==================== 10. PROFILE SWITCHER & SETTINGS MODAL ====================
  function openProfileModal() {
    const kid = state.profiles.kid;
    const adult = state.profiles.adult;
    openModal(`
      <div>
        <h2 style="margin:0 0 12px;font-size:20px;font-weight:900;text-align:center;">👨‍👧 切換玩家與設定</h2>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
          <button class="btn ${state.activeProfileId === 'kid' ? 'btn-sun' : 'btn-soft'}" id="swKid">
            🐣 ${esc(kid.name)}（小朋友模式 · 慢速發音 · 每日 ${kid.dailyGoal} 字）
          </button>
          <button class="btn ${state.activeProfileId === 'adult' ? 'btn-sky' : 'btn-soft'}" id="swAdult">
            🦁 ${esc(adult.name)}（大人模式 · 標準語速 · 每日 ${adult.dailyGoal} 字）
          </button>
        </div>

        <div style="border-top:2px solid var(--border);padding-top:12px;">
          <div style="font-size:13px;font-weight:900;margin-bottom:8px;">✏️ 自訂暱稱</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
            <input class="search-input" id="editKidName" value="${esc(kid.name)}" placeholder="小朋友名字" />
            <input class="search-input" id="editAdultName" value="${esc(adult.name)}" placeholder="大人名字" />
          </div>
          <button class="btn btn-mint" id="saveProfBtn">儲存暱稱</button>
        </div>
      </div>
    `);

    document.getElementById('swKid').onclick = () => {
      SFX.pop();
      state.activeProfileId = 'kid';
      saveState();
      closeModal();
      renderCurrentView();
    };
    document.getElementById('swAdult').onclick = () => {
      SFX.pop();
      state.activeProfileId = 'adult';
      saveState();
      closeModal();
      renderCurrentView();
    };
    document.getElementById('saveProfBtn').onclick = () => {
      const kn = document.getElementById('editKidName').value.trim();
      const an = document.getElementById('editAdultName').value.trim();
      if (kn) state.profiles.kid.name = kn.slice(0, 10);
      if (an) state.profiles.adult.name = an.slice(0, 10);
      saveState();
      SFX.correct();
      closeModal();
      renderCurrentView();
      showToast('已更新玩家暱稱！');
    };
  }

  // ==================== Global Wire-up & Android Back Hook ====================
  document.getElementById('profileSwitchBtn').addEventListener('click', () => {
    SFX.click();
    openProfileModal();
  });

  document.getElementById('soundToggleBtn').addEventListener('click', () => {
    state.muted = !state.muted;
    saveState();
    updateHeader();
    showToast(state.muted ? '已關閉遊戲音效 🔇' : '已開啟遊戲音效 🔊');
  });

  document.getElementById('brandHomeBtn').addEventListener('click', () => {
    SFX.click();
    setTab('home');
  });

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      SFX.click();
      setTab(btn.dataset.tab);
    });
  });

  // Called by Android MainActivity on hardware Back press
  window.handleAndroidBack = function () {
    const modal = document.getElementById('modalBackdrop');
    if (!modal.classList.contains('hidden')) {
      closeModal();
      return true;
    }
    if (pkState) {
      pkState = null;
      document.getElementById('pkOverlay').classList.add('hidden');
      return true;
    }
    if (activeSession) {
      setTab(currentTab);
      return true;
    }
    if (currentTab !== 'home') {
      setTab('home');
      return true;
    }
    return false;
  };

  // Boot!
  renderCurrentView();
})();
