// USDA FoodData Central live integration (v34): per-100g/1g/oz + per-100mL/1mL/fl-oz for liquids.
// Optional free key stored strictly on-device (bsfuel_usda_key); never hardcoded or exported.
// Single-food live lookups fall back to USDA's public DEMO_KEY if no personal key is saved yet.
const USDA_MAP={"Instant coffee":[14214,"BEVERAGES,COFFEE,INST,REG,PDR"],"Espresso shot":[14210,"BEVERAGES,COFFEE,BREWED,ESPRESSO,REST-PREP"],"Filter coffee":[14209,"BEVERAGES,COFFEE,BREWED,PREP W/ TAP H2O"],"Tea bag":[14355,"BEVERAGES,TEA,BLACK,BREWED,PREP W/ TAP H2O"],"Herbal tea":[14381,"BEVERAGES,TEA,HERB,OTHER THAN CHAMOMILE,BREWED"],"Whole milk":[1077,"MILK,WHL,3.25% MILKFAT,W/ ADDED VITAMIN D"],"Semi-skim":[1174,"MILK,RED FAT,FLUID,2% MILKFAT,WO/ ADDED VIT A & VIT D"],"Skim":[1085,"MILK,NONFAT,FLUID,W/ ADDED VIT A & VIT D (FAT FREE OR SKIM)"],"Almond":[14091,"BEVERAGES,ALMOND MILK,UNSWTND,SHELF STABLE"],"Soy milk":[16120,"SOYMILK,ORIGINAL & VANILLA,UNFORTIFIED"],"Milk powder":[1090,"MILK,DRY,WHL,W/ ADDED VITAMIN D"],"Condensed milk":[1095,"MILK,CND,COND,SWTND"],"White sugar packet":[19335,"SUGARS,GRANULATED"],"White sugar":[19335,"SUGARS,GRANULATED"],"Brown sugar":[19334,"SUGARS,BROWN"],"Honey":[19296,"HONEY"],"Raw cocoa":[19165,"COCOA,DRY PDR,UNSWTND"],"Chocolate syrup":[14181,"BEVERAGES,CHOC SYRUP"],"Orange juice":[9206,"ORANGE JUICE,RAW"],"Regular cola":[14148,"BEVERAGES,CARB,COLA,REG"],"Whipped cream":[1054,"CREAM,WHIPPED,CRM TOPPING,PRESSURIZED"],"Ice cream":[19095,"ICE CREAMS,VANILLA"],"Banana (for drinks)":[9040,"BANANAS,RAW"],"Ground beef 10%":[23562,"BEEF,GROUND,90% LN MEAT / 10% FAT,RAW"],"Ground beef 20%":[23572,"BEEF,GROUND,80% LN MEAT / 20% FAT,RAW"],"Liver":[13325,"BEEF,VAR MEATS&BY-PRODUCTS,LIVER,RAW"],"Thigh skinless":[5096,"CHICKEN,BROILERS OR FRYERS,DK MEAT,THIGH,MEAT ONLY,RAW"],"Chicken with skin":[5006,"CHICKEN,BROILERS OR FRYERS,MEAT & SKN,RAW"],"Turkey breast":[5710,"TURKEY,RTL PARTS,BREAST,MEAT ONLY,RAW"],"Tilapia":[15261,"FISH,TILAPIA,RAW"],"Shrimp":[15270,"CRUSTACEANS,SHRIMP,RAW (NOT PREVIOUSLY FROZEN)"],"Tuna in water":[15121,"FISH,TUNA,LT,CND IN H2O,DRND SOL"],"Egg":[1123,"EGG,WHL,RAW,FRSH"],"Egg white":[1124,"EGG,WHITE,RAW,FRESH"],"Lamb chops":[17029,"LAMB,DOM,RIB,LN&FAT,1/4\"FAT,CHOIC,RAW"],"Duck":[5139,"DUCK,DOMESTICATED,MEAT&SKN,RAW"],"Chicken wings":[5100,"CHICKEN,BROILERS OR FRYERS,WING,MEAT&SKN,RAW"],"Boiled egg":[1129,"EGG,WHL,CKD,HARD-BOILED"],"Rice raw":[20444,"RICE,WHITE,LONG-GRAIN,REG,RAW,UNENR"],"Rice cooked":[20045,"RICE,WHITE,LONG-GRAIN,REG,ENR,CKD"],"Pasta raw":[20120,"PASTA,DRY,ENR"],"Bulgur raw":[20012,"BULGUR,DRY"],"Oats":[20038,"OATS"],"Potato":[11352,"POTATOES,FLESH & SKN,RAW"],"Sweet potato":[11507,"SWEET POTATO,RAW,UNPREP"],"Brown rice cooked":[20037,"RICE,BROWN,LONG-GRAIN,CKD"],"Vermicelli pasta raw":[20120,"PASTA,DRY,ENR"],"Pasta cooked":[20121,"PASTA,CKD,ENR,WO/ ADDED SALT"],"Brown bread":[18075,"BREAD,WHOLE-WHEAT,COMM. PREPARED"],"Quinoa cooked":[20137,"QUINOA,CKD"],"Tomato":[11529,"TOMATOES,RED,RIPE,RAW,YEAR RND AVERAGE"],"Cucumber":[11205,"CUCUMBER,WITH PEEL,RAW"],"Onion":[11282,"ONIONS,RAW"],"Garlic":[11215,"GARLIC,RAW"],"Pepper":[11333,"PEPPERS,SWT,GRN,RAW"],"Zucchini":[11477,"SQUASH,SMMR,ZUCCHINI,INCL SKN,RAW"],"Eggplant":[11209,"EGGPLANT,RAW"],"Carrot":[11124,"CARROTS,RAW"],"Okra":[11278,"OKRA,RAW"],"Spinach":[11457,"SPINACH,RAW"],"Broccoli":[11090,"BROCCOLI,RAW"],"Lettuce":[11251,"LETTUCE,COS OR ROMAINE,RAW"],"Lentils raw":[16069,"LENTILS,RAW"],"Chickpeas":[16357,"CHICKPEAS,MATURE SEEDS,CKD,BLD,W/SALT"],"White beans":[16050,"BEANS,WHITE,MATURE SEEDS,CKD,BLD,WO/SALT"],"Yogurt":[1116,"YOGURT,PLN,WHL MILK,8 GRAMS PROT PER 8 OZ"],"Greek yogurt":[1256,"YOGURT,GREEK,PLN,NONFAT"],"Cottage cheese":[1012,"CHEESE,COTTAGE,CRMD,LRG OR SML CURD"],"White cheese":[1019,"CHEESE,FETA"],"Mozzarella":[1026,"CHEESE,MOZZARELLA,WHL MILK"],"Banana":[9040,"BANANAS,RAW"],"Apple":[9003,"APPLES,RAW,WITH SKIN"],"Orange":[9200,"ORANGES,RAW,ALL COMM VAR"],"Date":[9087,"DATES,DEGLET NOOR"],"Watermelon":[9326,"WATERMELON,RAW"],"Grapes":[9132,"GRAPES,RED OR GRN (EURO TYPE,SUCH AS THOMPSON SEEDLESS),RAW"],"Mango":[9176,"MANGOS,RAW"],"Strawberry":[9316,"STRAWBERRIES,RAW"],"Avocado oil":[4581,"OIL,AVOCADO"],"Olive oil":[4053,"OIL,OLIVE,SALAD OR COOKING"],"Corn oil":[4518,"OIL,CORN,INDUSTRIAL & RTL,ALLPURP SALAD OR COOKING"],"Sunflower oil":[4506,"OIL,SUNFLOWER,LINOLEIC,(APPROX. 65%)"],"Ghee":[1003,"BUTTER OIL,ANHYDROUS"],"Mayonnaise":[4025,"SALAD DRSNG,MAYO,REG"],"Ketchup":[11949,"CATSUP,LOW SODIUM"],"Tomato paste":[11546,"TOMATO PRODUCTS,CND,PASTE,WO/ SALT ADDED"],"Olives":[9193,"OLIVES,RIPE,CND (SMALL-EXTRA LRG)"],"Green tea":[14278,"BEVERAGES,TEA,GRN,BREWED,REG"],"Cinnamon":[2010,"CINNAMON,GROUND"],"Salmon":[15236,"SALMON,ATLANTIC,FARMED,RAW"],"Tuna in oil":[15119,"TUNA,LT,CND IN OIL,DRND SOL"],"Mackerel fish":[15046,"MACKEREL,ATLANTIC,RAW"],"Sardine fish":[15088,"SARDINE,ATLANTIC,CND IN OIL,DRND SOL W/BONE"],"Calamari fish":[15175,"SQUID,MIXED SPECIES,RAW"],"Peas":[11304,"PEAS,GREEN,RAW"],"Green beans":[11052,"BEANS,SNAP,GREEN,RAW"],"Coconut oil":[4047,"OIL,COCNT"],"Butter":[1001,"BUTTER,WITH SALT"],"Cumin spice":[2014,"CUMIN SEED"],"Black pepper spice":[2030,"PEPPER,BLACK"],"Paprika spice":[2028,"PAPRIKA"],"Chili spice":[2009,"CHILI POWDER"],"Turmeric spice":[2043,"TURMERIC,GROUND"],"Coriander spice":[2013,"CORIANDER SEED"],"Chicken breast":[5062,"CHICKEN,BROILER OR FRYERS,BRST,SKINLESS,BNLESS,MEAT ONLY,RAW"]};
const USDA_VALS="bsfuel_usda",USDA_KEY="bsfuel_usda_key",USDA_AT="bsfuel_usda_at",USDA_TIMEOUT_MS=12000;
let usdaBusy=false;
const usdaGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
function getUsdaKey(){try{return(localStorage.getItem(USDA_KEY)||"").trim()}catch(e){return""}}
function setUsdaKey(v){try{const k=(v||"").trim();if(k)localStorage.setItem(USDA_KEY,k);else localStorage.removeItem(USDA_KEY);return true}catch(e){return false}}
function usdaLastSync(){const t=Number(usdaGet(USDA_AT,0));return t>0?new Date(t).toLocaleString():""}
function usdaSyncedCount(){const v=usdaGet(USDA_VALS,{});return Object.keys(v||{}).length}
function applyUsda(vals){if(typeof CAT==="undefined")return;for(const kind in CAT)for(const c of CAT[kind])for(const x of c.items)if(vals[x.en])Object.assign(x,vals[x.en])}

