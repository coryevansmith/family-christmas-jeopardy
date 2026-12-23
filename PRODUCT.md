# Smith Family Game Night Hub — Product Context

## Who Uses This & Where
- **Audience:** Multi-generational family (kids, parents, grandparents) gathered together in a living room during Christmas / holiday evenings.
- **Primary Display (TV):** Android TV / Google TV / living-room television viewed from **8–12 feet away** in dim warm ambient light, controlled primarily by a **6-button TV remote** (D-Pad Up/Down/Left/Right, OK/Select, Back).
- **Secondary Display (Phones):** Personal iOS & Android mobile browsers paired via TV QR code or 4-letter room code over PeerJS WebRTC (with Couch Mode offline fallback). Held one-handed on a sofa while glancing back and forth between TV and phone.

## Core Surfaces
1. **Game Night Hub (`index.html`):** Launches 6 playable games + Cozy Fireplace intermission, manages the shared Game Night Roster (Teams or Individual Players), and displays the Room QR code.
2. **Christmas Jeopardy (`jeopardy.html`):** 6×5 trivia board, Daily Doubles, 4s read-first buzzer lock, Final Jeopardy wagers, optional phone MC mode.
3. **Christmas Family Feud (`feud.html`):** 12 holiday surveys, flipping answer slots, 3-strike X overlay, Face-Off phone buzzers, Host Phone spoiler-free control deck.
4. **Holiday Wheel of Fortune (`wheel.html`):** Spinning prize wheel + full-width puzzle board, A–Z D-pad picker, phone Spin / Buy Vowel / Solve & Host controls.
5. **The Price Is Right (`price.html`):** Holiday gift pricing showcase, live bids board, Closest-Without-Going-Over scoring, phone numeric bid pad.
6. **Christmas Bingo (`bingo.html`):** TV 25-icon caller display + unique tappable 5×5 phone cards with BINGO verification.
7. **Draw & Guess (`draw.html`):** Jackbox-style live sketching from one phone streamed to TV while other phones submit guesses.
8. **Cozy Fireplace Intermission (`fireplace.html`):** Ambient holiday hearth screen between games.

## Hard Constraints
- **Zero-build static GitHub Pages site:** Pure HTML, Vanilla CSS, Vanilla JS. No bundler, no build step, no npm runtime dependencies.
- **Cache-busting invariant:** All shared assets (`shared.css`, `shared-icons.js`, `shared-room.js`, `shared-ui.js`) must carry identical `?v=` tokens across all 8 HTML files and pass `node smoke-check.js`.
- **Reliability:** Preserve PeerJS WebRTC room pairing, Couch Mode offline fallback, localStorage score/roster persistence, and Web Audio SFX.
