'use strict';

const lessons = [
  {
    id: 'masurare', title: 'Cum măsurăm o bancă?', keywords: 'lungime arie ruletă riglă masă volum scală timp balanță',
    question: 'Două echipe măsoară aceeași bancă cu palma. Cum se poate să obțină numere diferite?',
    materials: 'Riglă, ruletă, hârtie cu pătrățele, două obiecte și o balanță de clasă.',
    experiment: 'Două perechi măsoară aceeași latură, întâi cu palma, apoi cu ruleta pornită de la zero. Puneți foaia cu pătrățele pe masă. Numărați pătrățelele dintr-un dreptunghi și comparați ce măsoară conturul cu ceea ce măsoară pătrățelele din interior.',
    task: ['Arată obiectul mai lung și spune cum ai aflat.', 'Măsoară cu palma două obiecte și compară.', 'Notează lungimea unui obiect în centimetri, cu unitatea.', 'Confruntă două măsurători ale aceleiași laturi și explică o diferență.', 'Desenează două dreptunghiuri cu aceeași arie în pătrățele și contururi diferite.'],
    idea: 'Pentru a compara măsurători folosim aceeași unitate. Lungimea unei laturi și aria unei suprafețe răspund la întrebări diferite.',
    transfer: 'La croitorie și la construcții, două persoane care folosesc aceeași unitate pot lucra după aceeași măsurătoare.',
    exit: ['Cu ce ai măsura un creion?', 'Cum alegi obiectul mai lung?', 'De ce începem măsurarea la zero?', 'De ce scriem cm lângă număr?', 'Ce ai măsura când vrei să acoperi toată banca cu hârtie?'],
  },
  {
    id: 'miscare', title: 'Când se mișcă pasagerul?', keywords: 'mișcare repaus corp de referință traiectorie distanță viteză timp accelerație inerție',
    image: 'traiectoria',
    question: 'Un pasager stă pe scaun în autobuzul care merge. Față de ce se mișcă?',
    materials: 'Mașinuță, figurină, bandă de hârtie, riglă și cronometru.',
    experiment: 'Așezați figurina în mașinuță. Trasați un drum drept și unul curbat. Observați figurina față de scaun și față de un semn fix pe masă. La final, opriți mașinuța și urmăriți ce se întâmplă cu o figurină ușoară, nefixată.',
    task: ['Mută mașinuța și arată reperul care rămâne pe loc.', 'Urmărește cu degetul traseul drept și traseul curbat.', 'Compară lungimile traseelor cu o sfoară.', 'Cronometrează de două ori același drum și compară timpii.', 'Compară două deplasări pe aceeași distanță și explică care a fost mai rapidă.'],
    idea: 'Mișcarea se descrie față de un reper. Drumul parcurs se poate măsura chiar dacă este curbat.',
    transfer: 'Când autobuzul frânează, corpul tinde să-și continue mișcarea. Centura contribuie la oprirea lui împreună cu scaunul.',
    exit: ['Ce se schimbă față de semnul de pe masă?', 'Desenează un drum curbat.', 'Cum compari două drumuri curbe?', 'Față de ce reper stă pasagerul pe loc?', 'Cum compari viteza pe două trasee de aceeași lungime?'],
  },
  {
    id: 'rampa', title: 'Ce încetinește mașinuța?', keywords: 'frecare forță gravitație greutate rampă plan înclinat energie cinetică potențială',
    question: 'Pe care suprafață va merge mai departe aceeași mașinuță, pe carton sau pe material textil?',
    materials: 'Mașinuță, rampă joasă din carton, material textil și bandă de măsurare.',
    experiment: 'Eliberați mașinuța din același punct al rampei, fără s-o împingeți. Schimbați doar suprafața de după rampă. Marcați unde se oprește în fiecare probă și repetați.',
    task: ['Arată unde s-a oprit mai departe.', 'Alege suprafața pe care a mers mai mult și spune ce ai observat.', 'Marchează locurile de oprire și compară distanțele.', 'Notează câte trei măsurători într-un tabel.', 'Proiectează o probă separată în care schimbi înălțimea și păstrezi suprafața.'],
    idea: 'La coborâre, mașinuța poate câștiga viteză. Distanța de oprire depinde și de suprafața pe care se deplasează.',
    transfer: 'Talpa pantofului și suprafața pe care călcăm influențează cât de ușor alunecăm.',
    exit: ['Unde a ajuns mai departe?', 'Pe ce suprafață s-a oprit mai repede?', 'De ce pornim din același loc?', 'Ce am schimbat în probă?', 'Cum verifici efectul înălțimii fără să îl confunzi cu efectul suprafeței?'],
  },
  {
    id: 'echilibru', title: 'Unde punem sprijinul?', keywords: 'forță elastică reacțiune normală rezultantă echilibru pârghie scripete lucru mecanic putere',
    question: 'Putem echilibra două greutăți diferite mutând doar una dintre ele?',
    materials: 'Riglă rigidă, suport jos și stabil, piese mari identice ori cuburi de lemn.',
    experiment: 'Așezați rigla pe suport. Puneți un cub pe o parte și două cuburi suprapuse pe cealaltă. Schimbați distanța unui singur grup față de sprijin și arătați locul unde rigla rămâne aproximativ orizontală.',
    task: ['Arată partea care coboară.', 'Mută un cub și încearcă să aduci rigla la orizontală.', 'Marchează două poziții încercate.', 'Compară distanțele celor două grupuri față de sprijin.', 'Explică de ce un grup mai ușor poate echilibra unul mai greu dacă este mai departe de sprijin.'],
    idea: 'Efectul unei forțe asupra rotirii depinde și de distanța până la sprijin.',
    transfer: 'Încearcă să deschizi încet o ușă apăsând lângă mâner, apoi mai aproape de balamale.',
    exit: ['Arată locul de sprijin.', 'Cum știi că rigla s-a echilibrat?', 'Ce ai schimbat ca să ajungi la echilibru?', 'De ce contează locul cubului?', 'Unde ai pune grupul mai ușor și de ce?'],
  },
  {
    id: 'gheata', title: 'Unde se topește mai repede gheața?', keywords: 'topire solidificare apă gheață temperatură echilibru termic măsurare',
    image: 'topire',
    question: 'Două cuburi de gheață identice, unul în apă la temperatura camerei și unul pe o farfurie. Care se topește mai repede?',
    materials: 'Două cuburi de gheață asemănătoare, un bol cu apă la temperatura camerei, o farfurie și un cronometru.',
    experiment: 'Porniți ambele probe în același timp. Desenați sau notați cum arată cuburile după fiecare minut. Comparați când nu mai vedeți gheață în fiecare probă.',
    task: ['Desenează gheața înainte și după probă.', 'Pune în ordine gheață, gheață cu apă, apă.', 'Numără minutele și compară.', 'Construiește un tabel cu observații la intervale egale.', 'Explică ce trebuie păstrat la fel dacă repetăm proba cu alte cuburi.'],
    idea: 'Prin topire, gheața devine apă lichidă. Când apa îngheață, revine în stare solidă.',
    transfer: 'Un cub de gheață răcește o băutură în timp ce se topește.',
    exit: ['Ce a rămas în farfurie?', 'Cum numim trecerea din gheață în apă?', 'Care probă a terminat prima?', 'Ce ai notat ca să poți compara?', 'De ce contează să pornești cu cuburi de aceeași mărime?'],
  },
  {
    id: 'picaturi', title: 'De unde vin picăturile?', keywords: 'evaporare condensare căldură conducție convecție radiație',
    question: 'Un pahar rece se umezește pe dinafară. De unde vine apa?',
    materials: 'Două pahare transparente, apă la temperatura camerei, apă cu gheață, șervețele.',
    experiment: 'Ștergeți exteriorul paharelor. Puneți apă cu gheață într-unul și apă la temperatura camerei în celălalt, fără să udați exteriorul. Așteptați câteva minute și observați unde apar picături.',
    task: ['Arată paharul pe care vezi picături.', 'Desenează picăturile unde le-ai văzut.', 'Verifică dacă exteriorul era uscat la început.', 'Descrie o diferență între probe și ce ai păstrat identic.', 'Folosește observațiile ca să explici de unde provin picăturile.'],
    idea: 'Vaporii din aer pot deveni picături de apă când ajung lângă o suprafață rece. Fenomenul se numește condensare.',
    transfer: 'Folosește aceeași explicație când discuți despre oglinda aburită sau despre rouă.',
    exit: ['Unde ai văzut picături?', 'Care pahar avea gheață?', 'Ce am comparat?', 'De ce contează să ștergem paharele înainte?', 'Cum testezi dacă umezeala vine din aer?'],
  },
  {
    id: 'umbre', title: 'Putem mări umbra fără să mărim obiectul?', keywords: 'lumină surse propagare umbră penumbră transparent translucid opac reflexie refracție lentile dispersie',
    image: 'umbre',
    question: 'Ce se schimbă pe perete dacă apropiem silueta de lanternă?',
    materials: 'Lanternă, ecran din hârtie albă, siluetă din carton, folie transparentă și hârtie de calc.',
    experiment: 'Păstrați lanterna și ecranul în aceleași locuri. Mutați silueta în două poziții și marcați conturul umbrei. Comparați apoi ce vedeți prin folie, hârtie de calc și carton.',
    task: ['Potrivește silueta cu umbra ei.', 'Arată unde a fost umbra mai mare.', 'Sortează cele trei materiale după cât de clar vezi prin ele.', 'Măsoară înălțimea umbrei la două distanțe.', 'Schimbă numai distanța dintre sursă și obiect, apoi explică ce s-a observat.'],
    idea: 'Cartonul blochează lumina directă. Dimensiunea umbrei depinde de poziția sursei, a obiectului și a ecranului.',
    transfer: 'Folosește ce ai observat ca să faci două personaje de mărimi diferite într-un teatru de umbre.',
    exit: ['Ce material ascunde silueta?', 'Cum obții o umbră mai mare?', 'Ce vezi prin hârtia de calc?', 'Ce am ținut nemișcat?', 'Cum testezi efectul distanței fără să schimbi alte condiții?'],
  },
  {
    id: 'culori', title: 'De ce pare îndoit paiul în apă?', keywords: 'refracție reflexie lumină lentile lupă prismă dispersie',
    question: 'Un pai drept pare îndoit într-un pahar. Ce crezi că vei vedea când îl scoatem?',
    materials: 'Pahar transparent, apă și un pai drept. O lupă pentru comparație, dacă este disponibilă.',
    experiment: 'Priviți paiul din lateral în paharul gol. Turnați apă și priviți-l din același loc. Scoateți-l și comparați ce vedeți. Schimbați apoi locul din care priviți paharul.',
    task: ['Spune dacă paiul scos din apă este drept.', 'Desenează cum arată paiul cu și fără apă.', 'Compară ce vezi din lateral cu ce vezi de deasupra.', 'Descrie o schimbare a imaginii în funcție de locul din care privești.', 'Explică de ce un pai care a rămas drept poate să arate diferit prin apă.'],
    idea: 'Lumina își poate schimba direcția când trece oblic între apă și aer. De aceea partea scufundată a paiului poate părea deplasată.',
    transfer: 'Observă o monedă aflată sub apă. Se vede din același loc ca atunci când vasul este gol?',
    exit: ['Era paiul îndoit după ce l-ai scos?', 'Când părea frânt paiul?', 'Contează de unde privești?', 'Ce ai schimbat în a doua probă?', 'În ce loc își poate schimba direcția lumina?'],
  },
  {
    id: 'balon', title: 'În ce direcție pornește balonul?', keywords: 'acțiune reacțiune forță aer propulsie mișcare energie',
    question: 'Dacă aerul iese spre stânga, în ce direcție crezi că se mișcă balonul?',
    materials: 'Balon umflat pentru demonstrație, bandă adezivă, pai și sfoară întinsă între două suporturi stabile.',
    experiment: 'Profesorul trece paiul pe sfoară și prinde balonul de pai cu bandă adezivă. Elevii indică direcția în care cred că va porni. Profesorul eliberează aerul. Repetați cu deschiderea balonului orientată invers.',
    task: ['Arată cu mâna direcția balonului.', 'Desenează o săgeată pentru aer și una pentru balon.', 'Compară cele două încercări.', 'Explică ce se schimbă atunci când întorci balonul.', 'Desenează cele două forțe și numește corpul asupra căruia acționează fiecare.'],
    idea: 'Balonul împinge aerul într-un sens. Aerul împinge balonul în sensul opus.',
    transfer: 'Gândește-te la un înotător care împinge apa înapoi cu mâinile. În ce direcție se deplasează?',
    exit: ['În ce sens s-a mișcat balonul?', 'Arată direcția aerului.', 'Ce se schimbă dacă întorci balonul?', 'Ce anume împinge balonul înainte?', 'De ce nu se anulează cele două forțe dintre balon și aer?'],
  },
  {
    id: 'magneti', title: 'Ce atrage magnetul?', keywords: 'magneți magnetism fier materiale poli atracție respingere câmp busolă electromagnet',
    image: 'magneti',
    question: 'Magnetul va atrage orice obiect care pare metalic?',
    materials: 'Magneți școlari mari, piesă de fier sau oțel obișnuit, lingură de lemn, folie de aluminiu și piese din plastic.',
    experiment: 'Copiii își spun predicțiile. Apropiați același magnet, pe rând, de fiecare material. La final, comparați ce se întâmplă când apropiați doi magneți marcați cu poli identici și apoi cu poli diferiți.',
    task: ['Grupează după probă obiectele care au fost atrase.', 'Desenează un obiect atras și unul care nu a fost atras.', 'Compară predicția cu rezultatul într-un tabel simplu.', 'Notează separat rezultatele pentru fier și aluminiu și explică diferența observată.', 'Prezice ce se întâmplă pentru N–N, S–S și N–S, apoi verifică.'],
    idea: 'Magneții atrag unele materiale, printre care fierul. Între doi magneți, polii diferiți se atrag, iar cei de același fel se resping.',
    transfer: 'Caută un obiect din clasă care folosește un magnet și explică ce face magnetul acolo.',
    exit: ['Numește un obiect atras.', 'Ce s-a întâmplat cu lemnul?', 'Toate metalele au fost atrase?', 'Ce dovadă ai că materialele metalice nu s-au comportat la fel?', 'Ce crezi că se întâmplă dacă apropii doi poli sud?'],
  },
  {
    id: 'sunet', title: 'Cum vedem că un sunet pornește dintr-o vibrație?', keywords: 'sunet unde mecanice ecou oscilație pendul frecvență amplitudine perioadă',
    image: 'unde',
    question: 'Ce se mișcă atunci când coarda face un sunet? Cum putem vedea ceva asemănător pe apă?',
    materials: 'Cutie cu elastic montat pentru demonstrație, tavă cu apă și dop mare din plută.',
    experiment: 'Profesorul ciupește ușor elasticul, apoi îl oprește cu degetul. Copiii observă ce se schimbă. În tavă, atingeți suprafața apei într-un singur loc și urmăriți valurile și mișcarea dopului.',
    task: ['Imită cu mâna mișcarea dopului.', 'Spune ce observi când elasticul se oprește.', 'Desenează valurile și locul din care pornesc.', 'Compară ce vezi la elastic și ce vezi în tavă.', 'Explică diferența dintre deplasarea valului și mișcarea dopului pe durata observației.'],
    idea: 'Un corp care vibrează poate produce sunet. O undă se propagă, iar părțile mediului pot oscila local.',
    transfer: 'Uită-te la o coardă de chitară. Ce observi după ce o atingi în timp ce vibrează?',
    exit: ['Ce se mișca în tavă?', 'Ce a făcut elasticul înainte de a se opri?', 'Unde au început valurile?', 'Ce legătură ai observat între sunet și mișcarea elasticului?', 'Cum descrii separat mișcarea valului și a dopului?'],
  },
  {
    id: 'apa', title: 'De ce plutește o bărcuță?', keywords: 'flotabilitate forța arhimedică densitate presiune lichide adâncime pascal hidraulică apă volum',
    question: 'Putem face să plutească o bucată de plastilină care, în formă de bilă, se scufundă?',
    materials: 'Tavă cu apă, o bucată de plastilină și o lingură pentru recuperare.',
    experiment: 'Testați plastilina ca bilă. Modelați aceeași bucată ca un vas gol, cu margini ridicate. Puneți-o ușor pe apă și notați ce se întâmplă. Dacă intră apă, remodelați vasul și încercați din nou.',
    task: ['Arată forma care a plutit.', 'Modelează o bărcuță cu margini mai înalte.', 'Compară o bilă și o bărcuță din aceeași cantitate de plastilină.', 'Explică ce s-a schimbat între cele două încercări.', 'Proiectează o a treia formă și precizează cum vei compara rezultatele.'],
    idea: 'Un vas gol poate deplasa suficientă apă ca să plutească, chiar dacă din același material o bilă compactă se scufundă.',
    transfer: 'Observă forma carenei unei bărci și explică ce ar putea schimba dacă intră apă în ea.',
    exit: ['Arată ce a plutit.', 'Ce formă ai dat plastilinei?', 'Am schimbat cantitatea de plastilină?', 'Ce legătură vezi între formă și plutire?', 'Ce ai păstra la fel când compari trei modele?'],
  },
  {
    id: 'circuit', title: 'De ce nu se aprinde becul?', keywords: 'circuit electric conductoare izolatoare tensiune curent rezistență ohm energie motor',
    question: 'Când este traseul complet pentru ca becul să se aprindă?',
    materials: 'Fișă de desen, cartonașe cu baterie, bec, fire și întrerupător. Simulator pentru demonstrație.',
    experiment: 'Elevii așază cartonașele ca să închidă traseul dintre cele două borne ale bateriei, trecând prin bec. Deschideți traseul într-un punct și cereți o predicție. Verificați cele două situații în simulator.',
    task: ['Arată cu degetul locul unde traseul este întrerupt.', 'Închide traseul cu un cartonaș.', 'Desenează un circuit deschis și unul închis.', 'Motivează de ce o întrerupere într-un singur loc stinge becul.', 'Primești două desene cu erori diferite. Identifică și corectează traseele.'],
    idea: 'Într-un circuit simplu, curentul poate circula când există un traseu complet care include sursa și becul.',
    transfer: 'Compară întrerupătorul din desen cu rolul întrerupătorului unei lămpi.',
    exit: ['Unde ai pune piesa care lipsește?', 'Arată traseul care aprinde becul.', 'Ce se schimbă când deschizi întrerupătorul?', 'Becul se poate aprinde dacă un fir este desprins? Explică.', 'Cum verifici dacă există un traseu continuu prin bec?'],
  }
];

