"use strict";

const animals = {
  bird: ["🐦", "păsări", "pe crengi", "#e7f2dc"],
  rabbit: ["🐇", "iepurași", "în poiană", "#e9f4d8"],
  fish: ["🐟", "pești", "în lac", "#ddf2f7"],
  butterfly: ["🦋", "fluturi", "în grădină", "#f7eaf3"],
  frog: ["🐸", "broscuțe", "pe mal", "#e2f1e5"]
};

const byId = id => document.getElementById(id);
const level = byId("level");
const animal = byId("animal");
const scene = byId("scene");
const story = byId("story");
const prompt = byId("prompt");
const choices = byId("choices");
const feedback = byId("feedback");
const play = byId("play");
const next = byId("next");
let round;
let solved = 0;
let animationTimer;

const random = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
if (new URLSearchParams(location.search).get("clasa") === "I") level.value = "20";

function draw(count, moving = 0, motion = "") {
  const [icon, , , habitat] = animals[animal.value];
  scene.style.setProperty("--habitat", habitat);
  scene.replaceChildren(...Array.from({ length: count }, (_, index) => {
    const figure = document.createElement("span");
    figure.textContent = icon;
    if (index >= count - moving) figure.className = motion;
    return figure;
  }));
}

function addChoices(values, choose) {
  choices.replaceChildren(...values.map(value => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = value;
    button.addEventListener("click", () => choose(value));
    return button;
  }));
}

function startRound() {
  clearTimeout(animationTimer);
  const limit = Number(level.value);
  const adds = Math.random() < 0.5;
  const start = random(2, adds ? limit - 1 : limit);
  const change = random(1, adds ? limit - start : start);
  round = { adds, start, change, total: start + (adds ? change : -change), phase: "watch" };
  const [, name, place] = animals[animal.value];
  story.textContent = `La început sunt ${start} ${name} ${place}.`;
  prompt.textContent = "Privește ce se întâmplă.";
  feedback.textContent = "";
  choices.replaceChildren();
  draw(start);
  play.disabled = false;
  play.textContent = "Pornește scena";
  next.hidden = true;
}

function chooseSign(sign) {
  const correct = round.adds ? "+" : "−";
  if (sign !== correct) {
    feedback.textContent = "Mai privește o dată scena. Grupul se mărește sau se micșorează?";
    return;
  }
  round.phase = "count";
  feedback.textContent = "";
  prompt.textContent = `${round.start} ${correct} ${round.change} = ?`;
  addChoices(resultChoices(round.total, Number(level.value)), chooseTotal);
  prompt.focus();
}

function resultChoices(total, limit) {
  const minimum = Math.max(0, total - 3);
  const maximum = Math.min(limit, total + 3);
  const nearby = Array.from({ length: maximum - minimum + 1 }, (_, index) => minimum + index)
    .filter(value => value !== total);
  const [first] = nearby.splice(random(0, nearby.length - 1), 1);
  const second = nearby[random(0, nearby.length - 1)];
  return [total, first, second].sort((a, b) => a - b);
}

function chooseTotal(number) {
  if (number !== round.total) {
    feedback.textContent = "Mai numără o dată animalele din scenă.";
    return;
  }
  round.phase = "done";
  choices.replaceChildren();
  prompt.textContent = `${round.start} ${round.adds ? "+" : "−"} ${round.change} = ${round.total}`;
  draw(round.total);
  feedback.textContent = round.adds
    ? "Corect! Au venit animale, deci am adunat. Cum ai numărat?"
    : "Corect! Au plecat animale, deci am scăzut. Cum ai numărat?";
  byId("score").textContent = `Rezolvate · ${++solved}`;
  next.hidden = false;
  next.focus();
}

function playScene() {
  const { adds, start, change, total, phase } = round;
  const [, name, place] = animals[animal.value];
  play.disabled = true;
  feedback.textContent = "";
  const action = adds ? (change === 1 ? "Mai vine" : "Mai vin") : "Pleacă";
  story.textContent = `La început sunt ${start} ${name} ${place}. ${action} ${change}.`;
  draw(adds ? total : start, change, adds ? "arrive" : "leave");
  const finish = () => {
    draw(total);
    play.disabled = false;
    play.textContent = "Repetă scena";
    if (phase === "watch") {
      round.phase = "sign";
      prompt.textContent = "Ce semn alegi?";
      addChoices(["+", "−"], chooseSign);
      prompt.focus();
    }
  };
  if (reducedMotion.matches) finish();
  else animationTimer = setTimeout(finish, 660);
}

play.addEventListener("click", playScene);
next.addEventListener("click", () => {
  startRound();
  play.focus();
});
level.addEventListener("change", startRound);
animal.addEventListener("change", startRound);
startRound();
