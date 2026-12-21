/* Smith Family Game Night Hub — Shared UI, Themes, Twinkle Lights, SF Crest, SFX, Snow, Confetti & D-Pad Navigation */
(function () {
  const PREFS_KEY = "smith_xmas_prefs_v1";
  const THEMES = [
    { id: "evergreen", name: "Evergreen & Gold", swatches: ["#0c3123", "#dfc075", "#8f1d28", "#fbf5e6"], confetti: ["#f8e1a2", "#dfc075", "#b82534", "#2ea86b", "#fbf5e6"] },
    { id: "candycane", name: "Candy Cane Red", swatches: ["#5c101a", "#df3246", "#ffffff", "#ffe8a3"], confetti: ["#ff4757", "#ffffff", "#ff99a4", "#ffe8a3", "#b51f30"] },
    { id: "winter", name: "Winter Wonderland", swatches: ["#0d2547", "#3274b5", "#bdd7f0", "#ffffff"], confetti: ["#bfe6ff", "#ffffff", "#7ec0ff", "#d8efff", "#f8e1a2"] },
    { id: "cabin", name: "Cozy Cabin", swatches: ["#311e10", "#c96024", "#f0be6e", "#284a38"], confetti: ["#ffb84d", "#ff7e38", "#ffe099", "#7be0a5", "#fdf2e3"] }
  ];
  const AVATARS = [
    { emoji: "🎅", label: "Santa" }, { emoji: "🧝", label: "Elf" }, { emoji: "🦌", label: "Reindeer" }, { emoji: "⛄", label: "Snowman" },
    { emoji: "🐧", label: "Penguin" }, { emoji: "🍪", label: "Gingerbread" }, { emoji: "🐻‍❄️", label: "Polar Bear" }, { emoji: "🐢", label: "Turtle" }
  ];
  let prefs = { theme: "evergreen", lights: true, sound: true, snow: true };
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
    if (saved && typeof saved === "object") {
      if (THEMES.some((t) => t.id === saved.theme)) prefs.theme = saved.theme;
      if (typeof saved.lights === "boolean") prefs.lights = saved.lights;
      if (typeof saved.sound === "boolean") prefs.sound = saved.sound;
      if (typeof saved.snow === "boolean") prefs.snow = saved.snow;
    }
  } catch (_) {}
  function savePrefs() { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (_) {} }
  function escapeHtml(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function crestSvg(variant = "compact") {
    if (variant === "compact") {
      return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SF Crest"><defs><linearGradient id="sfgC" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0c2"/><stop offset="50%" stop-color="#dfc075"/><stop offset="100%" stop-color="#9c7322"/></linearGradient><radialGradient id="sfdC" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#1d5940"/><stop offset="100%" stop-color="#072116"/></radialGradient></defs><circle cx="60" cy="60" r="54" fill="none" stroke="#2c7a4e" stroke-width="10"/><circle cx="60" cy="60" r="54" fill="none" stroke="url(#sfgC)" stroke-width="2" stroke-dasharray="6 10"/><circle cx="60" cy="60" r="44" fill="url(#sfdC)" stroke="url(#sfgC)" stroke-width="4"/><circle cx="60" cy="10" r="4" fill="#d93b48"/><circle cx="106" cy="40" r="3.5" fill="#d93b48"/><circle cx="14" cy="40" r="3.5" fill="#d93b48"/><text x="60" y="72" text-anchor="middle" fill="url(#sfgC)" font-family="Georgia, serif" font-weight="900" font-size="40" letter-spacing="2">SF</text></svg>`;
    }
    return `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Smith Family Christmas 2026 Crest"><defs><linearGradient id="sfgF" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4d1"/><stop offset="48%" stop-color="#dfc075"/><stop offset="100%" stop-color="#9e7620"/></linearGradient><radialGradient id="sfdF" cx="38%" cy="32%" r="68%"><stop offset="0%" stop-color="#205e45"/><stop offset="100%" stop-color="#072016"/></radialGradient><linearGradient id="sfrF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cf3040"/><stop offset="100%" stop-color="#7c131d"/></linearGradient></defs><circle cx="110" cy="104" r="76" fill="none" stroke="#1e613c" stroke-width="18"/><circle cx="110" cy="104" r="76" fill="none" stroke="#318a57" stroke-width="11" stroke-dasharray="10 10"/><circle cx="110" cy="104" r="85" fill="none" stroke="url(#sfgF)" stroke-width="2.5" opacity="0.85"/><circle cx="110" cy="104" r="67" fill="url(#sfdF)" stroke="url(#sfgF)" stroke-width="5"/><circle cx="110" cy="22" r="5" fill="#d93b48" stroke="#fff3cf" stroke-width="1"/><circle cx="184" cy="86" r="5" fill="url(#sfgF)"/><circle cx="36" cy="86" r="5" fill="url(#sfgF)"/><circle cx="174" cy="142" r="4.5" fill="#d93b48"/><circle cx="46" cy="142" r="4.5" fill="#d93b48"/><polygon points="110,48 114,58 125,58 116,64 119,75 110,68 101,75 104,64 95,58 106,58" fill="url(#sfgF)"/><text x="110" y="128" text-anchor="middle" fill="url(#sfgF)" font-family="Georgia, serif" font-weight="900" font-size="64" letter-spacing="4">SF</text><path d="M12,172 L34,160 L186,160 L208,172 L198,198 L178,189 L42,189 L22,198 Z" fill="url(#sfrF)" stroke="url(#sfgF)" stroke-width="2.5"/><text x="110" y="179" text-anchor="middle" fill="#fff4d1" font-family="Georgia, serif" font-weight="700" font-size="10.8" letter-spacing="0.9" textLength="142" lengthAdjust="spacingAndGlyphs">SMITH FAMILY • 2026</text></svg>`;
  }
  const Sound = (() => {
    let ctx = null;
    function ac() { if (!prefs.sound) return null; if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) ctx = new AC(); } if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {}); return ctx; }
    function tone(freq, dur, type = "sine", delay = 0, gainVal = 0.14) { const a = ac(); if (!a) return; const now = a.currentTime + delay, osc = a.createOscillator(), g = a.createGain(); osc.type = type; osc.frequency.setValueAtTime(freq, now); g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, now + dur); osc.connect(g); g.connect(a.destination); osc.start(now); osc.stop(now + dur + 0.02); }
    return {
      unlock() { ac(); }, isEnabled() { return prefs.sound; },
      toggle() { prefs.sound = !prefs.sound; savePrefs(); if (prefs.sound) this.chime(); return prefs.sound; },
      chime() { tone(523.25, 0.16, "triangle", 0, 0.12); tone(659.25, 0.2, "triangle", 0.08, 0.12); tone(783.99, 0.28, "triangle", 0.16, 0.12); },
      tick() { tone(950, 0.04, "triangle", 0, 0.07); },
      peg() { tone(680 + Math.random() * 120, 0.035, "square", 0, 0.045); },
      buzz() { tone(880, 0.15, "square", 0, 0.11); tone(1174.66, 0.22, "triangle", 0.06, 0.14); },
      correct() { tone(523.25, 0.13, "triangle", 0, 0.14); tone(659.25, 0.13, "triangle", 0.09, 0.14); tone(783.99, 0.16, "triangle", 0.18, 0.15); tone(1046.5, 0.32, "triangle", 0.27, 0.16); },
      wrong() { tone(190, 0.22, "sawtooth", 0, 0.12); tone(145, 0.36, "sawtooth", 0.14, 0.13); },
      win() { [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => tone(f, i === 5 ? 0.55 : 0.15, "triangle", i * 0.11, 0.16)); }
    };
  })();
  let toastTimer = null, toastEl = null;
  function toast(msg) { if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast hidden"; document.body.appendChild(toastEl); } toastEl.textContent = msg; toastEl.classList.remove("hidden"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2600); }
  let snowCanvas, snowCtx, confCanvas, confCtx, snowflakes = [], confParticles = [], confRaf = null;
  function initAtmosphere() {
    if (!document.getElementById("twinkle-lights")) { const l = document.createElement("div"); l.id = "twinkle-lights"; l.setAttribute("aria-hidden", "true"); document.body.prepend(l); }
    snowCanvas = document.getElementById("snow-canvas"); if (!snowCanvas) { snowCanvas = document.createElement("canvas"); snowCanvas.id = "snow-canvas"; document.body.prepend(snowCanvas); }
    confCanvas = document.getElementById("confetti-canvas"); if (!confCanvas) { confCanvas = document.createElement("canvas"); confCanvas.id = "confetti-canvas"; document.body.appendChild(confCanvas); }
    snowCtx = snowCanvas.getContext("2d"); confCtx = confCanvas.getContext("2d");
    const resize = () => { snowCanvas.width = confCanvas.width = window.innerWidth; snowCanvas.height = confCanvas.height = window.innerHeight; buildLights(); };
    window.addEventListener("resize", resize); resize();
    snowflakes = Array.from({ length: 58 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 2.6 + 1.1, s: Math.random() * 0.85 + 0.35, d: Math.random() * 0.5 - 0.25, a: Math.random() * 0.5 + 0.22 }));
    (function loop() {
      snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
      if (prefs.snow) for (const f of snowflakes) {
        f.y += f.s; f.x += f.d + Math.sin(f.y * 0.015) * 0.3;
        if (f.y > snowCanvas.height + 6) { f.y = -6; f.x = Math.random() * snowCanvas.width; }
        if (f.x > snowCanvas.width + 6) f.x = -6; if (f.x < -6) f.x = snowCanvas.width + 6;
        snowCtx.beginPath(); snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2); snowCtx.fillStyle = `rgba(251,245,230,${f.a})`; snowCtx.fill();
      }
      requestAnimationFrame(loop);
    })();
  }
  function buildLights() {
    const host = document.getElementById("twinkle-lights"); if (!host) return;
    const make = (n) => Array.from({ length: n }, (_, i) => `<span class="light-bulb b${(i % 4) + 1}" style="animation-delay:${((i * 0.43) % 2.8).toFixed(2)}s;"></span>`).join("");
    const tc = Math.max(14, Math.min(34, Math.floor(window.innerWidth / 52)));
    const sc = Math.max(6, Math.min(16, Math.floor(window.innerHeight / 68)));
    host.innerHTML = `<div class="lights-wire-top"></div><div class="lights-strand-top">${make(tc)}</div><div class="lights-strand-left">${make(sc)}</div><div class="lights-strand-right">${make(sc)}</div>`;
    host.classList.toggle("off", !prefs.lights);
  }
  function launchConfetti(count = 130, goldOnly = false) {
    if (!confCtx) return;
    const tObj = THEMES.find((t) => t.id === prefs.theme) || THEMES[0];
    const colors = goldOnly ? ["#fff4c2", "#f8e1a2", "#dfc075", "#c89b32", "#ffffff"] : tObj.confetti;
    for (let i = 0; i < count; i++) confParticles.push({ x: innerWidth * (0.15 + Math.random() * 0.7), y: -15 - Math.random() * 140, vx: (Math.random() - 0.5) * 7.5, vy: Math.random() * 3.8 + 2.2, sz: Math.random() * 8 + 5, c: colors[i % colors.length], rot: Math.random() * 360, vr: (Math.random() - 0.5) * 12, life: 220 + Math.random() * 80 });
    if (!confRaf) (function step() {
      confCtx.clearRect(0, 0, confCanvas.width, confCanvas.height);
      confParticles = confParticles.filter((p) => { p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.rot += p.vr; p.life -= 1; confCtx.save(); confCtx.translate(p.x, p.y); confCtx.rotate(p.rot * Math.PI / 180); confCtx.fillStyle = p.c; confCtx.fillRect(-p.sz / 2, -p.sz / 2, p.sz, p.sz * 0.6); confCtx.restore(); return p.life > 0 && p.y < confCanvas.height + 40; });
      confRaf = confParticles.length ? requestAnimationFrame(step) : null;
    })();
  }
  function applyTheme(id, persist = true) { if (!THEMES.some((t) => t.id === id)) id = "evergreen"; prefs.theme = id; document.documentElement.setAttribute("data-theme", id); if (persist) savePrefs(); renderThemeModalGrid(); }
  function renderThemeModalGrid() {
    const g = document.getElementById("sf-theme-grid"); if (!g) return;
    g.innerHTML = THEMES.map((t) => `<button class="theme-card ${t.id === prefs.theme ? "active" : ""}" type="button" data-sf-theme="${t.id}"><div class="theme-swatches">${t.swatches.map((c) => `<span class="theme-swatch" style="background:${c};"></span>`).join("")}</div><span>${t.name}${t.id === prefs.theme ? " ✓" : ""}</span></button>`).join("");
    g.querySelectorAll("[data-sf-theme]").forEach((b) => b.addEventListener("click", () => { Sound.unlock(); Sound.chime(); applyTheme(b.dataset.sfTheme, true); toast(`Theme: ${THEMES.find((x) => x.id === prefs.theme).name}`); }));
  }
  function ensureThemeModal() {
    if (document.getElementById("sf-theme-modal")) return;
    const m = document.createElement("div"); m.id = "sf-theme-modal"; m.className = "modal-backdrop hidden";
    m.innerHTML = `<div class="modal-card compact" style="text-align:center;"><h2 style="font-family:var(--font-display); color:var(--gold-bright); margin:0 0 6px; font-size:1.7rem;">🎨 Holiday Theme</h2><p style="margin:0 0 8px; color:var(--cream-muted); font-size:0.92rem;">Synced across every Smith Family Game Night screen!</p><div id="sf-theme-grid" class="theme-grid"></div><button id="sf-theme-close" class="btn btn-gold" type="button">Done</button></div>`;
    document.body.appendChild(m); m.querySelector("#sf-theme-close").addEventListener("click", () => closeModal(m)); renderThemeModalGrid();
  }
  function openThemeModal() { ensureThemeModal(); lastFocused = currentFocus; const m = document.getElementById("sf-theme-modal"); m.classList.remove("hidden"); renderThemeModalGrid(); setTimeout(() => setFocus(m.querySelector(".theme-card.active") || m.querySelector("#sf-theme-close")), 40); }
  let currentFocus = null, lastFocused = null, onBackHandler = null;
  function isVis(el) { if (!el || el.disabled) return false; if (el.offsetParent === null) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function topModal() { const modals = Array.from(document.querySelectorAll(".modal-backdrop:not(.hidden)")); return modals.length ? modals[modals.length - 1] : null; }
  function getFocusables(scope) { if (!scope) return []; return Array.from(scope.querySelectorAll("a[href], button:not([disabled]), input:not([type='hidden']):not([disabled]), select:not([disabled])")).filter(isVis); }
  function setFocus(el) {
    if (currentFocus && currentFocus !== el) currentFocus.classList.remove("tv-focus");
    if (!el || !isVis(el)) { currentFocus = null; return; }
    currentFocus = el; el.classList.add("tv-focus");
    try { el.focus({ preventScroll: true }); } catch (_) { try { el.focus(); } catch (_) {} }
    try {
      if (el.closest("header, .tv-header")) { window.scrollTo({ top: 0, left: 0, behavior: "smooth" }); }
      else { el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }); }
    } catch (_) {}
  }
  function closeModal(modal) { if (!modal) return; modal.classList.add("hidden"); if (lastFocused && isVis(lastFocused)) setFocus(lastFocused); }
  function moveSpatial(dir, list) {
    if (!list.length) return null;
    const from = (currentFocus && list.includes(currentFocus)) ? currentFocus : list[0];
    const fr = from.getBoundingClientRect(), fx = fr.left + fr.width / 2, fy = fr.top + fr.height / 2;
    let best = null, bestScore = Infinity;
    for (const el of list) {
      if (el === from) continue;
      const r = el.getBoundingClientRect(), dx = (r.left + r.width / 2) - fx, dy = (r.top + r.height / 2) - fy;
      let along = 0, cross = 0;
      if (dir === "ArrowRight") { if (dx <= 6) continue; along = dx; cross = Math.abs(dy); }
      else if (dir === "ArrowLeft") { if (dx >= -6) continue; along = -dx; cross = Math.abs(dy); }
      else if (dir === "ArrowDown") { if (dy <= 6) continue; along = dy; cross = Math.abs(dx); }
      else if (dir === "ArrowUp") { if (dy >= -6) continue; along = -dy; cross = Math.abs(dx); }
      const s = along + cross * 2.2; if (s < bestScore) { bestScore = s; best = el; }
    }
    return best;
  }
  function initDpad(opts = {}) {
    if (opts.onBack) onBackHandler = opts.onBack;
    document.addEventListener("keydown", (e) => {
      const key = e.key, tag = (e.target && e.target.tagName || "").toUpperCase();
      const typing = tag === "TEXTAREA" || (tag === "INPUT" && ["text", "number", "search"].includes(e.target.type));
      if (key === "Escape" || (key === "Backspace" && !typing)) { if (typing) e.target.blur(); const m = topModal(); if (m) { e.preventDefault(); closeModal(m); return; } if (onBackHandler) { e.preventDefault(); onBackHandler(); return; } }
      if (typing && (key === "ArrowLeft" || key === "ArrowRight")) return;
      if (tag === "SELECT" && (key === "ArrowUp" || key === "ArrowDown")) return;
      if (key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight") { e.preventDefault(); const list = getFocusables(topModal() || document.body); if (!list.length) return; if (!currentFocus || !list.includes(currentFocus)) { setFocus(list[0]); return; } const n = moveSpatial(key, list); if (n) setFocus(n); }
      if ((key === "Enter" || key === "OK") && currentFocus && (currentFocus.tagName === "BUTTON" || currentFocus.tagName === "A") && document.activeElement !== currentFocus) { e.preventDefault(); currentFocus.click(); }
    });
    document.addEventListener("focusin", (e) => { if (e.target && ["BUTTON", "A", "INPUT", "SELECT"].includes(e.target.tagName)) { if (currentFocus && currentFocus !== e.target) currentFocus.classList.remove("tv-focus"); currentFocus = e.target; e.target.classList.add("tv-focus"); } });
    new MutationObserver(() => document.body.classList.toggle("modal-open", !!topModal())).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }
  function wireSharedControls() {
    document.querySelectorAll("[data-sf-crest]").forEach((el) => { el.innerHTML = crestSvg(el.dataset.sfCrest || "compact"); });
    const syncLights = () => { const h = document.getElementById("twinkle-lights"); if (h) h.classList.toggle("off", !prefs.lights); document.querySelectorAll("[data-sf-lights]").forEach((b) => { b.textContent = prefs.lights ? "✨ Lights: On" : "✨ Lights: Off"; b.classList.toggle("active", prefs.lights); }); };
    const syncSound = () => { document.querySelectorAll("[data-sf-sound]").forEach((b) => { b.textContent = prefs.sound ? "🔊 Sound" : "🔇 Muted"; b.classList.toggle("active", prefs.sound); }); };
    document.querySelectorAll("[data-sf-theme-open]").forEach((b) => b.addEventListener("click", openThemeModal));
    document.querySelectorAll("[data-sf-lights]").forEach((b) => b.addEventListener("click", () => { prefs.lights = !prefs.lights; savePrefs(); syncLights(); }));
    document.querySelectorAll("[data-sf-sound]").forEach((b) => b.addEventListener("click", () => { Sound.toggle(); syncSound(); }));
    syncLights(); syncSound();
  }
  document.documentElement.setAttribute("data-theme", prefs.theme);
  function boot() { initAtmosphere(); ensureThemeModal(); wireSharedControls(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  window.SF = { THEMES, AVATARS, prefs, Sound, escapeHtml, crestSvg, toast, launchConfetti, applyTheme, openThemeModal, initDpad, setFocus, closeModal, topModal, savePrefs, buildLights };
})();
