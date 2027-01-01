// Back / Home bar on every screen
const navStack=[];let navLast=null,navBack=false;
const navSnap=()=>({key:[step,date,D&&D.stage,D&&D.w,D&&D.c].join("|"),step,date,D:D&&{...D,tray:(D.tray||[]).map(x=>({...x})),parts:[...(D.parts||[])]}});
const navBar=document.createElement("div");
navBar.style.cssText="position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 8px) 0 10px;margin-bottom:10px;background:var(--bg,#08090a);border-bottom:1px solid rgba(255,255,255,.06)";
navBar.innerHTML='<button type="button" class="chip" id="navBack"></button><button type="button" class="chip" id="navHome"></button><button type="button" class="chip" id="navHelp" style="margin-inline-start:auto"></button>';
document.querySelector("#v").before(navBar);
function navSync(){
  const away=step!=="home"&&!!S.target;
  navBar.children[0].textContent=T("→ رجوع","← Back");
  navBar.children[1].textContent=T("✖ إلغاء","✖ Cancel");
  navBar.children[2].textContent=T("❓ طريقة الاستخدام","❓ How to use");
  navBar.children[0].hidden=navBar.children[1].hidden=!away;
  // Home: no dark strip, just the help button
  navBar.style.position=away?"sticky":"static";
  navBar.style.background=away?"var(--bg,#08090a)":"transparent";
  navBar.style.borderBottomColor=away?"rgba(255,255,255,.06)":"transparent";
}
const baseRender=render;
render=function(){
  baseRender();
  const now=navSnap();
  if(step==="home")navStack.length=0;
  else if(!navBack&&navLast&&navLast.key!==now.key)navStack.push(navLast);
  navLast=now;navSync();
};
navBar.addEventListener("click",e=>{
  const id=e.target.id;
  if(id!=="navBack"&&id!=="navHome")return;
  const p=id==="navBack"?navStack.pop():null;
  if(p){step=p.step;date=p.date;D=p.D}else{step="home";D=null;navStack.length=0}
  navBack=true;render();navBack=false;
});
navLast=navSnap();navSync();
