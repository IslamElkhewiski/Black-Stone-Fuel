# Black Stone Fuel (v30 — Live US Edition)

English / Arabic calorie tracker PWA — **default English (`LTR`)** with instant Arabic (`RTL`) toggle, zero backend, and **all personal data stored locally on your device**.

## What's New in v30
- **Version:** `v30` (`bsfuel-v30`), built `2026-12-30 17:50 UTC`.
- **Live Online Restaurant Lookup (`us-menus.js`):**
  - Removed all 56 stale hardcoded restaurant menu items (zero outdated calorie lists!).
  - Pick a quick-fill chain pill (`McDonald's`, `Taco Bell`, `KFC`, `Chick-fil-A`, `Chipotle`, `In-N-Out`, `Subway`, `Starbucks`) or type **any** restaurant name + your exact meal & customizations.
  - Queries Gemini with **Google Search grounding** (`tools: [{ google_search: {} }]`) to fetch current official published menu nutrition and displays clickable source links (`groundingChunks`).
  - Automatically retries once without grounding if your API key/tier doesn't support it, clearly labeling the result *"AI estimate (live web search unavailable on this key)"*.
- **One-Time Gemini Key Setup (`Check & Save` + `Auto AI`):**
  - Live `Check & Save` verification button with `AbortController` timeout (`Connected ✓ (Saved on this device)` or specific error).
  - Toggle **`Use AI automatically on photos`** (`bsfuel_gemini_auto`, default ON after verification) — snapping/picking a photo immediately runs Gemini Vision and opens the editable review card.
  - Keys and flags stay strictly local in `localStorage` and are never exported in JSON backups.
- **Preserved from v28/v29:** 44 US grocery staples + `All / US / Egyptian` filter, zero-drift US serving units (`g`, `oz`, `cup`, `tbsp`, `serving`), Saved Combos (`bsfuel_combos`), PDF wrap/`room()` pagination, responsive `clamp()` layout, and zero-drift `rawBase`/`cupBase`.

## Verify Locally
```bash
node --check *.js
node check.js
```
