// US Edition (v34): nationwide US grocery staples, 18 restaurant brands + 16 coffee/drink/bakery brands,
// Brand-First Full Categorized Menu Explorer (Gemini + Google Search grounding) with localStorage caching, zero-drift units, and saved combos CRUD.
const US_CHAINS=[
  "McDonald's","Taco Bell","Jack in the Box","Dave's Hot Chicken","In-N-Out",
  "Chick-fil-A","Chipotle","KFC","Panda Express","El Pollo Loco",
  "Subway","Starbucks","Wendy's","Burger King","Popeyes",
  "Raising Cane's","Wingstop","Panera Bread"
];
const COMBOS_STORE="bsfuel_combos";
const REST_MENUS_STORE="bsfuel_rest_menus";
const DRINK_MENUS_STORE="bsfuel_drink_menus";
function loadMenuCache(storeKey){
  try{
    const o=JSON.parse(localStorage.getItem(storeKey)||"{}");
    return (o&&typeof o==="object"&&!Array.isArray(o))?o:{};
  }catch(e){return{}}
}
function saveMenuCache(storeKey,cache){
  try{
    const entries=Object.entries(cache).sort((a,b)=>(b[1]?.fetched_at||0)-(a[1]?.fetched_at||0)).slice(0,20);
    localStorage.setItem(storeKey,JSON.stringify(Object.fromEntries(entries)));
    return true;
  }catch(e){return false}
}
const brandMenuCache=loadMenuCache(REST_MENUS_STORE);
const DRINK_CHAINS=[
  "Starbucks","85°C Bakery Cafe","7 Leaves Cafe","Dunkin'",
  "Dutch Bros","The Coffee Bean & Tea Leaf","Peet's Coffee","Panera Bread",
  "Krispy Kreme","Smoothie King","Jamba","Kung Fu Tea",
  "Caribou Coffee","Tim Hortons","Tous les Jours","Five Guys"
];
const drinkMenuCache=loadMenuCache(DRINK_MENUS_STORE);
function getCachedRestMenu(brand){return brandMenuCache[String(brand||"").trim().toLowerCase()]||null}
function getCachedDrinkMenu(brand){return drinkMenuCache[String(brand||"").trim().toLowerCase()]||null}


