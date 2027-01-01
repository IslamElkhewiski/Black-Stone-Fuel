// Full reset. Loaded before app.js. Only touches this app's keys, never other sites or projects.
function wipeAppData(keepKeys){
  const keys=Object.keys(localStorage).filter(k=>/^bsf/i.test(k)&&!(keepKeys&&/key|model|verified/i.test(k)));
  keys.forEach(k=>localStorage.removeItem(k));
}
// One-time clean start for version 0.1.9. API keys are kept.
try{if(!localStorage.getItem("bsf_clean_019")){wipeAppData(true);localStorage.setItem("bsf_clean_019","1")}}catch(e){}
document.addEventListener("click",e=>{
  if(!e.target.closest('[data-a="wipeAll"]'))return;
  askDel(T("كل بيانات التطبيق ومفتاح Gemini","all app data and the Gemini key"),()=>{
    wipeAppData(false);localStorage.setItem("bsf_clean_019","1");location.reload();
  });
});
