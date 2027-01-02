// Photo recognition: optional BYO Gemini API key (stored strictly on-device in localStorage),
// plus free on-device CLIP fallback and ZXing barcode scanner for browsers without BarcodeDetector.
const AI_LIB="https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5";
const GEM_KEY_STORE="bsfuel_gemini_key";
const GEM_MODEL_STORE="bsfuel_gemini_model";
const GEM_AUTO_STORE="bsfuel_gemini_auto";
const GEM_VERIFIED_STORE="bsfuel_gemini_verified";
const GEM_MODELS=["gemini-3.8-flash","gemini-3.5-flash-lite"];
const GEM_DEFAULT_MODEL="gemini-3.8-flash";
const GEM_TIMEOUT_MS=45000;
const GEM_MAX_B64=2800000;
let aiModel=null,aiBusy=false,gemBusy=false,gemAbortCtrl=null,gemScanSeq=0;

function getGemKey(){try{return(localStorage.getItem(GEM_KEY_STORE)||"").trim()}catch(e){return""}}
function setGemKey(v){try{const k=(v||"").trim();if(k)localStorage.setItem(GEM_KEY_STORE,k);else{localStorage.removeItem(GEM_KEY_STORE);localStorage.removeItem(GEM_VERIFIED_STORE)}return true}catch(e){return false}}
function getGemModel(){try{const m=localStorage.getItem(GEM_MODEL_STORE)||"";return GEM_MODELS.includes(m)?m:GEM_DEFAULT_MODEL}catch(e){return GEM_DEFAULT_MODEL}}
function setGemModel(m){try{if(GEM_MODELS.includes(m))localStorage.setItem(GEM_MODEL_STORE,m);return true}catch(e){return false}}
function getGemAuto(){try{const v=localStorage.getItem(GEM_AUTO_STORE);if(v===null)return!!getGemKey();return v==="1"}catch(e){return false}}
function setGemAuto(on){try{localStorage.setItem(GEM_AUTO_STORE,on?"1":"0");return true}catch(e){return false}}
function isGemVerified(){try{return localStorage.getItem(GEM_VERIFIED_STORE)==="1"&&!!getGemKey()}catch(e){return false}}
function setGemVerified(ok){try{if(ok)localStorage.setItem(GEM_VERIFIED_STORE,"1");else localStorage.removeItem(GEM_VERIFIED_STORE);return true}catch(e){return false}}

// Unified Gemini REST caller: sends key in header, falls back across models on 404/429/500/503,
// and retries once without thinkingConfig or search tools if rejected with 400.
async function gemFetch(key,model,body,signal){
  const list=[model,...GEM_MODELS.filter(x=>x!==model)];
  let lastRes=null,lastErr=null;
  const clone=obj=>JSON.parse(JSON.stringify(obj||{}));
  for(const m of list){
    let reqBody=clone(body);
    try{
      let res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},signal,body:JSON.stringify(reqBody)});
      lastRes=res;
      if(res.ok)return res;
      // Retry without thinkingConfig only. Never drop the search tool silently.
      if(res.status===400&&reqBody.generationConfig?.thinkingConfig){
        delete reqBody.generationConfig.thinkingConfig;
        res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},signal,body:JSON.stringify(reqBody)});
        lastRes=res;
        if(res.ok)return res;
      }
      // Auth errors (401/403) won't succeed on another model
      if(res.status===401||res.status===403)return res;
      // Fall back to next model on 404, 429, 500, 502, 503, 504
      if([404,429,500,502,503,504].includes(res.status))continue;
      return res;
    }catch(e){
      if(e&&e.name==="AbortError")throw e;
      lastErr=e;
    }
  }
  if(lastRes)return lastRes;
  throw lastErr||new Error("NETWORK_ERROR");
}
const gemText=d=>(d?.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||"").join("");

// Lightweight live verification ping for "Check & Save" button
async function verifyGemKey(key,model){
  if(!isOnline())throw new Error("OFFLINE");
  const k=(key||"").trim();
  if(!k)throw new Error("NO_KEY");
  const m=GEM_MODELS.includes(model)?model:GEM_DEFAULT_MODEL;
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),15000);
  try{
    const res=await gemFetch(k,m,{contents:[{parts:[{text:"Reply with OK"}]}],generationConfig:{maxOutputTokens:16}},ctrl.signal);
    if(!res.ok){
      const errTxt=await res.text().catch(()=>"");
      throw new Error(`HTTP_${res.status}:${errTxt.slice(0,120)}`);
    }
    return{ok:true,model:m};
  }catch(e){
    if(e&&e.name==="AbortError")throw new Error("TIMEOUT");
    throw e;
  }finally{
    clearTimeout(timer);
  }
}

