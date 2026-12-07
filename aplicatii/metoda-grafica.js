const steps = [
  ["Căutăm partea cea mai mică", "Cine are mai puține? Ana. Punem pentru ea un bețișor care reprezintă cât are Ana."],
  ["Facem desenul și punem acolada", "Eduard primește un bețișor egal și o bucată pentru cele 5 în plus. Trecem de la bețișoare la segmente pe tablă și scriem 35 lângă acolada care cuprinde ambele rânduri."],
  ["Eliminăm surplusul", "Câte obiecte rămân dacă luăm de la Eduard cele 5 în plus? Pe desen tăiem surplusul. Acolada cuprinde acum două părți egale.", "35 − 5 = 30"],
  ["Numărăm segmentele egale", "Arată pe desen porțiunile care au rămas. Câte sunt? Două segmente egale."],
  ["Aflăm cât reprezintă un segment", "Împărțim cele 30 de obiecte în două părți egale. Un segment reprezintă cât are Ana.", "30 : 2 = 15"],
  ["Aflăm cantitatea fiecăruia", "Ana are 15 obiecte. Eduard are un segment egal cu al Anei și surplusul pe care îl punem înapoi.", "Ana: 15. Eduard: 15 + 5 = 20."],
  ["Verificăm", "Spunem răspunsul complet și verificăm ambele date din enunț. Ana are 15 obiecte, iar Eduard are 20.", "15 + 20 = 35 și 20 − 15 = 5."]
];
const byId = id => document.getElementById(id);
let position = 0;
function renderStep() {
  const [title, body, calculation = ""] = steps[position];
  byId("stepTitle").textContent = (position + 1) + ". " + title;
  byId("stepText").textContent = body;
  byId("calculation").firstElementChild.textContent = calculation;
  byId("rowEduard").style.visibility = position ? "visible" : "hidden";
  byId("totalBrace").style.visibility = position ? "visible" : "hidden";
  byId("values").style.visibility = position >= 4 ? "visible" : "hidden";
  const removed = position >= 2 && position <= 4;
  byId("surplus").classList.toggle("muted", removed);
  byId("surplus").style.visibility = position ? "inherit" : "hidden";
  byId("braceValue").textContent = removed ? "30" : "35";
  byId("previous").disabled = position === 0;
  byId("next").disabled = position === steps.length - 1;
}
byId("previous").addEventListener("click", () => { position -= 1; renderStep(); });
byId("next").addEventListener("click", () => { position += 1; renderStep(); });
byId("printLesson").addEventListener("click", () => window.print());
const printList = document.createElement("ol");
for (const [title, body, calculation = ""] of steps) {
  const entry = document.createElement("li");
  entry.textContent = [title + ".", body, calculation].filter(Boolean).join(" ");
  printList.append(entry);
}
byId("printSteps").append(printList);
renderStep();
