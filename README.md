## What's New in 0.1.3
- **Version:** `0.1.3` (`bsfuel-0.1.3`), built `2026-12-31 20:30 UTC`.
- **Gemini Photo Scan Overhaul (`photo.js`, `us-menus.js`, `app.js`):** multi-model fallback (`404`/`429`/`5xx`/`400`), `maxOutputTokens: 2048` + `thinkingConfig`, white backdrop & progressive compression, HEIC/native MIME fallback, multi-item array/plate JSON parsing, request cancellation for consecutive scans, and input reset for re-picking the same photo.
- **Header Logo Fix:** Restored intact `img[0]` WebP logo (`16ffb0d674318879`).

# Black Stone Fuel (0.1.12 — Nationwide US Edition)

English / Arabic calorie tracker PWA — **default English (`LTR`)** with instant Arabic (`RTL`) toggle, zero backend, and **all personal data stored locally on your device**.

## Rule for AI assistants / قاعدة لأي موديل
Read `AI_INSTRUCTIONS.md` before editing.

## What's New in 0.1.12
- Every unit shows its weight in g and oz/lb.

## What's New in 0.1.9
- Pack check, second verification pass, unit guide, full reset (reset.js), one-time clean start.

## What's New in 0.1.8
- One numbered list per meal and drink; sachet weight in photo scan.

## What's New in 0.1.7
- Collapsible meal lists and a More menu.

## What's New in 0.1.6
- New colorful infographic day report PDF (report.js).

## What's New in 0.1.5
- Snap nutrition label button on estimated photo results.

## What's New in 0.1.4
- Photo scan: identify the product, then label → Open Food Facts → Google Search (paid key) → clearly marked estimate. The search tool is no longer dropped silently.

## What's New in 0.1.2
- Pump and more units.

## What's New in 0.1.1
- Delete a single item with Yes/No. Version format is now 0.1.1, 0.1.2, …

## What's New in 0.102
- Item search: retries, shows the real API error, web search link.

## What's New in 0.101
- New version numbering (0.101, 0.102, …).

## What's New in v43
- Editable summary, values after OK, weekly totals and history, cleaner PDF, medical note.

## What's New in v42
- Half / full teaspoon and tablespoon buttons with grams.

## What's New in v41
- Full menus removed: place + item (or photo) with size and combo choices.
- Home drinks added back.

## What's New in v40
- Quick add: restaurant + item name or photo, with up to 3 matches.

## What's New in v39
- Menu timeout fix: faster model, low thinking, shorter list, labeled estimate fallback.

## What's New in v38
- Fixed: Drinks & Cafes button did nothing.

## What's New in v37
- Gemini models updated to `gemini-3.8-flash` / `gemini-3.5-flash-lite` with automatic fallback on 404.
- Dishes opens the restaurant menu explorer; menus expire after 3 days.

## What's New in v36
- **Version:** `v36` (`bsfuel-v36`), built `2026-12-31 08:15 UTC`.
- **Direct API Key Links in Settings:** Added prominent direct links to Google AI Studio (`https://aistudio.google.com/apikey`) with 4-step EN/AR setup instructions and USDA signup (`https://fdc.nal.usda.gov/api-key-signup`) with `DEMO_KEY` fallback noted.
- **Redesigned Bilingual `How to use` (`help.js` / `GUIDE_DATA`):** Visual inline SVG icon badges, numbered steps, clear EN (`dir="ltr"`) & Egyptian AR (`dir="rtl"`) coverage of every feature, full button reference, and Medical Disclaimer.
- **Bilingual Footer:** Copyright, developer credit, logo alt text, and Privacy & Disclaimer link under the bottom logo now switch dynamically between English (`dir="ltr"`) and Arabic (`dir="rtl"`) on load and language toggle.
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
