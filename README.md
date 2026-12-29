# Black Stone Fuel (v24)

English / Arabic calorie tracker PWA — **100% standalone, zero API keys, zero setup.** Default **English (`LTR`)** with instant Arabic (`RTL`) toggle.

## What's New in v24
- **Version:** `v24` (`bsfuel-v24`), built `2026-12-28 19:46 UTC`.
- **Clean Modern Typography:**
  - **English (`en` / `ltr`):** **`Inter`** (400–800) with crisp system sans fallback (`SF Pro`, `system-ui`, `Segoe UI`), tight bold headings (`-0.02em`), tracked uppercase micro-labels (`0.08em`), and **`tabular-nums`** for aligned calorie, macro, weight, and calendar figures.
  - **Arabic (`ar` / `rtl`):** **`IBM Plex Sans Arabic`** (400–700) with zero uppercase letter-spacing and comfortable `1.5` line-height.
  - Replaced `Playfair Display`, `Tinos`, and `Amiri` across `index.html`, `privacy.html`, `style.css`, and PDF canvas rendering.
- **Full Anti-Clipping & Sizing Audit:** Removed forced `white-space: nowrap; overflow: hidden` clipping on `.tile`, `.chip`, `.go`, `.tl b`, `.tl small`, and `.up-time`/`.up-sub`; added `min-width: 0` on flex text children, `flex-shrink: 0` on icons/badges, comfortable mobile padding (`360px`–`390px`), and raised `fit()` minimum font floor to `11.5px`.
- **All v16 features preserved:** Zero-key one-screen Photo Helper (`BarcodeDetector` → Open Food Facts + Google Lens share sheet + combined 166-item & live search), sleek Update & Quick-Controls Pill Card (`EN | AR` + `lb/oz | kg/g` + `↻` live GitHub update check), simplified Saved Data dropdown, and `privacy.html`.

## Verify Locally
```bash
node --check app.js
node --check sw.js
node check.js
```
