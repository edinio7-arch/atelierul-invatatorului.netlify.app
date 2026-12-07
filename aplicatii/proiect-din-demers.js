const projectFromOutline = (() => {
  const clean = text => text.replace(/^[\s•–—-]+|[.!?\s]+$/gu,"");
  const normalize = text => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[șş]/gu,"s");
  const phases = [
    {match:/organiz|pregatesc material|salut/,classic:"Moment organizatoric",teach:"Moment organizatoric",weight:1},
    {match:/recapitul|reamint|reactualiz/,classic:"Reactualizarea achizițiilor",teach:"Sensing · Reactualizare",weight:2},
    {match:/captare|ghicitoare|pornim de la|incep cu|ascult|auditi/,classic:"Captarea atenției",teach:"Sensing · Conectare",weight:2},
    {match:/anunt.*(?:tema|obiectiv)/,classic:"Anunțarea temei",teach:"Ținta lecției",weight:1},
    {match:/evalu|verific|bilet de iesire|la final|la sfarsit|feedback/,classic:"Evaluare și feedback",teach:"Verificarea progresului",weight:2},
    {match:/transfer|reflect|acasa/,classic:"Transfer și reflecție",teach:"Embedding · Transfer și reflecție",weight:2},
    {match:/exers|aplic|rezolv|perechi|grupe|echipe|independent|creeaz|compun/,classic:"Aplicare și consolidare",teach:"Acting · Exersare și aplicare",weight:4},
    {match:/./,classic:"Dirijarea învățării",teach:"Integrating · Învățare ghidată",weight:4}
  ];
  const actions = [
    [/\b(?:bat\w*|marcheaz\w*|pastreaz\w*|percut\w*)\b.*?\bpuls\w*\b/,"Aplicare","marcheze","pulsul muzical","pe fragmentul audiat","minimum patru bătăi consecutive în tempo","Urmărește sincronizarea bătăilor cu pulsul fragmentului."],
    [/\b(?:reproduc\w*|imit\w*|repet\w*|execut\w*|bat\w*)\b.*?\b(?:ritm\w*|secvent\w*|model\w*)\b/,"Aplicare","reproducă","modelul ritmic","după demonstrația profesorului","toate bătăile în ordinea modelului","Compară bătăile elevului cu succesiunea din model."],
    [/(?:creez\w*|creea\w*|crea\w*|invent\w*|compun\w*).*?ritm|ritm.*?propriu/,"Creare","creeze","o secvență ritmică proprie","cu resursele din activitate","minimum patru bătăi","Numără bătăile din secvența creată de elev."],
    [/(?:calcul\w*|efectu\w*).*?(?:impart|inmult|adun|scad|exercit|operati)|(?:adun\w*|scad\w*|inmult\w*|impart\w*).*?(?:numere|termeni)/,"Aplicare","calculeze","rezultatul unei operații","pe baza exercițiului propus","un rezultat corect","Verifică rezultatul obținut individual."],
    [/rezolv\w*.*?problem/,"Aplicare","rezolve","o problemă","pe baza enunțului dat","o soluție corectă","Verifică soluția la problema propusă."],
    [/compar\w*/,"Analiză","compare","exemplele din activitate","pe baza exemplelor oferite","cel puțin o asemănare sau o diferență corectă","Verifică asemănarea sau diferența indicată."],
    [/(?:justific\w*|argument\w*)/,"Evaluare","justifice","răspunsul propriu","prin raportare la sarcină","cel puțin un argument relevant","Verifică legătura dintre argument și sarcină."],
    [/explic\w*/,"Înțelegere","explice","ideea discutată","cu ajutorul exemplului propus","cel puțin o legătură corectă între idee și exemplu","Verifică legătura pe care o face elevul."],
    [/(?:clasific\w*|sort\w*|grupeaz\w*)/,"Analiză","clasifice","elementele din sarcină","după criteriul activității","cel puțin două încadrări corecte","Verifică încadrările după criteriul ales."],
    [/cit\w*.*?(?:text|cuv|silab|propozit)/,"Aplicare","citească","fragmentul din activitate","cu textul la vedere","cel puțin un enunț sau un item fără omisiuni","Ascultă citirea și urmărește omisiunile."],
    [/\b(?:scri(?:e|u|em|eti|s)|noteaza|noteze|notam)\b/,"Aplicare","scrie","răspunsul la sarcină","pe baza cerinței propuse","cel puțin un răspuns pertinent","Verifică dacă răspunsul corespunde cerinței."],
    [/(?:desen\w*|reprezint\w*)/,"Aplicare","reprezinte","elementul cerut","prin desen","cel puțin un element esențial redat corect","Verifică elementele esențiale din desen."],
    [/(?:identific\w*|recunosc\w*|recunoast\w*|denum\w*|aleg\w*|indica\w*)/,"Înțelegere","identifice","elementul cerut","din exemplele oferite","cel puțin o alegere corectă","Verifică alegerea făcută de elev."],
    [/(?:creez\w*|creea\w*|crea\w*|invent\w*|compun\w*|constru\w*)/,"Creare","realizeze","produsul din sarcină","cu materialele disponibile","cel puțin o cerință îndeplinită corect","Verifică produsul pe baza cerințelor activității."]
  ];
  function readActivities(outline) {
    return outline.trim().split(/\n+/u).flatMap(line => {
      const text = line.replace(/^\s*(?:[-–•]\s*|\d+[.)]\s+)/u,"").trim();
      if (/\b(?:profesor|învățător|elevi|clasa(?: a)? (?:II|III|IV|2))\s*:/iu.test(text)) return [text];
      return text.split(/(?<=[.!?;])\s+(?=[\p{Lu}])/u);
    }).map(clean).filter(Boolean);
  }
  function roles(text) {
    const markers = /(?:^|\|\s*|[.!;]\s*)(profesor(?:ul)?|învățător(?:ul)?|elevi(?:i)?|clasa(?: a)? (?:II|III|IV|2))\s*:\s*/giu;
    const matches = [...text.matchAll(markers)];
    if (matches.length) {
      const result = {};
      matches.forEach((match,index) => {
        const name = normalize(match[1]);
        const key = name.startsWith("elev") ? "students" : name.startsWith("clasa") ? "other" : "teacher";
        const detail = clean(text.slice(match.index + match[0].length,matches[index + 1]?.index));
        if (detail) result[key] = [result[key],detail].filter(Boolean).join(". ");
      });
      return result;
    }
    const normalized = normalize(text);
    if (/^(?:elevii|copiii|ei)\b|\b(?:asculta|bat|reproduc|imita|creeaza|compun|rezolva|lucreaza|scriu|citesc|raspund|deseneaza|identifica|explica|compara|aleg|completeaza)\b/.test(normalized) &&
        !/^(?:eu |profesorul|invatatorul)|\b(?:le |ii )?(?:cer|propun|arat|dau|demonstrez|explic|modelez|verific|citesc eu|pun muzica)\b/.test(normalized)) {
      return {students:text};
    }
    return {teacher:text};
  }
  function activityName(phase,classic,name) {
    if (!name) return classic ? phase.classic : phase.teach;
    return classic || !phase.teach.includes(" · ") ? name : phase.teach.split(" · ")[0] + " · " + name;
  }
  function create(outline,format,duration,topic) {
    const classic = format === "clasic";
    const objectives = [];
    const objectiveByAction = new Map();
    const steps = readActivities(outline).map(activity => {
      const time = activity.match(/(?:^|\s|\()([1-9]\d{0,2})\s*(?:min\.?|minute)(?=\s|$|\)|[,;–-])/iu);
      const content = clean(activity.replace(/\(?\b[1-9]\d{0,2}\s*(?:minute|min\.?)\b\.?\)?\s*/iu,""));
      const heading = content.match(/^([^:|]{2,45}):\s*(.+)$/u);
      const hasHeading = heading && !/^(?:profesor|invatator|elev|clasa)/.test(normalize(heading[1]));
      const notes = hasHeading ? heading[2] : content;
      const participants = roles(notes);
      const phase = phases.find(item => item.match.test(normalize(content))) || phases.at(-1);
      const input = participants.students || notes;
      const step = {
        name:activityName(phase,classic,hasHeading ? heading[1].trim() : ""),
        ...participants,
        minutes:time?.[1] || "",
        mode:/independent|individual/i.test(input) ? "independent" : "direct",
        otherMode:participants.other ? (/independent|individual/i.test(participants.other) ? "independent" : "direct") : "",
        weight:phase.weight
      };
      const studentTask = participants.students || notes.match(/(?:le cer|le propun|îi invit) să (.+)$/iu)?.[1];
      const target = normalize(studentTask || (participants.teacher && /^\s*(?:profesor|învățător|eu |demonstrez|explic|arăt|modelez|prezint|verific|pun)\b/iu.test(notes) ? "" : notes));
      const matches = actions.filter(([pattern]) => pattern.test(target));
      const beats = (studentTask || notes).match(/(?<![\p{L}\d])(\d+|două|trei|patru|cinci|șase|șapte|opt|nouă|zece)\s+bătăi\b/iu)?.[0].toLowerCase();
      const selected = matches.some(([, ,verb]) => verb === "creeze")
        ? matches.filter(([, ,verb]) => verb !== "realizeze")
        : matches;
      const objectiveIds = [];
      const evidence = [];
      for (const [,level,verb,object,condition,criterion,check] of selected) {
        const grouping = step.mode === "independent" ? "în lucru individual" :
          /în perechi/iu.test(studentTask || "") ? "în perechi" : "";
        const context = [grouping,condition].filter(Boolean).join(", ");
        let threshold = criterion;
        if (beats && verb === "creeze") threshold = beats + " în secvență";
        if (beats && verb === "marcheze") threshold = "minimum " + beats + " consecutive în tempo";
        const sentence = `Să ${verb} ${object}, ${context}. Criteriu de reușită – ${threshold}. [Bloom – ${level}]`;
        const key = verb + " " + object;
        if (!objectiveByAction.has(key)) {
          objectiveByAction.set(key,objectives.push(sentence) - 1);
        }
        const index = objectiveByAction.get(key);
        objectiveIds.push("O" + (index + 1));
        evidence.push(check);
      }
      if (participants.students && !participants.teacher) {
        step.teacher = objectiveIds.length ? "Prezintă sarcina și criteriul de reușită. Observă răspunsurile elevilor." : "Prezintă sarcina și oferă sprijin la nevoie.";
      }
      step.objectives = objectiveIds.join(", ");
      step.evaluation = evidence.join(" ");
      if (!classic && objectiveIds.length) step.support = "Pentru elevii care au nevoie de sprijin, oferă un exemplu și repetă instrucțiunea pe pași. Păstrează criteriul de la evaluare.";
      return step;
    }).filter(step => step.teacher || step.students || step.other);
    const unallocated = steps.filter(step => !step.minutes);
    const remaining = Number(duration) - steps.reduce((total,step) => total + Number(step.minutes || 0),0);
    if (remaining >= unallocated.length && unallocated.length) {
      const weight = unallocated.reduce((total,step) => total + step.weight,0);
      const extra = remaining - unallocated.length;
      let assigned = 0;
      unallocated.forEach((step,index) => {
        const quota = index === unallocated.length - 1 ? extra - assigned : Math.floor(extra * step.weight / weight);
        step.minutes = String(1 + quota);
        assigned += quota;
      });
    }
    steps.forEach(step => delete step.weight);
    const details = {};
    if (topic) {
      if (classic) details.purpose = "Dezvoltarea competențelor vizate prin activitățile propuse pentru tema „" + topic + "”.";
      else {
        details.idea = "Aplicarea celor învățate despre „" + topic + "” în sarcinile lecției.";
        details.question = "Cum folosim ce am învățat despre tema „" + topic + "” în activitățile de azi?";
      }
    }
    return {steps,objectives,details};
  }
  return {create};
})();
