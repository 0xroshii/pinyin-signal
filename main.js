// Pinyin Signal — Main Controller, Live Oscilloscope Canvas, Dual-Language (zh-CN / th-TH) & Soundboard
(async function () {
  const ASSET_MAP = window.ASSET_MAP || {};
  const assetUrl = (p) => ASSET_MAP[p] || p;

  const t = await window.GAI18n;
  const params = new URLSearchParams(location.search);
  const FAST = params.has('fast');
  const AUDIO = window.SIGNAL_AUDIO;

  // Resolve active study language (?lang=th-TH or ?lang=zh-CN; default zh-CN)
  function parseLangParam(raw) {
    if (!raw) return 'zh-CN';
    if (/^th([-_]|$)/i.test(raw)) return 'th-TH';
    return 'zh-CN';
  }
  let activeLang = parseLangParam(params.get('lang'));
  let lockedWave = -1; // -1 = full 6-wave campaign, 0..5 = specific wave
  let drillMode = params.get('mode') === 'weak' ? 'weak' : '';
  let activeSbTab = 'tones';
  let lastOpener = null;
  let pulseKind = 'idle';
  let lastOutcomeClass = '';
  let userHasInteracted = false;

  function getPack() {
    const packs = window.PINYIN_PACKS || {};
    return packs[activeLang] || packs['zh-CN'];
  }

  // Strict isolated localStorage helpers (:th-TH suffix for Thai, untouched base keys for Mandarin)
  function storeKey(baseName) {
    const suffix = activeLang === 'th-TH' ? ':th-TH' : '';
    return `pinyinSignal:v1:${baseName}${suffix}`;
  }
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) { return fallback; }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function loadPrefs() {
    const p = readJson(storeKey('prefs'), {});
    return {
      en: p.en !== undefined ? !!p.en : true,
      script: p.script !== undefined ? !!p.script : true,
      muted: !!p.muted
    };
  }
  function savePrefs(p) { writeJson(storeKey('prefs'), p); }
  function loadWeakness() { return readJson(storeKey('weakness'), {}); }
  function saveWeakness(w) { writeJson(storeKey('weakness'), w); }
  function loadProgress() {
    const p = readJson(storeKey('progress'), {});
    return {
      waveMastery: Array.isArray(p.waveMastery) && p.waveMastery.length === 6 ? p.waveMastery : [0, 0, 0, 0, 0, 0],
      totalDecoded: Number(p.totalDecoded || 0),
      bestStreak: Number(p.bestStreak || 0),
      shiftsPlayed: Number(p.shiftsPlayed || 0),
      shiftsCleared: Number(p.shiftsCleared || 0)
    };
  }
  function saveProgress(p) { writeJson(storeKey('progress'), p); }

  let prefs = loadPrefs();
  let savedProgress = loadProgress();

  // Wire DOM elements
  const el = {
    canvas: document.getElementById('stage'),
    emblem: document.getElementById('brand-emblem'),
    brandTitle: document.getElementById('brand-title'),
    brandSub: document.getElementById('brand-sub'),
    decodedVal: document.getElementById('decoded-val'),
    meterDecoded: document.getElementById('meter-decoded'),
    integrityPips: document.getElementById('integrity-pips'),
    warning: document.getElementById('warning'),
    streakVal: document.getElementById('streak-val'),
    langSwitch: document.getElementById('lang-switch'),
    enToggle: document.getElementById('en-toggle'),
    scriptToggle: document.getElementById('script-toggle'),
    guideBtn: document.getElementById('guide-btn'),
    muteBtn: document.getElementById('mute-btn'),
    waveBar: document.getElementById('wave-bar'),
    operatorCard: document.getElementById('operator-card'),
    operatorImg: document.getElementById('operator-img'),
    receiver: document.getElementById('receiver'),
    waveBadge: document.getElementById('wave-badge'),
    waveTitle: document.getElementById('wave-title'),
    weakBadge: document.getElementById('weak-badge'),
    goal: document.getElementById('goal'),
    playNormal: document.getElementById('play-normal'),
    playSlow: document.getElementById('play-slow'),
    playContour: document.getElementById('play-contour'),
    promptClue: document.getElementById('prompt-clue'),
    toneLegend: document.getElementById('tone-legend'),
    padArea: document.getElementById('pad-area'),
    feedbackBar: document.getElementById('feedback-bar'),
    feedbackContent: document.getElementById('feedback-content'),
    scoreReadout: document.getElementById('score-readout'),
    retryBtn: document.getElementById('retry-btn'),
    pauseBtn: document.getElementById('pause'),
    endBackdrop: document.getElementById('end-backdrop'),
    endKeyart: document.getElementById('end-keyart'),
    endTitle: document.getElementById('end-title'),
    result: document.getElementById('result'),
    endStats: document.getElementById('end-stats'),
    endWeak: document.getElementById('end-weak'),
    endRetry: document.getElementById('end-retry'),
    endDrillWeak: document.getElementById('end-drill-weak'),
    endSaveVault: document.getElementById('end-save-vault'),
    endCopy: document.getElementById('end-copy'),
    endCopyFallback: document.getElementById('end-copy-fallback'),
    endGuide: document.getElementById('end-guide'),
    sbDialog: document.getElementById('soundboard-dialog'),
    sbTitle: document.getElementById('sb-title'),
    sbSub: document.getElementById('sb-sub'),
    sbClose: document.getElementById('sb-close'),
    sbTabs: Array.from(document.querySelectorAll('.sb-tab')),
    sbBody: document.getElementById('sb-body'),
    ceremony: document.getElementById('ceremony')
  };

  // Keep the action buttons in keyboard order when moving them off the meter strip.
  const compact = matchMedia('(max-width:740px) and (max-height:725px)');
  const actions = document.getElementById('hud-actions');
  function positionActions() {
    document.querySelector(compact.matches ? '#hud' : 'footer').append(actions);
  }
  compact.addEventListener('change', positionActions);
  positionActions();

  // Apply ASSET_MAP to images
  el.emblem.src = assetUrl('assets/gen/emblem.webp');
  el.operatorImg.src = assetUrl('assets/gen/operator.webp');
  el.endKeyart.src = assetUrl('assets/gen/keyart.webp');

  document.getElementById('backdrop').src = assetUrl('assets/gen/backdrop.webp');

  const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

  // A neutral Mandarin syllable occupies a shorter part of the time axis.
  function toneSpan(lang, tone) {
    return lang === 'zh-CN' && tone === 5 ? 0.42 : 1;
  }

  function contourSvg(lang, tone) {
    const half = 12 * toneSpan(lang, tone);
    const points = Array.from({ length: 25 }, (_, i) => {
      const x = 15 + (i / 12 - 1) * half;
      const y = 9 + 8 * pitchOffset(lang, tone, i / 24);
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    });
    return `<svg class="pad-contour" viewBox="0 0 30 18" aria-hidden="true">
      <polyline points="${points.join(' ')}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${15 - half}" cy="${9 + 8 * pitchOffset(lang, tone, 0)}" r="2" fill="currentColor"/>
    </svg>`;
  }

  function applyPrefsToDom() {
    const pack = getPack();
    document.body.dataset.lang = activeLang;
    document.body.dataset.en = prefs.en ? '1' : '0';
    document.body.dataset.script = prefs.script ? '1' : '0';
    if (activeLang === 'th-TH') {
      el.brandTitle.textContent = pack.brandTitle;
      el.brandSub.textContent = pack.brandSub;
    } else {
      el.brandTitle.textContent = t('title');
      el.brandSub.textContent = t('subtitle');
    }
    el.langSwitch.innerHTML = activeLang === 'th-TH' ? `ไทย ${icon('switch')} 中文` : `中文 ${icon('switch')} ไทย`;
    el.enToggle.textContent = prefs.en ? 'EN: ON' : 'EN: OFF';
    el.enToggle.setAttribute('aria-pressed', String(prefs.en));
    el.scriptToggle.textContent = `${pack.scriptToggleLabel}: ${prefs.script ? 'ON' : 'OFF'}`;
    el.scriptToggle.setAttribute('aria-pressed', String(prefs.script));
    el.muteBtn.innerHTML = icon(prefs.muted ? 'silent' : 'sound');
    el.muteBtn.setAttribute('aria-pressed', String(prefs.muted));
    AUDIO.setMuted(prefs.muted);
  }

  // Push language + wave + weakness into globals read by GAME_RULES.init()
  function syncRuleBootGlobals() {
    window.__PINYIN_LANG__ = activeLang;
    window.__PINYIN_WAVE__ = drillMode === 'weak' ? -1 : lockedWave;
    window.__PINYIN_DRILL__ = drillMode;
    window.__PINYIN_WEAKNESS__ = loadWeakness();
  }

  syncRuleBootGlobals();
  const K = window.GAKernel(window.GAME_RULES);
  const ctx = el.canvas.getContext('2d');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pulseStart = 0;
  let pulseDuration = 0;
  let currentTone = 1;
  let currentColor;

  function pulse(kind, duration) {
    pulseKind = kind;
    pulseStart = performance.now();
    pulseDuration = duration;
  }

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const { clientWidth: w, clientHeight: h } = el.canvas;
    if (!w || !h) return;
    el.canvas.width = Math.round(w * dpr);
    el.canvas.height = Math.round(h * dpr);
    ctx.setTransform(el.canvas.width / w, 0, 0, el.canvas.height / h, 0, 0);
  }

  function toneColorHex(lang, tone) {
    const isThai = lang === 'th-TH';
    const mapZh = { 1: '#ff7b72', 2: '#6cb6ff', 3: '#56d39c', 4: '#d2a8ff', 5: '#c5d1de' };
    const mapTh = { 1: '#c5d1de', 2: '#56d39c', 3: '#d2a8ff', 4: '#ff7b72', 5: '#6cb6ff' };
    return (isThai ? mapTh : mapZh)[Number(tone) || 1] || '#f3b856';
  }

  // Normalized pitch curve y(u) in [-1, 1] for oscilloscope trace
  function pitchOffset(lang, tone, u) {
    const isThai = lang === 'th-TH';
    const tNum = Number(tone) || 1;
    if (!isThai) {
      if (tNum === 1) return -0.68;
      if (tNum === 2) return 0.55 - 1.25 * u;
      if (tNum === 3) return 0.15 + 0.65 * Math.sin(u * Math.PI) - 0.35 * u;
      if (tNum === 4) return -0.75 + 1.55 * u;
      return 0.05;
    }
    if (tNum === 1) return 0.0;
    if (tNum === 2) return 0.35 + 0.4 * u;
    if (tNum === 3) return -0.25 - 0.4 * Math.sin(Math.min(1, u * 2.2) * Math.PI * 0.5) + 1.35 * Math.pow(u, 1.5);
    if (tNum === 4) return -0.45 - 0.38 * u;
    return 0.35 + 0.45 * Math.sin(u * Math.PI * 0.85) - 1.15 * Math.pow(u, 1.4);
  }

  // Render only the glass display. The grid and cabinet are static CSS layers.
  function drawWorld(now) {
    const w = el.canvas.clientWidth;
    const h = el.canvas.clientHeight;
    const split = w * 0.6;
    const mid = h * 0.56;
    const motion = !reducedMotion.matches;
    const time = motion ? now / 600 : 0;
    const progress = pulseDuration ? Math.min(1, Math.max(0, (now - pulseStart) / pulseDuration)) : 1;
    const power = 1 - progress;
    const color = currentColor;
    const miss = pulseKind === 'miss';
    const hit = pulseKind === 'hit';
    const signal = miss && power ? '#ff8a75' : '#62ffdf';
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    if (power && (miss || hit)) {
      ctx.fillStyle = miss ? '#ff5539' : '#65ffb7';
      ctx.globalAlpha = power * 0.26;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      if (motion && miss) ctx.translate(Math.sin(progress * 32) * power * 4, 0);
    }
    ctx.fillStyle = '#9ad2c44a';
    ctx.fillRect(Math.floor(split), 0, 1, h);
    for (let x = 6; x < w; x += 8) ctx.fillRect(x, mid - 2, 1, 4);
    ctx.lineCap = ctx.lineJoin = 'round';

    function glow(ink, width) {
      ctx.strokeStyle = ctx.shadowColor = ink;
      ctx.shadowBlur = 7 * ctx.getTransform().a;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.stroke();
    }

    // Synthesized carrier reacts to replay, slow speech and scoring events.
    const amplitude = h * (0.28 + (motion ? power * 0.11 : 0));
    ctx.beginPath();
    for (let x = 0; x <= split; x++) {
      const u = x / split;
      const envelope = Math.sin(Math.PI * u) ** 2;
      const carrier = Math.sin(u * 54 - time * 2) * 0.69 + Math.sin(u * 96 + time) * 0.31;
      ctx.lineTo(x, mid + envelope * amplitude * carrier);
    }
    glow(signal, 2);
    const half = w * 0.14 * toneSpan(activeLang, currentTone);
    const xAt = u => w * 0.8 + (2 * u - 1) * half;
    const yAt = u => h * 0.60 + h * 0.32 * pitchOffset(activeLang, currentTone, u);
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) ctx.lineTo(xAt(i / 80), yAt(i / 80));
    glow(color, 3);
    function marker(u, radius, fill) {
      ctx.beginPath();
      ctx.arc(xAt(u), yAt(u), radius, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    marker(0, 3.5, '#09232a');
    marker(1, 3.5, '#fff9de');
    if (motion && power) {
      if (hit) {
        ctx.globalAlpha = power;
        marker(1, 5 + progress * 24, 'transparent');
      } else if (!miss) marker(progress, 4, 'white');
    }
    ctx.restore();
  }

  function speakCurrent(rate, withContour) {
    const S = K.api.state();
    if (!S || !S.round || !S.round.item) return;
    const item = S.round.item;
    const pack = getPack();
    pulse('speak', 650 / rate);
    AUDIO.speak(item.speak, pack.speechLang, rate || 1.0);
    if (withContour) {
      AUDIO.playToneContour(activeLang, item.tone, { slow: (rate || 1) < 0.8, force: true });
    }
  }

  function toast(msg) {
    if (FAST) return;
    el.ceremony.textContent = msg;
    el.ceremony.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.ceremony.classList.remove('show'), 1400);
  }

  function renderWaveBar(S) {
    const pack = getPack();
    const frag = document.createDocumentFragment();

    const weakStats = window.GAME_RULES.countWeakItems(loadWeakness(), pack);
    const inWeakDrill = drillMode === 'weak';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'wave-pill' + (!inWeakDrill && lockedWave === -1 ? ' active' : '');
    allBtn.dataset.wave = '-1';
    allBtn.setAttribute('aria-pressed', String(!inWeakDrill && lockedWave === -1));
    allBtn.innerHTML = '<span>All<span class="wave-name"> waves</span></span>';
    frag.appendChild(allBtn);

    pack.waves.forEach((w, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wave-pill';
      if (!inWeakDrill && lockedWave === idx) b.classList.add('active');
      if (!inWeakDrill && lockedWave === -1 && S.waveIdx === idx) b.classList.add('current');
      b.dataset.wave = String(idx);
      const m = (savedProgress.waveMastery[idx] || 0);
      b.setAttribute('aria-label', w.short);
      b.setAttribute('aria-pressed', String(!inWeakDrill && lockedWave === idx));
      b.innerHTML = `<span class="wave-num">${w.num}</span><span class="wave-name">${w.short.slice(3)}</span>` + (m > 0 ? `<span class="w-count">${m}</span>` : '');
      frag.appendChild(b);
    });

    if (weakStats.matchingItems > 0 || inWeakDrill) {
      const wb = document.createElement('button');
      wb.type = 'button';
      wb.className = 'wave-pill weak-pill' + (inWeakDrill ? ' active' : '');
      wb.dataset.wave = 'weak';
      wb.setAttribute('aria-label', `Drill weak traps (${weakStats.matchingItems})`);
      wb.setAttribute('aria-pressed', String(inWeakDrill));
      wb.innerHTML = `<span class="wave-num">!</span><span class="wave-name">Weak</span>` + (weakStats.matchingItems > 0 ? `<span class="w-count">${weakStats.matchingItems}</span>` : '');
      frag.appendChild(wb);
    }
    el.waveBar.replaceChildren(frag);
  }

  function renderToneLegend() {
    const pack = getPack();
    el.toneLegend.innerHTML = pack.tones.map((tn) =>
      `<div class="legend-row" data-tone="${tn.id}"><span class="legend-dot"></span><span>${tn.short}</span></div>`
    ).join('');
  }

  function renderPads(S) {
    const pack = getPack();
    const r = S.round;
    if (!r) return;

    if (r.mode === 'forge') {
      const selI = r.selInit >= 0 ? r.initOpts[r.selInit] : '';
      const selF = r.selFinal >= 0 ? r.finalOpts[r.selFinal] : '';
      const selT = r.selTone >= 0 ? r.toneOpts[r.selTone] : 0;
      const preview = (selI || selF) ? pack.composeSyllable(selI || '·', selF || '·', selT || 1) : '—';
      const ready = r.selInit >= 0 && r.selFinal >= 0 && r.selTone >= 0;

      const initHtml = r.initOpts.map((opt, i) =>
        `<button type="button" aria-pressed="${r.selInit === i}" class="forge-pill${r.selInit === i ? ' selected' : ''}" data-ga-action="forge-init-${i}">${opt}</button>`
      ).join('');
      const finalHtml = r.finalOpts.map((opt, i) =>
        `<button type="button" aria-pressed="${r.selFinal === i}" class="forge-pill${r.selFinal === i ? ' selected' : ''}" data-ga-action="forge-final-${i}">${opt}</button>`
      ).join('');
      const toneHtml = r.toneOpts.map((tnId, i) => {
        const tn = pack.tones.find((x) => x.id === tnId) || { short: `T${tnId}` };
        return `<button type="button" aria-pressed="${r.selTone === i}" class="forge-pill${r.selTone === i ? ' selected' : ''}" data-tone="${tnId}" data-ga-action="forge-tone-${i}">${contourSvg(activeLang, tnId)}${tn.short}</button>`;
      }).join('');

      el.padArea.innerHTML = `
        <div class="forge-deck" data-ga-world-surface>
          <div class="forge-preview-row">
            <div class="forge-readout">
              <span class="slots">${[selI, selF, selT ? 'T' + selT : ''].map(part =>
                `<span class="slot">${part || '·'}</span>`).join(' + ')}</span>
              <span class="forge-syllable" data-tone="${selT || 1}">${preview}</span>
            </div>
            <button type="button" id="forge-submit" class="audio-btn primary" data-ga-action="forge-submit" ${ready ? '' : 'disabled'}>${t('action.forge')}</button>
          </div>
          <div class="forge-rows">
            <div class="forge-row"><span class="forge-row-label">Initial</span><div class="forge-pills">${initHtml}</div></div>
            <div class="forge-row"><span class="forge-row-label">${activeLang === 'th-TH' ? 'Vowel' : 'Final'}</span><div class="forge-pills">${finalHtml}</div></div>
            <div class="forge-row"><span class="forge-row-label">Tone</span><div class="forge-pills">${toneHtml}</div></div>
          </div>
        </div>
      `;
      return;
    }

    // Four keys across the desktop, two rows on phones.
    const cards = r.choices.map((c, idx) => {
      const length = c.py.length > 13 ? 'long' : c.py.length > 6 ? 'medium' : 'short';
      const hzHtml = (c.hz && c.hz !== '—') ? `<span class="pad-script script-only">${c.hz}</span>` : '';
      const enHtml = c.en ? `<span class="pad-en en-only">${c.en}</span>` : '';
      const promptAttr = (S.attempts === 0 && idx === 0) ? ' data-ga-prompt="pick-0"' : '';
      return `
        <button type="button" id="pad-${idx}" class="pad-btn" data-length="${length}" data-ga-world-surface aria-keyshortcuts="${idx + 1}" data-ga-action="pick-${idx}"${promptAttr}>
          <span class="pad-key">${idx + 1}</span>
          <span class="pad-mark" data-tone="${c.t || 1}">${contourSvg(activeLang, c.t || 1)}</span>
          <span class="pad-py" data-tone="${c.t || 1}">${c.py}</span>
          ${hzHtml}
          ${enHtml}
        </button>
      `;
    }).join('');
    el.padArea.innerHTML = `<div class="choice-grid" data-ga-world-surface>${cards}</div>`;
  }

  function renderFeedback(S) {
    el.feedbackBar.classList.remove('hit', 'miss');
    el.operatorCard.classList.remove('hit', 'miss');
    if (!S.lastRevealed) {
      el.feedbackBar.removeAttribute('data-ga-confirmed');
      el.feedbackContent.textContent = S.round?.mode === 'forge'
        ? `Listen, then choose an initial, ${activeLang === 'th-TH' ? 'vowel' : 'final'} and tone.`
        : t('operator.ready');
      return;
    }
    if (S.lastAction) el.feedbackBar.setAttribute('data-ga-confirmed', S.lastAction);
    const rev = S.lastRevealed;
    const isHit = !!rev.correct;
    el.feedbackBar.classList.add(isHit ? 'hit' : 'miss');
    el.operatorCard.classList.add(isHit ? 'hit' : 'miss');

    let forgeInfo = '';
    if (!isHit && S.lastForgeDiff) {
      const d = S.lastForgeDiff;
      forgeInfo = ` [Initial ${d.initOk ? '✓' : '✗'} · ${activeLang === 'th-TH' ? 'Vowel' : 'Final'} ${d.finalOk ? '✓' : '✗'} · Tone ${d.toneOk ? '✓' : '✗'}]`;
    }
    const scriptChunk = rev.hz ? ` <span class="script-only">(${rev.hz})</span>` : '';
    const enChunk = rev.en ? ` <span class="en-only">— ${rev.en}</span>` : '';
    const head = isHit
      ? `<span class="fb-head" style="color:var(--hit)">✓ LOCKED:</span>`
      : `<span class="fb-head" style="color:var(--miss)">Answer${forgeInfo}</span>`;
    el.feedbackContent.innerHTML = `${head} <strong data-tone="${rev.tone}">${rev.py}</strong>${scriptChunk}${enChunk} <span class="fb-tip">${S.lastTip}</span>`;
  }

  let shiftRecorded = false;
  let shiftEntryId = '';
  let shiftVaultState = 'idle'; // 'idle' | 'saving' | 'saved' | 'queued'
  let copyResetTimer = 0;
  const VAULT_API_URL = './api/practice-log';
  const PENDING_VAULT_KEY = 'pinyinSignal:v1:pendingVaultLogs';
  const vaultApiSupported = location.protocol !== 'file:' && (
    location.pathname.includes('/games/')
    || location.hostname.endsWith('.ts.net')
    || location.hostname === '127.0.0.1'
    || location.hostname === 'localhost'
  );

  function localIsoDate() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  }

  function readPendingVaultLogs() {
    const list = readJson(PENDING_VAULT_KEY, []);
    return Array.isArray(list) ? list : [];
  }
  function writePendingVaultLogs(list) {
    writeJson(PENDING_VAULT_KEY, list.slice(-25));
  }

  function renderVaultButton() {
    if (!el.endSaveVault) return;
    el.endSaveVault.hidden = !vaultApiSupported;
    el.endSaveVault.classList.remove('saved', 'queued');
    el.endSaveVault.disabled = shiftVaultState === 'saving' || shiftVaultState === 'saved';
    if (shiftVaultState === 'saving') {
      el.endSaveVault.innerHTML = icon('vault') + `<span>${t('action.savingVault')}</span>`;
    } else if (shiftVaultState === 'saved') {
      el.endSaveVault.classList.add('saved');
      el.endSaveVault.innerHTML = icon('check') + `<span>${t('action.savedVault')}</span>`;
    } else if (shiftVaultState === 'queued') {
      el.endSaveVault.classList.add('queued');
      el.endSaveVault.innerHTML = icon('vault') + `<span>${t('action.queuedVault')}</span>`;
    } else {
      el.endSaveVault.innerHTML = icon('vault') + `<span>${t('action.saveVault')}</span>`;
    }
  }

  async function postVaultEntry(payload) {
    const res = await fetch(VAULT_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    let data = null;
    try { data = await res.json(); } catch (_) {}
    return { ok: res.ok && !!(data && data.ok), status: res.status, data };
  }

  async function flushPendingVaultLogs() {
    if (!vaultApiSupported || !navigator.onLine) return;
    const pending = readPendingVaultLogs();
    if (!pending.length) return;
    const remaining = [];
    let synced = 0;
    for (const item of pending) {
      try {
        const out = await postVaultEntry(item);
        if (out.ok) synced += 1;
        else if (out.status >= 500) remaining.push(item);
      } catch (_) {
        remaining.push(item);
      }
    }
    writePendingVaultLogs(remaining);
    if (synced > 0) {
      toast(`Synced ${synced} queued shift${synced === 1 ? '' : 's'} to Obsidian Vault!`);
      if (shiftVaultState === 'queued' && !remaining.some((x) => x.entryId === shiftEntryId)) {
        shiftVaultState = 'saved';
        renderVaultButton();
      }
    }
  }

  async function saveToObsidianVault() {
    const S = K.api.state();
    if (!S || !el.endSaveVault || shiftVaultState === 'saving' || shiftVaultState === 'saved') return;
    if (!shiftEntryId) {
      shiftEntryId = `pinyin-signal:${activeLang}:${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    }
    const date = localIsoDate();
    const markdown = window.GAME_RULES.formatObsidianSummary(S, getPack(), {
      date,
      weaknesses: loadWeakness(),
      progress: savedProgress
    });
    const payload = { game: 'pinyin-signal', lang: activeLang, date, entryId: shiftEntryId, markdown };
    shiftVaultState = 'saving';
    renderVaultButton();
    AUDIO.playSfx('click');
    try {
      const out = await postVaultEntry(payload);
      if (out.ok) {
        const remaining = readPendingVaultLogs().filter((x) => x.entryId !== shiftEntryId);
        writePendingVaultLogs(remaining);
        shiftVaultState = 'saved';
        renderVaultButton();
        const fname = (out.data && out.data.file) || 'Practice Log.md';
        toast(out.data && out.data.duplicate ? `Already logged in ${fname}` : `Saved to ${fname}!`);
        return;
      }
      if (out.status === 404 || out.status === 405) {
        shiftVaultState = 'idle';
        renderVaultButton();
        toast('Vault endpoint unavailable here — copying for Obsidian instead.');
        copyObsidianSummary();
        return;
      }
      throw new Error(`HTTP ${out.status}`);
    } catch (_) {
      const pending = readPendingVaultLogs().filter((x) => x.entryId !== shiftEntryId);
      pending.push(payload);
      writePendingVaultLogs(pending);
      shiftVaultState = 'queued';
      renderVaultButton();
      toast('Offline — queued for Obsidian Vault auto-sync!');
    }
  }

  function resetCopyButton() {
    if (copyResetTimer) { clearTimeout(copyResetTimer); copyResetTimer = 0; }
    if (!el.endCopy) return;
    el.endCopy.classList.remove('copied');
    el.endCopy.innerHTML = icon('copy') + `<span>${t('action.copyObsidian')}</span>`;
  }

  async function copyObsidianSummary() {
    const S = K.api.state();
    if (!S || !el.endCopy) return;
    const text = window.GAME_RULES.formatObsidianSummary(S, getPack(), {
      weaknesses: loadWeakness(),
      progress: savedProgress
    });
    const field = el.endCopyFallback;
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (_) {}
    if (!copied && field) {
      field.value = text;
      field.hidden = false;
      field.focus();
      field.select();
      try { field.setSelectionRange(0, field.value.length); } catch (_) {}
      try {
        copied = !!document.execCommand('copy');
      } catch (_) {
        copied = false;
      }
      if (copied) field.hidden = true;
    }
    AUDIO.playSfx('click');
    if (copied) {
      if (field) field.hidden = true;
      el.endCopy.classList.add('copied');
      el.endCopy.innerHTML = icon('check') + `<span>${t('action.copied')}</span>`;
      toast('Copied for Obsidian — paste into your Practice Log!');
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(resetCopyButton, 2400);
    } else {
      toast(t('action.copyBlocked'));
    }
  }

  function renderEnd(S, status) {
    if (status === 'playing') {
      el.endBackdrop.hidden = true;
      if (el.endCopyFallback) el.endCopyFallback.hidden = true;
      resetCopyButton();
      return;
    }
    const pack = getPack();
    const acc = S.attempts > 0 ? Math.round((100 * S.decoded) / S.attempts) : 0;
    el.endBackdrop.hidden = false;
    el.endTitle.textContent = status === 'won' ? 'Shift Cleared!' : 'Signal Lost';
    el.result.textContent = t(`ending.${status}`);
    el.endStats.innerHTML = `
      <span class="stat-chip">Decoded: ${S.decoded}/${S.goal}</span>
      <span class="stat-chip">Accuracy: ${acc}%</span>
      <span class="stat-chip">Score: ${S.score}</span>
      <span class="stat-chip">Best Streak: ${S.bestStreak}</span>
    `;
    const weakMap = loadWeakness();
    const weakStats = window.GAME_RULES.countWeakItems(weakMap, pack);
    const weakEntries = Object.entries(weakMap).sort((a, b) => b[1] - a[1]).slice(0, 4);
    el.endWeak.textContent = weakEntries.length
      ? `Queued for review: ${weakEntries.map(([k, n]) => `${window.GAME_RULES.resolveWeakLabel(k, pack)} (${n}x)`).join(', ')}`
      : 'Zero weak traps logged — clean acoustic sweep!';
    if (el.endDrillWeak) {
      el.endDrillWeak.hidden = weakStats.matchingItems <= 0;
      el.endDrillWeak.innerHTML = icon('target') + `<span>${t('action.drillWeak')} (${weakStats.matchingItems})</span>`;
    }
    renderVaultButton();
    if (el.endCopyFallback) el.endCopyFallback.hidden = true;
    resetCopyButton();
  }

  function renderAll() {
    const S = K.api.state();
    if (!S) return;
    const pack = getPack();
    const waveMeta = pack.waves[S.waveIdx] || pack.waves[0];
    const status = K.api.status();

    currentTone = S.round?.item.tone || 1;
    currentColor = toneColorHex(activeLang, currentTone);
    applyPrefsToDom();
    renderWaveBar(S);
    renderToneLegend();

    el.decodedVal.textContent = `${S.decoded}/${S.goal}`;
    el.meterDecoded.dataset.gaMax = String(S.goal);
    el.streakVal.textContent = String(S.streak);
    el.scoreReadout.textContent = `Score: ${S.score}`;

    // Integrity pips
    let pipsHtml = '';
    for (let i = 0; i < S.integrityMax; i++) {
      pipsHtml += `<span class="pip${i >= S.integrity ? ' lost' : ''}"></span>`;
    }
    el.integrityPips.innerHTML = pipsHtml;
    el.warning.hidden = !(S.integrity <= 1 && status === 'playing');

    el.waveBadge.textContent = S.drillMode === 'weak' ? 'WEAK DRILL' : `Wave ${waveMeta.num}`;
    el.waveTitle.textContent = waveMeta.title;
    el.goal.textContent = S.lastOutcome ? t(S.operatorLine) : t('goal.start', { goal: S.goal });

    const r = S.round;
    const wMap = loadWeakness();
    const isWeak = r && r.item && ((wMap[r.item.id] || 0) > 0 || (wMap[r.item.trap] || 0) > 0);
    el.weakBadge.hidden = !isWeak;

    el.receiver.dataset.mode = r?.mode || 'choice';
    // Prompt clue: show meaning cue in Wave 5 Forge so player knows target concept + audio
    if (r && r.item) {
      if (r.mode === 'forge') {
        el.promptClue.innerHTML = `<span class="en-only">${r.item.en}</span> <span class="clue-script script-only">${r.item.hz}</span>`;
      } else {
        el.promptClue.replaceChildren();
      }
    }

    renderPads(S);
    renderFeedback(S);
    renderEnd(S, status);
  }

  // Interactive Soundboard Renderer
  function renderSoundboard() {
    const pack = getPack();
    const sb = pack.soundboard;
    el.sbBody.scrollTop = 0;
    el.sbTitle.textContent = activeLang === 'th-TH' ? 'Thai Soundboard' : 'Pinyin Soundboard';
    el.sbTabs[1].textContent = activeLang === 'th-TH' ? 'Aspiration Traps' : 'Liar Consonants';
    el.sbTabs[2].textContent = activeLang === 'th-TH' ? 'Vowels & Script' : 'Finals & Rules';
    el.sbTabs.forEach((btn) => btn.setAttribute('aria-selected', String(btn.dataset.tab === activeSbTab)));

    if (activeSbTab === 'tones') {
      el.sbBody.innerHTML = sb.tones.map((tn) => `
        <button type="button" class="sb-card tone-key" data-speak="${tn.speak}" data-tone-play="${tn.id}">
          <div class="sb-card-top">
            <span class="sb-sym" data-tone="${tn.id}">${tn.name}</span>
            <span data-tone="${tn.id}">${contourSvg(activeLang, tn.id)}</span>
          </div>
          <span class="sb-ex" data-tone="${tn.id}">${tn.exPy} · ${tn.exHz} — ${tn.exEn}</span>
          <span class="sb-trick">${tn.cue}</span>
        </button>
      `).join('');
    } else if (activeSbTab === 'traps') {
      el.sbBody.innerHTML = sb.traps.map((tr) => `
        <button type="button" class="sb-card" data-speak="${tr.speak}">
          <div class="sb-card-top">
            <span class="sb-sym" style="color:var(--amber)">${tr.sym}</span>
            <span class="sb-ex">${tr.ex}</span>
          </div>
          <span class="sb-trick">${tr.trick}</span>
        </button>
      `).join('');
    } else {
      el.sbBody.innerHTML = sb.rules.map((rl) => `
        <button type="button" class="sb-card" data-speak="${rl.speak}">
          <div class="sb-card-top">
            <span class="sb-sym" style="color:var(--hit)">${rl.sym}</span>
            <span class="sb-ex">${rl.ex}</span>
          </div>
          <span class="sb-trick">${rl.trick}</span>
        </button>
      `).join('');
    }
  }

  function openSoundboard(opener) {
    lastOpener = opener || el.guideBtn;
    renderSoundboard();
    if (typeof el.sbDialog.showModal === 'function') {
      if (!el.sbDialog.open) el.sbDialog.showModal();
    } else {
      el.sbDialog.setAttribute('open', '');
    }
    el.sbClose.focus();
  }
  function closeSoundboard() {
    if (typeof el.sbDialog.close === 'function' && el.sbDialog.open) el.sbDialog.close();
    else el.sbDialog.removeAttribute('open');
    if (lastOpener && typeof lastOpener.focus === 'function') lastOpener.focus();
  }

  function restartGame(newSeed) {
    shiftRecorded = false;
    shiftEntryId = '';
    shiftVaultState = 'idle';
    if (drillMode === 'weak' && window.GAME_RULES.countWeakItems(loadWeakness(), getPack()).matchingItems <= 0) {
      drillMode = '';
    }
    syncRuleBootGlobals();
    const seed = newSeed || ((Number(params.get('seed')) || 1) + Math.floor(Math.random() * 9000));
    K.api.reset(seed);
    renderAll();
    if (userHasInteracted) speakCurrent(1.0, false);
  }

  function switchLanguage(nextLang) {
    shiftRecorded = false;
    shiftEntryId = '';
    shiftVaultState = 'idle';
    activeLang = nextLang;
    lockedWave = -1;
    drillMode = '';
    prefs = loadPrefs();
    savedProgress = loadProgress();
    try {
      const u = new URL(location.href);
      u.searchParams.set('lang', activeLang);
      history.replaceState(null, '', u.toString());
    } catch (_) {}
    syncRuleBootGlobals();
    K.api.reset(Number(params.get('seed')) || 1);
    renderAll();
    if (el.sbDialog.open) renderSoundboard();
    toast(activeLang === 'th-TH' ? 'Switched to Thai (th-TH)' : 'Switched to Mandarin Pinyin (zh-CN)');
  }

  // Event delegation for actions & controls
  el.playNormal.addEventListener('click', () => { userHasInteracted = true; speakCurrent(1.0, false); });
  el.playSlow.addEventListener('click', () => { userHasInteracted = true; speakCurrent(0.65, false); });
  el.playContour.addEventListener('click', () => {
    userHasInteracted = true;
    const S = K.api.state();
    if (S && S.round && S.round.item) {
      pulse('speak', 300);
      AUDIO.playToneContour(activeLang, S.round.item.tone, { force: true });
    }
  });

  el.langSwitch.addEventListener('click', () => {
    userHasInteracted = true;
    AUDIO.playSfx('click');
    switchLanguage(activeLang === 'zh-CN' ? 'th-TH' : 'zh-CN');
  });

  el.enToggle.addEventListener('click', () => {
    prefs.en = !prefs.en;
    savePrefs(prefs);
    applyPrefsToDom();
    AUDIO.playSfx('click');
  });

  el.scriptToggle.addEventListener('click', () => {
    prefs.script = !prefs.script;
    savePrefs(prefs);
    applyPrefsToDom();
    AUDIO.playSfx('click');
  });

  el.muteBtn.addEventListener('click', () => {
    prefs.muted = !prefs.muted;
    savePrefs(prefs);
    applyPrefsToDom();
  });

  el.guideBtn.addEventListener('click', () => { userHasInteracted = true; AUDIO.playSfx('click'); openSoundboard(el.guideBtn); });
  el.endGuide.addEventListener('click', () => { openSoundboard(el.endGuide); });
  el.sbClose.addEventListener('click', closeSoundboard);
  el.sbDialog.addEventListener('cancel', (e) => { e.preventDefault(); closeSoundboard(); });

  el.sbTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSbTab = btn.dataset.tab;
      AUDIO.playSfx('click');
      renderSoundboard();
    });
  });

  el.sbBody.addEventListener('click', (e) => {
    const card = e.target.closest('.sb-card');
    if (!card) return;
    userHasInteracted = true;
    const pack = getPack();
    if (card.dataset.tonePlay) {
      AUDIO.playToneContour(activeLang, Number(card.dataset.tonePlay), { force: true });
    }
    if (card.dataset.speak) {
      AUDIO.speak(card.dataset.speak, pack.speechLang, 0.9);
    }
  });

  el.waveBar.addEventListener('click', (e) => {
    const pill = e.target.closest('.wave-pill');
    if (!pill) return;
    userHasInteracted = true;
    if (pill.dataset.wave === 'weak') {
      drillMode = 'weak';
      lockedWave = -1;
    } else {
      drillMode = '';
      lockedWave = Number(pill.dataset.wave);
    }
    AUDIO.playSfx('click');
    restartGame();
  });

  el.retryBtn.addEventListener('click', () => { userHasInteracted = true; AUDIO.playSfx('click'); restartGame(); });
  el.endRetry.addEventListener('click', () => { userHasInteracted = true; AUDIO.playSfx('click'); restartGame(); });
  if (el.endDrillWeak) el.endDrillWeak.addEventListener('click', () => {
    userHasInteracted = true;
    drillMode = 'weak';
    lockedWave = -1;
    AUDIO.playSfx('click');
    restartGame();
  });
  if (el.endSaveVault) el.endSaveVault.addEventListener('click', () => { userHasInteracted = true; saveToObsidianVault(); });
  if (el.endCopy) el.endCopy.addEventListener('click', () => { userHasInteracted = true; copyObsidianSummary(); });

  el.pauseBtn.addEventListener('click', () => {
    const isPaused = document.documentElement.dataset.gaState === 'paused';
    document.documentElement.dataset.gaState = isPaused ? 'playing' : 'paused';
    el.pauseBtn.innerHTML = icon(isPaused ? 'pause-icon' : 'play') + `<span>${isPaused ? 'Pause' : 'Resume'}</span>`;
  });

  document.body.addEventListener('click', (e) => {
    const actBtn = e.target.closest('[data-ga-action]');
    if (actBtn && !actBtn.disabled) {
      userHasInteracted = true;
      const id = actBtn.getAttribute('data-ga-action');
      K.api.step(id);
    }
  });

  // Keyboard shortcuts (Escape closes Soundboard dialog cleanly instead of toggling pause)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && el.sbDialog.open) {
      e.preventDefault();
      e.stopImmediatePropagation();
      closeSoundboard();
      return;
    }
    if (el.sbDialog.open || !el.endBackdrop.hidden) return;
    if (e.key === ' ' || e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      userHasInteracted = true;
      speakCurrent(1.0, false);
    } else if (e.key === 's' || e.key === 'S') {
      userHasInteracted = true;
      speakCurrent(0.65, false);
    } else if (e.key === 'g' || e.key === 'G') {
      openSoundboard(el.guideBtn);
    } else if (['1', '2', '3', '4'].includes(e.key)) {
      const btn = document.getElementById(`pad-${Number(e.key) - 1}`);
      if (btn && !btn.disabled) {
        userHasInteracted = true;
        btn.click();
      }
    }
  }, true);

  // Subscribe to ga-kernel state changes
  K.on((ev) => {
    const S = K.api.state();
    if (!S) return;
    if (ev === 'step') {
      for (const e of S.events || []) {
        if (e.kind === 'slot') {
          AUDIO.playSfx('click');
        } else if (e.kind === 'hit') {
          pulse('hit', 320);
          AUDIO.playSfx('hit');
          savedProgress.waveMastery[S.waveIdx] = (savedProgress.waveMastery[S.waveIdx] || 0) + 1;
          savedProgress.totalDecoded += 1;
          if (S.streak > savedProgress.bestStreak) savedProgress.bestStreak = S.streak;
          saveProgress(savedProgress);
          // Decay item & trap weakness when mastered
          const w = loadWeakness();
          let wChanged = false;
          if (S.lastRevealed && w[S.lastRevealed.id]) {
            w[S.lastRevealed.id] = Math.max(0, w[S.lastRevealed.id] - 1);
            if (w[S.lastRevealed.id] === 0) delete w[S.lastRevealed.id];
            wChanged = true;
          }
          if (S.lastRevealed && S.lastRevealed.trap && w[S.lastRevealed.trap]) {
            w[S.lastRevealed.trap] = Math.max(0, w[S.lastRevealed.trap] - 1);
            if (w[S.lastRevealed.trap] === 0) delete w[S.lastRevealed.trap];
            wChanged = true;
          }
          if (wChanged) saveWeakness(w);
        } else if (e.kind === 'miss') {
          pulse('miss', 320);
          AUDIO.playSfx('miss');
          const w = loadWeakness();
          if (e.itemId) w[e.itemId] = (w[e.itemId] || 0) + 1;
          if (e.trap) w[e.trap] = (w[e.trap] || 0) + 1;
          saveWeakness(w);
        } else if (e.kind === 'waveUp') {
          AUDIO.playSfx('wave');
          const pack = getPack();
          const wm = pack.waves[e.waveIdx];
          if (wm) toast(`Wave ${wm.num}: ${wm.title}`);
        }
      }
      const st = K.api.status();
      if (st !== 'playing' && !shiftRecorded) {
        shiftRecorded = true;
        savedProgress.shiftsPlayed = (savedProgress.shiftsPlayed || 0) + 1;
        if (st === 'won') savedProgress.shiftsCleared = (savedProgress.shiftsCleared || 0) + 1;
        saveProgress(savedProgress);
        try { if (parent !== window) parent.postMessage({ mandarinDone: 'pinyin-signal', lang: activeLang }, '*'); } catch (_) {}
      }
      renderAll();
      if (st === 'playing' && userHasInteracted && (S.events || []).some((e) => e.kind === 'hit' || e.kind === 'miss')) {
        setTimeout(() => speakCurrent(1.0, false), 320);
      }
    } else {
      if (ev === 'reset') {
        shiftRecorded = false;
        shiftEntryId = '';
        shiftVaultState = 'idle';
      }
      renderAll();
    }
  });

  // Animation loop + strict ga-kernel boot order
  function frame(now) {
    drawWorld(now);
    requestAnimationFrame(frame);
  }
  new ResizeObserver(resizeCanvas).observe(el.canvas);
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const initialSeed = Number(params.get('seed')) || 1;
  K.api.reset(initialSeed);
  renderAll();
  if (vaultApiSupported) {
    window.addEventListener('online', () => { flushPendingVaultLogs(); });
    setTimeout(() => { flushPendingVaultLogs(); }, 400);
  }

  window.__GA__ = K.api;
  window.__GA_ART_STAGE__ = () => {
    const rect = el.operatorCard.getBoundingClientRect();
    return {
      scene: 'acoustic-desk',
      subjects: [{ id: 'operator', role: 'actor', x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, w: rect.width, h: rect.height }]
    };
  };
  window.__GA_LIFE__ = () => ({ actors: [{ id: 'operator', pose: lastOutcomeClass || 'idle' }] });
  window.__GA_READY__ = true;

  requestAnimationFrame(frame);
})();
