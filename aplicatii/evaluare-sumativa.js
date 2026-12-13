"use strict";

const storeKey = "atelier.evaluare.sumativa.v1";
const handoffKey = "atelier.evaluare.import.v1";
const results = ["FB", "B", "S", "I"];
const taxonomy = ["Reamintire", "Înțelegere", "Aplicare", "Analiză", "Evaluare", "Creare"];
const tabs = ["Test și barem", "Descriptori", "Matrice și obiective", "Centralizator", "Plan de măsuri", "Feedback individual"];
const workspace = document.getElementById("workspace");
const projects = document.getElementById("projects");
const status = document.getElementById("status");
let selected = 0;
let child = "";
let library = {};
try { library = JSON.parse(localStorage.getItem(storeKey) || "{}"); } catch {}
if (!library || Array.isArray(library) || typeof library !== "object") library = {};
let active = Object.values(library).at(-1);

const id = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2);
const blankItem = () => ({id:id(), question:"", answer:"", points:1, skill:"", objective:"", bloom:"Aplicare", descriptors:{}});
function newProject(imported) {
  const evaluation = {
    id:id(), title:imported?.title || "Evaluare sumativă", grade:imported?.grade || "III",
    subject:imported?.subject || "", items:[blankItem()], students:[], measures:{}, feedback:{}
  };
  if (Array.isArray(imported?.items) && imported.items.length) {
    evaluation.items=imported.items.slice(0,40).map(item=>({
      ...blankItem(),question:String(item.question||""),answer:String(item.answer||""),
      points:Number(item.points)||1,objective:String(item.objective||""),bloom:taxonomy.includes(item.bloom)?item.bloom:"Aplicare"
    }));
  }
  active=evaluation;
  library[active.id]=active;
  selected=0;
  child="";
  save();
}
try {
  const pending = localStorage.getItem(handoffKey);
  if(pending && new URLSearchParams(location.search).has("import")) {
    newProject(JSON.parse(pending));
    localStorage.removeItem(handoffKey);
  }
} catch {}
if (!active) newProject();

function save() {
  try {
    localStorage.setItem(storeKey,JSON.stringify(library));
    status.textContent="Salvat pe acest dispozitiv";
    return true;
  } catch {
    status.textContent="Salvarea locală este indisponibilă. Poți tipări rezultatele din această sesiune.";
    return false;
  }
}
function node(parent, tag, text="", className="") {
  const el=document.createElement(tag);
  if(text)el.textContent=text;
  if(className)el.className=className;
  parent.append(el);
  return el;
}
function action(parent, label, handler, className="") {
  const button=node(parent,"button",label,className);
  button.type="button";
  button.addEventListener("click",handler);
  return button;
}
function field(parent, label, value, update, kind="input", choices) {
  const wrapper=node(parent,"label",label);
  const control=node(wrapper,kind==="number"?"input":kind);
  if(kind==="number"){control.type="number";control.min="0";control.max="100";control.step="0.5";}
  if(kind==="textarea")control.rows=2;
  if(choices)for(const [key,text] of choices)node(control,"option",text).value=key;
  control.value=value ?? "";
  control.addEventListener(kind==="select"?"change":"input",()=>{update(control.value);save();});
  return control;
}
const names = values => values.map(value=>[value,value]);
function table(parent, columns) {
  const scroll=node(parent,"div","","table-scroll");
  const table=node(scroll,"table");
  const head=node(node(table,"thead"),"tr");
  for(const name of columns)node(head,"th",name).scope="col";
  return node(table,"tbody");
}
function row(parent, cells) {
  const tr=node(parent,"tr");
  cells.forEach((value,i)=>node(tr,i===0?"th":"td",String(value??"")));
  tr.firstElementChild.scope="row";
  return tr;
}
function projectList(){
  projects.replaceChildren();
  for(const project of Object.values(library)){
    const opt=node(projects,"option",project.title+" · "+project.grade);
    opt.value=project.id;
  }
  projects.value=active.id;
}
function paper(parent, title, render){
  const area=node(parent,"div","","print-pane");
  node(area,"h2",title);
  node(area,"p",active.grade+" · "+(active.subject||"Disciplina de completat"));
  render(area);
  return area;
}
function printButton(parent, title, render){
  action(parent,title,()=>{
    workspace.querySelector(".print-pane")?.remove();
    paper(workspace,active.title,render);
    window.print();
  });
}
function itemLabel(item,i){return "Item "+(i+1)+(item.question?" · "+item.question.replace(/\s+/g," ").slice(0,68):"");}
function count(item){
  const values=active.students.map(s=>s.ratings[item.id]).filter(value=>results.includes(value));
  return {total:values.length,need:values.filter(value=>value==="S"||value==="I").length,
    counts:results.map(r=>values.filter(value=>r===value).length)};
}

