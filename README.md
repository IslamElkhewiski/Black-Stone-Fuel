# Black Stone Fuel

Arabic / English calorie tracker PWA for phone, iPad, and computer — 100% standalone with zero backend required.

متتبع سعرات وماكروز عربي / إنجليزي (PWA) للموبايل والآيباد والكمبيوتر — مستقل بالكامل بدون أي سيرفر خارجي.

## Publish on GitHub Pages
1. Create a repository and upload every file here, keeping the `icons` and `.github` folders.
2. **Settings > Pages > Deploy from a branch > `main` / root > Save.**
3. Open the link GitHub shows.
   - **iPhone / iPad:** Safari > Share > Add to Home Screen.
   - **Android / computer (Chrome, Edge):** menu > Install app.

## Standalone Features (GitHub Pages)
- Built-in **166-item** bilingual database (116 food items + 50 drink items), US/metric units, daily targets, daily/weekly reports, PDF export, and JSON backup.
- **Zero-key online lookup (Open Food Facts):** Search packaged foods by name or barcode directly from the browser (`world.openfoodfacts.org`), with automatic barcode scanning from photos where `BarcodeDetector` is supported.
- **Optional on-device photo AI (Google Gemini API):** Enter your own Google Gemini API key inside the **Saved Data & Settings** dropdown menu (`AI / Photo Lookup`). The key stays **strictly on your device** (`localStorage` key `bsfuel_ai_key`), is **never** committed to GitHub, and is **never** exported in JSON backups. Default model: `gemini-2.5-flash` (configurable).
- **Privacy & Disclaimer:** Dedicated bilingual page at `privacy.html` linked from the footer.

## Architecture
- `index.html`: App shell, embedded logos, Google Fonts, jsPDF CDN, footer link to `privacy.html`, and references to `style.css`, `manifest.webmanifest`, and `app.js`.
- `app.js`: All app logic, 166-item food/drink database, calorie & macro math, `localStorage` persistence & migration (`bsfit` -> `bsfit2`), collapsible Saved Data menu, Open Food Facts search/barcode lookup, and optional local Gemini REST photo/dish analysis.
- `style.css`: Responsive dark/gold theme with RTL/LTR support and collapsible dropdown menu styling.
- `sw.js`: Service Worker (`bsfuel-v13`) with `install` precache of the local app shell (including `privacy.html`), `activate` cleanup of old `bsfuel-*` caches, Stale-While-Revalidate for local GET requests, and network-only bypass for external API calls (`generativelanguage.googleapis.com`, `openfoodfacts.org`).
- `check.js`: Zero-dependency integrity, nutrition (Atwater), conversion, healing, migration, and security test suite run automatically by `.github/workflows/check.yml`.

## Verify Locally
```bash
node check.js
node --check app.js
node --check sw.js
```

## Data, Backup & Accuracy
- Data stays in this browser (`localStorage`: `bsfit2`, automatic recovery copies `bsfit2_prev` / `bsfit2_day`, and custom item photos `bsfuel_pics`).
- **Backup (`blackstone-fuel.json`)** optionally includes custom photos (`pics`) while remaining backward-compatible with older backups. Your Gemini API key (`bsfuel_ai_key`) is **never** exported.
- Calorie values are approximate; the product label is the reference. Not medical advice. See `privacy.html`.

---

## ملخص سريع بالعربي
- **بحث وباركود مجاني بدون مفتاح:** عبر **Open Food Facts** (وقراءة الباركود من الصور لو المتصفح بيدعم `BarcodeDetector`) + قاعدة البيانات المدمجة (166 صنف).
- **تحليل صور بالذكاء الاصطناعي (اختياري):** حط مفتاح **Google Gemini API** الخاص بيك من القائمة المنسدلة «البيانات المحفوظة والإعدادات». المفتاح بيتحفظ في `localStorage` على جهازك فقط ومش بيتصدر في النسخة الاحتياطية ولا بيتكتب في الكود.
- **الخصوصية وإخلاء المسؤولية:** صفحة `privacy.html` ثنائية اللغة ومتاحة أوفلاين من الفوتر.
- **إصدار الكاش:** `bsfuel-v13` (بيكاش كل ملفات التطبيق المحلية بما فيها `privacy.html` ويمسح نسخ `bsfuel-*` القديمة).
- **الفحص:** شغّل `node check.js` للتأكد من سلامة الكود والأصناف والحسابات والأمان.
