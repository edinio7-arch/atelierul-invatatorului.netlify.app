(() => {
  const clean = text => String(text).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const lessons = [
    {
      id:"sunetul-i", grade:"CP", subject:"Română", title:"Sunetul „i” și literele I, i",
      formation:"Identifică sunetul „i” în cuvinte rostite și recunoaște literele I și i de tipar.",
      development:"Construiește și citește silabe și cuvinte folosind a, m și i.",
      observe:"La final, ascultă fiecare elev citind patru silabe sau cuvinte. Reține pragul din plan: cel puțin trei răspunsuri corecte din patru.",
      source:"Adaptare după planul de lecție pentru clasă simultană (CP și a III-a), de Eduard Plăvițu.",
      steps:[
        ["Cu învățătorul", "Rostește rar „iepure” și „inel”. Copiii repetă, bat din palme silabele și caută poziția sunetului. Arată I și i de tipar și modelează trasarea lor."],
        ["Lucru independent", "Când lucrezi cu clasa a III-a, copiii de la pregătitoare folosesc cartonașele de lucru simultan. Le dai două sarcini: să marcheze poziția sunetului în cuvinte reprezentate prin imagini și să încercuiască și să traseze I și i."],
        ["Cu învățătorul", "Reveniți la poziția sunetului, apoi folosiți Trenul silabelor. Copiii mută vagoanele cu A, M și I ca să formeze și să citească silabe și cuvinte."],
        ["Bilet de ieșire „Citește-mi!”", "Ascultă pe rând fiecare copil citind mi, ma, Mia și mama. Cere-i apoi să numească un obiect din clasă în al cărui nume se aude „i”."]
      ],
      practice:[
        ["Unde se aude „i” în cuvântul pe care îl auzi?",[],"La început","La mijloc","La sfârșit","Ascultă din nou. „I” este primul sunet.","inel"],
        ["Unde se aude „i” în cuvântul pe care îl auzi?",[],"La mijloc","La început","La sfârșit","Ascultă prima silabă. Înainte de „i” se aude „b”.","bilet"],
        ["Unde se aude „i” în cuvântul pe care îl auzi?",[],"La sfârșit","La mijloc","La început","Spune cuvântul rar. Ultimul sunet este „i”.","taxi"],
        ["Alege perechea cu litera mare și litera mică pentru sunetul „i”.",[],"I, i","M, m","A, a","Litera i mică de tipar are un punct deasupra."]
      ],
      transfer:[
        ["Ascultă silaba, apoi alege cum se scrie.",[],"mi","ma","am","Se aude întâi „m”, apoi „i”.","mi"],
        ["Alege literele și așază-le în ordinea în care auzi silaba.",[],"i + m","m + i","i + a","Spune rar „im”. Întâi se aude „i”, apoi „m”.","im"],
        ["Alege cuvântul pe care îl auzi și citește-l cu voce tare.",[],"Mia","mama","Mimi","Citește pe rând: M, i, a.","Mia"],
        ["Ce silabă completează „ma” pentru a obține „mama”?",["ma + □"],"ma","mi","am","În „mama” se repetă silaba „ma”."]
      ]
    },
    {
      id:"numarul-3", grade:"CP", subject:"Matematică", title:"Formarea numărului 3",
      formation:"Alcătuiește o mulțime de trei obiecte și o asociază cu cifra 3.",
      development:"Recunoaște trei obiecte în așezări diferite și completează o mulțime până la trei.",
      observe:"Mută magneții, apoi cere copilului să numere din nou și să explice dacă s-a schimbat numărul.",
      source:"Scenariul cu magneți și jocul „Numerele 1, 2, 3” din dosarul clasei pregătitoare.",
      practice:[
        ["Câte obiecte vezi?",["● ● ●"],"3","2","4","Atinge fiecare obiect o singură dată. Ultimul număr spus îți arată câte sunt."],
        ["Care grup are trei obiecte?",[],"● ● ●","● ●","● ● ● ●","Numără obiectele fiecărui grup."]
      ],
      transfer:[
        ["Câte obiecte mai adaugi ca să ai trei?",["● ●"],"1","2","3","Pornește de la două și numără până la trei."],
        ["Se mută unul dintre obiecte în rândul de jos. Câte sunt acum?",["● ●","●"],"3","2","4","Numără obiectele din ambele rânduri."]
      ]
    },
    {
      id:"formam-zece", grade:"I", subject:"Matematică", title:"Adunarea cu trecere peste ordin (0–20)",
      formation:"Descompune al doilea termen ca să completeze zecea.",
      development:"Aplică aceeași strategie la un calcul nou și spune ce parte din al doilea termen a rămas.",
      observe:"Elevul arată întâi ce mută și de ce, apoi notează calculul.",
      source:"Demonstrația „Facem mai întâi zece” și fișele de adunare 0–20 din dosarul clasei I.",
      practice:[
        ["7 + 6. Câte dintre cele 6 unități pui lângă 7 ca să faci 10?",["● ● ● ● ●","● ● □ □ □"],"3","2","4","Numără locurile goale din cadrul de zece."],
        ["8 + 5. Cum desfaci 5 ca să completezi mai întâi zecea?",["8 + □ = 10"],"2 + 3","1 + 4","4 + 1","De la 8 la 10 mai lipsesc două unități."]
      ],
      transfer:[
        ["9 + 7. Cu o unitate ai completat zecea. Cum continui?",[],"10 + 6","10 + 7","10 + 8","Ai folosit una dintre cele șapte unități."],
        ["6 + 8. După ce completezi zecea, câte unități rămân?",[],"4","2","8","Din al doilea termen pui patru lângă șase."]
      ]
    },
    {
      id:"buchete", grade:"II", subject:"Matematică", title:"Introducerea înmulțirii",
      formation:"Reprezintă grupe egale și scrie adunarea repetată și înmulțirea potrivită.",
      development:"Deosebește numărul de grupe de numărul de obiecte din fiecare grupă și explică factorii.",
      observe:"Cere elevului să arate ce reprezintă fiecare factor în desen sau în scenă.",
      source:"Povestea „Ziua Sofiei” și materialul de didactica matematicii despre predarea înmulțirii.",
      practice:[
        ["Trei invitați aduc câte patru flori. Ce înmulțire descrie scena?",["● ● ● ●","● ● ● ●","● ● ● ●"],"3 × 4","4 × 3","3 + 4","Citește desenul: de trei ori câte patru."],
        ["Cum scrii „de patru ori câte doi” ca adunare?",[],"2 + 2 + 2 + 2","4 + 4","2 + 4","Numărul doi se repetă de patru ori."]
      ],
      transfer:[
        ["Patru copii primesc câte trei creioane. Ce înseamnă 4 în 4 × 3?",[],"Numărul copiilor","Creioanele unui copil","Totalul creioanelor","Patru arată câte grupe de creioane sunt."],
        ["Două echipe au câte cinci jetoane. Ce desen descrie situația?",[],"Două grupe de câte 5","Cinci grupe de câte 2","O grupă de 2 și una de 5","O echipă înseamnă o grupă. Sunt două echipe."]
      ]
    },
    {
      id:"distribuire", grade:"II", subject:"Matematică", title:"Împărțirea prin distribuire",
      formation:"Distribuie o cantitate în părți egale, câte un obiect fiecărui copil la fiecare rundă.",
      development:"Transferă procedeul la alte cantități și explică ce reprezintă câtul.",
      observe:"Cere să arate o rundă, să spună ce a scăzut din total și ce numără rezultatul împărțirii.",
      source:"Jocul de rol „Bomboanele Sofiei”, cu desen la tablă și scădere repetată.",
      practice:[
        ["Sofia împarte 12 bomboane la 4 copii. Câte bomboane dă într-o rundă?",["Copilul 1","Copilul 2","Copilul 3","Copilul 4"],"4","1","12","Fiecare dintre cei patru copii primește câte o bomboană."],
        ["După prima rundă, câte dintre cele 12 bomboane rămân?",[],"8","4","9","Scade din 12 câte o bomboană pentru fiecare dintre cei patru copii."]
      ],
      transfer:[
        ["Împarți 15 jetoane în mod egal la 3 copii. Câte primește fiecare?",[],"5","3","12","O rundă folosește trei jetoane. Numără rundele până când se termină jetoanele."],
        ["În 18 : 6 = 3, 18 creioane se împart la 6 copii. Ce arată 3?",[],"Creioanele primite de fiecare","Numărul copiilor","Totalul creioanelor","Câtul arată câte creioane primește fiecare copil."]
      ]
    }
  ];
  window.atelierObjectiveLessons = Object.fromEntries(lessons.map(lesson => [lesson.id,lesson]));
  window.atelierMatchObjective = (grade,subject,title) => lessons.find(lesson =>
    lesson.grade === grade && lesson.subject === subject && clean(lesson.title) === clean(title));
})();
