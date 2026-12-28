// Run: node check.js  (syntax + nutrition + conversion + healing + security + integrity tests)
const fs = require("fs");
const path = require("path");
const root = __dirname;

const fail = [];
const assert = (cond, msg) => { if (!cond) fail.push(msg); };

// 1. Project integrity & zero-secret checks
const requiredFiles = [
  "index.html", "style.css", "app.js", "manifest.webmanifest", "sw.js", "privacy.html",
  "README.md", "icons/favicon.png", "icons/apple-touch-icon.png",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"
];
for (const f of requiredFiles) {
  assert(fs.existsSync(path.join(root, f)), "Missing required file: " + f);
}
assert(!fs.existsSync(path.join(root, "icons/1")), "Unexpected file still present: icons/1");

// Manifest JSON check
let manifest = null;
try {
  manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
  assert(Array.isArray(manifest.icons) && manifest.icons.length >= 3, "manifest icons invalid");
  for (const ic of manifest.icons) {
    assert(fs.existsSync(path.join(root, ic.src)), "manifest icon missing: " + ic.src);
  }
} catch (e) {
  fail.push("manifest.webmanifest invalid JSON: " + e.message);
}

// No Claude / sample( left & no hardcoded API keys
const scanFiles = ["app.js", "index.html", "README.md", "sw.js", "privacy.html"];
for (const f of scanFiles) {
  const txt = fs.readFileSync(path.join(root, f), "utf8");
  assert(!/\bsample\s*\(/.test(txt), `Claude sample() reference found in ${f}`);
  assert(!/window\.claude\b/.test(txt), `window.claude reference found in ${f}`);
  assert(!/AIza[0-9A-Za-z\-_]{20,}/.test(txt), `Potential hardcoded API key found in ${f}`);
}

// 2. Load app.js in mock browser environment
const code = fs.readFileSync(path.join(root, "app.js"), "utf8").replace(/if\("serviceWorker".*$/m, "");
const mockStore = {
  bsfuel_ai_key: "TEST_SECRET_KEY_SHOULD_NEVER_EXPORT",
  bsfit: JSON.stringify({ target: 2000, sex: "male", closed: { "2026-01-01": true }, log: [{ id: "1", date: "2026-01-01", name: "Apple", k: 95, p: 0.5, c: 25, f: 0.3 }] })
};
const el = () => ({ value: "", classList: { contains: () => false }, dataset: {} });
global.document = { querySelector: el, addEventListener() {}, documentElement: {}, fonts: {} };
global.localStorage = {
  getItem: k => Object.prototype.hasOwnProperty.call(mockStore, k) ? mockStore[k] : null,
  setItem: (k, v) => { mockStore[k] = String(v); },
  removeItem: k => { delete mockStore[k]; }
};
global.window = {};
global.navigator = { onLine: true };

eval(code + `
  // 3. Built-in selfTest()
  const bad = selfTest();
  if (bad.length) fail.push("selfTest failed: " + bad.join(", "));

  // 4. All 166 items: counts, duplicates, bounds, and Atwater consistency
  let totalItems = 0;
  const seenEn = new Set(), seenAr = new Set();
  const fiberRich = /raw cocoa|spice|cinnamon|tahini|nuts|date|bulgur|freekeh|molokhia|broccoli|green beans|strawberry|tomato paste|honey/i;
  for (const kind in CAT) {
    for (const c of CAT[kind]) {
      for (const x of c.items) {
        totalItems++;
        assert(x.k >= 0 && x.k <= 902, "kcal out of bounds: " + x.en);
        assert(x.p >= 0 && x.c >= 0 && x.f >= 0, "negative macro: " + x.en);
        assert(x.p + x.c + x.f <= 101, "macro sum > 101g: " + x.en);
        assert(x.d > 0 && x.pc > 0, "density/pc must be > 0: " + x.en);
        assert(!!U[x.u], "invalid unit: " + x.en);
        const ek = x.en.toLowerCase(), ak = x.ar;
        assert(!seenEn.has(ek), "duplicate EN item: " + x.en);
        assert(!seenAr.has(ak), "duplicate AR item: " + x.ar);
        seenEn.add(ek); seenAr.add(ak);
        const atw = 4 * x.p + 4 * x.c + 9 * x.f;
        const tol = fiberRich.test(x.en) ? Math.max(25, atw * 0.55) : Math.max(20, x.k * 0.16);
        assert(Math.abs(x.k - atw) <= tol, "Atwater mismatch: " + x.en + " k=" + x.k + " atw=" + atw.toFixed(1));
      }
    }
  }
  assert(totalItems === 166, "Expected 166 items, got " + totalItems);

  // 5. All 11 unit conversions
  const units = { g: 1, ml: 1, tsp: 5, tbsp: 15, cup: 240, floz: 29.5735, oz: 28.3495, lb: 453.592, piece: 50, spray: 1, bag: 18 };
  for (const [u, wantG] of Object.entries(units)) {
    const gotG = g(part({ k: 100, d: 1, pc: u === "bag" ? 18 : 50, u, qty: 1 }));
    assert(Math.abs(gotG - wantG) < 0.05, "unit conversion failed for " + u + ": " + gotG);
  }

  // 6. Frying oil auto-estimation (+10%)
  D = { kind: "food", cook: "fry", tray: [{ ...part({ ar: "صدور", en: "Chicken breast", k: 120, p: 22.5, c: 0, f: 2.6, d: 1, pc: 150, u: "g", qty: 200 }), cat: 0 }] };
  const exp = expand();
  assert(exp.length === 2 && exp[1].qty === 20, "frying oil +10% failed: " + JSON.stringify(exp));

  // 7. State migration (bsfit -> bsfit2) ran automatically on load
  assert(S.target === 2000 && S.days["2026-01-01"] && S.days["2026-01-01"].meals.length === 1, "bsfit -> bsfit2 migration failed");

  // 8. heal() sanitization
  S.days["2026-01-02"] = { status: "", meals: [{ id: "m1", kind: "food", cook: "none", cups: 1, time: "", parts: [
    { ar: "bad", en: "bad", k: 5000, p: -5, c: NaN, f: Infinity, d: 1, pc: 100, u: "g", qty: 100 },
    { ar: "zero", en: "zero", k: 100, p: 1, c: 1, f: 1, d: 1, pc: 100, u: "g", qty: 0 }
  ]}]};
  const fixed = heal();
  assert(fixed >= 4, "heal() did not fix expected bad values: " + fixed);
  const hp = S.days["2026-01-02"].meals[0].parts;
  assert(hp.length === 1 && hp[0].k === 902 && hp[0].p === 0 && hp[0].c === 0 && hp[0].f === 0, "heal() output wrong");

  // 9. Backup security check: NEVER export API key
  PICS["Apple"] = "data:image/jpeg;base64,/9j/4AAQSkZJRg==";
  const bkpStr = JSON.stringify(buildBackup(true));
  assert(!bkpStr.includes("TEST_SECRET_KEY_SHOULD_NEVER_EXPORT"), "SECURITY FAIL: API key leaked into backup!");
  assert(!bkpStr.includes("bsfuel_ai_key"), "SECURITY FAIL: key name leaked into backup!");
  assert(bkpStr.includes("pics"), "Backup should include valid pics when present");
  assert(!JSON.stringify(buildBackup(false)).includes("pics"), "Backup(false) should omit pics");

  // 10. v14 contract checks (sw.js, version badge, default en/ltr, no nagging Cloud AI prompt)
  const swTxt = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  assert(swTxt.includes("bsfuel-v16"), "sw.js missing bsfuel-v16");
  assert(swTxt.includes("SKIP_WAITING"), "sw.js missing SKIP_WAITING message handler");
  assert(swTxt.includes("privacy.html"), "sw.js missing privacy.html precache");
  assert(swTxt.includes("openfoodfacts.org"), "sw.js missing openfoodfacts.org bypass");
  assert(!swTxt.includes("generativelanguage.googleapis.com"), "sw.js must not reference Gemini API");
  assert(APP_VERSION === "v16", "APP_VERSION must be v14");
  assert(/\\d{4}-\\d{2}-\\d{2}\\s+\\d{2}:\\d{2}/.test(APP_BUILD), "APP_BUILD must include date and time");
  assert(SW_CACHE === "bsfuel-v16", "SW_CACHE must match bsfuel-v16");

  const idxTxt = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert(idxTxt.includes('<html lang="en" dir="ltr">'), "index.html must default to en/ltr");
  assert(idxTxt.includes('id="upCard"') && idxTxt.includes('id="calMo"') && idxTxt.includes('id="calDy"') && idxTxt.includes('id="verInfo"') && idxTxt.includes('id="updBtn"') && idxTxt.includes('data-lang="en"') && idxTxt.includes('data-unit="us"'), "index.html missing v15 Update Pill Card elements");

  const pvTxt = fs.readFileSync(path.join(root, "privacy.html"), "utf8");
  assert(pvTxt.includes('<html lang="en" dir="ltr">'), "privacy.html must default to en/ltr");

  assert(manifest.lang === "en" && manifest.dir === "ltr", "manifest.webmanifest must default to en/ltr");

  const appTxt = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert(!/connect cloud ai|must connect/i.test(appTxt), "app.js should not nag to connect Cloud AI");
  assert(appTxt.includes("localSearch"), "app.js missing combined localSearch()");
  assert(!appTxt.includes("bsfuel_ai_key"), "app.js must not contain bsfuel_ai_key");
  assert(!appTxt.includes("generativelanguage.googleapis.com"), "app.js must not contain Gemini API endpoint");
  assert(!appTxt.includes("aistudio.google.com"), "app.js must not contain AI Studio prompt");
  assert(appTxt.includes("syncUpCard"), "app.js missing syncUpCard()");
`);

if (fail.length) {
  console.error("FAILED (" + fail.length + "):");
  for (const m of fail) console.error(" - " + m);
  process.exit(1);
}
console.log("All checks passed (integrity, 166 items, Atwater, units, fry oil, migration, heal, backup security, SW v16 + Zero-Key Photo Helper + Pill Update Card)");
