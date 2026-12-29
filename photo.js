// On-device food photo recognition (CLIP). Free, no API key; the photo never leaves the phone.
const AI_LIB="https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5";
let aiModel=null,aiBusy=false;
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
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest('[data-a="aiPhoto"]'))recognizePhoto()});