const isHeicFile=file=>{
  const t=String(file?.type||"").toLowerCase(),n=String(file?.name||"").toLowerCase();
  return t.includes("heic")||t.includes("heif")||/\.(heic|heif)$/i.test(n);
};
const GEM_NATIVE_MIMES=["image/jpeg","image/png","image/webp","image/gif"];
function readFileAsDataUrl(file){
  return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result||""));r.onerror=()=>no(new Error("UNSUPPORTED_IMAGE"));r.readAsDataURL(file)});
}
function stripDataUrl(dataUrl){
  const comma=String(dataUrl||"").indexOf(",");
  return comma>=0?dataUrl.slice(comma+1):String(dataUrl||"");
}

// Smart client-side image compression before sending to Gemini:
// handles JPEG/PNG/WebP/GIF (+ white backdrop for transparent PNGs), progressive size cap,
// raw fallback for native MIME types if canvas decode fails, and clear error for undecodable HEIC.
async function compressForGemini(file,maxDim=1024,quality=0.78){
  if(!file)throw new Error("UNSUPPORTED_IMAGE");
  const rawMime=String(file.type||"").toLowerCase().replace("image/jpg","image/jpeg");
  const url=await readFileAsDataUrl(file);
  try{
    const im=new Image();
    im.src=url;
    await im.decode();
    const tries=[[maxDim,quality],[800,0.68],[640,0.58]];
    let out=null;
    for(const [dim,q] of tries){
      const scale=Math.min(1,dim/Math.max(im.width||1,im.height||1));
      const c=document.createElement("canvas");
      c.width=Math.max(1,Math.round((im.width||1)*scale));
      c.height=Math.max(1,Math.round((im.height||1)*scale));
      const ctx=c.getContext("2d");
      // Fill white so transparent PNG/WebP labels never turn solid black
      ctx.fillStyle="#ffffff";
      ctx.fillRect(0,0,c.width,c.height);
      ctx.drawImage(im,0,0,c.width,c.height);
      const dataUrl=c.toDataURL("image/jpeg",q);
      const base64=stripDataUrl(dataUrl);
      out={base64,mimeType:"image/jpeg",dataUrl,width:c.width,height:c.height};
      if(base64.length<=GEM_MAX_B64)break;
    }
    return out;
  }catch(decodeErr){
    if(isHeicFile(file))throw new Error("HEIC_UNSUPPORTED");
    const base64=stripDataUrl(url);
    if(GEM_NATIVE_MIMES.includes(rawMime)&&base64&&base64.length<=GEM_MAX_B64*1.35){
      return{base64,mimeType:rawMime,dataUrl:url,width:0,height:0};
    }
    throw new Error("UNSUPPORTED_IMAGE");
  }
}

function cleanJsonCandidate(raw){
  let txt=String(raw||"").trim();
  const fence=txt.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if(fence)txt=fence[1].trim();
  const firstObj=txt.indexOf("{"),firstArr=txt.indexOf("[");
  if(firstArr>=0&&(firstObj<0||firstArr<firstObj)){
    const lastArr=txt.lastIndexOf("]");
    if(lastArr>firstArr)txt=txt.slice(firstArr,lastArr+1);
  }else if(firstObj>=0){
    const lastObj=txt.lastIndexOf("}");
    if(lastObj>firstObj)txt=txt.slice(firstObj,lastObj+1);
  }
  // Strip trailing commas before } or ]
  return txt.replace(/,\s*([}\]])/g,"$1");
}

