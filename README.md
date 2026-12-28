# Black Stone Fuel (v16)

English / Arabic calorie tracker PWA — **100% standalone, zero API keys, zero setup.** Default **English (`LTR`)** with instant Arabic (`RTL`) toggle.

## What's New in v16
- **Version:** `v16` (`bsfuel-v16`), built `2026-12-28 19:30 UTC`.
- **Zero API keys, zero setup:** Removed all Gemini API key forms, model inputs, and setup steps for a radically simpler everyday experience.
- **One-screen Photo Helper:**
  1. Saves/previews your photo locally right away (`bsfuel_pics`).
  2. Automatically checks for a barcode (`BarcodeDetector`) → live free lookup in **Open Food Facts**.
  3. Shows one clean sheet with **Search Photo (Google Lens / Share)**, a **single combined search box** (searches both the built-in 166-item DB and live Open Food Facts simultaneously), and **Save Photo & Enter Manually**.
- **Clean Update & Quick-Controls Pill Card:** Calendar tile (`DEC / 28`), live status dot + `v16`, build day/time, `Last update · checked <time>`, circular `↻` refresh button (`sw.js` `no-store` + `SKIP_WAITING`), and just **`EN | AR`** + **`lb/oz | kg/g`** toggles in the bottom strip.
- **Simplified Saved Data dropdown:** Export JSON, Import JSON, Check & fix data, Restore last auto-backup, Clear today's food, and Privacy & disclaimer.

## Publish on GitHub Pages
Upload every file here (keeping `icons` and `.github`, and making sure `icons/1` is deleted), then **Settings > Pages > Deploy from a branch > `main` / root > Save**.

## Verify Locally
```bash
node --check app.js
node --check sw.js
node check.js
```
