# Smith Family Game Night Hub

Browser-based party game hub built for living-room TV play with live phone controllers over WebRTC. Designed for Android TV / Google TV screens paired with mobile browsers via QR code.

## Live URLs

- **Christmas Hub (live)**: https://coryevansmith.github.io/family-christmas-jeopardy/
- **Isolated Test Hub (non-spoiler practice data)**: https://coryevansmith.github.io/family-christmas-jeopardy/?mode=test

Opening **Test Hub** (`?mode=test`, accessible directly from the Hub header button or Menu drawer) runs the exact same UI with isolated `test_` storage, isolated PeerJS room IDs, and non-spoiler practice datasets (`shared-test-data.js`) so you can rehearse every game safely without spoiling Christmas questions.

## Included games

- **Jeopardy** (`jeopardy.html`): classic trivia board with Host Mode, Daily Doubles, read-first buzz timer, and live phone buzzers.
- **Family Feud** (`feud.html`): survey-style rounds with TV display and phone buzz-in support.
- **Wheel of Fortune** (`wheel.html`): holiday puzzle wheel with interactive spins and turn tracking.
- **Christmas Bingo** (`bingo.html`): synchronized holiday bingo cards and caller view.
- **Draw & Guess** (`draw.html`): collaborative sketching and phone guessing game.
- **The Price Is Right** (`price.html`): item pricing rounds, Showcase Showdown, and phone bid submissions.
- **Cozy Fireplace Intermission** (`fireplace.html`): ambient fireplace screen for breaks between games.

## Key features

- **Android TV and phone QR sync**: `shared-room.js` creates festive room codes over PeerJS WebRTC and renders a scannable QR code on the TV screen so players join straight from their phones. Falls back to Couch Mode if PeerJS is unavailable.
- **Turn-based phone lockouts and Host Mode**: keeps play fair by locking phone controls outside a player's turn or while a round is paused, with Host Mode controls for managing clues, buzzers, and scores.
- **Read-first buzz timer**: Jeopardy locks buzzers briefly so everyone can read the clue before buzzing opens (configurable and skippable from the host controls).
- **Zero-build static site**: plain HTML, CSS, and JavaScript hosted directly on GitHub Pages with no bundler or server required.

## Repository structure

- `index.html`: live Hub launcher (with Test Hub toggle)
- `jeopardy.html`, `feud.html`, `wheel.html`, `bingo.html`, `draw.html`, `price.html`, `fireplace.html`: game and intermission pages
- `shared-room.js`: PeerJS WebRTC room manager and QR generator
- `shared-ui.js`: shared UI helpers, controls, and `?mode=test` chrome
- `shared-icons.js`: inline SVG icon library
- `shared-test-data.js`: non-spoiler practice datasets for Test Hub (`?mode=test`)
- `shared.css`: shared theme and responsive TV/mobile styles

## Cache busting

Shared assets are referenced with a `?v=` query parameter. When updating shared styles or scripts, bump the token for that asset across the HTML files so TV WebViews and mobile browsers load the latest version immediately instead of serving cached files.

## Smoke check

Run `node smoke-check.js` with Node.js to check local script and link paths, shared asset cache-busting consistency, and shared JavaScript syntax. The check needs no installed packages and does not test external assets or browser behavior.

## License

No `LICENSE` file is currently present in this repository. All rights are reserved by default unless a license is added.

Runtime third-party assets loaded from CDNs (each governed by its respective upstream license):

- [PeerJS](https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js) (`1.5.4`) for WebRTC peer-to-peer room sync
- [QRCode.js](https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js) (`1.0.0`) for room join QR codes
- Google Fonts (`Fraunces` and `Plus Jakarta Sans`)