// Nationwide US grocery & everyday staples (appended cleanly to CAT without duplicates)
const US_FOODS={
  food:{
    0:[
      "فراخ روتيسيري (كوستكو)|Rotisserie chicken|175|26|0|7.5|1|113|oz",
      "ديك رومي مفروم 93/7|Ground turkey 93/7|150|20|0|8|1|113|oz",
      "فيليه سلمون أطلسي|Salmon fillet|208|20|0|13.4|1|140|oz",
      "تيركي شرائح (ديلي)|Deli turkey breast|104|22|2|1|1|56|oz",
      "بيكون ديك رومي|Turkey bacon|220|18|1|16|1|28|piece",
      "ستيك سيرلوين|Sirloin steak|183|26|0|8|1|170|oz",
      "سجق دجاج|Chicken sausage|165|17|2|10|1|75|piece",
      "بياض بيض سائل|Liquid egg whites|52|11|0.7|0.2|1|92|cup"
    ],
    1:[
      "بيجل قمح كامل|Whole wheat bagel|250|10|48|1.5|0.4|95|piece",
      "توست أفوكادو|Avocado toast|215|5.5|22|12|0.5|135|piece",
      "شوفان أمريكي (سريع)|Rolled oatmeal|389|16.9|66.3|6.9|0.4|40|cup",
      "تورتيلا بروتين / لو كارب|Low-carb tortilla|170|11|31|5|0.5|45|piece",
      "بريد ساوردو|Sourdough bread|270|10|52|1|0.4|50|piece",
      "رايس كيك|Rice cakes|387|8|81|2.8|0.15|9|piece",
      "بطاطا حلوة مخبوزة|Baked sweet potato|90|2|20.7|0.15|0.7|150|piece",
      "أرز بني مطبوخ (حبة طويلة)|Brown rice bowl cup|123|2.7|25.6|1|0.8|195|cup"
    ],
    2:[
      "سبانخ بيبي (كيس)|Baby spinach|23|2.9|3.6|0.4|0.2|85|cup",
      "بروكلي مجمد|Frozen broccoli florets|34|2.8|6.6|0.4|0.4|150|cup",
      "نيوكي قرنبيط|Cauliflower gnocchi|100|1.4|16|2.1|0.6|140|serving",
      "ميكس خضار مشوي|Roasted veggie medley|65|2.5|11|1.5|0.5|140|cup",
      "أفوكادو|Avocado|160|2|8.5|14.7|0.8|100|piece"
    ],
    3:[
      "جبنة شيدر|Cheddar cheese|403|25|1.3|33|1|28|oz",
      "جبنة سترينج (أصابع)|String cheese|286|25|3.6|21.4|1|28|piece",
      "جبنة كريمي لايت|Light cream cheese|201|8|6|16|1|28|tbsp",
      "حمص (ديب)|Hummus|166|7.9|14.3|9.6|1|30|tbsp",
      "زبادي يوناني 0% سادة|Nonfat Greek yogurt|59|10.2|3.6|0.4|1.05|170|cup",
      "جبنة قريش أمريكي 2%|Cottage cheese 2%|86|11.1|4.8|2.3|1|113|cup"
    ],
    4:[
      "بوريتو بول منزلي|Burrito bowl|155|10|17|5.5|0.8|400|serving",
      "تشيكن بيك (كوستكو ستايل)|Chicken bake style|230|14|24|9|0.8|330|serving",
      "بروتين بار (كويست ستايل)|Quest-style protein bar|333|35|35|13|0.9|60|piece",
      "ماك أند تشيز|Mac and cheese|164|6.8|20|6.6|0.8|215|cup",
      "سندوتش تيركي نادي|Turkey club sandwich|220|15|21|9|0.7|240|serving"
    ],
    5:[
      "توت أزرق (بلوبيري)|Blueberries|57|0.7|14.5|0.3|0.6|148|cup",
      "فراولة طازجة (باوند)|Fresh strawberries|32|0.7|7.7|0.3|0.6|152|cup",
      "توت أحمر (راسبيري)|Raspberries|52|1.2|11.9|0.7|0.5|123|cup",
      "أناناس طازج|Pineapple chunks|50|0.5|13.1|0.1|0.7|165|cup"
    ],
    7:[
      "زبدة فول سوداني|Peanut butter|588|25|20|50|1.05|32|tbsp",
      "زبدة لوز|Almond butter|614|21|19|56|1.05|32|tbsp",
      "لوز محمص|Roasted almonds|579|21|22|50|0.6|28|oz",
      "صلصة رانش|Ranch dressing|430|1.3|6|45|1|30|tbsp",
      "صوص باربيكيو|BBQ sauce|172|0.8|41|0.6|1.15|36|tbsp",
      "سيرب بان كيك لايت|Light pancake syrup|145|0|36|0|1.2|30|tbsp"
    ]
  },
  drink:{
    5:[
      "بروتين شيك جاهز (RTD)|Ready-to-drink protein shake|49|9.2|1.5|0.9|1.02|325|serving",
      "بروتين واي مخلوط بالماء|Whey protein shake|45|9.6|1.2|0.5|1.01|350|serving"
    ]
  }
};

// Inject US_FOODS into CAT safely once
if(typeof CAT!=="undefined"&&typeof US_FOODS!=="undefined"){
  const existing=new Set(Object.values(CAT).flat().flatMap(c=>c.items.map(x=>x.en.toLowerCase())));
  for(const kind in US_FOODS){
    for(const ci in US_FOODS[kind]){
      const cat=CAT[kind]&&CAT[kind][+ci];
      if(!cat)continue;
      for(const row of US_FOODS[kind][ci]){
        const [ar,en,K,p,c,f,d,pc,u]=row.split("|");
        if(existing.has(en.toLowerCase()))continue;
        cat.items.push({ar,en,k:+K,p:+p,c:+c,f:+f,d:+d,pc:+pc,u:u==="serving"?"piece":u,serving_g:+pc});
        existing.add(en.toLowerCase());
      }
    }
  }
}

