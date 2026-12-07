const byId = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const grades = {CP:"Clasa pregătitoare",I:"Clasa I",II:"Clasa a II-a",III:"Clasa a III-a",IV:"Clasa a IV-a"};
function disciplineName(grade,subject) {
  const reading = /român/i.test(subject);
  const math = /^matematic/i.test(subject);
  if (["CP","I","II"].includes(grade)) {
    if (reading) return "Comunicare în limba română";
    if (math) return "Matematică și explorarea mediului";
  }
  if (["III","IV"].includes(grade)) {
    if (reading) return "Limba și literatura română";
    if (math) return "Matematică";
  }
  return subject;
}
const plans = window.atelierObjectiveLessons || {};
const editor = byId("project");
const preview = byId("document");
const formatControl = byId("format");
const organizationControl = byId("organization");
const exampleControl = byId("example");
const notice = byId("notice");
const outline = byId("outline");
const outlineStatus = byId("outline-status");
const projectEdit = byId("project-edit");
const projectActions = byId("project-actions");
const infoFields = [["teacherName","Cadru didactic"],["school","Unitatea de învățământ"],["date","Data","date"],["duration","Durata totală (minute)","number"]];
const finalFields = [["resources","Resurse, inclusiv jocul sau fișa folosită","area"],["annexes","Anexe și bilet de ieșire","area"]];
const stepFields = [["name","Etapa"],["minutes","Minute","number"],["objectives","Obiective (de exemplu O1, O2)"],["mode","Activitatea clasei","mode"],["teacher","Ce face învățătorul","area"],["students","Ce fac elevii","area"],["methods","Metode, forme de organizare și resurse","area"],["evaluation","Verificare și evaluare","area"]];
const modes = {direct:"Activitate directă",independent:"Lucru independent",comun:"Activitate comună"};
const storageKey = "atelier.proiect-lectie.v1." + JSON.stringify([
  query.get("clasa"),query.get("materie"),query.get("lectie")
]);
let state;
try { state = JSON.parse(localStorage.getItem(storageKey) || "null"); } catch {}
if (!state?.drafts) state = {format:"clasic",drafts:{}};
if (!Object.hasOwn(lessonProjectModels,state.format)) state.format = "clasic";
outline.value = state.outline || "";
outline.oninput = () => {
  state.outline = outline.value;
  outlineStatus.textContent = "";
  save();
};
const lessonContext = [grades[query.get("clasa")],query.get("materie"),query.get("lectie")].filter(Boolean);
if (lessonContext.length) {
  byId("lesson-context").textContent = lessonContext.join(" · ");
  byId("lesson-context").hidden = false;
}
if (query.get("lectie")?.trim().toLowerCase() === "ritmul") {
  byId("outline-example").hidden = false;
  byId("outline-example").onclick = () => {
    if (outline.value.trim() && !window.confirm("Încarci exemplul în locul schiței din acest câmp?")) return;
    outline.value = [
      "Audiție (5 minute): Profesor: Pun un fragment muzical cu puls clar. | Elevi: Marchează pulsul în palme.",
      "Ecou ritmic (10 minute): Profesor: Demonstrez două modele ritmice. | Elevi: Reproduc modelul ritmic din palme, după demonstrație.",
      "Ritmul perechii (20 minute): Profesor: Ofer cartonașe cu patru poziții. | Elevi: Creează în perechi un ritm de patru bătăi.",
      "Bilet de ieșire (10 minute): Profesor: Ascult fiecare elev pe rând. | Elevi: Reproduc individual un model ritmic de patru bătăi."
    ].join("\n");
    outline.oninput();
    outline.focus();
  };
}

for (const [id,plan] of Object.entries(plans)) {
  exampleControl.add(new Option(grades[plan.grade] + " · " + plan.title,id));
  if (query.get("clasa") === plan.grade && query.get("lectie") === plan.title) exampleControl.value = id;
}

