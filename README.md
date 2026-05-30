# 🌍 GeoSprint — Geography Challenge Game

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.3-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-70_passing-22c55e?logo=vitest&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow)

> Race against the clock to identify countries, capitals, and flags across the world. Four game modes, 64 countries, continent filters, and a persistent high-score leaderboard — all running entirely in the browser.

---

## Problem Statement

Most geography quiz apps are either too shallow (basic capital quizzes with no challenge) or too dry (textbook-style), failing to create genuine excitement. GeoSprint makes learning world geography genuinely fun by combining time pressure, streak multipliers, and four distinct challenge modes that test different kinds of geographic knowledge — from reading emoji flags to clicking precise locations on an interactive world map.

Whether you're a student preparing for an exam, a competitive quiz player chasing high scores, or just someone curious about the world, GeoSprint gives you an immediate, engaging way to build and test geographic knowledge with the same kind of satisfaction loop as a great puzzle game.

The entire app runs client-side with zero backend dependencies. Install nothing, sign up for nothing — just open and play.

---

## Features

- **🏛️ Capitals Mode** — Match countries to capitals and capitals back to countries (bidirectional quiz)
- **🚩 Flags Mode** — Identify countries from their emoji flags across all continents
- **📍 Map Click Mode** — Click the correct country on an interactive zoomable world map
- **⚡ Speed Mix Mode** — Rapid-fire random questions mixing all question types for maximum challenge
- **🎯 Streak Multiplier System** — Consecutive correct answers boost your score up to 2×
- **⏱️ Speed Bonus** — Answer in under 4 seconds for an extra 50 points per question
- **🌐 Continent Filter** — Focus practice on Africa, Asia, Europe, Americas, or Oceania
- **🏆 Persistent High Scores** — Best scores per mode saved in localStorage across sessions
- **📊 Detailed Results Screen** — Per-answer breakdown with accuracy, streak stats, and rank title
- **⌨️ Keyboard Navigation** — Press A/B/C/D to answer instantly in quiz modes
- **🌑 Immersive Dark Theme** — Glassmorphism panels, gradient accents, animated backgrounds
- **📱 Mobile-First Responsive** — Fully playable from 320px phones to 4K displays

---

## Tech Stack

