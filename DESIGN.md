# Smith Family Game Night Hub — Design System (`DESIGN.md`)

## Visual Direction: Cozy Living-Room Broadcast & Festive Velvet Parlor
Designed specifically for a **warm, dim living room at night**—combining the nostalgic warmth of a classic Christmas hearth with the crisp clarity of a modern TV game-show broadcast (think *Jackbox* meets *luxury brass & evergreen parlor*).

### Core Design Principles
1. **10-Foot First on TV, Thumb-First on Phone:** TV screens optimize for scanning from 10 feet away with a 6-button remote; phone screens are dedicated one-handed controllers (never shrunk-down TV layouts, and **never** showing `.tv-header`).
2. **Quiet Luxury Surface Hierarchy:** Rich dark-luxe surfaces keep living-room glare low while making active game boards, clue typography, and the single D-pad focus spotlight pop unmistakably.
3. **Disciplined Elevation (Declare Once):** Cards use either a clean border OR a soft directional shadow—never stacked thick borders + glowing halos + heavy drop shadows on every element. Reserve the high-contrast gold spotlight ring strictly for the **currently focused TV element** or **active turn/winner**.
4. **Consistent Inline SVG Iconography:** All UI chrome icons come from `shared-icons.js` (consistent `2px` round-cap strokes). Emojis are reserved strictly for playful player avatars and festive flavor, never UI controls.
5. **No WebView Performance Traps:** Zero `feTurbulence` noise overlays, zero CSS `repeating-linear-gradient` stripes, zero fractional `transform: scale()` on focused TV text cards, and reduced-motion guards on all transitions.

---

## Color Tokens (All 4 Holiday Themes)

All themes guarantee `>= 4.5:1` contrast for body copy and `>= 3:1` for large display text & focus rings. Secondary text is warmly tinted from each theme's foreground—never flat gray.

| Token | `evergreen` (Default) | `candycane` | `winter` | `cabin` |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-base` | `#071a13` | `#2b070c` | `#071324` | `#191009` |
| `--bg-elevated` | `#0f2e22` | `#440e16` | `#102442` | `#2a1b10` |
| `--surface-card` | `#13392b` | `#53141e` | `#152f54` | `#362315` |
| `--surface-subtle` | `rgba(255,248,232,0.06)` | `rgba(255,244,244,0.07)` | `rgba(232,244,255,0.07)` | `rgba(255,242,224,0.07)` |
| `--border-subtle` | `rgba(232,202,130,0.22)` | `rgba(255,212,216,0.24)` | `rgba(186,218,248,0.24)` | `rgba(242,196,120,0.24)` |
| `--border-strong` | `rgba(232,202,130,0.52)` | `rgba(255,212,216,0.55)` | `rgba(186,218,248,0.55)` | `rgba(242,196,120,0.55)` |
| `--accent-primary` | `#e5c372` (Warm Brass) | `#ffd8dc` (Sugar Frost) | `#a8d4ff` (Glacier Ice) | `#f2be6b` (Hearth Amber) |
| `--accent-bright` | `#fae5a8` | `#ffffff` | `#e4f2ff` | `#ffe3ad` |
| `--accent-secondary` | `#b82837` (Festive Crimson) | `#d92b40` (Peppermint Red) | `#2f78c4` (Cobalt Frost) | `#c45a22` (Ember Rust) |
| `--text-primary` | `#fbf6ea` | `#fff9f7` | `#f3f8ff` | `#fdf3e5` |
| `--text-muted` | `#c8d6cc` | `#e8c6ca` | `#b6cde3` | `#d8c2ab` |
| `--text-on-accent` | `#0c2017` | `#33080e` | `#07182d` | `#211207` |
| `--state-live` | `#38d989` | `#38d989` | `#4ce098` | `#4ce098` |
| `--state-danger` | `#e64956` | `#ff5c6c` | `#f05665` | `#e8564a` |
| `--focus-ring` | `#fae5a8` | `#ffffff` | `#e4f2ff` | `#ffe3ad` |

*Optional Hub Card Variant (`Playbill Warm`):* Warm linen parchment `#faf2df` with deep forest ink `#14261c` and single crisp brass framing, available as a preview option during mockup review.

---

## Typography
- **Display Font:** `Fraunces` (optical size `9..144`, weights `600`, `800`) — titles, game names, clue dollar values, victory banners. Tracking `-0.02em`, `text-wrap: balance`.
- **UI & Body Font:** `Plus Jakarta Sans` (weights `500`, `600`, `700`, `800`) — buttons, clues, survey answers, phone inputs, HUD badges. `text-wrap: pretty`.
- **Numeric Discipline:** `font-variant-numeric: tabular-nums` on every score, countdown timer, dollar value, wager, and bid.
- **Minimum Sizes:**
  - TV (720p–1080p): Secondary metadata `>= 14px` (0.875rem), Body/Clues `>= 20px` (1.25rem–2.1rem), Headlines `>= 28px–48px`.
  - Phone (360px–430px): Metadata `>= 13px`, Body `>= 16px` (prevents iOS input zoom!), Primary CTA `>= 18px–22px`.

---

## Layout & Control Architecture

### TV Shell (10-Foot 16:9)
- **Overscan Safe Inset:** `padding: clamp(14px, 2.6vh, 32px) clamp(20px, 3.6vw, 52px)`.
- **Streamlined Top Bar (`.tv-header`):** Single calm horizontal bar, max **3–4 controls**:
  1. Left: Brand crest + Page Title (or crisp `← Hub` button + Game Title on game pages).
  2. Right: Live `Room XXXX · N` status pill (opens QR/Players modal), optional 1 primary shortcut (e.g. `Fireplace` on Hub), and **`Menu`** button (opens the unified D-pad **TV Settings & Game Drawer**).
- **Unified TV Settings Drawer:** Houses `Theme`, `Sound`, `Read-First Timer`, `MC/Host Mode`, `Couch Mode`, `Final Jeopardy`, `New Game` — keeping the game board clean and D-pad navigation fast.
- **TV Remote Legend:** Subtle, non-focusable bottom hint bar (`D-Pad Navigate · OK Select · Back Menu`) with crisp SVG keycaps.
- **D-Pad Focus Spotlight:** `outline: 3px solid var(--focus-ring); outline-offset: 3px; box-shadow: 0 10px 28px rgba(0,0,0,0.5);` — zero fractional scaling, zero blurry text.

### Phone Controller Shell (`?room=XXXX`)
- **Strict Isolation:** `<header class="tv-header">` is inside `#host-view`, so `#phone-view` renders a clean full-viewport (`100dvh`) controller with `viewport-fit=cover` safe-area padding.
- **3-Zone Layout:**
  1. **Compact Top HUD (`min-height: 56px`):** Connection status dot + Room code + Player Avatar/Name + `Host` segmented toggle (where supported) + `Edit` button (all `>= 44×44px` touch target).
  2. **Flexible Stage:** Game-specific interactive board (Clue/Turn State card, 5×5 Bingo grid, Draw canvas, Price item preview, Wheel puzzle status).
  3. **Bottom Thumb Dock (`padding-bottom: max(16px, env(safe-area-inset-bottom))`):** Full-width primary action button(s) (`min-height: 56px`, giant `116px–140px` buzzer pad on Jeopardy/Feud) with immediate press feedback (`scale(0.98)`), vibration haptics, and clear full-surface color states (`Standby` / `Read Countdown` / `LIVE` / `You Buzzed!` / `Locked Out`).
