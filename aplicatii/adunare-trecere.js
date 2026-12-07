(function (root) {
  'use strict';
  const ORDER = Object.freeze([0, 5, 1, 6, 2, 7, 3, 8, 4, 9]);
  const DEMONSTRATION = [7, 6];
  const EXAMPLES = [[6, 5], [7, 5], DEMONSTRATION, [8, 6], [7, 8], [9, 7], [8, 9], [9, 9], [9, 10]];
  function valid(a,b) { return Number.isInteger(a)&&Number.isInteger(b)&&a>=1&&a<=9&&b>=1&&b<=10&&a+b>=11&&a+b<=19; }
  const ALL = [];
  for (let a=1;a<=9;a++) for (let b=1;b<=10;b++) if (valid(a,b)) ALL.push([a,b]);
  function shuffledItems(random = Math.random) {
    const list = ALL.slice();
    for (let i=list.length-1;i>0;i--) {
      const j = Math.floor(random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    const seen = new Set();
    return list.filter(([a,b])=>{
      const sum = a+b;
      if (seen.has(sum)) return false;
      seen.add(sum);
      return true;
    }).slice(0,5);
  }
  function create(a,b) {
    if (!valid(a,b)) throw new RangeError('Primul termen trebuie să fie între 1 și 9, al doilea între 1 și 10, iar suma între 11 și 19.');
    return {a,b,moved:[],remaining:Array.from({length:b},(_,i)=>'p'+i),solved:false};
  }
  function ready(s) { return s.a+s.moved.length===10; }
  function transfer(s,id) {
    if (ready(s)||s.solved) return false;
    const index=s.remaining.indexOf(id);if(index<0)return false;
    s.remaining.splice(index,1);s.moved.push(id);return true;
  }
  function frames(s) {
    const first=Array(10).fill(null),second=Array(10).fill(null);
    for(let i=0;i<s.a;i++)first[ORDER[i]]={id:'b'+i,kind:'bean'};
    s.moved.forEach((id,i)=>{first[ORDER[s.a+i]]={id,kind:'pasta'};});
    s.remaining.forEach((id,i)=>{second[ORDER[i]]={id,kind:'pasta'};});
    return {first,second};
  }
  function options(a,b) {
    const answer=a+b,values=[...new Set([answer,answer-1,answer+1,10])];
    for(let n=1;values.length<4;n++)if(!values.includes(n))values.push(n);
    const shift=(a+2*b)%4;return values.slice(shift).concat(values.slice(0,shift));
  }
  function answer(s,n) { if(!ready(s)||s.solved)return {accepted:false}; const correct=n===s.a+s.b;if(correct)s.solved=true;return {accepted:true,correct}; }
  function newExam(items,code) {
    if(items.length!==5||!items.every(x=>valid(x[0],x[1])))throw new RangeError('Evaluarea cere cinci exemple valide.');
    return {items:items.map(x=>x.slice()),code:code||'',index:0,answers:[],pending:false,finished:false,saved:false};
  }
  function record(exam,value) {
    if(exam.finished||exam.pending||!Number.isInteger(value)||value<0||value>20)return false;
    const [a,b]=exam.items[exam.index];exam.answers.push({a,b,value,correct:value===a+b});exam.pending=true;return true;
  }
  function next(exam) {
    if(exam.finished||!exam.pending)return false;
    if(exam.index===4)exam.finished=true;else {exam.index++;exam.pending=false;}
    return true;
  }
  function score(exam) { return exam.finished ? exam.answers.filter(x=>x.correct).length*20 : null; }
  const API={ORDER,EXAMPLES,ALL,valid,create,ready,transfer,frames,options,answer,newExam,record,next,score,shuffledItems};
  if(typeof module==='object'&&module.exports)module.exports=API;
  root.EPSAddition=API;
  if(typeof document==='undefined')return;
  const $=id=>document.getElementById(id),storeKey='eps-addition-20-results-v1';
  let mode='discover',state=create(...DEMONSTRATION),practiceIndex=0,exam=null,lastMoved=null;
  const select=$('example-select');
  EXAMPLES.forEach(([a,b],i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=a+' + '+b;select.append(o);});
  select.value=String(EXAMPLES.indexOf(DEMONSTRATION));
  document.querySelectorAll('.print-frame').forEach(el=>{for(let i=0;i<10;i++)el.append(document.createElement('span'));});
  function objectNode(item) {
    const wrap=document.createElement('span');wrap.className='object '+item.kind;wrap.dataset.objectId=item.id;wrap.setAttribute('aria-hidden','true');
    const img=document.createElement('img');img.alt='';img.src='img/realiste/'+(item.kind==='bean'?'bob-fasole.webp':'pasta-penne.webp');img.draggable=false;
    img.addEventListener('load',()=>img.classList.add('loaded'));img.addEventListener('error',()=>img.remove());
    const fallback=document.createElement('span');fallback.className='fallback';wrap.append(img,fallback);return wrap;
  }
  function drawFrame(el,items,source) {
    el.replaceChildren();items.forEach((item,i)=>{
      const interactive=source&&item&&item.kind==='pasta',cell=document.createElement(interactive?'button':'div');cell.className='cell'+(item?'':' empty');
      if(item&&item.id===lastMoved&&!source)cell.classList.add('just-moved');
      if(interactive){cell.type='button';cell.disabled=ready(state)||state.solved;cell.dataset.pastaId=item.id;cell.setAttribute('aria-label','Mută pasta '+(Number(item.id.slice(1))+1)+' în primul cadru');cell.addEventListener('click',()=>movePasta(item.id));}
      else cell.setAttribute('aria-label',item?(item.kind==='bean'?'Un bob de fasole':'O pastă'):'Căsuță liberă');
      if(item)cell.append(objectNode(item));el.append(cell);
    });
  }
  function feedback(message,kind) {$('learn-feedback').textContent=message;$('learn-feedback').className='feedback '+(kind||'');}
  function renderLearn() {
    $('learn-title').textContent=mode==='practice'?'Exersez, obiect cu obiect':'Descoperim împreună';
    $('progress').textContent=mode==='practice'?'Adunarea '+(practiceIndex+1)+' din '+EXAMPLES.length:'Un obiect în fiecare căsuță';
    $('example-controls').hidden=mode==='practice';$('discovery-actions').hidden=mode!=='discover';
    $('expression').textContent=state.a+' + '+state.b+' = '+(state.solved?state.a+state.b:'?');
    const isReady=ready(state),remaining=state.remaining.length;
    $('instruction').textContent=state.solved?'Ai făcut o zece și ai numărat obiectele rămase.':isReady?'Primul cadru este plin. Numără zecele și obiectele rămase, apoi alege suma.':'Apasă pe câte o pastă din al doilea cadru. Mut-o în primul cadru până când acesta este plin.';
    const f=frames(state);drawFrame($('first-frame'),f.first,false);drawFrame($('second-frame'),f.second,true);
    $('first-count').textContent=(state.a+state.moved.length)+' din 10 căsuțe';$('second-count').textContent=remaining+' '+(remaining===1?'pastă':'paste');
    const decomp=$('decomposition');decomp.replaceChildren();
    if(!state.moved.length)decomp.textContent='Câte căsuțe libere vezi în primul cadru?';
    else {const p=document.createElement('p');p.textContent=state.b+' = '+state.moved.length+' + '+remaining;decomp.append(p);
      if(isReady){const p2=document.createElement('p');p2.textContent=state.a+' + '+state.moved.length+' + '+remaining+' = 10 + '+remaining+' = '+(state.solved?state.a+state.b:'?');decomp.append(p2);}}
    $('demo-step').disabled=isReady||state.solved;$('show-result').hidden=!isReady||state.solved;
    $('answer-section').hidden=!isReady;$('answer-options').replaceChildren();
    if(isReady)options(state.a,state.b).forEach(n=>{const b=document.createElement('button');b.type='button';b.textContent=String(n);b.disabled=state.solved;if(state.solved&&n===state.a+state.b)b.className='chosen';b.addEventListener('click',()=>{const r=answer(state,n);if(!r.accepted)return;if(r.correct){globalThis.EPS_levelFireworks?.();feedback('Corect! '+state.a+' + '+state.b+' = '+n+'.','success');renderLearn();}else{state.miss=(state.miss||0)+1;const r=state.remaining.length;feedback(state.miss===1?'Mai numără: ai o zece în primul cadru și '+r+' obiecte în al doilea. Poți încerca din nou.':'💡 O zece și încă '+r+' unități. Pornește de la 10 și numără înainte.','retry');}});$('answer-options').append(b);});
    $('next-example').hidden=!state.solved;$('next-example').textContent=mode==='practice'&&practiceIndex===EXAMPLES.length-1?'Reiau seria':'Următoarea adunare';
  }
  function movePasta(id) {
    if(!transfer(state,id))return;lastMoved=id;feedback(ready(state)?'Ai completat zecele. Acum poți alege rezultatul.':'Ai mutat o pastă. Numărul total de obiecte a rămas același.');renderLearn();
    if(!ready(state)){const nextButton=$('second-frame').querySelector('button:not(:disabled)');if(nextButton)nextButton.focus({preventScroll:true});}
    else $('answer-options').querySelector('button').focus({preventScroll:true});
  }
  function load(a,b) {state=create(a,b);lastMoved=null;feedback('');renderLearn();}
  function switchMode(newMode) {
    mode=newMode;document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
    $('page-title').textContent=mode==='evaluation'?'Adunări: evaluare':'Facem mai întâi zece';
    $('page-intro').textContent=mode==='evaluation'?'Cinci adunări. Scrie rezultatele, apoi vezi cum te-ai descurcat.':'Mutăm obiectele, completăm primul cadru și descoperim suma.';
    $('learn-panel').hidden=mode==='evaluation';$('evaluation-panel').hidden=mode!=='evaluation';
    if(mode==='practice'){practiceIndex=0;load(...EXAMPLES[0]);}else if(mode==='discover')load(...EXAMPLES[Number(select.value)]);
    else {exam=null;$('evaluation-setup').hidden=false;$('evaluation-work').hidden=true;$('evaluation-result').hidden=true;showSaved();}
  }
  document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>switchMode(b.dataset.mode)));
  $('load-example').addEventListener('click',()=>load(...EXAMPLES[Number(select.value)]));
  $('demo-step').addEventListener('click',()=>movePasta(state.remaining[0]));
  $('show-result').addEventListener('click',()=>{if(!ready(state)||mode!=='discover')return;answer(state,state.a+state.b);feedback('Unele paste au completat zecele, celelalte au rămas în al doilea cadru.','success');renderLearn();});
  $('reset-example').addEventListener('click',()=>load(state.a,state.b));
  $('next-example').addEventListener('click',()=>{if(!state.solved)return;if(mode==='practice'){practiceIndex=(practiceIndex+1)%EXAMPLES.length;load(...EXAMPLES[practiceIndex]);}else {select.value=String((Number(select.value)+1)%EXAMPLES.length);load(...EXAMPLES[Number(select.value)]);}});
  $('custom-example').addEventListener('submit',event=>{event.preventDefault();const a=Number($('term-a').value),b=Number($('term-b').value);if(!valid(a,b)){$('custom-feedback').textContent='Alege primul termen între 1 și 9 și al doilea între 1 și 10. Suma trebuie să fie între 11 și 19.';return;}$('custom-feedback').textContent='Exemplul ales: '+a+' + '+b+'.';switchMode('discover');load(a,b);});
  $('print-sheet').addEventListener('click',()=>window.print());
  function lockModes(locked) {document.querySelectorAll('[data-mode]').forEach(b=>b.disabled=locked);}
  $('start-evaluation').addEventListener('click',()=>{exam=newExam(shuffledItems(),$('pupil-code').value.trim());$('evaluation-setup').hidden=true;$('evaluation-result').hidden=true;$('evaluation-work').hidden=false;lockModes(true);renderExam();});
  function renderExam() {
    const [a,b]=exam.items[exam.index];$('evaluation-progress').textContent='Adunarea '+(exam.index+1)+' din 5';$('evaluation-expression').textContent=a+' + '+b+' = ?';
    $('evaluation-input').value='';$('evaluation-input').disabled=false;$('record-answer').disabled=false;$('evaluation-next').hidden=true;$('evaluation-feedback').textContent='';$('evaluation-input').focus({preventScroll:true});
  }
  $('evaluation-answer').addEventListener('submit',event=>{event.preventDefault();const raw=$('evaluation-input').value.trim();if(!raw||!/^\d+$/.test(raw)){ $('evaluation-feedback').textContent='Scrie un număr întreg între 0 și 20.';return; }if(!exam||!record(exam,Number(raw)))return;$('evaluation-input').disabled=true;$('record-answer').disabled=true;$('evaluation-feedback').textContent='Răspuns înregistrat.';$('evaluation-next').textContent=exam.index===4?'Vezi rezultatul':'Următoarea adunare';$('evaluation-next').hidden=false;$('evaluation-next').focus({preventScroll:true});});
  $('evaluation-next').addEventListener('click',()=>{if(!exam||!next(exam))return;if(exam.finished)finishExam();else renderExam();});
  $('cancel-evaluation').addEventListener('click',()=>{lockModes(false);switchMode('evaluation');});
  function stored() {try {const value=JSON.parse(localStorage.getItem(storeKey)||'[]');return Array.isArray(value)?value:[];}catch{return [];}}
  function showSaved() {const box=$('saved-results');box.replaceChildren();const results=stored();if(!results.length){box.textContent='Nu există încă rezultate păstrate.';return;}results.slice(-10).reverse().forEach(r=>{const p=document.createElement('p');p.textContent=(r.code||'Fără cod')+' · '+r.score+'/100 · '+new Date(r.date).toLocaleDateString('ro-RO');box.append(p);});}
  function finishExam() {
    if(!exam.finished)return;lockModes(false);$('evaluation-work').hidden=true;const result=$('evaluation-result');result.hidden=false;result.replaceChildren();
    const h=document.createElement('h3');h.textContent='Evaluare încheiată';const points=document.createElement('p');points.className='score';points.textContent=score(exam)+' / 100 puncte';result.append(h,points);
    const summary=document.createElement('p');summary.textContent=exam.answers.filter(x=>x.correct).length+' răspunsuri corecte din 5. Fiecare răspuns corect valorează 20 de puncte.';result.append(summary);
    const list=document.createElement('ol');list.className='result-list';exam.answers.forEach(r=>{const li=document.createElement('li');li.textContent=r.a+' + '+r.b+' = '+(r.a+r.b)+' · Răspunsul tău: '+r.value+' · '+(r.correct?'Corect':'De exersat');const p=document.createElement('p');const need=10-r.a,remain=r.b-need;p.textContent=r.b+' = '+need+' + '+remain+'; '+r.a+' + '+need+' + '+remain+' = 10 + '+remain+' = '+(r.a+r.b);li.append(p);list.append(li);});result.append(list);
    if(!exam.saved){exam.saved=true;if(score(exam)===100)globalThis.EPS_levelFireworks?.();const note=document.createElement('p');note.className='small';try{const data=stored();data.push({code:exam.code,score:score(exam),date:new Date().toISOString(),answers:exam.answers});localStorage.setItem(storeKey,JSON.stringify(data.slice(-50)));note.textContent='Rezultatul a fost păstrat în acest browser.';}catch{note.textContent='Rezultatul este afișat aici; browserul nu a permis păstrarea lui.';}result.append(note);}
    const restart=document.createElement('button');restart.type='button';restart.textContent='Evaluare nouă';restart.addEventListener('click',()=>switchMode('evaluation'));result.append(restart);
  }
  renderLearn();
})(typeof window==='undefined'?globalThis:window);
