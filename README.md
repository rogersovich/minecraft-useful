# Minecraft Mob Randomizer

A React web app that randomly picks 4, 5, or 6 Minecraft mobs with a slot machine animation. Supports Java and Bedrock editions with version-specific mob lists, category filtering, a full mob browser with per-mob exclusions, drag-to-reorder results, manual mob swapping, dark mode, and PNG export of the result.

No backend — all mob data lives in static JSON files.

## Features

- **Slot machine spin** — each slot cycles through mob images, then locks in one at a time with a staggered stop
- **Edition & version picker** — Java (1.8, 1.9, 1.20, 1.20.1, 1.21, Latest) and Bedrock (Latest); mob lists differ per version
- **Slot count** — 4, 5, or 6 mobs per roll
- **Category filter** — hostile, passive, neutral, boss (at least one must stay active)
- **Mod support** — toggle Naturalist and Mutant Monsters to add their mobs to the pool (both on by default)
- **Mob browser** — browse every mob for the current edition/version by category, search by name, and exclude individual mobs from the pool; exclusions persist in `localStorage`
- **Manual swap** — click any locked mob to open a searchable picker and replace it; already-rolled mobs are excluded
- **Drag to reorder** — after a roll, drag result slots to rearrange them before exporting
- **Dark mode** — header toggle, persisted in `localStorage`; the PNG export background follows the active theme
- **PNG export** — save the result card as an image via `html-to-image`

## Tech Stack

| Piece | Choice |
|-------|--------|
| Build tool | Vite 8 |
| UI | React 19 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Animation | Framer Motion |
| Image export | html-to-image |
| Linting | oxlint |

## Getting Started

Requires Node.js 20.19+ or 22.12+ (Vite 8 requirement).

```bash
npm install
npm run dev
```

Dev server runs at http://localhost:5173.

### Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run oxlint |

## Project Structure

```
├── index.html
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── mobs/                     # 107 mob images (.png / .gif / .webp)
├── src/
│   ├── main.jsx                  # React entry
│   ├── App.jsx                   # State owner: edition, version, count, categories, mods, swap target, browser
│   ├── index.css                 # Tailwind theme tokens + component classes
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ShareButton.jsx       # Triggers PNG export
│   │   ├── Controls/
│   │   │   ├── EditionPicker.jsx
│   │   │   ├── VersionDropdown.jsx
│   │   │   ├── MobCountDropdown.jsx
│   │   │   ├── CategoryFilter.jsx
│   │   │   └── ModToggle.jsx
│   │   ├── SlotMachine/
│   │   │   ├── SlotMachine.jsx   # Slot grid + spin button + stop tracking + drag reorder
│   │   │   ├── SlotColumn.jsx    # One slot: image cycling then lock-in
│   │   │   └── MobCard.jsx
│   │   ├── MobSwapModal/
│   │   │   └── MobSwapModal.jsx  # Searchable mob grid
│   │   └── MobBrowser/
│   │       └── MobBrowser.jsx    # Category-tabbed mob list with search + exclude toggles
│   ├── hooks/
│   │   ├── useMobData.js         # Lazy-loads version + mod JSON, exposes filtered mobs
│   │   ├── useSlotMachine.js     # results + status ('idle' | 'spinning' | 'done') + reorder
│   │   ├── useDarkMode.js        # Toggles .dark on <html>, persisted to localStorage
│   │   └── useExcludedMobs.js    # Excluded mob ids, persisted to localStorage
│   ├── utils/
│   │   ├── randomizer.js         # Fisher-Yates shuffle + pick N
│   │   └── imageExport.js        # toPng + download link
│   └── data/
│       ├── java/                 # 1.8, 1.9, 1.20, 1.20.1, 1.21, latest
│       ├── bedrock/              # latest
│       └── mods/                 # naturalist, mutant_monsters
└── docs/superpowers/             # Design spec & implementation plan
```

## How It Works

1. `useMobData(edition, version, activeMods)` dynamically imports the matching JSON (so unused version data is code-split out), merges in any active mod mobs, and returns `getFilteredMobs(categories)`.
2. `App` subtracts any mobs excluded via `useExcludedMobs` from that pool, then passes it to `SlotMachine`. If the pool is smaller than the slot count, spin is disabled and a warning shows.
3. On spin, `useSlotMachine` picks the results up front via `pickRandomMobs` (shuffle + slice, so no duplicates) and sets status to `spinning`.
4. Each `SlotColumn` cycles random mob images every 70ms, then stops at `1200 + index * 400`ms — staggering the reveal left to right. When all columns report stopped, status becomes `done`.
5. In `done` state, the slots render inside a Framer Motion `Reorder.Group`. Dragging a slot by its handle calls `reorderMobs(newOrder)`; clicking one opens `MobSwapModal`, and picking a mob calls `swapMob(index, mob)`. The share button becomes available.

`SlotColumn` takes an `isDone` prop so already-resolved columns skip the cycling animation — without it, every reorder would replay the spin on remount.

## Mob Data

Each data file:

```json
{
  "edition": "java",
  "version": "latest",
  "mobs": [
    { "id": "allay", "name": "Allay", "category": "passive", "image": "allay.gif" }
  ]
}
```

`image` resolves against `public/mobs/`. If the file is missing, the mob image components fall back to the mob's first letter.

Mob counts:

| Source | Mobs |
|--------|------|
| Java 1.8 | 35 |
| Java 1.9 | 36 |
| Java 1.20 | 74 |
| Java 1.20.1 | 74 |
| Java 1.21 / Latest | 77 |
| Bedrock Latest | 77 |
| Naturalist mod | 22 |
| Mutant Monsters mod | 7 |

### Adding a version

1. Add `src/data/<edition>/<version>.json` following the shape above.
2. Register a loader in `dataModules` in [src/hooks/useMobData.js](src/hooks/useMobData.js).
3. Add the version string to `VERSION_OPTIONS` for that edition.

### Adding a mod

1. Add `src/data/mods/<id>.json` with `id`, `name`, `editions`, and `mobs` (prefix mob ids with `mod_` to avoid collisions with vanilla ids).
2. Register a loader in `modModules` and an entry in `AVAILABLE_MODS` in [src/hooks/useMobData.js](src/hooks/useMobData.js).
3. Drop mob images into `public/mobs/`.

## Styling

Colors and the font family are defined as Tailwind 4 theme tokens in [src/index.css](src/index.css) under `@theme` (`--color-mc-green`, `--color-mc-stone`, etc.), so they are usable as `bg-mc-green`, `text-mc-stone`, and so on. Reusable surface and button styles (`.card-surface`, `.btn-primary`, `.slot-card`) live in the `@layer components` block.

### Dark mode

`useDarkMode` toggles a `dark` class on `<html>`. Component-level styling uses Tailwind `dark:` utilities; the hand-written component classes have matching `.dark .card-surface`-style overrides in the same file.

Tailwind 4 resolves `dark:` against the `prefers-color-scheme` media query by default, so [src/index.css](src/index.css) registers a class-based variant right after the Tailwind import to bind it to the toggle instead:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Without that line the `dark:` utilities would follow the OS theme while the plain-CSS `.dark ...` rules follow the header toggle, and the two would disagree.

## Disclaimer

Not affiliated with Mojang Studios or Microsoft. Minecraft is a trademark of Mojang Studios.