// Strict JSON parser for Gemini nutrition responses: supports single object,
// multi-item arrays [{...}], or {items:[...]} (e.g. mixed plates & menu photos).
function parseGeminiNutrition(raw){
  if(typeof raw!=="string"||!raw.trim())throw new Error("EMPTY_JSON");
  const parsed=JSON.parse(cleanJsonCandidate(raw));
  if(!parsed||typeof parsed!=="object")throw new Error("INVALID_JSON");
  const clampNum=(v,max)=>{const x=Number(String(v??"").replace(/[^\d.-]/g,""));if(!Number.isFinite(x)||x<0)return 0;return Math.round(Math.min(x,max)*10)/10};
  const normOne=(o)=>{
    if(!o||typeof o!=="object")return null;
    const name_en=String(o.name_en||o.name||o.food||o.item||o.name_ar||"Scanned food").trim().slice(0,120);
    const name_ar=String(o.name_ar||o.name||o.food||o.item||name_en).trim().slice(0,120);
    const unitRaw=String(o.unit_type||"serving").toLowerCase();
    const unit_type=["package","bag","serving","piece","bottle","meal","sachet"].includes(unitRaw)?unitRaw:"serving";
    let serving_g=clampNum(o.serving_g||o.servingGrams||o.serving_size_g||o.grams||100,5000)||100;
    // A single small sachet never weighs more than a few grams
    if(unit_type==="sachet"&&serving_g>10&&/sugar|sweetener|stevia|sucralose|splenda/i.test(`${o.name_en} ${o.product}`))serving_g=/sweetener|stevia|sucralose|splenda/i.test(`${o.name_en} ${o.product}`)?1:4;
    const servings_per_package=Math.max(0.5,clampNum(o.servings_per_package||1,100)||1);
    const package_g=clampNum(o.package_g||(serving_g*servings_per_package),10000)||serving_g;
    let kcal_100g=clampNum(o.kcal_100g??o.calories_100g??o.kcal??o.calories,902);
    const p_100g=clampNum(o.p_100g??o.protein_100g??o.protein??o.proteins,100);
    const c_100g=clampNum(o.c_100g??o.carbs_100g??o.carbs??o.carbohydrates,100);
    const f_100g=clampNum(o.f_100g??o.fat_100g??o.fat??o.fats,100);
    const kcal_per_serving=clampNum(o.kcal_per_serving??Math.round(kcal_100g*serving_g/100),5000);
    const kcal_per_package=clampNum(o.kcal_per_package??Math.round(kcal_100g*package_g/100),10000);
    if(!kcal_100g&&kcal_per_serving&&serving_g>0)kcal_100g=clampNum(kcal_per_serving*100/serving_g,902);
    const note=String(o.note||"").trim().slice(0,180);
    const confRaw=String(o.confidence||"medium").toLowerCase();
    const confidence=["high","medium","low"].includes(confRaw)?confRaw:"medium";
    if(!kcal_100g&&!p_100g&&!c_100g&&!f_100g&&!kcal_per_serving&&!kcal_per_package)return null;
    return{name_en,name_ar,unit_type,serving_g,servings_per_package,package_g,kcal_100g,p_100g,c_100g,f_100g,kcal_per_serving,kcal_per_package,confidence,note};
  };
  const arr=Array.isArray(parsed)?parsed:(Array.isArray(parsed.items)?parsed.items:null);
  if(arr){
    const valid=arr.map(normOne).filter(Boolean);
    if(!valid.length)throw new Error("EMPTY_NUTRITION");
    if(valid.length===1)return valid[0];
    // Combine multi-item plate into one clean meal total with item breakdown note
    const totG=Math.round(valid.reduce((a,x)=>a+x.serving_g,0)*10)/10;
    const totK=valid.reduce((a,x)=>a+x.kcal_100g*x.serving_g/100,0);
    const totP=valid.reduce((a,x)=>a+x.p_100g*x.serving_g/100,0);
    const totC=valid.reduce((a,x)=>a+x.c_100g*x.serving_g/100,0);
    const totF=valid.reduce((a,x)=>a+x.f_100g*x.serving_g/100,0);
    const sc=totG>0?100/totG:1;
    const name_en=valid.map(x=>x.name_en).slice(0,4).join(" + ").slice(0,120);
    const name_ar=valid.map(x=>x.name_ar).slice(0,4).join(" + ").slice(0,120);
    const note=valid.map(x=>`${x.name_en} (${Math.round(x.serving_g)}g · ${Math.round(x.kcal_100g*x.serving_g/100)} kcal)`).join(", ").slice(0,180);
    return{
      name_en,name_ar,unit_type:"meal",serving_g:totG,servings_per_package:1,package_g:totG,
      kcal_100g:clampNum(totK*sc,902),p_100g:clampNum(totP*sc,100),c_100g:clampNum(totC*sc,100),f_100g:clampNum(totF*sc,100),
      kcal_per_serving:Math.round(totK),kcal_per_package:Math.round(totK),
      confidence:valid.every(x=>x.confidence==="high")?"high":"medium",note
    };
  }
  const single=normOne(parsed);
  if(!single)throw new Error("EMPTY_NUTRITION");
  return single;
}

// Zero-drift portion weight calculation for photo review card
function computePhotoPortionGrams(gr,choice,mult=1,density=1){
  const m=Math.max(0.05,Number(mult)||1);
  const nm=String(gr?.name_en||"");
  const d=choice==="tsp"||choice==="tbsp"||choice==="cup"?(/sweetener|stevia|splenda/i.test(nm)?.5:/sugar/i.test(nm)&&!/free|drink|soda/i.test(nm)?.85:1):(Number(density)||1);
  const srv=Math.max(1,Number(gr?.serving_g)||100);
  const pkg=Math.max(srv,Number(gr?.package_g)||srv);
  if(choice==="package")return Math.round(pkg*m*10)/10;
  if(choice==="half_bag")return Math.round((pkg/2)*m*10)/10;
  if(choice==="oz")return Math.round(28.3495*m*10)/10;
  if(choice==="ml")return Math.round(d*m*10)/10;
  if(choice==="floz")return Math.round(29.5735*d*m*10)/10;
  if(choice==="tsp")return Math.round(5*d*m*10)/10;
  if(choice==="tbsp")return Math.round(15*d*m*10)/10;
  if(choice==="cup")return Math.round(240*d*m*10)/10;
  if(choice==="g")return Math.round(1*m*10)/10;
  return Math.round(srv*m*10)/10; // serving or piece
}

