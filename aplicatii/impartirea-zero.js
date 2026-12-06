(function(root){
  'use strict';
  const DIVISORS=Object.freeze([2,5,0]),ZERO_ATTEMPTS=3;
  function create(divisor){
    if(!DIVISORS.includes(divisor))throw new RangeError('Alege 2, 5 sau 0.');
    return {divisor,remaining:Array.from({length:10},(_,i)=>i),groups:[],steps:0,prediction:null,explained:false};
  }
  function finished(s){return s.divisor===0?s.steps>=ZERO_ATTEMPTS:s.remaining.length===0;}
  function step(s){
    if(finished(s))return false;
    if(s.divisor>0)s.groups.push(s.remaining.splice(0,s.divisor));
    s.steps++;return true;
  }
  function calculation(s){return '10'+Array(s.steps).fill(' − '+s.divisor).join('')+' = '+s.remaining.length;}
  function division(a,b){
    if(!Number.isFinite(a)||!Number.isFinite(b))throw new RangeError('Sunt necesare numere finite.');
    if(b===0)return {kind:a===0?'not_unique':'impossible',defined:false,value:null};
    return {kind:'defined',defined:true,value:a/b};
  }
  function conclusion(s){if(!finished(s))return null;return division(10,s.divisor);}
  const EXPLANATIONS={
    2:{options:['Am scăzut câte 2 de cinci ori și am ajuns la 0.','Am scăzut câte 2 de două ori și am ajuns la 0.','Numărul de pe masă a rămas mereu 10.'],answer:0,
       paragraphs:['Ai format 5 grupe de câte 2: 10 : 2 = 5.','Cum verifici prin înmulțire? 2 × 5 = 10.']},
    5:{options:['Am format 5 grupe de câte 5.','Am format 2 grupe de câte 5 și nu a mai rămas nimic.','Nu s-a mutat niciun jeton.'],answer:1,
       paragraphs:['Ai format 2 grupe de câte 5: 10 : 5 = 2.','Verificarea este 5 × 2 = 10. Numărul grupelor este 2; fiecare grupă are 5 obiecte.']},
    0:{options:['După trei scăderi de 0, rămân 0 jetoane.','Dacă mai apăs de câteva ori, 10 va ajunge la 0.','Scăderea lui 0 lasă numărul 10 neschimbat.'],answer:2,
       paragraphs:['Ai observat că 10 − 0 = 10. Fiecare nouă scădere de 0 păstrează tot 10.','Ca 10 : 0 să aibă un rezultat, ar trebui să găsim un număr care, înmulțit cu 0, să dea 10. Dar 0 înmulțit cu orice număr dă 0.','De aceea 10 : 0 nu este definit. Nu înseamnă că rezultatul este infinit.']}
  };
  const REFLECTIONS=[
    {q:'Ai format cinci grupe de câte 2. Care înmulțire verifică 10 : 2 = 5?',options:['2 × 2 = 4','2 × 5 = 10','10 × 0 = 0'],answer:1,explanation:'Înmulțești numărul de obiecte dintr-o grupă cu numărul grupelor: 2 × 5 = 10.'},
    {q:'Poți găsi un număr care, înmulțit cu 0, să dea 10?',options:['Da, numărul 10.','Da, numărul 5.','Nu; înmulțirea cu 0 dă tot 0.'],answer:2,explanation:'Orice număr ai încerca, produsul cu 0 este 0. Nu obții 10. Acesta este motivul matematic, nu faptul că am oprit demonstrația după trei apăsări.'},
    {q:'Nu ai niciun jeton. Câte grupe complete de câte 2 poți forma?',options:['0 grupe','2 grupe','10 grupe'],answer:0,explanation:'Formezi 0 grupe: 0 : 2 = 0. Verificarea este 2 × 0 = 0. Aici împărțitorul este 2, nu 0.'}
  ];
  const API={DIVISORS,ZERO_ATTEMPTS,create,finished,step,calculation,division,conclusion,EXPLANATIONS,REFLECTIONS};
  if(typeof module==='object'&&module.exports)module.exports=API;
  root.EPSZeroDivision=API;
  if(typeof document==='undefined')return;
  const $=id=>document.getElementById(id);
  let state=create(2);const observations=new Set();
  function token(id){const el=document.createElement('span');el.className='token';el.dataset.tokenId=String(id);el.setAttribute('aria-hidden','true');return el;}
  function render(){
    const d=state.divisor,done=finished(state),n=state.remaining.length;
    document.querySelectorAll('[data-divisor]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.divisor)===d)));
    $('remaining-count').textContent=n+' '+(n===1?'jeton':'jetoane');$('token-tray').setAttribute('aria-label',n+' jetoane rămase');$('token-tray').replaceChildren(...state.remaining.map(token));$('empty-tray').hidden=n!==0;
    $('groups-section').hidden=!state.groups.length;$('groups').replaceChildren();
    state.groups.forEach((ids,i)=>{const group=document.createElement('div');group.className='group';group.setAttribute('role','img');group.setAttribute('aria-label','Grupa '+(i+1)+': '+ids.length+' jetoane');const label=document.createElement('p');label.textContent='Grupa '+(i+1);const dots=document.createElement('div');dots.className='group-tokens';dots.append(...ids.map(token));group.append(label,dots);$('groups').append(group);});
    $('calculation').textContent=calculation(state);$('step-count').textContent=(d===0?'Încercări: ':'Pași de scădere: ')+state.steps;
    $('take-step').textContent='Scad câte '+d;$('take-step').disabled=done;
    $('instruction').textContent=done?'Oprește-te și compară ce ai observat cu ideea de la început.':'Încearcă un pas: ia '+d+' '+(d===1?'jeton':'jetoane')+' de pe masă. Urmărește ce rămâne.';
    $('observation').hidden=!done;
  }
  function reset(divisor){
    state=create(divisor);document.querySelectorAll('[name="prediction"]').forEach(input=>input.checked=false);
    $('prediction-note').textContent='Poți spune ideea ta sau poți începe direct experimentul.';
    $('step-feedback').textContent='';$('hint').hidden=true;$('ask-hint').setAttribute('aria-expanded','false');$('my-observation').value='';$('explanations').hidden=true;$('conclusion').hidden=true;$('explanation-feedback').textContent='';render();
  }
  document.querySelectorAll('[data-divisor]').forEach(b=>b.addEventListener('click',()=>reset(Number(b.dataset.divisor))));
  document.querySelectorAll('[name="prediction"]').forEach(input=>input.addEventListener('change',()=>{state.prediction=input.value;$('prediction-note').textContent='Ideea ta este notată. Verific-o prin încercare.';}));
  $('take-step').addEventListener('click',()=>{if(!step(state))return;render();$('step-feedback').textContent=finished(state)?(state.divisor===0?'Ai făcut trei încercări. Ce poți spune despre fiecare pas?':'Ai terminat mutarea jetoanelor. Cum ai explica ceea ce ai făcut?'):'Observă numărul rămas. S-a potrivit cu ideea ta?';});
  $('restart').addEventListener('click',()=>reset(state.divisor));
  $('ask-hint').addEventListener('click',()=>{$('hint').hidden=!$('hint').hidden;$('ask-hint').setAttribute('aria-expanded',String(!$('hint').hidden));});
  $('compare-ideas').addEventListener('click',()=>{if(!finished(state))return;const content=EXPLANATIONS[state.divisor];$('explanations').hidden=false;$('explanation-options').replaceChildren();$('explanation-feedback').textContent='';$('conclusion').hidden=true;
    content.options.forEach((text,index)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',()=>{
      if(index!==content.answer){$('explanation-feedback').className='feedback retry';$('explanation-feedback').textContent='Compară această idee cu jetoanele și cu fiecare egalitate scrisă. Se potrivesc? Poți reîncerca.';return;}
      state.explained=true;globalThis.EPS_levelFireworks?.();observations.add(state.divisor);b.className='chosen';$('explanation-options').querySelectorAll('button').forEach(button=>button.disabled=true);
      $('explanation-feedback').className='feedback success';$('explanation-feedback').textContent='Explicația se potrivește observației. Acum verific-o prin înmulțire.';
      $('conclusion').replaceChildren();content.paragraphs.forEach(text=>{const p=document.createElement('p');p.textContent=text;$('conclusion').append(p);});$('conclusion').hidden=false;
      $('compare-'+state.divisor).textContent=state.divisor===0?'Scăderea lui 0 păstrează 10. Împărțirea 10 : 0 nu este definită.':'Am format '+state.groups.length+' grupe de câte '+state.divisor+'. 10 : '+state.divisor+' = '+state.groups.length+'.';
      const allExplored=observations.size===DIVISORS.length;$('reflection-locked').hidden=allExplored;$('reflection-questions').hidden=!allExplored;
    });$('explanation-options').append(b);});
  });
  REFLECTIONS.forEach((q,index)=>{const section=document.createElement('section');section.className='reflection-question';const h=document.createElement('h3');h.textContent=(index+1)+'. '+q.q;const choices=document.createElement('div');choices.className='choices';const feedback=document.createElement('p');feedback.className='feedback';feedback.setAttribute('role','status');
    q.options.forEach((text,i)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',()=>{if(i===q.answer){feedback.textContent=q.explanation;feedback.className='feedback success';b.className='chosen';choices.querySelectorAll('button').forEach(button=>button.disabled=true);}else{feedback.textContent='Verifică încă o dată folosind obiecte sau o înmulțire. Poți încerca alt răspuns.';feedback.className='feedback retry';}});choices.append(b);});section.append(h,choices,feedback);$('reflection-questions').append(section);
  });
  render();
})(typeof window==='undefined'?globalThis:window);
