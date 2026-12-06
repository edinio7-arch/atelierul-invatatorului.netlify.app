(function(root,factory){
  'use strict';
  const core=factory();
  if(typeof module==='object'&&module.exports)module.exports=core;
  if(root)root.UnknownTermMath=core;
  if(!root||!root.document)return;
  const app=root.document.getElementById('app');if(!app)return;
  const STORAGE='eps-termen-necunoscut-results-v1';
  const labels={term:'Termenul necunoscut',minuend:'Descăzutul necunoscut',subtrahend:'Scăzătorul necunoscut'};
  const poems={
    term:{verse:'TERMEN 1, TERMEN 2\nVino să te joci cu noi.\nPe unul dacă nu-l știm,\nPrin SCĂDERE îi găsim.',formula:'T1 + T2 = S/T\nT1 = S - T2\nT2 = S - T1',note:'Aici S/T înseamnă sumă sau total. Bara nu arată o împărțire. T1 și T2 sunt cei doi termeni.'},
    minuend:{verse:'DESCĂZUTUL, frățioare,\nLa scădere-i cel mai mare\nȘi-l aflăm prin ADUNARE.',formula:'D - S = R\nD = R + S',note:'Aici D înseamnă descăzut, S înseamnă scăzător, iar R înseamnă rest. În această formulă, S nu este suma.'},
    subtrahend:{verse:'SCĂZĂTORUL de nu-l știm\nPrin SCĂDERE îl găsim.',formula:'D - S = R\nS = D - R',note:'Aici D înseamnă descăzut, S înseamnă scăzător, iar R înseamnă rest. În această formulă, S nu este suma.'}
  };
  const examples={
    term:{context:'Într-o cutie sunt câteva creioane. Mai punem 6 creioane și acum sunt 14. Câte creioane erau la început?',problem:core.makeProblem('term',8,6,'t1'),conclusion:'La început erau 8 creioane.'},
    minuend:{context:'Mara avea câteva jetoane. Oferă 5 jetoane unui coleg și îi rămân 7. Câte jetoane avea la început?',problem:core.makeProblem('minuend',7,5),conclusion:'Mara avea 12 jetoane.'},
    subtrahend:{context:'Pe un raft sunt 15 cărți. Luăm câteva cărți, iar pe raft rămân 9. Câte cărți am luat?',problem:core.makeProblem('subtrahend',9,6),conclusion:'Am luat 6 cărți.'}
  };
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let view='balance',category='term',range=20,code='',session=null,historyFilter='all',storageMessage='',balanceGuess=0;
  function readResults(){try{const data=JSON.parse(localStorage.getItem(STORAGE)||'[]');return Array.isArray(data)?data.filter(x=>x&&typeof x.id==='string'&&typeof x.code==='string'&&Number.isInteger(x.score)&&x.score>=0&&x.score<=10&&x.max===10&&Number.isFinite(Date.parse(x.date))).slice(-100):[];}catch(e){return [];}}
  function saveResult(){
    const result={id:session.id,code:session.code,date:new Date().toISOString(),range:session.range,score:core.score(session),max:10,answers:session.answers.map((a,i)=>({kind:session.problems[i].kind,equation:core.equationText(session.problems[i]),chosen:a.choice,answer:session.problems[i].answer,correct:a.correct}))};
    try{const results=readResults().filter(x=>x.id!==result.id);results.push(result);localStorage.setItem(STORAGE,JSON.stringify(results.slice(-100)));storageMessage='Rezultatul a fost salvat în acest browser, pe acest dispozitiv.';}
    catch(e){storageMessage='Rezultatul este afișat aici, dar browserul nu a permis salvarea. Notează punctajul înainte să închizi pagina.';}
  }
  function poem(kind,source){const p=poems[kind];return `<div class="poem-card"><pre class="poem">${esc(p.verse)}</pre><pre class="poem-formula">${esc(p.formula)}</pre><p class="notation">${esc(p.note)}</p><p class="source">Versuri oferite de Eduard Plăvițu.${source?'<a href="https://www.facebook.com/groups/1496965330603222/permalink/3180005568965848/" target="_blank" rel="noopener noreferrer">Postarea indicată de profesor</a>':''}</p></div>`;}
  function categoryButtons(){return `<div class="category-grid" role="group" aria-label="Alege ce exersezi">${Object.keys(labels).map(k=>`<button type="button" class="category-card" data-category="${k}" aria-pressed="${category===k}"><b>${labels[k]}</b><span>${k==='term'?'La adunare: primul sau al doilea termen':k==='minuend'?'Numărul din care scădem':'Numărul pe care îl scădem'}</span><span class="tiny-equation" aria-hidden="true">${k==='term'?'? + 6 = 14':k==='minuend'?'? − 5 = 7':'15 − ? = 9'}</span></button>`).join('')}</div>`;}
  function rangeField(){return `<label for="number-range">Numere până la<select id="number-range"><option value="10" ${range===10?'selected':''}>10</option><option value="20" ${range===20?'selected':''}>20</option><option value="100" ${range===100?'selected':''}>100</option></select><small>Operații cu numere naturale, în intervalul ales.</small></label>`;}
  function equation(p){const values=core.equationParts(p);return `<div class="equation" role="group" aria-label="${esc(core.equationSpoken(p))}">${values.map(v=>v==='?'?'<span class="unknown" aria-hidden="true">?</span>':`<span aria-hidden="true">${v}</span>`).join('')}</div>`;}
  function go(next){if(session&&session.phase==='running'&&session.mode==='assessment')return;view=next;render();app.focus({preventScroll:true});}
  function render(){
    const assessment=!!(session&&session.mode==='assessment'&&session.phase==='running');
    document.body.classList.toggle('is-assessment',assessment);
    document.getElementById('main-nav').hidden=assessment;
    document.getElementById('back-to-apps').hidden=assessment;
    document.querySelectorAll('[data-view]').forEach(b=>{if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
    if(view==='balance')renderBalance();else if(view==='learn')renderLearn();else if(view==='practice')renderPractice();else if(view==='assessment')renderAssessment();else if(view==='run')renderRun();else if(view==='summary')renderSummary();else renderHistory();
  }
  function renderBalance(){
    const b=core.balanceState(category,balanceGuess);
    const text={
      term:{question:'? + 5 = 12',model:'În stânga avem 5 jetoane și adăugăm jetoanele pentru numărul necunoscut. În dreapta sunt 12.',link:'Am completat 5 până la 12. Termenul necunoscut se află scăzând termenul cunoscut din sumă: 12 − 5 = 7.'},
      minuend:{question:'? − 5 = 7',model:'Reunim ce s-a scăzut cu ce a rămas: numărul necunoscut = 7 + 5. În dreapta punem cele 7 jetoane rămase și cele 5 luate; în stânga reconstruim numărul de la început.',link:'Am reunit restul cu scăzătorul. Descăzutul se află prin adunare: 7 + 5 = 12.'},
      subtrahend:{question:'12 − ? = 7',model:'Reunim ce a rămas cu ce s-a luat: 12 = 7 + numărul necunoscut. În stânga sunt 12 jetoane; în dreapta completăm cele 7 rămase până la 12.',link:'Am aflat câte jetoane lipseau din cele 12. Scăzătorul se află scăzând restul din descăzut: 12 − 7 = 5.'}
    }[category];
    const tokens=(n,trial)=>Array.from({length:n},()=>`<i class="balance-token ${trial?'trial':''}" aria-hidden="true"></i>`).join('');
    const pan=(side)=>{const trial=b.guessSide===side,known=side==='left'?b.leftFixed:b.rightFixed,total=side==='left'?b.left:b.right;
      const sum=category==='minuend'&&side==='right'?'7 + 5 = 12':trial?(known?known+' + '+balanceGuess+' = '+total:String(balanceGuess)):String(known);
      return `<div class="balance-hanger ${side}"><span class="balance-chain"></span><div class="balance-pan"><span class="pan-name">${side==='left'?'Stânga':'Dreapta'}</span><div class="balance-tokens" aria-hidden="true">${tokens(known,false)}${trial?tokens(balanceGuess,true):''}</div><span class="balance-sum">${sum}</span></div></div>`;};
    const status=b.balanced?'Balanța este în echilibru. Cele două talere au câte '+b.left+' jetoane.':b.direction==='left'?'Talerul stâng este mai greu și coboară.':'Talerul drept este mai greu și coboară.';
    app.innerHTML=`<section class="panel"><p class="eyebrow">Predare · Descoperim cu balanța</p><h2>Ce păstrează cele două talere în echilibru?</h2><p class="section-intro">Un jeton are aceeași greutate pe oricare taler. Adaugă sau scoate câte un jeton pentru numărul necunoscut, până când talerele se echilibrează.</p>${categoryButtons()}<h3 class="balance-question">${text.question}</h3><p class="balance-model">${text.model}</p><div class="balance-legend"><span><i class="legend-token"></i>Jetoane cunoscute</span><span><i class="legend-token trial"></i>Încercarea pentru numărul necunoscut</span></div><div class="balance-shell" role="img" aria-label="${esc('Balanță: stânga '+b.left+' jetoane, dreapta '+b.right+' jetoane. '+status)}" style="--beam-angle:${b.angle}deg"><div class="balance-base"></div><div class="balance-pole"></div><div class="balance-beam">${pan('left')}${pan('right')}</div><span class="balance-pivot" aria-hidden="true"></span></div><div class="balance-controls" role="group" aria-label="Jetoanele pentru numărul necunoscut"><button type="button" aria-label="Scoate un jeton" data-action="balance-minus" ${balanceGuess===0?'disabled':''}><span aria-hidden="true">−</span> Un jeton</button><p><span>Încercarea mea</span><strong>${balanceGuess}</strong><small>jetoane pentru numărul necunoscut</small></p><button type="button" aria-label="Adaugă un jeton" data-action="balance-plus" ${balanceGuess===20?'disabled':''}><span aria-hidden="true">+</span> Un jeton</button></div><p class="balance-status ${b.balanced?'balanced':''}" role="status">${status}</p>${b.balanced?`<p><strong>Cum ai gândit?</strong> Explică de ce balanța s-a echilibrat. Ai putea afla numărul fără să adaugi jetoanele unul câte unul? Verifică ideea ta în operația de la început.</p><details class="teacher-note"><summary>Compară ideea ta cu un model de calcul</summary><p class="explanation">${text.link}</p></details><div class="actions"><button class="primary" type="button" data-view="learn">Leagă descoperirea de versuri</button><button type="button" data-action="balance-reset">Încerc din nou cu balanța</button></div>`:'<p class="quiet">Jetoanele colorate arată doar încercarea ta. Numărul necunoscut este găsit atunci când talerele se echilibrează.</p>'}<details class="teacher-note"><summary>Cum lucrăm cu balanța reală</summary><p>Folosiți jetoane identice și două talere echilibrate când sunt goale. Un jeton reprezintă o unitate. Așezați cantitățile cunoscute ca în modelul de mai sus, apoi adăugați sau scoateți pe talerul indicat câte un jeton pentru numărul necunoscut. Copiii anticipează ce taler va coborî, numără și verifică. La egalitate, numărați jetoanele adăugate și puneți numărul găsit în operația inițială.</p><p>La descăzut și scăzător, talerele arată adunarea echivalentă explicată mai sus. Ele nu arată că am pus „minus jetoane” pe un taler. După explorare, legați descoperirea de versuri și de exemplul rezolvat.</p></details></section>`;
  }
  function renderLearn(){const e=examples[category];app.innerHTML=`<section class="panel"><p class="eyebrow">Învăț pas cu pas</p><h2>Cum aflăm numărul care lipsește?</h2><p class="section-intro">Alegem tipul operației, spunem versurile și urmărim un exemplu rezolvat.</p>${categoryButtons()}<div class="learning-grid">${poem(category,true)}<div class="example"><h3>Un exemplu din viața clasei</h3><p class="context">${e.context}</p>${equation(e.problem)}<p class="calculation">${core.solutionText(e.problem)}</p><p class="explanation">${core.ruleText(e.problem)} ${e.conclusion}</p><p class="quiet">Verificăm: ${core.checkText(e.problem)}.</p></div></div><details class="teacher-note"><summary>Precizare pentru profesor</summary><p>În formulele versurilor, S înseamnă sumă la adunare și scăzător la scădere. S/T se citește „sumă sau total”. În exercițiile de pornire, scăzătorul și restul sunt pozitive: descăzutul este strict mai mare decât fiecare. În numerele naturale, dacă unul dintre ele este 0, descăzutul poate fi egal cu celălalt.</p></details><div class="actions"><button type="button" class="primary" data-view="practice">Exersez acest tip</button><button type="button" data-view="assessment">Merg la evaluare</button></div></section>`;}
  function renderPractice(){app.innerHTML=`<section class="panel"><p class="eyebrow">Exersez</p><h2>Încerc, apoi verific.</h2><p class="section-intro">Cinci exerciții, în ritmul tău. Poți deschide versurile. După fiecare alegere, vezi explicația și verificarea.</p>${categoryButtons()}<div class="form-grid">${rangeField()}</div><div class="actions"><button type="button" class="primary" data-action="start-practice">Încep cele 5 exerciții</button><button type="button" data-view="learn">Revăd exemplul</button></div></section>`;}
  function renderAssessment(){app.innerHTML=`<section class="panel"><p class="eyebrow">Evaluare</p><h2>10 întrebări. Lucrezi în ritmul tău.</h2><p class="section-intro">Vei afla termeni ai adunării, descăzuți și scăzători. Fiecare răspuns corect valorează un punct.</p><ul class="rules"><li>Alegi un singur răspuns la fiecare întrebare.</li><li>Nu sunt afișate versuri, indicii sau soluții în timpul evaluării.</li><li>Primești punctajul și explicațiile după toate cele 10 întrebări.</li></ul><div class="form-grid">${rangeField()}<label for="student-code">Codul elevului <span class="quiet">(opțional)</span><input id="student-code" type="text" maxlength="32" autocomplete="off" placeholder="De exemplu: A12" value="${esc(code)}"><small>Poți folosi inițiale sau un cod. Rămâne pe acest dispozitiv.</small></label></div><div class="actions"><button type="button" class="primary" data-action="start-assessment">Încep evaluarea</button></div></section>`;}
  function start(mode){
    const count=mode==='assessment'?10:5;
    const problems=core.generateSet({mode,category,max:range,count});
    session=core.createSession(problems,{mode,code,range});storageMessage='';view='run';render();app.focus({preventScroll:true});
  }
  function renderRun(){
    const p=session.problems[session.index],answer=session.answers[session.index],assess=session.mode==='assessment';
    app.innerHTML=`<section class="panel"><div class="run-top"><p>${assess?'Evaluare':'Exersare'} · Întrebarea ${session.index+1} din ${session.problems.length}</p><button type="button" data-action="stop">${assess?'Închid evaluarea':'Oprire'}</button></div><div class="progress-track" role="progressbar" aria-label="Întrebări încheiate" aria-valuemin="0" aria-valuemax="${session.problems.length}" aria-valuenow="${session.index}"><div class="progress-fill" style="width:${session.index/session.problems.length*100}%"></div></div><h2 class="task-heading">Alege numărul care lipsește.</h2>${equation(p)}<p class="answer-label">Atinge sau apasă un răspuns.</p><div class="choices" role="group" aria-label="Răspunsuri">${p.options.map(n=>`<button type="button" class="choice ${answer&&answer.choice===n?'selected':''}" data-answer="${n}" aria-pressed="${!!(answer&&answer.choice===n)}" ${answer?'disabled':''}>${n}</button>`).join('')}</div>${answer?`<div class="feedback ${assess?'':answer.correct?'good':'retry'}" role="status"><strong>${assess?'Răspuns înregistrat.':answer.correct?'Ai găsit numărul!':'Mai exersăm împreună.'}</strong>${assess?'Poți continua. Vei vedea rezultatul la final.':`<p class="calculation">${core.solutionText(p)}</p><p>${core.ruleText(p)}</p><p>Verificăm: ${core.checkText(p)}.</p>`}</div><div class="actions run-actions"><button type="button" class="primary" data-action="next">${session.index===session.problems.length-1?'Vezi rezultatul':'Următoarea întrebare'}</button></div>`:''}${assess?'':`<details class="support"><summary>Versurile mă ajută</summary>${poem(p.kind,false)}</details>`}</section>`;
  }
  function renderSummary(){const points=core.score(session),assess=session.mode==='assessment';app.innerHTML=`<section class="panel"><p class="eyebrow">${assess?'Evaluare încheiată':'Exersare încheiată'}</p><h2>${assess?'Acesta este rezultatul tău.':'Ai încheiat cele 5 exerciții.'}</h2><div class="score-wrap"><p class="score">${points}<span> / ${session.problems.length}</span></p><div><p>${points} ${points===1?'răspuns corect':'răspunsuri corecte'} din ${session.problems.length}.</p>${assess&&session.code?`<p>Cod elev: <strong>${esc(session.code)}</strong></p>`:''}</div></div>${assess?`<p class="storage-note" role="status">${esc(storageMessage)}</p>`:''}<h3>Privește răspunsurile și verificarea.</h3><ol class="review-list">${session.problems.map((p,i)=>{const a=session.answers[i];return `<li><div class="review-head"><span class="review-equation">${i+1}. ${core.equationText(p)}</span><span class="badge ${a.correct?'':'retry'}">${a.correct?'Corect':'De reluat'} · ${a.correct?1:0} p.</span></div><p>Ai ales <strong>${a.choice}</strong>. Numărul căutat este <strong>${p.answer}</strong>.</p><p>${core.solutionText(p)}. ${core.ruleText(p)}</p><p class="quiet">Verificăm: ${core.checkText(p)}.</p></li>`;}).join('')}</ol><div class="actions"><button type="button" class="primary" data-action="repeat">${assess?'O nouă evaluare':'Exersez din nou'}</button><button type="button" data-view="learn">Revăd explicațiile</button>${assess?'<button type="button" data-view="history">Rezultatele elevilor</button>':''}</div></section>`;}
  function renderHistory(){
    const all=readResults().reverse(),codes=[...new Set(all.map(x=>x.code))].sort((a,b)=>a.localeCompare(b,'ro'));
    if(historyFilter!=='all'&&!codes.includes(historyFilter.slice(5)))historyFilter='all';
    const rows=historyFilter==='all'?all:all.filter(x=>x.code===historyFilter.slice(5));
    app.innerHTML=`<section class="panel"><p class="eyebrow">Pentru profesor</p><h2>Rezultatele evaluărilor</h2><p class="section-intro">Ultimele 100 de evaluări încheiate în acest browser. Selectează un cod pentru a vedea încercările unui elev. Rezultatele fără cod sunt grupate separat.</p><label class="filter-label" for="result-filter">Elev / cod<select id="result-filter"><option value="all" ${historyFilter==='all'?'selected':''}>Toți elevii</option>${codes.map(c=>`<option value="code:${esc(c)}" ${historyFilter==='code:'+c?'selected':''}>${esc(c||'Fără cod')}</option>`).join('')}</select></label>${rows.length?`<div class="table-wrap"><table><caption class="quiet">${rows.length} ${rows.length===1?'evaluare':'evaluări'} ${historyFilter==='all'?'salvate':'pentru codul ales'}</caption><thead><tr><th scope="col">Elev / cod</th><th scope="col">Data</th><th scope="col">Numere până la</th><th scope="col">Punctaj</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.code||'Fără cod')}</td><td>${esc(new Date(r.date).toLocaleString('ro-RO',{dateStyle:'short',timeStyle:'short'}))}</td><td>${Number.isInteger(r.range)?r.range:'—'}</td><td><strong>${r.score} / 10</strong></td></tr>`).join('')}</tbody></table></div>`:'<p class="storage-note">Nu există încă evaluări salvate pentru această selecție.</p>'}<p class="storage-note">Salvare locală: datele nu se sincronizează între dispozitive și se pot pierde dacă sunt șterse datele browserului.</p><div class="actions"><button type="button" class="primary" data-view="assessment">Încep o evaluare</button></div></section>`;
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button||button.disabled)return;
    if(button.dataset.view){go(button.dataset.view);return;}
    if(button.dataset.category){if(session&&session.phase==='running'&&session.mode==='assessment')return;category=button.dataset.category;balanceGuess=0;render();return;}
    if(button.dataset.answer!==undefined){if(!session||view!=='run')return;if(core.commit(session,Number(button.dataset.answer))){render();const next=app.querySelector('[data-action="next"]');if(next)next.focus({preventScroll:true});}return;}
    const action=button.dataset.action;
    if(action==='balance-plus'||action==='balance-minus'||action==='balance-reset'){balanceGuess=action==='balance-reset'?0:Math.max(0,Math.min(20,balanceGuess+(action==='balance-plus'?1:-1)));renderBalance();const control=app.querySelector('[data-action="'+action+'"]');if(control&&!control.disabled)control.focus({preventScroll:true});}
    else if(action==='start-practice')start('practice');
    else if(action==='start-assessment')start('assessment');
    else if(action==='next'){if(core.advance(session)){if(session.phase==='finished'){if(session.mode==='assessment')saveResult();if(core.score(session)===session.problems.length)globalThis.EPS_levelFireworks?.();view='summary';}render();app.focus({preventScroll:true});}}
    else if(action==='repeat'){view=session.mode==='assessment'?'assessment':'practice';session=null;render();app.focus({preventScroll:true});}
    else if(action==='stop'){if(session.mode==='assessment')document.getElementById('stop-dialog').showModal();else{session=null;go('practice');}}
    else if(action==='keep-going')document.getElementById('stop-dialog').close();
    else if(action==='stop-confirm'){document.getElementById('stop-dialog').close();session=null;view='assessment';render();app.focus({preventScroll:true});}
  });
  document.addEventListener('change',event=>{if(event.target.id==='number-range')range=Number(event.target.value);if(event.target.id==='result-filter'){historyFilter=event.target.value;renderHistory();}});
  document.addEventListener('input',event=>{if(event.target.id==='student-code')code=event.target.value.trim().slice(0,32);});
  render();
})(typeof window!=='undefined'?window:null,function(){
  'use strict';
  const KINDS=['term','minuend','subtrahend'];
  function balanceState(kind,guess){
    if(!KINDS.includes(kind)||!Number.isInteger(guess)||guess<0||guess>20)throw new RangeError('Invalid balance attempt');
    const guessSide=kind==='subtrahend'?'right':'left';
    const leftFixed=kind==='term'?5:kind==='subtrahend'?12:0;
    const rightFixed=kind==='subtrahend'?7:12;
    const left=leftFixed+(guessSide==='left'?guess:0),right=rightFixed+(guessSide==='right'?guess:0);
    return {guessSide,leftFixed,rightFixed,left,right,angle:Math.max(-12,Math.min(12,(right-left)*1.8)),direction:left===right?'balanced':left>right?'left':'right',balanced:left===right};
  }
  function natural(n){return Number.isInteger(n)&&n>=0&&n<=100;}
  function makeProblem(kind,a,b,unknown='t1'){
    if(!KINDS.includes(kind)||!natural(a)||!natural(b)||a+b>100||kind==='term'&&!['t1','t2'].includes(unknown))throw new RangeError('Invalid natural-number problem');
    const total=a+b;
    if(kind==='term')return {kind,unknown,first:unknown==='t1'?null:a,second:unknown==='t2'?null:b,result:total,answer:unknown==='t1'?a:b};
    if(kind==='minuend')return {kind,unknown:'minuend',first:null,second:b,result:a,answer:total};
    return {kind,unknown:'subtrahend',first:total,second:null,result:a,answer:b};
  }
  function solve(p){if(p.kind==='term')return p.result-(p.first===null?p.second:p.first);if(p.kind==='minuend')return p.result+p.second;if(p.kind==='subtrahend')return p.first-p.result;throw new RangeError('Unknown category');}
  function equationParts(p){return [p.first===null?'?':p.first,p.kind==='term'?'+':'−',p.second===null?'?':p.second,'=',p.result];}
  function equationText(p){return equationParts(p).join(' ');}
  function equationSpoken(p){return equationText(p).replace('?','numărul necunoscut').replace('+','plus').replace('−','minus').replace('=','egal cu');}
  function solutionText(p){if(p.kind==='term')return `${p.result} − ${p.first===null?p.second:p.first} = ${p.answer}`;if(p.kind==='minuend')return `${p.result} + ${p.second} = ${p.answer}`;return `${p.first} − ${p.result} = ${p.answer}`;}
  function ruleText(p){return p.kind==='term'?'Din sumă scădem termenul cunoscut.':p.kind==='minuend'?'Adunăm restul și scăzătorul pentru a afla descăzutul.':'Din descăzut scădem restul pentru a afla scăzătorul.';}
  function checkText(p){return `${p.first===null?p.answer:p.first} ${p.kind==='term'?'+':'−'} ${p.second===null?p.answer:p.second} = ${p.result}`;}
  function shuffle(a,rng){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=Math.min(i,Math.floor(rng()*(i+1)));[out[i],out[j]]=[out[j],out[i]];}return out;}
  function optionsFor(p,max,rng=Math.random){
    if(![10,20,100].includes(max)||p.answer>max)throw new RangeError('Invalid range');
    const set=new Set([p.answer]);
    for(const n of shuffle([p.first,p.second,p.result,p.answer-1,p.answer+1,p.answer-2,p.answer+2,p.answer+10,p.answer-10],rng))if(n!==null&&natural(n)&&n<=max&&set.size<4)set.add(n);
    for(let n=0;set.size<4&&n<=max;n++)set.add(n);
    return shuffle([...set],rng);
  }
  function generateSet({mode='practice',category='term',max=20,count=5,rng=Math.random}={}){
    if(!['practice','assessment'].includes(mode)||!KINDS.includes(category)||![10,20,100].includes(max)||!Number.isInteger(count)||count<1||count>20)throw new RangeError('Invalid set');
    const pattern=[['term','t1'],['minuend'],['term','t2'],['subtrahend'],['term','t1'],['minuend'],['subtrahend'],['term','t2'],['minuend'],['subtrahend']];
    const tasks=[],seen=new Set();
    for(let i=0;i<count;i++){
      const spec=mode==='assessment'?pattern[i%pattern.length]:[category,i%2?'t2':'t1'];let p;
      for(let attempt=0;attempt<100;attempt++){
        const a=1+Math.min(max-2,Math.floor(rng()*(max-1)));const b=1+Math.min(max-a-1,Math.floor(rng()*(max-a)));
        p=makeProblem(spec[0],a,b,spec[1]);if(!seen.has(equationText(p)))break;
      }
      seen.add(equationText(p));p.options=optionsFor(p,max,rng);tasks.push(p);
    }
    return tasks;
  }
  function createSession(problems,{mode='practice',code='',range=20}={}){
    if(!Array.isArray(problems)||!problems.length||!['practice','assessment'].includes(mode)||mode==='assessment'&&problems.length!==10)throw new RangeError('Invalid session');
    for(const p of problems)if(solve(p)!==p.answer||!Array.isArray(p.options)||p.options.length!==4||new Set(p.options).size!==4||!p.options.includes(p.answer))throw new RangeError('Invalid problem options');
    return {id:'tn-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),mode,code:String(code).trim().slice(0,32),range,problems:problems.map(p=>({...p,options:p.options.slice()})),answers:[],index:0,phase:'running'};
  }
  function commit(s,choice){
    if(!s||s.phase!=='running'||s.answers[s.index]||!Number.isInteger(choice)||!s.problems[s.index].options.includes(choice))return false;
    s.answers[s.index]={choice,correct:choice===s.problems[s.index].answer};return true;
  }
  function advance(s){if(!s||s.phase!=='running'||!s.answers[s.index])return false;if(s.index===s.problems.length-1)s.phase='finished';else s.index++;return true;}
  function score(s){return s.answers.reduce((sum,a)=>sum+(a&&a.correct?1:0),0);}
  return {KINDS,balanceState,makeProblem,solve,equationParts,equationText,equationSpoken,solutionText,ruleText,checkText,optionsFor,generateSet,createSession,commit,advance,score};
});