const grade = document.getElementById('grade');
const search = document.getElementById('search');
const topics = document.getElementById('topics');
const list = document.getElementById('lessons');
const normalize = value => value.toLocaleLowerCase('ro').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function element(tag, value) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  return node;
}

function section(title, text, style = '') {
  const node = element('section');
  node.className = 'stage ' + style;
  node.append(element('h3', title), element('p', text));
  return node;
}

function circuitDemo() {
  const box = section('Verifică în simulare', 'Spune ce crezi că se va întâmpla, apoi schimbă poziția întrerupătorului.');
  const control = element('button', 'Închide întrerupătorul');
  control.type = 'button';
  control.setAttribute('aria-pressed', 'false');
  const status = element('p', 'Circuit deschis · bec stins');
  status.setAttribute('role', 'status');
  control.addEventListener('click', () => {
    const closed = control.getAttribute('aria-pressed') === 'false';
    control.setAttribute('aria-pressed', String(closed));
    control.textContent = closed ? 'Deschide întrerupătorul' : 'Închide întrerupătorul';
    status.textContent = closed ? 'Circuit închis · bec aprins' : 'Circuit deschis · bec stins';
  });
  box.append(control, status);
  return box;
}

function render() {
  const level = Number(grade.value);
  const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  const selected = lessons.filter(lesson => words.every(word =>
    normalize(lesson.title + ' ' + lesson.keywords + ' ' + lesson.question).includes(word)
  ));
  document.getElementById('count').textContent = selected.length
    ? selected.length + (selected.length === 1 ? ' atelier afișat' : ' ateliere afișate')
    : 'Niciun atelier găsit. Încearcă un alt cuvânt.';
  list.replaceChildren();
  topics.replaceChildren();

  for (const lesson of selected) {
    const item = element('li');
    const shortcut = element('a', lesson.title);
    shortcut.href = '#' + lesson.id;
    item.append(shortcut);
    topics.append(item);

    const card = element('article');
    card.className = 'lesson';
    card.id = lesson.id;
    const supplies = element('p', 'Materiale — ' + lesson.materials);
    supplies.className = 'materials';
    const stages = element('div');
    stages.className = 'stages';
    stages.append(
      section('Povestea sau întrebarea de pornire', lesson.question),
      section('Notează predicția', 'Fiecare elev spune, desenează sau scrie ce crede că se va întâmpla. Păstrați predicțiile pentru comparația de la final.'),
      section('Experiment și observație', lesson.experiment),
      section('Sarcina elevilor', lesson.task[level], 'practice'),
      section('Ce am descoperit?', lesson.idea),
      section('Aplicăm în altă situație', lesson.transfer),
      section('Bilet de ieșire', lesson.exit[level], 'check')
    );
    if (lesson.id === 'circuit') stages.append(circuitDemo());
    card.append(element('h2', lesson.title), supplies, stages);
    if (lesson.image) {
      const details = element('details');
      details.className = 'visual';
      const image = element('img');
      image.src = '../img/atelier/steam-planse/' + lesson.image + '.webp';
      image.alt = 'Planșa-sursă din seria Fizica în imagini pentru atelierul „' + lesson.title + '”.';
      image.loading = 'lazy';
      details.append(element('summary', 'Planșă de discutat după experiment'), image);
      card.append(details);
    }
    list.append(card);
  }
}

grade.addEventListener('change', render);
search.addEventListener('input', render);
document.getElementById('print').addEventListener('click', () => window.print());
render();
