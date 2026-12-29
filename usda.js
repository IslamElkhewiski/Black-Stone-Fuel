// Updates built-in food values from USDA FoodData Central. The free key is entered by the user and stays on the device.
const USDA_MAP={"Instant coffee":[14214,"BEVERAGES,COFFEE,INST,REG,PDR"],"Espresso shot":[14210,"BEVERAGES,COFFEE,BREWED,ESPRESSO,REST-PREP"],"Filter coffee":[14209,"BEVERAGES,COFFEE,BREWED,PREP W/ TAP H2O"],"Tea bag":[14355,"BEVERAGES,TEA,BLACK,BREWED,PREP W/ TAP H2O"],"Herbal tea":[14381,"BEVERAGES,TEA,HERB,OTHER THAN CHAMOMILE,BREWED"],"Hibiscus tea":[14649,"BEVERAGES,TEA,HIBISCUS,BREWED"],"Whole milk":[1077,"MILK,WHL,3.25% MILKFAT,W/ ADDED VITAMIN D"],"Semi-skim":[1174,"MILK,RED FAT,FLUID,2% MILKFAT,WO/ ADDED VIT A & VIT D"],"Skim":[1085,"MILK,NONFAT,FLUID,W/ ADDED VIT A & VIT D (FAT FREE OR SKIM)"],"Almond":[14091,"BEVERAGES,ALMOND MILK,UNSWTND,SHELF STABLE"],"Soy milk":[16120,"SOYMILK,ORIGINAL & VANILLA,UNFORTIFIED"],"Milk powder":[1090,"MILK,DRY,WHL,W/ ADDED VITAMIN D"],"Condensed milk":[1095,"MILK,CND,COND,SWTND"],"White sugar packet":[19335,"SUGARS,GRANULATED"],"White sugar":[19335,"SUGARS,GRANULATED"],"Brown sugar":[19334,"SUGARS,BROWN"],"Honey":[19296,"HONEY"],"Raw cocoa":[19165,"COCOA,DRY PDR,UNSWTND"],"Chocolate syrup":[14181,"BEVERAGES,CHOC SYRUP"],"Orange juice":[9206,"ORANGE JUICE,RAW"],"Regular cola":[14148,"BEVERAGES,CARB,COLA,REG"],"Whipped cream":[1054,"CREAM,WHIPPED,CRM TOPPING,PRESSURIZED"],"Ice cream":[19095,"ICE CREAMS,VANILLA"],"Banana (for drinks)":[9040,"BANANAS,RAW"],"Ground beef 10%":[23562,"BEEF,GROUND,90% LN MEAT / 10% FAT,RAW"],"Ground beef 20%":[23572,"BEEF,GROUND,80% LN MEAT / 20% FAT,RAW"],"Liver":[13325,"BEEF,VAR MEATS&BY-PRODUCTS,LIVER,RAW"],"Thigh skinless":[5096,"CHICKEN,BROILERS OR FRYERS,DK MEAT,THIGH,MEAT ONLY,RAW"],"Chicken with skin":[5006,"CHICKEN,BROILERS OR FRYERS,MEAT & SKN,RAW"],"Turkey breast":[5710,"TURKEY,RTL PARTS,BREAST,MEAT ONLY,RAW"],"Tilapia":[15261,"FISH,TILAPIA,RAW"],"Shrimp":[15270,"CRUSTACEANS,SHRIMP,RAW (NOT PREVIOUSLY FROZEN)"],"Tuna in water":[15121,"FISH,TUNA,LT,CND IN H2O,DRND SOL"],"Egg":[1123,"EGG,WHL,RAW,FRSH"],"Egg white":[1124,"EGG,WHITE,RAW,FRESH"],"Lamb chops":[17029,"LAMB,DOM,RIB,LN&FAT,1/4\"FAT,CHOIC,RAW"],"Duck":[5139,"DUCK,DOMESTICATED,MEAT&SKN,RAW"],"Chicken wings":[5100,"CHICKEN,BROILERS OR FRYERS,WING,MEAT&SKN,RAW"],"Boiled egg":[1129,"EGG,WHL,CKD,HARD-BOILED"],"Rice raw":[20444,"RICE,WHITE,LONG-GRAIN,REG,RAW,UNENR"],"Rice cooked":[20045,"RICE,WHITE,LONG-GRAIN,REG,ENR,CKD"],"Pasta raw":[20120,"PASTA,DRY,ENR"],"Bulgur raw":[20012,"BULGUR,DRY"],"Oats":[20038,"OATS"],"Potato":[11352,"POTATOES,FLESH & SKN,RAW"],"Sweet potato":[11507,"SWEET POTATO,RAW,UNPREP"],"Brown rice cooked":[20037,"RICE,BROWN,LONG-GRAIN,CKD"],"Vermicelli pasta raw":[20120,"PASTA,DRY,ENR"],"Pasta cooked":[20121,"PASTA,CKD,ENR,WO/ ADDED SALT"],"Pita bread":[18041,"BREAD,PITA,WHITE,ENRICHED"],"Brown bread":[18075,"BREAD,WHOLE-WHEAT,COMM. PREPARED"],"Quinoa cooked":[20137,"QUINOA,CKD"],"Tomato":[11529,"TOMATOES,RED,RIPE,RAW,YEAR RND AVERAGE"],"Cucumber":[11205,"CUCUMBER,WITH PEEL,RAW"],"Onion":[11282,"ONIONS,RAW"],"Garlic":[11215,"GARLIC,RAW"],"Pepper":[11333,"PEPPERS,SWT,GRN,RAW"],"Zucchini":[11477,"SQUASH,SMMR,ZUCCHINI,INCL SKN,RAW"],"Eggplant":[11209,"EGGPLANT,RAW"],"Carrot":[11124,"CARROTS,RAW"],"Okra":[11278,"OKRA,RAW"],"Spinach":[11457,"SPINACH,RAW"],"Broccoli":[11090,"BROCCOLI,RAW"],"Lettuce":[11251,"LETTUCE,COS OR ROMAINE,RAW"],"Fava beans":[16053,"BROADBEANS (FAVA BNS),MATURE SEEDS,CKD,BLD,WO/SALT"],"Lentils raw":[16069,"LENTILS,RAW"],"Chickpeas":[16357,"CHICKPEAS,MATURE SEEDS,CKD,BLD,W/SALT"],"White beans":[16050,"BEANS,WHITE,MATURE SEEDS,CKD,BLD,WO/SALT"],"Falafel":[16138,"FALAFEL,HOME-PREPARED"],"Yogurt":[1116,"YOGURT,PLN,WHL MILK,8 GRAMS PROT PER 8 OZ"],"Greek yogurt":[1256,"YOGURT,GREEK,PLN,NONFAT"],"Cottage cheese":[1012,"CHEESE,COTTAGE,CRMD,LRG OR SML CURD"],"White cheese":[1019,"CHEESE,FETA"],"Mozzarella":[1026,"CHEESE,MOZZARELLA,WHL MILK"],"Banana":[9040,"BANANAS,RAW"],"Apple":[9003,"APPLES,RAW,WITH SKIN"],"Orange":[9200,"ORANGES,RAW,ALL COMM VAR"],"Date":[9087,"DATES,DEGLET NOOR"],"Watermelon":[9326,"WATERMELON,RAW"],"Grapes":[9132,"GRAPES,RED OR GRN (EURO TYPE,SUCH AS THOMPSON SEEDLESS),RAW"],"Mango":[9176,"MANGOS,RAW"],"Strawberry":[9316,"STRAWBERRIES,RAW"],"Avocado oil":[4581,"OIL,AVOCADO"],"Olive oil":[4053,"OIL,OLIVE,SALAD OR COOKING"],"Corn oil":[4518,"OIL,CORN,INDUSTRIAL & RTL,ALLPURP SALAD OR COOKING"],"Sunflower oil":[4506,"OIL,SUNFLOWER,LINOLEIC,(APPROX. 65%)"],"Ghee":[1003,"BUTTER OIL,ANHYDROUS"],"Mayonnaise":[4025,"SALAD DRSNG,MAYO,REG"],"Ketchup":[11949,"CATSUP,LOW SODIUM"],"Tomato paste":[11546,"TOMATO PRODUCTS,CND,PASTE,WO/ SALT ADDED"],"Olives":[9193,"OLIVES,RIPE,CND (SMALL-EXTRA LRG)"],"Green tea":[14278,"BEVERAGES,TEA,GRN,BREWED,REG"],"Cinnamon":[2010,"CINNAMON,GROUND"],"Salmon":[15236,"SALMON,ATLANTIC,FARMED,RAW"],"Tuna in oil":[15119,"TUNA,LT,CND IN OIL,DRND SOL"],"Mullet fish":[15055,"MULLET,STRIPED,RAW"],"Mackerel fish":[15046,"MACKEREL,ATLANTIC,RAW"],"Sardine fish":[15088,"SARDINE,ATLANTIC,CND IN OIL,DRND SOL W/BONE"],"Calamari fish":[15175,"SQUID,MIXED SPECIES,RAW"],"Peas":[11304,"PEAS,GREEN,RAW"],"Green beans":[11052,"BEANS,SNAP,GREEN,RAW"],"Coconut oil":[4047,"OIL,COCNT"],"Butter":[1001,"BUTTER,WITH SALT"],"Tahini":[12171,"SESAME BUTTER,TAHINI,FROM UNROASTED KRNLS"],"Cumin spice":[2014,"CUMIN SEED"],"Black pepper spice":[2030,"PEPPER,BLACK"],"Paprika spice":[2028,"PAPRIKA"],"Chili spice":[2009,"CHILI POWDER"],"Turmeric spice":[2043,"TURMERIC,GROUND"],"Coriander spice":[2013,"CORIANDER SEED"],"Chicken breast":[5062,"CHICKEN,BROILER OR FRYERS,BRST,SKINLESS,BNLESS,MEAT ONLY,RAW"]};
const USDA_VALS="bsfuel_usda",USDA_KEY="bsfuel_usda_key",USDA_AT="bsfuel_usda_at";
let usdaBusy=false;
const usdaGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
function applyUsda(vals){for(const kind in CAT)for(const c of CAT[kind])for(const x of c.items)if(vals[x.en])Object.assign(x,vals[x.en])}
async function usdaOne(key,[ndb,desc]){
  const q=encodeURIComponent(desc.replace(/[^A-Za-z0-9 ]+/g," "));
  const r=await fetch(`https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${encodeURIComponent(key)}&query=${q}&dataType=Foundation,SR%20Legacy&pageSize=50`);
  if(!r.ok)throw new Error(r.status);
  const hits=((await r.json()).foods||[]).filter(f=>Number(f.ndbNumber)===ndb);
  const f=hits.find(h=>h.dataType==="Foundation")||hits[0];
  if(!f)return null;
  const v=(...ids)=>{for(const id of ids){const n=f.foodNutrients.find(n=>String(n.nutrientNumber)===id);if(n&&Number.isFinite(n.value))return Math.round(n.value*10)/10}};
  const o={k:v("208","958","957"),p:v("203"),c:v("205"),f:v("204")};
  return Object.values(o).every(n=>n>=0)?o:null;
}
async function updateUsda(){
  if(usdaBusy)return;
  let key=localStorage.getItem(USDA_KEY);
  if(!key){key=(prompt(T("الصق مفتاح USDA المجاني (من api.data.gov/signup)","Paste your free USDA key (from api.data.gov/signup)"))||"").trim();if(!key)return}
  if(!isOnline())return say(T("إنت أوفلاين.","You are offline."));
  usdaBusy=true;
  const vals=usdaGet(USDA_VALS,{}),list=Object.entries(USDA_MAP),items=Object.values(CAT).flat().flatMap(c=>c.items);
  let ok=0,changed=0,skipped=0,i=0;
  try{
    for(const[en,ref]of list){
      i++;say(T(`بحدّث من USDA… ${i} من ${list.length}`,`Updating from USDA… ${i} of ${list.length}`));
      const o=await usdaOne(key,ref),x=items.find(x=>x.en===en);
      localStorage.setItem(USDA_KEY,key);
      // ignore missing results and suspicious jumps
      if(!o||!x||Math.abs(o.k-x.k)>Math.max(15,x.k*.25)){skipped++;continue}
      if(Math.round(o.k)!==Math.round(x.k))changed++;
      vals[en]=o;ok++;
    }
    localStorage.setItem(USDA_AT,Date.now());
    say(T(`تم: ${ok} صنف اتراجع، ${changed} اتغيروا، ${skipped} فضلوا زي ما هم.`,`Done: ${ok} checked, ${changed} changed, ${skipped} kept as they were.`));
  }catch(e){
    if(e.message==="403")localStorage.removeItem(USDA_KEY);
    say(T("التحديث وقف (المفتاح أو النت أو حد الطلبات). جرّب بعدين.","Update stopped (key, network or rate limit). Try later."));
  }finally{
    localStorage.setItem(USDA_VALS,JSON.stringify(vals));applyUsda(vals);usdaBusy=false;
  }
}
applyUsda(usdaGet(USDA_VALS,{}));
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest('[data-a="usda"]'))updateUsda()});
// monthly automatic check once a key has been saved
if(localStorage.getItem(USDA_KEY)&&isOnline()&&Date.now()-usdaGet(USDA_AT,0)>30*864e5)updateUsda();