// Zero-drift unit conversion helpers
const ALL_UNITS_LIST=["g","oz","ml","floz","cup","tbsp","tsp","serving","piece","package"];
const unitLabel=u=>{
  const map={g:["جرام (g)","g"],oz:["أونصة (oz)","oz"],ml:["مللي (mL)","mL"],floz:["أونصة سائلة (fl oz)","fl oz"],cup:["كوب (cup)","cup"],tbsp:["معلقة كبيرة (tbsp)","tbsp"],tsp:["معلقة صغيرة (tsp)","tsp"],serving:["حصة (serving)","serving"],piece:["قطعة (piece)","piece"],package:["عبوة / كيس (pkg/bag)","pkg / bag"],half_bag:["½ كيس","½ bag"]};
  const pair=map[u]||[u,u];
  return typeof T==="function"?T(pair[0],pair[1]):pair[1];
};
const US_UNIT_GRAMS=(u,servingG=100,density=1,pkgG=0)=>{
  const d=Number(density)||1;
  if(u==="g")return 1;
  if(u==="oz")return 28.3495;
  if(u==="ml")return d;
  if(u==="floz")return 29.5735*d;
  if(u==="tsp")return 5*d;
  if(u==="tbsp")return 15*d;
  if(u==="cup")return 240*d;
  if(u==="package")return Math.max(1,Number(pkgG)||Number(servingG)||100);
  if(u==="half_bag")return Math.max(1,(Number(pkgG)||Number(servingG)||100)/2);
  if(u==="serving"||u==="piece")return Math.max(1,Number(servingG)||100);
  return 1;
};
function toBaseGrams(qty,unit,servingG=100,density=1){
  const q=Math.max(0,Number(qty)||0);
  return q*US_UNIT_GRAMS(unit,servingG,density);
}
function fromBaseGrams(baseG,unit,servingG=100,density=1){
  const factor=US_UNIT_GRAMS(unit,servingG,density)||1;
  return Math.round((Math.max(0,Number(baseG)||0)/factor)*100)/100;
}

// Saved combos CRUD (persisted in localStorage under bsfuel_combos)
function loadCombos(){
  try{const arr=JSON.parse(localStorage.getItem(COMBOS_STORE)||"[]");return Array.isArray(arr)?arr:[]}catch(e){return[]}
}
function saveCombos(list){
  try{localStorage.setItem(COMBOS_STORE,JSON.stringify(Array.isArray(list)?list:[]));return true}catch(e){return false}
}
let _comboSeq=0;
function addCombo(combo){
  const list=loadCombos();
  const c={
    id:combo.id||"cmb_"+Date.now()+"_"+(++_comboSeq),
    chain:String(combo.chain||"Custom").slice(0,40),
    name_en:String(combo.name_en||"Saved Combo").slice(0,100),
    name_ar:String(combo.name_ar||combo.name_en||"كومبو محفوظ").slice(0,100),
    kcal:Math.max(0,Math.round(Number(combo.kcal)||0)),
    p:Math.max(0,Math.round((Number(combo.p)||0)*10)/10),
    c:Math.max(0,Math.round((Number(combo.c)||0)*10)/10),
    f:Math.max(0,Math.round((Number(combo.f)||0)*10)/10),
    serving_g:Math.max(1,Math.round(Number(combo.serving_g)||100)),
    note:String(combo.note||combo.serving_note||"").slice(0,120)
  };
  list.unshift(c);
  saveCombos(list.slice(0,40));
  return c;
}
function deleteCombo(id){
  const next=loadCombos().filter(c=>c.id!==id);
  saveCombos(next);
  return next;
}

