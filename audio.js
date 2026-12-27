// Pinyin Signal — Audio Engine (Web Speech zh-CN/th-TH + Web Audio 5-Tone Pitch Synth + Tactile SFX)
(function (root) {
  let ctx = null;
  let muted = false;
  let cueEnabled = true;
  let cachedVoices = [];

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      try { ctx = new AC(); } catch (_) { return null; }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function loadVoices() {
    if (!root.speechSynthesis || typeof root.speechSynthesis.getVoices !== 'function') return [];
    try {
      cachedVoices = root.speechSynthesis.getVoices() || [];
    } catch (_) {
      cachedVoices = [];
    }
    return cachedVoices;
  }

  if (root.speechSynthesis && typeof root.speechSynthesis.addEventListener === 'function') {
    try { root.speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (_) {}
  }

  function pickVoice(lang) {
    const voices = cachedVoices.length ? cachedVoices : loadVoices();
    if (!voices.length) return null;
    const norm = (s) => String(s || '').toLowerCase().replace('_', '-');
    const target = norm(lang);
    const prefix = target.split('-')[0];
    return (
      voices.find((v) => norm(v.lang) === target && /ting|mei|sin|kanya|narisa|google|natural|enhanced/i.test(v.name)) ||
      voices.find((v) => norm(v.lang) === target) ||
      voices.find((v) => norm(v.lang).startsWith(prefix)) ||
      null
    );
  }

  function speak(text, lang, rate) {
    if (muted || !text) return false;
    const synth = root.speechSynthesis;
    if (!synth || typeof synth.speak !== 'function' || typeof root.SpeechSynthesisUtterance !== 'function') {
      return false;
    }
    try {
      if (typeof synth.cancel === 'function') synth.cancel();
      const u = new root.SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'zh-CN';
      u.rate = rate || 1.0;
      u.pitch = 1.0;
      const v = pickVoice(u.lang);
      if (v) u.voice = v;
      synth.speak(u);
      return true;
    } catch (_) {
      return false;
    }
  }

  // Musical pitch-contour cue for Mandarin (1-5) and Thai (1-5)
  function playToneContour(lang, tone, opts) {
    if (muted) return;
    const force = opts && opts.force;
    if (!cueEnabled && !force) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + 0.01;
    const slow = opts && opts.slow;
    const dur = slow ? 0.44 : 0.30;

    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'triangle';

    const isThai = String(lang || '').toLowerCase().startsWith('th');
    const t = Number(tone) || 1;

    if (!isThai) {
      // Mandarin: 1=55 High, 2=35 Rising, 3=214 Low Dip, 4=51 Sharp Fall, 5=Neutral
      if (t === 1) {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.linearRampToValueAtTime(442, now + dur);
      } else if (t === 2) {
        osc.frequency.setValueAtTime(290, now);
        osc.frequency.exponentialRampToValueAtTime(445, now + dur);
      } else if (t === 3) {
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(192, now + dur * 0.55);
        osc.frequency.exponentialRampToValueAtTime(315, now + dur);
      } else if (t === 4) {
        osc.frequency.setValueAtTime(460, now);
        osc.frequency.exponentialRampToValueAtTime(205, now + dur * 0.9);
      } else {
        osc.frequency.setValueAtTime(325, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.14);
      }
    } else {
      // Thai: 1=Mid(33), 2=Low(21), 3=Falling(41), 4=High(45), 5=Rising(214)
      if (t === 1) {
        osc.frequency.setValueAtTime(325, now);
        osc.frequency.linearRampToValueAtTime(318, now + dur);
      } else if (t === 2) {
        osc.frequency.setValueAtTime(248, now);
        osc.frequency.exponentialRampToValueAtTime(202, now + dur);
      } else if (t === 3) {
        osc.frequency.setValueAtTime(385, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + dur * 0.25);
        osc.frequency.exponentialRampToValueAtTime(205, now + dur);
      } else if (t === 4) {
        osc.frequency.setValueAtTime(375, now);
        osc.frequency.exponentialRampToValueAtTime(470, now + dur);
      } else {
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(205, now + dur * 0.42);
        osc.frequency.exponentialRampToValueAtTime(405, now + dur);
      }
    }

    const endT = (!isThai && t === 5) ? now + 0.15 : now + dur;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.03);
    gain.gain.setValueAtTime(0.095, endT - 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, endT);

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(endT + 0.02);
  }

  function playSfx(kind) {
    if (muted) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + 0.005;

    if (kind === 'click') {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(620, now);
      o.frequency.exponentialRampToValueAtTime(320, now + 0.045);
      g.gain.setValueAtTime(0.07, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + 0.055);
    } else if (kind === 'hit') {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'triangle';
        const t0 = now + i * 0.055;
        o.frequency.setValueAtTime(freq, t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.09, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
        o.connect(g); g.connect(c.destination);
        o.start(t0); o.stop(t0 + 0.24);
      });
    } else if (kind === 'miss') {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(195, now);
      o.frequency.exponentialRampToValueAtTime(135, now + 0.22);
      g.gain.setValueAtTime(0.065, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + 0.25);
    } else if (kind === 'wave') {
      [440, 554.37, 659.25, 880].forEach((freq, i) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'triangle';
        const t0 = now + i * 0.07;
        o.frequency.setValueAtTime(freq, t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.11, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
        o.connect(g); g.connect(c.destination);
        o.start(t0); o.stop(t0 + 0.36);
      });
    }
  }

  root.SIGNAL_AUDIO = {
    speak,
    playToneContour,
    playSfx,
    setMuted(v) {
      muted = !!v;
      if (muted && root.speechSynthesis && typeof root.speechSynthesis.cancel === 'function') {
        try { root.speechSynthesis.cancel(); } catch (_) {}
      }
    },
    isMuted() { return muted; },
    setCueEnabled(v) { cueEnabled = !!v; },
    isCueEnabled() { return cueEnabled; }
  };
})(window);