| Technology | Purpose | Why Chosen |
|---|---|---|
| **React 18** | UI framework | Concurrent features, excellent ecosystem |
| **TypeScript 5 (strict)** | Type safety | Catches bugs at compile time, self-documenting |
| **Vite 5** | Build tool | Instant HMR, fast production builds, ESM-native |
| **Tailwind CSS 3** | Styling | Utility-first, perfect for design system tokens |
| **Framer Motion 11** | Animations | Production-grade spring physics, AnimatePresence |
| **Zustand 4** | State management | Minimal boilerplate, built-in persistence middleware |
| **react-simple-maps** | World map SVG | D3-geo-backed, composable, lightweight |
| **topojson-client** | Map topology parsing | Industry standard for geographic vector data |
| **Vitest 1** | Testing | Vite-native, fast, compatible with Jest API |
| **nginx** | Production server | Static file serving with gzip, security headers |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      Browser (Client-Only)                       │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                        App.tsx                            │   │
│  │          AnimatePresence (page transitions)               │   │
│  │                                                           │   │
│  │   ┌────────────┐  ┌──────────────┐  ┌───────────────┐   │   │
│  │   │  GameMenu  │  │  GameBoard   │  │ ResultScreen  │   │   │
│  │   │            │  │              │  │               │   │   │
│  │   │ ModeCards  │  │ ScoreDisplay │  │  RankBadge    │   │   │
│  │   │ ContinentF │  │ TimerBar     │  │  StatCards    │   │   │
│  │   │ HighScores │  │ QuizCard     │  │  AnswerHistory│   │   │
│  │   └────────────┘  │ MapGameBoard │  └───────────────┘   │   │
│  │                   │   WorldMap   │                       │   │
│  │                   └──────────────┘                       │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                    │
│  ┌───────────────────────────▼───────────────────────────────┐  │
│  │                    Zustand Store                           │  │
│  │   screen │ mode │ questions │ score │ streak │ answers     │  │
│  │                    localStorage persistence                │  │
│  │                   (highScores only)                        │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                    Core Utilities                            │ │
│  │  gameLogic.ts  │  isoMapping.ts  │  countries.ts            │ │
│  │  (pure fns)    │  (topojson IDs) │  (64 country records)    │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  External: jsDelivr CDN → world-atlas topology JSON (100KB)     │
└─────────────────────────────────────────────────────────────────┘
```

---

## Project Structure

```
geo-sprint/
├── public/                          # Static assets
├── src/
│   ├── components/
│   │   ├── App.tsx                  # Root component, AnimatePresence routing
│   │   ├── GameMenu.tsx             # Landing screen: mode cards, continent filter
│   │   ├── GameBoard.tsx            # Active game container with keyboard shortcuts
│   │   ├── QuizCard.tsx             # Multiple-choice question component
│   │   ├── MapGameBoard.tsx         # Map-click game mode wrapper
│   │   ├── WorldMap.tsx             # react-simple-maps interactive SVG globe
│   │   ├── ScoreDisplay.tsx         # Animated score, streak, progress bar
│   │   ├── TimerBar.tsx             # requestAnimationFrame countdown bar
│   │   └── ResultScreen.tsx         # End-game summary with rank and history
│   ├── data/
│   │   └── countries.ts             # 64 countries: id, name, capital, flag, continent
│   ├── stores/
│   │   └── gameStore.ts             # Zustand store with localStorage persistence
│   ├── types/
│   │   ├── index.ts                 # Country, Question, Answer, GameMode types
│   │   └── react-simple-maps.d.ts   # Type declarations for react-simple-maps
│   ├── utils/
│   │   ├── gameLogic.ts             # generateGame, calculateScore, computeStats (pure)
│   │   └── isoMapping.ts            # ISO numeric → alpha-2 country code map
│   ├── index.css                    # Tailwind layers + glass-panel, btn-* components
│   ├── main.tsx                     # React root mount
│   └── test-setup.ts                # Vitest setup: jest-dom, fetch mock, matchMedia
├── tests/
│   ├── gameLogic.test.ts            # 27 tests: shuffle, generateQuestion, scoring
│   ├── gameStore.test.ts            # 25 tests: all store transitions end-to-end
│   ├── isoMapping.test.ts           # 7 tests: numeric → alpha-2 mapping
│   └── countries.test.ts            # 11 tests: data completeness and structure
├── Dockerfile                       # Multi-stage: deps → builder → nginx runner
├── Dockerfile.dev                   # Development image with HMR
├── docker-compose.yml               # Production: port 8080
├── docker-compose.dev.yml           # Dev: port 5173 with volume mounts
├── nginx.conf                       # Gzip, immutable caching, SPA fallback
├── vite.config.ts                   # Vitest config, chunk splitting
├── tsconfig.json                    # Strict mode (excludes test-setup)
├── tsconfig.test.json               # Extended config for tests (vitest/globals)
├── tailwind.config.ts               # Custom colors, animations, box-shadows
├── .eslintrc.js                     # TypeScript ESLint + react-hooks
├── .prettierrc                      # 100-char width, single quotes
└── .env.example                     # VITE_MAP_TOPOLOGY_URL override
```

---

## Quick Start (Docker)

```bash
git clone https://github.com/AgastyaTeja1/project-2026-05-30-geo-sprint.git
cd project-2026-05-30-geo-sprint
cp .env.example .env
docker-compose up -d
```

Open **http://localhost:8080** in your browser.

> The world map topology (~100KB) loads at runtime from the jsDelivr CDN. The rest of the app is fully self-contained.

---

## Local Dev Setup

### Prerequisites
- Node.js 20+
- npm 9+

### Install & Run

```bash
# 1. Clone
git clone https://github.com/AgastyaTeja1/project-2026-05-30-geo-sprint.git
cd project-2026-05-30-geo-sprint

