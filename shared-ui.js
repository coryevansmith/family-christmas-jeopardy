/* Smith Family Game Night Hub — Shared UI, Themes, SF Crest, SFX, Snow, Confetti & D-Pad Navigation */
(function () {
  const IS_TEST_MODE = new URLSearchParams(window.location.search).get("mode") === "test";
  const TEST_PREFIX = IS_TEST_MODE ? "test_" : "";
  const PREFS_KEY = TEST_PREFIX + "smith_xmas_prefs_v1";
  const THEMES = [
    { id: "evergreen", name: "Evergreen & Gold", swatches: ["#0c3123", "#dfc075", "#8f1d28", "#fbf5e6"], confetti: ["#f8e1a2", "#dfc075", "#b82534", "#2ea86b", "#fbf5e6"] },
    { id: "candycane", name: "Candy Cane Red", swatches: ["#5c101a", "#df3246", "#ffffff", "#ffe8a3"], confetti: ["#ff4757", "#ffffff", "#ff99a4", "#ffe8a3", "#b51f30"] },
    { id: "winter", name: "Winter Wonderland", swatches: ["#0d2547", "#3274b5", "#bdd7f0", "#ffffff"], confetti: ["#bfe6ff", "#ffffff", "#7ec0ff", "#d8efff", "#f8e1a2"] },
    { id: "cabin", name: "Cozy Cabin", swatches: ["#311e10", "#c96024", "#f0be6e", "#284a38"], confetti: ["#ffb84d", "#ff7e38", "#ffe099", "#7be0a5", "#fdf2e3"] }
  ];
  const AVATARS = [
    { emoji: "🎅", label: "Santa" },
    { emoji: "🧝", label: "Elf" },
    { emoji: "🦌", label: "Reindeer" },
    { emoji: "⛄", label: "Snowman" },
    { emoji: "🐧", label: "Penguin" },
    { emoji: "🍪", label: "Gingerbread" },
    { emoji: "🐻‍❄️", label: "Polar Bear" },
    { emoji: "🐢", label: "Turtle" }
  ];

  let prefs = { theme: "evergreen", sound: true, snow: true };
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
    if (saved && typeof saved === "object") {
      if (THEMES.some((t) => t.id === saved.theme)) prefs.theme = saved.theme;
      if (typeof saved.sound === "boolean") prefs.sound = saved.sound;
      if (typeof saved.snow === "boolean") prefs.snow = saved.snow;
    }
  } catch (_) {}
  function savePrefs() { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (_) {} }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---- SF Monogram Crest SVG ---- */
  let crestUid = 0;
  function crestSvg(variant = "compact") {
    const id = ++crestUid;
    if (variant === "compact") {
      return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SF Crest">
        <defs><linearGradient id="sfgC_${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0c2"/><stop offset="50%" stop-color="#dfc075"/><stop offset="100%" stop-color="#9c7322"/></linearGradient>
        <radialGradient id="sfdC_${id}" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#1d5940"/><stop offset="100%" stop-color="#072116"/></radialGradient></defs>
        <circle cx="60" cy="60" r="54" fill="none" stroke="#2c7a4e" stroke-width="10"/>
        <circle cx="60" cy="60" r="54" fill="none" stroke="url(#sfgC_${id})" stroke-width="2" stroke-dasharray="6 10"/>
        <circle cx="60" cy="60" r="44" fill="url(#sfdC_${id})" stroke="url(#sfgC_${id})" stroke-width="4"/>
        <circle cx="60" cy="10" r="4" fill="#d93b48"/><circle cx="106" cy="40" r="3.5" fill="#d93b48"/><circle cx="14" cy="40" r="3.5" fill="#d93b48"/>
        <text x="60" y="72" text-anchor="middle" fill="url(#sfgC_${id})" font-family="Georgia, serif" font-weight="900" font-size="40" letter-spacing="2">SF</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Smith Family Christmas 2026 Crest">
      <defs><linearGradient id="sfgF_${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4d1"/><stop offset="48%" stop-color="#dfc075"/><stop offset="100%" stop-color="#9e7620"/></linearGradient>
      <radialGradient id="sfdF_${id}" cx="38%" cy="32%" r="68%"><stop offset="0%" stop-color="#205e45"/><stop offset="100%" stop-color="#072016"/></radialGradient>
      <linearGradient id="sfrF_${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cf3040"/><stop offset="100%" stop-color="#7c131d"/></linearGradient></defs>
      <circle cx="110" cy="104" r="76" fill="none" stroke="#1e613c" stroke-width="18"/>
      <circle cx="110" cy="104" r="76" fill="none" stroke="#318a57" stroke-width="11" stroke-dasharray="10 10"/>
      <circle cx="110" cy="104" r="85" fill="none" stroke="url(#sfgF_${id})" stroke-width="2.5" opacity="0.85"/>
      <circle cx="110" cy="104" r="67" fill="url(#sfdF_${id})" stroke="url(#sfgF_${id})" stroke-width="5"/>
      <circle cx="110" cy="22" r="5" fill="#d93b48" stroke="#fff3cf" stroke-width="1"/>
      <circle cx="184" cy="86" r="5" fill="url(#sfgF_${id})"/><circle cx="36" cy="86" r="5" fill="url(#sfgF_${id})"/>
      <circle cx="174" cy="142" r="4.5" fill="#d93b48"/><circle cx="46" cy="142" r="4.5" fill="#d93b48"/>
      <polygon points="110,48 114,58 125,58 116,64 119,75 110,68 101,75 104,64 95,58 106,58" fill="url(#sfgF_${id})"/>
      <text x="110" y="128" text-anchor="middle" fill="url(#sfgF_${id})" font-family="Georgia, serif" font-weight="900" font-size="64" letter-spacing="4">SF</text>
      <path d="M12,172 L34,160 L186,160 L208,172 L198,198 L178,189 L42,189 L22,198 Z" fill="url(#sfrF_${id})" stroke="url(#sfgF_${id})" stroke-width="2.5"/>
      <text x="110" y="179" text-anchor="middle" fill="#fff4d1" font-family="Georgia, serif" font-weight="700" font-size="10.8" letter-spacing="0.9" textLength="142" lengthAdjust="spacingAndGlyphs">SMITH FAMILY • 2026</text>
    </svg>`;
  }

  /* ---- Web Audio SFX (Game-Show Engine, zero external files) ---- */
  const Sound = (() => {
    let ctx = null, master = null, comp = null, noiseBuf = null, thinkTimer = null;

    function ac() {
      if (!prefs.sound) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-16, ctx.currentTime);
        comp.knee.setValueAtTime(18, ctx.currentTime);
        comp.ratio.setValueAtTime(6, ctx.currentTime);
        comp.attack.setValueAtTime(0.004, ctx.currentTime);
        comp.release.setValueAtTime(0.18, ctx.currentTime);
        master = ctx.createGain();
        master.gain.setValueAtTime(0.85, ctx.currentTime);
        comp.connect(master);
        master.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function out() { return comp || (ac() && comp); }

    function getNoiseBuffer(a) {
      if (noiseBuf && noiseBuf.sampleRate === a.sampleRate) return noiseBuf;
      const len = Math.floor(a.sampleRate * 1.2);
      const buf = a.createBuffer(1, len, a.sampleRate);
      const data = buf.getChannelData(0);
      // Soft pink-ish blend for warmer applause & wood ticks
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + w * 0.48) * 1.35));
      }
      noiseBuf = buf;
      return buf;
    }

    function tone(freq, dur, type = "sine", delay = 0, gainVal = 0.14, freqEnd = null, filterHz = null) {
      const a = ac(); if (!a) return;
      const now = a.currentTime + delay;
      const osc = a.createOscillator();
      const g = a.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), now);
      if (freqEnd !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + dur);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.012, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      if (filterHz) {
        const f = a.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.setValueAtTime(filterHz, now);
        osc.connect(f); f.connect(g);
      } else {
        osc.connect(g);
      }
      g.connect(out());
      osc.start(now);
      osc.stop(now + dur + 0.03);
    }

    function noise(dur, delay = 0, gainVal = 0.12, filterType = "bandpass", freq = 1200, q = 1.2, freqEnd = null) {
      const a = ac(); if (!a) return;
      const now = a.currentTime + delay;
      const src = a.createBufferSource();
      src.buffer = getNoiseBuffer(a);
      const f = a.createBiquadFilter();
      f.type = filterType;
      f.frequency.setValueAtTime(freq, now);
      if (freqEnd !== null) f.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), now + dur);
      f.Q.setValueAtTime(q, now);
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.015, dur * 0.2));
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(f); f.connect(g); g.connect(out());
      src.start(now, Math.random() * 0.25);
      src.stop(now + dur + 0.04);
    }

    function bell(freq, dur = 0.45, delay = 0, gainVal = 0.13) {
      // Shimmering glockenspiel / game-show bell (fundamental + harmonic overtones)
      tone(freq, dur, "sine", delay, gainVal);
      tone(freq * 2.0, dur * 0.6, "triangle", delay, gainVal * 0.36);
      tone(freq * 3.01, dur * 0.32, "sine", delay, gainVal * 0.18);
    }

    // Safely unlock AudioContext on first TV remote key, click, or touch
    let unlocked = false;
    function autoUnlock() {
      if (unlocked) return;
      unlocked = true;
      if (prefs.sound) ac();
    }
    ["pointerdown", "keydown", "click", "touchstart"].forEach((evt) => {
      document.addEventListener(evt, autoUnlock, { once: true, passive: true, capture: true });
    });

    return {
      unlock() { ac(); },
      isEnabled() { return prefs.sound; },
      setEnabled(val) {
        prefs.sound = !!val;
        savePrefs();
        if (!prefs.sound) this.stopThinkTick();
        return prefs.sound;
      },
      toggle() {
        prefs.sound = !prefs.sound;
        savePrefs();
        if (!prefs.sound) this.stopThinkTick();
        else this.chime();
        return prefs.sound;
      },

      // --- Subtle Android TV D-pad UI cues ---
      navTick() {
        tone(760, 0.032, "triangle", 0, 0.045, 520);
        noise(0.018, 0, 0.025, "highpass", 2400, 1.0);
      },
      confirm() {
        tone(587.33, 0.065, "triangle", 0, 0.085);
        bell(880, 0.16, 0.045, 0.075);
      },
      back() {
        tone(392, 0.075, "triangle", 0, 0.065, 261.63);
      },

      // --- Shared / General Shimmer & Crowd Applause ---
      chime() {
        bell(523.25, 0.32, 0, 0.11);
        bell(659.25, 0.34, 0.07, 0.11);
        bell(783.99, 0.42, 0.14, 0.12);
      },
      applause(dur = 1.05, delay = 0.12) {
        const a = ac(); if (!a) return;
        for (let i = 0; i < 6; i++) {
          const offset = delay + i * (dur * 0.09);
          noise(dur * 0.52, offset, 0.045 + Math.random() * 0.02, "bandpass", 1300 + i * 160, 0.9, 900 + i * 90);
        }
        noise(dur * 0.85, delay, 0.038, "highpass", 2600, 0.7);
      },

      // --- Jeopardy Cues ---
      tileOpen() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(f, 0.28 + i * 0.04, i * 0.042, 0.09));
      },
      buzz() {
        // Crisp game-show buzzer lock-in ping
        noise(0.015, 0, 0.06, "highpass", 2200, 1.0);
        tone(880, 0.12, "triangle", 0, 0.15);
        bell(1318.5, 0.28, 0.02, 0.11);
        tone(1760, 0.18, "sine", 0.03, 0.06);
      },
      dailyDouble() {
        // Iconic-feeling multi-tone Daily Double pew-pew / brass fanfare
        tone(1320, 0.11, "sawtooth", 0, 0.11, 340, 2600);
        tone(1560, 0.11, "sawtooth", 0.11, 0.11, 390, 2600);
        tone(1760, 0.13, "sawtooth", 0.22, 0.12, 440, 2800);
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          tone(f, 0.42, "sawtooth", 0.34, 0.075, null, 1800);
          bell(f * 2, 0.48, 0.34 + i * 0.025, 0.07);
        });
      },
      correct() {
        // Bright harmonic C-major-add9 ding-chord
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(f, 0.36 + i * 0.04, i * 0.055, 0.11));
        bell(1174.66, 0.45, 0.21, 0.065);
      },
      wrong() {
        // Classic low TV game-show wrong tone
        tone(185, 0.26, "sawtooth", 0, 0.12, 165, 920);
        tone(185 * 1.01, 0.26, "square", 0, 0.05, 164, 800);
        tone(138, 0.38, "sawtooth", 0.18, 0.13, 112, 760);
      },
      tick() {
        // Gentle Final Jeopardy countdown tick
        tone(1046.5, 0.045, "sine", 0, 0.07);
        noise(0.014, 0, 0.03, "highpass", 3200, 1.5);
      },
      startThinkTick(intervalMs = 1000) {
        this.stopThinkTick();
        let step = 0;
        const beat = () => {
          if (!prefs.sound) return;
          const f = step % 2 === 0 ? 987.77 : 783.99;
          tone(f, 0.055, "sine", 0, 0.055);
          noise(0.012, 0, 0.02, "highpass", 3000, 1.5);
          step++;
        };
        beat();
        thinkTimer = setInterval(beat, intervalMs);
      },
      stopThinkTick() {
        if (thinkTimer) { clearInterval(thinkTimer); thinkTimer = null; }
      },

      // --- Family Feud Cues ---
      feudReveal() {
        // Punchy double-ding "Survey Says!" answer flip reveal
        bell(783.99, 0.24, 0, 0.15);
        bell(1046.5, 0.38, 0.075, 0.16);
        noise(0.03, 0, 0.05, "bandpass", 1800, 1.6);
      },
      feudStrike() {
        // Big crunchy layered X-Strike game-show buzzer
        const d = 0.56;
        tone(128, d, "sawtooth", 0, 0.17, 120, 1100);
        tone(134, d, "sawtooth", 0, 0.14, 125, 1100);
        tone(192, d * 0.95, "square", 0, 0.07, 184, 900);
        noise(d * 0.9, 0, 0.15, "bandpass", 520, 0.85, 340);
      },
      feudWin() {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          bell(f, i === 4 ? 0.65 : 0.26, i * 0.085, 0.13);
        });
        this.applause(1.1, 0.22);
      },

      // --- Wheel of Fortune Cues ---
      peg() {
        // Realistic woody wheel peg click (short filtered noise + woody triangle pop)
        const pitch = 620 + Math.random() * 140;
        tone(pitch, 0.028, "triangle", 0, 0.09, pitch * 0.42);
        noise(0.02, 0, 0.11, "bandpass", 2100 + Math.random() * 450, 2.8);
      },
      wheelLetter() {
        // Sparkling letter-found chime
        bell(880, 0.28, 0, 0.12);
        bell(1174.66, 0.34, 0.06, 0.11);
        bell(1567.98, 0.42, 0.12, 0.095);
      },
      bankrupt() {
        // Harsh descending slide whistle / trombone droop
        tone(540, 0.82, "sawtooth", 0, 0.12, 82, 1300);
        tone(270, 0.84, "triangle", 0.02, 0.11, 56);
        noise(0.42, 0.12, 0.06, "bandpass", 900, 1.2, 220);
      },
      loseTurn() {
        // Comedic hollow "Lose a Turn" bonk
        tone(340, 0.14, "triangle", 0, 0.16, 150);
        tone(230, 0.24, "triangle", 0.12, 0.14, 110);
        noise(0.04, 0, 0.06, "lowpass", 650, 1.0);
      },
      wheelSolve() {
        const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5];
        notes.forEach((f, i) => {
          const d = i * 0.095;
          bell(f, i === notes.length - 1 ? 0.72 : 0.25, d, 0.12);
          tone(f * 0.5, i === notes.length - 1 ? 0.65 : 0.2, "triangle", d, 0.065);
        });
        this.applause(1.25, 0.3);
      },

      // --- Bingo Cues ---
      bingoDraw() {
        // Warm sleigh-bell / glockenspiel draw chime
        noise(0.09, 0, 0.045, "highpass", 4600, 1.2);
        bell(1046.5, 0.36, 0, 0.11);
        bell(1318.5, 0.44, 0.075, 0.1);
        noise(0.11, 0.08, 0.035, "highpass", 5200, 1.4);
      },
      bingoWin() {
        // Joyful BINGO arpeggio + crowd cheer burst
        [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
          bell(f, i === 5 ? 0.78 : 0.26, i * 0.08, 0.12);
        });
        this.applause(1.35, 0.22);
      },

      // --- Draw & Guess Cues ---
      drawPop() {
        tone(540 + Math.random() * 120, 0.045, "sine", 0, 0.06, 860);
      },
      drawGuess() {
        bell(659.25, 0.22, 0, 0.12);
        bell(880, 0.26, 0.07, 0.13);
        bell(1174.66, 0.4, 0.14, 0.13);
      },
      drawEnd() {
        [587.33, 739.99, 880, 1174.66].forEach((f, i) => bell(f, i === 3 ? 0.65 : 0.24, i * 0.1, 0.12));
        this.applause(0.95, 0.22);
      },

      // --- Universal Celebration Fanfare ---
      win() {
        const seq = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
        seq.forEach((f, i) => {
          const d = i * 0.11;
          bell(f, i === 5 ? 0.7 : 0.2, d, 0.13);
          tone(f * 0.5, i === 5 ? 0.62 : 0.18, "sawtooth", d, 0.055, null, 1500);
        });
        this.applause(1.2, 0.28);
      }
    };
  })();

  /* ---- Toast ---- */
  let toastTimer = null, toastEl = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast hidden";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
  }

  /* ---- Snow & Confetti ---- */
  let snowCanvas, snowCtx, confCanvas, confCtx, snowflakes = [], confParticles = [], confRaf = null;
  function initAtmosphere() {
    snowCanvas = document.getElementById("snow-canvas");
    if (!snowCanvas) { snowCanvas = document.createElement("canvas"); snowCanvas.id = "snow-canvas"; document.body.prepend(snowCanvas); }
    confCanvas = document.getElementById("confetti-canvas");
    if (!confCanvas) { confCanvas = document.createElement("canvas"); confCanvas.id = "confetti-canvas"; document.body.appendChild(confCanvas); }
    snowCtx = snowCanvas.getContext("2d"); confCtx = confCanvas.getContext("2d");
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth, h = window.innerHeight;
      snowCanvas.width = confCanvas.width = Math.round(w * dpr);
      snowCanvas.height = confCanvas.height = Math.round(h * dpr);
      snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      confCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener("resize", resize);
    resize();
    snowflakes = Array.from({ length: 58 }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 2.6 + 1.1, s: Math.random() * 0.85 + 0.35, d: Math.random() * 0.5 - 0.25, a: Math.random() * 0.5 + 0.22
    }));
    (function loop() {
      const w = window.innerWidth, h = window.innerHeight;
      snowCtx.clearRect(0, 0, w, h);
      if (prefs.snow) {
        for (const f of snowflakes) {
          f.y += f.s; f.x += f.d + Math.sin(f.y * 0.015) * 0.3;
          if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
          if (f.x > w + 6) f.x = -6; if (f.x < -6) f.x = w + 6;
          snowCtx.beginPath(); snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          snowCtx.fillStyle = `rgba(251,245,230,${f.a})`; snowCtx.fill();
        }
      }
      requestAnimationFrame(loop);
    })();
  }


  function launchConfetti(count = 130, goldOnly = false) {
    if (!confCtx) return;
    const tObj = THEMES.find((t) => t.id === prefs.theme) || THEMES[0];
    const colors = goldOnly ? ["#fff4c2", "#f8e1a2", "#dfc075", "#c89b32", "#ffffff"] : tObj.confetti;
    for (let i = 0; i < count; i++) {
      confParticles.push({
        x: innerWidth * (0.15 + Math.random() * 0.7), y: -15 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 7.5, vy: Math.random() * 3.8 + 2.2,
        sz: Math.random() * 8 + 5, c: colors[i % colors.length], rot: Math.random() * 360, vr: (Math.random() - 0.5) * 12, life: 220 + Math.random() * 80
      });
    }
    if (!confRaf) (function step() {
      const w = window.innerWidth, h = window.innerHeight;
      confCtx.clearRect(0, 0, w, h);
      confParticles = confParticles.filter((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.rot += p.vr; p.life -= 1;
        confCtx.save(); confCtx.translate(p.x, p.y); confCtx.rotate(p.rot * Math.PI / 180);
        confCtx.fillStyle = p.c; confCtx.fillRect(-p.sz / 2, -p.sz / 2, p.sz, p.sz * 0.6); confCtx.restore();
        return p.life > 0 && p.y < h + 40;
      });
      confRaf = confParticles.length ? requestAnimationFrame(step) : null;
    })();
  }

  /* ---- Theme Modal ---- */
  function applyTheme(id, persist = true) {
    if (!THEMES.some((t) => t.id === id)) id = "evergreen";
    prefs.theme = id;
    document.documentElement.setAttribute("data-theme", id);
    if (persist) savePrefs();
    renderThemeModalGrid();
  }
  function renderThemeModalGrid() {
    const g = document.getElementById("sf-theme-grid");
    if (!g) return;
    g.innerHTML = THEMES.map((t) => `<button class="theme-card ${t.id === prefs.theme ? "active" : ""}" type="button" data-sf-theme="${t.id}">
      <div class="theme-swatches">${t.swatches.map((c) => `<span class="theme-swatch" style="background:${c};"></span>`).join("")}</div>
      <span>${t.name}${t.id === prefs.theme ? " ✓" : ""}</span>
    </button>`).join("");
    g.querySelectorAll("[data-sf-theme]").forEach((b) => b.addEventListener("click", () => {
      Sound.unlock(); Sound.chime(); applyTheme(b.dataset.sfTheme, true);
      toast(`Theme: ${THEMES.find((x) => x.id === prefs.theme).name}`);
    }));
  }
  function ensureThemeModal() {
    if (document.getElementById("sf-theme-modal")) return;
    const m = document.createElement("div");
    m.id = "sf-theme-modal";
    m.className = "modal-backdrop hidden";
    m.innerHTML = `<div class="modal-card compact" style="text-align:center;">
      <h2 style="font-family:var(--font-display); color:var(--accent-bright); margin:0 0 6px; font-size:1.65rem;">Holiday Theme</h2>
      <p style="margin:0 0 8px; color:var(--text-muted); font-size:0.92rem;">Synced across every Smith Family Game Night screen.</p>
      <div id="sf-theme-grid" class="theme-grid"></div>
      <button id="sf-theme-close" class="btn btn-gold" type="button">Done</button>
    </div>`;
    document.body.appendChild(m);
    m.querySelector("#sf-theme-close").addEventListener("click", () => closeModal(m));
    renderThemeModalGrid();
  }
  function openThemeModal() {
    ensureThemeModal();
    lastFocused = currentFocus;
    const m = document.getElementById("sf-theme-modal");
    m.classList.remove("hidden");
    renderThemeModalGrid();
    setTimeout(() => setFocus(m.querySelector(".theme-card.active") || m.querySelector("#sf-theme-close")), 40);
  }

  /* ---- Unified TV Settings Drawer ---- */
  let drawerCfg = { title: "Game Menu", subtitle: "Living-room TV & game settings", items: [] };
  let drawerEl = null;
  function getThemeName() {
    const t = THEMES.find((x) => x.id === prefs.theme);
    return t ? t.name : "Evergreen & Gold";
  }
  function iconHtml(name) {
    return (window.SFIcons && window.SFIcons.get) ? window.SFIcons.get(name) : "";
  }
  function renderSettingsDrawer() {
    if (!drawerEl) return;
    const body = drawerEl.querySelector("#sf-drawer-body");
    if (!body) return;
    const rows = [];
    rows.push(`<button type="button" class="drawer-row" data-sf-drawer-action="theme">
      <span class="drawer-row-label">${iconHtml("theme")}<span>Holiday Theme</span></span>
      <span class="drawer-pill">${escapeHtml(getThemeName())}</span>
    </button>`);
    rows.push(`<button type="button" class="drawer-row" data-sf-drawer-action="sound">
      <span class="drawer-row-label">${iconHtml(prefs.sound ? "sound" : "soundOff")}<span>Sound Effects</span></span>
      <span class="drawer-pill">${prefs.sound ? "On" : "Muted"}</span>
    </button>`);
    if (drawerCfg.items && drawerCfg.items.length) {
      rows.push('<div class="drawer-divider" aria-hidden="true"></div>');
      drawerCfg.items.forEach((item, idx) => {
        if (item.divider) { rows.push('<div class="drawer-divider" aria-hidden="true"></div>'); return; }
        const val = typeof item.getValue === "function" ? item.getValue() : (item.value || "");
        const cls = "drawer-row" + (item.tone ? " " + item.tone : "");
        const ico = item.icon ? iconHtml(item.icon) : "";
        rows.push(`<button type="button" class="${cls}" data-sf-drawer-item="${idx}">
          <span class="drawer-row-label">${ico}<span>${escapeHtml(item.label)}</span></span>
          ${val ? `<span class="drawer-pill">${escapeHtml(val)}</span>` : ""}
        </button>`);
      });
    }
    body.innerHTML = rows.join("");
    body.querySelector('[data-sf-drawer-action="theme"]').addEventListener("click", () => {
      const idx = THEMES.findIndex((t) => t.id === prefs.theme);
      const next = THEMES[(idx + 1) % THEMES.length];
      Sound.unlock(); Sound.chime(); applyTheme(next.id, true);
      toast(`Theme: ${next.name}`);
      renderSettingsDrawer();
      setFocus(body.querySelector('[data-sf-drawer-action="theme"]'));
    });
    body.querySelector('[data-sf-drawer-action="sound"]').addEventListener("click", () => {
      Sound.toggle(); syncSoundButtons(); renderSettingsDrawer();
      setFocus(body.querySelector('[data-sf-drawer-action="sound"]'));
    });
    body.querySelectorAll("[data-sf-drawer-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-sf-drawer-item"));
        const item = drawerCfg.items[idx];
        if (!item) return;
        Sound.unlock();
        if (item.closeOnClick) closeSettingsDrawer();
        if (typeof item.onClick === "function") item.onClick();
        if (!item.closeOnClick) {
          renderSettingsDrawer();
          const again = body.querySelector(`[data-sf-drawer-item="${idx}"]`);
          if (again) setFocus(again);
        }
      });
    });
  }
  function ensureSettingsDrawer() {
    if (drawerEl) return drawerEl;
    drawerEl = document.createElement("div");
    drawerEl.id = "sf-settings-drawer";
    drawerEl.className = "tv-drawer-backdrop hidden";
    drawerEl.innerHTML = `<div class="tv-drawer" role="dialog" aria-modal="true" aria-label="Game Menu">
      <div class="tv-drawer-head">
        <h2 id="sf-drawer-title">Game Menu</h2>
        <button id="sf-drawer-close" class="btn btn-outline btn-sm" type="button">Close</button>
      </div>
      <p id="sf-drawer-sub" class="tv-drawer-sub"></p>
      <div id="sf-drawer-body" style="display:flex; flex-direction:column; gap:10px;"></div>
    </div>`;
    document.body.appendChild(drawerEl);
    drawerEl.addEventListener("click", (e) => { if (e.target === drawerEl) closeSettingsDrawer(); });
    drawerEl.querySelector("#sf-drawer-close").addEventListener("click", closeSettingsDrawer);
    return drawerEl;
  }
  function createSettingsDrawer(opts = {}) {
    drawerCfg = {
      title: opts.title || "Game Menu",
      subtitle: opts.subtitle || "Secondary TV & game settings",
      items: Array.isArray(opts.items) ? opts.items : []
    };
    const d = ensureSettingsDrawer();
    d.querySelector("#sf-drawer-title").textContent = drawerCfg.title;
    d.querySelector("#sf-drawer-sub").textContent = drawerCfg.subtitle;
    renderSettingsDrawer();
    document.querySelectorAll("[data-sf-menu-open]").forEach((btn) => {
      if (btn.dataset.sfMenuBound) return;
      btn.dataset.sfMenuBound = "1";
      btn.addEventListener("click", openSettingsDrawer);
    });
  }
  function openSettingsDrawer() {
    const d = ensureSettingsDrawer();
    lastFocused = currentFocus;
    renderSettingsDrawer();
    d.classList.remove("hidden");
    setTimeout(() => setFocus(d.querySelector(".drawer-row") || d.querySelector("#sf-drawer-close")), 30);
  }
  function closeSettingsDrawer() {
    if (!drawerEl || drawerEl.classList.contains("hidden")) return;
    drawerEl.classList.add("hidden");
    if (lastFocused && isVis(lastFocused)) setFocus(lastFocused);
  }

  /* ---- Subtle TV Remote Legend ---- */
  function mountTvLegend(hostEl, rightNote = "") {
    const target = hostEl || document.getElementById("host-view");
    if (!target || target.querySelector(".tv-legend")) return;
    const footer = document.createElement("footer");
    footer.className = "tv-legend";
    footer.setAttribute("aria-hidden", "true");
    footer.innerHTML = `<div><span class="tv-keycap">▲▼◄►</span>Move<span style="margin:0 8px; opacity:0.35;">·</span><span class="tv-keycap">OK</span>Select<span style="margin:0 8px; opacity:0.35;">·</span><span class="tv-keycap">BACK</span>Menu / Hub</div>${rightNote ? `<div style="opacity:0.82;">${escapeHtml(rightNote)}</div>` : ""}`;
    target.appendChild(footer);
  }

  /* ---- Edge-Based Overlap-First Spatial D-Pad Navigation Engine ---- */
  let currentFocus = null, lastFocused = null, onBackHandler = null;
  function isVis(el) {
    if (!el || el.disabled) return false;
    if (typeof el.checkVisibility === "function") {
      if (!el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
    } else if (el.offsetParent === null) {
      return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function topModal() {
    const overlays = Array.from(document.querySelectorAll(".modal-backdrop:not(.hidden), .tv-drawer-backdrop:not(.hidden)"));
    return overlays.length ? overlays[overlays.length - 1] : null;
  }
  function getFocusables(scope) {
    if (!scope) return [];
    return Array.from(scope.querySelectorAll("a[href], button:not([disabled]), input:not([type='hidden']):not([disabled]), select:not([disabled])")).filter(isVis);
  }
  function setFocus(el) {
    if (currentFocus && currentFocus !== el) currentFocus.classList.remove("tv-focus");
    if (!el || !isVis(el)) { currentFocus = null; return; }
    currentFocus = el;
    el.classList.add("tv-focus");
    try { el.focus({ preventScroll: true }); } catch (_) { try { el.focus(); } catch (_) {} }
    try {
      if (el.closest("header, .tv-header")) { window.scrollTo({ top: 0, left: 0, behavior: "smooth" }); }
      else { el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }); }
    } catch (_) {}
  }
  const modalCloseHandlers = new Map();
  function registerModalClose(modalOrId, fn) {
    const id = typeof modalOrId === "string" ? modalOrId : (modalOrId && modalOrId.id);
    if (!id || typeof fn !== "function") return;
    modalCloseHandlers.set(id, fn);
  }
  function closeModal(modal) {
    if (!modal) return;
    modal.classList.add("hidden");
    if (lastFocused && isVis(lastFocused)) setFocus(lastFocused);
  }
  function dismissModal(modal) {
    if (!modal) return;
    if (modal === drawerEl) { closeSettingsDrawer(); return; }
    const handler = modal.id ? modalCloseHandlers.get(modal.id) : null;
    if (handler) {
      handler(modal);
      return;
    }
    closeModal(modal);
  }
  function moveSpatial(dir, list) {
    if (!list.length) return null;
    const from = (currentFocus && list.includes(currentFocus)) ? currentFocus : list[0];
    const fr = from.getBoundingClientRect();
    const fx = fr.left + fr.width / 2, fy = fr.top + fr.height / 2;
    const tol = 4;
    let bestAligned = null, bestAlignedGap = Infinity, bestAlignedCross = Infinity;
    let bestFallback = null, bestFallbackScore = Infinity;

    for (const el of list) {
      if (el === from) continue;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let gap = -1, overlaps = false, cross = 0;

      if (dir === "ArrowRight") {
        if (r.left < fr.right - tol) continue;
        gap = Math.max(0, r.left - fr.right);
        overlaps = r.bottom > fr.top + tol && r.top < fr.bottom - tol;
        cross = Math.abs(cy - fy);
      } else if (dir === "ArrowLeft") {
        if (r.right > fr.left + tol) continue;
        gap = Math.max(0, fr.left - r.right);
        overlaps = r.bottom > fr.top + tol && r.top < fr.bottom - tol;
        cross = Math.abs(cy - fy);
      } else if (dir === "ArrowDown") {
        if (r.top < fr.bottom - tol) continue;
        gap = Math.max(0, r.top - fr.bottom);
        overlaps = r.right > fr.left + tol && r.left < fr.right - tol;
        cross = Math.abs(cx - fx);
      } else if (dir === "ArrowUp") {
        if (r.bottom > fr.top + tol) continue;
        gap = Math.max(0, fr.top - r.bottom);
        overlaps = r.right > fr.left + tol && r.left < fr.right - tol;
        cross = Math.abs(cx - fx);
      }

      if (overlaps) {
        if (gap < bestAlignedGap - 2 || (Math.abs(gap - bestAlignedGap) <= 2 && cross < bestAlignedCross)) {
          bestAligned = el; bestAlignedGap = gap; bestAlignedCross = cross;
        }
      } else {
        const s = gap + cross * 2.2;
        if (s < bestFallbackScore) { bestFallbackScore = s; bestFallback = el; }
      }
    }
    return bestAligned || bestFallback;
  }
  function initDpad(opts = {}) {
    if (opts.onBack) onBackHandler = opts.onBack;
    document.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const key = e.key;
      const target = (typeof e.composedPath === "function" && e.composedPath()[0]) || e.target;
      const tag = (target && target.tagName || "").toUpperCase();
      const typing = tag === "TEXTAREA" || (tag === "INPUT" && ["text", "number", "search", "email", "tel"].includes(target.type));

      if (key === "Escape" || (key === "Backspace" && !typing)) {
        if (typing && target.blur) target.blur();
        const m = topModal();
        if (m) { e.preventDefault(); Sound.back(); dismissModal(m); return; }
        if (onBackHandler) { e.preventDefault(); onBackHandler(); return; }
      }
      if (typing && (key === "ArrowLeft" || key === "ArrowRight")) return;
      if (tag === "SELECT" && (key === "ArrowUp" || key === "ArrowDown")) return;
      if (key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight") {
        const scope = topModal() || document.body;
        const list = getFocusables(scope);
        if (!list.length) return;
        if (!currentFocus || !list.includes(currentFocus)) {
          e.preventDefault(); setFocus(list[0]); return;
        }
        const n = moveSpatial(key, list);
        if (n) {
          e.preventDefault(); setFocus(n); Sound.navTick();
        }
      }
      if (((key === "OK") || (key === "Enter" && document.activeElement !== currentFocus)) && currentFocus && (currentFocus.tagName === "BUTTON" || currentFocus.tagName === "A")) {
        e.preventDefault(); Sound.confirm(); currentFocus.click();
      }
    });
    document.addEventListener("focusin", (e) => {
      if (e.target && ["BUTTON", "A", "INPUT", "SELECT"].includes(e.target.tagName)) {
        if (currentFocus && currentFocus !== e.target) currentFocus.classList.remove("tv-focus");
        currentFocus = e.target; e.target.classList.add("tv-focus");
      }
    });
    new MutationObserver(() => document.body.classList.toggle("modal-open", !!topModal())).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  /* ---- Wire common header controls ---- */
  function syncSoundButtons() {
    document.querySelectorAll("[data-sf-sound]").forEach((b) => {
      const ico = iconHtml(prefs.sound ? "sound" : "soundOff");
      b.innerHTML = `${ico}<span>${prefs.sound ? "Sound" : "Muted"}</span>`;
      b.classList.toggle("active", prefs.sound);
    });
  }
  function testHref(url) {
    if (!IS_TEST_MODE || !url || /^([a-z][a-z\d+.-]*:|\/\/|#)/i.test(url)) return url;
    if (/[?&]mode=test(?:&|$)/i.test(url)) return url;
    return url + (url.includes("?") ? "&mode=test" : "?mode=test");
  }
  function applyTestModeChrome() {
    if (!IS_TEST_MODE) return;
    document.documentElement.classList.add("test-mode");
    if (document.body) document.body.classList.add("test-mode");
    document.querySelectorAll('a[href]').forEach((a) => {
      if (a.dataset.sfLiveLink === "1") return;
      const href = a.getAttribute("href") || "";
      if (/^[a-z0-9_-]+\.html(\?.*)?$/i.test(href)) {
        a.setAttribute("href", testHref(href));
      }
    });
    const brand = document.querySelector(".tv-brand, .corner-crest");
    if (brand && !brand.querySelector(".test-mode-badge")) {
      const badge = document.createElement("span");
      badge.className = "test-mode-badge";
      badge.textContent = "TEST MODE";
      badge.title = "Non-spoiler practice data · Isolated room & scores";
      brand.appendChild(badge);
    }
    document.querySelectorAll(".phone-topbar .phone-id-group").forEach((grp) => {
      if (!grp.querySelector(".test-mode-badge")) {
        const badge = document.createElement("span");
        badge.className = "test-mode-badge sm";
        badge.textContent = "TEST";
        grp.appendChild(badge);
      }
    });
  }
  function wireSharedControls() {
    document.querySelectorAll("[data-sf-crest]").forEach((el) => { el.innerHTML = crestSvg(el.dataset.sfCrest || "compact"); });
    document.querySelectorAll("[data-sf-theme-open]").forEach((b) => b.addEventListener("click", openThemeModal));
    document.querySelectorAll("[data-sf-sound]").forEach((b) => b.addEventListener("click", () => {
      Sound.toggle(); syncSoundButtons(); renderSettingsDrawer();
    }));
    document.querySelectorAll("[data-sf-menu-open]").forEach((b) => {
      b.dataset.sfMenuBound = "1";
      b.addEventListener("click", openSettingsDrawer);
    });
    syncSoundButtons();
    applyTestModeChrome();
  }

  /* ---- Shared Game Night Roster (localStorage: sf_game_night_roster_v1) ---- */
  const ROSTER_KEY = TEST_PREFIX + "sf_game_night_roster_v1";
  const ROSTER_COLORS = ["#2ea86b", "#c72c3a", "#d9a441", "#3a7bd5", "#8e44ad", "#e67e22"];
  const DEFAULT_ROSTER = {
    mode: "teams",
    entries: [
      { id: "t1", name: "Team Elves", avatar: "🧝", color: "#2ea86b", nightScore: 0 },
      { id: "t2", name: "Team Reindeer", avatar: "🦌", color: "#c72c3a", nightScore: 0 }
    ],
    phonePlayers: []
  };
  function autoPickTeamId(r) {
    if (!r.entries || !r.entries.length) return null;
    const counts = {};
    r.entries.forEach((e) => { counts[e.id] = 0; });
    (r.phonePlayers || []).forEach((pp) => {
      if (pp.teamId && counts[pp.teamId] !== undefined) counts[pp.teamId] += 1;
    });
    let bestId = r.entries[0].id;
    let bestCount = counts[bestId];
    r.entries.forEach((e) => {
      if (counts[e.id] < bestCount) { bestId = e.id; bestCount = counts[e.id]; }
    });
    return bestId;
  }
  const Roster = {
    load() {
      try {
        const raw = JSON.parse(localStorage.getItem(ROSTER_KEY) || "null");
        if (raw && (raw.mode === "teams" || raw.mode === "players") && Array.isArray(raw.entries) && raw.entries.length) {
          if (!Array.isArray(raw.phonePlayers)) raw.phonePlayers = [];
          return raw;
        }
      } catch (_) {}
      return { mode: DEFAULT_ROSTER.mode, entries: DEFAULT_ROSTER.entries.map((e) => ({ ...e })), phonePlayers: [] };
    },
    save(r) {
      if (!Array.isArray(r.phonePlayers)) r.phonePlayers = [];
      try { localStorage.setItem(ROSTER_KEY, JSON.stringify(r)); } catch (_) {}
      return r;
    },
    setMode(mode) {
      const r = this.load();
      r.mode = mode === "players" ? "players" : "teams";
      if (r.mode === "teams") {
        const nonPhone = r.entries.filter((e) => !e.isPhone);
        r.entries = nonPhone.length ? nonPhone : DEFAULT_ROSTER.entries.map((e) => ({ ...e }));
        r.phonePlayers.forEach((pp) => {
          if (!pp.teamId || !r.entries.some((e) => e.id === pp.teamId)) pp.teamId = autoPickTeamId(r);
        });
      } else {
        r.phonePlayers.forEach((pp) => {
          const key = String(pp.name || "").trim().toLowerCase();
          if (!key) return;
          const existing = r.entries.find((e) => (pp.clientId && e.clientId === pp.clientId) || e.id === pp.id || e.name.trim().toLowerCase() === key);
          if (existing) {
            existing.isPhone = true;
            if (pp.clientId) existing.clientId = pp.clientId;
            if (pp.avatar) existing.avatar = pp.avatar;
          } else {
            r.entries.push({
              id: pp.clientId || pp.id || `ph_${Date.now()}`,
              clientId: pp.clientId || null,
              name: pp.name,
              avatar: pp.avatar || "🎅",
              color: ROSTER_COLORS[r.entries.length % ROSTER_COLORS.length],
              nightScore: 0,
              isPhone: true
            });
          }
        });
      }
      return this.save(r);
    },
    add(name, avatar) {
      const r = this.load();
      const idx = r.entries.length;
      const cleanName = String(name || "").trim() || (r.mode === "players" ? `Player ${idx + 1}` : `Team ${idx + 1}`);
      const av = avatar || (AVATARS[idx % AVATARS.length] && AVATARS[idx % AVATARS.length].emoji) || "🎅";
      r.entries.push({
        id: `p_${Date.now()}_${idx}`,
        name: cleanName,
        avatar: av,
        color: ROSTER_COLORS[idx % ROSTER_COLORS.length],
        nightScore: 0
      });
      return this.save(r);
    },
    rename(id, name) {
      const r = this.load();
      const e = r.entries.find((x) => x.id === id);
      if (e && String(name || "").trim()) e.name = String(name).trim().slice(0, 22);
      return this.save(r);
    },
    setAvatar(id, avatar) {
      const r = this.load();
      const e = r.entries.find((x) => x.id === id);
      if (e && avatar) e.avatar = avatar;
      return this.save(r);
    },
    remove(id) {
      const r = this.load();
      if (r.entries.length <= 1) return r;
      r.entries = r.entries.filter((x) => x.id !== id);
      const fallbackId = r.entries[0] ? r.entries[0].id : null;
      r.phonePlayers.forEach((pp) => {
        if (pp.teamId === id) pp.teamId = fallbackId;
      });
      return this.save(r);
    },
    syncPhonePlayer(p) {
      if (!p || !p.name) return this.load();
      const r = this.load();
      const cleanName = String(p.name).trim().slice(0, 22);
      const key = cleanName.toLowerCase();
      const cid = p.clientId ? String(p.clientId).slice(0, 40) : null;
      let pp = r.phonePlayers.find((x) =>
        (cid && x.clientId && x.clientId === cid) ||
        (p.id && x.id === p.id) ||
        x.name.trim().toLowerCase() === key
      );
      const validReqTeam = p.teamId && r.entries.some((e) => e.id === p.teamId) ? p.teamId : null;
      if (pp) {
        if (p.id) pp.id = p.id;
        if (cid) pp.clientId = cid;
        pp.name = cleanName;
        if (p.avatar) pp.avatar = p.avatar;
        if (validReqTeam) pp.teamId = validReqTeam;
        else if (!pp.teamId || !r.entries.some((e) => e.id === pp.teamId)) pp.teamId = autoPickTeamId(r);
      } else {
        pp = {
          id: p.id || cid || `ph_${Date.now()}`,
          clientId: cid,
          name: cleanName,
          avatar: p.avatar || "🎅",
          teamId: validReqTeam || autoPickTeamId(r)
        };
        r.phonePlayers.push(pp);
      }
      if (r.mode === "players") {
        const existing = r.entries.find((x) =>
          (cid && x.clientId && x.clientId === cid) ||
          (p.id && x.id === p.id) ||
          x.name.trim().toLowerCase() === key
        );
        if (existing) {
          existing.name = cleanName;
          if (cid) existing.clientId = cid;
          if (p.avatar) existing.avatar = p.avatar;
          existing.isPhone = true;
        } else {
          r.entries.push({
            id: cid || pp.id,
            clientId: cid,
            name: cleanName,
            avatar: pp.avatar,
            color: ROSTER_COLORS[r.entries.length % ROSTER_COLORS.length],
            nightScore: 0,
            isPhone: true
          });
        }
      }
      return this.save(r);
    },
    assignPlayerToTeam(playerIdOrName, teamId) {
      const r = this.load();
      if (!r.entries.some((e) => e.id === teamId)) return r;
      const needle = String(playerIdOrName || "").trim().toLowerCase();
      const pp = r.phonePlayers.find((x) =>
        x.id === playerIdOrName ||
        (x.clientId && x.clientId === playerIdOrName) ||
        x.name.trim().toLowerCase() === needle
      );
      if (pp) pp.teamId = teamId;
      return this.save(r);
    },
    getPhonePlayers() {
      return (this.load().phonePlayers || []).map((p) => ({ ...p }));
    },
    removePhonePlayer(playerIdOrName) {
      const r = this.load();
      const needle = String(playerIdOrName || "").trim().toLowerCase();
      const match = (x) => x.id === playerIdOrName || (x.clientId && x.clientId === playerIdOrName) || x.name.trim().toLowerCase() === needle;
      const removed = r.phonePlayers.filter(match);
      r.phonePlayers = r.phonePlayers.filter((x) => !match(x));
      if (r.mode === "players" && removed.length && r.entries.length > 1) {
        const names = new Set(removed.map((x) => x.name.trim().toLowerCase()));
        const cids = new Set(removed.map((x) => x.clientId).filter(Boolean));
        const nextEntries = r.entries.filter((e) => !(e.isPhone && (names.has(e.name.trim().toLowerCase()) || (e.clientId && cids.has(e.clientId)))));
        if (nextEntries.length) r.entries = nextEntries;
      }
      return this.save(r);
    },
    clearPhonePlayers() {
      const r = this.load();
      r.phonePlayers = [];
      if (r.mode === "players") {
        const nextEntries = r.entries.filter((e) => !e.isPhone);
        if (nextEntries.length) r.entries = nextEntries;
      }
      return this.save(r);
    },
    resolveBuzzerTarget(playerOrIdOrName) {
      const r = this.load();
      const isObj = playerOrIdOrName && typeof playerOrIdOrName === "object";
      const rawId = isObj ? playerOrIdOrName.id : (typeof playerOrIdOrName === "string" ? playerOrIdOrName : "");
      const rawCid = isObj ? playerOrIdOrName.clientId : "";
      const rawName = isObj ? String(playerOrIdOrName.name || "").trim() : (typeof playerOrIdOrName === "string" ? playerOrIdOrName.trim() : "");
      const rawAv = isObj && playerOrIdOrName.avatar ? playerOrIdOrName.avatar : "🔔";
      const key = rawName.toLowerCase();
      const pp = r.phonePlayers.find((x) =>
        (rawCid && x.clientId && x.clientId === rawCid) ||
        (rawId && x.id === rawId) ||
        (key && x.name.trim().toLowerCase() === key)
      );
      const pName = (pp && pp.name) || rawName || "Player";
      const pAv = (pp && pp.avatar) || rawAv;
      if (r.mode === "teams") {
        const tId = (pp && pp.teamId) || (isObj && playerOrIdOrName.teamId) || null;
        const team = r.entries.find((e) => e.id === tId) || r.entries[0];
        const tName = team ? team.name : "Team";
        return {
          mode: "teams",
          entry: team,
          teamId: team ? team.id : null,
          teamName: tName,
          playerName: pName,
          avatar: team ? team.avatar : pAv,
          playerAvatar: pAv,
          displayLabel: pName && pName.toLowerCase() !== tName.toLowerCase() ? `${tName} (${pName})` : tName
        };
      }
      const entry = r.entries.find((e) =>
        (rawCid && e.clientId && e.clientId === rawCid) ||
        (rawId && e.id === rawId) ||
        (key && e.name.trim().toLowerCase() === key)
      ) || { id: rawCid || rawId || `p_${Date.now()}`, name: pName, avatar: pAv, nightScore: 0 };
      return {
        mode: "players",
        entry,
        teamId: entry.id,
        teamName: entry.name,
        playerName: entry.name,
        avatar: entry.avatar,
        playerAvatar: entry.avatar,
        displayLabel: entry.name
      };
    },
    addNightScore(idOrName, delta) {
      const d = Number(delta) || 0;
      if (!d) return this.load();
      const r = this.load();
      const needle = String(idOrName || "").trim().toLowerCase();
      const entry = r.entries.find((e) => e.id === idOrName || (e.clientId && e.clientId === idOrName) || e.name.trim().toLowerCase() === needle);
      if (entry) entry.nightScore = (Number(entry.nightScore) || 0) + d;
      return this.save(r);
    },
    resetNightScores() {
      const r = this.load();
      r.entries.forEach((e) => { e.nightScore = 0; });
      return this.save(r);
    },
    getEntries() {
      return this.load().entries.map((e) => ({ ...e }));
    }
  };

  /* ---- Auto-init on DOM ready ---- */
  document.documentElement.setAttribute("data-theme", prefs.theme);
  function boot() {
    initAtmosphere();
    ensureThemeModal();
    wireSharedControls();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  function confirmLeaveGame(targetUrl = "index.html") {
    let modal = document.getElementById("sf-leave-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sf-leave-modal";
      modal.className = "modal-backdrop hidden";
      modal.innerHTML = `
        <div class="modal-card compact" style="max-width: 420px; text-align: center;">
          <h2 style="font-family:var(--font-display); color:var(--accent-bright); margin:0 0 8px;">Return to Hub?</h2>
          <p style="color:var(--text-muted); margin:0 0 18px;">Your current round progress may be lost.</p>
          <div style="display:flex; gap:10px; justify-content:center;">
            <button type="button" class="btn btn-gold" id="sf-leave-stay">Stay in Game</button>
            <button type="button" class="btn btn-outline" id="sf-leave-go">Back to Hub</button>
          </div>
        </div>`;
      document.body.appendChild(modal);
      modal.querySelector("#sf-leave-stay").addEventListener("click", () => closeModal(modal));
      modal.querySelector("#sf-leave-go").addEventListener("click", () => {
        window.location.replace(testHref(targetUrl));
      });
    }
    lastFocused = currentFocus;
    modal.classList.remove("hidden");
    const stayBtn = modal.querySelector("#sf-leave-stay");
    if (stayBtn) setTimeout(() => setFocus(stayBtn), 20);
  }

  window.SF = {
    IS_TEST_MODE, TEST_PREFIX, testHref,
    THEMES, AVATARS, prefs, Sound, Roster, escapeHtml, crestSvg, toast, launchConfetti,
    applyTheme, openThemeModal, initDpad, setFocus, closeModal, registerModalClose, topModal,
    savePrefs, confirmLeaveGame,
    createSettingsDrawer, openSettingsDrawer, closeSettingsDrawer, refreshSettingsDrawer: renderSettingsDrawer,
    mountTvLegend
  };
})();
