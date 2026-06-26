# ✦ Inkforge — AI Content Studio

> Generate blog posts, LinkedIn posts, and tweet threads simultaneously from a single topic.

Built with **React + Vite**, **Node/Express**, and **Google Gemini 1.5 Flash**.

---

## Features

- **3 formats, 1 click** — Blog post (~700 words), LinkedIn post (with hashtags), and a 5-tweet thread generated at the same time
- **3 tone modes** — Professional, Casual, Funny
- **Platform selector** — Choose which formats you need
- **Copy to clipboard** — Per-card copy button for instant use
- **Regenerate single format** — Redo just one card without touching the others
- **Tweet character counter** — Live green / yellow / red indicator per tweet
- **Deep space UI** — Animated orb loader, drifting glow backgrounds, staggered card reveal

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite |
| Backend | Node.js, Express |
| AI | Google Gemini 1.5 Flash |
| Styling | Plain CSS with CSS variables |

---

## Project Structure

```
inkforge/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ContentCard.jsx   # Output card with copy + regen
│   │   │   └── LoadingOrb.jsx    # Animated step-progress loader
│   │   ├── App.jsx               # Main app state + layout
│   │   └── index.css             # Design system (CSS variables)
│   ├── index.html
│   └── vite.config.js            # Proxy /api → :3001
│
├── server/                  # Node + Express backend
│   ├── routes/
│   │   └── generate.js      # POST /api/generate + /api/generate/single
│   ├── utils/
│   │   └── buildPrompt.js   # Prompt engineering logic
│   └── index.js
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- A free [Google Gemini API key](https://aistudio.google.com/app/apikey)


### 1. Set up the server

```bash
cd server
npm install
npm run dev
```

Create a `.env` file inside `server/`:

```env
GEMINI_API_KEY=your_api_key_here
PORT=3001
```

### 2. Set up the client

```bash
cd ../client
npm install
npm run dev
```

### 3. Open the app

Visit [http://localhost:5173](http://localhost:5173)

The Vite dev server proxies `/api` requests to Express on port `3001` — no CORS issues.

---

## How It Works

```
User inputs topic + tone + platforms
        ↓
Express receives POST /api/generate
        ↓
buildPrompt.js constructs a structured prompt
that forces Gemini to return strict JSON
        ↓
Gemini 1.5 Flash generates all 3 formats
        ↓
Server strips markdown fences, parses JSON, returns it
        ↓
React renders ContentCard for each platform
with copy + regenerate controls
```

### Prompt Engineering

The core skill in this project is `server/utils/buildPrompt.js`. It:
- Injects tone guides (e.g. "authoritative, polished, data-driven" for professional)
- Gives each platform exact specs (word counts, structure, character limits)
- Forces a strict JSON schema response with no preamble
- Strips any residual markdown fences before parsing

---

## Key Learnings

- **Prompt engineering for structured output** — How to guarantee JSON from an LLM
- **Multi-format generation** — One prompt, three very different content formats
- **Express API design** — Route separation, error handling, JSON sanitization
- **React state patterns** — Handling loading / error / success / per-card regen states
- **Clipboard API** — `navigator.clipboard.writeText` with visual feedback

---

## 👤 Author
Anushri — [Anushri2717](#) 