function usdaErrMsg(err){
  const m=String(err&&err.message||err||"");
  if(m==="OFFLINE")return T("إنت أوفلاين.","You are offline.");
  if(m==="TIMEOUT"||err?.name==="AbortError")return T("انتهت مهلة الاتصال بـ USDA. جرّب تاني.","USDA request timed out. Try again.");
  if(/403|API_KEY_INVALID/i.test(m))return T("مفتاح USDA غير صالح. تأكد منه أو امسحه لاستخدام DEMO_KEY.","USDA API key is invalid. Check it or clear to use DEMO_KEY.");
  if(/429|OVER_RATE_LIMIT/i.test(m))return T("تم تجاوز حد طلبات USDA مؤقتًا. استنى شوية أو أضف مفتاحك المجاني.","USDA rate limit hit. Wait a moment or add your free key.");
  return T("ما قدرتش أجيب بيانات USDA دلوقتي. جرّب بعدين.","Could not fetch USDA data right now. Try later.");
}

async function usdaFetch(url){
  if(!isOnline())throw new Error("OFFLINE");
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),USDA_TIMEOUT_MS);
  try{
    const r=await fetch(url,{signal:ctrl.signal});
    if(!r.ok)throw new Error("HTTP_"+r.status);
    return await r.json();
  }catch(e){
    if(e&&e.name==="AbortError")throw new Error("TIMEOUT");
    throw e;
  }finally{
    clearTimeout(timer);
  }
}

