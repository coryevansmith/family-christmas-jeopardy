---
name: tv-phone-party-ui
description: Specialized UI/UX design and engineering skill for living-room Smart TV (10-foot D-pad) + paired mobile phone browser party game controllers. Enforces 10-foot legibility, overscan safe zones, edge-based spatial D-pad navigation, Jackbox-style thumb-zone phone ergonomics, Modern Web Guidance accessibility, and zero-build static performance.
---
# 10-Foot TV & Phone Party Controller UI

Use this skill alongside `impeccable` and `modern-web-guidance` whenever designing, mocking up, or building living-room TV game screens paired with mobile phone controllers.

## 1. Physical Use Scene
- **Living Room TV (10-foot UI):** Viewed from 8–12 feet away in a warm, dim evening living room by kids and adults together. Operated strictly with a 6-button TV remote (**Up, Down, Left, Right, OK/Select, Back**) — no cursor, no hover, slow text entry.
- **Phone Controller (1-foot Touch UI):** Held one-handed on a couch while eyes glance up at the TV and back down to the phone. Operated by thumb taps under time pressure (buzzing in, bidding, spinning, sketching, tapping Bingo squares).

## 2. 10-Foot TV Design Laws
1. **Overscan Safe Zone:** Keep all interactive controls and text inside a **5% inset** (~48–64px horizontal, ~28–40px vertical on 1080p; proportional `clamp()` on 720p/960×540 Android TV WebViews). Never anchor critical labels flush to viewport edges.
2. **10-Foot Type Scale & Contrast:**
   - TV display headlines: `clamp(1.75rem, 3.6vw, 3.25rem)`, balanced (`text-wrap: balance`), tight tracking (`-0.025em` to `-0.015em`).
   - TV primary body / clue text: minimum `20px–24px` at 1080p (`clamp(1.1rem, 1.8vw, 1.85rem)` for clues/questions).
   - TV secondary / metadata text: never below `14px` on 720p or `16px` on 1080p. Tinted warmly from the active theme's foreground (never flat neutral gray). Contrast ≥ 4.5:1 (body) / ≥ 3:1 (large).
   - Use `font-variant-numeric: tabular-nums` on every score, timer, bid, dollar value, and round counter.
3. **Header Restraint (Max 3–4 Controls):**
   - Never cram 6–8 micro-buttons into `.tv-header`.
   - Keep the TV top bar to **3–4 high-legibility controls**: Back to Hub (on game pages), Room/Players Status Pill, optional single game-critical shortcut (e.g., Fireplace on Hub), and a unified **Settings / Game Menu** drawer button (housing Theme, Sound, Read Timer, MC Mode, Couch Mode, New Game, Final Jeopardy).
4. **Unmistakable Single Focus Spotlight (Android TV WebView Safe):**
   - Only ONE element on screen holds the TV focus spotlight at a time.
   - Use a crisp high-contrast focus ring (`outline: 3px solid var(--focus-ring); outline-offset: 3px`) plus a clean directional elevation shadow—**never fractional `transform: scale()`** on text-heavy cards (blurs text in Android TV WebView) and **never stack multi-layer neon halos** on unfocused cards.
   - Include a subtle, non-focusable **TV Remote Legend** along the bottom safe area (`D-Pad Navigate • OK Select • Back Menu`).
5. **Edge-Based Spatial D-Pad Navigation:**
   - Determine candidates dynamically from `getBoundingClientRect()` and visibility checks (`checkVisibility()` / visible box).
   - Filter by **edges** (`candidate.left >= current.right - tolerance`), NOT centers.
   - Prefer candidates with **perpendicular-axis overlap** first (smallest axial gap, tie-break by perpendicular center offset), falling back to weighted distance `gap + 2.2 * crossOffset`.
   - Call `e.preventDefault()` **only** when a valid focus move occurs so native scroll is never trapped when no candidate exists.

## 3. Phone Controller Design Laws (Jackbox-Grade Ergonomics)
1. **Strict Device Isolation:**
   - **Never render `.tv-header` in phone controller mode (`?room=`).** Every game's `<header class="tv-header">` MUST live inside `#host-view` so `#phone-view` owns 100% of the mobile viewport (`100dvh`).
2. **Safe Areas & Zoom Accessibility:**
   - Use `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />` — **never** `user-scalable=no` or `maximum-scale=1.0`.
   - Pad fixed/bottom action bars with `max(12px, env(safe-area-inset-bottom, 0px))` and top bars with `env(safe-area-inset-top, 0px)`.
3. **44×44px Minimum Touch Targets:**
   - On `@media (pointer: coarse)`, every interactive `<button>`, `<a>`, `<input>`, `<select>` MUST be at least `44px × 44px` (WCAG 2.5.5) with generous spacing (`≥ 8px` gap) to prevent mis-taps during frantic buzz-ins.
4. **3-Zone Mobile Controller Architecture:**
   - **Top Compact Status Strip (fixed/pinned, ~52px):** Room code dot, player avatar + name, and clean `Host` / `Edit` icon-pill triggers (all ≥ 44px touch targets).
   - **Middle Context Stage (flexible):** Live clue/hint/turn state, score/rank, canvas, or 5×5 Bingo board. Full-surface color/border state makes *Standby / Read Countdown / LIVE / Buzzed First / Locked Out* readable in a 0.2s glance.
   - **Bottom Thumb Action Dock:** Anchors the primary action (giant tactile **BUZZ IN** pad, **SPIN WHEEL**, **LOCK IN BID**, **SUBMIT GUESS**, **BINGO!**) right under the user's thumb.
5. **Clean Host Phone Mode:**
   - When a phone claims Host/MC mode, present a calm segmented toggle (`Controller` / `Host`) and spacious touch-friendly answer/strike/award cards — never cramped 11px buttons.

## 4. Visual Craft & Performance Rules
- **Unified Inline SVG Icons:** Use crisp, consistent-stroke inline SVGs (`shared-icons.js`) for all UI chrome (Home, Settings, Sound, Theme, Phone, Lock, Timer, Users, Flame, Undo, Trash, Play, Check, Close). Reserve emojis strictly for playful player avatars and game themes where charming, never as UI button icons.
- **No Heavy WebView Filters:** Avoid `feTurbulence` SVG noise overlays, stacked `backdrop-filter` blur on low-power TVs, and CSS `repeating-linear-gradient` candy stripes. Use clean layered gradients, crisp 1px–2px borders, and compositor-only animations (`transform`, `opacity`) guarded by `@media (prefers-reduced-motion: reduce)`.
- **Zero-Build Static Integrity:** Keep plain HTML/CSS/JS with zero bundlers; preserve PeerJS WebRTC + Couch Mode fallbacks; bump `?v=` tokens consistently across all HTML files and verify with `node smoke-check.js`.
