"use strict";

const $ = id => document.getElementById(id);
const pictures = ["../chessy.png", "../ursulet.webp", "../chessy2.png"];
const random = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
let game;
let previousPicture = -1;
for (let table = 1; table <= 10; table++) $("table").add(new Option(String(table), String(table)));

function element(tag, value = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = value;
  node.className = className;
  return node;
}

function puzzle(parent, picture) {
  const board = element("div", "", "puzzle");
  board.style.setProperty("--columns", game.size === 8 ? 4 : 5);
  board.style.backgroundImage = `url("${picture}")`;
  board.setAttribute("aria-hidden", "true");
  for (let tile = 0; tile < game.size; tile++) board.append(element("span", "?"));
  parent.append(board);
  return board;
}

function uncover(board, count) {
  board.children[count - 1].classList.add("revealed");
}

function exercise(prep) {
  if (prep) {
    const subtract = random(0, 1);
    const a = random(subtract ? 1 : 0, subtract ? 10 : 9);
    const b = random(1, subtract ? a : 10 - a);
    return { question: `${a} ${subtract ? "−" : "+"} ${b} = ?`, result: a + (subtract ? -b : b), max: 10 };
  }
  const a = game.table || random(1, 10);
  const b = random(1, 10);
  return game.divide
    ? { question: `${a * b} : ${a} = ?`, result: b, max: 10 }
    : { question: `${a} × ${b} = ?`, result: a * b, max: 100 };
}

function options(result, max) {
  const nearby = [];
  for (let n = Math.max(0, result - 4); n <= Math.min(max, result + 4); n++) {
    if (n !== result) nearby.push(n);
  }
  const [first] = nearby.splice(random(0, nearby.length - 1), 1);
  const values = [first, nearby[random(0, nearby.length - 1)]];
  values.splice(random(0, 2), 0, result);
  return values;
}

function nextExercise(team) {
  const item = exercise(team.prep);
  team.question.textContent = item.question;
  team.answers.replaceChildren();
  for (const number of options(item.result, item.max)) {
    const button = element("button", String(number));
    button.type = "button";
    button.onclick = () => {
      if (number === item.result) {
        reveal(team);
      } else {
        team.feedback.textContent = "Mai încearcă. Spune cum ai calculat.";
        button.disabled = true;
        team.answers.querySelector("button:not(:disabled)")?.focus();
      }
    };
    team.answers.append(button);
  }
}

function reveal(team) {
  team.count++;
  team.progress.textContent = `${team.count} din ${team.target} piese`;
  team.feedback.textContent = "Corect! Ai descoperit o piesă.";
  if (game.coop) {
    game.total++;
    uncover(game.shared, game.total);
    game.sharedProgress.textContent = `${game.total} din ${game.size} piese`;
  } else {
    uncover(team.board, team.count);
  }
  if (team.count === team.target) {
    team.question.textContent = "Ai descoperit toate piesele tale.";
    team.answers.replaceChildren();
    if (!game.coop || game.total === game.size) {
      $("result").textContent = game.coop ? "Ați descoperit imaginea împreună!" : `${team.name} a descoperit prima imaginea!`;
      for (const current of game.teams) current.answers.querySelectorAll("button").forEach(button => {button.disabled = true;});
    }
    $("settings").querySelector("button").focus();
    return;
  }
  nextExercise(team);
  team.answers.firstChild.focus();
}

function createTeam(name, prep, picture) {
  const card = element("article", "", "card");
  card.append(element("h2", name));
  const target = game.coop ? game.size / 2 : game.size;
  const progress = element("p", `0 din ${target} piese`);
  const board = game.coop ? null : puzzle(card, picture);
  const question = element("p", "", "question");
  const answers = element("div", "", "answers");
  const feedback = element("p", "", "feedback");
  feedback.setAttribute("role", "status");
  card.append(progress, question, answers, feedback);
  $("teams").append(card);
  const team = {name, prep, count:0, target, progress, board, question, answers, feedback};
  nextExercise(team);
  return team;
}

function start(event) {
  event?.preventDefault();
  game = {coop:$("mode").value === "coop", size:Number($("size").value), table:Number($("table").value), divide:$("operation").value === "divide", total:0};
  previousPicture = (previousPicture + random(1, pictures.length - 1)) % pictures.length;
  const picture = pictures[previousPicture];
  $("teams").replaceChildren();
  $("shared").replaceChildren();
  $("shared").hidden = !game.coop;
  $("result").textContent = "";
  if (game.coop) {
    game.sharedProgress = element("p", `0 din ${game.size} piese`);
    $("shared").append(element("h2", "Imaginea comună"), game.sharedProgress);
    game.shared = puzzle($("shared"), picture);
  }
  game.teams = [
    createTeam(game.coop ? "Clasa pregătitoare" : "Echipa Frunzelor", game.coop, picture),
    createTeam(game.coop ? "Clasa a III-a" : "Echipa Ghindelor", false, pictures[(previousPicture + 1) % pictures.length])
  ];
}

$("settings").addEventListener("submit", start);
$("full").hidden = !document.fullscreenEnabled;
$("full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await $("game").requestFullscreen();
  } catch { $("result").textContent = "Ecranul complet nu este disponibil în această fereastră."; }
};
start();