function usdaDensity(desc){
  const s=String(desc||"").toLowerCase();
  if(/oil\b/.test(s))return 0.92;
  if(/\b(milk|yogurt|kefir|buttermilk|cream|half and half|egg nog|soy ?milk|almond ?milk)\b/.test(s)&&!/powder|dry\b/.test(s))return 1.03;
  return 1;
}
function usdaIsLiquid(desc){
  const s=String(desc||"").toLowerCase();
  return /\b(milk|juice|coffee|tea|cola|soda|beverage|drink|broth|oil|syrup|water|shake|smoothie|espresso|soymilk|buttermilk|kefir|cream)\b/.test(s)&&!/powder|dry\b|mix\b/.test(s);
}
function parseUsdaFood(f){
  if(!f||!Array.isArray(f.foodNutrients))return null;
  const v=(...ids)=>{for(const id of ids){const n=f.foodNutrients.find(n=>String(n.nutrientNumber)===id);if(n&&Number.isFinite(n.value))return Math.round(n.value*10)/10}return 0};
  const o={k:v("208","958","957"),p:v("203"),c:v("205"),f:v("204")};
  if(!Object.values(o).every(n=>n>=0))return null;
  const description=String(f.description||"");
  const density=usdaDensity(description);
  const isLiquid=usdaIsLiquid(description);
  const per100ml=o.k*density;
  return{
    fdcId:f.fdcId||null,
    description,
    dataType:String(f.dataType||""),
    density,
    isLiquid,
    ...o,
    k_1g:Math.round((o.k/100)*1000)/1000,
    p_1g:Math.round((o.p/100)*1000)/1000,
    c_1g:Math.round((o.c/100)*1000)/1000,
    f_1g:Math.round((o.f/100)*1000)/1000,
    k_oz:Math.round((o.k*28.3495/100)*10)/10,
    k_100ml:Math.round(per100ml*10)/10,
    k_1ml:Math.round((per100ml/100)*1000)/1000,
    k_floz:Math.round((per100ml*29.5735/100)*10)/10
  };
}