function geminiErrorMsg(err){
  const msg=String(err&&err.message||err||"");
  if(msg==="OFFLINE")return T("إنت أوفلاين. جرّب الباركود أو الإدخال اليدوي.","You are offline. Try barcode scan or manual entry.");
  if(msg==="NO_KEY")return T("مفيش مفتاح Gemini محفوظ. أضفه من الإعدادات أو استخدم البحث المجاني.","No Gemini key saved. Add it in settings or use free search.");
  if(msg==="HEIC_UNSUPPORTED")return T("المتصفح مش قادر يقرأ صورة HEIC دي. حوّلها لـ JPEG أو صوّرها من داخل التطبيق.","This browser cannot decode HEIC photos. Convert to JPEG or snap inside the app.");
  if(msg==="UNSUPPORTED_IMAGE")return T("صيغة الصورة مش مدعومة أو ملف الصورة تالف. جرّب صورة تانية (JPEG / PNG / WebP).","Unsupported or corrupted image file. Try another photo (JPEG / PNG / WebP).");
  if(msg==="EMPTY_NUTRITION"||msg==="EMPTY_JSON"||msg==="INVALID_JSON")return T("Gemini ما لقاش قيم غذائية واضحة في الصورة. قرّب الكاميرا من المنتج أو العلبة أو اكتب الاسم يدويًا.","Gemini couldn't read clear nutrition values from this photo. Move closer or type the name manually.");
  if(msg==="TIMEOUT"||err?.name==="AbortError")return T("الطلب خد وقت طويل. جرّب تاني أو أدخل البيانات يدويًا.","Request timed out. Retry or enter values manually.");
  if(/HTTP_404/.test(msg))return T("موديل Gemini ده مش متاح. حدّث التطبيق أو غيّر الموديل.","This Gemini model is unavailable. Update the app or change the model.");
  if(/HTTP_40[13]|API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(msg))return T("مفتاح Gemini غير صالح أو مالوش صلاحية. راجعه في الإعدادات.","Gemini API key is invalid or unauthorized. Check it in settings.");
  if(/429|RESOURCE_EXHAUSTED|quota/i.test(msg))return T("عدّيت حد الاستخدام (Quota). استنى شوية أو استخدم البحث المجاني.","Quota/rate limit reached. Wait a moment or use free search.");
  if(/HTTP_50[0234]/.test(msg))return T("سيرفر Gemini مشغول دلوقتي. جرّب كمان لحظة.","Gemini servers are busy right now. Please try again shortly.");
  return T("ما قدرتش أحلل الصورة عبر Gemini. جرّب البحث أو الإدخال اليدوي.","Could not analyze photo with Gemini. Try search or manual entry.");
}