// Extract safe source links from Gemini Search Grounding metadata
function extractGroundingSources(apiResponse){
  const chunks=apiResponse?.candidates?.[0]?.groundingMetadata?.groundingChunks||[];
  const out=[],seen=new Set();
  for(const ch of chunks){
    const uri=ch?.web?.uri||"";
    const title=ch?.web?.title||uri;
    if(!/^https?:\/\//i.test(uri)||seen.has(uri))continue;
    seen.add(uri);
    out.push({title:String(title).slice(0,90),url:uri});
    if(out.length>=6)break;
  }
  return out;
}

// Parse structured Brand-First live menu JSON list
function parseBrandMenuJson(raw,fallbackChain="Restaurant"){
  if(typeof raw!=="string"||!raw.trim())throw new Error("EMPTY_JSON");
  let txt=raw.trim();
  const fence=txt.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if(fence)txt=fence[1].trim();
  const first=txt.indexOf("{"),last=txt.lastIndexOf("}");
  if(first>=0&&last>first)txt=txt.slice(first,last+1);
  const obj=JSON.parse(txt);
  if(!obj||typeof obj!=="object")throw new Error("INVALID_JSON");
  const chain=String(obj.chain||fallbackChain).trim().slice(0,60)||fallbackChain;
  const list=Array.isArray(obj.items)?obj.items:[];
  const num=(v,max)=>{const x=Number(v);if(!Number.isFinite(x)||x<0)return 0;return Math.round(Math.min(x,max)*10)/10};
  const items=[];
  for(const it of list){
    if(!it||typeof it!=="object")continue;
    const name_en=String(it.name_en||it.name||it.name_ar||"").trim().slice(0,120);
    if(!name_en)continue;
    const name_ar=String(it.name_ar||name_en).trim().slice(0,120);
    const category=String(it.category||"Menu").trim().slice(0,40)||"Menu";
    const baseK=Math.round(num(it.kcal??it.calories??it.kcal_min,5000));
    let kcal_min=Math.round(num(it.kcal_min??baseK,5000));
    let kcal_max=Math.round(num(it.kcal_max??baseK,5000));
    if(kcal_max<kcal_min){const t=kcal_min;kcal_min=kcal_max;kcal_max=t}
    const kcal=baseK||Math.round((kcal_min+kcal_max)/2);
    const p=num(it.p??it.protein,400);
    const c=num(it.c??it.carbs,700);
    const f=num(it.f??it.fat,400);
    const serving_g=Math.max(1,Math.round(num(it.serving_g||220,5000)||220));
    const serving_note=String(it.serving_note||it.note||"").trim().slice(0,160);
    const confRaw=String(it.confidence||"medium").toLowerCase();
    const confidence=["high","medium","low"].includes(confRaw)?confRaw:"medium";
    if(!kcal&&!kcal_max&&!p&&!c&&!f)continue;
    items.push({chain,name_en,name_ar,category,kcal,kcal_min,kcal_max,p,c,f,serving_g,serving_note,confidence});
  }
  if(!items.length)throw new Error("EMPTY_MENU");
  return{chain,items:items.slice(0,35)};
}

// Fetch live menu list for ANY US restaurant brand using Gemini + Google Search grounding
async function fetchBrandLiveMenu(brandName,forceRefresh=false){
  const chain=String(brandName||"").trim();
  if(!chain)throw new Error("EMPTY_CHAIN");
  const cacheKey=chain.toLowerCase();
  if(!forceRefresh&&brandMenuCache[cacheKey]&&Date.now()-(brandMenuCache[cacheKey].fetched_at||0)<3*864e5)return{...brandMenuCache[cacheKey],from_cache:true};
  if(!isOnline())throw new Error("OFFLINE");
  const key=typeof getGemKey==="function"?getGemKey():"";
  if(!key)throw new Error("NO_KEY");
  const model=typeof getGemModel==="function"?getGemModel():"gemini-3.8-flash";
  const prompt=`Today is ${new Date().toISOString().slice(0,10)}. Search the official website for the NEWEST current US menu and nutrition facts for "${chain}".
Return ONLY a single valid JSON object listing a FULL categorized menu of 20 to 24 current items, including new ones, spanning ALL available categories (Burgers/Entrees, Chicken, Sides/Fries, Breakfast, Salads, Desserts, Drinks, Sauces) with exact keys:
{"chain":"${chain}","items":[{"name_en":"Item name","name_ar":"Arabic name","category":"Burgers/Entrees|Chicken|Sides/Fries|Breakfast|Salads|Desserts|Drinks|Sauces","kcal":0,"kcal_min":0,"kcal_max":0,"p":0,"c":0,"f":0,"serving_g":220,"serving_note":"Short note on serving/sauces","confidence":"high|medium|low"}]}
Use published official US calorie/macro values per single item/serving. No markdown fences, no extra prose.`;

  const callApi=async(withGrounding)=>{
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),withGrounding?75000:40000);
    try{
      const body={
        contents:[{parts:[{text:prompt}]}],
        generationConfig:{}
      };
      if(withGrounding){
        body.tools=[{google_search:{}}];
      }else{
        body.generationConfig.responseMimeType="application/json";
      }
      body.generationConfig.thinkingConfig={thinkingLevel:"low"};
      const res=await gemFetch(key,"gemini-3.5-flash-lite",body,ctrl.signal);
      if(!res.ok){
        const errTxt=await res.text().catch(()=>"");
        throw new Error(`HTTP_${res.status}:${errTxt.slice(0,180)}`);
      }
      return await res.json();
    }catch(e){
      if(e&&e.name==="AbortError")throw new Error("TIMEOUT");
      throw e;
    }finally{
      clearTimeout(timer);
    }
  };

  let data,grounded=true;
  try{
    data=await callApi(true);
  }catch(e){
    const msg=String(e&&e.message||e||"");
    if(/TIMEOUT|HTTP_400|HTTP_429|google_search|tool|not supported|unknown name/i.test(msg)){
      grounded=false;
      data=await callApi(false);
    }else{
      throw e;
    }
  }
  const text=gemText(data);
  const parsed=parseBrandMenuJson(text,chain);
  const sources=grounded?extractGroundingSources(data):[];
  const result={
    ...parsed,
    grounded,
    sources,
    fetched_at:Date.now(),
    source_note:grounded
      ?(sources.length?T("مصدر مباشر من بحث الويب","Live web search grounded"):T("بحث ويب مباشر (بدون روابط مرفقة)","Live web search (no citations returned)"))
      :T("تقدير ذكاء اصطناعي — بحث الويب ما اشتغلش، ممكن يكون قديم","AI estimate — web search did not work, may be outdated")
  };
  if(grounded)brandMenuCache[cacheKey]=result;
  saveMenuCache(REST_MENUS_STORE,brandMenuCache);
  return{...result,from_cache:false};
}

