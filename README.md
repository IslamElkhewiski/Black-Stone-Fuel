# Black Stone Fuel (v14)

English / Arabic calorie tracker PWA for phone, iPad, and computer — **100% standalone**, default **English (`LTR`)** with instant Arabic (`RTL`) toggle, zero backend required.

متتبع سعرات وماكروز إنجليزي / عربي (PWA) للموبايل والآيباد والكمبيوتر — مستقل بالكامل بدون أي سيرفر خارجي.

## Build Info
- **Version:** `v14` (`bsfuel-v14`)
- **Build timestamp:** `2026-12-28 18:47 UTC`
- **Default language:** English (`en` / `ltr`), preserving any saved Arabic preference.
- **In-app Update button:** Located right below the language toggle (`v14 · 2026-12-28 18:47 UTC` + `↻ Update`). Checks `./sw.js` live on GitHub Pages with `cache: "no-store"`, sends `SKIP_WAITING` when a newer Service Worker is available, clears old `bsfuel-*` caches, and reloads cleanly.

## Publish on GitHub Pages
1. Create a repository and upload every file here, keeping the `icons` and `.github` folders (**make sure `icons/1` is deleted**).
2. **Settings > Pages > Deploy from a branch > `main` / root > Save.**
3. Open the link GitHub shows.
   - **iPhone / iPad:** Safari > Share > Add to Home Screen.
   - **Android / computer (Chrome, Edge):** menu > Install app.

## Free Photo Search & Lookup (No API Key Required)
When you snap or pick a food photo:
1. **Saved immediately locally** (`bsfuel_pics`) so you never lose it.
2. **Automatic barcode scan** via native `BarcodeDetector` (when supported) → live zero-key lookup in **Open Food Facts**.
3. If no barcode is detected, opens the **Free Photo Search** sheet:
   - **Search Open Food Facts (Free):** Search packaged food products by name or barcode directly inside the app.
   - **Share Photo to Google Lens:** Uses the Web Share API (`navigator.share({ files })`) on mobile where supported, plus quick links to **Google Lens**, **Google Images**, and **Bing Visual Search**.
   - **Log Manually:** Keeps your photo attached to the item.
4. **Optional Gemini AI key:** Tucked neatly inside the **Saved data & settings** dropdown (never required). Stored strictly on your device (`localStorage`: `bsfuel_ai_key`), never committed to GitHub, and never exported in JSON backups.

## Architecture
- `index.html`: App shell (`lang="en" dir="ltr"`), language/unit toggles, compact `v14` version & `↻ Update` bar, embedded logos, Google Fonts, jsPDF CDN, and footer link to `privacy.html`.
- `app.js`: All app logic, 166-item bilingual catalog, calorie/macro math, `localStorage` persistence & migration (`bsfit` -> `bsfit2`), collapsible Saved Data menu, Free Photo Search sheet, Open Food Facts lookup, optional Gemini REST helper, and `checkForUpdate()`.
- `style.css`: Responsive dark/gold theme with RTL/LTR support, collapsible dropdown menu, and version bar styling.
- `sw.js`: Service Worker (`bsfuel-v14`) with `install` precache (including `privacy.html`), `activate` cleanup of old `bsfuel-*` caches, `SKIP_WAITING` message handler, Stale-While-Revalidate for local GET requests, and network-only bypass for external API calls.
- `privacy.html`: Bilingual Privacy & Disclaimer page defaulting to English (`en` / `ltr`) with AR/EN toggle.
- `check.js`: Zero-dependency integrity, nutrition (Atwater), conversion, healing, migration, backup security, and v14 contract suite run by `.github/workflows/check.yml`.

## Verify Locally
```bash
node --check app.js
node --check sw.js
node check.js
```

## Data & Accuracy
- Data stays in this browser (`localStorage`: `bsfit2`, automatic recovery copies `bsfit2_prev` / `bsfit2_day`, and custom item photos `bsfuel_pics`).
- **Backup (`blackstone-fuel.json`)** optionally includes custom photos (`pics`) and **never** exports `bsfuel_ai_key`.
- Calorie values are approximate; the product label is the reference. Not medical advice. See `privacy.html`.
