// US Edition (v30): curated US grocery staples, region filter, chain quick-fill names,
// zero-drift unit conversions, saved combos CRUD, and Live Online Restaurant Lookup (Gemini + Google Search grounding).
const US_CHAINS=["McDonald's","Taco Bell","KFC","Chick-fil-A","Chipotle","In-N-Out","Subway","Starbucks"];
const COMBOS_STORE="bsfuel_combos";

// Curated US grocery & everyday staples (appended cleanly to CAT without touching existing items)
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
      "بروكلي مجمد (تريدر جوز)|Frozen broccoli florets|34|2.8|6.6|0.4|0.4|150|cup",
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
        cat.items.push({ar,en,k:+K,p:+p,c:+c,f:+f,d:+d,pc:+pc,u:u==="serving"?"piece":u,region:"us",serving_g:+pc});
        existing.add(en.toLowerCase());
      }
    }
  }
}

const EG_REGEX=/baladi|fino|koshari|stuffed veg|molokhia|fava|falafel|tahini|mullet|bechamel|turkish coffee|hibiscus|sugarcane|aged cheese|cottage cheese|ok(r|a)|liver|sausage|freekeh/i;
function itemRegion(x){
  if(x&&x.region)return x.region;
  if(x&&EG_REGEX.test(x.en||""))return"eg";
  return"both";
}
function matchRegion(x,filter){
  if(!filter||filter==="all")return true;
  const r=itemRegion(x);
  if(filter==="us")return r==="us"||r==="both";
  if(filter==="eg")return r==="eg"||r==="both";
  return true;
}

// Zero-drift unit conversion helpers
const US_UNIT_GRAMS=(u,servingG=100,density=1)=>{
  if(u==="g")return 1;
  if(u==="oz")return 28.3495;
  if(u==="tbsp")return 15*(density||1);
  if(u==="cup")return 240*(density||1);
  if(u==="serving")return Math.max(1,Number(servingG)||100);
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
    if(out.length>=5)break;
  }
  return out;
}

// Parse Gemini live restaurant nutrition JSON
function parseGeminiMealEstimate(raw){
  if(typeof raw!=="string"||!raw.trim())throw new Error("EMPTY_JSON");
  let txt=raw.trim();
  const fence=txt.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if(fence)txt=fence[1].trim();
  const first=txt.indexOf("{"),last=txt.lastIndexOf("}");
  if(first>=0&&last>first)txt=txt.slice(first,last+1);
  const obj=JSON.parse(txt);
  if(!obj||typeof obj!=="object")throw new Error("INVALID_JSON");
  const num=(v,max)=>{const x=Number(v);if(!Number.isFinite(x)||x<0)return 0;return Math.round(Math.min(x,max)*10)/10};
  const name_en=String(obj.name_en||obj.name||obj.name_ar||"Restaurant meal").trim().slice(0,120);
  const name_ar=String(obj.name_ar||obj.name||name_en).trim().slice(0,120);
  let kcal_min=Math.round(num(obj.kcal_min??obj.calories_min??obj.kcal??obj.calories,5000));
  let kcal_max=Math.round(num(obj.kcal_max??obj.calories_max??kcal_min,5000));
  if(kcal_max<kcal_min){const t=kcal_min;kcal_min=kcal_max;kcal_max=t}
  const p=num(obj.p??obj.protein,400);
  const c=num(obj.c??obj.carbs,700);
  const f=num(obj.f??obj.fat,400);
  const serving_g=Math.max(1,Math.round(num(obj.serving_g||250,5000)||250));
  const serving_note=String(obj.serving_note||obj.note||"").trim().slice(0,200);
  const confRaw=String(obj.confidence||"medium").toLowerCase();
  const confidence=["high","medium","low"].includes(confRaw)?confRaw:"medium";
  if(!kcal_min&&!kcal_max&&!p&&!c&&!f)throw new Error("EMPTY_NUTRITION");
  return{chain:String(obj.chain||"Restaurant").slice(0,50),name_en,name_ar,kcal_min,kcal_max,p,c,f,serving_g,serving_note,note:serving_note,confidence};
}

// Live online restaurant lookup using Gemini + Google Search grounding (with graceful 1-time fallback retry)
async function lookupRestaurantLive(chain,mealText){
  if(!isOnline())throw new Error("OFFLINE");
  const key=typeof getGemKey==="function"?getGemKey():"";
  if(!key)throw new Error("NO_KEY");
  const model=typeof getGemModel==="function"?getGemModel():"gemini-2.5-flash";
  const queryText=[chain&&chain!=="all"?chain:"",String(mealText||"").trim()].filter(Boolean).join(" — ").slice(0,400);
  const prompt=`Find current official nutrition facts for this restaurant meal and customizations: "${queryText}".
Use Google Search if available to check the official published menu nutrition.
Return ONLY a single valid JSON object with exact keys (totals for the ordered meal, NOT per 100g):
{"chain":"Restaurant name","name_en":"English meal name","name_ar":"Arabic meal name","kcal_min":0,"kcal_max":0,"p":0,"c":0,"f":0,"serving_g":300,"serving_note":"Note about serving/sauces/customizations","confidence":"high|medium|low"}
No markdown fences, no extra prose.`;

  const callApi=async(withGrounding)=>{
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),25000);
    try{
      const body={
        contents:[{parts:[{text:prompt}]}],
        generationConfig:{temperature:0.1}
      };
      if(withGrounding){
        body.tools=[{google_search:{}}];
      }else{
        body.generationConfig.responseMimeType="application/json";
      }
      const url=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      const res=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},signal:ctrl.signal,body:JSON.stringify(body)});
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
    // Retry once without google_search if the key/tier rejects grounding tools
    if(/HTTP_400|google_search|tool|not supported|unknown name/i.test(msg)){
      grounded=false;
      data=await callApi(false);
    }else{
      throw e;
    }
  }
  const text=data?.candidates?.[0]?.content?.parts?.[0]?.text||"";
  const parsed=parseGeminiMealEstimate(text);
  const sources=grounded?extractGroundingSources(data):[];
  return{
    ...parsed,
    grounded,
    sources,
    source_note:grounded
      ?(sources.length?T("مصدر مباشر من بحث الويب","Grounded with live web search"):T("بحث ويب مباشر (بدون روابط مرفقة)","Live web search (no citations returned)"))
      :T("تقدير ذكاء اصطناعي (بحث الويب غير متاح لهذا المفتاح)","AI estimate (live web search unavailable on this key)")
  };
}