// Brand-First Live Drinks & Bakery Menu Explorer (Gemini + Google Search grounding)
async function fetchDrinkBrandLiveMenu(brandName,forceRefresh=false){
  const brand=String(brandName||"").trim();
  if(!brand)throw new Error("EMPTY_BRAND");
  const cacheKey=brand.toLowerCase();
  if(!forceRefresh&&drinkMenuCache[cacheKey])return{...drinkMenuCache[cacheKey],from_cache:true};
  if(typeof navigator!=="undefined"&&navigator.onLine===false)throw new Error("OFFLINE");
  const key=typeof getGemKey==="function"?getGemKey():"";
  if(!key)throw new Error("NO_KEY");
  const model=typeof getGemModel==="function"?getGemModel():"gemini-3.8-flash";
  const endpoint=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
  const prompt=`Find the current official menu nutrition for "${brand}" in the United States, covering a FULL categorized menu across ALL available categories: Hot Coffee, Iced Coffee/Cold Brew, Espresso/Lattes, Refreshers, Tea & Boba, Smoothies, Cakes & Pastries, Bakery, Breakfast/Food. Return ONLY a strict JSON object with this exact shape (no markdown fences, no commentary):
{"chain":"${brand}","items":[{"name_en":"...","name_ar":"...","category":"Hot Coffee|Iced Coffee/Cold Brew|Espresso/Lattes|Refreshers|Tea & Boba|Smoothies|Cakes & Pastries|Bakery|Breakfast/Food","kcal":0,"kcal_min":0,"kcal_max":0,"p":0,"c":0,"f":0,"serving_g":240,"serving_note":"e.g. Grande 16oz Iced / Tall / Venti / Slice / Piece","confidence":"high|medium|low"}]}
Include 16 to 24 popular items with realistic official US nutrition figures and sizes/servings (Tall/Grande/Venti, iced/hot, slice/piece where applicable).`;

  const callApi=async(useSearch)=>{
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),25000);
    try{
      const body={contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.2}};
      if(useSearch)body.tools=[{google_search:{}}];
      const res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),signal:ctrl.signal});
      const data=await res.json().catch(()=>({}));
      if(!res.ok){
        const errMsg=(data&&data.error&&data.error.message)||`HTTP_${res.status}`;
        const err=new Error(errMsg);
        err.status=res.status;
        throw err;
      }
      return data;
    }finally{clearTimeout(timer);}
  };

  let data,grounded=false;
  try{
    data=await callApi(true);
    grounded=true;
  }catch(e){
    const m=String(e&&e.message||"").toLowerCase();
    if(e&&(e.name==="AbortError"||m==="offline"||e.status===401||e.status===403||m.includes("api key")||m.includes("quota")))throw e;
    data=await callApi(false);
    grounded=false;
  }

  const parts=data?.candidates?.[0]?.content?.parts||[];
  const txt=parts.map(p=>p.text||"").join("\n").trim();
  const parsed=parseBrandMenuJson(txt,brand);
  if(!parsed||!parsed.items.length)throw new Error("PARSE_EMPTY");
  const sources=grounded?extractGroundingSources(data):[];
  const result={
    chain:parsed.chain||brand,
    items:parsed.items,
    grounded,
    sources,
    source_note:grounded?(typeof T==="function"?T("منيو لايف عبر Gemini + بحث جوجل","Live menu via Gemini + Google Search"):"Live menu via Gemini + Google Search"):(typeof T==="function"?T("تقدير ذكاء اصطناعي — البحث الحي غير متاح على هذا المفتاح","AI estimate — live web search unavailable on this key"):"AI estimate — live web search unavailable on this key"),
    fetched_at:Date.now()
  };
  drinkMenuCache[cacheKey]=result;
  saveMenuCache(DRINK_MENUS_STORE,drinkMenuCache);
  return{...result,from_cache:false};
}

