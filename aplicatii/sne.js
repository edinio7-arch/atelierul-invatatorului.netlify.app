/* Standarde naționale de evaluare (OM 4615/2026) – modul comun pentru aplicațiile „Alte materii”.
   Fiecare aplicație apelează SNE.init({...}). Răspunsurile corecte/greșite sunt observate automat
   după clasele CSS de feedback (ok/no, good/bad, correct/incorrect, right/wrong). */
(function(){
const LV=['baza','cons','av'],LVN={baza:'De bază',cons:'Consolidat',av:'Avansat'};
const POS=new Set(['ok','good','correct','right']),NEG=new Set(['no','bad','incorrect','wrong']);
let C=null,ST={},OBS={},STD={},buf=null,last={};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let profileKey='';
function storageKey(){
  const person=C.profile?.();
  return 'sne_'+C.app+(person?'_profil_'+person.id:'');
}
function syncProfile(){
  if(profileKey!==storageKey())load();
}
function load(){profileKey=storageKey();last={};try{const o=JSON.parse(localStorage.getItem(profileKey)||'{}');ST=o.st||{};OBS=o.obs||{};}catch(e){ST={};OBS={};}}
function save(){try{localStorage.setItem(profileKey,JSON.stringify({st:ST,obs:OBS}));}catch(e){}}
function index(){
  STD={};const seen={};
  (window.SNE_DATA[C.set]||[]).forEach(x=>{
    let k=x.s||x.c;
    if(!x.s){seen[x.c]=(seen[x.c]||0)+1;if((window.SNE_DATA[C.set]||[]).filter(y=>y.c===x.c).length>1)k=x.c+'abcde'[seen[x.c]-1];}
    STD[k]=Object.assign({k},x);
  });
}
const lab=k=>{const s=STD[k];if(!s)return k;return (s.s?s.s:'CS '+k.replace(/[a-e]$/,m=>' ('+m+')'));};
function rec(ok,hf){
  if(!C||!C.ctx)return;syncProfile();let c;try{c=C.ctx();}catch(e){return;}
  if(!c||!c.act)return;const a=C.acts.find(x=>x.id===c.act);if(!a)return;
  if(C.evidence){
    for(const key of a.std){
      const s=ST[key]||(ST[key]={});
      const kind=c.evaluation?'evaluation':'training';
      const r=s[kind]||(s[kind]={first:0,retry:0,unfinished:0});
      r[ok?(hf?'retry':'first'):'unfinished']++;
    }
    save();badge();return;
  }
  const lv=c.lvl||a.lvl||'baza',now=Date.now();
  const help=hf!==undefined?!!(ok&&hf):(ok&&last[a.id]&&!last[a.id].ok&&now-last[a.id].t<30000);
  last[a.id]={ok,t:now};
  a.std.forEach(k=>{const s=ST[k]=ST[k]||{};const r=s[lv]=s[lv]||{n:0,ok:0,h:0};r.n++;if(ok)r.ok++;if(help)r.h++;});
  save();badge();
}
function level(k){
  syncProfile();
  if(C.evidence)return OBS[k]||'De observat';
  const s=ST[k]||{};
  for(const L of ['av','cons','baza']){const r=s[L];if(r&&r.n>=3&&r.ok/r.n>=.8&&(L==='baza'||r.h<=r.ok/3))return LVN[L];}
  const b=s.baza;if(b&&b.n>=3)return b.ok/b.n>=.5?'În formare':'În dificultate';
  const tot=LV.reduce((t,L)=>t+((s[L]||{}).n||0),0);
  return tot?'încă puține răspunsuri':'—';
}
function watch(){
  new MutationObserver(ms=>{
    for(const m of ms){
      const el=m.target;if(!el.classList||el.closest('#sne-panel,#sne-fab'))continue;
      const old=new Set((m.oldValue||'').split(/\s+/));
      for(const c of el.classList){if(old.has(c))continue;
        if(POS.has(c)||NEG.has(c)){
          if(!buf){buf={p:0,n:0};setTimeout(()=>{const b=buf;buf=null;if(b.n)rec(false);else if(b.p)rec(true);},700);}
          if(POS.has(c))buf.p++;else buf.n++;
        }}
    }
  }).observe(document.body,{attributes:true,attributeFilter:['class'],attributeOldValue:true,subtree:true});
}
function css(){
  const s=document.createElement('style');s.textContent=(C.hideIdle?'':'body{padding-bottom:52px!important}')+`
#sne-fab{position:fixed;left:8px;bottom:8px;z-index:99990;display:flex;gap:6px;align-items:center;font:600 12px/1.2 system-ui,sans-serif;opacity:.92}
#sne-fab button{border:0;border-radius:999px;padding:6px 10px;background:#1d5c8f;color:#fff;font:inherit;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2)}
#sne-fab .sne-chip{background:#fff;color:#1d5c8f;border:1px solid #b8d2ea;border-radius:999px;padding:4px 8px;max-width:56vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sne-fab .sne-chip:empty{display:none}
#sne-panel{position:fixed;inset:0;z-index:99999;background:rgba(15,30,50,.45);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:16px}
#sne-panel.on{display:flex}
#sne-box{background:#fff;color:#1f2a37;max-width:1000px;width:100%;border-radius:16px;padding:18px 20px;font:15px/1.45 system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.3)}
#sne-box h2{margin:0 0 4px;font-size:20px;color:#1d5c8f}#sne-box h3{margin:16px 0 6px;font-size:16px;color:#1d5c8f}
#sne-box .sne-sub{color:#555;font-size:13px;margin-bottom:10px}
#sne-box .sne-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
#sne-box .sne-tabs button,#sne-box .sne-act button{border:1px solid #b8d2ea;background:#eef5fc;color:#1d5c8f;border-radius:10px;padding:6px 12px;font:600 14px system-ui;cursor:pointer}
#sne-box .sne-tabs button.on{background:#1d5c8f;color:#fff}
#sne-box table{border-collapse:collapse;width:100%;font-size:13.5px;margin:6px 0}
#sne-box th,#sne-box td{border:1px solid #d5dde6;padding:5px 7px;vertical-align:top;text-align:left}
#sne-box th{background:#f1f5f9}
#sne-box .sne-std{border:1px solid #d5dde6;border-radius:12px;padding:10px 12px;margin:10px 0}
#sne-box .sne-std b.k{color:#1d5c8f}
#sne-box .sne-x{float:right;border:0;background:#eee;border-radius:999px;width:34px;height:34px;font-size:18px;cursor:pointer}
#sne-box .sne-lv{font-weight:700;white-space:nowrap}
#sne-box .sne-note{background:#fff8e6;border:1px solid #f0d58c;border-radius:10px;padding:8px 10px;font-size:13.5px;margin:8px 0}
#sne-box .sne-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
#sne-box select{font:14px system-ui;padding:3px}
@media (max-width:520px){#sne-fab .sne-chip{display:none}}@media print{body>*:not(#sne-panel){display:none!important}#sne-panel{position:static;background:none;padding:0}#sne-box{box-shadow:none}#sne-box .sne-x,#sne-box .sne-tabs,#sne-box .sne-act{display:none}}`;
  document.head.appendChild(s);
}
function ui(){
  const f=document.createElement('div');f.id='sne-fab';
  f.innerHTML='<button type="button" title="Standarde naționale de evaluare">📏 Standarde</button><span class="sne-chip"></span>';
  const trigger=f.querySelector('button');
  if(C.evidence)trigger.title='Repere de evaluare pentru șah';
  trigger.onclick=()=>open(C.evidence&&!C.ctx()?'rep':'std');document.body.appendChild(f);
  const p=document.createElement('div');p.id='sne-panel';p.innerHTML='<div id="sne-box"></div>';
  p.addEventListener('click',e=>{if(e.target===p)p.classList.remove('on');});document.body.appendChild(p);
  setInterval(badge,1500);
}
function badge(){
  syncProfile();
  const ch=document.querySelector('#sne-fab .sne-chip');if(!ch)return;let c=null;try{c=C.ctx&&C.ctx();}catch(e){}
  const a=c&&C.acts.find(x=>x.id===c.act);
  if(C.evidence){
    const f=document.getElementById('sne-fab');
    const inChess=['view-jocuri','view-evolutie'].some(id=>{const el=document.getElementById(id);return el&&!el.hidden;});
    f.style.display=inChess&&!c?.locked?'':'none';
    ch.textContent=a?a.nume:'';
    return;
  }
  if(C.hideIdle){const f=document.getElementById('sne-fab');if(f)f.style.display=a?'':'none';}
  ch.textContent=a?a.std.map(lab).join(', ')+' · '+LVN[(c.lvl||a.lvl||'baza')]:'';
}
function stdHTML(k){
  const s=STD[k];if(!s)return '';
  if(C.evidence){
    return `<div class="sne-std"><b>Competența specifică ${esc(k)}</b><p>${esc(s.n)}</p><b>Standard de învățare</b><p>${esc(s.t)}</p>
    <table><thead><tr><th>Nivel de performanță</th><th>Descriptor</th></tr></thead><tbody>
    ${LV.map((l,i)=>`<tr><th scope="row">Nivelul ${i+2} · ${LVN[l]}</th><td>${esc(s[{baza:'b',cons:'o',av:'a'}[l]])}</td></tr>`).join('')}</tbody></table></div>`;
  }
  const acts=C.acts.filter(a=>a.std.includes(k));
  const where=L=>acts.filter(a=>(a.lvls||[a.lvl||'baza']).includes(L)).map(a=>a.nume).join('; ');
  return `<div class="sne-std"><b class="k">${esc(lab(k))}</b> · <b>Competența specifică ${esc(s.c)}.</b> ${esc(s.n)}<br><i>Standard:</i> ${esc(s.t)}
  <table><tr><th>Nivel</th><th>Descriptor${C.om===false?'':' (OM 4615/2026)'}</th><th>Unde se exersează în aplicație</th></tr>
  ${LV.map(L=>`<tr><td class="sne-lv">${LVN[L]}</td><td>${esc(s[{baza:'b',cons:'o',av:'a'}[L]])}</td><td>${esc(where(L)||(C.obs||[]).includes(k)?(where(L)||'observație la clasă'):'—')}</td></tr>`).join('')}</table></div>`;
}
function recHTML(keys,ev){
  if(!C.rec)return '';
  const need=keys.filter(k=>{const t=ST[k]?.training,e=ev&&ev[k];return C.rec[k]&&(OBS[k]==='De bază'||(t&&t.retry>t.first)||(e&&e.unfinished>e.first));});
  return `<h4>Ce facem mai departe</h4>${C.recIntro?`<p>${C.recIntro}</p>`:''}`+(need.length?`<table><thead><tr><th>Competență</th><th>Sprijin recomandat</th></tr></thead><tbody>${need.map(k=>`<tr><td>${esc(STD[k]?.n||k)}</td><td>${esc(C.rec[k])}</td></tr>`).join('')}</tbody></table>`:(keys.some(k=>ST[k]?.training||(ev&&ev[k])||OBS[k])?'<p>Deocamdată nu apare nicio competență la care elevul are nevoie de sprijin suplimentar.</p>':'<p>Recomandările apar după ce elevul lucrează exerciții sau după ce alegeți nivelul observat.</p>'));
}
function repHTML(){
  const keys=[...new Set(C.acts.flatMap(a=>a.std).concat(C.obs||[]))];
  if(C.evidence){
    const pupil=C.profile();
    const evaluations=C.evaluationCounts();
    const opts=['','De bază','Consolidat','Avansat'];
    const counts=r=>r?`${r.first} / ${r.retry}`:'—';
    return `<h3>Fișa de observație · ${esc(pupil.name)}</h3>
    <p>La exersare apar sarcinile rezolvate din prima și cele rezolvate după ajutor sau reîncercare. La evaluare apar răspunsurile corecte și cele greșite sau omise în evaluările încheiate. Reluările sunt sesiuni de lucru distincte. Datele se păstrează pe acest dispozitiv, în profilul elevului.</p>
    <p>Învățătorul alege nivelul după compararea activității elevului cu descriptorii. Poate cere și o explicație orală sau poate observa o partidă la clasă.</p>
    <table><thead><tr><th>Competență</th><th>Exersare</th><th>Evaluare</th><th>Nivel observat</th></tr></thead><tbody>
    ${keys.map(k=>`<tr><td>${esc(STD[k]?.n||k)}</td><td>${counts(ST[k]?.training)}</td><td>${evaluations[k]?evaluations[k].first+' / '+evaluations[k].unfinished:'—'}</td>
    <td><select aria-label="Nivel observat pentru ${esc(STD[k]?.n||k)}" data-k="${esc(k)}">${opts.map(o=>`<option value="${o}"${OBS[k]===o?' selected':''}>${o||'De observat'}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table>
    ${recHTML(keys,evaluations)}
    <div class="sne-act"><button type="button" data-a="print">Tipărește fișa elevului</button></div>`;
  }
  const opts=['','În dificultate','În formare','De bază','Consolidat','Avansat'];
  return `<div class="sne-note">Aplicația notează automat răspunsurile, pe niveluri. Un nivel este considerat atins după cel puțin 3 răspunsuri, din care minimum 80% corecte (la Consolidat și Avansat, majoritatea fără ajutor). Nivelul calculat este orientativ: decizia o ia învățătorul, în coloana din dreapta. Datele rămân doar pe acest dispozitiv, fără nume.</div>
  <table><tr><th>Standard</th><th>Răspunsuri corecte / total<br>(De bază · Consolidat · Avansat)</th><th>Nivel calculat</th><th>Nivel stabilit de învățător</th></tr>
  ${keys.map(k=>{const s=ST[k]||{};const cell=LV.map(L=>{const r=s[L];return r?`${r.ok}/${r.n}${r.h?` (${r.h} după ajutor)`:''}`:'–';}).join(' · ');
   return `<tr><td><b>${esc(lab(k))}</b><br><small>${esc(STD[k]?(/[a-e]$/.test(k)&&!STD[k].s?STD[k].t:STD[k].n):'')}</small></td><td>${(C.obs||[]).includes(k)&&!ST[k]?'<i>se observă la clasă</i>':cell}</td><td class="sne-lv">${esc(level(k))}</td>
   <td><select data-k="${esc(k)}">${opts.map(o=>`<option${OBS[k]===o?' selected':''}>${o}</option>`).join('')}</select></td></tr>`;}).join('')}</table>
  <div class="sne-act"><button type="button" data-a="print">🖨️ Tipărește raportul</button><button type="button" data-a="reset">🔄 Elev nou (șterge răspunsurile)</button></div>`;
}
function open(tab){
  syncProfile();
  const ctx=C.evidence?C.ctx?.():null;
  if(C.evidence&&ctx?.locked)return;
  const p=document.getElementById('sne-panel'),b=document.getElementById('sne-box');
  const keys=[...new Set(C.acts.flatMap(a=>a.std).concat(C.obs||[]))];
  const current=C.evidence&&ctx?.act;
  let standards=current?`<h3>${esc(ctx.title||'Jocul curent')} · ${esc(ctx.difficulty||'')}</h3>${stdHTML(ctx.act)}
    <details><summary>Toate reperele de șah</summary>${keys.filter(k=>k!==ctx.act).map(stdHTML).join('')}</details>`:keys.map(stdHTML).join('');
  b.innerHTML=`<button class="sne-x" type="button" aria-label="Închide">✕</button><h2>${esc(C.h2||'📏 Standarde naționale de evaluare')}</h2>
  <div class="sne-sub">${esc(C.titlu)} · ${esc(C.disciplina)}, ${esc(C.clasa)}${C.om===false?'':' · OM nr. 4615/2026'}</div>${C.nota?`<div class="sne-note">${C.nota}</div>`:''}
  <div class="sne-tabs"><button type="button" data-t="std" class="${tab==='std'?'on':''}">1. Ce standarde urmărim</button><button type="button" data-t="act" class="${tab==='act'?'on':''}">2. Activitățile pe niveluri</button><button type="button" data-t="rep" class="${tab==='rep'?'on':''}">3. Raport pentru învățător</button></div>
  <div class="sne-body">${tab==='std'?standards:tab==='act'?actHTML():repHTML()}</div>`;
  b.querySelector('.sne-x').onclick=()=>p.classList.remove('on');
  b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>open(x.dataset.t));
  b.querySelectorAll('select[data-k]').forEach(x=>x.onchange=()=>{OBS[x.dataset.k]=x.value;save();if(C.rec&&C.evidence)open('rep');});
  b.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{if(x.dataset.a==='print'){try{window.print();}catch(e){}}else{ST={};OBS={};last={};save();open('rep');}});
  p.classList.add('on');p.scrollTop=0;
}
function actHTML(){
  return `<table><tr><th>Activitatea din aplicație</th><th>Standard</th><th>Nivel vizat</th><th>Ce face elevul</th></tr>
  ${C.acts.map(a=>`<tr><td><b>${esc(a.nume)}</b></td><td>${a.std.map(lab).map(esc).join('<br>')}</td><td class="sne-lv">${(a.lvls||[a.lvl||'baza']).map(L=>LVN[L]).join(' / ')}</td><td>${esc(a.ce||'')}</td></tr>`).join('')}</table>
  ${(C.obs||[]).length?`<h3>Standarde care se evaluează prin observație la clasă</h3><p>${C.obs.map(k=>'<b>'+esc(lab(k))+'</b> – '+esc((STD[k]||{}).n||'')).join('<br>')}</p>`:''}`;
}
window.SNE={init(cfg){C=cfg;if(!window.SNE_DATA)return;index();load();
  const go=()=>{css();ui();if(!C.manual)watch();badge();};
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go);},
  currentCode:()=>C?.ctx?.()?.act||'',log(ok,help){rec(!!ok,help);},open,level,_st:()=>ST};
})();
