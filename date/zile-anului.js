/* Zilele anului școlar: zile internaționale, naționale și școlare, cu o activitate scurtă pentru clasă.
   Câmpuri: d = "LL-ZZ" (sau regula pentru zile mobile), e = simbol, n = numele zilei, t = tipul
   ("int" internațională, "ro" națională / tradiție, "sc" școlară), de = pe scurt, pentru copii,
   mici = activitate pentru CP–II, mari = activitate pentru III–IV, leg = pagină din Atelier (opțional).
   Activitățile sunt propuneri originale, scurte (5–15 minute); învățătorul le adaptează. */
(function(){
const Z=[
["09-08","📖","Ziua Internațională a Alfabetizării","int","Oamenii din toată lumea sărbătoresc faptul că știu să citească și să scrie.","Fiecare copil arată o literă pe care o știe și spune un cuvânt care începe cu ea.","Scrieți pe un bilet o carte pe care v-ar plăcea s-o citiți anul acesta. Facem „Raftul dorințelor” al clasei.","aplicatii/atelierul-literelor.html"],
["09-16","🌍","Ziua Internațională pentru Protecția Stratului de Ozon","int","Stratul de ozon e ca o umbrelă invizibilă care apără Pământul de razele prea puternice ale Soarelui.","Desenăm Pământul cu o umbrelă mare deasupra. Ce ne mai apără de soare vara? (pălăria, umbra, crema)","Facem o listă: 3 lucruri pe care le putem face ca aerul să fie mai curat (mers pe jos, plantat, stins lumina)."],
["09-21","🕊️","Ziua Internațională a Păcii","int","O zi în care ne gândim cum să trăim fără certuri și fără războaie.","Facem un cerc, ne dăm mâna și fiecare spune o vorbă bună colegului din dreapta.","Scrieți pe un porumbel de hârtie o regulă care aduce pace în clasa noastră. Îi lipim pe ușă."],
["09-26","🗣️","Ziua Europeană a Limbilor","int","În Europa se vorbesc foarte multe limbi. Fiecare limbă e o comoară.","Învățăm să spunem „bună ziua” în trei limbi și ne salutăm așa toată ziua.","Găsiți pe hartă trei țări vecine cu România. Cum se spune „mulțumesc” în limbile lor?"],
["09-27","🧳","Ziua Mondială a Turismului","int","Oamenii călătoresc ca să cunoască locuri noi.","Fiecare spune un loc frumos unde a fost și ce a văzut acolo.","Faceți un pliant de o pagină: „Vino în localitatea noastră!”, cu 3 locuri de vizitat."],
["10-01","🎵","Ziua Internațională a Muzicii · Ziua Persoanelor Vârstnice","int","Sărbătorim muzica și pe bunici.","Cântăm împreună un cântec pe care l-am învățat de la bunici sau părinți.","Întrebați acasă un bunic ce cântec îi plăcea în copilărie. Mâine ni-l spuneți și pe scurt povestea lui.","aplicatii/atelier-muzica.html"],
["10-04","🐾","Ziua Mondială a Animalelor","int","O zi pentru grija față de animale.","Imităm pe rând un animal, iar colegii ghicesc ce animal este.","Alegeți un animal și scrieți 3 lucruri de care are nevoie ca să trăiască bine. Cine are grijă de el?"],
["10-05","🍎","Ziua Mondială a Educației · Ziua Învățătorului","sc","Sărbătorim școala și pe toți cei care ne ajută să învățăm.","Desenăm „școala mea” și spunem ce ne place cel mai mult la ea.","Scrieți un bilet de mulțumire pentru cineva din școală (bucătăreasa, îngrijitoarea, bibliotecara)."],
["10-10","💚","Ziua Mondială a Sănătății Mintale","int","Și sufletul are nevoie de grijă, nu doar corpul.","Respirăm împreună: inspirăm cât numărăm până la 4, expirăm cât numărăm până la 4. De trei ori.","Fiecare scrie în secret un lucru care îl liniștește când e supărat. Citim câteva (fără nume).","aplicatii/atelier-sel.html"],
["10-11","👧","Ziua Internațională a Fetei","int","Toate fetele au dreptul să învețe și să-și urmeze visul.","Spunem meserii și ne întrebăm: poate o fată să fie…? Răspunsul e mereu „da”.","Aflați despre o femeie româncă cunoscută (de exemplu Ana Aslan sau Elisa Leonida Zamfirescu) și spuneți ce a făcut."],
["10-16","🥕","Ziua Mondială a Alimentației","int","Mâncarea sănătoasă ne dă putere să creștem și să învățăm.","Sortăm imagini: ce e bine să mâncăm des și ce e bine să mâncăm rar.","Alcătuiți meniul unei gustări sănătoase pentru clasă și socotiți cât costă, după prețuri date de doamna/domnul învățător."],
["10-24","🇺🇳","Ziua Organizației Națiunilor Unite","int","Țările lumii lucrează împreună ca să ajute oamenii.","Facem un lanț din hârtie: fiecare zală e o țară. Câte țări știm?","Găsiți pe glob 5 țări de pe continente diferite. Ce au la fel copiii de acolo cu noi?"],
["11-13","🤝","Ziua Mondială a Bunătății","int","O zi pentru fapte bune, mici sau mari.","Fiecare face azi o faptă bună în clasă și o desenăm pe „Copacul bunătății”.","Provocarea zilei: 3 fapte bune până la ora de plecare. La sfârșit le povestim, fără să ne lăudăm."],
["11-16","🌈","Ziua Internațională a Toleranței","int","Suntem diferiți și e bine așa. Ne respectăm unii pe alții.","Găsiți un coleg care are ceva diferit de voi și unul care are ceva la fel. Spuneți ce ați descoperit.","Scrieți „Ce mă face pe mine diferit” și „Ce avem toți la fel”. Facem un panou cu două coloane.","aplicatii/atelier-civica.html"],
["11-20","🧒","Ziua Internațională a Drepturilor Copilului","int","Toți copiii au drepturi: să învețe, să se joace, să fie îngrijiți și ascultați.","Desenăm dreptul nostru preferat (să ne jucăm, să mergem la școală, să avem o casă).","Alegeți două drepturi ale copilului și scrieți pentru fiecare o responsabilitate care merge cu el."],
["11-30","✝️","Sfântul Andrei","ro","Sfântul Andrei este considerat ocrotitorul României. E zi liberă.","Povestim ce obiceiuri știm de acasă de Sfântul Andrei.","Aflați acasă un obicei de Sfântul Andrei din zona noastră și povestiți-l clasei."],
["12-01","🇷🇴","Ziua Națională a României","ro","Pe 1 Decembrie 1918, la Alba Iulia, s-a hotărât Unirea. Sărbătorim România.","Colorăm drapelul și învățăm ordinea culorilor: roșu, galben, albastru (de la lance).","Găsiți pe hartă Alba Iulia. Scrieți 3 propoziții despre ce înseamnă pentru voi „să fii român”."],
["12-03","♿","Ziua Internațională a Persoanelor cu Dizabilități","int","Unii oameni văd, aud sau se mișcă altfel. Toți avem nevoie unii de alții.","Încercăm să ne spunem numele doar prin gesturi. Ce a fost greu? Cum ne putem ajuta?","Priviți școala: pe unde ar intra un coleg în scaun cu rotile? Propuneți o schimbare."],
["12-05","🙋","Ziua Internațională a Voluntarilor","int","Voluntarii ajută fără să ceară ceva în schimb.","Facem lista „Cum pot ajuta în clasă” și ne alegem fiecare o sarcină pentru o săptămână.","Planificați o mică acțiune de voluntariat a clasei: ce, pentru cine, când, ce ne trebuie."],
["12-06","👢","Sfântul Nicolae","ro","Moș Nicolae lasă daruri mici în ghetuțele copiilor.","Povestim ce am găsit în ghetuță. Ce dar am putea face noi cuiva, fără bani?","Scrieți o scrisoare scurtă de mulțumire pentru cineva care v-a făcut un dar anul acesta (nu neapărat un obiect)."],
["12-10","📜","Ziua Drepturilor Omului","int","Toți oamenii au aceleași drepturi, oriunde s-ar naște.","Ne amintim regulile clasei. Care ne apără pe toți?","Găsiți o regulă a clasei care apără un drept (de exemplu „vorbim pe rând” → dreptul de a fi ascultat)."],
["12-11","⛰️","Ziua Internațională a Munților","int","Munții ne dau apă, aer curat și adăpost pentru animale.","Construim un munte din hârtie mototolită și punem pe el animalele care trăiesc acolo.","Găsiți pe harta României Carpații. Ce munte e cel mai aproape de noi?"],
["12-25","🎄","Crăciunul","ro","Sărbătoarea Nașterii Domnului, cu colinde și familie.","Învățăm un colind și îl cântăm împreună.","Scrieți o felicitare de Crăciun pentru o persoană singură din comunitate."],
["01-04","⠿","Ziua Mondială a Alfabetului Braille","int","Persoanele nevăzătoare citesc cu degetele, pe puncte în relief.","Pipăim obiecte cu ochii închiși și ghicim ce sunt.","Faceți din boabe lipite pe carton prima literă a numelui vostru în Braille, după model."],
["01-11","🙏","Ziua Cuvântului „Mulțumesc”","sc","„Mulțumesc” e un cuvânt mic care face oamenii fericiți.","Câte „mulțumesc” spunem azi? Numărăm cu bețișoare în borcan.","Scrieți „mulțumesc” în cât mai multe limbi și pentru cât mai mulți oameni din jur."],
["01-15","✒️","Ziua Culturii Naționale · Mihai Eminescu","ro","Pe 15 ianuarie s-a născut Mihai Eminescu, cel mai cunoscut poet român.","Ascultăm o strofă dintr-o poezie de Eminescu și desenăm ce ne-a plăcut.","Învățați o strofă dintr-o poezie de Eminescu și recitați-o. Ce cuvinte nu știați?"],
["01-18","⛄","Ziua Omului de Zăpadă","sc","O zi veselă de iarnă.","Facem un om de zăpadă din forme geometrice: cercuri mari și mici, un triunghi pentru nas.","Scrieți o scurtă poveste: „Omul de zăpadă care nu voia să se topească”, cu început, cuprins și încheiere."],
["01-24","🤝","Unirea Principatelor Române · Ziua Internațională a Educației","ro","Pe 24 ianuarie 1859 s-au unit Moldova și Țara Românească. Tot azi e Ziua Educației.","Facem o horă mare în clasă. De ce ne ținem de mână?","Găsiți pe hartă Moldova și Țara Românească. Cine a fost Alexandru Ioan Cuza? Spuneți 2 lucruri."],
["01-30","☮️","Ziua Internațională a Nonviolenței în Școală","sc","La școală rezolvăm certurile cu vorbe, nu cu pumni.","Exersăm „semaforul”: roșu – mă opresc, galben – mă gândesc, verde – spun ce simt.","Jocuri de rol: două situații de ceartă din pauză. Găsiți fiecare câte o rezolvare fără violență.","aplicatii/atelier-sel.html"],
["02-02","🦆","Ziua Mondială a Zonelor Umede","int","Bălțile, mlaștinile și Delta sunt casă pentru multe păsări și pești.","Ce animale trăiesc lângă apă? Le imităm și le grupăm: păsări, pești, broaște.","Găsiți Delta Dunării pe hartă. Scrieți 3 animale care trăiesc acolo și de ce sunt în pericol."],
["2nd-tue-02","🔐","Ziua Siguranței pe Internet","sc","Pe internet ne purtăm frumos și nu spunem secretele noastre.","Joc: „Pot spune pe internet?” – numele animalului? da. Adresa? nu. Parola? nu.","Faceți 5 reguli pentru internetul sigur al clasei și semnați-le toți."],
["02-11","🔬","Ziua Femeilor și Fetelor în Știință","int","Știința e pentru toată lumea: fete și băieți.","Facem un experiment mic: ce plutește și ce se scufundă?","Aflați despre o femeie de știință și spuneți ce a descoperit.","aplicatii/vinerea-steam.html"],
["02-13","📻","Ziua Mondială a Radioului","int","Radioul aduce știri și muzică fără imagini.","Facem „radioul clasei”: un copil spune vremea de azi ca la radio.","Pregătiți o „emisiune” de 1 minut cu o știre din școală, vremea și un cântec."],
["02-15","📚","Ziua Națională a Lecturii","ro","O zi pentru cărți și citit împreună.","Citim împreună o poveste, iar copiii spun ce ar fi făcut ei în locul personajului.","Lectură în perechi: fiecare citește colegului o pagină și îi pune o întrebare despre ea."],
["02-17","💝","Ziua Bunătății Spontane","int","O faptă bună făcută din senin, fără să ți se ceară.","Ascundem în bănci bilețele cu vorbe frumoase pentru colegi.","Faceți o faptă bună „secretă” și scrieți-o pe un bilet anonim în cutia clasei."],
["02-19","🗿","Ziua Brâncuși","ro","Constantin Brâncuși a fost un mare sculptor român.","Modelăm din plastilină o formă simplă, ca o pasăre sau un ou.","Priviți Coloana Infinitului (fotografie). Din ce forme e făcută? Desenați-o și explicați titlul."],
["02-21","🗨️","Ziua Internațională a Limbii Materne","int","Limba în care am învățat să vorbim de la mama.","Spunem cuvântul nostru preferat în limba română și de ce ne place.","Scrieți 5 cuvinte vechi sau regionale de la bunici și explicați ce înseamnă."],
["02-24","💐","Dragobetele","ro","Sărbătoare românească de primăvară, a prieteniei și a păsărilor.","Facem păsărele din hârtie și scriem pe ele numele unui prieten.","Aflați acasă ce obiceiuri de Dragobete erau în satul bunicilor."],
["03-01","🧵","Mărțișorul · Ziua Ion Creangă","ro","Mărțișorul aduce primăvara. Tot azi s-a născut Ion Creangă.","Facem mărțișoare cu șnur alb-roșu și le dăruim.","Citiți un fragment din Creangă și povestiți-l cu cuvintele voastre."],
["03-03","🦊","Ziua Mondială a Faunei Sălbatice","int","Animalele sălbatice trăiesc liber în natură.","Ghicitori despre animalele pădurii noastre.","Alegeți un animal sălbatic din România și faceți o fișă: hrană, casă, pui, pericole."],
["03-08","🌷","Ziua Internațională a Femeii · Ziua Mamei","ro","Sărbătorim mamele, bunicile și toate femeile din viața noastră.","Facem o felicitare pentru mama sau bunica.","Scrieți un acrostih cu numele mamei sau al bunicii."],
["03-14","π","Ziua Internațională a Matematicii","int","Matematica e peste tot în jurul nostru.","Vânătoarea de forme: găsim în clasă cercuri, pătrate și dreptunghiuri.","Măsurați cu sfoara un obiect rotund: de câte ori încape lățimea lui în jurul lui? (puțin peste 3)","aplicatii/perimetrul-curtii.html"],
["03-20","😊","Ziua Internațională a Fericirii","int","Ce ne face fericiți?","Fiecare desenează ce îl face fericit. Facem o expoziție.","„Borcanul fericirii”: fiecare scrie un moment fericit din săptămâna asta."],
["03-21","🌳","Ziua Pădurilor · Ziua Poeziei · Ziua Sindromului Down","int","O zi pentru copaci, pentru poezie și pentru prietenia cu toți colegii.","Purtăm șosete diferite (pereche nepotrivită) și citim o poezie despre copaci.","Scrieți o poezie de 4 versuri despre un copac din curtea școlii."],
["03-22","💧","Ziua Mondială a Apei","int","Apa e prețioasă. Fără ea nu există viață.","Unde folosim apa acasă? Desenăm și spunem cum o putem economisi.","Socotiți: dacă un robinet picură 1 pahar pe oră, câte pahare se pierd într-o zi? Dar într-o săptămână?"],
["03-23","☁️","Ziua Meteorologică Mondială","int","Meteorologii ne spun cum va fi vremea.","Completăm calendarul vremii: soare, nori, ploaie, vânt.","Țineți o săptămână tabelul temperaturilor și desenați un grafic simplu."],
["03-27","🎭","Ziua Mondială a Teatrului","int","Teatrul spune povești pe scenă.","Jucăm pe roluri o poveste cunoscută, cu măști făcute de noi.","Scrieți și jucați o scenetă de 2 minute cu 3 personaje."],
["04-02","📗","Ziua Internațională a Cărții pentru Copii","int","Ziua cărților scrise pentru copii, de ziua lui H. C. Andersen.","Fiecare aduce cartea preferată și spune într-o propoziție despre ce e.","Faceți semne de carte cu recomandarea voastră și puneți-le în cărțile din bibliotecă."],
["04-07","🍏","Ziua Mondială a Sănătății","int","Sănătatea înseamnă mișcare, somn, apă și mâncare bună.","Facem 5 minute de mișcare pe muzică.","Faceți un jurnal de o zi: câtă apă ați băut, cât v-ați mișcat, câte ore ați dormit."],
["04-12","🚀","Ziua Zborului Omului în Spațiu","int","Pe 12 aprilie 1961 primul om a zburat în spațiu. Și un român a zburat acolo: Dumitru Prunariu.","Construim o rachetă din tub de carton și numărăm invers de la 10.","Aflați despre Dumitru Prunariu și scrieți 3 întrebări pe care i le-ați pune."],
["04-22","🌎","Ziua Pământului","int","Avem o singură planetă și avem grijă de ea.","Strângem hârtiile din curtea școlii și le sortăm la reciclare.","Faceți un afiș: „Pământul curat” – 5 lucruri pe care le face clasa noastră.","aplicatii/saptamana-verde.html"],
["04-23","📖","Ziua Mondială a Cărții","int","O zi pentru cărți și pentru cei care le scriu.","Inventăm împreună o poveste: fiecare copil spune o propoziție.","Faceți o mică carte de 4 pagini, cu text și desene, pentru clasa pregătitoare."],
["04-29","💃","Ziua Internațională a Dansului","int","Dansul e bucurie și mișcare.","Învățăm pașii unei hore simple.","Inventați în grup un dans de 8 timpi și învățați-l pe colegi."],
["05-09","🇪🇺","Ziua Europei","int","Țările Uniunii Europene lucrează împreună. Steagul are 12 stele.","Desenăm steagul Europei și numărăm stelele.","Alegeți o țară europeană și prezentați: capitala, steagul, un lucru interesant."],
["05-15","👨‍👩‍👧","Ziua Internațională a Familiei","int","Familia e locul unde suntem iubiți.","Desenăm familia noastră și spunem ce facem împreună.","Scrieți un interviu cu un membru al familiei: 5 întrebări despre copilăria lui."],
["05-20","🐝","Ziua Mondială a Albinelor","int","Albinele polenizează florile și ne dau miere.","Imităm zborul albinei de la floare la floare și numărăm florile vizitate.","De ce avem nevoie de albine? Faceți o schemă: albină → floare → fruct."],
["05-22","🦋","Ziua Internațională a Biodiversității","int","Pe Pământ trăiesc foarte multe feluri de plante și animale.","Căutăm în curte cât mai multe feluri de frunze și le lipim pe o foaie.","Faceți un inventar al vieții din curtea școlii: plante, insecte, păsări. Câte specii ați găsit?"],
["06-01","🎈","Ziua Copilului","ro","Ziua tuturor copiilor. E zi liberă.","Jocuri și desene cu „Ce îmi doresc pentru toți copiii lumii”.","Scrieți o scrisoare către un copil din altă țară despre viața voastră."],
["06-05","🌿","Ziua Mondială a Mediului","int","Mediul înseamnă aerul, apa, pământul, plantele și animalele din jur.","Plantăm o sămânță într-un pahar și o udăm în fiecare zi.","Măsurați plantele din clasă o dată pe săptămână și notați creșterea într-un tabel."],
["06-08","🌊","Ziua Mondială a Oceanelor","int","Oceanele acoperă cea mai mare parte a Pământului.","Pe glob: unde e apă și unde e uscat? Ce e mai mult?","Aflați ce se întâmplă cu plasticul aruncat în mare. Propuneți 3 soluții."]
];
/* zile mobile */
function mobil(d,an){
  if(d==="2nd-tue-02"){const x=new Date(an,1,1);const off=(2-x.getDay()+7)%7;return new Date(an,1,1+off+7)}
  return null;
}
function dataPentru(z,an){
  if(/^\d\d-\d\d$/.test(z[0])){const [l,zi]=z[0].split("-").map(Number);return new Date(an,l-1,zi)}
  return mobil(z[0],an);
}
/* Anul școlar care conține data dată: septembrie–august */
function anScolar(dt){return dt.getMonth()>=8?dt.getFullYear():dt.getFullYear()-1}
function lista(dt){
  const a=anScolar(dt||new Date());
  return Z.map(z=>{const an=Number(z[0].slice(0,2))>=9&&/^\d/.test(z[0])?a:a+1;return {data:dataPentru(z,an),e:z[1],n:z[2],t:z[3],de:z[4],mici:z[5],mari:z[6],leg:z[7]||""}})
   .concat(speciale(a))
   .sort((x,y)=>x.data-y.data);
}
/* Zile legate de calendarul anului școlar 2026–2027 */
function speciale(a){
  if(a!==2026)return [];
  return [{data:new Date(2027,2,1),e:"💯",n:"100 de zile de școală",t:"sc",de:"Azi e a 100-a zi de școală din acest an!",mici:"Strângem 100 de obiecte în grupe de câte 10 (boabe, bețișoare) și le numărăm din 10 în 10.",mari:"Scrieți 100 de cuvinte învățate anul acesta, în 10 coloane de câte 10. Ce ați învățat în 100 de zile?",leg:""}];
}
const zi=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
window.ATELIER_ZILE={
  lista,
  azi(dt){const d=zi(dt||new Date());return lista(d).filter(x=>+zi(x.data)===+d)},
  urmatoarele(n,dt){const d=zi(dt||new Date());return lista(d).filter(x=>zi(x.data)>d).slice(0,n||3)},
  tipuri:{int:"Zi internațională",ro:"Zi națională / tradiție",sc:"Zi școlară"}
};
})();