// Light lookup: pick or type a place + item (or a photo) -> a few close matches. No full menus are loaded.
let quickR="",quickP="",quickBusy=false,quickKind="food",quickRes=null,quickErr="",quickDetail="",quickC="",quickFile=null;
function placeUI(kind){
  if(kind!==quickKind){quickKind=kind;quickR=quickP=quickErr=quickC="";quickRes=null;quickFile=null}
  const drink=kind==="drink",list=drink?DRINK_CHAINS:US_CHAINS;
  return`${drink?`<button type="button" class="go" data-a="new" data-i="drink">🏠 ${T("مشروبات البيت (قهوة، لبن، شاي…)","Home drinks (coffee, milk, tea…)")}</button>`:""}
  <div class="ai-box" style="display:grid;gap:8px;border-radius:18px"><b>1️⃣ ${drink?T("المكان (كافيه / مخبز)","Place (cafe / bakery)"):T("المكان (مطعم)","Place (restaurant)")}</b>
  <input id="quickR" value="${esc(quickR)}" placeholder="${drink?T("اكتب اسم الكافيه…","Type cafe name…"):T("اكتب اسم المطعم…","Type restaurant name…")}">
  <details class="ux-drop" style="margin:2px 0"><summary>${drink?T("اختار من الكافيهات المشهورة","Popular cafes & bakeries"):T("اختار من المطاعم المشهورة","Popular restaurants")}</summary><div class="ux-drop-body"><div class="cats">${list.map(c=>btn("place",c,"chip "+(quickR==c?"on":""),c)).join("")}</div></div></details>
  <b>2️⃣ ${T("المنتج أو الصورة","Item name or photo")}</b><input id="quickP" value="${esc(quickP)}" placeholder="${drink?T("مثلاً: لاتيه فانيليا وسط","e.g. medium vanilla latte"):T("مثلاً: بيج ماك ميل","e.g. Big Mac meal")}">
  <label>🧩 ${T("كومبو أو كوّن وجبتك؟ اكتب المكونات (اختياري). سيبها فاضية للتقدير.","Combo or build-your-own? List what is in it (optional). Leave empty for an estimate.")}<textarea id="quickC" rows="2" placeholder="${T("مثلاً: رز، فراخ، فول أسود، جبنة","e.g. rice, chicken, black beans, cheese")}">${esc(quickC)}</textarea></label>
  <button type="button" class="go" data-a="quickGo" ${quickBusy?"disabled":""}>${quickBusy?T("⏳ بدوّر…","⏳ Searching…"):T("🔎 هات المنتج","🔎 Find item")}</button>
  <div class="ux-photo-duo">
    <label class="chip cambtn">📷 ${T("صوّر","Take Photo")}<input type="file" id="quickPhotoCam" accept="image/*" capture="environment" hidden></label>
    <label class="chip cambtn">🖼️ ${T("ارفع صورة","Upload Photo")}<input type="file" id="quickPhoto" accept="image/*" hidden></label>
  </div></div>
  <div id="quickOut">${quickErr?`<p class="warn">${esc(quickErr)}</p><button type="button" class="go" data-a="quickRetry">🔄 ${T("أعد المحاولة","Try again")}</button>${quickDetail?`<p class="muted-note" dir="ltr" style="word-break:break-word">🛠 ${esc(quickDetail)}</p>`:""}<a class="chip" target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent(quickR+" "+quickP+" calories official")}">🌐 ${T("افتح البحث عن المنتج","Search the product online")}</a>`:""}${quickRes?`<div class="ai-box"><b>3️⃣ ${esc(quickRes.chain)} — ${T("اختار","choose")}</b><div class="ai-status ${quickRes.grounded?"ok":""}">${esc(quickRes.source_note)}</div><div class="off-list">${quickRes.items.map((x,i)=>`<button type="button" class="off-item" data-a="quickPick" data-i="${i}"><span><b>${esc(T(x.name_ar,x.name_en))}</b><small>${esc(x.serving_note||"")}</small></span><b>${Math.round(x.kcal)} ${T("سعرة","kcal")}</b></button>`).join("")}</div>${quickRes.sources.slice(0,3).map(s=>`<a href="${esc(s.url||s.uri||"")}" target="_blank" rel="noopener">${esc(s.title||"source")}</a>`).join(" · ")}</div>`:""}</div>`;
}
let quickAbortCtrl=null,quickSeq=0;
async function findItem(chain,product,file,extSignal){
  const key=getGemKey();
  const model=typeof getGemModel==="function"?getGemModel():"gemini-3.8-flash";
  const parts=[{text:`Today is ${new Date().toISOString().slice(0,10)}. A customer in the US bought ${quickKind==="drink"?"a drink or bakery item":"food"}. Place: "${chain||"read it from the photo"}". Item: "${product||"identify it from the photo"}". The text may be misspelled or in Arabic. Find the item on the current official US menu. Return ONLY JSON {"chain":"","items":[{"name_en":"","name_ar":"","category":"","kcal":0,"p":0,"c":0,"f":0,"serving_g":0,"serving_note":""}]}, best match first, at most 4. Use the restaurant's official website nutrition data when you can find it. If it is also sold as a combo or meal, add each combo option as its own item with TOTAL nutrition and list what is included in serving_note. If it is a build-your-own meal with no components given, return a typical estimate and say what you assumed in serving_note. serving_note must be in English. If nothing matches, return an empty items list.`}];
  if(quickC)parts[0].text+=` The customer built this meal with: "${quickC}". Return exactly ONE item: the TOTAL of these components, and list each with its calories in serving_note.`;
  if(file){const img=await compressForGemini(file,1024,0.78);parts.push({inlineData:{mimeType:img.mimeType,data:img.base64}})}
  // Try: live web search -> estimate JSON -> simplest request
  const ask=async(web,simple)=>{
    const ctrl=new AbortController(),onExt=()=>ctrl.abort();
    if(extSignal){if(extSignal.aborted)throw new Error("TIMEOUT");extSignal.addEventListener("abort",onExt,{once:true})}
    const timer=setTimeout(()=>ctrl.abort(),web?45000:25000);
    try{
      const body={contents:[{parts}],generationConfig:{maxOutputTokens:2048}};
      if(!simple)body.generationConfig.thinkingConfig={thinkingLevel:"low"};
      if(web)body.tools=[{google_search:{}}];
      else body.generationConfig.responseMimeType="application/json";
      const res=await gemFetch(key,model,body,ctrl.signal);
      if(!res.ok)throw new Error(`HTTP_${res.status}: ${(await res.text()).replace(/\s+/g," ").slice(0,220)}`);
      const data=await res.json(),text=gemText(data);
      let menu;try{menu=parseBrandMenuJson(text,chain||"Restaurant")}catch(e){throw new Error(`BAD_REPLY: ${data?.candidates?.[0]?.finishReason||""} ${text.slice(0,120)}`)}
      return{...menu,grounded:web,sources:web?extractGroundingSources(data):[],source_note:web?T("من بحث الويب — راجع الحجم","From web search — check the size"):T("تقدير ذكاء اصطناعي — من غير بحث ويب، ممكن يكون قديم","AI estimate — no web search, may be outdated")};
    }catch(e){throw e.name==="AbortError"?new Error("TIMEOUT"):e}finally{clearTimeout(timer);if(extSignal)extSignal.removeEventListener("abort",onExt)}
  };
  let first;
  for(const [web,simple] of [[true,false],[false,false],[false,true]]){
    try{return await ask(web,simple)}catch(e){first=first||e;if(/HTTP_40[13]|API key|HEIC_UNSUPPORTED|UNSUPPORTED_IMAGE/i.test(e.message))break}
  }
  throw first;
}
async function runQuick(file){
  quickR=($("#quickR")?.value||"").trim();quickP=($("#quickP")?.value||"").trim();quickC=($("#quickC")?.value||"").trim().slice(0,400);if(file)quickFile=file;else if(!$("#quickP"))return;
  if(!file&&!quickFile&&(!quickR||!quickP))return say(T("اختار المطعم واكتب المنتج.","Pick a place and type the item."));
  if(!getGemKey())return say(T("حط مفتاح Gemini الأول من الإعدادات.","Add your Gemini key in settings first."));
  if(quickAbortCtrl){try{quickAbortCtrl.abort()}catch(e){}}
  const ctrl=new AbortController();quickAbortCtrl=ctrl;
  const mySeq=++quickSeq;
  const kind=quickKind,screen=step;quickBusy=true;quickRes=null;quickErr=quickDetail="";render();
  try{
    const m=await findItem(quickR,quickP,file||quickFile,ctrl.signal);
    if(mySeq!==quickSeq)return;
    if(!m.items.length)throw new Error("NONE");
    if(kind===quickKind){quickRes=m;quickR=m.chain||quickR}
  }catch(e){
    if(mySeq!==quickSeq)return;
    quickErr=/NONE|EMPTY/.test(e.message)?T("ما لقيتش المنتج. اكتبه أوضح أو صوّره.","Item not found. Type it more clearly or take a photo."):(/HTTP_40[13]|API key|HTTP_429|HTTP_404|HTTP_50[0234]|TIMEOUT|HEIC_UNSUPPORTED|UNSUPPORTED_IMAGE/.test(e.message)?geminiErrorMsg(e):T("Gemini ما ردّش بشكل صح.","Gemini did not answer correctly."));
    if(!/NONE/.test(e.message))quickDetail=String(e.message).slice(0,250)
  }finally{
    if(mySeq===quickSeq){quickBusy=false;quickAbortCtrl=null;if(step===screen){render();$("#quickOut")?.scrollIntoView({block:"center"})}}
  }
}
document.addEventListener("click",e=>{
  const b=e.target.closest?.("[data-a]");if(!b)return;const a=b.dataset.a;
  if(a==="quickGo")quickFile=null;
  if(a==="quickRetry")runQuick();
  if(a==="quickGo")runQuick();
  if(a==="place"){quickP=$("#quickP")?.value||"";quickR=b.dataset.i;quickRes=null;quickErr="";render();$("#quickP")?.focus()}
});
document.addEventListener("change",e=>{if((e.target.id==="quickPhoto"||e.target.id==="quickPhotoCam")&&e.target.files&&e.target.files[0]){const f=e.target.files[0];e.target.value="";runQuick(f)}});
