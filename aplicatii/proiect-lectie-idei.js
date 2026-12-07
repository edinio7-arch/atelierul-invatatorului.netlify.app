(() => {
  const clean = text => String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const examples = {
    sunet: {
      idea:["Un sunet poate fi reprezentat printr-o literă. Cu literele învățate scriem și citim silabe."],
      question:["Cum îi arătăm cuiva, prin scris, sunetul pe care îl auzim?"],
      objectives:["Identifică poziția sunetului în cel puțin patru dintre cele cinci cuvinte rostite.","Citește corect cel puțin trei din patru silabe alcătuite din literele învățate."],
      teacher:["Rostește trei cuvinte rar și ascunde varianta scrisă. Cere elevilor să spună unde aud sunetul."],
      students:["Ascultă cuvântul și așază jetonul pe banda «început / mijloc / sfârșit»."],
      support:["Oferă imagini și o bandă cu trei căsuțe copiilor care au nevoie de sprijin. Pentru extindere, cere un cuvânt nou și justificarea alegerii."],
      evaluation:["Spune cinci cuvinte. Elevul marchează poziția sunetului, apoi explică o alegere."],
      resources:["Folosește jetoane ilustrate, cartonașe cu litere și banda pentru poziția sunetului."]
    },
    distribuire: {
      idea:["Când distribuim egal, fiecare grupă primește același număr de obiecte."],
      question:["Cum afli cât primește fiecare copil dacă împarți câte un obiect la fiecare rundă?"],
      objectives:["Distribuie în mod egal 12 obiecte la patru persoane și verifică prin numărare.","Reprezintă prin desen rundele și explică ce numără rezultatul împărțirii într-un exemplu nou."],
      teacher:["Oprește distribuirea după prima rundă. Întreabă câte obiecte ai dat și câte mai rămân."],
      students:["Împart jetoanele, verifică dacă toți au la fel și desenează rundele."],
      support:["Dă câte o farfurie pentru fiecare persoană. Pentru extindere, oferă alt total și cere o explicație fără obiecte."],
      evaluation:["Cere elevului să distribuie 15 jetoane la trei persoane, să noteze operația și să arate ce reprezintă câtul."],
      resources:["Folosește 12 jetoane, patru farfurii și jocul „Bomboanele Sofiei” din Atelier."]
    },
    grafica: {
      idea:["Segmentele egale fac vizibile părțile comparabile ale unei probleme."],
      question:["Cum arată un desen ce este egal și ce rămâne în plus?"],
      objectives:["Desenează două segmente care reprezintă corect totalul și diferența dintr-o problemă.","Găsește valoarea unui segment și verifică separat totalul și diferența."],
      teacher:["Cere elevilor să arate segmentul mai mic și să marcheze surplusul înainte de calcul."],
      students:["Construiesc segmentele cu bețișoare, le desenează și justifică operațiile."],
      support:["Propune un model cu porțiunile egale colorate la fel. Pentru extindere, lasă elevii să deseneze fără șablon."],
      evaluation:["Dă o problemă nouă și verifică desenul, aflarea valorii unui segment și proba."],
      resources:["Folosește bețișoare magnetice și planșa interactivă „Metoda grafică” din Atelier."]
    }
  };

  const generic = {
    purpose:["La finalul orei, elevii aplică procedeul exersat într-o sarcină nouă și explică o alegere."],
    idea:["O reprezentare sau un exemplu ne ajută să explicăm ce am observat și să folosim ideea într-o situație nouă."],
    question:["Cum îți poți verifica răspunsul înainte să îl explici colegului?","Unde ai putea folosi ce ai descoperit astăzi?"],
    objectives:["Rezolvă corect cel puțin trei din patru sarcini de același tip.","Aplică procedeul într-un exemplu nou și explică oral un pas."],
    methods:["Demonstrație cu un exemplu, exersare în perechi și aplicare individuală.","Conversație ghidată, lucru practic și feedback pe un criteriu observabil."],
    materials:["Pregătește un model pentru tablă, un set de cartonașe pentru fiecare pereche și un bilet de ieșire pentru fiecare copil."],
    teacher:["Arată un exemplu, oprește-te înainte de răspuns și cere elevilor să propună următorul pas."],
    students:["Rezolvă în perechi o sarcină, apoi explică individual un pas sau o alegere."],
    support:["Oferă un exemplu parțial rezolvat, imagini sau obiecte. Pentru extindere, păstrează obiectivul și schimbă contextul."],
    evaluation:["Colectează un răspuns individual la aceeași cerință, apoi notează cine lucrează singur și cine mai are nevoie de sprijin."],
    assessment:["Observă o sarcină de lucru și dă un bilet de ieșire individual. Compară răspunsurile cu criteriul formulat la obiectiv."],
    resources:["Pregătește o planșă pentru demonstrație și un joc care cere aceeași acțiune ca obiectivul, urmat de o fișă scurtă."],
    annexes:["Bilet de ieșire. Rezolvă un exemplu nou și explică ce ai făcut mai întâi.","Fișă de lucru independent, cu un exemplu rezolvat și două sarcini progresive."],
    other:["Citesc instrucțiunea de pe cartonaș, rezolvă sarcina de bază și verifică după model. Cei care termină pot alege sarcina de extindere."]
  };

  const phases = [
    [/captar|sensing/,{
      teacher:["Prezintă un obiect, o imagine sau o situație scurtă. Cere o predicție și reține două explicații diferite."],
      students:["Observă materialele, emit o predicție și spun ce indiciu au folosit."],
      methods:["Observație, problematizare și conversație scurtă."]
    }],
    [/reactualiz/,{
      teacher:["Reia o sarcină scurtă din lecția anterioară și întreabă ce regulă le-a fost de folos."],
      students:["Rezolvă un exemplu familiar și spun ce cunoștințe folosesc."]
    }],
    [/acting|exers|performan|aplicar/,{
      teacher:["Dă întâi o sarcină ghidată, apoi o variantă de joc cu un context nou. În ambele, cere elevilor aceeași acțiune din obiectiv."],
      students:["Exersează cu un model, apoi aplică procedeul fără model și explică răspunsul."],
      evaluation:["Observă o rundă de joc și verifică dacă elevul execută singur acțiunea vizată de obiectiv."]
    }],
    [/evaluar|verificar|bilet|feedback|reflec|transfer|embedding/,{
      teacher:["Propune o sarcină individuală scurtă și notează ce pas trebuie reluat la următoarea oră."],
      students:["Lucrează individual și arată într-un exemplu nou ce au învățat."],
      methods:["Bilet de ieșire și feedback pe baza criteriului de reușită."]
    }]
  ];

  window.atelierProjectIdeas = {
    fields:Object.keys(generic),
    suggest(key,{topic,discipline,stage,mode}={}) {
      const theme = clean(topic);
      const specific = /sunet|litera/.test(theme) && /\bi\b/.test(theme) ? examples.sunet
        : /impartir|distribuir/.test(theme) ? examples.distribuire
        : /grafica|figurativa/.test(theme) ? examples.grafica : {};
      const phase = phases.find(([pattern]) => pattern.test(clean(stage)))?.[1] || {};
      const modifiers = mode === "independent" && key === "students"
        ? ["Urmează pașii de pe cartonaș. Marchează locul unde ai nevoie de ajutor și verifică după exemplul afișat."] : [];
      const subjectSupport = key === "support" && /romana|literatura/.test(clean(discipline))
        ? ["Oferă citire în ecou sau imagini-suport. Pentru extindere, cere o justificare printr-un cuvânt sau un fragment."] : [];
      return [...new Set([...modifiers,...(specific[key] || []),...(phase[key] || []),...subjectSupport,...(generic[key] || [])])].slice(0,3);
    }
  };
})();