async function analyzeWithGemini(file,opts={}){
  if(!isOnline())throw new Error("OFFLINE");
  const key=getGemKey();
  if(!key)throw new Error("NO_KEY");
  const model=getGemModel();
  const img=await compressForGemini(file,1024,0.78);
  const prompt=`You are reading a photo for a calorie tracker. It may be a packaged product, drink, nutrition label, menu item or a plate of food.
Step 1: read every visible word. Identify the exact brand, product name, flavor/variant, net weight and barcode digits. Never invent a brand or digits you cannot see (use "").
Step 2: if a Nutrition Facts label is readable, copy its values, convert them to per 100 g, and set label_visible true. Otherwise give your best estimate and set label_visible false.
serving_g is the real weight of ONE unit as eaten: read it from the pack; never default to 100. For a small sachet or stick (sugar, sweetener), or a box of them, use unit_type "sachet" and the weight of ONE sachet (sweetener about 1 g, sugar about 4 g).
Step 3: work out what is inside the pack: one item, a box of small sachets or sticks, a multipack, or one big bag with many servings. units_in_package is the count, unit_g the weight of one unit or serving, net_weight_g the printed total. label_serving_g and label_serving_kcal are copied exactly from the label (0 grams if unreadable).
Write note in English. Return ONLY one JSON object (for several different foods on a plate use {"items":[...]} with the same keys):
{"brand":"","product":"product name and flavor in English","barcode":"","label_visible":false,"name_en":"","name_ar":"","unit_type":"package|bag|serving|piece|bottle|meal|sachet","serving_g":0,"servings_per_package":1,"package_g":0,"kcal_100g":0,"p_100g":0,"c_100g":0,"f_100g":0,"confidence":"high|medium|low","note":"","pack_kind":"single|box_of_sachets|multipack|bag_of_servings","units_in_package":0,"unit_g":0,"net_weight_g":0,"label_serving_g":0,"label_serving_kcal":0}`;
  const extSig=opts.signal;
  const ctrl=new AbortController();
  const onExtAbort=()=>ctrl.abort();
  if(extSig){
    if(extSig.aborted)throw new Error("TIMEOUT");
    extSig.addEventListener("abort",onExtAbort,{once:true});
  }
  const timer=setTimeout(()=>ctrl.abort(),GEM_TIMEOUT_MS);
  const imgPart={inlineData:{mimeType:img.mimeType,data:img.base64}};
  const call=async(parts,useSearch)=>{
    const body={contents:[{parts}],generationConfig:{maxOutputTokens:4096,thinkingConfig:{thinkingLevel:"low"}}};
    if(useSearch)body.tools=[{google_search:{}}];
    else body.generationConfig.responseMimeType="application/json";
    const res=await gemFetch(key,model,body,ctrl.signal);
    if(!res.ok){
      const errTxt=await res.text().catch(()=>"");
      throw new Error(`HTTP_${res.status}:${errTxt.slice(0,140)}`);
    }
    return res.json();
  };
  try{
    let text=gemText(await call([{text:prompt},imgPart],false));
    let parsed=parseGeminiNutrition(text),verified=false;
    // Second pass only when needed: a clear label whose numbers add up is accepted at once
    let first={};
    try{first=JSON.parse(cleanJsonCandidate(text))||{}}catch(e){}
    const clear=first.label_visible===true&&first.confidence==="high"&&first.pack_kind==="single"&&Number(first.label_serving_g)>0&&Number(first.label_serving_kcal)>=0&&!photoWarnings(parsed).length;
    // Front of pack: look the product up first, and skip the second Gemini pass when it is found
    const fb=String(first.brand||"").trim(),fp=String(first.product||"").trim(),fc=String(first.barcode||"").replace(/\D/g,"");
    if(!first.items&&first.label_visible!==true&&fb&&fp){
      const barcode=/^\d{8,14}$/.test(fc)?fc:"";
      let found=await findOnOpenFoodFacts(fb,fp,barcode),source="off";
      if(!found){found=await findOnUsda(fb,fp,barcode);source="usda"}
      if(ctrl.signal.aborted)throw new Error("TIMEOUT");
      if(found){
        const base={...refinePhotoResult(parsed,first),thumb:img.dataUrl,verified:false};
        const url=source==="usda"?`https://fdc.nal.usda.gov/food-details/${encodeURIComponent(found.code)}/nutrients`:found.code?`https://world.openfoodfacts.org/product/${encodeURIComponent(found.code)}`:"";
        return{...base,...offToResult(found,base),source,sourceUrl:url};
      }
    }
    if(clear)verified=true;
    else try{
      const check=`Audit this JSON against the photo. Re-read the pack type, unit count, weight of ONE unit, net weight, serving size and calories. Check calories are close to 4*protein+4*carbs+9*fat. Fix every mistake and return ONLY the corrected JSON with the same keys:\n${cleanJsonCandidate(text)}`;
      const t2=gemText(await call([{text:check},imgPart],false));
      parsed=parseGeminiNutrition(t2);text=t2;verified=true;
    }catch(e){if(e&&e.name==="AbortError")throw e;console.warn("Check pass failed",e)}
    let id={};
    try{id=JSON.parse(cleanJsonCandidate(text))||{}}catch(e){}
    const base={...refinePhotoResult(parsed,id),thumb:img.dataUrl,verified};
    if(id.label_visible===true)return{...base,source:"label"};
    const brand=String(id.brand||"").trim(),product=String(id.product||"").trim();
    const code=String(id.barcode||"").replace(/\D/g,"");
    if(!brand&&!/^\d{8,14}$/.test(code))return{...base,source:"estimate"};
    // 1) Free product database on the web (no key needed)
    const off=await findOnOpenFoodFacts(brand,product,code);
    if(ctrl.signal.aborted)throw new Error("TIMEOUT");
    if(off)return{...base,...offToResult(off,base),source:"off",sourceUrl:off.code?`https://world.openfoodfacts.org/product/${encodeURIComponent(off.code)}`:""};
    // 2) Google Search grounding (needs a paid Gemini key on current models)
    try{
      const q=`Search the web for the official nutrition facts of this product: "${brand} ${product}". Prefer the manufacturer or restaurant website. If you cannot find this exact product, return {"found":false}. Otherwise return ONLY JSON: {"found":true,"name_en":"","name_ar":"","serving_g":0,"package_g":0,"kcal_100g":0,"p_100g":0,"c_100g":0,"f_100g":0,"confidence":"high|medium|low"}`;
      const data=await call([{text:q},imgPart],true);
      const chunks=data?.candidates?.[0]?.groundingMetadata?.groundingChunks||[];
      const t=gemText(data);
      if(chunks.length&&!/"found"\s*:\s*false/.test(t)){
        const url=chunks.map(c=>c.web?.uri).find(u=>/^https:\/\//.test(u||""))||"";
        return{...base,...parseGeminiNutrition(t),source:"web",sourceUrl:url};
      }
    }catch(e){
      if(e&&e.name==="AbortError")throw e;
      console.warn("Web search unavailable",e);
    }
    return{...base,source:"estimate"};
  }catch(e){
    if(e&&e.name==="AbortError")throw new Error("TIMEOUT");
    throw e;
  }finally{
    clearTimeout(timer);
    if(extSig)extSig.removeEventListener("abort",onExtAbort);
  }
}

// Strict name matching so a different product is never presented as a match
const prodWords=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’]/g,"").split(/[^a-z0-9\u0600-\u06ff]+/).filter(w=>w.length>1);
function matchScore(brand,product,candidate){
  const have=new Set(prodWords(candidate)),b=prodWords(brand),p=prodWords(product).filter(w=>!b.includes(w));
  if(!b.length||!p.length||!b.every(w=>have.has(w)))return 0;
  return p.filter(w=>have.has(w)).length/p.length;
}
async function findOnOpenFoodFacts(brand,product,code){
  if(/^\d{8,14}$/.test(code)){try{return await offBarcode(code)}catch(e){}}
  if(!brand||!product)return null;
  try{
    const list=await offSearch(`${brand} ${product}`);
    const best=list.map(x=>({x,s:matchScore(brand,product,x.en)})).sort((a,b)=>b.s-a.s)[0];
    return best&&best.s>=0.75?best.x:null;
  }catch(e){return null}
}
// Free second source: USDA FoodData Central branded (US) products. Values are per 100 g or ml.
async function findOnUsda(brand,product,code){
  if(!brand||!product)return null;
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),8000);
  try{
    const key=(typeof getUsdaKey==="function"&&getUsdaKey())||"DEMO_KEY";
    const res=await fetch(`https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${encodeURIComponent(key)}&query=${encodeURIComponent(`${brand} ${product}`)}&dataType=Branded&pageSize=15`,{signal:ctrl.signal});
    if(!res.ok)return null;
    const foods=(await res.json()).foods||[],digits=s=>String(s||"").replace(/\D/g,"").replace(/^0+/,"");
    let f=code?foods.find(f=>digits(f.gtinUpc)===digits(code)&&digits(code)):null;
    if(!f){const best=foods.map(x=>({x,s:matchScore(brand,product,`${x.brandName||""} ${x.brandOwner||""} ${x.description||""}`)})).sort((a,b)=>b.s-a.s)[0];f=best&&best.s>=0.75?best.x:null}
    if(!f)return null;
    const val=n=>{const m=(f.foodNutrients||[]).find(x=>String(x.nutrientNumber)===n);return m?Number(m.value)||0:null};
    const k=val("208");
    if(k===null)return null;
    const srvG=/^(g|grm|ml|mlt)$/i.test(f.servingSizeUnit||"")?Number(f.servingSize)||0:0;
    return{en:`${f.description} (${f.brandName||f.brandOwner||brand})`,k,p:val("203")||0,c:val("205")||0,f:val("204")||0,srvG,code:f.fdcId};
  }catch(e){return null}finally{clearTimeout(timer)}
}
function offToResult(x,base){
  const serving_g=base.unit_type==="sachet"?base.serving_g:(x.srvG||base.serving_g),package_g=Math.max(serving_g,base.package_g||serving_g);
  return{name_en:x.en,serving_g,package_g,kcal_100g:Math.min(902,x.k),p_100g:Math.min(100,x.p),c_100g:Math.min(100,x.c),f_100g:Math.min(100,x.f),confidence:"high",kcal_per_serving:Math.round(Math.min(902,x.k)*serving_g/100),kcal_per_package:Math.round(Math.min(902,x.k)*package_g/100)};
}
// Shows the user where the numbers came from
function photoSourceHtml(gr){
  const m={label:["✅ من ملصق المنتج","✅ Read from the label"],off:["🌐 من قاعدة Open Food Facts، طابق العبوة","🌐 From Open Food Facts, compare with your pack"],usda:["🇺🇸 من قاعدة USDA، طابق العبوة","🇺🇸 From the USDA database, compare with your pack"],web:["🔎 من بحث جوجل","🔎 From Google Search"],estimate:["⚠️ تقدير من الصورة، صوّر ملصق القيم الغذائية للدقة","⚠️ Estimate from the photo. Snap the nutrition label for accuracy"]}[gr.source]||null;
  if(!m)return"";
  const link=gr.sourceUrl?` · <a href="${esc(gr.sourceUrl)}" target="_blank" rel="noopener">${T("المصدر","Source")}</a>`:"";
  const label=gr.source==="estimate"?`<button type="button" class="go" data-a="gemLabel">${T("📸 صوّر ملصق القيم","📸 Snap nutrition label")}</button>`:"";
  const warn=gr.labelMsg?`<p class="muted-note" role="alert">${esc(gr.labelMsg)}</p>`:"";
  return`<p class="muted-note">${T(m[0],m[1])}${link}</p>${warn}${label}`;
}

