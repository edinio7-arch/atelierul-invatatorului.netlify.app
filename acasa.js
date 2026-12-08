/* Pagina principală: rezumatul săptămânii din planificarea lui Eduard Plăvițu, zilele speciale,
   lecțiile folosite recent, noutăți și „de ce e Atelierul altfel”. Organizare inspirată din „Pauza de joacă”;
   cod și texte proprii. */
(function(){
"use strict";
const P=window.ATELIER_PLANIFICARE, Z=window.ATELIER_ZILE;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const LUNI=["ian.","feb.","mar.","apr.","mai","iun.","iul.","aug.","sept.","oct.","nov.","dec."];
const ZS=["duminică","luni","marți","miercuri","joi","vineri","sâmbătă"];
const d0=new Date(),AZI=new Date(d0.getFullYear(),d0.getMonth(),d0.getDate());
const iso=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const store={get(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch(e){return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- noutăți (data adăugării pe platformă) ---------- */
const NOI=[
 {d:"2026-12-07",e:"🗓️",t:"Schița săptămânii",s:"Ce faci în fiecare zi, la fiecare oră: propuneri din planificare, pe care le modifici tu.",h:"aplicatii/schita-saptamanii.html"},
 {d:"2026-12-07",e:"🧰",t:"Trusa lecției",s:"Poveste, joc de rol, fișa de predare, joc, consolidare și evaluare – pentru lecțiile săptămânii.",h:"aplicatii/trusa-lectiei.html"},
 {d:"2026-12-07",e:"🎄",t:"Calendarul de Advent",s:"24 de căsuțe: ghicitori, exerciții, provocări și fapte bune, pe trei niveluri.",h:"aplicatii/calendarul-de-advent.html"},
 {d:"2026-12-07",e:"🌍",t:"Zilele anului",s:"Zile internaționale și naționale, fiecare cu o activitate de 10 minute.",h:"aplicatii/zilele-anului.html"},
 {d:"2026-12-07",e:"🗓️",t:"Planificarea mea",s:"Toate săptămânile anului pentru CP și clasa a III-a, din planificarea de la clasă.",h:"aplicatii/planificarea-mea.html"},
 {d:"2026-12-07",e:"📡",t:"Radarul pedagogic",s:"Noutăți și idei din educație, cu arhivă și filtre.",h:"radar-pedagogic.html"},
 {d:"2026-12-07",e:"📝",t:"Generatorul de proiecte de lecție",s:"Scrii demersul cum îl ai în minte, iar proiectul se completează.",h:"aplicatii/generator-proiect-lectie.html"},
 {d:"2026-12-06",e:"⚖️",t:"Balanța numerelor",s:"Numărul necunoscut, la tabla interactivă: balanța trebuie să stea dreaptă.",h:"aplicatii/balanta-numerelor.html"}
];

/* ---------- săptămâna ---------- */
function weekIndex(dt){
  const W=P.saptamani;
  for(let i=0;i<W.length;i++){const a=iso(W[i][0]),b=iso(W[i][1]);if(dt>=a&&dt<=b)return {i,cand:"acum"}}
  for(let i=0;i<W.length;i++){if(iso(W[i][0])>dt)return {i,cand:"urmeaza"}}
  return {i:W.length-1,cand:"gata"};
}
function vacantaAzi(dt){return P.vacante.find(v=>dt>=iso(v[1])&&dt<=iso(v[2]))}
const fmtW=w=>{const a=iso(w[0]),b=iso(w[1]);return a.getDate()+(a.getMonth()!==b.getMonth()?" "+LUNI[a.getMonth()]:"")+"–"+b.getDate()+" "+LUNI[b.getMonth()]};
const clr=t=>{const m=/Sunetul (\S+) și literele/.exec(t||"");return m?m[1]:""};
function rowsCP(w){
  const d=w.disc||{},L=[];
  const lit=clr(d.CLR);
  const cut=x=>x.length>150?x.slice(0,147).replace(/\s+\S*$/,"")+"…":x;
  const short=t=>{const a=String(t||"").split(" · ").map(x=>x.trim()).filter(Boolean);return esc(cut((a.length>1?a.slice(1).slice(-3):a).join(" · ")))};
  const clrTxt=String(d.CLR||"").split(" · ").map(x=>x.trim()).filter(Boolean).slice(-1)[0]||"";
  if(d.CLR)L.push(["CLR",(lit?"<b style=\"font:800 16px 'Baloo 2'\">Sunetul „"+esc(lit)+"”</b> · ":"")+esc(cut(clrTxt.replace(/^.*literele [^,]+, \S+\s*/,""))),"?clasa=CP&materie=Rom%C3%A2na"]);
  if(d.MEM)L.push(["MEM",short(d.MEM),"?clasa=CP&materie=Matematic%C4%83"]);
  const rest=[["AVAP",d.AVAP,"?clasa=CP&materie=AVAP"],["MM",d.MM,"?clasa=CP&materie=Muzic%C4%83%20%C8%99i%20mi%C8%99care"],["DP",d.DP,"?clasa=CP&materie=Dezvoltare%20personal%C4%83"],["EF",d.EF,""]].filter(x=>x[1]).map(x=>[x[0],short(x[1]),x[2]]);
  return {L,rest,lit};
}
const MAT3={"Română":"Rom%C3%A2na","Matematică":"Matematic%C4%83","Științe":"%C8%98tiin%C8%9Be","Educație civică":"Educa%C8%9Bie%20civic%C4%83","Muzică și mișcare":"Muzic%C4%83%20%C8%99i%20mi%C8%99care","AVAP":"AVAP","Joc și mișcare":""};
const AB3={"Română":"LLR","Matematică":"MAT","Științe":"ȘT","Educație civică":"EC","Joc și mișcare":"JM","Muzică și mișcare":"MM","AVAP":"AVAP"};
const TRUSE={13:{CP:"cp-a",III:"iii-zuxu"}};
const DK=c=>"atelier.decalaj."+c;
/* Clasa Zâmbăreților: CP e cu o săptămână în urmă (litera c, numărul 9) – implicit; se schimbă din „Unde am ajuns” */
const DEC_IMPLICIT={CP:-1};
const dec=c=>{const v=store.get(DK(c),null);return v==null?(DEC_IMPLICIT[c]||0):(Number(v)||0)};
function decCtl(c){
  const d=dec(c),t=d===0?"conform planificării":d<0?(-d)+" săpt. în urmă":d+" săpt. înainte";
  return '<div class="ac-dec" data-c="'+c+'"><span>📍 Unde am ajuns: <b>'+t+'</b></span><button class="ac-pill" data-d="-1" title="Sunt în urmă cu o săptămână">‹ în urmă</button><button class="ac-pill" data-d="0" title="Revin la planificare">✓</button><button class="ac-pill" data-d="1" title="Sunt înainte cu o săptămână">înainte ›</button></div>';
}
function colCP(wk){
  const i=Math.max(0,Math.min(35,wk+dec("CP"))),s=i+1;
  const plans=store.get("atelier.planificari.v1",{})||{};
  const w=P.cp.find(x=>x.s===s)||{tema:"",disc:{}};
  const disc={...w.disc};
  for(const [materie,cheie] of Object.entries({"CLR":"CLR","MEM":"MEM","Română":"CLR","Matematică":"MEM","AVAP":"AVAP","MM":"MM","DP":"DP","EFS":"EF"})){
    const unit=plans["CP|"+materie]?.find(u=>s>=u.de&&s<=u.pana);
    if(unit)disc[cheie]=unit.cont||unit.u;
  }
  const sp=P.speciale[s];
  let h='<div class="ac-col"><h3><i style="background:#257760">CP</i>Clasa pregătitoare'+(dec("CP")?' <span class="ac-s">S'+s+"</span>":"")+'</h3>';
  if(sp)return h+special(sp)+decCtl("CP")+"</div>";
  const {L,rest,lit}=rowsCP({...w,disc});
  h+='<div class="ac-tema">'+esc(w.tema)+"</div>"+L.map(row).join("");
  if(!L.length&&!rest.length)h+='<p><a href="aplicatii/planificarile-mele.html">Importă planificarea clasei pregătitoare</a></p>';
  if(rest.length)h+='<details class="ac-more"><summary>AVAP, MM, DP, EF</summary>'+rest.map(row).join("")+"</details>";
  h+='<div class="ac-links">'+(TRUSE[s]&&TRUSE[s].CP?'<a class="ac-pill pri" href="aplicatii/trusa-lectiei.html?trusa='+TRUSE[s].CP+'">🧰 Trusa lecției</a>':"")+(lit?'<a class="ac-pill" href="aplicatii/atelierul-literelor.html">✏️ Atelierul literelor</a>':"")+'<a class="ac-pill" href="aplicatii/toboganul-silabelor.html">🛝 Toboganul silabelor</a><a class="ac-pill" href="aplicatii/aventura-numerelor.html">🔢 Aventura numerelor</a></div>';
  return h+decCtl("CP")+"</div>";
}
function colIII(wk){
  const i=Math.max(0,Math.min(35,wk+dec("III"))),s=i+1,sp=P.speciale[s];
  let h='<div class="ac-col"><h3><i style="background:#a66a2e">III</i>Clasa a III-a'+(dec("III")?' <span class="ac-s">S'+s+"</span>":"")+'</h3>';
  if(sp)return h+special(sp)+decCtl("III")+"</div>";
  if(s===15)return h+'<div class="ac-tema">Recapitulare și evaluare de final de modul</div><p style="margin:0;font-size:15px">Două zile de curs (21–22 decembrie), cu ore la dispoziția cadrului didactic.</p>'+decCtl("III")+'</div>';
  const PL=store.get("atelier.planificari.v1",{})||{},N3={"LLR":"Română","Matematică":"Matematică","Științe":"Științe","Educație civică":"Educație civică","AVAP":"AVAP","MM":"Muzică și mișcare","JM":"Joc și mișcare"};
  let U=P.iii.filter(u=>s>=u.de&&s<=u.pana&&!PL["III|"+Object.keys(N3).find(k=>N3[k]===u.m)]);
  Object.entries(N3).forEach(([k,m])=>{const C=PL["III|"+k];if(C){const u=C.find(x=>s>=x.de&&s<=x.pana);if(u)U.push({m,u:u.u,de:u.de,pana:u.pana,cont:u.cont})}});
  const main=U.filter(u=>u.m==="Română"||u.m==="Matematică"),rest=U.filter(u=>!(u.m==="Română"||u.m==="Matematică"));
  const r=u=>{const m=MAT3[u.m];return [AB3[u.m]||u.m,esc(u.u.replace(/^Unitatea\s+/,"U")),m?"?clasa=III&materie="+m:""]};
  const ro=main.find(u=>u.m==="Română"),ma=main.find(u=>u.m==="Matematică");
  h+='<div class="ac-tema">'+esc(ma?ma.u.split(" – ").slice(-1)[0]:(ro?ro.u.split(" · ").slice(-1)[0]:""))+"</div>";
  h+=main.map(u=>row(r(u))).join("");
  if(!U.length)h+='<p><a href="aplicatii/planificarile-mele.html">Importă planificarea clasei a III-a</a></p>';
  if(rest.length)h+='<details class="ac-more"><summary>Științe, civică, arte, mișcare</summary>'+rest.map(u=>row(r(u))).join("")+"</details>";
  h+='<div class="ac-links">'+(TRUSE[s]&&TRUSE[s].III?'<a class="ac-pill pri" href="aplicatii/trusa-lectiei.html?trusa='+TRUSE[s].III+'">🧰 Trusa lecției</a>':"")+'<a class="ac-pill" href="aplicatii/inmultirea.html">✖️ Înmulțirea cu Chessy</a><a class="ac-pill" href="aplicatii/cum-predau.html">📘 Cum predau</a></div>';
  return h+decCtl("III")+"</div>";
}
function vineri(i){
  const S=window.ATELIER_STEAM,w=S&&S.find(x=>x.s===i+1);if(!w||!w.a.length)return "";
  const multe=w.a.length>1;
  return '<div class="ac-fri"><h3>🔬 '+(multe?"Atelierele STEAM ale săptămânii":"Vineri: literație + experimentul STEAM")+'</h3>'+w.a.map(a=>'<div class="ac-row"><b>'+(multe?["dum.","luni","marți","mier.","joi","vineri","sâmb."][iso(a.d).getDay()]:"STEAM")+'</b><span>'+a.i+" <a href=\"aplicatii/vinerea-steam.html#ghid/"+a.k+"\">"+esc(a.t)+"</a>"+(a.m?'<br><small>🧺 '+esc(a.m)+"</small>":"")+"</span></div>").join("")+(multe?"":'<div class="ac-row"><b>Literație</b><span><span class="ac-lit" data-k="lit">'+esc(store.get("atelier.literatie.S"+(i+1),"")||"Scrie aici ce citiți vineri (carte, text, activitate)…")+'</span> <button class="ac-pill" data-edit="lit" style="min-height:30px;padding:2px 10px">✎</button> <a href="aplicatii/idei-de-la-colegi.html?tag=Litera%C8%9Bie" style="font-size:13px">idei de lecturi</a></span></div>')+"</div>";
}
function pregatire(i){
  const s=i+1,K="atelier.pregatire.S"+s,done=store.get(K,{});
  const items=[];
  const S=window.ATELIER_STEAM,w=S&&S.find(x=>x.s===s);
  if(w)w.a.forEach(a=>{if(a.m)items.push(["steam-"+a.k,"🧺 Materiale STEAM: "+a.m])});
  if(TRUSE[s]){if(TRUSE[s].CP)items.push(["cp","🖨️ CP: tipărește fișa de predare și consolidarea (Trusa lecției)"]);if(TRUSE[s].III)items.push(["iii","🖨️ a III-a: tipărește fișa de predare, consolidarea și evaluarea"])}
  const cp=P.cp.find(x=>x.s===s+dec("CP"));if(cp&&cp.disc&&cp.disc.AVAP)items.push(["avap","✂️ AVAP la CP: "+String(cp.disc.AVAP).split(" · ").slice(-2).join(", ")]);
  items.push(["lit","📚 Alege textul pentru literația de vineri"]);
  const own=store.get("atelier.pregatire.mele.S"+s,[]);own.forEach((t,k)=>items.push(["own"+k,"📝 "+t]));
  return '<div class="ac-prep"><h3>🎒 De pregătit pentru S'+s+'</h3>'+items.map(x=>'<label><input type="checkbox" data-p="'+x[0]+'"'+(done[x[0]]?" checked":"")+"> "+esc(x[1])+"</label>").join("")+'<form class="ac-add"><input placeholder="Adaugă ceva de pregătit…" aria-label="Adaugă ceva de pregătit"><button class="ac-pill">+</button></form></div>';
}
function weekend(){const g=d0.getDay(),h=d0.getHours();return g===6||g===0||(g===5&&h>=14)}
function row(r){return '<div class="ac-row"><b>'+r[0]+'</b><span>'+r[1]+(r[2]?' · <a href="'+r[2]+'">lecții</a>':"")+"</span></div>"}
function special(sp){
  return '<div class="ac-special"><b>'+esc(sp.n)+"</b><br><span style=\"font-size:15px\">Tema: „"+esc(sp.tema)+"”</span><ol>"+sp.zile.map(z=>"<li><b>"+esc(z[0])+":</b> "+esc(z[1])+"</li>").join("")+'</ol></div><a class="ac-pill" href="'+esc(sp.leg)+'">Deschide activitățile →</a>';
}
const planConfirmat = window.ATELIER_AGENDA_DECEMBRIE || {};
const claseAgenda = {CP:["Clasa pregătitoare","#257760"],III:["Clasa a III-a","#a66a2e"]};
const formatAgenda = new Intl.DateTimeFormat("ro-RO",{weekday:"long",day:"numeric",month:"long"});
function ziCheie(d){
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
}
let ziAleasa = null;
function agenda(w,k){
  const zile=[];
  for(let d=iso(w[0]);d<=iso(w[1]);d.setDate(d.getDate()+1)){
    if(d.getDay()>=1&&d.getDay()<=5)zile.push(new Date(d));
  }
  if(!zile.length)return "";
  const azi=ziCheie(AZI);
  let index=zile.findIndex(d=>ziCheie(d)===ziAleasa);
  if(index<0){
    index=Math.max(0,zile.findIndex(d=>ziCheie(d)===azi));
    const orar=store.get("atelier.schita.orar",{})||{};
    const zi=(zile[index].getDay()+6)%7;
    const areOre=Object.keys(claseAgenda).some(c=>orar[c]?.[zi]?.some(Boolean));
    if(!areOre&&!planConfirmat[ziCheie(zile[index])]&&!window.ATELIER_ALTFEL?.zile.some(x=>x.data===ziCheie(zile[index]))){
      const urmatoarea=zile.findIndex((d,i)=>i>index&&planConfirmat[ziCheie(d)]);
      if(urmatoarea>=0)index=urmatoarea;
    }
  }
  const buttons=zile.map((d,i)=>'<button type="button" class="ac-pill" data-agenda="'+ziCheie(d)+'" aria-pressed="'+(i===index)+'">'+ZS[d.getDay()].charAt(0).toUpperCase()+ZS[d.getDay()].slice(1)+'</button>').join("");
  const date=zile[index], key=ziCheie(date), indexZi=(date.getDay()+6)%7;
  const propunere=key==="2026-12-10"||key==="2026-12-11";
  const altfel=window.ATELIER_ALTFEL?.zile.find(x=>x.data===key);
  const localOrar=store.get("atelier.schita.orar",{})||{};
  const edit=store.get("atelier.schita.S"+(k+1),{})||{};
  const plans=store.get("atelier.planificari.v1",{})||{};
  function classRows(c){
    const confirmat=planConfirmat[key]?.[c]||{};
    const slots=localOrar[c]?.[indexZi]||[];
    const rows=slots.flatMap((m,o)=>{
      if(!m)return [];
      const n=k+1+dec(c);
      const u=plans[c+"|"+m]?.find(u=>n>=u.de&&n<=u.pana);
      const t=edit[c+"|"+indexZi+"|"+o]??confirmat[m]??u?.u;
      return [[m,t||"Oră în orar"]];
    });
    for(const [m,t] of Object.entries(confirmat))if(!slots.includes(m))rows.push([m,t]);
    return rows;
  }
  const cards=Object.entries(claseAgenda).map(([c,[name,tone]])=>{
    const rows=classRows(c);
    return '<div class="ac-col"><h3><i style="background:'+tone+'">'+c+'</i>'+name+'</h3>'+
      (rows.length?rows.map(([m,t])=>row([esc(m),esc(t),""])).join(""):'<p class="ac-sub">Consultă sau completează schița zilei.</p>')+'</div>';
  }).join("");
  return '<div class="ac-agenda"><nav aria-label="Zilele săptămânii" class="ac-links">'+buttons+'</nav><h3>'+esc(formatAgenda.format(date))+'</h3>'+(propunere?'<p class="ac-sub">Ce urmează de la lecțiile confirmate la clasă</p>':"")+
    (altfel?'<div class="ac-col"><h3>Școala Altfel · Primar</h3><p><strong>'+esc(altfel.titlu)+'</strong></p><ul>'+altfel.ore.map(a=>'<li>'+esc(a.t)+'</li>').join("")+'</ul><a href="aplicatii/scoala-altfel-2026.html#z'+indexZi+'">Vezi activitățile și materialele →</a></div>':'<div class="ac-cols">'+cards+'</div>')+
    (key==="2026-12-11"?'<p class="ac-sub">Literație · Miko și metodele VOLENS.</p>':"")+"</div>";
}

let wi=null;
function drawWeek(){
  const box=$("acWeek");if(!box||!P)return;
  const W=P.saptamani,vac=vacantaAzi(AZI);
  const wk=weekend()&&!wi.manual&&wi.cand==="acum"?{i:Math.min(W.length-1,wi.i+1),cand:"weekend"}:wi;
  const w=W[wk.i];
  let lead="";
  if(wi.manual)lead="Săptămâna aleasă";
  else if(wk.cand==="weekend")lead="Săptămâna viitoare";
  else if(wk.cand==="acum")lead="Săptămâna aceasta";
  else if(wk.cand==="urmeaza")lead=vac?"După "+vac[0].toLowerCase():"Săptămâna viitoare";
  else lead="Anul școlar s-a încheiat";
  let h='<div class="ac-week-head"><h2 class="ac-h">'+lead+'</h2><span class="ac-s">S'+(wk.i+1)+" · "+fmtW(w)+'</span><span class="sp"></span><button class="ac-pill" data-w="-1" aria-label="Săptămâna anterioară">‹</button><button class="ac-pill" data-w="0">Azi</button><button class="ac-pill" data-w="1" aria-label="Săptămâna următoare">›</button></div>';
  if(wk.cand==="weekend")h+='<p class="ac-sub">E weekend: iată ce urmează și ce ai de pregătit. Bifează pe măsură ce pregătești.</p>';
  if(vac&&!wi.manual)h+='<p class="ac-vac">🏖️ Acum e '+esc(vac[0].toLowerCase())+" (până pe "+iso(vac[2]).getDate()+" "+LUNI[iso(vac[2]).getMonth()]+"). Mai jos e ce urmează după vacanță.</p>";
  const lib=P.libere.filter(l=>iso(l[0])>=iso(w[0])-3*864e5&&iso(l[0])<=iso(w[1]));
  if(lib.length)h+='<p class="ac-sub">📌 '+lib.map(l=>esc(l[1])).join(" · ")+"</p>";
  h+=agenda(w,wk.i);
  h+='<details class="ac-more ac-span-week"><summary>Reperele întregii săptămâni</summary><div class="ac-cols">'+colCP(wk.i)+colIII(wk.i)+"</div></details>";
  h+=vineri(wk.i);
  if(wk.cand==="weekend"||wk.cand==="urmeaza"||wi.manual)h+=pregatire(wk.i);
  const NK="atelier.notite.S"+(wk.i+1);
  h+='<details class="ac-more"'+(store.get(NK,"")?" open":"")+'><summary>📝 Notițele mele pentru S'+(wk.i+1)+'</summary><textarea class="ac-notes" rows="3" placeholder="Ce am schimbat față de planificare, ce reiau, ce am promis copiilor…">'+esc(store.get(NK,""))+"</textarea></details>";
  h+='<div class="ac-links" style="margin-top:12px"><a class="ac-pill pri" href="aplicatii/schita-saptamanii.html?s='+(wk.i+1)+'">🗓️ Schița pe zile și ore</a></div><p class="ac-sub" style="margin:10px 0 0">Din planificările calendaristice 2026–2027 (CP și a III-a). Dacă nu sunteți la zi, folosește „📍 Unde am ajuns”: platforma se mută la lecțiile voastre. <a href="aplicatii/planificarea-mea.html">Vezi tot anul →</a></p>';
  box.innerHTML=h;
  box.querySelectorAll("[data-agenda]").forEach(b=>b.onclick=()=>{ziAleasa=b.dataset.agenda;drawWeek();box.querySelector('[aria-pressed="true"][data-agenda]')?.focus();});
  box.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{const k=Number(b.dataset.w);ziAleasa=null;if(k===0)wi=weekIndex(AZI);else wi={i:Math.max(0,Math.min(W.length-1,wk.i+k)),cand:"x",manual:true};drawWeek()});
  box.querySelectorAll(".ac-dec").forEach(d=>d.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const c=d.dataset.c,k=Number(b.dataset.d);store.set(DK(c),k===0?0:Math.max(-6,Math.min(6,dec(c)+k)));drawWeek()}));
  const ta=box.querySelector(".ac-notes");if(ta)ta.oninput=()=>store.set(NK,ta.value);
  const le=box.querySelector('[data-edit="lit"]');if(le)le.onclick=()=>{const k="atelier.literatie.S"+(wk.i+1),v=prompt("Ce citiți vineri la literație?",store.get(k,""));if(v!==null){store.set(k,v.trim());drawWeek()}};
  const PK="atelier.pregatire.S"+(wk.i+1);
  box.querySelectorAll("[data-p]").forEach(c=>c.onchange=()=>{const d=store.get(PK,{});d[c.dataset.p]=c.checked;store.set(PK,d)});
  const f=box.querySelector(".ac-add");if(f)f.onsubmit=e=>{e.preventDefault();const v=f.querySelector("input").value.trim();if(!v)return;const k="atelier.pregatire.mele.S"+(wk.i+1),L=store.get(k,[]);L.push(v);store.set(k,L);drawWeek()};
}

/* ---------- coloana din dreapta ---------- */
function drawSide(){
  const box=$("acSide");if(!box)return;
  let h="";
  if(d0.getMonth()===11&&d0.getDate()<=24){
    h+='<div class="ac-card ac-advent"><h2 class="ac-h">🎄 Calendarul de Advent</h2><p>Azi se deschide căsuța <b>'+d0.getDate()+"</b>.</p><a class=\"ac-pill pri\" href=\"aplicatii/calendarul-de-advent.html\" style=\"background:#fff;color:#b8322f\">Deschide căsuța →</a></div>";
  }
  if(Z){
    const t=Z.azi(AZI),u=Z.urmatoarele(4,AZI);
    h+='<div class="ac-card ac-today"><h2 class="ac-h">Azi în calendar</h2>';
    if(t.length)h+='<span class="big">'+t[0].e+"</span><h3>"+esc(t.map(x=>x.n).join(" · "))+"</h3><p>"+esc(t[0].mici)+"</p>";
    else h+='<p class="ac-sub">Azi nu e o zi specială. Iată ce urmează:</p>';
    h+='<ul class="ac-next" style="margin-top:8px">';
    const ev=u.map(x=>({d:x.data,e:x.e,n:x.n,s:Z.tipuri[x.t]}));
    const altfel=window.ATELIER_ALTFEL?.zile[0];
    if(altfel&&iso(altfel.data)>AZI)ev.push({d:iso(altfel.data),e:"✨",n:"Școala Altfel · Primar",s:"14–18 decembrie"});
    if(P){P.vacante.forEach(v=>{const a=iso(v[1]);if(a>AZI)ev.push({d:a,e:"🏖️",n:v[0],s:"până pe "+iso(v[2]).getDate()+" "+LUNI[iso(v[2]).getMonth()]})});
      Object.entries(P.speciale).forEach(([s,sp])=>{const a=iso(P.saptamani[s-1][0]);if(a>AZI)ev.push({d:a,e:"✨",n:sp.n,s:"toată săptămâna"})})}
    ev.sort((a,b)=>a.d-b.d).slice(0,4).forEach(x=>{h+='<li><span class="d"><b>'+x.d.getDate()+"</b>"+LUNI[x.d.getMonth()]+"</span><span><b>"+x.e+" "+esc(x.n)+"</b><br><small>"+esc(x.s)+"</small></span></li>"});
    h+='</ul><a class="ac-pill" href="aplicatii/zilele-anului.html" style="margin-top:8px">Toate zilele anului →</a></div>';
  }
  box.innerHTML=h;
}

/* ---------- folosite recent ---------- */
const RK="atelier.recente.v1";
function track(){
  document.addEventListener("click",e=>{
    const a=e.target.closest("a[href]");if(!a)return;
    const href=a.getAttribute("href");if(!/\.html/.test(href)||/^https?:/.test(href)||/index\.html$/.test(href))return;
    const t=(a.querySelector("strong,b")||a).textContent.trim().replace(/\s+/g," ").slice(0,70);if(!t)return;
    const L=store.get(RK,[]).filter(x=>x.h!==href);L.unshift({h:href,t,ts:Date.now()});store.set(RK,L.slice(0,12));
  },true);
}
function drawRecent(){
  const box=$("acRecent");if(!box)return;
  const L=store.get(RK,[]);
  if(!L.length){box.hidden=true;return}
  box.hidden=false;
  box.innerHTML='<div class="ac-week-head"><h2 class="ac-h">Folosite recent</h2><span class="sp"></span><button class="ac-pill" id="acRecentX">Golește lista</button></div><p class="ac-sub">Ce ai deschis ultima dată de pe acest calculator.</p><div class="ac-grid6">'+L.slice(0,6).map(x=>'<a class="ac-tile" href="'+esc(x.h)+'"><span class="e">↩️</span><span><b>'+esc(x.t)+"</b><span>"+new Date(x.ts).toLocaleDateString("ro-RO",{day:"numeric",month:"long"})+"</span></span></a>").join("")+"</div>";
  $("acRecentX").onclick=()=>{store.set(RK,[]);drawRecent()};
}

/* ---------- restul ---------- */
function drawNoi(){
  const box=$("acNoi");if(!box)return;
  box.innerHTML='<h2 class="ac-h">Cele mai noi în Atelier</h2><p class="ac-sub">Ultimele pagini adăugate pe platformă.</p><div class="ac-grid6">'+NOI.slice(0,6).map(x=>{const nou=(AZI-iso(x.d))/864e5<=7;return '<a class="ac-tile" href="'+x.h+'"><span class="e">'+x.e+"</span><span><b>"+esc(x.t)+(nou?'<span class="nou">NOU</span>':"")+"</b><span>"+esc(x.s)+"</span></span></a>"}).join("")+"</div>";
}
function drawBanner(){
  const box=$("acNou");if(!box)return;
  const x=NOI[0],zile=(AZI-iso(x.d))/864e5;
  if(zile>7||store.get("atelier.banner.inchis",null)===x.d){box.hidden=true;return}
  box.innerHTML='<b class="tag">NOU</b><span><b>Calendarul de Advent</b> și <b>Zilele anului</b>: o surpriză pe zi și o activitate pentru fiecare zi specială.</span><a class="ac-pill" href="'+x.h+'">Deschide →</a><button class="x" aria-label="Închide anunțul">×</button>';
  box.querySelector(".x").onclick=()=>{store.set("atelier.banner.inchis",x.d);box.hidden=true};
}
function drawStats(){
  const box=$("acStats");if(!box)return;
  let n=0;try{n=typeof allResources==="function"?allResources().length:0}catch(e){}
  const pag=document.querySelectorAll('a[href*="aplicatii/"]').length;
  box.innerHTML=[[n||"80+","resurse în catalog"],[P?P.saptamani.length:36,"săptămâni planificate"],[Z?Z.lista(AZI).length:60,"zile speciale cu activitate"],["5","clase: CP – a IV-a"]].map(s=>'<div class="ac-stat"><b>'+s[0]+"</b><span>"+s[1]+"</span></div>").join("");
}
function countCards(){
  let all=[];try{all=typeof allResources==="function"?allResources():[]}catch(e){}
  if(!all.length)return;
  const cnt=g=>all.filter(x=>(x.grades||[]).includes(g)).length;
  const lab={"Clasa pregătitoare":"CP","Clasa I":"I","Clasa a II-a":"II","Clasa a III-a":"III","Clasa a IV-a":"IV"};
  document.querySelectorAll(".lp-class-grid .lp-card").forEach(b=>{if(b.querySelector(".ac-count"))return;const s=b.querySelector("strong");const g=s&&lab[s.textContent.trim()];if(!g)return;const c=document.createElement("span");c.className="ac-count";c.textContent=cnt(g)+" resurse";s.after(c)});
}

function mount(){
  const hero=document.querySelector("main > .hero");if(!hero)return;
  const route=new URLSearchParams(location.search);
  if(route.has("clasa")||route.has("mod")||route.has("lectie"))document.body.classList.add("ac-ascuns");
  document.addEventListener("atelier:parcurs",e=>{const d=e.detail||{};document.body.classList.toggle("ac-ascuns",!d.home&&!!(d.grade||d.mode))});
  /* promisiunea, în hero */
  const hp=hero.querySelector("p");
  if(hp&&!hero.querySelector(".ac-promise")){const pr=document.createElement("div");pr.className="ac-promise ac-only";pr.innerHTML="<span>Testat la clasă</span><span>Metode explicate pas cu pas</span><span>Fără cont</span><span>Gratuit</span>";hp.after(pr)}
  /* banner + săptămâna */
  const top=document.createElement("div");top.className="ac-only";top.id="acTopWrap";
  top.innerHTML='<div class="ac-nou" id="acNou" hidden></div><div class="ac-top"><section class="ac-card" id="acWeek" aria-label="Săptămâna aceasta"></section><aside class="ac-side" id="acSide"></aside></div>';
  hero.before(top);
  const school=document.createElement("script");
  school.src="date/scoala-altfel-2026.js?v=primar";
  school.onload=()=>{if(wi)drawWeek();drawSide();};
  document.head.append(school);
  /* jos, după „Resurse pentru clasă” */
  const dir=document.querySelector('.directory[data-directory="acasa"]');
  const bot=document.createElement("div");bot.className="ac-only ac-bottom";
  bot.innerHTML='<section class="ac-card" id="acRecent" hidden></section>'+
   '<section class="ac-card" id="acNoi"></section>'+
   '<section class="ac-card"><h2 class="ac-h">Trusa învățătorului</h2><p class="ac-sub">Uneltele platformei, grupate după ce ai de făcut.</p><div class="ac-tools">'+
     '<div><h3>🗓️ Planificare</h3><a href="aplicatii/schita-saptamanii.html">Schița săptămânii, pe zile</a><a href="aplicatii/planificarile-mele.html">Planificările mele (încarcă de la editură)</a><a href="aplicatii/trusa-lectiei.html">Trusa lecției</a><a href="aplicatii/planificarea-mea.html">Planificarea mea, pe săptămâni</a><a href="aplicatii/generator-proiect-lectie.html">Generator de proiecte de lecție</a><a href="aplicatii/cum-predau.html">Cum predau – tehnici pe lecții</a><a href="scenarii-de-predare.html">Scenarii de predare</a></div>'+
     '<div><h3>🧰 În clasă</h3><a href="aplicatii/instrumentele-clasei.html">Instrumentele clasei</a><a href="aplicatii/pauza-cu-surprize.html">Pauza cu surprize</a><a href="aplicatii/calendarul-de-advent.html">Calendarul de Advent</a><a href="aplicatii/ludoteca.html">Ludoteca – 136 de jocuri</a></div>'+
     '<div><h3>🖨️ Creează o resursă</h3><a href="aplicatii/fise-zilnice.html">Creator de fișe diferențiate</a><a href="aplicatii/evaluari-printabile.html">Evaluări de tipărit</a><a href="aplicatii/atelierul-literelor.html">Atelierul literelor – fișe pe litere</a><em>În curând: generator de jocuri de tipărit</em></div>'+
     '<div><h3>✅ Evaluare</h3><a href="aplicatii/evaluari-pe-module.html">Evaluări pe module</a><a href="aplicatii/evaluari-printabile.html">Fișe de evaluare</a><em>În curând: fișe pe unități cu descriptori</em></div>'+
     '<div><h3>🌍 Calendar</h3><a href="aplicatii/zilele-anului.html">Zilele anului</a><a href="aplicatii/scoala-altfel-2026.html">Școala Altfel</a><a href="aplicatii/saptamana-verde.html">Săptămâna Verde</a><a href="aplicatii/vinerea-steam.html">Vinerea STEAM</a></div>'+
     '<div><h3>📚 Pentru învățători</h3><a href="aplicatii/idei-de-la-colegi.html">Idei de la colegi</a><a href="aplicatii/intalnirea-cu-parintii.html">Întâlnirea cu părinții</a><a href="radar-pedagogic.html">Radarul pedagogic</a><a href="aplicatii/pedagogie.html">Pedagogie bazată pe dovezi</a><a href="aplicatii/fundamentare-metodica.html">Fișele de fundamentare metodică</a><a href="povestea-atelierului.html">Povestea Atelierului</a></div>'+
   '</div></section>'+
   '<section class="ac-card"><h2 class="ac-h">De ce e Atelierul altfel</h2><div class="ac-why">'+
     '<div><span class="e">🪜</span><b>Metode explicate pas cu pas</b><p>Fiecare lecție arată ce face învățătorul și ce fac copiii, nu doar exerciții.</p></div>'+
     '<div><span class="e">📖</span><b>Pornim de la poveste</b><p>Un personaj, o problemă de rezolvat, apoi regula: copiii descoperă, nu memorează.</p></div>'+
     '<div><span class="e">🏫</span><b>Testat la clasă</b><p>Încercat cu elevi adevărați, inclusiv la predarea simultană CP + a III-a.</p></div>'+
     '<div><span class="e">🧩</span><b>Joc, fișă și proiect pe aceeași lecție</b><p>Alegi lecția și găsești în același loc tot ce îți trebuie pentru oră.</p></div>'+
   '</div></section>'+
   '<section class="ac-stats" id="acStats"></section>';
  (dir||document.getElementById("home")||hero).after(bot);
  drawBanner();
  if(P){
    const zi=route.get("zi");
    const i=zi && /^\d{4}-\d{2}-\d{2}$/.test(zi) ? P.saptamani.findIndex(([a,b])=>zi>=a&&zi<=b) : -1;
    if(i>=0){ziAleasa=zi;wi={i,cand:"x",manual:true};}else wi=weekIndex(AZI);
    drawWeek();
  }else $("acWeek").hidden=true;
  drawSide();drawRecent();drawNoi();drawStats();
  track();
  countCards();
  const lp=document.getElementById("lpContent");if(lp)new MutationObserver(countCards).observe(lp,{childList:true,subtree:true});
}
function bootAgenda(){
  const script=document.createElement("script");
  script.src="date/agenda-decembrie.js?v=s13";
  script.onload=script.onerror=()=>{
    Object.assign(planConfirmat,window.ATELIER_AGENDA_DECEMBRIE||{});
    mount();
  };
  document.head.append(script);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bootAgenda);else bootAgenda();
})();

// Linkurile de Drive se construiesc din catalogul importat în browser.
if (typeof window.fileLink === "function") {
  const localLink = window.fileLink;
  window.fileLink = item => {
    const link = localLink(item);
    if (link !== "?sectiune=biblioteca") return link;
    try {
      const entries = JSON.parse(localStorage.getItem("atelier.catalog.v5") || "[]");
      if (!entries.some(entry => entry.id === item.id) || !/^[\w-]{8,}$/.test(item.id)) return link;
      const base = "https://drive.google.com/";
      return base + (item.format === "Dosar" ? "drive/folders/" : "open?id=") + encodeURIComponent(item.id);
    } catch { return link; }
  };
}
