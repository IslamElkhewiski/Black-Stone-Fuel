// Day report PDF with infographics. Loaded after app.js and replaces its dayPdf().
async function dayPdf(){
  await document.fonts.ready;
  const doc=new jspdf.jsPDF({unit:"pt",format:"a4"}),cv=document.createElement("canvas");
  cv.width=1190;cv.height=1684;
  const x=cv.getContext("2d"),ar=S.lang=="ar",X=v=>ar?1190-v:v,pages=[];
  const t=total(date),meals=get().meals,target=S.target||1,over=t.k>target,pct=Math.round(t.k/target*100);
  const kcal={p:4,c:4,f:9},all=t.p*4+t.c*4+t.f*9||1;
  let y;
  const font=(s,w=700)=>x.font=`${w} ${s}px Inter,'IBM Plex Sans Arabic',system-ui,sans-serif`;
  const text=(v,l,top,s,c,align="start",max=1000,w=700)=>{x.direction=ar?"rtl":"ltr";x.textAlign=align;x.fillStyle=c;font(s,w);x.fillText(v,X(l),top,max)};
  const box=(l,top,w,h,c,r=18)=>{x.fillStyle=c;x.beginPath();x.roundRect(ar?1190-l-w:l,top,w,h,Math.min(r,h/2,w/2));x.fill()};
  const bar=(l,top,w,h,part,c)=>{box(l,top,w,h,"#ebe7df",h);if(part>0)box(l,top,Math.max(h,w*Math.min(1,part)),h,c,h)};
  const ring=(cx,cy,r,width,slices,track)=>{
    x.lineWidth=width;x.strokeStyle=track;x.beginPath();x.arc(X(cx),cy,r,0,Math.PI*2);x.stroke();
    let a=-Math.PI/2;
    for(const[v,c]of slices){const b=a+Math.PI*2*v;x.strokeStyle=c;x.beginPath();x.arc(X(cx),cy,r,a,b);x.stroke();a=b}
  };
  const fresh=()=>{box(0,0,1190,1684,"#f7f5f0",0);y=60};
  const flush=()=>pages.push(cv.toDataURL("image/jpeg",.92));
  const room=h=>{if(y+h>1610){flush();fresh()}};
  const title=(s,c)=>{box(60,y,10,40,c,5);text(s,88,y+32,32,"#16181c");y+=62};
  const wrap=(s,size,max)=>{font(size);return wrapCanvasText(x,s,max)};

  // Header
  fresh();
  const g=x.createLinearGradient(0,0,1190,260);g.addColorStop(0,"#0b0c0e");g.addColorStop(1,"#3a2c10");
  box(0,0,1190,230,g,0);box(0,230,1190,8,"#d9a941",0);
  const logo=document.querySelector("img.logo");
  if(logo&&logo.complete&&logo.naturalWidth){const h=170,w=Math.min(220,h*logo.naturalWidth/logo.naturalHeight);x.drawImage(logo,ar?1190-50-w:50,30,w,h)}
  text("BLACK STONE FUEL",300,105,56,"#f0c869","start",820,800);
  text(T("تقرير يومك الغذائي","Your daily nutrition report"),300,155,30,"#fff");
  text(date+(get().status=="plan"?" · "+T("خطة","Plan"):""),300,198,26,"#c9c3b4");

  // Calories and macro donuts
  box(60,270,520,410,"#16181c",30);box(610,270,520,410,"#fff",30);
  text(T("السعرات","Calories"),320,322,30,"#f0c869","center");
  ring(320,490,120,38,[[Math.min(1,t.k/target),over?"#ef5b5b":"#d9a941"]],"#33363c");
  text(String(R(t.k)),320,495,58,"#fff","center",200,800);
  text(T("من ","of ")+target,320,535,24,"#b9b9b9","center");
  text((over?T("⚠️ زيادة ","⚠️ Over by "):T("✅ باقي ","✅ Left "))+R(Math.abs(target-t.k))+` · ${pct}%`,320,655,28,over?"#ff8a8a":"#8fe0b0","center",480);
  text(T("توزيع السعرات","Where calories came from"),870,322,30,"#16181c","center",480);
  ring(870,490,120,48,MAC.map(([k,,,c])=>[t[k]*kcal[k]/all,c]),"#ebe7df");
  text("P · C · F",870,500,28,"#666","center");
  MAC.forEach(([k,a,e,c],i)=>{const l=700+i*170;box(l-62,642,18,18,c,9);text(T(a,e),l-34,660,24,"#333","start",110)});

  // Macro cards
  MAC.forEach(([k,a,e,c],i)=>{
    const l=60+i*365,share=t[k]*kcal[k]/all;
    box(l,710,340,190,c,26);
    text(T(a,e),l+28,756,28,"#fff");
    text(R(t[k])+T(" جم"," g"),l+28,830,60,"#fff","start",290,800);
    box(l+28,856,284,14,"rgba(255,255,255,.35)",7);if(share>0)box(l+28,856,Math.max(14,284*share),14,"#fff",7);
    text(Math.round(share*100)+"%",l+312,756,28,"#fff","end",90);
  });
  y=945;

  // Top items
  const parts=meals.flatMap(m=>m.parts).map(p=>({p,k:sum([p]).k})).sort((a,b)=>b.k-a.k);
  if(parts.length){
    title(T("أكتر حاجات فيها سعرات","Top calorie sources"),"#ef8b3c");
    parts.slice(0,3).forEach(({p,k},i)=>{
      text(`${i+1}. ${T(p.ar,p.en)}`,80,y+22,26,"#222","start",820);
      text(`${R(k)} ${T("سعرة","kcal")} · ${Math.round(k/(t.k||1)*100)}%`,1110,y+22,26,"#222","end",230);
      bar(80,y+36,1030,18,k/(t.k||1),["#ef5b5b","#ef8b3c","#d9a941"][i]);y+=78;
    });
    y+=20;
  }

  // Meals
  for(const kind of["food","drink"]){
    const list=meals.filter(m=>m.kind==kind);if(!list.length)continue;
    const[,a,e,c]=KIND[kind];
    room(260);title(T(a,e)+" · "+R(sum(list.flatMap(m=>m.parts)).k)+T(" سعرة"," kcal"),c);
    for(const m of list){
      room(170);
      for(const ln of wrap(mname(m),28,1000)){text(ln,80,y+24,28,c);y+=36}
      for(const ln of wrap(meta(m),21,1000)){text(ln,80,y+20,21,"#777");y+=28}
      y+=8;
      for(const p of m.parts){
        const head=wrap(`${T(p.ar,p.en)} — ${p.qty} ${T(...uname(p,p.u))}`,26,790),info=wrap(det(p),20,960),h=head.length*34+info.length*28+28;
        room(h+12);
        box(60,y,1070,h,"#fff");box(60,y,8,h,c,4);
        text(R(sum([p]).k)+T(" سعرة"," kcal"),1105,y+40,28,"#16181c","end",220,800);
        let yy=y+40;
        for(const ln of head){text(ln,90,yy,26,"#222","start",790);yy+=34}
        for(const ln of info){text(ln,90,yy,20,"#777","start",960);yy+=28}
        y+=h+12;
      }
      y+=14;
    }
  }

  // Advice and details
  const note=(heading,lines,c,bg)=>{
    if(!lines.length)return;
    room(150);title(heading,c);
    for(const s of lines){
      const w=wrap(s,25,990),h=w.length*36+28;
      room(h+12);box(60,y,1070,h,bg);
      w.forEach((ln,i)=>text(ln,90,y+40+i*36,25,"#222","start",1010));y+=h+12;
    }
    y+=16;
  };
  note(T("نصايح اليوم","Today’s advice"),dayTips().map(v=>v[1]),"#2f9e6b","#e6f5ec");
  note(T("تفاصيل اليوم","Day details"),facts(),"#d9a941","#fbf1da");
  note(T("تنبيه","Please note"),["⚕ "+DISC()],"#3b82c4","#e3f0fc");
  flush();

  pages.forEach((img,i)=>{
    if(i)doc.addPage();
    doc.addImage(img,"JPEG",0,0,595,842);
    doc.setFontSize(9);doc.setTextColor(120,120,120);
    doc.text(`${i+1} / ${pages.length}`,595/2,828,{align:"center"});
  });
  await give(`day-${date}.pdf`,doc.output("blob"));
}