async function runGeminiOnFallback(){
  const d=D,file=d&&d.fbFile;
  if(!file)return;
  if(!getGemKey()){
    offErr=geminiErrorMsg({message:"NO_KEY"});
    render();
    return;
  }
  // Cancel any stale in-flight scan so consecutive photos are never dropped
  if(gemAbortCtrl){try{gemAbortCtrl.abort()}catch(e){}}
  const ctrl=new AbortController();
  gemAbortCtrl=ctrl;
  const mySeq=++gemScanSeq;
  gemBusy=true;
  offErr="";
  offStatus=T("بضغط الصورة وأحللها بـ Gemini…","Compressing & analyzing with Gemini…");
  if(D===d)render();
  try{
    const result=await analyzeWithGemini(file,{signal:ctrl.signal});
    if(mySeq!==gemScanSeq||D!==d)return;
    D.gemRes=result;
    D.stage="gemini_review";
    offStatus="";offErr="";
    render();
  }catch(e){
    if(mySeq!==gemScanSeq||D!==d)return;
    console.error(e);
    offStatus="";
    offErr=geminiErrorMsg(e);
    render();
  }finally{
    if(mySeq===gemScanSeq){
      gemBusy=false;
      gemAbortCtrl=null;
    }
  }
}

// Second photo of the nutrition label: the old estimate stays unless the label is really read
async function scanLabel(file){
  const d=D,old=d&&d.gemRes;
  if(!file||!old||gemBusy)return;
  gemBusy=true;
  d.gemRes={...old,labelMsg:T("بقرا الملصق…","Reading the label…")};render();
  let next;
  try{
    const r=await analyzeWithGemini(file);
    next=r.source==="label"
      ?{...r,name_en:old.name_en,name_ar:old.name_ar,thumb:old.thumb}
      :{...old,labelMsg:T("الملصق مش واضح. قرّب وصوّر تاني في نور كويس.","Label not readable. Move closer, use good light and try again.")};
  }catch(e){next={...old,labelMsg:geminiErrorMsg(e)}}
  finally{gemBusy=false}
  if(D!==d||d.stage!=="gemini_review")return;
  d.gemRes=next;render();
}
function pickLabelPhoto(){
  const i=document.createElement("input");
  i.type="file";i.accept="image/*";i.setAttribute("capture","environment");
  i.onchange=()=>scanLabel(i.files&&i.files[0]);
  i.click();
}

