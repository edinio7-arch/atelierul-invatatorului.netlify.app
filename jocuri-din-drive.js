const gameList = window.atelierDriveGames;
const grades = {CP:"Pregătitoare", I:"Clasa I", II:"Clasa a II-a", III:"Clasa a III-a", IV:"Clasa a IV-a"};
const keys = ["grade", "subject", "type", "search"];
const filters = Object.fromEntries(keys.map(id => [id, document.getElementById(id)]));
const results = document.getElementById("games");
const count = document.getElementById("count");
const query = new URLSearchParams(location.search);
const clean = window.atelierGameText;

for (const name of [...new Set(gameList.map(game => game.subject))].sort((a,b) => a.localeCompare(b,"ro"))) {
  filters.subject.add(new Option(name,name));
}
for (const name of keys) {
  const value = query.get(name);
  if (value !== null && (filters[name].tagName === "INPUT" || [...filters[name].options].some(o => o.value === value))) {
    filters[name].value = value;
  }
  filters[name].addEventListener("input", update);
}
function element(tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}
function update() {
  const {grade, subject, type, search} = Object.fromEntries(keys.map(name => [name,filters[name].value]));
  const words = clean(search).split(/\s+/).filter(Boolean);
  const items = gameList.filter(game =>
    (!grade || game.grades.includes(grade)) &&
    (!subject || game.subject === subject) &&
    (!type || game.type === type) &&
    words.every(word => clean([game.title,game.topic,game.subject,game.description].join(" ")).includes(word))
  );
  count.textContent = items.length ? `${items.length} ${items.length === 1 ? "resursă" : "resurse"}` : "Nu am găsit resurse cu filtrele alese.";
  const cards = items.map(game => {
    const card = element("article", "", "atelier-panel");
    const external = /^https:\/\//.test(game.url);
    const link = element("a", external ? "Deschide pe site-ul sursă ↗" : "Deschide jocul", "atelier-button primary");
    link.href = game.url;
    if (external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    const actions = element("div", "", "atelier-actions");
    actions.append(link);
    const sheetGrade = grade || game.grades[0];
    const sheetTopic = game.sheets?.[sheetGrade];
    if (sheetTopic) {
      const sheet = element("a", "Fișa lecției", "atelier-button");
      sheet.href = "aplicatii/fise-zilnice.html?" + new URLSearchParams({
        clasa:sheetGrade, materie:game.subject === "Română" ? "Limba română" : game.subject, tema:sheetTopic
      });
      actions.append(sheet);
    }
    card.append(element("p", game.subject + " · " + game.type, "atelier-note"),
      element("h2", game.title), element("p", game.topic + " · " + game.grades.map(id => grades[id]).join(", "), "atelier-note"),
      element("p", game.description),actions);
    return card;
  });
  results.replaceChildren(...cards);
}
update();
