(function () {
    'use strict';

    const labels = {
        remember: 'Reamintire', understand: 'Înțelegere', apply: 'Aplicare',
        analyze: 'Analiză', evaluate: 'Evaluare', create: 'Creare'
    };

    const problemSources = {
        'Împărțirea prin distribuire': 'Dinescu, Stoica și Minulescu, Culegere de matematică pentru copii isteți, clasa a II-a, cap. „Împărțirea numerelor naturale folosind scăderea repetată”.',
        'Metoda grafică': 'Dudău (coord.), Spre performanță în matematică pentru clasele III–IV, secțiunea „Metoda figurativă – Sumă și diferență”.'
    };

    const item = (level, prompt, statement, key, frame = null) => ({level, values:[prompt, statement, key], frame});
    const random = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const between = (support, normal, guided) => support === 'guided' ? guided : normal;
    const counted = (number, noun) => number + (number >= 20 ? ' de ' : ' ') + noun;

    function distribution(support) {
        const children = random(2, between(support, 6, 4));
        const perChild = random(2, between(support, 5, 3));
        const total = children * perChild;
        const story = `La atelier sunt ${counted(total, 'jetoane')}. Se împart în mod egal între ${children} copii.`;
        const key = `${total} : ${children} = ${perChild}. Fiecare copil primește ${perChild}.`;
        return [
            item('remember', 'Spune ce înseamnă „a împărți în mod egal”.', '', 'Fiecare primește același număr de obiecte.'),
            item('understand', 'Explică de ce scazi același număr la fiecare rundă.', story + ' Fiecare copil primește câte un jeton pe rundă.',
                `La fiecare rundă dau câte un jeton fiecărui copil. Scad ${children} din câte jetoane mai am.`),
            item('apply', 'Desenează distribuirea. Scrie scăderile repetate și împărțirea.', story + ' Câte primește fiecare?', key),
            item('analyze', 'Asociază situațiile cu rolul numărului din dreapta semnului „:”. Explică ce aflăm în fiecare.', 
                `A. Împart ${counted(total, 'jetoane')} la ${children} copii.\nB. Formez grupe de câte ${children} jetoane din ${total}.`,
                `A: ${children} este numărul copiilor. Câtul arată câte jetoane primește fiecare. B: ${children} este numărul de jetoane dintr-o grupă. Câtul arată câte grupe formez.`),
            item('evaluate', 'Verifică afirmația. Justifică verdictul prin înmulțire.', 
                `Un coleg spune că din ${counted(total, 'jetoane')} împărțite egal la ${children} copii, fiecare primește ${perChild+1}.`,
                `Afirmația este greșită: ${children} × ${perChild+1} = ${children*(perChild+1)}, nu ${total}. ${key}`),
            item('create', 'Inventează o problemă de distribuire egală. Scrie întrebarea și răspunsul.', 
                `Folosește ${total} obiecte și ${children} destinatari. Alege tu obiectele și situația.`,
                `Textul cere câte obiecte primește fiecare. ${key}`)
        ];
    }

    function segments(support) {
        const small = random(7, between(support, 25, 14));
        const difference = random(2, between(support, 9, 5));
        const large = small + difference;
        const total = small + large;
        const story = `Două echipe au adunat împreună ${counted(total, 'puncte')}. Echipa verde a adunat cu ${difference} mai multe puncte decât echipa albastră.`;
        return [
            item('remember', 'Scrie numele datelor care arată „cât au împreună” și „cu cât are una mai mult”.', '', 'Suma și diferența.'),
            item('understand', 'Desenează două segmente. Arată partea comună și explică ce reprezintă porțiunea în plus.',
                `Echipa verde are cu ${difference} puncte mai multe.`,
                `Cele două segmente au o parte egală. Segmentul echipei verzi are în plus porțiunea de ${difference} puncte.`),
            item('apply', 'Reprezintă prin segmente și află câte puncte a adunat fiecare echipă.', story,
                `(${total} − ${difference}) : 2 = ${small}. Echipa albastră are ${small}, cea verde are ${large}.`),
            item('analyze', 'Deosebește datele utile de informația care nu ajută la aflarea punctajelor. Justifică.', story + ' Fiecare echipă are șase copii.',
                'Suma și diferența determină punctajele. Numărul copiilor nu arată cum se repartizează punctele între echipe.'),
            item('evaluate', 'Verifică soluția folosind ambele date din enunț și explică verdictul.', 
                story + ` Un elev propune ${small-1} și ${large+1} puncte.`,
                `Suma este ${total}, dar diferența propusă este ${difference+2}, nu ${difference}. Soluția nu îndeplinește ambele condiții.`),
            item('create', 'Compune o problemă de sumă și diferență. Desenează segmentele și scrie răspunsul.',
                `Folosește suma ${total} și diferența ${difference}. Alege o altă situație decât punctele echipelor.`,
                `Enunțul folosește ambele date, iar soluția are mărimile ${small} și ${large}.`)
        ];
    }

    function perimeter(support) {
        const length = random(8, between(support, 22, 12));
        const width = random(3, length - 1);
        const turns = random(2, 5);
        const one = 2 * (length + width);
        const yard = `Curtea are lungimea de ${length} m și lățimea de ${width} m.`;
        return [
            item('remember', 'Spune ce măsoară perimetrul unui dreptunghi.', '', 'Lungimea conturului, adică suma lungimilor celor patru laturi.'),
            item('understand', 'Explică de ce adunăm de două ori lungimea și de două ori lățimea.', yard,
                'Dreptunghiul are două laturi cu lungimea dată și două cu lățimea dată.'),
            item('apply', 'Desenează curtea și calculează lungimea sârmei pentru o tură și pentru toate turele.', 
                yard + ` Sârma trebuie să înconjoare curtea de ${turns} ori.`,
                `O tură: 2 × (${length} + ${width}) = ${one} m. ${turns} ture: ${turns} × ${one} = ${turns*one} m.`),
            item('analyze', 'Compară contururile. Arată cum se compensează schimbările la laturi.',
                yard + ` O a doua curte este cu 1 m mai lungă și cu 1 m mai îngustă. Au același perimetru?`,
                `Da. Lungimea crește cu 1 m pe două laturi, lățimea scade cu 1 m pe două laturi. Ambele perimetre sunt ${one} m.`),
            item('evaluate', 'Verifică soluția colegului. Folosește desenul ca dovadă.', 
                yard + ` Un coleg spune că o tură măsoară ${length + width} m.`,
                `A adunat doar două laturi. Desenul conturului arată patru. O tură măsoară ${one} m.`),
            item('create', 'Proiectează o altă curte dreptunghiulară cu același perimetru. Deseneaz-o, notează dimensiunile și verifică.',
                yard, `De exemplu, ${length+1} m și ${width-1} m. Orice pereche diferită de dimensiuni pozitive cu suma ${length+width} m este potrivită.`)
        ];
    }

    function makeTen(support) {
        const first = random(between(support, 5, 7), 9);
        const missing = 10 - first;
        const second = random(missing + 1, between(support, 9, 6));
        const left = second - missing;
        const sum = first + second;
        const values = `Primul cadru are ${first} boabe. Al doilea are ${second} paste.`;
        const key = `Mut ${missing}. Descompun ${second} = ${missing} + ${left}. Aflu ${first} + ${missing} = 10, apoi 10 + ${left} = ${sum}.`;
        return [
            item('remember', 'Spune câte căsuțe are un cadru întreg.', '', 'Un cadru întreg are 10 căsuțe.'),
            item('understand', 'Spune de ce suma rămâne aceeași când muți obiecte dintr-un cadru în celălalt.', values,
                'Mut obiecte. Numărul total de obiecte rămâne același.'),
            item('apply', 'Arată ce paste muți ca să faci zece. Scrie descompunerea și suma.', values, key, [first, second]),
            item('analyze', 'Grupează al doilea termen: o parte completează zecele, cealaltă rămâne. Spune ce rol are fiecare parte.',
                `${first} + ${second}`, `${missing} completează ${first} până la 10. ${left} rămân și se adună la 10.`),
            item('evaluate', 'Un coleg propune să mute o pastă mai puțin decât trebuie. Verifică dacă primul cadru devine plin. Explică ce trebuie schimbat.',
                values + ` Colegul mută ${missing-1}.`, `Rămâne un loc liber. Trebuie mutate ${missing} paste.`, [first, second]),
            item('create', 'Construiește o altă adunare care trece peste 10. Alege două numere de la 1 la 9. Desenează cadrele și arată cum faci zece.',
                '', 'Exemplu: 8 + 5. Mut 2, scriu 5 = 2 + 3, deci 10 + 3 = 13. Sunt potrivite și alte exemple corecte.')
        ];
    }

    function operationOrder(support) {
        const a = random(2, between(support, 8, 4)), b = random(2, 5), c = random(2, 6);
        const normal = `${a} + ${b} × ${c}`;
        const grouped = `(${a} + ${b}) × ${c}`;
        return [
            item('remember', 'Spune ordinea operațiilor într-un calcul cu paranteze, înmulțiri și adunări.', '',
                'Paranteze, înmulțiri și împărțiri, apoi adunări și scăderi. La același nivel, de la stânga la dreapta.'),
            item('understand', 'Arată prima operație în fiecare expresie. Explică ce schimbă parantezele.', normal + '\n' + grouped,
                `În prima, ${b} × ${c}. În a doua, ${a} + ${b}.`),
            item('apply', 'Calculează pas cu pas.', normal + ' = …', String(a+b*c)),
            item('analyze', 'Compară calculele pas cu pas. Unde se despart procedeele și de ce?', normal + '\n' + grouped,
                `Rezultatele sunt ${a+b*c} și ${(a+b)*c}. Paranteza schimbă prima operație.`),
            item('evaluate', 'Verifică rezultatul colegului și arată prima abatere de la regulă.',
                `${normal} = ${a+b} × ${c} = ${(a+b)*c}`,
                `A adunat înaintea înmulțirii, fără paranteze. Rezultatul corect este ${a+b*c}.`),
            item('create', 'Compune două expresii cu aceleași trei numere și operații, astfel încât parantezele să schimbe rezultatul.',
                `Folosește numerele ${a}, ${b}, ${c}, o adunare și o înmulțire.`,
                `De exemplu: ${normal} = ${a+b*c}, iar ${grouped} = ${(a+b)*c}.`)
        ];
    }

    const grammar = {
        'Substantivul': [
            ['Spune ce denumește un substantiv.', '', 'De exemplu, o ființă, un lucru, un fenomen sau o stare.'],
            ['Grupează cuvintele după ce denumesc și explică alegerea.', 'bunic, ghiozdan, viscol, bucurie', 'Ființă, lucru, fenomen al naturii, stare sufletească.'],
            ['Scrie substantivele la plural, păstrând sensul propoziției.', 'Elevul citește o carte.', 'Elevii citesc cărți.'],
            ['Compară „bucuria” și „bucuros”. Care numește starea și care arată cum este copilul?', 'Bucuria copilului se vede. Copilul este bucuros.', '„Bucuria” numește starea. „Bucuros” o descrie ca însușire.'],
            ['Un coleg spune că „veselie” nu e substantiv fiindcă nu o poate atinge. Verifică afirmația.', '', 'Este substantiv. Numește o stare, chiar dacă starea nu e un obiect.'],
            ['Scrie două propoziții despre o zi ploioasă. Folosește un substantiv care numește o ființă, unul care numește un lucru și unul care numește un fenomen.', '', 'Apar cele trei categorii cerute, în propoziții coerente.']
        ],
        'Adjectivul': [
            ['Scrie ce arată adjectivul.', '', 'O însușire a unei ființe, a unui lucru sau a unui fenomen.'],
            ['Leagă adjectivele de substantivele pe care le descriu și explică ce însușiri arată.', 'o eșarfă roșie, un scaun vechi, o fereastră mică', 'roșie–eșarfă (culoare), vechi–scaun (vechime), mică–fereastră (mărime).'],
            ['Treci grupurile de cuvinte la plural. Fă acordul adjectivelor.', 'o umbrelă albastră, un caiet nou', 'două umbrele albastre, două caiete noi.'],
            ['Compară perechile. Arată ce se păstrează și ce se schimbă la adjectiv.', 'un fulg alb / doi fulgi albi\no pană albă / două pene albe', 'Însușirea rămâne culoarea albă. Forma adjectivului se schimbă în funcție de genul și numărul substantivului.'],
            ['Verifică acordul. Spune ce ai corecta și de ce.', 'În penar am două creioane roșii și trei radiere colorat.', '„Trei radiere colorate”. „Radiere” este forma de plural a unui substantiv neutru, iar adjectivul se acordă la feminin plural.'],
            ['Descrie un obiect din clasă în două propoziții fără să-i spui numele. Folosește trei adjective care ajută colegul să ghicească.', '', 'Trei adjective relevante, acordate corect, într-o descriere coerentă.']
        ],
        'Pronumele personal': [
            ['Spune ce poate înlocui pronumele personal într-o propoziție.', '', 'Un substantiv, de exemplu un nume de persoană.'],
            ['Spune la cine se referă pronumele și explică indiciul din text.', 'Ana și Ioana au ajuns. Ele pregătesc materialele.', '„Ele” se referă la Ana și Ioana, două persoane de gen feminin.'],
            ['Înlocuiește numele repetat cu un pronume personal potrivit.', 'Andrei găsește o cutie. Andrei o deschide.', 'Andrei găsește o cutie. El o deschide.'],
            ['Compară mesagerul în cele două variante. Arată de ce una permite două interpretări.', 'A. Ana i-a spus Mariei că ea va aduce cartea.\nB. Ana i-a spus Mariei: „Eu voi aduce cartea.”', 'În A, „ea” poate desemna oricare dintre fete. În B, „eu” o desemnează pe Ana, cea care vorbește.'],
            ['Verifică dacă pronumele este potrivit. Corectează și justifică.', 'Mara și Ioana sunt în curte. Ei citesc povestea.', '„Ele” este potrivit pentru cele două fete, persoana a III-a, plural, feminin.'],
            ['Scrie un dialog de două replici. Folosește „eu” și „tu”, astfel încât să fie clar cine vorbește la fiecare replică.', '', 'Două replici coerente. Pronumele corespund celui care vorbește și celui căruia i se adresează.']
        ],
        'Verbul': [
            ['Spune ce poate exprima un verb.', '', 'Acțiunea, starea sau existența.'],
            ['Explică prin cuvintele tale ce exprimă fiecare verb.', 'Fata aleargă. Bunica se odihnește.', '„Aleargă” exprimă o acțiune, iar „se odihnește” arată ce face bunica în a doua propoziție.'],
            ['Schimbă propoziția astfel încât un singur copil să facă acțiunea.', 'Copiii desenează un pod.', 'Copilul desenează un pod.'],
            ['Compară enunțurile și explică ce schimbare în numărul participanților se vede în forma verbului.', 'Elevul citește. Elevii citesc.', 'În prima citește un elev, în a doua citesc mai mulți. Formele verbale se schimbă de la singular la plural.'],
            ['Verifică dacă verbul este potrivit. Corectează și justifică.', 'Copiii pregătește materialele.', '„Copiii pregătesc materialele.” Verbul trebuie să se potrivească subiectului la plural.'],
            ['Scrie o succesiune de trei acțiuni pentru pregătirea unui experiment. Fiecare enunț să aibă alt verb.', '', 'Trei acțiuni în ordine plauzibilă, cu trei verbe diferite.']
        ]
    };

    function grammarItems(topic) {
        return grammar[topic].map(([prompt, statement, key], index) =>
            item(Object.keys(labels)[index], prompt, statement, key));
    }

    function bankItems(lesson, title, support) {
        const knowledge = lesson.knowledge || 'Se urmărește corectitudinea informațiilor predate.';
        const words = lesson.vocab || [];
        const first = words[0];
        const second = words[1];
        const tasks = [
            first
                ? item('remember','Scrie ce înseamnă termenul din lecție.',first[0],first[1])
                : item('remember','Notează două informații pe care le-ai învățat la lecție.',title,knowledge),
            item('understand','Explică ideea principală în cuvintele tale și dă un exemplu.',title,knowledge),
            item('create','Construiește o schemă cu trei noțiuni din lecție. Scrie pe două săgeți ce legături ai descoperit.',
                title,'Trei noțiuni corecte, două legături denumite și explicate.')
        ];
        tasks.push(item('apply', 'Folosește o regulă sau un criteriu din lecție în exemplul propus de profesor. Arată pasul în care îl folosești.',
            title, 'Exemplul nou e rezolvat folosind adecvat regula sau criteriul ales.'));
        if (first && second) tasks.push(item('analyze','Compară noțiunile. Scrie ce rol are fiecare și cum se leagă între ele în această lecție.',
            first[0] + ' și ' + second[0],first.join(' — ') + '. ' + second.join(' — ') + '. Legătura trebuie să fie susținută prin explicație.'));
        if (lesson.debate) tasks.push(item('evaluate', 'Susține o poziție. Folosește două criterii din lecție ca să explici de ce o consideri potrivită.', lesson.debate,
            'Poziția este clară, cele două criterii sunt relevante, iar elevul le leagă de verdict.'));
        if (support === 'guided' && second) {
            tasks.push(item('remember', 'Numește termenul descris.', second[1], second[0]));
        }
        return tasks;
    }

    const contexts = {
        'Matematică': ['o regulă sau un reper numeric','un calcul, o măsură sau o reprezentare','un exercițiu de același fel','doi pași ai rezolvării','o rezolvare și o probă','o problemă cu date și întrebare'],
        'Limba română': ['o noțiune sau o regulă','un exemplu din text','un enunț nou','două exemple din text','o interpretare și o dovadă','un enunț sau un fragment'],
        'Științe': ['o noțiune observată','un fenomen','o observație nouă','două observații','o explicație și o dovadă','o fișă de observație'],
        'Educație civică': ['o regulă studiată','o situație discutată','o situație asemănătoare','două moduri de a reacționa','o decizie și consecințele ei','un dialog cu o soluție'],
        'Istorie': ['un fapt, o dată sau un personaj','un eveniment studiat','o sursă sau o axă a timpului','două evenimente ori surse','o afirmație și o dovadă din lecție','o axă a timpului cu explicații'],
        'Geografie': ['un termen sau un loc','un simbol ori un fenomen','o hartă sau o schiță','două locuri sau două reprezentări','o afirmație și un reper din hartă','o schiță cu legendă'],
        'AVAP': ['un material sau o tehnică','un efect vizual','un detaliu realizat prin tehnica lecției','două variante de compoziție','o alegere de culoare sau material','o schiță proprie'],
        'Muzică și mișcare': ['un element muzical','un ritm sau un gest','un model ritmic scurt','două fragmente sau două mișcări','o interpretare și un criteriu muzical','un model ritmic'],
        'Dezvoltare personală': ['o idee discutată','o reacție la o situație','o situație asemănătoare','două reacții posibile','o reacție și urmările ei','un mesaj sau un dialog'],
        'Educație fizică': ['o regulă de lucru','o mișcare învățată','o secvență exersată la clasă','două moduri de execuție discutate','o execuție în raport cu două repere','un traseu simplu pe hârtie'],
        'Religie': ['o idee discutată','un exemplu din lecție','o situație apropiată','două fapte sau exemple','o alegere argumentată','un dialog scurt'],
        'Șah': ['o regulă studiată','o mutare sau o poziție studiată','o poziție nouă pe tablă','două mutări posibile','o decizie de joc','o poziție proprie pe tablă']
    };

    function scaffold(title, subject, grade) {
        const [fact, example, practice, compare, judge, create] = contexts[subject] || [
            'o informație', 'un exemplu', 'o cerință practică', 'două exemple', 'o soluție și o dovadă', 'un produs scurt'
        ];
        const response = grade === 'CP' ? 'Răspunde oral sau prin desen.' : '';
        return [
            item('remember', `Numește ${fact} din lecție. ${response}`.trim(), title,
                'Răspuns corect și legat de conținutul predat.'),
            item('understand', `Explică în cuvintele tale ${example} discutat la clasă. ${response}`.trim(), title,
                'Explicația redă ideea cu propriile cuvinte și face legătura cu lecția.'),
            item('apply', `Folosește regula sau procedeul învățat pentru ${practice}. ${response}`.trim(),
                title + ' · Exemplul de lucru este dat de profesor.', 'Elevul aplică procedeul potrivit și îndeplinește cerința.'),
            item('analyze', `Compară ${compare} prezentate la clasă. Arată o asemănare și o diferență. ${response}`.trim(), title,
                'Compară pe aceeași bază. Numește o asemănare și o diferență, cu exemple.'),
            item('evaluate', `Analizează ${judge} din exemplele profesorului. Spune dacă alegerea este potrivită și explică de ce. ${response}`.trim(), title,
                'Verdict clar, sprijinit pe un criteriu din lecție ori pe o dovadă concretă.'),
            item('create', `Realizează ${create} pe tema lecției. Include două idei pe care le-ai învățat.`, title,
                'Produs propriu, coerent, care folosește corect cel puțin două idei din lecție.')
        ];
    }

    const models = {
        'Împărțirea prin distribuire': distribution, 'Metoda grafică': segments,
        'Perimetrul': perimeter, 'Ordinea operațiilor': operationOrder,
        'Adunarea cu trecere peste ordin (0–20)': makeTen
    };

    function getPack({title, subject, grade, support, lesson}) {
        if (Object.hasOwn(models, title)) return {tasks:models[title](support), kind:'authored', source:problemSources[title]};
        if (subject === 'Limba română' && Object.hasOwn(grammar, title)) return {tasks:grammarItems(title), kind:'authored'};
        if (lesson) return {tasks:bankItems(lesson, title, support), kind:'bank'};
        return {tasks:scaffold(title, subject, grade), kind:'guided'};
    }

    window.ATELIER_BLOOM = {labels, getPack};
})();
