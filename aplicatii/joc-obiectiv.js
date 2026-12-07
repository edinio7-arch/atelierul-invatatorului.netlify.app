const query = new URLSearchParams(location.search);
const lessonId = query.get("tema");
const lessons = window.atelierObjectiveLessons;
const lesson = Object.hasOwn(lessons, lessonId) ? lessons[lessonId] : null;
const el = id => document.getElementById(id);
if (lesson) {
  const buttons = [...document.querySelectorAll("[data-stage]")];
  const gradeLabels = {CP:"Clasa pregătitoare",I:"Clasa I",II:"Clasa a II-a"};
  let stage = query.get("etapa") === "transfer" ? "transfer" : "practice";
  let index = 0;
  let answered = false;
  const next = el("next");

  el("title").textContent = lesson.title;
  document.title = lesson.title + " · Jocul lecției";
  el("grade").textContent = gradeLabels[lesson.grade];
  el("back").href = "../index.html?" + new URLSearchParams({
    clasa:lesson.grade,materie:lesson.subject,lectie:lesson.title
  }) + "#learningPath";
  el("stages").hidden = false;
  el("game").hidden = false;

  function render(focus = false) {
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.stage === stage));
    el("objective").textContent = lesson[stage === "practice" ? "formation" : "development"];
    el("feedback").textContent = "";
    el("choices").replaceChildren();
    el("model").replaceChildren();
    answered = false;
    const queue = lesson[stage];
    const complete = index === queue.length;
    next.hidden = !complete;
    next.textContent = complete ? "Reia etapa" : "Următoarea provocare";
    el("progress").textContent = complete ? "" : `Provocarea ${index + 1} din ${queue.length}`;
    if (complete) {
      el("question").textContent = "Ai rezolvat toate provocările.";
      if (stage === "practice") el("feedback").textContent = "Poți continua cu „Aplicăm în situații noi”.";
    } else {
      const [prompt,model,correct,second,third,hint,spoken] = queue[index];
      el("question").textContent = prompt;
      if (spoken) {
        const transcript = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = "Text pentru învățător";
        transcript.append(summary,document.createTextNode(spoken));
        if ("speechSynthesis" in window) {
          const listen = document.createElement("button");
          listen.type = "button";
          listen.className = "atelier-button";
          listen.textContent = "Ascultă";
          listen.onclick = () => {
            const utterance = new SpeechSynthesisUtterance(spoken);
            utterance.lang = "ro-RO";
            utterance.rate = 0.8;
            speechSynthesis.cancel();
            speechSynthesis.speak(utterance);
          };
          el("model").append(listen);
        }
        el("model").append(transcript);
      }
      for (const line of model) {
        const card = document.createElement("p");
        card.textContent = line;
        el("model").append(card);
      }
      const choices = [[correct,second,third],[second,third,correct],[third,correct,second]];
      for (const value of choices[(index + (stage === "transfer" ? 1 : 0)) % choices.length]) {
        const button = document.createElement("button");
        button.className = "atelier-button";
        button.type = "button";
        button.textContent = value;
        button.onclick = () => {
          if (answered) return;
          if (value !== correct) {
            el("feedback").textContent = hint;
            return;
          }
          answered = true;
          button.classList.add("correct");
          el("feedback").textContent = "Corect. " + hint;
          next.hidden = false;
          next.focus();
        };
        el("choices").append(button);
      }
    }
    if (focus) el("question").focus();
  }
  for (const button of buttons) button.onclick = () => {
    stage = button.dataset.stage;
    index = 0;
    render(true);
  };
  next.onclick = () => {
    index = index === lesson[stage].length ? 0 : index + 1;
    render(true);
  };
  render();
} else {
  el("objective").textContent = "Alege o lecție din Atelier pentru a deschide jocul ei.";
}
