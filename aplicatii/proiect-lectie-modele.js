const lessonProjectModels = {
  clasic: {
    description:"După proiectele de inspecție pentru gradul didactic I din Atelier. Include competențe, obiective, strategii și desfășurare pe etape.",
    sections:[
      ["discipline","Disciplina"],["unit","Unitatea de învățare"],["topic","Subiectul lecției"],
      ["type","Tipul lecției"],["purpose","Scopul lecției","area"],
      ["competences","Competențe specifice","area"],
      ["objectives","Obiective operaționale, câte unul pe rând","area"],
      ["methods","Metode și procedee","area"],["materials","Mijloace și materiale didactice","area"],
      ["organization","Forme de organizare"],["assessment","Modalități de evaluare","area"],
      ["bibliography","Bibliografie","area"]
    ],
    stages:["Moment organizatoric","Reactualizarea achizițiilor","Captarea atenției","Anunțarea temei și a obiectivelor","Dirijarea învățării","Obținerea performanței","Evaluare și feedback","Asigurarea retenției și a transferului"]
  },
  teach: {
    description:"După planul Teach for Romania completat de Eduard Plăvițu. Include întrebarea esențială, obiectivele cu criterii de reușită și sprijinul diferențiat.",
    sections:[
      ["discipline","Disciplina"],["unit","Unitatea și tema săptămânii"],["topic","Subiectul lecției"],
      ["type","Dominanta lecției"],["context","Observații despre colectiv","area"],
      ["competences","Competențe specifice din programă","area"],
      ["idea","Ideea esențială","area"],["question","Întrebarea esențială","area"],["contents","Conținuturi","area"],
      ["objectives","Obiective operaționale cu criterii de reușită, câte unul pe rând","area"]
    ],
    stages:["Moment organizatoric","Sensing · Captarea atenției","Integrating · Învățare ghidată","Acting · Exersare și aplicare","Verificare / bilet de ieșire","Embedding · Transfer și reflecție"]
  }
};