function node(tag,text,className) {
  const part = document.createElement(tag);
  if (text) part.textContent = text;
  if (className) part.className = className;
  return part;
}
function emptyDraft(format) {
  return {
    simultaneous:false,
    info:{duration:"45"},
    classes:[{className:grades[query.get("clasa")] || "",discipline:disciplineName(query.get("clasa"),query.get("materie") || ""),topic:query.get("lectie") || ""},{}],
    steps:lessonProjectModels[format].stages.map(name => ({name})),
    end:{}
  };
}
function active() {
  state.drafts[state.format] ||= emptyDraft(state.format);
  return state.drafts[state.format];
}
function save() {
  try { localStorage.setItem(storageKey,JSON.stringify(state)); } catch {}
}
function field(key,label,type,values,onEdit) {
  const wrapper = node("label",label,"field");
  const choices = type === "mode" ? modes : type === "grade" ? Object.fromEntries(Object.values(grades).map(name => [name,name])) : null;
  const input = node(type === "area" ? "textarea" : choices ? "select" : "input");
  if (choices) {
    input.add(new Option("Alege", ""));
    for (const [id,name] of Object.entries(choices)) input.add(new Option(name,id));
  } else if (type !== "area") {
    input.type = type || "text";
  }
  if (type === "number") {
    input.min = key === "duration" ? "1" : "0";
    input.max = "600";
    input.step = "1";
  }
  if (type === "area") wrapper.classList.add("full");
  input.value = values[key] || "";
  input.addEventListener("input",() => {
    values[key] = input.value;
    onEdit?.();
    preview.hidden = true;
    save();
  });
  wrapper.append(input);
  const ideas = window.atelierProjectIdeas;
  if (type !== "area" || !ideas?.fields.includes(key)) return wrapper;
  const block = node("div",null,"idea-field full");
  const help = node("details",null,"project-ideas");
  const summary = node("summary","Idei pentru această rubrică");
  const list = node("ul",null,"idea-list");
  help.append(summary,list);
  help.addEventListener("toggle",() => {
    if (!help.open) return;
    const draft = active();
    const context = draft.classes.includes(values) ? values : key === "other" ? draft.classes[1] : draft.classes[0];
    const suggestions = ideas.suggest(key,{topic:context.topic,discipline:context.discipline,stage:values.name,mode:values.mode});
    list.replaceChildren(...suggestions.map(idea => {
      const item = node("li");
      const add = node("button","Adaugă ideea","atelier-button");
      add.type = "button";
      add.setAttribute("aria-label","Adaugă ideea: " + idea);
      add.onclick = () => {
        if (!input.value.split(/\n/).some(line => line.trim() === idea)) {
          input.value += (input.value.trim() ? "\n" : "") + idea;
          input.dispatchEvent(new Event("input",{bubbles:true}));
        }
        changeStatus("Ideea a fost adăugată. O poți edita în rubrică.");
        input.focus();
      };
      item.append(node("p",idea),add);
      return item;
    }));
  });
  block.append(wrapper,help);
  return block;
}
function fillFields(container,fields,values,onEdit) {
  container.replaceChildren(...fields.map(([key,label,type]) => field(key,label,type,values,onEdit)));
}
function replaceStep(index,offset) {
  const {steps} = active();
  const target = index + offset;
  [steps[index],steps[target]] = [steps[target],steps[index]];
  renderSteps();
  changed();
}
function renderSteps() {
  const draft = active();
  const layout = [...stepFields];
  if (state.format === "teach") layout.splice(-1,0,["support","Sprijin diferențiat","area"]);
  if (draft.simultaneous) layout.push(["otherMode","Activitatea clasei a doua","mode"],["other","Ce fac elevii din clasa a doua","area"]);
  const sections = draft.steps.map((step,index) => {
    const row = node("fieldset",null,"editor-row");
    row.append(node("legend","Etapa " + (index + 1)));
    const fields = node("div",null,"row-fields");
    fillFields(fields,layout,step,updateMinutes);
    const tools = node("div",null,"row-toolbar");
    for (const [label,action,disabled] of [
      ["Mută în sus",() => replaceStep(index,-1),index === 0],
      ["Mută în jos",() => replaceStep(index,1),index === draft.steps.length - 1],
      ["Elimină etapa",() => { draft.steps.splice(index,1); renderSteps(); changed(); },draft.steps.length === 1]
    ]) {
      const button = node("button",label,"atelier-button");
      button.type = "button";
      button.disabled = disabled;
      button.onclick = action;
      tools.append(button);
    }
    fields.append(tools);
    row.append(fields);
    return row;
  });
  byId("steps").replaceChildren(...sections);
  updateMinutes();
}
function changeStatus(text) {
  notice.textContent = text;
}
function updateMinutes() {
  const draft = active();
  const total = draft.steps.reduce((sum,step) => sum + (Number(step.minutes) || 0),0);
  const duration = Number(draft.info.duration);
  byId("minutes").textContent = total + " minute repartizate" + (duration ? " din " + duration : "") +
    (duration && total > duration ? ". Etapele depășesc durata lecției." : ".");
}
function changed() {
  preview.hidden = true;
  changeStatus("");
  save();
}
function render() {
  const draft = active();
  const model = lessonProjectModels[state.format];
  formatControl.value = state.format;
  organizationControl.value = draft.simultaneous ? "simultan" : "single";
  byId("layout-description").textContent = model.description;
  fillFields(byId("info"),infoFields,draft.info,updateMinutes);
  const classes = [];
  for (let index = 0; index < (draft.simultaneous ? 2 : 1); index += 1) {
    const section = node("fieldset");
    section.append(node("legend",index ? "A doua clasă" : "Clasa"));
    const grid = node("div",null,"editor-grid");
    const details = draft.classes[index];
    const fields = [["className","Clasa","grade"],...model.sections];
    fillFields(grid,fields,details);
    const classInput = grid.querySelector("select");
    const subjectInput = grid.querySelector("input");
    const normalizeSubject = () => {
      const pair = Object.entries(grades).find(([,label]) => label === details.className);
      details.discipline = disciplineName(pair?.[0],details.discipline || "");
      subjectInput.value = details.discipline;
      save();
    };
    classInput.addEventListener("change",normalizeSubject);
    subjectInput.addEventListener("change",normalizeSubject);
    section.append(grid);
    classes.push(section);
  }
  byId("classes").replaceChildren(...classes);
  renderSteps();
  fillFields(byId("end-fields"),finalFields,draft.end);
}
function pickExample() {
  const id = exampleControl.value;
  const plan = plans[id];
  if (!plan) { changeStatus("Alege o lecție din listă."); return; }
  const draft = active();
  const sample = classroomProjectExamples[id];
  Object.assign(draft.classes[0],{
    className:grades[plan.grade],discipline:disciplineName(plan.grade,plan.subject),
    topic:plan.title,objectives:plan.formation + "\n" + plan.development
  });
  if (sample) {
    for (const [key] of Object.values(lessonProjectModels).flatMap(model => model.sections)) {
      if (sample[key]) draft.classes[0][key] = sample[key];
    }
    draft.classes[0].purpose ||= plan.formation;
    draft.classes[0].materials ||= sample.resources;
    draft.classes[0].assessment ||= plan.observe;
    draft.info.duration = String(sample.duration);
    draft.end = {resources:sample.resources,annexes:sample.annexes};
    draft.steps = sample.steps.map(step => ({...step}));
    if (sample.other) {
      draft.simultaneous = true;
      draft.classes[1] = {
        className:"Clasa a III-a",discipline:"Matematică",topic:"Adunarea cu trecere peste ordin",
        objectives:"Aplică algoritmul de calcul.\nRezolvă o problemă urmând planul de lucru."
      };
      draft.steps.forEach((step,index) => {
        step.other = sample.other[index] || "";
        step.otherMode = {direct:"independent",independent:"direct",comun:"comun"}[step.mode] || "";
      });
    }
  } else if (plan.steps?.length) {
    draft.steps = plan.steps.map(([name,teacher]) => ({name,teacher}));
  }
  render();
  changed();
  changeStatus("Lecția a fost completată. Poți modifica toate rubricile.");
}
function labeled(parent,label,value) {
  if (!value?.trim()) return;
  const p = node("p");
  p.append(node("strong",label + ". "),document.createTextNode(value));
  parent.append(p);
}
function table(headers,rows) {
  const wrapper = node("div",null,"table-wrap");
  const table = node("table");
  const header = table.createTHead().insertRow();
  for (const name of headers) header.append(node("th",name));
  const body = table.createTBody();
  for (const values of rows) {
    const row = body.insertRow();
    for (const value of values) row.append(node("td",value || "—"));
  }
  wrapper.append(table);
  return wrapper;
}
function buildPreview(focus = false) {
  if (!editor.reportValidity()) return false;
  const draft = active();
  const model = lessonProjectModels[state.format];
  const classic = state.format === "clasic";
  const first = draft.classes[0];
  const second = draft.classes[1];
  if (!first.topic?.trim()) {
    changeStatus("Completează subiectul lecției înainte de a genera proiectul.");
    return false;
  }
  preview.replaceChildren(node("h2","Proiect didactic" + (draft.simultaneous ? " · Învățământ simultan" : "")),
    node("p",classic ? "Model Gradul didactic I" : "Model TEACH for Romania","atelier-note"));
  for (const [key,label] of infoFields) {
    let value = draft.info[key];
    if (key === "date" && value) value = value.split("-").reverse().join(".");
    labeled(preview,label,value);
  }
  for (const details of draft.simultaneous ? [first,second] : [first]) {
    preview.append(node("h3",details.className || "Datele clasei"));
    for (const [key,label] of model.sections) {
      if (key === "objectives") {
        const objectives = (details[key] || "").split(/\n/).map(x => x.trim()).filter(Boolean);
        if (objectives.length) {
          preview.append(node("h3","Obiective operaționale"));
          for (const [i,value] of objectives.entries()) labeled(preview,"O" + (i + 1),value.replace(/^O\d+\s*[.:–-]\s*/i,""));
        }
      } else {
        labeled(preview,label,details[key]);
      }
    }
  }
  const rows = draft.steps.filter(step => step.name?.trim() || step.students?.trim() || step.teacher?.trim());
  const headers = ["Etapa","Min.","Ob.","Cadrul didactic","Elevi · " + (first.className || "Clasa 1")];
  if (draft.simultaneous) headers.push("Elevi · " + (second.className || "Clasa 2"));
  headers.push("Metode și resurse");
  if (!classic) headers.push("Sprijin diferențiat");
  headers.push("Evaluare");
  preview.append(node("h3","Desfășurarea lecției"),table(headers,rows.map(step => {
    const row = [step.name,step.minutes,step.objectives,step.teacher,[modes[step.mode],step.students].filter(Boolean).join(" · ")];
    if (draft.simultaneous) row.push([modes[step.otherMode],step.other].filter(Boolean).join(" · "));
    row.push(step.methods);
    if (!classic) row.push(step.support);
    row.push(step.evaluation);
    return row;
  })));
  if (draft.simultaneous) {
    let start = 0;
    preview.append(node("h3","Harta orei simultane"),table(["Minutul",first.className || "Clasa 1",second.className || "Clasa 2"],
      rows.map(step => {
        const end = start + (Number(step.minutes) || 0);
        const row = [step.minutes ? start + "–" + end : "",[modes[step.mode],step.students].filter(Boolean).join(" · "),
          [modes[step.otherMode],step.other].filter(Boolean).join(" · ")];
        start = end;
        return row;
      })));
  }
  for (const [key,label] of finalFields) labeled(preview,label,draft.end[key]);
  preview.hidden = false;
  projectActions.hidden = false;
  if (focus) { preview.focus({preventScroll:true}); preview.scrollIntoView({block:"start"}); }
  changeStatus("Proiectul este gata de verificat.");
  return true;
}
function generateFromOutline() {
  const text = outline.value.trim();
  if (!text) {
    outlineStatus.textContent = "Scrie cel puțin o activitate din lecție.";
    outline.focus();
    return;
  }
  const draft = active();
  const first = draft.classes[0];
  const result = projectFromOutline.create(text,state.format,draft.info.duration,first.topic);
  if (!result.steps.length) {
    outlineStatus.textContent = "Adaugă o activitate după numele etapei sau al participantului.";
    outline.focus();
    return;
  }
  const signature = JSON.stringify([draft.steps,first.objectives]);
  const hasWork = draft.steps.some(step => Object.keys(step).some(key => key !== "name" && step[key])) || first.objectives;
  if (hasWork && signature !== draft.generatedSignature &&
      !window.confirm("Înlocuiești etapele și obiectivele din modelul ales cu propunerile din demers? Datele lecției rămân salvate.")) return;
  draft.steps = result.steps;
  first.objectives = result.objectives.join("\n");
  for (const [key,value] of Object.entries(result.details)) first[key] ||= value;
  draft.generatedSignature = JSON.stringify([draft.steps,first.objectives]);
  if (draft.steps.some(step => step.other)) draft.simultaneous = true;
  render();
  changed();
  const message = result.objectives.length
    ? "Verifică obiectivele propuse, criteriile de reușită și competențele din programă."
    : "Etapele sunt gata. Pentru propuneri de obiective, precizează în schiță ce fac concret elevii.";
  const hasTopic = first.topic?.trim();
  const timing = result.steps.some(step => !step.minutes) ||
    result.steps.reduce((sum,step) => sum + Number(step.minutes || 0),0) > Number(draft.info.duration);
  const review = timing ? message + " Verifică și repartizarea minutelor." : message;
  outlineStatus.textContent = hasTopic ? review : "Completează subiectul lecției, apoi apasă «Vezi proiectul». " + review;
  if (!hasTopic) return openEditor();
  projectEdit.open = false;
  buildPreview();
}
function openEditor() {
  projectEdit.open = true;
  projectEdit.querySelector("summary").focus();
}
byId("generate-outline").onclick = generateFromOutline;
byId("edit-produced").onclick = openEditor;
formatControl.onchange = () => {
  state.format = formatControl.value;
  projectActions.hidden = true;
  outlineStatus.textContent = "";
  render();
  changed();
};
organizationControl.onchange = () => { active().simultaneous = organizationControl.value === "simultan"; render(); changed(); };
byId("load-example").onclick = pickExample;
byId("add-step").onclick = () => { active().steps.push({name:""}); renderSteps(); changed(); };
editor.onsubmit = event => { event.preventDefault(); buildPreview(true); };
byId("print").onclick = () => { if (buildPreview()) window.print(); };
byId("word").onclick = () => {
  if (buildPreview()) downloadLessonProject(preview,active().classes[0].topic);
};
render();
if (active().generatedSignature && active().classes[0].topic?.trim()) buildPreview();
