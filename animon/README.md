# Animon: Legends of Wildmere

An original monster-collecting RPG built for phones (tuned for the Galaxy S25), playable fully offline.

- **132 animons** across 17 types, with evolutions (by level, item, bond and time of day), rarities from Common to Mythic, and many ways to obtain them: tall grass, caves, fishing, night-only spawns, starters, fossils, gifts, in-game trades and legendary encounters.
- **Walkable region**: 8 towns, 8 routes, a cave, 8 Gyms, the Elite Four and the Champion, plus post-game areas and 6 legends.
- **Longer, tactical battles**: animons are bulkier than in classic monster games (scaled HP, +12% defenses), so a typical 1v1 lasts about 6–10 turns. There are type matchups, physical/special/status moves, abilities, held items, stat stages, status effects and trainer AI.
- **Day and night** follow your phone's clock.
- **Saves** go to the device automatically. A save code lets you move your game to another device.

## Play on your phone

**Live:** https://nebulafund.github.io/honeymoon-badges/animon/ (open it in Chrome on Android, then ⋮ → Add to Home screen → Install).

To host your own copy:

1. Host this folder on any static web host. GitHub Pages works: Settings → Pages → deploy from the `main` branch, root folder. On a free GitHub plan the repo must be public for Pages.
2. Open the URL in **Chrome on Android** and tap **⋮ → Add to Home screen → Install**.
3. Launch it from the home-screen icon. It runs full-screen and works offline from then on.

Controls: D-pad to move (hold **B** to run), **A** to talk, interact and confirm, **B** to go back, **MENU** for your party, bag, Animondex, save and options. In battle, the controls turn into big Fight / Bag / Animon / Run buttons. A keyboard also works (arrows/WASD, Z = A, X = B, M = menu).

The game is played sideways, like a handheld console: on a phone, the first tap turns it full screen and locks it to landscape (D-pad on the left, A/B on the right). Prefer holding it upright? MENU → Options → Screen → Upright.

## Custom artwork

All 132 animons have painted artwork in [`art/animons/`](art/animons/). Any animon without an image falls back to its built-in code-drawn art. See [`ANIMONS.md`](ANIMONS.md) for the full roster with an image prompt for each animon, and [`art/animons/README.md`](art/animons/README.md) for the file format. Replace any `art/animons/<id>.png` and the game picks it up automatically.

## Project layout

```
index.html, css/game.css      Page and styles (phone-first)
manifest.webmanifest, sw.js   Installable app + offline cache
js/data/                      Types, moves, abilities, items, species, maps, locations
js/engine/                    Overworld, tiles, procedural animon art, input, audio
js/game/                      Battle engine, battle screen, menus, story, state/saves
tools/                        Roster generator, map validator, balance simulator, art contact sheet
```

Developer tools (Node 18+):

- `node tools/gen-roster.mjs` regenerates `ANIMONS.md` and `art/animons/prompts.csv`.
- `node tools/validate-maps.mjs` checks every map: connectivity, exits, NPC placement, and that every species can be obtained.
- `node tools/sim.mjs 30 500` runs 500 simulated level-30 battles and reports turn counts (balance check).
- `tools/sheet.html?from=1&to=132` shows all code-drawn animons on one page.

No build step and no dependencies: it's plain ES modules.
