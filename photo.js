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
let aiModel=null,aiBusy=false,gemBusy=false;

function getGemKey(){try{return(localStorage.getItem(GEM_KEY_STORE)||"").trim()}catch(e){return""}}
function setGemKey(v){try{const k=(v||"").trim();if(k)localStorage.setItem(GEM_KEY_STORE,k);else{localStorage.removeItem(GEM_KEY_STORE);localStorage.removeItem(GEM_VERIFIED_STORE)}return true}catch(e){return false}}
function getGemModel(){try{const m=localStorage.getItem(GEM_MODEL_STORE)||"";return GEM_MODELS.includes(m)?m:GEM_DEFAULT_MODEL}catch(e){return GEM_DEFAULT_MODEL}}
function setGemModel(m){try{if(GEM_MODELS.includes(m))localStorage.setItem(GEM_MODEL_STORE,m);return true}catch(e){return false}}
function getGemAuto(){try{const v=localStorage.getItem(GEM_AUTO_STORE);if(v===null)return!!getGemKey();return v==="1"}catch(e){return false}}
function setGemAuto(on){try{localStorage.setItem(GEM_AUTO_STORE,on?"1":"0");return true}catch(e){return false}}
function isGemVerified(){try{return localStorage.getItem(GEM_VERIFIED_STORE)==="1"&&!!getGemKey()}catch(e){return false}}
function setGemVerified(ok){try{if(ok)localStorage.setItem(GEM_VERIFIED_STORE,"1");else localStorage.removeItem(GEM_VERIFIED_STORE);return true}catch(e){return false}}

// One place for every Gemini call: key in a header; if a model is retired (404), try the next one
async function gemFetch(key,model,body,signal){
  let res;
  for(const m of [model,...GEM_MODELS.filter(x=>x!==model)]){
    res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},signal,body:JSON.stringify(body)});
    if(res.status!==404)break;
  }
  return res;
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
    const res=await gemFetch(k,m,{contents:[{parts:[{text:"Reply with OK"}]}]},ctrl.signal);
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

// Compress image client-side before sending to Gemini (max 1024px JPEG ~0.75)
async function compressForGemini(file,maxDim=1024,quality=0.75){
  const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(file)});
  const im=new Image();im.src=url;await im.decode();
  const scale=Math.min(1,maxDim/Math.max(im.width||1,im.height||1));
  const c=document.createElement("canvas");
  c.width=Math.max(1,Math.round(im.width*scale));
  c.height=Math.max(1,Math.round(im.height*scale));
  c.getContext("2d").drawImage(im,0,0,c.width,c.height);
  const dataUrl=c.toDataURL("image/jpeg",quality);
  const comma=dataUrl.indexOf(",");
  return{base64:comma>=0?dataUrl.slice(comma+1):dataUrl,mimeType:"image/jpeg",dataUrl,width:c.width,height:c.height};
}

// Strict JSON parser for Gemini nutrition responses
function parseGeminiNutrition(raw){
  if(typeof raw!=="string"||!raw.trim())throw new Error("EMPTY_JSON");
  let txt=raw.trim();
  const fence=txt.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if(fence)txt=fence[1].trim();
  const first=txt.indexOf("{"),last=txt.lastIndexOf("}");
  if(first>=0&&last>first)txt=txt.slice(first,last+1);
  const obj=JSON.parse(txt);
  if(!obj||typeof obj!=="object")throw new Error("INVALID_JSON");
  const clampNum=(v,max)=>{const x=Number(v);if(!Number.isFinite(x)||x<0)return 0;return Math.round(Math.min(x,max)*10)/10};
  const name_en=String(obj.name_en||obj.name||obj.name_ar||"Scanned food").trim().slice(0,120);
  const name_ar=String(obj.name_ar||obj.name||name_en).trim().slice(0,120);
  const unitRaw=String(obj.unit_type||"serving").toLowerCase();
  const unit_type=["package","bag","serving","piece","bottle","meal"].includes(unitRaw)?unitRaw:"serving";
  const serving_g=clampNum(obj.serving_g||obj.servingGrams||100,5000)||100;
  const servings_per_package=Math.max(0.5,clampNum(obj.servings_per_package||1,100)||1);
  const package_g=clampNum(obj.package_g||(serving_g*servings_per_package),10000)||serving_g;
  let kcal_100g=clampNum(obj.kcal_100g??obj.calories_100g??obj.kcal,902);
  const p_100g=clampNum(obj.p_100g??obj.protein_100g??obj.protein,100);
  const c_100g=clampNum(obj.c_100g??obj.carbs_100g??obj.carbs,100);
  const f_100g=clampNum(obj.f_100g??obj.fat_100g??obj.fat,100);
  const kcal_per_serving=clampNum(obj.kcal_per_serving??Math.round(kcal_100g*serving_g/100),5000);
  const kcal_per_package=clampNum(obj.kcal_per_package??Math.round(kcal_100g*package_g/100),10000);
  if(!kcal_100g&&kcal_per_serving&&serving_g>0)kcal_100g=clampNum(kcal_per_serving*100/serving_g,902);
  const note=String(obj.note||"").trim().slice(0,180);
  const confRaw=String(obj.confidence||"medium").toLowerCase();
  const confidence=["high","medium","low"].includes(confRaw)?confRaw:"medium";
  if(!kcal_100g&&!p_100g&&!c_100g&&!f_100g&&!kcal_per_serving&&!kcal_per_package)throw new Error("EMPTY_NUTRITION");
  return{name_en,name_ar,unit_type,serving_g,servings_per_package,package_g,kcal_100g,p_100g,c_100g,f_100g,kcal_per_serving,kcal_per_package,confidence,note};
}

