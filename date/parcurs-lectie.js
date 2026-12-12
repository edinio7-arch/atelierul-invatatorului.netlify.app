(function () {
  "use strict";
  const topics = [
    {
      id:"romane", subject:"Matematică", grades:["III","IV"], lesson:"Numere romane", aliases:["Cifre romane","Scrierea numerelor cu cifre romane"],
      title:"Etichetele muzeului",
      steps:[["Pornim de la obiecte","Pregătești etichete numerotate I, V și X. Elevii le așază pe un șir de cartonașe și compară VI cu IV."],["Construim regula","Cu cartonașe mobile, copiii formează VI, IV, XI și IX. Explică de ce mutarea lui I schimbă valoarea."],["Verificăm","Un elev scrie 14 cu cifre romane, apoi justifică fiecare grup. Un coleg verifică dacă rezultatul este XIV."]],
      questions:[
        ["Ce număr arată IV?","4","6","9"],["Care scriere reprezintă 9?","IX","XI","VI"],
        ["În XIV, cât valorează grupul IV?","4","6","14"],["Care scriere reprezintă 16?","XVI","XIV","XI"],
        ["Ce număr arată XIX?","19","21","16"],["Care scriere reprezintă 12?","XII","IIX","XIV"]
      ]
    },
    {
      id:"aria", subject:"Matematică", grades:["IV"], lesson:"Aria", aliases:["Aria dreptunghiului","Aria pătratului","Aria unei suprafețe","Aria pătratului și a dreptunghiului"],
      title:"Acoperim podeaua cu pătrate",
      steps:[["Pornim de la o podea desenată","Pe caroiaj, elevii acoperă un dreptunghi cu pătrate de 1 cm², fără goluri sau suprapuneri."],["De la numărare la înmulțire","Numără pătratele dintr-un rând și apoi rândurile. Notează calculul și compară două dreptunghiuri cu aceeași arie."],["Verificăm","Cere o explicație pentru cm² și un desen cu aria de 12 cm². Elevii arată în desen unde se văd cei doi factori."]],
      questions:[
        ["Ce unitate folosești pentru aria unui desen mic?","cm²","cm","cm³"],["Un dreptunghi are 3 rânduri a câte 4 pătrate de 1 cm². Ce arie are?","12 cm²","7 cm²","14 cm²"],
        ["Care dreptunghi are aceeași arie ca unul de 2 × 6 cm?","3 × 4 cm","2 × 5 cm","3 × 5 cm"],["Un pătrat are latura de 5 cm. Ce arie are?","25 cm²","20 cm²","10 cm²"],
        ["Un dreptunghi are aria de 24 cm² și o latură de 6 cm. Cât are cealaltă?","4 cm","18 cm","30 cm"],["Ce se întâmplă cu aria dacă dublezi o latură și păstrezi cealaltă?","Se dublează","Se înjumătățește","Rămâne la fel"]
      ]
    },
    {
      id:"volumul", subject:"Matematică", grades:["IV"], lesson:"Volumul", aliases:["Volumul cubului","Volumul paralelipipedului","Volumul cubului și al paralelipipedului"],
      title:"Umplem cutia cu cuburi",
      steps:[["Construim un strat","Elevii construiesc cu cuburi-unitate un strat cu 3 rânduri a câte 2 cuburi."],["Adăugăm straturi identice","Repetă construcția în înălțime. Verbalizează numărul de cuburi dintr-un strat și numărul straturilor."],["Verificăm","Ascunde construcția și cere colegilor să afle dintr-un desen câte cuburi are, inclusiv cele care nu se văd."]],
      questions:[
        ["Ce măsoară cuburile cu muchia de 1 cm?","Volumul în cm³","Aria în cm²","Lungimea în cm"],["Un strat are 6 cuburi. Câte cuburi sunt în 3 straturi identice?","18","9","12"],
        ["O cutie are 3 × 2 × 4 cuburi-unitate. Câte cuburi încap?","24","9","14"],["Un cub are câte 2 cuburi-unitate pe fiecare muchie. Câte cuburi conține?","8","6","4"],
        ["O cutie are 20 de cuburi în 4 straturi egale. Câte cuburi sunt într-un strat?","5","4","16"],["Ce se întâmplă cu volumul dacă dublezi numărul de straturi identice?","Se dublează","Rămâne la fel","Se înjumătățește"]
      ]
    },
    {
      id:"factori", subject:"Matematică", grades:["II","III"], lesson:"Sensul factorilor", aliases:["Sensul factorilor în înmulțire","Înmulțirea ca adunare repetată"],
      title:"Aceleași 12 obiecte, două povești",
      steps:[["Jucăm prima poveste","Distribuie 12 jetoane în 3 cutii, câte 4. Elevii arată numărul de cutii și câte jetoane are fiecare cutie."],["Schimbăm rolurile factorilor","Refolosește 12 jetoane în 4 cutii, câte 3. Notează adunările 4 + 4 + 4 și 3 + 3 + 3 + 3. Scrie înmulțirile și explică rolul fiecărui factor în convenția folosită la clasă."],["Verificăm","Elevii inventează două probleme cu același produs și grupe diferite. Un coleg reprezintă fiecare problemă înainte de a calcula."]],
      questions:[
        ["Trei pungi conțin câte 4 mere. Ce adunare descrie situația?","4 + 4 + 4","3 + 3 + 3 + 3","3 + 4"],["Ce arată numărul 4 în «trei pungi cu câte 4 mere»?","Merele dintr-o pungă","Numărul pungilor","Toate merele"],
        ["Ce rămâne egal dacă schimbi între ele numărul grupelor și mărimea grupei?","Totalul","Numărul grupelor","Mărimea grupei"],["Patru echipe au câte 2 copii. Ce adunare descrie situația?","2 + 2 + 2 + 2","4 + 4","4 + 2"],
        ["Ce arată numărul 5 în «5 cutii cu câte 3 creioane»?","Numărul de cutii","Creioanele dintr-o cutie","Totalul creioanelor"],["Două grupe au câte 6 elevi. Câți elevi sunt în total?","12","8","6"]
      ]
    },
    {
      id:"substantiv", subject:"Română", grades:["III","IV"], lesson:"Substantivul", aliases:["Predarea substantivului","Substantivul – recunoaștere"],
      questions:[
        ["Care cuvânt denumește un obiect?","creion","scrie","albastru"],["Care cuvânt denumește o ființă?","pisică","doarme","mică"],
        ["În «Un nor alb trece», care este substantivul?","nor","alb","trece"],["În «Mara citește», care cuvânt este substantiv propriu?","Mara","citește","Niciunul"],
        ["Care cuvânt denumește un fenomen al naturii?","ploaie","plouă","umed"],["În «Copiii cântă», ce număr are substantivul?","plural","singular","nu are număr"]
      ]
    },
    {
      id:"adjectiv", subject:"Română", grades:["III","IV"], lesson:"Adjectivul", aliases:["Adjectivul – recunoaștere","Adjectivul. Recunoaștere"],
      questions:[
        ["În «frunză galbenă», care cuvânt arată o însușire?","galbenă","frunză","niciunul"],["Ce cuvânt se potrivește cu «copii»?","veseli","vesel","veselă"],
        ["În «Cerul senin se vede», care cuvânt este adjectiv?","senin","cerul","vede"],["Ce formă completează «o floare …»?","frumoasă","frumos","frumoși"],
        ["În «Am citit o poveste captivantă», cum este povestea?","captivantă","citit","am"],["Care pereche conține un substantiv urmat de un adjectiv?","carte nouă","noi citim","citește repede"]
      ]
    }
  ];
  const normalize = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const match = (grade, subject, lesson) => {
    const key=normalize(lesson);
    return key && topics.find(t=>t.grades.includes(grade)&&t.subject===subject&&
      [t.lesson,...t.aliases].some(alias=>normalize(alias)===key));
  };
  window.atelierPractice={topics,match};
})();

