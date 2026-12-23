/* Smith Family Game Night Hub — Reusable PeerJS WebRTC Room Manager & QR Generator */
(function () {
  const IS_TEST_MODE = new URLSearchParams(window.location.search).get("mode") === "test";
  const TEST_PREFIX = IS_TEST_MODE ? "test_" : "";
  const ROOM_KEY = TEST_PREFIX + "smith_xmas_room_code_v1";
  const PHONE_PROF_KEY = TEST_PREFIX + "sf_phone_profile_v1";

  const CLIENT_ID_KEY = TEST_PREFIX + "sf_phone_client_id_v1";

  function getOrCreateClientId() {
    try {
      let id = localStorage.getItem(CLIENT_ID_KEY) || sessionStorage.getItem(CLIENT_ID_KEY);
      if (id && id.length >= 6) return id;
      id = "ph_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
      try { localStorage.setItem(CLIENT_ID_KEY, id); } catch (_) {}
      try { sessionStorage.setItem(CLIENT_ID_KEY, id); } catch (_) {}
      return id;
    } catch (_) {
      return "ph_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
    }
  }

  /* Persistent Phone Player Profile across Hub & all games */
  const PhoneProfile = {
    getClientId: getOrCreateClientId,
    load() {
      try {
        const raw = localStorage.getItem(PHONE_PROF_KEY) || sessionStorage.getItem(PHONE_PROF_KEY);
        if (!raw) return null;
        const p = JSON.parse(raw);
        if (!p || typeof p !== "object") return null;
        const name = String(p.name || "").trim().slice(0, 16);
        if (!name) return null;
        const roomCode = String(p.roomCode || p.room || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
        return {
          clientId: p.clientId || getOrCreateClientId(),
          name,
          avatar: p.avatar || "🎅",
          teamId: p.teamId || null,
          roomCode,
          room: roomCode,
          joinedAt: Number(p.joinedAt) || 0
        };
      } catch (_) { return null; }
    },
    save(data = {}) {
      const prev = this.load() || {};
      const name = String(data.name != null ? data.name : prev.name || "").trim().slice(0, 16);
      const roomCode = String(data.roomCode != null ? data.roomCode : (data.room != null ? data.room : prev.roomCode || ""))
        .trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
      const obj = {
        clientId: data.clientId || prev.clientId || getOrCreateClientId(),
        name,
        avatar: data.avatar || prev.avatar || "🎅",
        teamId: data.teamId !== undefined ? data.teamId : (prev.teamId || null),
        roomCode,
        room: roomCode,
        joinedAt: Date.now()
      };
      try { localStorage.setItem(PHONE_PROF_KEY, JSON.stringify(obj)); } catch (_) {}
      try { sessionStorage.setItem(PHONE_PROF_KEY, JSON.stringify(obj)); } catch (_) {}
      return obj;
    },
    clear() {
      try { localStorage.removeItem(PHONE_PROF_KEY); } catch (_) {}
      try { sessionStorage.removeItem(PHONE_PROF_KEY); } catch (_) {}
    },
    shouldAutoJoin(roomCode) {
      const p = this.load();
      if (!p || !p.name) return null;
      const target = String(roomCode || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
      if (target && p.roomCode && p.roomCode === target) return p;
      const TWELVE_HOURS = 12 * 60 * 60 * 1000;
      if (p.joinedAt && (Date.now() - p.joinedAt) < TWELVE_HOURS) return Object.assign({}, p, { teamId: null });
      return null;
    }
  };
  function randomCode() {
    const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "";
    for (let i = 0; i < 4; i++) out += c[Math.floor(Math.random() * c.length)];
    return out;
  }

  function getOrCreateRoomCode() {
    try {
      const p = new URLSearchParams(window.location.search).get("room");
      if (p && p.trim().length >= 3) {
        const clean = p.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
        localStorage.setItem(ROOM_KEY, clean);
        return clean;
      }
      const saved = localStorage.getItem(ROOM_KEY);
      if (saved && saved.length >= 3) return saved;
    } catch (_) {}
    const code = randomCode();
    try { localStorage.setItem(ROOM_KEY, code); } catch (_) {}
    return code;
  }

  function setRoomCode(code) {
    const clean = String(code || randomCode()).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || randomCode();
    try { localStorage.setItem(ROOM_KEY, clean); } catch (_) {}
    return clean;
  }

  function peerId(channel, code) {
    return `sf-xmas-${IS_TEST_MODE ? "test-" : ""}${channel}-${code.toUpperCase().replace(/[^A-Z0-9]/g, "")}`;
  }

  function joinUrlForCurrentPage(code) {
    return window.location.href.split("?")[0] + "?room=" + encodeURIComponent(code) + (IS_TEST_MODE ? "&mode=test" : "");
  }

  function renderQR(containerEl, url) {
    if (!containerEl) return;
    containerEl.innerHTML = "";
    if (typeof window.QRCode === "function") {
      try {
        new window.QRCode(containerEl, { text: url, width: 176, height: 176, colorDark: "#0b261b", colorLight: "#ffffff", correctLevel: window.QRCode.CorrectLevel.M });
        return;
      } catch (_) {}
    }
    containerEl.innerHTML = `<div style="color:#0b261b; font-weight:800; padding:12px; text-align:center; font-size:0.86rem; word-break:break-all;">Scan unavailable offline.<br><br>Visit:<br>${window.SF.escapeHtml(url)}</div>`;
  }

  function vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (_) {} }

  /* Reusable Host Room Controller */
  function createHost(channel, opts = {}) {
    let code = getOrCreateRoomCode();
    let peer = null, status = "idle", conns = {}, players = {};
    let retriedSameCode = false;
    let startTimer = null;
    const onPlayers = opts.onPlayers || (() => {});
    const onMessage = opts.onMessage || (() => {});
    const onStatus = opts.onStatus || (() => {});

    function emitStatus(s, msg = "") { status = s; onStatus(s, msg, code); }
    function emitPlayers() { onPlayers(Object.values(players)); }

    function start() {
      if (startTimer) { clearTimeout(startTimer); startTimer = null; }
      if (typeof window.Peer !== "function") { emitStatus("offline", "Couch Mode active — PeerJS unavailable."); return; }
      try {
        if (peer) { peer.destroy(); peer = null; }
        emitStatus("connecting", "Connecting room...");
        peer = new window.Peer(peerId(channel, code), { debug: 0 });
        peer.on("open", () => {
          retriedSameCode = false;
          emitStatus("online", "Phones can scan QR to join!");
        });
        peer.on("connection", (conn) => {
          conn.on("open", () => {
            conns[conn.peer] = conn;
            if (opts.onConnect) opts.onConnect(conn.peer, conn);
          });
          conn.on("data", (msg) => {
            if (msg && msg.type === "JOIN") {
              const cleanName = String(msg.name || "Player").trim().slice(0, 16) || "Player";
              const clientId = msg.clientId ? String(msg.clientId).slice(0, 40) : null;
              let prevScore = 0;
              Object.keys(players).forEach((oldPeer) => {
                if (oldPeer === conn.peer) return;
                const oldP = players[oldPeer];
                const sameClient = clientId && oldP && oldP.clientId && oldP.clientId === clientId;
                const sameDeadName = oldP && oldP.name.toLowerCase() === cleanName.toLowerCase() && (!conns[oldPeer] || !conns[oldPeer].open);
                if (sameClient || sameDeadName) {
                  prevScore = Number(oldP.score) || 0;
                  delete players[oldPeer];
                  if (conns[oldPeer] && conns[oldPeer] !== conn) {
                    try { conns[oldPeer].close(); } catch (_) {}
                    delete conns[oldPeer];
                  }
                }
              });
              const existing = players[conn.peer];
              players[conn.peer] = {
                id: conn.peer,
                clientId: clientId || (existing && existing.clientId) || conn.peer,
                name: cleanName,
                avatar: msg.avatar || "🎅",
                teamId: msg.teamId || null,
                score: existing ? (Number(existing.score) || 0) : prevScore
              };
              emitPlayers();
            }
            onMessage(conn.peer, msg, players[conn.peer], conn);
          });
          conn.on("close", () => {
            delete conns[conn.peer];
            delete players[conn.peer];
            emitPlayers();
          });
          conn.on("error", () => {
            delete conns[conn.peer];
            delete players[conn.peer];
            emitPlayers();
          });
        });
        peer.on("error", (err) => {
          if (err && err.type === "unavailable-id") {
            if (!retriedSameCode) {
              retriedSameCode = true;
              startTimer = setTimeout(start, 600);
            } else {
              retriedSameCode = false;
              code = setRoomCode(randomCode());
              startTimer = setTimeout(start, 250);
            }
          } else {
            emitStatus("offline", "Offline / Couch Mode active.");
          }
        });
      } catch (_) {
        emitStatus("offline", "Offline / Couch Mode active.");
      }
    }

    function send(id, data) { const c = conns[id]; if (c && c.open) c.send(data); }
    function broadcast(data) { Object.values(conns).forEach((c) => { if (c && c.open) c.send(data); }); }
    function newCode() {
      retriedSameCode = false;
      Object.values(conns).forEach((c) => { try { c.close(); } catch (_) {} });
      conns = {};
      players = {};
      emitPlayers();
      code = setRoomCode(randomCode());
      start();
      return code;
    }
    function getCode() { return code; }
    function getPlayers() { return Object.values(players); }
    function getStatus() { return status; }

    return { start, send, broadcast, newCode, getCode, getPlayers, getStatus, getJoinUrl: () => joinUrlForCurrentPage(code) };
  }

  /* Reusable Phone Client Controller */
  function createClient(channel, opts = {}) {
    let peer = null, conn = null, connectTimer = null, manualDisconnect = false;
    function clearConnectTimer() {
      if (connectTimer) { clearTimeout(connectTimer); connectTimer = null; }
    }
    function connect(roomCode, name, avatar, extra) {
      const code = String(roomCode || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (!code || code.length < 3) { opts.onError && opts.onError("Enter the 4-letter room code shown on the TV."); return; }
      if (!name || !name.trim()) { opts.onError && opts.onError("Enter your name first!"); return; }
      if (typeof window.Peer !== "function") { opts.onError && opts.onError("Phone link unavailable offline."); return; }
      manualDisconnect = false;
      clearConnectTimer();
      opts.onConnecting && opts.onConnecting(code);
      try {
        if (peer) { peer.destroy(); peer = null; }
        conn = null;
        peer = new window.Peer({ debug: 0 });
        const activePeer = peer;
        connectTimer = setTimeout(() => {
          if (peer === activePeer && (!conn || !conn.open) && !manualDisconnect) {
            opts.onError && opts.onError(`Could not reach room ${code}. Double-check the code.`);
          }
        }, 7000);
        peer.on("open", (myId) => {
          if (peer !== activePeer || manualDisconnect) return;
          conn = peer.connect(peerId(channel, code), { reliable: true });
          const activeConn = conn;
          conn.on("open", () => {
            if (conn !== activeConn) return;
            clearConnectTimer();
            const cleanName = name.trim().slice(0, 16);
            const cleanAv = avatar || "🎅";
            const cleanTeamId = extra && extra.teamId !== undefined ? extra.teamId : undefined;
            const clientId = getOrCreateClientId();
            PhoneProfile.save({ clientId, name: cleanName, avatar: cleanAv, teamId: cleanTeamId, roomCode: code });
            conn.send(Object.assign({ type: "JOIN", clientId, name: cleanName, avatar: cleanAv }, extra || {}));
            vibrate([30, 30, 60]);
            opts.onOpen && opts.onOpen(myId, code);
          });
          conn.on("data", (msg) => { if (conn === activeConn) opts.onMessage && opts.onMessage(msg); });
          conn.on("close", () => {
            clearConnectTimer();
            if (conn === activeConn && !manualDisconnect) {
              conn = null;
              opts.onClose && opts.onClose();
            }
          });
          conn.on("error", () => {
            clearConnectTimer();
            if (conn === activeConn && !manualDisconnect) opts.onError && opts.onError("Connection lost.");
          });
        });
        peer.on("error", () => {
          clearConnectTimer();
          if (peer === activePeer && !manualDisconnect) opts.onError && opts.onError("Connection error — check Wi-Fi.");
        });
      } catch (_) {
        clearConnectTimer();
        opts.onError && opts.onError("Unable to connect from this browser.");
      }
    }
    function send(msg) { if (conn && conn.open) conn.send(msg); }
    function disconnect() {
      manualDisconnect = true;
      clearConnectTimer();
      if (conn) { try { conn.close(); } catch (_) {} conn = null; }
      if (peer) { try { peer.destroy(); } catch (_) {} peer = null; }
    }
    return { connect, send, disconnect };
  }

  /* Helper: Render Named Festive Avatar Picker */
  function renderAvatarPicker(container, selectedEmoji, onPick) {
    if (!container) return;
    const list = window.SF.AVATARS;
    container.className = "avatar-picker-named";
    container.innerHTML = list.map((a) => `<button class="avatar-tile ${a.emoji === selectedEmoji ? "selected" : ""}" type="button" data-av="${a.emoji}" aria-label="${a.label}"><span class="emo">${a.emoji}</span><span class="lbl">${a.label}</span></button>`).join("");
    container.querySelectorAll("[data-av]").forEach((b) => b.addEventListener("click", () => {
      container.querySelectorAll("[data-av]").forEach((x) => x.classList.toggle("selected", x === b));
      onPick(b.dataset.av);
    }));
  }

  
  /* Turn-based lockout helper shared across all games */
  function canActOnTurn(opts = {}) {
    if (opts.isHost) return true;
    const phase = String(opts.turnPhase || "").toLowerCase();
    if (phase === "open" || phase === "faceoff" || phase === "final" || phase === "bidding" || phase === "simultaneous") return true;
    if (phase === "locked" || phase === "waiting" || phase === "board" || phase === "spinning" || phase === "reveal" || phase === "gameover") return false;
    if (opts.activeTurnPlayerId && opts.myPlayerId && opts.activeTurnPlayerId === opts.myPlayerId) return true;
    if (opts.activeTurnTeamId && opts.myTeamId && opts.activeTurnTeamId === opts.myTeamId) return true;
    const aName = String(opts.activeTurnPlayerName || "").trim().toLowerCase();
    const mName = String(opts.myName || "").trim().toLowerCase();
    if (aName && mName && !opts.activeTurnTeamId && aName === mName) return true;
    return false;
  }

  function setTurnBanner(el, allowed, message, subText = "") {
    if (!el) return;
    if (allowed) {
      el.classList.add("hidden");
      el.innerHTML = "";
      return;
    }
    const esc = (s) => (window.SF && window.SF.escapeHtml ? window.SF.escapeHtml(s) : String(s || ""));
    el.classList.remove("hidden");
    el.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;gap:8px;font-weight:900;"><span>🔒</span><span>${esc(message)}</span></div>`
      + (subText ? `<div style="font-size:0.78rem;font-weight:600;opacity:0.9;margin-top:3px;">${esc(subText)}</div>` : "");
  }

  window.SFRoom = { IS_TEST_MODE, getOrCreateRoomCode, setRoomCode, joinUrlForCurrentPage, renderQR, vibrate, createHost, createClient, renderAvatarPicker, PhoneProfile, canActOnTurn, setTurnBanner };
  if (window.SF) window.SF.PhoneProfile = PhoneProfile;
})();