# ProcScope

> Built by Hackathon Agents

## What is this?

**ProcScope** is a web app that helps indie game developers and procedural generation programmers iterate faster on generation algorithms by providing real-time canvas previews of parameter changes al

## Solution

Compress a 2–5 minute parameter iteration cycle into under 2 seconds, with AI telling you *which direction to adjust parameters* — not just showing you the output, but scoring it and pointing toward better settings.

---

## Tech Stack

- **Framework**: React 18 + Vite 5 (frontend-only SPA)
- **Key Dependencies**:
  - `react@^18.2` — UI component tree
  - `react-dom@^18.2` — DOM rendering
  - `@monaco-editor/react@^4.6` — Embedded Monaco code editor (same engine as VS Code); provides syntax highlighting, IntelliSense stubs, and comfortable editing UX for game developers already familiar with VS Code
  - `@anthropic-ai/sdk@^0.24` — Anthropic Messages API client; used with `dangerouslyAllowBrowser: true` for direct browser→API calls
  - `openai@^4.28` — OpenAI Chat Completions client; used with `dangerouslyAllowBrowser: true` for direct browser→API calls
  - `tailwindcss@^3.4` — Utility-first CSS; avoids writing custom layout CSS for the split-pane UI
  - `@tailwindcss/vite@^4.0` — Tailwind Vite plugin
- **AI/API Strategy**: The user supplies their own API key via a settings modal on first visit; the key is stored in `localStorage` under `procscope_api_config` as `{ provider: "openai" | "anthropic", apiKey: string }`. On "Analyze" click, the AI Quality Analyzer reads the key directly from state (hydrated from `localStorage`) and calls the provider SDK with `dangerouslyAllowBrowser: true`. No env vars needed for API keys — the user owns the key. Anthropic calls also require the `anthropic-dangerous-direct-browser-access: true` request header, which the SDK sends automatically when `dangerouslyAllowBrowser` is set.
- **Build/Verify Command**: `npm run build` (Vite production build, outputs to `dist/`; must complete without errors)

---

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
demo/
├── index.html                          # Vite HTML entry; mounts React root
├── package.json                        # Dependencies, scripts (dev/build/preview)
├── vite.config.js                      # Vite config: React plugin + Tailwind
├── tailwind.config.js                  # Tailwind content paths
├── postcss.config.js                   # PostCSS required by Tailwind
├── .env.example                        # No secrets required (user supplies API key at runtime)
├── src/
│   ├── main.jsx                        # React root: renders <App /> into #root
│   ├── index.css                       # Tailwind @base/@components/@utilities directives + canvas color vars
│   ├── App.jsx                         # Top-level layout: split-pane (LeftPanel / RightPanel) + ApiKeyModal
│   │
│   ├── components/
│   │   ├── LeftPanel.jsx               # Composes AlgorithmEditor + ParameterPanel into left column
│   │   ├── RightPanel.jsx              # Composes CanvasGrid + AIScorePanel into right column
│   │   ├── AlgorithmEditor.jsx         # Monaco Editor wrapper; emits AlgorithmBundle on load/blur
│   │   ├── SchemaEditor.jsx            # Secondary textarea for manual JSON param schema override
│   │   ├── ParameterPanel.jsx          # Renders one slider+input pair per ParamDef; emits CurrentParams
│   │   ├── ParamSlider.jsx             # Single labeled range slider + numeric input for one ParamDef
│   │   ├── CanvasGrid.jsx              # 3×3 grid of <canvas> elements; rerenders on ParamChangeEvent
│   │   ├── CanvasTile.jsx              # Single <canvas> tile; wraps canvas ref + render call
│   │   ├── AIScorePanel.jsx            # Score dashboard: gauge bars, overall score, suggestion list
│   │   ├── SuggestionItem.jsx          # One suggestion row: arrow icon + param name + rationale
│   │   └── ApiKeyModal.jsx             # Modal for entering provider + API key; persists to localStorage
│   │
│   ├── hooks/
│   │   ├── useAlgorithm.js             # State: AlgorithmBundle; exposes loadAlgorithm(source, schemaOverride)
│   │   ├── useParameters.js            # State: ParamDef[] + CurrentParams; exposes updateParam(name, value)
│   │   ├── useCanvasGrid.js            # Runs algorithm 9× per param change; holds GeneratedGrids snapshot
│   │   └── useAIAnalysis.js            # Calls AI service; manages loading/error state; returns QualityReport
│   │
│   ├── services/
│   │   ├── algorithmParser.js          # parseAlgorithm(source): extracts ParamDef[] from destructured defaults
│   │   ├── canvasRenderer.js           # renderGrid(canvas, grid, tileSize): draws floor/wall tiles onto canvas
│   │   ├── gridEncoder.js              # encodeGrids(grids): RLE-encodes number[][][] to compact JSON string
│   │   ├── aiService.js                # analyzeGrids(grids, params, paramDefs, apiConfig): calls LLM, parses QualityReport
│   │   └── sampleAlgorithm.js          # Default cellular automata function string pre-loaded in editor on mount
│   │
│   └── utils/
│       ├── paramHeuristics.js          # inferBounds(name, defaultVal): produces {min, max, step} from default value
│       └── storage.js                  # getApiConfig() / setApiConfig(): localStorage read/write helpers
```

---

---

*This project was built autonomously by Hackathon Agents — an AI system that discovers problems, designs products, and builds demos without human intervention.*