// Zero-drift portion weight calculation for photo review card
function computePhotoPortionGrams(gr,choice,mult=1){
  const m=Math.max(0.1,Number(mult)||1);
  const srv=Math.max(1,Number(gr?.serving_g)||100);
  const pkg=Math.max(srv,Number(gr?.package_g)||srv);
  if(choice==="package")return Math.round(pkg*m*10)/10;
  if(choice==="half_bag")return Math.round((pkg/2)*m*10)/10;
  if(choice==="oz")return Math.round(28.3495*m*10)/10;
  if(choice==="g")return Math.round(1*m*10)/10;
  return Math.round(srv*m*10)/10; // serving or piece
}

function geminiErrorMsg(err){
  const msg=String(err&&err.message||err||"");
  if(msg==="OFFLINE")return T("إنت أوفلاين. جرّب الباركود أو الإدخال اليدوي.","You are offline. Try barcode scan or manual entry.");
  if(msg==="NO_KEY")return T("مفيش مفتاح Gemini محفوظ. أضفه من الإعدادات أو استخدم البحث المجاني.","No Gemini key saved. Add it in settings or use free search.");
  if(msg==="TIMEOUT"||err?.name==="AbortError")return T("الطلب خد وقت طويل. جرّب تاني أو أدخل البيانات يدويًا.","Request timed out. Retry or enter values manually.");
  if(/HTTP_404/.test(msg))return T("موديل Gemini ده مش متاح. حدّث التطبيق أو غيّر الموديل.","This Gemini model is unavailable. Update the app or change the model.");
  if(/HTTP_40[13]|API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(msg))return T("مفتاح Gemini غير صالح أو مالوش صلاحية. راجعه في الإعدادات.","Gemini API key is invalid or unauthorized. Check it in settings.");
  if(/429|RESOURCE_EXHAUSTED|quota/i.test(msg))return T("عدّيت حد الاستخدام (Quota). استنى شوية أو استخدم البحث المجاني.","Quota/rate limit reached. Wait a moment or use free search.");
  return T("ما قدرتش أحلل الصورة عبر Gemini. جرّب البحث أو الإدخال اليدوي.","Could not analyze photo with Gemini. Try search or manual entry.");
}

async function analyzeWithGemini(file){
  if(!isOnline())throw new Error("OFFLINE");
  const key=getGemKey();
  if(!key)throw new Error("NO_KEY");
  const model=getGemModel();
  const img=await compressForGemini(file,1024,0.75);
  const prompt=`Analyze this food, packaged product, bottle, or nutrition label photo. Return ONLY a single valid JSON object with these exact keys (include per-100g values AND container/serving details):
{"name_en":"English name","name_ar":"Arabic name","unit_type":"package|bag|serving|piece|bottle|meal","serving_g":100,"servings_per_package":1,"package_g":100,"kcal_100g":0,"p_100g":0,"c_100g":0,"f_100g":0,"kcal_per_serving":0,"kcal_per_package":0,"confidence":"high|medium|low","note":"Short note about package size or label"}
If a nutrition label is visible, read exact published values. No markdown fences, no extra prose.`;
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),GEM_TIMEOUT_MS);
  try{
    const res=await gemFetch(key,model,{contents:[{parts:[{text:prompt},{inline_data:{mime_type:img.mimeType,data:img.base64}}]}],generationConfig:{responseMimeType:"application/json"}},ctrl.signal);
    if(!res.ok){
      const errTxt=await res.text().catch(()=>"");
      throw new Error(`HTTP_${res.status}:${errTxt.slice(0,120)}`);
    }
    const data=await res.json();
    const text=gemText(data);
    const parsed=parseGeminiNutrition(text);
    return{...parsed,thumb:img.dataUrl};
  }catch(e){
    if(e&&e.name==="AbortError")throw new Error("TIMEOUT");
    throw e;
  }finally{
    clearTimeout(timer);
  }
}

async function runGeminiOnFallback(){
  const d=D,file=d&&d.fbFile;
  if(!file||gemBusy)return;
  if(!getGemKey()){
    offErr=geminiErrorMsg({message:"NO_KEY"});
    render();
    return;
  }
  gemBusy=true;
  offErr="";
  offStatus=T("بضغط الصورة وأحللها بـ Gemini…","Compressing & analyzing with Gemini…");
  if(D===d&&d.stage==="photo_fallback")render();
  try{
    const result=await analyzeWithGemini(file);
    if(D!==d)return;
    D.gemRes=result;
    D.stage="gemini_review";
    offStatus="";offErr="";
    render();
  }catch(e){
    console.error(e);
    if(D===d){
      offStatus="";
      offErr=geminiErrorMsg(e);
      render();
    }
  }finally{
    gemBusy=false;
  }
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
});