function loadModel(){
  aiModel||=import(AI_LIB).then(m=>m.pipeline("zero-shot-image-classification","Xenova/clip-vit-base-patch32",{dtype:"q8"}))
    .catch(e=>{aiModel=null;throw e});
  return aiModel;
}
async function recognizePhoto(){
  const d=D,file=d&&d.fbFile;
  if(!file||aiBusy)return;
  aiBusy=true;
  const status=t=>{if(D===d&&d.stage==="photo_fallback"){offStatus=t;render()}};
  status(T("بتعرف على الصورة… أول مرة بتنزّل الموديل (حوالي 150 ميجا)، الأفضل على Wi-Fi.","Recognizing… the first run downloads the model (about 150 MB), use Wi-Fi."));
  let url="";
  try{
    const items=CAT[d.kind].flatMap(c=>c.items);
    const name=x=>x.en.replace(/\(.*?\)/g,"").trim();
    const model=await loadModel();
    url=URL.createObjectURL(await toJpeg(file));
    const out=await model(url,items.map(name),{hypothesis_template:"a photo of {}"});
    if(D!==d||d.stage!=="photo_fallback")return;
    localRes=out.slice(0,5).map(r=>({...items.find(x=>name(x)===r.label),local:1,kind:d.kind}));
    offRes=[];
    status(T("أقرب النتائج (تخمين، راجعها). اختار الصح وظبط الكمية.","Closest matches (a guess, check them). Pick one and set the amount."));
  }catch(e){
    console.error(e);
    status(T("التعرف ما اشتغلش. اتأكد من النت أو اكتب الاسم في البحث.","Recognition failed. Check your connection or type the name."));
  }finally{
    aiBusy=false;
    if(url)URL.revokeObjectURL(url);
  }
}
// Barcode fallback for browsers without BarcodeDetector (e.g. iPhone Safari)
async function zxingScan(file){
  let url="";
  try{
    if(!window.ZXingBrowser)await new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/umd/zxing-browser.min.js";s.onload=ok;s.onerror=no;document.head.appendChild(s)});
    url=URL.createObjectURL(await toJpeg(file));
    const r=await new ZXingBrowser.BrowserMultiFormatReader().decodeFromImageUrl(url);
    return /^\d{8,14}$/.test(r.getText())?r.getText():null;
  }catch(e){return null}
  finally{if(url)URL.revokeObjectURL(url)}
}
document.addEventListener("click",e=>{
  if(!e.target.closest)return;
  if(e.target.closest('[data-a="aiPhoto"]'))recognizePhoto();
  if(e.target.closest('[data-a="gemScan"]'))runGeminiOnFallback();
  if(e.target.closest('[data-a="gemLabel"]'))pickLabelPhoto();
});

