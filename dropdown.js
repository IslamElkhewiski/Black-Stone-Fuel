// Rounded dropdowns in place of the sharp native popup. The list opens in the page flow, so it never overlaps.
function roundSelects(){
  document.querySelectorAll("#v select:not([hidden]):not([data-dd])").forEach(sel=>{
    sel.dataset.dd=1;sel.style.display="none";
    const wrap=document.createElement("div"),head=document.createElement("button"),list=document.createElement("div");
    wrap.className="dd";head.type="button";head.className="dd-head";list.className="dd-list";list.hidden=true;list.setAttribute("role","listbox");
    head.setAttribute("aria-haspopup","listbox");head.setAttribute("aria-expanded","false");
    const open=on=>{list.hidden=!on;head.setAttribute("aria-expanded",String(on))};
    const label=()=>head.textContent=(sel.options[sel.selectedIndex]?.text||"")+" ▾";
    [...sel.options].forEach(o=>{
      const b=document.createElement("button");b.type="button";b.textContent=o.text;b.setAttribute("role","option");b.setAttribute("aria-selected",String(o.selected));
      b.onclick=()=>{sel.value=o.value;[...list.children].forEach(c=>c.setAttribute("aria-selected",String(c===b)));label();open(false);sel.dispatchEvent(new Event("change",{bubbles:true}))};
      list.appendChild(b);
    });
    head.onclick=()=>open(list.hidden);
    wrap.onkeydown=e=>{if(e.key==="Escape"){open(false);head.focus()}};
    label();wrap.append(head,list);sel.after(wrap);
  });
}
document.addEventListener("click",e=>{document.querySelectorAll(".dd").forEach(d=>{if(!d.contains(e.target)){d.lastChild.hidden=true;d.firstChild.setAttribute("aria-expanded","false")}})});
new MutationObserver(roundSelects).observe(document.querySelector("#v"),{childList:true,subtree:true});
roundSelects();
