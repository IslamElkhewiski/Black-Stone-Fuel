// Rescue layer: independent of app.js, so it still works when the app is broken.
(()=>{
const GOOD="bsgood",FLAG="./__rollback";
const FILES=["./","./index.html","./style.css","./recover.js","./app.js","./us-menus.js","./photo.js","./usda.js","./nav.js","./help.js","./dropdown.js","./manifest.webmanifest","./privacy.html","./icons/favicon.png","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png"];
let broken=false,busy=false;
const T=(a,e)=>{try{return JSON.parse(localStorage.getItem("bsfit2")).lang==="ar"?a:e}catch(x){return e}};
const remote=async()=>{const r=await fetch("./sw.js?t="+Date.now(),{cache:"no-store"});if(!r.ok)throw 0;return((await r.text()).match(/bsfuel-v\d+/)||[""])[0]};
const flag=async()=>{if(!("caches"in window))return null;const r=await(await caches.open(GOOD)).match(FLAG);return r?r.text():null};
const dropApp=async()=>{for(const k of await caches.keys())if(k.startsWith("bsfuel-"))await caches.delete(k)};
function bar(msg,label,fn){
  let d=document.getElementById("rescue");
  if(!d){d=document.createElement("div");d.id="rescue";d.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:999;background:#3a1414;color:#fff;padding:12px 12px calc(12px + env(safe-area-inset-bottom,0px));text-align:center;font:16px system-ui";(document.body||document.documentElement).appendChild(d)}
  d.textContent=msg+" ";
  if(label){const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="padding:8px 16px;border-radius:20px;border:0;font-weight:700";b.onclick=fn;d.appendChild(b)}
}
const offer=()=>{broken=true;bar(T("حصل خطأ في التطبيق.","The app hit an error."),T("صلّحه","Repair"),repair)};
async function repair(){
  if(busy)return;busy=true;bar(T("بصلّح…","Repairing…"));
  try{
    let online=true,ver="";try{ver=await remote()}catch(e){online=false}
    // Step 1: download a fresh copy
    if(online&&!sessionStorage.getItem("bsfix")){sessionStorage.setItem("bsfix","1");await dropApp();location.reload();return}
    // Step 2: go back to the last copy that worked
    const g=await caches.open(GOOD);
    if(await g.match("./app.js")&&!(await flag())){await g.put(FLAG,new Response(ver));location.reload();return}
    sessionStorage.removeItem("bsfix");busy=false;
    bar(T("ما قدرتش أصلّحه. بياناتك محفوظة، ابعت الخطأ للمطوّر.","Could not repair it. Your data is safe; send the error to the developer."));
  }catch(e){busy=false;bar(T("التصليح ما تمش. جرّب تاني.","Repair failed. Try again."),T("صلّحه","Repair"),repair)}
}
addEventListener("error",e=>{
  const src=e.filename||(e.target&&e.target.src)||"";
  if(src.startsWith(location.origin))offer();
},true);
// The update button keeps working when the app is broken or rolled back
document.addEventListener("click",async e=>{
  const b=e.target.closest&&e.target.closest("#updBtn");if(!b)return;
  if(broken){e.stopImmediatePropagation();return repair()}
  if(!b.dataset.rolled)return;
  e.stopImmediatePropagation();
  try{
    if(await remote()===await flag())return bar(T("لسه مفيش إصدار مصلّح. إنت على آخر نسخة شغالة.","No fixed version yet. You are on the last working copy."));
    await(await caches.open(GOOD)).delete(FLAG);await dropApp();sessionStorage.removeItem("bsfix");location.reload();
  }catch(x){bar(T("إنت أوفلاين. جرّب بعدين.","You are offline. Try later."))}
},true);
addEventListener("load",()=>setTimeout(async()=>{
  let ok=false;try{ok=!broken&&typeof render==="function"&&!!document.querySelector("#v").innerHTML&&!selfTest().length}catch(e){}
  if(!ok)return offer();
  sessionStorage.removeItem("bsfix");
  try{
    if(await flag()!==null){const b=document.querySelector("#updBtn");if(b)b.dataset.rolled="1";return bar(T("رجّعتك لآخر نسخة شغالة. دوس ↻ لما ينزل إصلاح.","Restored the last working copy. Tap ↻ once a fix is published."))}
    // Save this working copy
    const cur=await caches.open(SW_CACHE),g=await caches.open(GOOD),got=await Promise.all(FILES.map(f=>cur.match(f)));
    if(got.every(Boolean))await Promise.all(FILES.map((f,i)=>g.put(f,got[i])));
  }catch(e){}
},2000));
})();
