(() => {
  const examples = {
    caiet:[468387,9],
    scurt:[816,4],
    final:[841,4]
  };
  function makeSteps(number,divisor) {
    const digits = [...String(number)].map(Number);
    const steps = [];
    let remainder = 0;
    for (const [index,digit] of digits.entries()) {
      const partial = remainder * 10 + digit;
      const quotientDigit = Math.floor(partial / divisor);
      remainder = partial % divisor;
      if (quotientDigit || steps.length || index === digits.length - 1) {
        steps.push({index,partial,quotientDigit,remainder,following:digits[index+1]});
      }
    }
    return steps;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {makeSteps,examples};
    return;
  }
  const get = id => document.getElementById(id);
  const select = get("choose-example");
  const next = get("next-digit");
  const lift = get("call-lift");
  const car = get("car");
  const message = get("message");
  let number, divisor, steps, position, quotient, moving, timeout;

  function reset() {
    clearTimeout(timeout);
    [number,divisor] = examples[select.value];
    steps = makeSteps(number,divisor);
    position = 0;
    quotient = "";
    moving = false;
    car.className = "car";
    get("steps").replaceChildren();
    render();
  }

  function render() {
    const step = steps[position];
    get("divisor").textContent = divisor;
    get("quotient").textContent = quotient || "—";
    get("dividend").replaceChildren(...Array.from(String(number),(value,index) => {
      const digit = document.createElement("span");
      digit.textContent = value;
      if (step && index === step.index+1) digit.className = "pending";
      return digit;
    }));
    if (!step) {
      get("partial").textContent = "Restul este " + steps.at(-1).remainder + ".";
      next.hidden = true;
      lift.hidden = true;
      const rest = steps.at(-1).remainder;
      message.textContent = "Proba: " + divisor + " × " + quotient + (rest ? " + " + rest : "") + " = " + number + ".";
      return;
    }
    const ride = step.quotientDigit === 0 && step.following !== undefined;
    get("partial").textContent = "Numărul parțial: " + step.partial + ". Împărțitorul: " + divisor + ".";
    if (!car.classList.contains("arrived")) get("passenger").textContent = ride ? step.following : "–";
    next.hidden = ride;
    lift.hidden = !ride;
    lift.disabled = moving;
    next.textContent = step.quotientDigit ? "Scrie " + step.quotientDigit + " în cât" : "Scrie 0 la finalul câtului";
    message.textContent = ride
      ? step.partial + " este mai mic decât " + divisor + ". Apasă 0 ca să chemi liftul. Cifra " + step.following + " va coborî."
      : step.quotientDigit === 0
        ? "Ai ajuns la ultima cifră. Scrie zero în cât, apoi citește restul."
        : "Împarte " + step.partial + " la " + divisor + " și scrie cifra " + step.quotientDigit + " în cât.";
  }

  function record(step) {
    const row = document.createElement("li");
    row.textContent = step.partial + " − " + divisor + " × " + step.quotientDigit + " = " + step.remainder +
      (step.following === undefined ? "." : ". Coboară " + step.following + ".");
    get("steps").append(row);
    position += 1;
    render();
  }

  next.onclick = () => {
    if (moving) return;
    const step = steps[position];
    quotient += step.quotientDigit;
    car.className = "car";
    record(step);
    (lift.hidden ? (next.hidden ? get("restart") : next) : lift).focus();
  };
  lift.onclick = () => {
    if (moving) return;
    moving = true;
    const step = steps[position];
    lift.disabled = true;
    quotient += "0";
    get("quotient").textContent = quotient;
    car.classList.add("arrived","in-motion");
    message.textContent = "Am scris 0 în cât. Liftul coboară cu " + step.following + ".";
    function arrive() {
      moving = false;
      car.classList.remove("in-motion");
      record(step);
      message.textContent = "A coborât cifra " + step.following + ". Acum avem " + steps[position].partial + ".";
      next.focus();
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) arrive();
    else timeout = setTimeout(arrive,1100);
  };
  select.onchange = reset;
  get("restart").onclick = reset;
  reset();
})();