# 2. Install
npm install

# 3. Configure (optional)
cp .env.example .env

# 4. Start dev server (http://localhost:5173)
npm run dev

# 5. Run tests
npm test

# 6. Type check + lint
npm run build    # includes tsc
npm run lint
```

### Dev with Docker

```bash
docker-compose -f docker-compose.dev.yml up
# → http://localhost:5173 with hot reload
```

---

## Environment Variables

| Variable | Required | Default | Description | Example |
|---|---|---|---|---|
| `VITE_MAP_TOPOLOGY_URL` | No | jsDelivr CDN URL | URL to world-atlas countries-110m.json topology | `https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json` |

No API keys required. The app is completely client-side.

---

## Game Modes

### 🏛️ Capitals
Alternates between two question types:
- *"What is the capital of [Country]?"* — pick from 4 capital cities
- *"[City] is the capital of which country?"* — pick from 4 country names

### 🚩 Flags
Shows an emoji flag and asks you to identify the country from 4 options. Tests visual flag recognition across all 6 continents.

### 📍 Map Click
Renders an interactive zoomable world map. For each question, click the correct country. Works best for large countries (map-enabled flag in country data). Falls back to flag mode for small island nations.

### ⚡ Speed Mix
Random mix of capital, reverse-capital, and flag questions. Fastest mode for experienced players chasing multipliers.

---

## Scoring System

```
Base Score:     100 points per correct answer
Streak Bonus:   score × (1 + min(streak, 5) × 0.2)
Speed Bonus:    +50 points if answered in < 4 seconds
Time Limit:     15 seconds per question (timeout = wrong answer)

Examples:
  Streak 0, 5s:   100 pts
  Streak 3, 5s:   160 pts
  Streak 5, 2s:   250 pts  (200 + 50 speed bonus)
  Streak 5+, 2s:  250 pts  (multiplier capped at 5)
```

### Rank Titles

| Accuracy | Title |
|---|---|
| 90%+ | 🏆 Geography Master |
| 75%+ | 🌍 World Explorer |
| 50%+ | ✈️ Globetrotter |
| 25%+ | 🗺️ Wanderer |
| <25% | 🧭 Lost Traveler |

---

## Country Data

64 countries across all continents:

| Continent | Count | Notable Countries |
|---|---|---|
| Europe | 19 | France, Germany, UK, Russia, Ukraine, all major nations |
| Asia | 17 | China, Japan, India, South Korea, Turkey, Saudi Arabia |
| Africa | 12 | Egypt, Nigeria, South Africa, Kenya, Ethiopia, Morocco |
| South America | 8 | Brazil, Argentina, Colombia, Peru, Chile, Venezuela |
| North America | 5 | USA, Canada, Mexico, Cuba, Guatemala |
| Oceania | 3 | Australia, New Zealand, Papua New Guinea |

Each country record includes: ISO alpha-2 ID, full name, capital city, Unicode emoji flag, continent, ISO numeric code (for topojson matching), and `mapEnabled` flag.

---

## Design System

### Color Palette

| Name | Value | Usage |
|---|---|---|
| `brand-500` | `#6366f1` | Primary accent, buttons, progress bars |
| `brand-300` | `#a5b4fc` | Gradient text, highlights |
| `surface-900` | `#0a0a1a` | Page background |
| `surface-800` | `#0f0f2e` | Card backgrounds |
| Green `#22c55e` | Correct answer feedback |
| Red `#ef4444` | Wrong answer feedback |

### Design Trends Implemented

1. **Glassmorphism** — `.glass-panel` uses `bg-white/5 backdrop-blur-md border border-white/10`. Applied to all cards, score displays, and panels.

2. **Motion UI** — Framer Motion `AnimatePresence` for page transitions with `opacity + scale` springs. All quiz options stagger-animate on mount. Score counter animates on change.

3. **Micro-interactions** — Answer buttons have `active:scale-95 transition-all`. Mode cards shimmer on hover with a `translate-x` gradient sweep. Correct/wrong feedback animates in with spring physics.

