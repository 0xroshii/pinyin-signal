// Pinyin Signal — Pure Deterministic Game Rules (Mandarin zh-CN & Thai th-TH)
// Zero DOM, zero Math.random, zero Date: uses only S and kernel tools t.
(function (root) {
  const WAVE_ORDER = ['tones', 'liars', 'triplets', 'finals', 'forge', 'street'];

  // Compact standalone fallback so headless ga Node runners work even if data-*.js are not preloaded
  const FALLBACK_ITEMS = {
    tones: [
      { id: 'fb-t1', speak: '妈', py: 'mā', segs: [['mā', 1]], hz: '妈', en: 'mom', tone: 1, trap: 'tone-1',
        choices: [{ py: 'mā', hz: '妈', en: 'mom', t: 1 }, { py: 'má', hz: '麻', en: 'numb', t: 2 }, { py: 'mǎ', hz: '马', en: 'horse', t: 3 }, { py: 'mà', hz: '骂', en: 'scold', t: 4 }],
        tip: 'High steady 1st tone.' },
      { id: 'fb-t2', speak: '马', py: 'mǎ', segs: [['mǎ', 3]], hz: '马', en: 'horse', tone: 3, trap: 'tone-3',
        choices: [{ py: 'mā', hz: '妈', en: 'mom', t: 1 }, { py: 'má', hz: '麻', en: 'numb', t: 2 }, { py: 'mǎ', hz: '马', en: 'horse', t: 3 }, { py: 'mà', hz: '骂', en: 'scold', t: 4 }],
        tip: 'Low dipping 3rd tone.' }
    ],
    liars: [
      { id: 'fb-l1', speak: '七', py: 'qī', segs: [['qī', 1]], hz: '七', en: 'seven', tone: 1, trap: 'liar-q',
        choices: [{ py: 'qī', hz: '七', en: 'seven', t: 1 }, { py: 'kī', hz: '—', en: 'guess', t: 1 }, { py: 'chī', hz: '吃', en: 'eat', t: 1 }, { py: 'xī', hz: '西', en: 'west', t: 1 }],
        tip: 'Q is smiling puffy ch.' }
    ],
    triplets: [
      { id: 'fb-tr1', speak: '吃', py: 'chī', segs: [['chī', 1]], hz: '吃', en: 'eat', tone: 1, trap: 'retroflex',
        choices: [{ py: 'chī', hz: '吃', en: 'eat', t: 1 }, { py: 'qī', hz: '七', en: 'seven', t: 1 }, { py: 'zhī', hz: '知', en: 'know', t: 1 }, { py: 'shī', hz: '师', en: 'teacher', t: 1 }],
        tip: 'Curled tongue ch.' }
    ],
    finals: [
      { id: 'fb-f1', speak: '去', py: 'qù', segs: [['qù', 4]], hz: '去', en: 'go', tone: 4, trap: 'jqxy-dotdrop',
        choices: [{ py: 'qù', hz: '去', en: 'go', t: 4 }, { py: 'chù', hz: '处', en: 'place', t: 4 }, { py: 'qì', hz: '气', en: 'air', t: 4 }, { py: 'xù', hz: '续', en: 'continue', t: 4 }],
        tip: 'After j/q/x/y, u is ü.' }
    ],
    forge: [
      { id: 'fb-fg1', speak: '七', py: 'qī', segs: [['qī', 1]], hz: '七', en: 'seven', tone: 1, trap: 'forge-q',
        initial: 'q', final: 'i', initOpts: ['q', 'x', 'ch', 'j'], finalOpts: ['i', 'u', 'ai', 'ao'], toneOpts: [1, 2, 3, 4],
        tip: 'q + i + 1st tone = qī.' }
    ],
    street: [
      { id: 'fb-st1', speak: '谢谢', py: 'xièxie', segs: [['xiè', 4], ['xie', 5]], hz: '谢谢', en: 'thank you', tone: 4, trap: 'liar-x',
        choices: [{ py: 'xièxie', hz: '谢谢', en: 'thank you', t: 4 }, { py: 'shèshè', hz: '射射', en: 'curled', t: 4 }, { py: 'qièqie', hz: '切切', en: 'puffy', t: 4 }, { py: 'jièjie', hz: '借借', en: 'smile j', t: 4 }],
        tip: 'Smiling x + neutral second syllable.' }
    ]
  };

  function getPack(lang) {
    const packs = root.PINYIN_PACKS || {};
    if (packs[lang]) return packs[lang];
    if (packs['zh-CN']) return packs['zh-CN'];
    return { lang: 'zh-CN', items: FALLBACK_ITEMS, waves: WAVE_ORDER.map((id, i) => ({ id, num: i + 1, mode: id === 'forge' ? 'forge' : 'choice' })) };
  }

  function seededShuffle(arr, rng) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = rng.int(0, i);
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function collectWeakPool(lang, weaknesses, packOverride) {
    const pack = packOverride || getPack(lang);
    const wMap = weaknesses || {};
    const matches = [];
    for (let wIdx = 0; wIdx < WAVE_ORDER.length; wIdx++) {
      const waveId = WAVE_ORDER[wIdx];
      const pool = (pack.items && pack.items[waveId]) || FALLBACK_ITEMS[waveId] || [];
      for (const item of pool) {
        if (!item) continue;
        const itemW = Number(wMap[item.id] || 0);
        const trapW = item.trap ? Number(wMap[item.trap] || 0) : 0;
        const weight = itemW * 2 + trapW;
        if (weight > 0) matches.push({ item, waveIdx: wIdx, waveId, weight });
      }
    }
    return matches;
  }

  function buildRoundFromItem(S, item, waveIdx, waveId, rng) {
    S.lastItemId = item.id;

    if (waveId === 'forge' && !S.envChoiceOnly) {
      const initOpts = seededShuffle(item.initOpts, rng);
      const finalOpts = seededShuffle(item.finalOpts, rng);
      const toneOpts = item.toneOpts.slice();
      return {
        waveId, waveIdx, mode: 'forge', item,
        initOpts, finalOpts, toneOpts,
        correctInitIdx: initOpts.indexOf(item.initial),
        correctFinalIdx: finalOpts.indexOf(item.final),
        correctToneIdx: toneOpts.indexOf(item.tone),
        selInit: -1, selFinal: -1, selTone: -1,
        choices: [], correctIdx: 0
      };
    }

    // Choice mode (waves 1-4, 6, or env fallback)
    const rawList = item.choices || [
      { py: item.py, hz: item.hz, en: item.en, t: item.tone },
      { py: item.py + '?', hz: '—', en: 'alt 1', t: ((item.tone) % 4) + 1 },
      { py: item.py + '!', hz: '—', en: 'alt 2', t: ((item.tone + 1) % 4) + 1 },
      { py: item.py + '~', hz: '—', en: 'alt 3', t: ((item.tone + 2) % 4) + 1 }
    ];
    const exactMatchIdx = rawList.findIndex((c) => c.py === item.py);
    const correctOrigIdx = exactMatchIdx >= 0 ? exactMatchIdx : 0;
    const rawChoices = rawList.map((c, idx) => ({ ...c, isCorrect: idx === correctOrigIdx }));

    const choices = seededShuffle(rawChoices, rng);
    const correctIdx = choices.findIndex((c) => c.isCorrect);
    return {
      waveId, waveIdx, mode: 'choice', item,
      choices, correctIdx,
      initOpts: [], finalOpts: [], toneOpts: [],
      selInit: -1, selFinal: -1, selTone: -1
    };
  }

  function buildRound(S, waveIdx, rng) {
    if (S.drillMode === 'weak') {
      const active = collectWeakPool(S.lang, S.weaknesses);
      const candidates = active.length ? active : (Array.isArray(S.drillPool) ? S.drillPool : []);
      if (candidates.length) {
        const distinct = candidates.filter((e) => e.item.id !== S.lastItemId);
        const pickFrom = distinct.length ? distinct : candidates;
        const weighted = [];
        for (const entry of pickFrom) {
          const copies = Math.max(1, Math.min(6, 1 + Number(entry.weight || 1)));
          for (let c = 0; c < copies; c++) weighted.push(entry);
        }
        const chosen = weighted[rng.int(0, weighted.length - 1)] || pickFrom[0];
        S.waveIdx = chosen.waveIdx;
        return buildRoundFromItem(S, chosen.item, chosen.waveIdx, chosen.waveId, rng);
      }
    }

    const pack = getPack(S.lang);
    const waveId = WAVE_ORDER[waveIdx % WAVE_ORDER.length];
    const pool = (pack.items && pack.items[waveId]) || FALLBACK_ITEMS[waveId];
    const weaknesses = S.weaknesses || {};

    // Weighted selection: items whose trap or id has higher miss weight resurface more often
    const weighted = [];
    for (const item of pool) {
      const w = 1 + Math.min(4, Number(weaknesses[item.id] || 0) + Number(weaknesses[item.trap] || 0));
      const penalty = S.lastItemId === item.id ? 0 : 1;
      const copies = Math.max(1, penalty ? w : 1);
      for (let c = 0; c < copies; c++) weighted.push(item);
    }
    const item = weighted[rng.int(0, weighted.length - 1)] || pool[0];
    return buildRoundFromItem(S, item, waveIdx, waveId, rng);
  }

  function makeSimpleRng(seedVal) {
    let s = (Number(seedVal) || 1) >>> 0;
    return {
      int(lo, hi) {
        // Mulberry32: well-distributed across all bit positions (avoids LCG low-bit periodicity)
        s = (s + 0x6D2B79F5) >>> 0;
        let z = Math.imul(s ^ (s >>> 15), 1 | s);
        z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z;
        const u = ((z ^ (z >>> 14)) >>> 0) / 4294967296;
        const span = Math.max(1, hi - lo + 1);
        return lo + Math.floor(u * span);
      },
      state() { return s; }
    };
  }

  function nextWaveForProgress(S) {
    if (S.lockedWave >= 0) return S.lockedWave;
    // Campaign advances wave every 2 decoded signals across all 6 waves (12 total)
    return Math.min(WAVE_ORDER.length - 1, Math.floor(S.decoded / S.perWave));
  }

  function advanceRound(S) {
    const rng = makeSimpleRng(S._prng);
    const wIdx = nextWaveForProgress(S);
    S.waveIdx = wIdx;
    S.round = buildRound(S, wIdx, rng);
    S._prng = rng.state();
  }

  window.GAME_RULES = {
    init(seed, t) {
      const lang = (typeof root.__PINYIN_LANG__ === 'string' && root.__PINYIN_LANG__) || 'zh-CN';
      const weaknesses = (root.__PINYIN_WEAKNESS__ && typeof root.__PINYIN_WEAKNESS__ === 'object') ? { ...root.__PINYIN_WEAKNESS__ } : {};
      const wantWeak = root.__PINYIN_DRILL__ === 'weak';
      const drillPool = wantWeak ? collectWeakPool(lang, weaknesses) : [];
      const drillMode = wantWeak && drillPool.length > 0 ? 'weak' : '';
      const lockedWave = drillMode === 'weak' ? -1 : ((typeof root.__PINYIN_WAVE__ === 'number') ? root.__PINYIN_WAVE__ : -1);
      const prngStart = ((seed || 1) ^ (t ? t.int(1, 999999) : 1337)) >>> 0;
      const S = {
        lang,
        lockedWave,
        drillMode,
        drillPool,
        weaknesses,
        envChoiceOnly: false,
        turn: 0,
        attempts: 0,
        misses: 0,
        skips: 0,
        shiftMisses: [],
        maxAttempts: 24,
        decoded: 0,
        goal: (lockedWave >= 0 || drillMode === 'weak') ? 6 : 12,
        perWave: 2,
        integrity: 4,
        integrityMax: 4,
        streak: 0,
        bestStreak: 0,
        score: 0,
        waveIdx: lockedWave >= 0 ? lockedWave : 0,
        lastItemId: null,
        lastAction: null,
        lastOutcome: null,
        lastTip: '',
        lastRevealed: null,
        lastForgeDiff: null,
        events: [],
        waveMastery: [0, 0, 0, 0, 0, 0],
        operatorLine: 'operator.ready',
        _prng: prngStart,
        round: null
      };
      advanceRound(S);
      return S;
    },

    actions(S) {
      if (window.GAME_RULES.status(S) !== 'playing') return [];
      const r = S.round;
      if (r.mode === 'forge') {
        const acts = [];
        for (let i = 0; i < r.initOpts.length; i++) acts.push({ id: `forge-init-${i}`, at: `forge-init-${i}` });
        for (let i = 0; i < r.finalOpts.length; i++) acts.push({ id: `forge-final-${i}`, at: `forge-final-${i}` });
        for (let i = 0; i < r.toneOpts.length; i++) acts.push({ id: `forge-tone-${i}`, at: `forge-tone-${i}` });
        if (r.selInit >= 0 && r.selFinal >= 0 && r.selTone >= 0) {
          acts.push({ id: 'forge-submit', at: 'forge-submit' });
        }
        acts.push({ id: 'pass', at: 'skip-btn', idle: true });
        return acts;
      }
      const choiceActs = r.choices.map((_, idx) => ({ id: `pick-${idx}`, at: `pad-${idx}` }));
      choiceActs.push({ id: 'pass', at: 'skip-btn', idle: true });
      return choiceActs;
    },

    apply(S, a) {
      S.events = [];
      S.lastAction = a.id;
      const r = S.round;
      if (!r) return;

      // Forge slot selection (does not consume a turn)
      if (a.id.startsWith('forge-init-')) {
        r.selInit = Number(a.id.slice('forge-init-'.length));
        S.events.push({ kind: 'slot', slot: 'init', idx: r.selInit });
        return;
      }
      if (a.id.startsWith('forge-final-')) {
        r.selFinal = Number(a.id.slice('forge-final-'.length));
        S.events.push({ kind: 'slot', slot: 'final', idx: r.selFinal });
        return;
      }
      if (a.id.startsWith('forge-tone-')) {
        r.selTone = Number(a.id.slice('forge-tone-'.length));
        S.events.push({ kind: 'slot', slot: 'tone', idx: r.selTone });
        return;
      }

      // Commit an answer (choice pick or forge-submit); ga-kernel owns S.turn
      S.attempts += 1;
      let correct = false;
      let pickedPy = '';
      S.lastForgeDiff = null;

      if (a.id === 'forge-submit') {
        const initOk = r.selInit === r.correctInitIdx;
        const finalOk = r.selFinal === r.correctFinalIdx;
        const toneOk = r.selTone === r.correctToneIdx;
        correct = initOk && finalOk && toneOk;
        S.lastForgeDiff = { initOk, finalOk, toneOk };
        pickedPy = `${r.initOpts[r.selInit] || ''}${r.finalOpts[r.selFinal] || ''} (T${r.toneOpts[r.selTone] || ''})`;
      } else if (a.id === 'pass') {
        correct = false;
        pickedPy = '—';
      } else if (a.id.startsWith('pick-')) {
        const idx = Number(a.id.slice(5));
        correct = idx === r.correctIdx;
        pickedPy = r.choices[idx] ? r.choices[idx].py : '';
      }

      const prevWave = S.waveIdx;
      S.lastTip = r.item.tip;
      S.lastRevealed = {
        id: r.item.id,
        py: r.item.py,
        hz: r.item.hz,
        en: r.item.en,
        tone: r.item.tone,
        trap: r.item.trap,
        pickedPy,
        correct
      };

      if (correct) {
        S.decoded += 1;
        S.streak += 1;
        if (S.streak > S.bestStreak) S.bestStreak = S.streak;
        S.score += 100 + Math.min(50, (S.streak - 1) * 10);
        S.waveMastery[S.waveIdx] = (S.waveMastery[S.waveIdx] || 0) + 1;
        if (S.weaknesses) {
          if (S.weaknesses[r.item.id]) {
            S.weaknesses[r.item.id] = Math.max(0, S.weaknesses[r.item.id] - 1);
            if (S.weaknesses[r.item.id] === 0) delete S.weaknesses[r.item.id];
          }
          if (r.item.trap && S.weaknesses[r.item.trap]) {
            S.weaknesses[r.item.trap] = Math.max(0, S.weaknesses[r.item.trap] - 1);
            if (S.weaknesses[r.item.trap] === 0) delete S.weaknesses[r.item.trap];
          }
        }
        S.lastOutcome = 'hit';
        S.operatorLine = S.streak >= 3 ? 'operator.streak' : 'operator.hit';
        S.events.push({ kind: 'hit', at: a.at || 'desk', tone: r.item.tone, py: r.item.py });
      } else {
        S.integrity = Math.max(0, S.integrity - 1);
        S.streak = 0;
        S.misses = (S.misses || 0) + 1;
        if (a.id === 'pass') S.skips = (S.skips || 0) + 1;
        if (!Array.isArray(S.shiftMisses)) S.shiftMisses = [];
        S.shiftMisses.push({
          id: r.item.id,
          py: r.item.py,
          hz: r.item.hz || '',
          en: r.item.en || '',
          tone: r.item.tone || 0,
          trap: r.item.trap || '',
          pickedPy,
          waveIdx: S.waveIdx,
          skipped: a.id === 'pass'
        });
        S.weaknesses[r.item.id] = (S.weaknesses[r.item.id] || 0) + 1;
        if (r.item.trap) S.weaknesses[r.item.trap] = (S.weaknesses[r.item.trap] || 0) + 1;
        S.lastOutcome = 'miss';
        S.operatorLine = 'operator.miss';
        S.events.push({ kind: 'miss', at: a.at || 'desk', trap: r.item.trap, itemId: r.item.id });
      }

      if (window.GAME_RULES.status(S) === 'playing') {
        advanceRound(S);
        if (S.waveIdx !== prevWave) {
          S.events.push({ kind: 'waveUp', waveIdx: S.waveIdx });
        }
      }
    },

    status(S) {
      if (S.decoded >= S.goal) return 'won';
      if (S.integrity <= 0 || S.attempts >= S.maxAttempts) return 'lost';
      return 'playing';
    },

    phase(S) {
      if (S.waveIdx <= 1) return 'tones';
      if (S.waveIdx <= 3) return 'traps';
      return 'mastery';
    },

    progress(S) {
      return Math.max(0, Math.min(1, S.decoded / Math.max(1, S.goal)));
    },

    pressure(S) {
      return Math.max(0, Math.min(1, 1 - (S.integrity / Math.max(1, S.integrityMax))));
    },

    tags(S, a) {
      const r = S.round;
      if (!r) return [];
      if (a.id.startsWith('pick-')) {
        const idx = Number(a.id.slice(5));
        return [idx === r.correctIdx ? 'K1:follow' : 'K1:violate'];
      }
      if (a.id === 'pass') return ['K1:violate'];
      if (a.id === 'forge-submit') {
        const ok = r.selInit === r.correctInitIdx && r.selFinal === r.correctFinalIdx && r.selTone === r.correctToneIdx;
        return [ok ? 'K1:follow' : 'K1:violate'];
      }
      return [];
    },

    env: {
      observe(S) {
        const r = S.round || {};
        return {
          phase: window.GAME_RULES.phase(S),
          waveIdx: S.waveIdx,
          turn: S.turn,
          decoded: S.decoded,
          goal: S.goal,
          integrity: S.integrity,
          streak: S.streak,
          mode: r.mode || 'choice',
          targetTone: r.item ? r.item.tone : 1,
          correctIdx: r.mode === 'choice' ? r.correctIdx : -1,
          correctInitIdx: r.mode === 'forge' ? r.correctInitIdx : -1,
          correctFinalIdx: r.mode === 'forge' ? r.correctFinalIdx : -1,
          correctToneIdx: r.mode === 'forge' ? r.correctToneIdx : -1,
          selInit: r.selInit ?? -1,
          selFinal: r.selFinal ?? -1,
          selTone: r.selTone ?? -1
        };
      },
      task({ difficulty }) {
        return {
          goal: [6, 10, 12][difficulty - 1] || 10,
          integrity: [4, 3, 3][difficulty - 1] || 3,
          maxTurns: [14, 18, 22][difficulty - 1] || 18
        };
      },
      setup(S, task) {
        const spec = (task && task.spec) ? task.spec : (task || {});
        S.goal = spec.goal || 10;
        S.integrity = spec.integrity || 3;
        S.integrityMax = S.integrity;
        S.maxAttempts = spec.maxTurns || 18;
        S.envChoiceOnly = true;
        S.lockedWave = -1;
        S.drillMode = '';
        S.drillPool = [];
        advanceRound(S);
      },
      verify(S) {
        const outcome = window.GAME_RULES.status(S);
        return { success: outcome === 'won', outcome, score: S.score };
      },
      counterfactual(S) {
        return [
          { ...S, seed: (S.seed ^ 1) >>> 0 },
          { ...S, _prng: (S._prng ^ 0x5a5a5a5a) >>> 0 }
        ];
      }
    }
  };

  function buildItemIndex(pack) {
    const idx = {};
    const groups = (pack && pack.items) || FALLBACK_ITEMS;
    for (const list of Object.values(groups)) {
      if (!Array.isArray(list)) continue;
      for (const item of list) {
        if (item && item.id) idx[item.id] = item;
      }
    }
    return idx;
  }

  function formatItemLabel(item) {
    if (!item) return '';
    const hz = item.hz && item.hz !== '—' ? ` ${item.hz}` : '';
    const en = item.en ? ` (${item.en})` : '';
    return `${item.py}${hz}${en}`;
  }

  function localIsoDate() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  }

  // Resolve a weakness key (item id or trap slug) into a human-readable label.
  window.GAME_RULES.resolveWeakLabel = (key, pack) => {
    const item = buildItemIndex(pack || getPack('zh-CN'))[key];
    return item ? formatItemLabel(item) : key;
  };

  // Summarize queued weaknesses for Weak Traps Drill badges & CTAs.
  window.GAME_RULES.countWeakItems = (weaknesses, pack) => {
    const activePack = pack || getPack('zh-CN');
    const pool = collectWeakPool(activePack.lang || 'zh-CN', weaknesses || {}, activePack);
    const itemIndex = buildItemIndex(activePack);
    let itemCount = 0;
    let trapCount = 0;
    for (const [k, v] of Object.entries(weaknesses || {})) {
      if (Number(v || 0) <= 0) continue;
      if (itemIndex[k]) itemCount += 1;
      else trapCount += 1;
    }
    return { itemCount, trapCount, totalKeys: itemCount + trapCount, matchingItems: pool.length };
  };

  // One Obsidian Markdown block for a practice log. Not part of pure rules: date may be passed in.
  window.GAME_RULES.formatObsidianSummary = (S, pack, opts = {}) => {
    const activePack = pack || getPack(S.lang);
    const date = opts.date || localIsoDate();
    const isThai = (S.lang || activePack.lang) === 'th-TH';
    const langLabel = isThai ? 'Thai' : 'Mandarin';
    const gameTitle = isThai ? 'Thai Signal: Thai' : 'Pinyin Signal: Mandarin';
    const waves = activePack.waves || [];
    const scope = S.drillMode === 'weak'
      ? 'Weak Traps Drill'
      : S.lockedWave >= 0
        ? (() => {
            const wm = waves[S.lockedWave];
            return wm ? `Wave ${wm.num}: ${wm.title}` : `Wave ${S.lockedWave + 1}`;
          })()
        : 'Full 6-Wave Shift';
    const status = window.GAME_RULES.status(S);
    const outcome = status === 'won' ? 'Shift Cleared' : status === 'lost' ? 'Signal Lost' : 'In Progress';
    const attempts = Math.max(0, Number(S.attempts || 0));
    const decoded = Math.max(0, Number(S.decoded || 0));
    const accuracy = attempts > 0 ? Math.round((100 * decoded) / attempts) : 0;
    const waveBreakdown = (S.waveMastery || [])
      .map((count, i) => (count > 0 ? `${(waves[i] && waves[i].short) || `W${i + 1}`} ${count}` : null))
      .filter(Boolean);
    const itemIndex = buildItemIndex(activePack);
    const shiftMisses = Array.isArray(S.shiftMisses) ? S.shiftMisses : [];
    const missLines = shiftMisses.map((m) => {
      const hz = m.hz && m.hz !== '—' ? ` ${m.hz}` : '';
      const en = m.en ? ` (${m.en})` : '';
      const detail = m.skipped ? 'skipped' : (m.pickedPy ? `picked \`${m.pickedPy}\`` : 'missed');
      const trap = m.trap ? ` [\`${m.trap}\`]` : '';
      return `\`${m.py}\`${hz}${en} — ${detail}${trap}`;
    });

    const weakMap = opts.weaknesses || S.weaknesses || {};
    const weakTraps = [];
    const weakItems = [];
    for (const [k, n] of Object.entries(weakMap)) {
      const count = Number(n || 0);
      if (count <= 0) continue;
      if (itemIndex[k]) weakItems.push([k, count, itemIndex[k]]);
      else weakTraps.push([k, count]);
    }
    weakTraps.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
    weakItems.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));

    const lines = [
      `- **${date}** · ${gameTitle} · ${scope} · ${outcome} · ${S.integrity}/${S.integrityMax} signal left`,
      `  - Score **${S.score}** · accuracy **${accuracy}%** (${decoded}/${attempts} attempts) · decoded **${decoded}/${S.goal}** · best streak **${S.bestStreak}**`,
      `  - Waves decoded: ${waveBreakdown.length ? waveBreakdown.join(', ') : 'none'}`,
      missLines.length
        ? `  - Missed this shift: ${missLines.join('; ')}`
        : '  - Missed this shift: none — clean acoustic sweep'
    ];
    if (weakTraps.length) {
      lines.push(`  - Weak traps (all-time): ${weakTraps.slice(0, 6).map(([k, n]) => `\`${k}\` x${n}`).join('; ')}`);
    }
    if (weakItems.length) {
      lines.push(`  - Weak items (all-time): ${weakItems.slice(0, 6).map(([, n, item]) => `${formatItemLabel(item)} x${n}`).join('; ')}`);
    }
    if (!weakTraps.length && !weakItems.length) {
      lines.push('  - Weak queue (all-time): clear');
    }
    if (opts.progress) {
      const p = opts.progress;
      const wm = Array.isArray(p.waveMastery) ? p.waveMastery.map((n, i) => `W${i + 1} ${n}`).join(' / ') : '';
      const shiftsPart = p.shiftsPlayed ? ` · ${p.shiftsPlayed} shifts (${p.shiftsCleared || 0} cleared)` : '';
      lines.push(`  - Lifetime (${langLabel}): ${p.totalDecoded || 0} decoded${shiftsPart} · best streak ${p.bestStreak || 0}${wm ? ` · ${wm}` : ''}`);
    }
    return lines.join('\n');
  };
})(typeof window !== 'undefined' ? window : globalThis);
