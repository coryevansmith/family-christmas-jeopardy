# Agent Instructions — Smith Family Game Night Hub

Before designing or modifying any UI in this repository, read:
1. `PRODUCT.md` — living-room TV + phone audience, game surfaces, and static-site invariants.
2. `DESIGN.md` — color tokens for all 4 holiday themes, 10-foot typography, elevation discipline, SVG icon rules, and TV/Phone shell layouts.
3. `.agents/skills/tv-phone-party-ui/SKILL.md` — mandatory 10-foot TV D-pad & Jackbox-style mobile controller standards.
4. `.agents/skills/impeccable/reference/craft-floor.md` — craft quality floor and anti-patterns.

## Hard Invariants
- Zero-build static HTML/CSS/JS only (no frameworks, no bundlers, no runtime npm deps).
- Never render `.tv-header` inside `#phone-view` — keep `<header class="tv-header">` inside `#host-view`.
- Every shared asset (`shared.css`, `shared-icons.js`, `shared-room.js`, `shared-ui.js`) must use identical `?v=` query tokens across all 8 HTML files.
- Always run `node smoke-check.js` and verify zero errors before finishing any change.
