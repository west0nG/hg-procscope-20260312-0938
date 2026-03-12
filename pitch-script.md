# Pitch Script: ProcScope

## Hook

A game developer at a Hacker News thread said something that stopped me cold: "I would have moved on without really toying with the values." They had a procedural dungeon generator. They wanted to tune it. But the loop — edit, compile, launch, observe — was just long enough that they gave up. And a worse dungeon shipped.

> Speaker note: [Deliver slowly. Let the quote land. Pause 2 seconds after "they gave up." Then look up and say quietly:] "That quit-point is everywhere in game development."

Source: Hacker News discussion on hot-reload tooling for procedural generation, corroborated by GameDev.net — "Slow Iteration Times": https://www.gamedev.net/tutorials/programming/general-and-gameplay-programming/slow-iteration-times-ask-editor-iteration-profiler-iep-why-r5606/

---

## Problem

Every indie developer writing a procedural generation algorithm — a cave generator, a dungeon builder, a terrain system — faces the same grind. You change one number. You wait 2 to 5 minutes. You look at the output. You change another number. You wait again. There are no tools built for this. So developers build their own: terminal test harnesses, hot-reload scripts, custom preview rigs. That work doesn't ship in their game. It's just tax. And the real cost isn't the wait time — it's the experiments they don't run. The parameter combinations they never try. The better levels that never get made.

> Speaker note: [Build pace through the list of workarounds. Hit "custom preview rigs" with a small head-shake — like you've seen it yourself. Slow down for the final two sentences — those are the emotional core.]

---

## Solution

ProcScope is a browser-based live preview studio for procedural generation algorithms. You paste your JS generation function into the editor. ProcScope auto-detects your parameters, renders nine simultaneous canvas previews using different random seeds, and gives you real-time sliders to tune values live. No compile step. No engine required. Parameter to visual in under two seconds.

But the real differentiator is the AI layer. One click sends all nine generated maps to an LLM, which scores each layout on coherence, variety, and playability — and tells you *which direction* to move each parameter. Not just "this looks bad." But "increase splitRatio — your rooms are too isolated."

> Speaker note: [Land "under two seconds" with a beat. Let it contrast with the 2-5 minutes from the Problem. Then shift energy slightly upward for the AI layer reveal — this is the new thing.]

---

## Our Demo

Open ProcScope in a browser — no install, no signup. The left panel shows a Monaco code editor pre-loaded with a cellular automata cave generator. The right panel shows a 3×3 grid of cave maps, already rendering nine different seeds. Drag the `fillChance` slider — the entire grid redraws in real time. Drag `birthThreshold` — watch the caves morph from sparse to solid.

When you're ready, click "Analyze with AI." Three progress bars appear: Coherence, Variety, Playability — each scored 0 to 100. Below them, directional suggestions: "↑ increase birthThreshold — corridors are too narrow for navigation." One canvas tile gets a green highlight — the AI's pick for the best seed. When you've found your settings, hit "Copy Parameters" — JSON to clipboard, ready to paste back into your engine.

> Speaker note: [During the demo section, actually do this live. Start with the default cave generator already visible. Drag a slider first — let the instant visual update make its own argument before you say a word. Then click Analyze.]

---

## Closing

The quit-point that developer hit — "I would have moved on" — it's a solvable problem. ProcScope compresses a 2-to-5-minute iteration cycle into two seconds, and adds an AI advisor that closes the feedback loop entirely. Better tools make better games. We built the tool.

> Speaker note: [Slow down for "better tools make better games." It's the thesis. Then "We built the tool" — short, direct, stop. Don't add anything after it.]
