# Startup Tycoon — Browser Edition

A playable single-player startup management game built with React, TypeScript, Phaser 3 and Vite.

## What is included
- Walk around a small top-down office using WASD or arrow keys.
- Press **E** near the computer or project board to interact.
- Accept client contracts and deliver completed work for money and reputation.
- Hire frontend, backend, design and marketing teammates.
- Advance days; pay office rent and team salaries, with occasional random events.
- Upgrade your office and company level.
- Recent company activity journal.
- Autosave using browser LocalStorage and a New Game option.
- Responsive management interface for desktop and smaller screens.

## Run on Windows
1. Install Node.js (Node 20.19+ recommended; Node 22 or 24 is fine).
2. Extract this ZIP.
3. Open the extracted `startup-tycoon` folder in VS Code. It must contain `package.json`.
4. Open Terminal → New Terminal.
5. Run:
   ```powershell
   npm install
   npm run dev
   ```
6. Open the localhost URL printed by Vite (usually `http://localhost:5173`).

To make a production build: `npm run build`.

## Controls
- **W A S D** or **Arrow keys** — move
- **E** — interact when near the computer/project board
- Dashboard buttons — advance day, manage contracts, hire and upgrade

## Notes
This is a frontend-only game build. Progress is saved on the current browser/device. It does not yet include online accounts, a Node/Express API, MySQL, multiplayer, or cloud saves; those are future expansions. Phaser draws the office; React handles the management UI and game state.
