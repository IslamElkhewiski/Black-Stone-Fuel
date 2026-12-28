# Black Stone Fuel (v15)

English / Arabic calorie tracker PWA for phone, iPad, and computer — **100% standalone**, default **English (`LTR`)** with instant Arabic (`RTL`) toggle, zero backend required.

## What's New in v15
- **Version:** `v15` (`bsfuel-v15`), built `2026-12-28 18:57 UTC`.
- **Sleek Update & Quick-Controls Pill Card** (top of app, dark obsidian + warm gold):
  - Dynamic **calendar tile** generated from `APP_BUILD_ISO`.
  - Live status dot (`UP TO DATE` / `CHECKING…` / `UPDATE AVAILABLE` / `OFFLINE`), `v15` badge, build day/time, and real `Last update · checked <time>` tracked in `localStorage`.
  - Circular **↻ refresh button** with smooth spin animation that checks `./sw.js` live on GitHub Pages (`cache: "no-store"`), runs `reg.update()`, sends `SKIP_WAITING`, cleans old `bsfuel-*` caches, and reloads cleanly.
  - Compact bottom control strip with **EN | AR** language toggle, **lb/oz | kg/g** unit toggle, and **✦ Gemini** quick button (with green dot when an optional free key is saved on-device).
  - Flips cleanly between LTR (English default) and RTL (Arabic).
- **Free Gemini Photo Helper:** Direct link to `https://aistudio.google.com/apikey` with 2 simple steps to paste your free-tier key once (saved strictly in `localStorage`, never hardcoded, never exported in JSON).
- **Free Photo Search (zero key):** Immediate local photo preview, automatic `BarcodeDetector` → Open Food Facts lookup, and Web Share → Google Lens / Google Images / Bing Visual Search.

## Publish on GitHub Pages
1. Upload every file here, keeping the `icons` and `.github` folders (**make sure `icons/1` is deleted**).
2. **Settings > Pages > Deploy from a branch > `main` / root > Save.**

## Verify Locally
```bash
node --check app.js
node --check sw.js
node check.js
```

## Privacy & Disclaimer
Data stays in this browser (`localStorage`: `bsfit2`, `bsfuel_pics`, optional `bsfuel_ai_key` never exported). Calorie values are approximate; the product label is the reference. Not medical advice. See `privacy.html`.