function testView(){
  const controls=node(workspace,"div","","cols");
  field(controls,"Titlul evaluării",active.title,value=>{active.title=value;projects.selectedOptions[0].textContent=(value||"Evaluare")+" · "+active.grade;});
  field(controls,"Clasa",active.grade,value=>{active.grade=value;projectList();},"select",names(["CP","I","II","III","IV"]));
  field(controls,"Disciplina",active.subject,value=>{active.subject=value;});
  for(const [i,item] of active.items.entries()){
    const card=node(workspace,"section","","card");
    node(card,"h3","Item "+(i+1));
    field(card,"Cerință și enunț",item.question,value=>{item.question=value;},"textarea");
    field(card,"Răspuns așteptat / barem",item.answer,value=>{item.answer=value;},"textarea");
    field(card,"Puncte",item.points,value=>{item.points=Math.max(0,Math.min(100,Number(value)||0));},"number");
    action(card,"Elimină itemul",()=>{
      if(active.items.length<=1)return;
      if(!window.confirm("Elimini acest item și rezultatele lui?"))return;
      active.items=active.items.filter(entry=>entry.id!==item.id);
      for(const student of active.students) delete student.ratings[item.id];
      delete active.measures[item.id];
      save();draw();
    }).disabled=active.items.length<=1;
  }
  const buttons=node(workspace,"div","","tools");
  action(buttons,"Adaugă item",()=>{active.items.push(blankItem());save();draw();}).disabled=active.items.length>=40;
  printButton(buttons,"Tipărește testul",area=>{
    node(area,"p","Prenume __________________________ Data __________");
    active.items.forEach((item,i)=>{
      node(area,"p",(i+1)+". "+item.question+" ("+item.points+" p)","paper");
      node(area,"div","","writing-lines");
    });
  });
  printButton(buttons,"Tipărește baremul",area=>{
    node(area,"h3","Barem · "+active.items.reduce((sum,item)=>sum+item.points,0)+" puncte");
    active.items.forEach((item,i)=>node(area,"p",(i+1)+". "+(item.answer||"De completat")+" ("+item.points+" p)","paper"));
  });
}
function descriptorView(){
  if(active.grade==="CP")node(workspace,"p","La CP, folosește rubricile ca observații de lucru și adaptează raportarea la cerințele clasei.","note");
  node(workspace,"p","Completează ce se vede concret în răspunsul copilului la fiecare nivel. Formulările orientative se pot edita.","note");
  active.items.forEach((item,i)=>{
    const card=node(workspace,"section","","card");
    node(card,"h3",itemLabel(item,i));
    const grid=node(card,"div","","cols");
    results.forEach(r=>field(grid,r,item.descriptors[r],value=>{item.descriptors[r]=value;},"textarea"));
    action(card,"Adaugă formulări orientative",()=>{
      const skeleton=[
        "Răspuns complet și corect, cu toate dovezile cerute.",
        "Răspuns în mare parte corect. Lipsește o parte neesențială.",
        "Identifică un element corect. Rezolvarea rămâne parțială.",
        "Dovada urmărită încă nu apare în răspuns."
      ];
      results.forEach((r,j)=>{if(!item.descriptors[r])item.descriptors[r]=skeleton[j];});
      save();draw();
    });
  });
  printButton(workspace,"Tipărește descriptorii",area=>{
    const body=table(area,["Item",...results]);
    active.items.forEach((item,i)=>row(body,["Item "+(i+1),...results.map(r=>item.descriptors[r]||"De completat")]));
  });
}
function matrixView(){
  node(workspace,"p","Introdu competența din programa sau standardul pe care îl folosești. Obiectivul precizează ce produce sau explică elevul.","note");
  active.items.forEach((item,i)=>{
    const card=node(workspace,"section","","card");
    node(card,"h3",itemLabel(item,i));
    const grid=node(card,"div","","cols");
    field(grid,"Competență / reper",item.skill,value=>{item.skill=value;});
    field(grid,"Obiectiv observabil",item.objective,value=>{item.objective=value;});
    field(grid,"Nivel Bloom",item.bloom,value=>{item.bloom=value;},"select",names(taxonomy));
  });
  printButton(workspace,"Tipărește matricea",area=>{
    const body=table(area,["Item","Competență / reper","Obiectiv","Bloom","Puncte"]);
    active.items.forEach((item,i)=>row(body,[i+1,item.skill,item.objective,item.bloom,item.points]));
  });
}
function summaryTable(parent){
  const summary=table(parent,["Item","FB","B","S","I","Evaluate","S sau I"]);
  active.items.forEach((item,i)=>{
    const data=count(item);
    row(summary,[i+1,...data.counts,data.total,data.total?Math.round(100*data.need/data.total)+"%":"—"]);
  });
}
function centralView(){
  node(workspace,"p","Adaugă prenume sau coduri. Lasă necompletat un item care încă nu a fost verificat.","note");
  const controls=node(workspace,"div","","tools");
  let newName="";
  const entry=field(controls,"Prenume sau cod",newName,value=>{newName=value;});
  entry.maxLength=45;
  function addStudent(){
    const name=newName.trim().slice(0,45);
    if(!name)return;
    const student={id:id(),name,ratings:{}};
    active.students.push(student);child=student.id;
    save();draw();
  }
  action(controls,"Adaugă elev",addStudent);
  entry.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();addStudent();}});
  const body=table(workspace,["Elev",...active.items.map((_,i)=>"Item "+(i+1))]);
  const summary=node(workspace,"section");
  function refreshAnalysis(){
    summary.replaceChildren();
    node(summary,"h3","Analiză pe itemi");
    summaryTable(summary);
  }
  active.students.forEach(student=>{
    const tr=row(body,[student.name]);
    active.items.forEach((item,i)=>{
      const cell=node(tr,"td");
      const select=node(cell,"select");
      select.setAttribute("aria-label",student.name+" · item "+(i+1));
      for(const value of ["",...results])node(select,"option",value||"—").value=value;
      select.value=student.ratings[item.id]||"";
      select.addEventListener("change",()=>{
        if(select.value) student.ratings[item.id]=select.value;
        else delete student.ratings[item.id];
        save();
        refreshAnalysis();
      });
    });
  });
  refreshAnalysis();
  printButton(workspace,"Tipărește centralizatorul",area=>{
    const body=table(area,["Elev",...active.items.map((_,i)=>"Item "+(i+1))]);
    active.students.forEach(student=>row(body,[student.name,...active.items.map(item=>student.ratings[item.id]||"—")]));
    node(area,"h3","Analiză pe itemi");
    summaryTable(area);
  });
}
function measuresView(){
  node(workspace,"p","Itemii cu cele mai multe rezultate S sau I sunt afișați primii ca reper. Tu alegi prioritatea, sprijinul și momentul în care verifici din nou.","note");
  const order=active.items.map((item,index)=>({item,index,data:count(item)}))
    .sort((a,b)=>(b.data.total?b.data.need/b.data.total:-1)-(a.data.total?a.data.need/a.data.total:-1));
  for (const {item,index,data} of order) {
    const card=node(workspace,"section","","card");
    node(card,"h3",itemLabel(item,index));
    node(card,"p",data.total?data.need+" din "+data.total+" elevi cu S sau I": "Încă nu sunt rezultate înregistrate.");
    if(item.objective)node(card,"p","Obiectiv: "+item.objective);
    const plan=active.measures[item.id] ||= {};
    field(card,"Dificultate observată",plan.issue,value=>{plan.issue=value;},"textarea");
    field(card,"Ce fac la următoarea oră",plan.action,value=>{plan.action=value;},"textarea");
    field(card,"Cum și când verific progresul",plan.check,value=>{plan.check=value;},"textarea");
  }
  printButton(workspace,"Tipărește planul de măsuri",area=>{
    const rows=table(area,["Item","Dificultate","Măsură","Reverificare"]);
    active.items.forEach((item,i)=>{
      const plan=active.measures[item.id];
      if(plan&&(plan.issue||plan.action||plan.check))row(rows,[i+1,plan.issue,plan.action,plan.check]);
    });
  });
}
function feedbackView(){
  if(!active.students.length){
    node(workspace,"p","Adaugă un elev sau un cod în Centralizator.");
    action(workspace,"Deschide centralizatorul",()=>{selected=3;draw();});
    return;
  }
  const student=active.students.find(item=>item.id===child)||active.students[0];
  child=student.id;
  field(workspace,"Elev",child,value=>{child=value;draw();},"select",active.students.map(s=>[s.id,s.name]));
  const record=active.feedback[student.id] ||= {};
  const profiles=active.items.map((item,i)=>({item,index:i+1,value:student.ratings[item.id]}));
  const strength=profiles.filter(x=>x.value==="FB"||x.value==="B");
  const practice=profiles.filter(x=>x.value==="S"||x.value==="I");
  if(strength.length)node(workspace,"p","Reușite de discutat: "+strength.map(x=>"item "+x.index).join(", ")+".");
  if(practice.length)node(workspace,"p","De reluat: "+practice.map(x=>"item "+x.index).join(", ")+".");
  field(workspace,"Ce ai reușit",record.strength,value=>{record.strength=value;},"textarea");
  field(workspace,"Ce mai exersăm",record.practice,value=>{record.practice=value;},"textarea");
  field(workspace,"Următorul pas concret",record.next,value=>{record.next=value;},"textarea");
  printButton(workspace,"Tipărește feedbackul pentru acest elev",area=>{
    node(area,"h3",student.name);
    for(const [label,value] of [["Ce ai reușit",record.strength],["Ce mai exersăm",record.practice],["Următorul pas",record.next]]){
      node(area,"h4",label);
      node(area,"p",value||"________________________________","paper");
    }
  });
}
const views=[testView,descriptorView,matrixView,centralView,measuresView,feedbackView];
function draw(){
  projectList();
  const bar=document.getElementById("tabs");
  bar.replaceChildren();
  tabs.forEach((label,i)=>{
    const button=action(bar,label,()=>{selected=i;draw();bar.children[i].focus();});
    button.setAttribute("aria-pressed",String(i===selected));
  });
  workspace.replaceChildren();
  node(workspace,"h2",tabs[selected]).id="section-title";
  views[selected]();
}
projects.addEventListener("change",()=>{active=library[projects.value];child="";draw();});
document.getElementById("new").addEventListener("click",()=>{newProject();draw();});
draw();