// ---- Package check: what is inside the pack and how much one unit weighs ----
function refinePhotoResult(gr,id){
  if(!gr||!id||Array.isArray(id.items))return gr;
  const num=v=>{const x=Number(v);return Number.isFinite(x)&&x>0?x:0};
  const r={...gr},count=num(id.units_in_package),unit=num(id.unit_g),lg=num(id.label_serving_g),lk=num(id.label_serving_kcal);
  const sachet=id.pack_kind==="box_of_sachets"||r.unit_type==="sachet";
  if(unit)r.serving_g=unit;
  if(sachet){
    r.unit_type="sachet";
    if((!unit||r.serving_g>10)&&/sugar|sweetener|stevia|sucralose|splenda/i.test(r.name_en))r.serving_g=/sweetener|stevia|sucralose|splenda/i.test(r.name_en)?1:4;
  }
  r.units=count||num(r.servings_per_package)||1;
  r.package_g=num(id.net_weight_g)||(count?count*r.serving_g:Math.max(r.serving_g,num(r.package_g)));
  // Numbers printed on the label beat any per-100 g conversion made by the model
  if(id.label_visible===true&&lg&&id.label_serving_kcal!=null)r.kcal_100g=Math.round(Math.min(902,lk*100/lg)*10)/10;
  return r;
}
function photoWarnings(gr){
  const calc=gr.p_100g*4+gr.c_100g*4+gr.f_100g*9,w=[];
  if(!(gr.unit_type==="sachet"&&gr.serving_g<=1.5)&&Math.abs(calc-gr.kcal_100g)>Math.max(40,gr.kcal_100g*.25))w.push(T("السعرات مش متوافقة مع البروتين والكارب والدهون. راجع الملصق قبل الحفظ.","Calories don't match protein, carbs and fat. Check the label before saving."));
  if(gr.p_100g+gr.c_100g+gr.f_100g>105)w.push(T("مجموع المغذيات أكبر من 100 جم. راجع الأرقام.","Macros add up to more than 100 g. Check the numbers."));
  return w;
}
function photoPackHtml(gr){
  const one=R(gr.kcal_100g*gr.serving_g/100),unit=gr.unit_type==="sachet"?T("كيس صغير","sachet"):T("حصة / قطعة","serving / piece");
  const count=gr.units>1?` · ${T("العدد","count")}: ${gr.units}`:"";
  return`<p class="muted-note">📦 ${unit} = <b>${weightText(gr.serving_g)}</b> = <b>${one} ${T("سعرة","kcal")}</b><br>${T("العبوة كلها","Whole pack")}: ${weightText(gr.package_g)} = ${R(gr.kcal_100g*gr.package_g/100)} ${T("سعرة","kcal")}${count}</p>`+photoWarnings(gr).map(w=>`<p class="muted-note" role="alert">⚠️ ${w}</p>`).join("");
}
function photoUnitOptions(gr){
  const g=T("جم","g");
  return[["serving",gr.unit_type==="sachet"?`${T("كيس صغير","Sachet")} (${gr.serving_g} ${g})`:`${T("حصة / قطعة","Serving / piece")} (${gr.serving_g} ${g})`],
    ["package",`${T("العبوة كلها","Whole pack")} (${gr.package_g} ${g})`],["half_bag",T("نص العبوة","Half pack")],
    ["g",T("جرام","Gram")],["oz",T("أونصة (28 جم)","Ounce (28 g)")],["tsp",T("معلقة صغيرة","Teaspoon")],["tbsp",T("معلقة كبيرة","Tablespoon")],
    ["cup",T("كوباية (240 مل)","Cup (240 ml)")],["ml",T("مللي","mL")],["floz",T("أونصة سائلة (30 مل)","fl oz (30 ml)")]];
}