const classroomProjectExamples = {
  "sunetul-i": {
    unit:"Eu, școala și prietenii mei",duration:45,type:"Predare–învățare",
    idea:"Sunetul «i» poate fi auzit în poziții diferite. Îl reprezentăm prin I și i, apoi citim cu literele învățate.",
    question:"Cum reprezentăm un sunet astfel încât altcineva să îl poată citi?",
    contents:"Poziția sunetului «i», I și i de tipar, silabe și cuvinte cu a, m și i.",
    competences:"1.3. Identificarea sunetelor și silabelor în cuvinte rostite clar.\n2.1. Pronunțarea clară a sunetelor și cuvintelor.\n3.1. Recunoașterea unor cuvinte uzuale scrise.\n4.1. Trasarea elementelor grafice și a contururilor literelor.",
    objectives:"Identifică poziția sunetului «i» în cel puțin 4 din 5 cuvinte rostite.\nRecunoaște și trasează minimum 4 din 5 litere I sau i de tipar.\nCitește corect cel puțin 3 din 4 silabe sau cuvinte cu a, m și i.",
    resources:"Obiecte și jetoane ilustrate, planșa I/i, plastilină, vagoane cu litere, fișe și cartonașe verde/galben/roșu.",
    annexes:"Anexa 1. Fișe pentru lucrul independent.\nAnexa 2. Biletul de ieșire «Citește-mi!»: mi, ma, Mia, mama.",
    steps: [
      {name:"Moment organizatoric",minutes:"3",mode:"comun",teacher:"Reamintește acordurile și arată cum se folosesc cartonașele de lucru simultan.",students:"Repetă instrucțiunea și pregătesc materialele."},
      {name:"Pregătirea trasării",minutes:"7",mode:"independent",teacher:"Pune la dispoziție modelul grafic.",students:"Trasează bastonașe de sus în jos și pun punctul.",support:"Liniatură mărită sau contur punctat."},
      {name:"Sensing · Ghicitoarea iepurei",minutes:"3",mode:"direct",teacher:"Propune ghicitoarea și obiectele din cutie. Întreabă ce sunet aud în numele lor.",students:"Denumesc obiectele și identifică sunetul comun.",methods:"Ghicitoare, problematizare, auz fonematic."},
      {name:"Integrating · Sunetul și literele",minutes:"7",mode:"direct",teacher:"Rostește cuvinte, modelează poziția sunetului și trasarea literelor.",students:"Pronunță cuvinte, bat silabele din palme și formează litera.",objectives:"O1, O2",support:"Jetoane vizuale și trasarea literei în plastilină."},
      {name:"Fișe de lucru independent",minutes:"10",mode:"independent",teacher:"Pregătește sarcinile și verifică produsele la revenire.",students:"Marchează poziția sunetului, încercuiesc și trasează I și i.",objectives:"O1, O2",evaluation:"Verifică 4 din 5 răspunsuri pentru fiecare obiectiv."},
      {name:"Acting · Trenul silabelor",minutes:"5",mode:"direct",teacher:"Modelează legarea vagoanelor, apoi propune citire în ecou.",students:"Construiesc și citesc silabe și cuvinte.",objectives:"O3",support:"Litere colorate și suport vizual."},
      {name:"Bilet de ieșire · Citește-mi!",minutes:"3",mode:"direct",teacher:"Ascultă pe rând citirea orală.",students:"Citesc mi, ma, Mia, mama.",objectives:"O3",evaluation:"Cel puțin 3 din 4 citite corect."},
      {name:"Embedding · Reflecție",minutes:"7",mode:"comun",teacher:"Propune să caute acasă obiecte cu sunetul «i» în nume.",students:"Spun ce au învățat și cum s-au simțit."}
    ],
    other:["Participă la începutul comun.","Lucrează cu învățătorul la adunarea cu trecere peste ordin.","Rezolvă independent o problemă.","Continuă problema în perechi.","Verifică problema și rezolvă o sarcină la tablă.","Rezolvă independent o problemă diferențiată.","Completează biletul de ieșire.","Participă la reflecția comună."]
  },
  distribuire:{
    duration:45,type:"Predare–învățare",idea:"Distribuirea egală păstrează aceeași cantitate pentru fiecare copil.",
    question:"Cum aflăm cât primește fiecare dacă oferim pe rând câte un obiect?",
    contents:"Distribuire egală, reprezentare prin desen, scădere repetată și împărțire.",
    resources:"12 jetoane, 4 farfurii sau căsuțe, tablă și caiet.",
    annexes:"Bilet de ieșire. Împarte 15 jetoane la 3 persoane. Scrie operația și explică ce arată câtul.",
    objectives:"Distribuie în mod egal 12 obiecte la patru persoane.\nReprezintă prin desen rundele și scrie operația.\nExplică ce reprezintă câtul într-un exemplu nou.",
    steps:[
      {name:"Organizare și reactualizare",minutes:"5",teacher:"Recapitulează grupele egale cu jetoane.",students:"Arată cum recunosc două grupe egale."},
      {name:"Captarea atenției · Bomboanele Sofiei",minutes:"6",teacher:"Alege patru copii și prezintă 12 bomboane sau jetoane.",students:"Prezic cât primește fiecare."},
      {name:"Învățare ghidată · Distribuim pe rând",minutes:"12",teacher:"Oprește jocul după fiecare rundă pentru a nota câte au rămas.",students:"Distribuie, numără și desenează rundele.",objectives:"O1, O2",methods:"Joc de rol, demonstrație și conversație.",support:"Farfurii sau căsuțe desenate pentru fiecare copil."},
      {name:"Exersare · De la desen la operație",minutes:"12",teacher:"Conduce trecerea de la scăderi la 12 : 4 = 3.",students:"Explică rolul lui 12, 4 și 3; încearcă o distribuire nouă.",objectives:"O2, O3",evaluation:"Cere fiecărui elev să explice ce numără rezultatul."},
      {name:"Verificare și transfer",minutes:"10",teacher:"Dă biletul de ieșire și discută o soluție.",students:"Rezolvă independent și justifică operația.",objectives:"O3",evaluation:"Reprezentarea, operația și interpretarea câtului sunt corecte."}
    ]
  }
};