(function () {
  "use strict";
  if (typeof document === "undefined") return;
  document.addEventListener("DOMContentLoaded", () => {
    const main = document.querySelector("main");
    if (!main) return;
    function showWorkshop() {
      const steam = document.querySelector('#zRes [data-rh="#steam"]');
      const grid = steam?.parentElement;
      if (!grid || grid.querySelector("[data-sania-workshop]")) return;
      const link = document.createElement("a");
      link.className = "z-rb";
      link.dataset.saniaWorkshop = "";
      link.href = "./aplicatii/sania-mosului-steam.html";
      const icon = document.createElement("span");
      icon.textContent = "🛷";
      icon.setAttribute("aria-hidden", "true");
      const label = document.createElement("small");
      label.textContent = "Vinerea STEAM · CP și a III-a";
      link.append(icon, document.createTextNode("Sania Moșului"), label);
      steam.after(link);
    }
    function showPronounGames() {
      const title = document.getElementById("lpTitle");
      const content = document.getElementById("lpContent");
      const params = new URLSearchParams(location.search);
      const lesson = title?.textContent.trim();
      if (!content || !lesson || !/pronumel/i.test(lesson) || !params.get("clasa") || params.get("materie") !== "Română" || content.querySelector("[data-pronoun-games]")) return;
      const section = document.createElement("section");
      section.className = "lp-objectives";
      section.dataset.pronounGames = "";
      const heading = document.createElement("h3");
      heading.textContent = "Jocuri de verificare la pronume";
      const actions = document.createElement("div");
      actions.className = "lp-actions";
      for (const [joc,label] of [["numar","Numărul pronumelui · Adevărat sau fals"],["gen","Genul pronumelui · Sortează"]]) {
        const link = document.createElement("a");
        link.className = "btn";
        link.href = "./aplicatii/jocuri-pronume.html?" + new URLSearchParams({joc,clasa:params.get("clasa"),lectie:lesson});
        link.textContent = label;
        actions.append(link);
      }
      section.append(heading,actions);
      content.append(section);
    }
    function organizeLesson() {
      const content = document.getElementById("lpContent");
      const heading = document.getElementById("lpTitle");
      const params = new URLSearchParams(location.search);
      const lesson = heading?.textContent.trim();
      if (!content || !lesson || !params.get("lectie") ||
          document.querySelector('[data-lp-mode="predare"]')?.getAttribute("aria-pressed") !== "true" ||
          content.querySelector("[data-lesson-layout]") || content.querySelector(".lp-class-grid,.lp-subject-grid,.lp-filter")) return;

      function element(tag,text) {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        return node;
      }
      function section(title) {
        const node = element("section");
        node.className = "lp-objectives";
        node.append(element("h3",title));
        return node;
      }
      function note(node,text) {
        const p = element("p",text);
        p.className = "lp-sub";
        node.append(p);
      }
      const heritage = Array.from(content.children);
      const overview = section("Conținutul orei");
      overview.dataset.lessonLayout = "";
      const curriculum = section("Încadrarea în programă");
      const teaching = section("Cum predau eu");
      const games = section("Jocuri");
      const worksheet = section("Fișa de lucru");
      const review = section("Recapitulare");
      const assessment = section("Evaluare");
      const groups = [overview,curriculum,teaching,games,worksheet,review,assessment];
      const cpNumber = params.get("clasa")==="CP" && params.get("materie")==="Matematică" &&
        /numerele naturale (de la|în concentrul) 0\s*(la|[-–])\s*20/i.test(lesson);
      const objective = heritage.find(node=>node.classList.contains("lp-objective"));
      note(overview,cpNumber ? "Formarea, citirea și scrierea numerelor de la 10 la 20." : lesson);
      if (cpNumber) note(curriculum,"Numerele naturale 0–31 (Matematică și explorarea mediului, clasa pregătitoare).");
      if (objective) curriculum.append(objective);
      else if (!cpNumber) note(curriculum,"Competența specifică nu este încă asociată acestei lecții în Atelier.");
      const previousTeaching = heritage.find(node=>node.classList.contains("lesson-teaching") && node.firstElementChild?.textContent==="Cum predau eu");
      if (previousTeaching) {
        for (const child of [...previousTeaching.children].slice(1)) {
          if (cpNumber && child.matches(".lp-sub")) continue;
          teaching.append(child);
        }
        previousTeaching.remove();
      }
      if (cpNumber) {
        teaching.prepend(element("h4","Cutiile U și Z – bețișoarele care zboară spre zece"));
        teaching.prepend(teaching.querySelector("h3"));
        note(teaching,"Materiale: două cutii marcate U și Z, bețișoare și elastice.");
        const steps=element("ol");
        for (const text of [
          "Pun câte un bețișor în cutia U, până la 9. Când ajung la 10, arăt cele zece degete. Leg bețișoarele cu un elastic și mut mănunchiul în cutia Z. U rămâne goală.",
          "Fac un bețișor să zboare spre mănunchi. «Unu se duce spre zece. Unsprezece!» Bețișorul rămâne în U. Apoi două bețișoare zboară spre zece și obținem doisprezece. Continuăm până la 19.",
          "La următorul bețișor se strâng din nou 10 în U. Le leg, mut al doilea mănunchi în Z și îi întreb ce văd: două zeci și nicio unitate. Scriem 20.",
          "La final, arăt ce se întâmplă dacă mai vine un bețișor: două zeci și o unitate. Numim 21 ca anticipare pentru lecția următoare."
        ]) steps.append(element("li",text));
        teaching.append(steps);
        note(games,"Joc fizic pentru înțelegere: «Mai vine un băț». Un elev pornește de la 9 sau de la 19. Altul adaugă bățul și explică de ce leagă mănunchiul și îl mută în Z.");
      }
      const practicePanel = heritage.find(node=>node.firstElementChild?.textContent==="Exersare, recapitulare și evaluare");
      const pronouns = content.querySelector("[data-pronoun-games]");
      if (pronouns) games.append(pronouns);
      const destination = link => link.getAttribute("href") || link.dataset.ap || "";
      const links = practicePanel?.querySelectorAll("a[href],a[data-ap]") || [];
      for (const link of links) {
        const kind = new URL(destination(link),location.href).searchParams.get("etapa");
        (kind==="recapitulare"?review:kind==="evaluare"?assessment:games).append(link);
      }
      practicePanel?.remove();
      for (const node of heritage.filter(el=>el.classList.contains("lp-actions"))) {
        for (const link of Array.from(node.querySelectorAll("a"))) {
          const url = destination(link);
          if (/fise-zilnice\.html/.test(url)) worksheet.append(link);
          else if (/mod=jocuri/.test(url)) {
            if (!Array.from(games.querySelectorAll("a")).some(item=>/mod=jocuri/.test(destination(item)))) games.append(link);
            else link.remove();
          }
        }
      }
      if (!games.querySelector("a") && params.get("clasa") && params.get("materie")) {
        const link=element("a","Vezi jocurile asociate lecției");
        const query=new URLSearchParams({mod:"jocuri",clasa:params.get("clasa"),materie:params.get("materie"),lectie:lesson});
        link.href="?"+query+"#learningPath";
        games.append(link);
      }
      if (teaching.children.length===1) note(teaching,"Tehnica personală nu este încă documentată.");
      for (const node of [worksheet,review,assessment]) {
        if (node.children.length===1) note(node,"Materialul dedicat nu este încă adăugat.");
      }
      for (const node of [games,worksheet,review,assessment]) {
        const actions=element("div");actions.className="lp-actions";
        for (const link of Array.from(node.children).filter(el=>el.tagName==="A"))actions.append(link);
        if(actions.children.length)node.append(actions);
      }
      content.prepend(...groups);
    }
    function addActivities() {
      showWorkshop();
      showPronounGames();
      organizeLesson();
    }
    addActivities();
    new MutationObserver(addActivities).observe(main, {childList:true,subtree:true});
  });
})();