// Live single-food lookup (per 100g & per 1g)
async function usdaSearchOne(query){
  const q=String(query||"").trim();
  if(!q)return[];
  const key=getUsdaKey()||"DEMO_KEY";
  const url=`https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${encodeURIComponent(key)}&query=${encodeURIComponent(q)}&dataType=Foundation,SR%20Legacy&pageSize=8`;
  const data=await usdaFetch(url);
  return (data.foods||[]).map(parseUsdaFood).filter(Boolean);
}

async function usdaOne(key,[ndb,desc]){
  const q=encodeURIComponent(desc.replace(/[^A-Za-z0-9 ]+/g," "));
  const data=await usdaFetch(`https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${encodeURIComponent(key)}&query=${q}&dataType=Foundation,SR%20Legacy&pageSize=50`);
  const hits=(data.foods||[]).filter(f=>Number(f.ndbNumber)===ndb);
  const f=hits.find(h=>h.dataType==="Foundation")||hits[0];
  return parseUsdaFood(f);
}

async function updateUsda(onProgress){
  if(usdaBusy)return null;
  const key=getUsdaKey();
  if(!key)return{error:T("أضف مفتاح USDA المجاني الأول لتحديث كل الأصناف مرة واحدة (أو استخدم البحث الفردي تحت بـ DEMO_KEY).","Save your free USDA key first for bulk updates (or use single-food lookup below with DEMO_KEY).")};
  if(!isOnline())return{error:usdaErrMsg({message:"OFFLINE"})};
  usdaBusy=true;
  const vals=usdaGet(USDA_VALS,{}),list=Object.entries(USDA_MAP),items=typeof CAT!=="undefined"?Object.values(CAT).flat().flatMap(c=>c.items):[];
  let ok=0,changed=0,skipped=0,i=0;
  try{
    for(const[en,ref]of list){
      i++;
      if(typeof onProgress==="function")onProgress(i,list.length);
      const o=await usdaOne(key,ref),x=items.find(x=>x.en===en);
      if(!o||!x||Math.abs(o.k-x.k)>Math.max(15,x.k*.25)){skipped++;continue}
      if(Math.round(o.k)!==Math.round(x.k))changed++;
      vals[en]={k:o.k,p:o.p,c:o.c,f:o.f};ok++;
    }
    localStorage.setItem(USDA_AT,String(Date.now()));
    localStorage.setItem(USDA_VALS,JSON.stringify(vals));
    applyUsda(vals);
    return{ok,changed,skipped};
  }catch(e){
    if(String(e&&e.message||"").includes("403"))localStorage.removeItem(USDA_KEY);
    return{error:usdaErrMsg(e)};
  }finally{
    usdaBusy=false;
  }
}
applyUsda(usdaGet(USDA_VALS,{}));