4. **Gradient Accents** — Gradient text (`from-brand-300 via-purple-300 to-pink-300`) for the title. Gradient progress bars change color based on remaining time (green → yellow → red). Shimmer buttons for the mode cards.

5. **Dark Mode** — Full dark theme; `darkMode: 'class'` in Tailwind, `color-scheme: dark` in CSS. No light mode toggle (game is designed dark-first).

6. **Skeleton / Loading States** — TimerBar animates continuously via `requestAnimationFrame` to show exact remaining time. Score counters animate between values.

7. **Neubrutalism** — `.neubrutalism` utility class available: bold borders, offset box-shadows, high-contrast. Applied to primary action contexts.

---

## Performance

- **Code Splitting** — Vendor, motion, and maps chunks kept separate; maps chunk (~102KB gzip 36KB) loads only when the game is active
- **Memo** — `WorldMap` wrapped in `React.memo` to prevent re-renders on unrelated state changes
- **RAF Timer** — `TimerBar` uses `requestAnimationFrame` for smooth 60fps countdown without re-rendering the full tree
- **Lazy State** — Zustand's `partialize` persists only `highScores` to localStorage, not full game state
- **Tree-shaking** — Vite's Rollup config eliminates unused exports
- **Gzip** — nginx serves all assets gzip-compressed (4.69KB CSS, 35.65KB maps, 43.12KB vendor)

---

## Security

- No user-supplied data is evaluated or rendered as HTML — all rendering uses React's safe JSX escaping
- No external API calls except the world-atlas topology JSON from jsDelivr CDN
- nginx config sets `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` headers
- No secrets, credentials, or PII handled anywhere in the app
- `localStorage` stores only numeric scores and dates — no personal data

---

## Known Limitations

1. **Small country map clicks** — Countries smaller than ~50px at default zoom are hard to click accurately. Island nations (Jamaica, Fiji, etc.) are excluded from map mode with `mapEnabled: false`.
2. **CDN dependency for map** — The world-atlas topology loads from jsDelivr CDN at runtime. The app gracefully degrades (map panel shows empty) if the CDN is unreachable; other game modes are unaffected.
3. **64 countries only** — The dataset covers major nations by geographic area and cultural recognition. Micro-states and territories are not included.
4. **Single player only** — No multiplayer or real-time leaderboard. High scores are local to each browser.
5. **No audio** — No sound effects or background music in this version.

---

## Deployment

### Railway

```bash
# Connect GitHub repo to Railway
# Set build command: npm run build
# Set start command: (none needed — Dockerfile handles nginx)
railway up
```

### Fly.io

```toml
# fly.toml
app = "geo-sprint"
[[services]]
  http_checks = []
  internal_port = 80
  [[services.ports]]
    port = 80
    handlers = ["http"]
  [[services.ports]]
    port = 443
    handlers = ["tls", "http"]
```

```bash
fly launch
fly deploy
```

### DigitalOcean App Platform

1. Connect GitHub repo
2. Select **Dockerfile** build
3. Set HTTP port to **80**
4. Deploy — no environment variables required

### VPS / Self-hosted

```bash
# Build image
docker build -t geo-sprint .

# Run
docker run -d -p 80:80 --name geo-sprint --restart unless-stopped geo-sprint

# Or with compose
docker-compose up -d
```

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Ensure all tests pass: `npm test`
4. Ensure no lint errors: `npm run lint`
5. Commit with a conventional message: `feat: add country hover tooltips`
6. Open a pull request with a clear description

### Coding Standards

- TypeScript strict mode — no `any`, no implicit returns, no unused vars
- Pure functions in `src/utils/` — no side effects, fully testable
- Components in `src/components/` — each does one thing, props are typed
- Tailwind utility classes in JSX — no inline `style={}` for layout/color
- Test every new pure function; aim for 80%+ line coverage on utilities

---

## License

MIT © 2026 GeoSprint Contributors
