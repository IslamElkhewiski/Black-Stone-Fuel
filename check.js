// Run: node check.js  (syntax + nutrition + conversion + healing + security + integrity tests)
const fs = require("fs");
const path = require("path");
const root = __dirname;

const fail = [];
const assert = (cond, msg) => { if (!cond) fail.push(msg); };

// 1. Project integrity & zero-secret checks
const requiredFiles = [
  "index.html", "style.css", "recover.js", "app.js", "manifest.webmanifest", "sw.js", "privacy.html",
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
  assert(!/v(2\\d|[3-9]\\d)/.test(JSON.stringify([IC,FILL])), "icon path leaves the 24x24 grid");

  // 3. Built-in selfTest()
  const bad = selfTest();
  if (bad.length) fail.push("selfTest failed: " + bad.join(", "));

  // 4. All US built-in items: counts, duplicates, bounds, and Atwater consistency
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
  assert(totalItems >= 90 && totalItems <= 180, "Expected clean US built-in food item count (90..180, includes home drinks), got " + totalItems);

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
  assert(swTxt.includes("bsfuel-0.1.3-r2"), "sw.js missing bsfuel-0.1.3-r2");
  assert(swTxt.includes("SKIP_WAITING"), "sw.js missing SKIP_WAITING message handler");
  assert(swTxt.includes("privacy.html"), "sw.js missing privacy.html precache");
  assert(swTxt.includes("openfoodfacts.org"), "sw.js missing openfoodfacts.org bypass");
  assert(swTxt.includes("generativelanguage.googleapis.com"), "sw.js must exclude Gemini API from cache");
  assert(APP_VERSION === "0.1.3", "APP_VERSION must be v34");
  assert(/\\d{4}-\\d{2}-\\d{2}\\s+\\d{2}:\\d{2}/.test(APP_BUILD), "APP_BUILD must include date and time");
  assert(SW_CACHE === "bsfuel-0.1.3-r2", "SW_CACHE must match bsfuel-0.1.3-r2");

  const idxTxt = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert(idxTxt.includes('<html lang="en" dir="ltr">'), "index.html must default to en/ltr");
  assert(idxTxt.includes('id="upCard"') && idxTxt.includes('id="calMo"') && idxTxt.includes('id="calDy"') && idxTxt.includes('id="verInfo"') && idxTxt.includes('id="updBtn"') && idxTxt.includes('data-lang="en"') && idxTxt.includes('data-unit="us"'), "index.html missing v15 Update Pill Card elements");

  const pvTxt = fs.readFileSync(path.join(root, "privacy.html"), "utf8");
  assert(pvTxt.includes('<html lang="en" dir="ltr">'), "privacy.html must default to en/ltr");

  assert(manifest.lang === "en" && manifest.dir === "ltr", "manifest.webmanifest must default to en/ltr");

  const appTxt = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert(!/connect cloud ai|must connect/i.test(appTxt), "app.js should not nag to connect Cloud AI");
  assert(appTxt.includes("localSearch"), "app.js missing combined localSearch()");
  assert(!/AIza[0-9A-Za-z_-]{20,}/.test(appTxt), "SECURITY FAIL: hardcoded API key found in app.js!");
  const photoTxt = fs.readFileSync(path.join(root, "photo.js"), "utf8");
  assert(!/AIza[0-9A-Za-z_-]{20,}/.test(photoTxt), "SECURITY FAIL: hardcoded API key found in photo.js!");
  assert(photoTxt.includes("bsfuel_gemini_key"), "photo.js must store BYO key in bsfuel_gemini_key");
  assert(photoTxt.includes("parseGeminiNutrition"), "photo.js missing parseGeminiNutrition");
  const usTxt = fs.readFileSync(path.join(root, "us-menus.js"), "utf8");
  assert(!/AIza[0-9A-Za-z_-]{20,}/.test(usTxt), "SECURITY FAIL: hardcoded API key found in us-menus.js!");
  assert(swTxt.includes("us-menus.js"), "sw.js missing us-menus.js precache");
  assert(!usTxt.includes("const US_MENUS="), "v30 must not include stale static US_MENUS dataset");
  assert(usTxt.includes("fetchBrandLiveMenu") && usTxt.includes("parseBrandMenuJson") && usTxt.includes("Jack in the Box") && usTxt.includes("Dave's Hot Chicken") && usTxt.includes("US_FOODS"), "us-menus.js missing v31 Brand-First Live Menu");
  assert(photoTxt.includes("verifyGemKey") && photoTxt.includes("bsfuel_gemini_auto"), "photo.js missing Check & Save / Auto AI");
  // 12. v24 photo-search & Open Food Facts helper tests
  assert(isBarcode("6223001870123") === true, "isBarcode should accept 13-digit EAN");
  assert(isBarcode("12345678") === true, "isBarcode should accept 8-digit EAN");
  assert(isBarcode("chicken breast") === false, "isBarcode should reject text");
  assert(buildOffBarcodeUrl("6223001870123").includes("/api/v2/product/6223001870123.json"), "buildOffBarcodeUrl invalid");
  const sUrl = buildOffSearchUrl("greek yogurt");
  assert(sUrl.includes("search_terms=greek%20yogurt") && sUrl.includes("page_size=12") && sUrl.includes("image_small_url"), "buildOffSearchUrl invalid: " + sUrl);

  const mp1 = mapOffProduct({ product_name: "Greek Yogurt", brands: "Danone", code: "12345678", serving_size: "170 g", nutriments: { "energy-kcal_100g": 59, proteins_100g: 10, carbohydrates_100g: 3.6, fat_100g: 0.4 } });
  assert(mp1 && mp1.k === 59 && mp1.p === 10 && mp1.pc === 170 && mp1.en.includes("Danone"), "mapOffProduct kcal test failed");

  
  // Per-1g, per-100g, and per-serving/bag parsing assertions
  assert(mp1.per1 && mp1.per1.k === 0.59 && mp1.per1.p === 0.1, "mapOffProduct per1 failed");
  assert(mp1.per100 && mp1.per100.k === 59 && mp1.perSrv && mp1.perSrv.g === 170 && Math.abs(mp1.perSrv.k - 100.3) < 0.2, "mapOffProduct perSrv failed");
  const mpSq = mapOffProduct({ product_name: "Chips", serving_quantity: 28, nutriments: { "energy-kcal_100g": 500, proteins_100g: 7, carbohydrates_100g: 50, fat_100g: 30 } });
  assert(mpSq && mpSq.srvG === 28 && mpSq.perSrv.k === 140 && mpSq.per1.k === 5, "mapOffProduct serving_quantity parsing failed");
  const mpKj = mapOffProduct({ product_name: "Juice", nutriments: { energy_100g: 418.4, proteins_100g: 0, carbohydrates_100g: 25, fat_100g: 0 } });
  assert(mpKj && Math.abs(mpKj.k - 100) < 0.2, "mapOffProduct kJ->kcal fallback failed");

  const mpBad = mapOffProduct({ product_name: "Broken", nutriments: { "energy-kcal_100g": "not-a-num", proteins_100g: null } });
  assert(mpBad === null, "mapOffProduct should return null for empty/NaN nutriments");
  assert(mapOffProduct(null) === null, "mapOffProduct should handle null safely");

  const lrEn = localSearch("chicken");
  const lrAr = localSearch("فراخ");
  assert(lrEn.length > 0 && lrAr.length > 0, "localSearch must match both EN and AR items");

  for (const idOrAct of ['id="offq"', 'data-a="offGo"', 'btn("shareLens"', 'data-a="pickAny"', 'btn("fbManual"', 'btn("openOff"', 'class="bcfile"', 'id="savePhotoLink"', 'id="fbPrevImg"']) {
    assert(appTxt.includes(idOrAct), "app.js missing photo-search hook: " + idOrAct);
  }

  // 11. v17 font & anti-clipping assertions
  assert(idxTxt.includes("family=Inter") && idxTxt.includes("IBM+Plex+Sans+Arabic"), "index.html must load Inter and IBM Plex Sans Arabic");
  assert(pvTxt.includes("family=Inter") && pvTxt.includes("IBM+Plex+Sans+Arabic"), "privacy.html must load Inter and IBM Plex Sans Arabic");
  const cssTxt = fs.readFileSync(path.join(root, "style.css"), "utf8");
  assert(cssTxt.includes("tabular-nums"), "style.css missing tabular-nums");
  for (const oldF of ["Playfair Display", "Tinos", "Amiri"]) {
    assert(!idxTxt.includes(oldF), "index.html still references old font: " + oldF);
    assert(!pvTxt.includes(oldF), "privacy.html still references old font: " + oldF);
    assert(!cssTxt.includes(oldF), "style.css still references old font: " + oldF);
    assert(!appTxt.includes(oldF), "app.js still references old font: " + oldF);
  }

  assert(appTxt.includes("syncUpCard"), "app.js missing syncUpCard()");
`);

if (fail.length) {
  console.error("FAILED (" + fail.length + "):");
  for (const m of fail) console.error(" - " + m);
  process.exit(1);
}
console.log("All checks passed (integrity, US catalog, Atwater, units, fry oil, migration, heal, backup security, SW 0.1.3 + Photo Search Fix + Open Food Facts Parser)");

// How-to-use guide must match the buttons in the code
{const rd=f=>fs.readFileSync(path.join(root,f),"utf8");
const used=new Set([...["app.js","photo.js","usda.js","us-menus.js"].map(rd).join("\n").matchAll(/(?:btn\("|data-a="|tile\(")([A-Za-z0-9]+)"/g)].map(m=>m[1]));
if(!rd("help.js").includes(`GUIDE_VERSION="${rd("app.js").match(/APP_VERSION="([\d.]+)"/)[1]}"`))throw new Error("Update How to use (help.js): GUIDE_VERSION must equal APP_VERSION");
const help=new Set([...rd("help.js").matchAll(/^(?:const HELP=)?\[*\["([^"]+)"/gm)].map(m=>m[1]).filter(k=>k[0]!=="#"));
const miss=[...used].filter(k=>!help.has(k)),stale=[...help].filter(k=>!used.has(k));
if(miss.length||stale.length){console.error("How to use is out of date. Missing:",miss,"Remove:",stale);process.exitCode=1}
else console.log("How to use matches all "+used.size+" buttons")}
