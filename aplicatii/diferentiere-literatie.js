"use strict";

const panel = document.getElementById("diferentiere-literatie");
const sheets = document.getElementById("diferentiere-output");
const source = document.getElementById("dif-text");
const objective = document.getElementById("dif-objective");
const diffGrade = document.getElementById("grade");
const variants = [
  ["Cu sprijin", "Revino la pasajul indicat. Poți sublinia ideea, apoi răspunde în forma stabilită."],
  ["Independent", "Întoarce-te la text și găsește singur indiciul care susține răspunsul."],
  ["Aprofundare", "Compară răspunsul tău cu o altă interpretare. Ce alt detaliu din text te ajută?"]
];
const processes = [
  ["Localizare","Unde apare informația cerută?"],
  ["Inferență","Ce poți deduce din indiciile din text?"],
  ["Interpretare","Cum se leagă ideile din două pasaje?"],
  ["Evaluare și reflecție","Ce crezi despre alegerea făcută? Alege un indiciu din text."]
];
const modes = ["Oral", "Desen", "Scris"];
const sample = "Dimineața, două vrăbii au venit pe pervazul clasei. O fetiță a văzut că una dintre ele ținea în cioc un fir de iarbă. Le-a spus colegilor, dar păsările au zburat când copiii s-au apropiat toți deodată. La pauză, clasa a așezat un panou lângă fereastră. Pe panou au desenat un ochi și un deget dus la buze. Din ziua aceea, copiii au privit de la distanță. Peste trei zile au zărit un cuib mic în copacul de lângă școală. Fetița a deschis caietul și a desenat drumul păsărilor de la ramură la pervaz. Apoi le-a povestit colegilor ce observase.";
const sampleQuestions = [
  ["Ce avea vrabia în cioc?","Prima parte a poveștii.","Un fir de iarbă."],
  ["De ce au zburat vrăbiile când copiii s-au apropiat?","Compară ce s-a întâmplat înainte și după apropierea copiilor.","Apropierea copiilor le-a speriat. Textul spune că au zburat când s-au apropiat toți."],
  ["Cum a schimbat panoul felul în care copiii au observat păsările?","Leagă pasajul despre panou de propoziția care începe cu «Din ziua aceea».","Le-a amintit să privească liniștiți, de la distanță."],
  ["Ce regulă ai păstra pentru a observa păsările? Spune ce detaliu din poveste susține alegerea.","Alege dintre apropiere și observare de la distanță.","Aș păstra distanța și liniștea. Păsările au plecat când copiii s-au apropiat cu toții."]
];
const targets = {sample:document.getElementById("dif-sample"),rows:document.getElementById("dif-items"),status:document.getElementById("dif-status")};
const inputs = [];

function element(parent, tag, text="", cls=""){
  const el=document.createElement(tag);
  if(text)el.textContent=text;
  if(cls)el.className=cls;
  parent.append(el);
  return el;
}
function labeled(parent,label,placeholder){
  const wrapper=element(parent,"label",label);
  const el=element(wrapper,"textarea");
  el.rows=2;
  el.placeholder=placeholder;
  return el;
}
processes.forEach(([name,model],i)=>{
  const box=element(targets.rows,"fieldset");
  element(box,"legend",(i+1)+". "+name);
  const question=labeled(box,"Cerința comună",model);
  const hint=labeled(box,"Reper pentru varianta cu sprijin","De exemplu: al doilea paragraf sau un cuvânt-cheie.");
  const answer=labeled(box,"Cheia de autoverificare","Ce ar trebui să identifice sau să explice elevul?");
  inputs.push({question,hint,answer});
});
targets.sample.addEventListener("click",()=>{
  source.value=sample;
  objective.value="Explică o schimbare din poveste, folosind un indiciu din text.";
  for(const [i,[question,hint,answer]] of sampleQuestions.entries()){
    inputs[i].question.value=question;
    inputs[i].hint.value=hint;
    inputs[i].answer.value=answer;
  }
  targets.status.textContent="Exemplul este pregătit. Poți schimba textul sau oricare dintre cerințe.";
});
function modesForPage(){
  const chosen=Array.from(panel.querySelectorAll("[data-dif-mode]:checked"),el=>el.value);
  return modes.filter(mode=>chosen.includes(mode));
}
function build(){
  const passage=source.value.trim();
  const goal=objective.value.trim();
  const rows=inputs.map((input,i)=>({i,question:input.question.value.trim(),hint:input.hint.value.trim(),answer:input.answer.value.trim()})).filter(item=>item.question);
  if(!passage||!goal||!rows.length||!modesForPage().length){
    targets.status.textContent="Completează textul, obiectivul, cel puțin o cerință și alege o formă de răspuns.";
    return false;
  }
  const summative=document.getElementById("dif-summative").checked;
  const reading=diffGrade.value==="CP"?"Profesorul citește textul cu voce tare.":"Citește textul înainte de a răspunde.";
  sheets.replaceChildren();
  const plans=summative?[variants[1]]:variants;
  for(const [label, instruction] of plans){
    const sheet=element(sheets,"article","","dif-paper");
    element(sheet,"p",label,"dif-teacher");
    element(sheet,"h2","Fișă de literație");
    element(sheet,"p","Obiectiv: "+goal);
    element(sheet,"p","Prenume __________________________ Data __________");
    element(sheet,"p",reading+" Răspuns: "+modesForPage().map(mode=>mode.toLowerCase()).join(", ")+".");
    if(!summative){
      element(sheet,"p","Înainte de lectură: fă o predicție. Prima lectură: urmărește textul. A doua: verifică ideea principală. A treia: revino la detaliile care susțin răspunsul.");
      if(label==="Cu sprijin")element(sheet,"p","Poți cere recitirea unui fragment sau poți marca indiciul înainte să răspunzi.");
    }
    element(sheet,"p",passage,"dif-text");
    const list=element(sheet,"ol");
    for(const item of rows){
      const entry=element(list,"li",item.question);
      if(!summative && label==="Cu sprijin" && item.hint)element(entry,"p","Reper: "+item.hint);
      if(!summative && label==="Aprofundare" && item.i>=2)element(entry,"p",instruction);
      element(entry,"div","","dif-space");
    }
    if(!summative)element(sheet,"p","Verifică singur: am revenit la text? Am un indiciu pentru răspuns? Semafor: am nevoie de sprijin / am înțeles / pot explica altcuiva.");
  }
  const key=element(sheets,"article","","dif-paper");
  element(key,"h2",summative?"Barem de lucru pentru profesor":"Cheie de autoverificare");
  const list=element(key,"ol");
  rows.forEach(item=>element(list,"li",processes[item.i][0]+" · "+(item.answer||"De completat de profesor.")));
  targets.status.textContent=summative?"Fișa de evaluare și baremul sunt pregătite.":"Cele trei variante și cheia sunt pregătite.";
  sheets.hidden=false;
  return true;
}
document.getElementById("dif-build").addEventListener("click",build);
document.getElementById("dif-print").addEventListener("click",()=>{
  if(!build())return;
  document.body.classList.add("dif-printing");
  window.print();
});
window.addEventListener("afterprint",()=>document.body.classList.remove("dif-printing"));
