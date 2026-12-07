(() => {
  const clean = text => String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const math = "Matematică";
  const romanian = "Română";
  const atelier = "Joc în Atelier";
  const game = "Joc extern";
  const resource = "Resursă externă";
  const rows = [
    ["Broscuța pe axă","CP I",math,"Numerație și vecinii numerelor",atelier,"aplicatii/broscuta-pe-axa.html","Aruncă zarul, urmărește salturile și răspunde la întrebări despre numere. Alege axa 0–10, 0–20 sau 0–31.",["formarea numer","numere pana la 31","numere naturale 0 100","compararea","vecinii"],{CP:"Numărăm și comparăm (0–10)",I:"Vecinii numerelor"}],
    ["Toboganul silabelor","CP I",romanian,"Silabe și citire",atelier,"aplicatii/toboganul-silabelor.html","Exersează recunoașterea silabelor cu imagini.",["silab"],{CP:"Silabe",I:"Silabe"}],
    ["Detectivii adjectivului","III IV",romanian,"Adjectivul",atelier,"aplicatii/detectivii-adjectivului.html","Găsește adjectivele și observă ce cuvinte însoțesc.",["adjectiv"],{III:"Adjectivul",IV:"Adjectivul"}],
    ["Detectivii substantivului","III IV",romanian,"Substantivul",atelier,"aplicatii/detectivii-substantivului.html","Identifică substantivele prin exerciții interactive.",["substantiv"],{III:"Substantivul",IV:"Substantivul"}],
    ["Balanța numerelor","I II III",math,"Numărul necunoscut",atelier,"aplicatii/balanta-numerelor.html","Află numărul care lipsește ca balanța să stea dreaptă. Numere până la 20, 100 sau 1000. Joc al Atelierului, în română.",["termenului necunoscut","numarului necunoscut","numarul necunoscut","balant"]],
    ["Măsoară planta","II III",math,"Unități de măsură pentru lungime",game,"https://ictgames.com/mobilePage/beanMeasuring/index.html","Măsoară cu rigla înălțimea plantei pe măsură ce crește. ICT Games, în engleză.",["masura pentru lungime","masurarea lungim","unitati de masura"]],
    ["Măsoară fularul","I II",math,"Măsurarea lungimii în centimetri",game,"https://ictgames.com/mobilePage/kittenKnittin/index.html","Mută rigla lângă fular și citește lungimea în centimetri. ICT Games, în engleză.",["masurari","masurarea lungim","masura pentru lungime","unitati de masura"]],
    ["Fracțiile la focul de tabără","II III IV",math,"Reprezentarea fracțiilor",game,"https://ictgames.com/mobilePage/firepitFractions/index.html","Exersează fracțiile cu reprezentări vizuale. ICT Games, în engleză.",["fracti"]],
    ["Cercuri fracționare","II III IV",math,"Modelarea fracțiilor",resource,"https://polypad.amplify.com/p#fraction-circles","Manipulează porțiuni de cerc și compară-le cu întregul pe tabla interactivă.",["fracti"]],
    ["Piese virtuale pentru fracții","II III",math,"Jumătăți și sferturi",resource,"https://polypad.amplify.com/p?sso=1#number-tiles","Piese pentru activități la tablă. Folosește întreguri de aceeași mărime.",["fracti","jumatat","sfert"]],
    ["Rotunjirea numerelor","III IV",math,"Rotunjirea numerelor",game,"https://www.topmarks.co.uk/maths-games/rocket-rounding","Alege rotunjirea la zeci sau sute, cu axă vizibilă sau fără. Topmarks, în engleză.",["rotunj"]],
    ["Axa de simetrie","III IV",math,"Simetrie",game,"https://learningapps.org/17450679","Activitate LearningApps de Daniela Covor, în limba română.",["simetri"]],
    ["Oglindirea figurilor","II III IV",math,"Simetrie",resource,"https://toytheater.com/mirror/","Explorează simetria prin oglindirea unui desen.",["simetri"]],
    ["Măsurare în centimetri","I II III",math,"Unități de măsură pentru lungime",game,"https://www.topmarks.co.uk/maths-games/measuring-in-cm","Exersează citirea gradațiilor unei rigle. Topmarks, în engleză.",["masurari","masurarea lungim","masura pentru lungime"]],
    ["Ceasul interactiv","I II III IV",math,"Unități de măsură pentru timp",resource,"https://ictgames.com/mobilePage/clock/index.html","Arată ore și minute pe ceasul cu ace.",["masura pentru timp","masurarea timp","ceas"]],
    ["Capacitatea vaselor","II III IV",math,"Unități de măsură pentru capacitate",game,"https://ictgames.com/mobilePage/capacity/index.html","Explorează citirea volumului pe recipiente gradate. ICT Games, în engleză.",["capacitat"]],
    ["Corpurile geometrice 3D","II III IV",math,"Corpuri geometrice",resource,"https://polypad.amplify.com/p#solids","Modele virtuale de corpuri geometrice pentru tablă.",["corpuri geom"]],
    ["Dragonul numerelor","CP I II",math,"Compararea și ordonarea",game,"https://www.topmarks.co.uk/ordering-and-sequencing/chinese-dragon-ordering","Ordonează numere sau completează șiruri. Alege un interval potrivit clasei.",["compararea si ordonarea","compararea cantitatilor","siruri"]],
    ["Numere până la 1 000 000","IV",math,"Numere naturale până la 1 000 000",game,"https://wordwall.net/resource/22384647/numerele-naturale-0-1000000","Activitate Wordwall în română pentru numere până la un milion.",["1 000 000","un milion"]],
    ["Colecția InfinitEdu","CP I II III IV",romanian,"Literație și înțelegerea textului",resource,"https://infinit-edu.ro/proiecte/resurse-alfabetar/","Colecție de resurse de literație, organizată după clasă.",["literatie","intelegerea text","citire"]],
    ["Labirintul numărării","CP I",math,"Numărare și șiruri",game,"https://www.digipuzzle.net/minigames/mathmaze/mathmaze_count.htm?language=english&linkback=../../education/math-count/index.htm","Avansează în labirint urmărind numerele în ordine. Digipuzzle.",["formarea numer","numere pana la 31","siruri"]],
    ["Galeria de adunări","I II",math,"Adunarea numerelor",game,"https://www.digipuzzle.net/minigames/shootinggallery/shootinggallery_additions.htm?language=english&linkback=../../education/index.htm","Alege ținta care corespunde rezultatului adunării. Digipuzzle.",["adunare","adunari"]],
    ["Construcții din cuburi","II III IV",math,"Corpuri geometrice",game,"https://www.digipuzzle.net/minigames/build/build_patterns.htm?language=english&linkback=../../education/index.htm","Construiește un model după un aranjament de cuburi. Digipuzzle.",["corpuri geom"]],
    ["Desen pas cu pas","II III IV","Arte vizuale și abilități practice","Schiță și desen de observație",resource,"https://www.easydrawingtips.com/","Tutoriale ilustrate în engleză pentru demonstrații de desen.",["desen","schita"]],
    ["Urmărim urșii bruni","II III IV","Științe","Viețuitoare și habitat",resource,"https://explore.org/livecams/brown-bears/brown-bear-salmon-cam-brooks-falls","Cameră din natură, utilă pentru observarea comportamentului urșilor. Animalele apar în funcție de sezon.",["habitat","mamif","animale","vietuitoare"]],
    ["Experimente la îndemână","I II III IV","Științe","Atelier STEAM și experimente",resource,"https://www.weareteachers.com/stem-experiments-office-supplies/","Idei de experimente cu materiale de clasă, în engleză.",["experiment","steam"]],
    ["Educație prin șah pentru profesori","CP I II III IV","Șah","Materiale pentru cadre didactice",resource,"https://www.edusah.ro/resurse-cadre-didactice/","Resurse pentru predarea șahului din proiectul Educație prin șah.",["tabla si piesele","mutarile pieselor","sah"]]
  ];
  window.atelierGameText = clean;
  window.atelierDriveGames = rows.map(([title,grades,subject,topic,type,url,description,lessons,sheets]) =>
    ({title,grades:grades.split(" "),subject,topic,type,url,description,lessons,sheets}));
  window.atelierGamesForLesson = (grade, subject, title) =>
    window.atelierDriveGames.filter(row => row.grades.includes(grade) && row.subject === subject &&
      row.lessons.some(lesson => clean(title).includes(lesson)));
})();
