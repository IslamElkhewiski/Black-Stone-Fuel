# Black Stone Fuel (v31 — Nationwide US Edition)

English / Arabic calorie tracker PWA — **default English (`LTR`)** with instant Arabic (`RTL`) toggle, zero backend, and **all personal data stored locally on your device**.

## What's New in v31
- **Version:** `v31` (`bsfuel-v31`), built `2026-12-30 23:15 UTC`.
- **100% US Nationwide Built-In Catalog:** Removed all Egyptian-specific built-in dishes and the old `All / US / Egyptian` filter bar. Past user-logged history in `bsfit2` remains completely untouched.
- **Brand-First Live Restaurant Menu Explorer (`us-menus.js`):**
  - 18 popular & trending nationwide US chains: **McDonald's, Taco Bell, Jack in the Box, Dave's Hot Chicken, In-N-Out, Chick-fil-A, Chipotle, KFC, Panda Express, El Pollo Loco, Subway, Starbucks, Wendy's, Burger King, Popeyes, Raising Cane's, Wingstop, Panera Bread**.
  - Tap any brand (or type **any** custom restaurant name) to fetch a structured **live menu list** via Gemini + **Google Search grounding** (`tools: [{ google_search: {} }]`), complete with in-menu category filter, search box, and clickable source links (`groundingChunks`).
  - Automatic 1-time fallback retry without grounding if your key/tier rejects it (clearly labeled *"AI estimate — live web search unavailable on this key"*). Zero stale hardcoded restaurant calorie items.
- **Enhanced AI Photo / Package Scanner (`photo.js`):**
  - Returns container/portion metadata (`unit_type`, `serving_g`, `servings_per_package`, `package_g`, `kcal_per_serving`, `kcal_per_package`).
  - One-tap portion buttons on the review card: **`1 pkg / bag`**, **`½ bag`**, **`1 serving`**, **`1 piece`**, **`oz`**, **`g`** with multiplier and zero-drift base grams.
- **All `v28`–`v30` fixes preserved:** `Check & Save` + `Auto AI`, PDF `wrapCanvasText`/`room()`, `clamp()` ring/cards, `rawBase`/`cupBase`, `bsfuel_combos`, and `bsfuel_gemini_key` excluded from backups.

## Verify Locally
```bash
node --check *.js
node check.js
```
