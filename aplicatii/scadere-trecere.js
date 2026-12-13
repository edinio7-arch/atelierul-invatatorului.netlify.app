(function(){
 'use strict';
 const M=window.EPSSubtraction,$=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let mode='demo',p=M.explain(57,8),step=0,practice=null,exam=null,student='',savedExam=false;
 const historyKey='eps-subtraction-exit-v1';
 function tensExpression(q){
  return q.tens+' − 1'+(q.removeTens?' − '+q.removeTens:'');
 }
 function columnModel(q,stage,practice=false){
  const row=(y,t,u)=>'<text x="59" y="'+y+'">'+t+'</text><text x="106" y="'+y+'">'+u+'</text>';
  const result=stage===4&&!practice?q.result:'?';
  const up=!practice || stage>=2;
  const expression=stage===3?tensExpression(q):'10 − '+q.removeUnits+' + '+q.units;
  const reminder='Bețișorul deasupra zecilor îți amintește să scazi zecea împrumutată.';
  return `<figure class="column-model"><svg viewBox="0 -18 160 181" role="img" aria-label="${q.a} minus ${q.b}. ${reminder}"><g fill="#192c22" font-family="monospace" font-size="32" text-anchor="middle">${row(52,q.tens,q.units)}${row(109,q.removeTens||'',q.removeUnits)}</g>
  <g fill="none" stroke="#8a4821"><title>O zece împrumutată</title><path d="M59 -12 V26" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="70" cy="7" rx="4" ry="6" stroke-width="2.5"/></g>
  <text x="131" y="51" font-size="22">−</text><path d="M32 118 H127" stroke="#192c22" stroke-width="3"/><text x="117" y="153" text-anchor="end" font-size="32">${result}</text>
  <path d="M66 55 L94 82 l-2 -8 M94 82 l-8 -2" fill="none" stroke="#82479a" stroke-width="3"/><text x="62" y="78" fill="#922744">−</text>
  ${up?'<path d="M115 83 V56 l-5 7 M115 56 l5 7" fill="none" stroke="#216b48" stroke-width="3"/><text x="123" y="76" fill="#216b48">+</text>':''}</svg>
  <figcaption class="equation">${expression}</figcaption><p class="column-rule">${reminder}</p></figure>`;

 }
 function initialUnits(n){return n===1?'unitatea inițială':n+' unități inițiale';}
 function board(q,s){
  const swapped=s>0,tens=swapped?q.tens-1:q.tens,removeTens=s>=3?q.removeTens:0;
  let rods='';for(let i=0;i<tens;i++)rods+='<span class="rod '+(i<removeTens?'removed':'')+'" aria-hidden="true">'+('<i></i>'.repeat(10))+'</span>';
  let original='';for(let i=0;i<q.units;i++)original+='<span class="unit" aria-hidden="true"></span>';
  let added='';if(swapped)for(let i=0;i<10;i++)added+='<span class="unit new '+(s>=2&&i<q.removeUnits?'removed':'')+'" aria-hidden="true"></span>';
  return '<div class="place-board"><div class="place-column"><h4>Zeci</h4><div class="rods" role="img" aria-label="'+tens+' zeci, dintre care '+removeTens+' retrase">'+rods+'</div><p class="board-summary">'+(tens-removeTens)+' zeci'+(s>=3?' rămase':'')+'</p></div><div class="place-column"><h4>Unități</h4><p class="group-label">'+(q.units===1?'O unitate inițială':q.units+' unități inițiale')+'</p><div class="unit-group" role="img" aria-label="'+q.units+' unități inițiale">'+original+'</div>'+(swapped?'<p class="group-label">Zecea desfăcută'+(s>=2?': luăm '+q.removeUnits+' unități':'')+'</p><div class="unit-group" role="img" aria-label="10 unități noi, dintre care '+(s>=2?q.removeUnits:0)+' retrase">'+added+'</div>':'')+'<p class="board-summary">'+(s>=2?q.leftUnits:(swapped?q.units+10:q.units))+' unități'+(s>=2?' rămase':'')+'</p></div></div>';
 }
 function chosenSubtraction(a,b){
  if(!Number.isInteger(a)||!Number.isInteger(b)||a>100||b<0||a<b)throw new Error('Alege două numere de la 0 la 100, cu primul mai mare sau egal cu al doilea.');
  if(a%10<b%10)return M.explain(a,b);
  return {a,b,direct:true};
 }
 function showDirect(){
  const digits=n=>String(n).padStart(3,' ').split('');
  const regroupHundred=p.a===100&&p.b>0&&p.b<100;
  const top=regroupHundred?[' ','10','0']:digits(p.a),bottom=digits(p.b),places=['sutele','zecile','unitățile'];
  const cols=top.map((v,i)=>v===' '?null:i).filter(i=>i!==null);
  const order=cols.slice().reverse(), last=order.length, current=order[step];
  const label=i=>Number(top[i])+' − '+Number(bottom[i]);
  let diagram='';
  for(const i of cols){
   const x=32+i*37;
   diagram+=`<text x="${x}" y="36">${top[i]}</text><text x="${x}" y="95">${bottom[i]}</text><path d="M${x} 42 v27 l-4 -6 m4 6 l4 -6" stroke="${i===current?'#82479a':'#527562'}" stroke-width="3" fill="none"/>`;
  }
  const finished=step===last;
  $('demo-title').textContent='Calculăm în coloană';
  $('story').textContent='Chessy are '+p.a+' cuburi și oferă '+p.b+'. Câte îi rămân?';
  $('demo-step-label').textContent='Pasul '+(step+1)+' din '+(last+1);
  $('demo-step-title').textContent=finished?'Verificăm rezultatul':'Calculăm '+places[current];
  $('demo-explanation').textContent=finished?'Adună diferența și scăzătorul pentru verificare.':regroupHundred?'Desfacem suta în 10 zeci. Calculăm unitățile, apoi zecile.':'Urmărește săgeata din coloana potrivită. Un loc liber înseamnă zero.';
  $('demo-equation').textContent=finished?p.a+' − '+p.b+' = '+(p.a-p.b):label(current)+' = '+(Number(top[current])-Number(bottom[current]));
  $('demo-board').innerHTML=`<figure class="column-model"><svg viewBox="0 0 150 152" role="img" aria-label="${p.a} minus ${p.b}, săgeți pe coloane"><g text-anchor="middle" font-size="29">${diagram}<text x="135" y="36">−</text><path d="M12 108 H123" stroke="currentColor"/><text x="115" y="141" text-anchor="end">${finished?p.a-p.b:'?'}</text></g></svg></figure>`;
  $('demo-prev').disabled=step===0;$('demo-next').hidden=finished;$('demo-reset').hidden=!finished;
  $('demo-next').textContent=step===last-1?'Aflăm rezultatul':'Pasul următor';
 }
 function showDemo(){
  if(p.direct){showDirect();return;}

  $('demo-title').textContent=step===0?'Cum ai proceda?':'Verificăm desfacerea unei zeci';
  $('story').textContent='Chessy are '+p.a+' cuburi și oferă '+p.b+' cuburi prietenilor. Câte îi rămân?';
  const titles=['Ce idee ai?','Schimbăm o zece în 10 unități','Calculăm unitățile','Calculăm zecile','Punem rezultatul și verificăm'];
  const text=[
   'Avem '+p.units+' unități, dar trebuie să luăm '+p.removeUnits+'. Ce ai încerca? Cum am putea păstra același număr și să-l arătăm altfel?'+(p.a===100?' În desen, 100 este arătat ca 10 zeci.':''),
   'Verificăm această idee: desfacem o zece. Din '+p.tens+' zeci rămân '+(p.tens-1)+'. Păstrăm cele '+p.units+' unități și adăugăm cele 10 din zecea desfăcută. Numărul este tot '+p.a+'.',
   'Din cele 10 unități noi luăm '+p.removeUnits+'. Rămân '+p.complement+'. Adăugăm '+initialUnits(p.units)+'.',
   p.removeTens===0?'Bețișorul îți amintește să scazi zecea împrumutată.':'O zece a fost deja desfăcută. Din cele '+(p.tens-1)+' zeci rămase luăm '+p.removeTens+' zeci.',
   'Au rămas '+p.leftTens+' zeci și '+p.leftUnits+' unități. Verificăm prin adunare: '+p.result+' + '+p.b+' = '+p.a+'.'
  ];
  const eq=[p.a+' − '+p.b+' = ?',p.a+' = '+(p.tens-1)*10+' + '+(10+p.units),
   '<span class="units-new">10 − '+p.removeUnits+'</span> + <span class="units-original">'+p.units+'</span> = '+p.complement+' + '+p.units+' = '+p.leftUnits,
   tensExpression(p)+' = '+p.leftTens+' zeci',p.a+' − '+p.b+' = '+p.result];
  $('demo-step-label').textContent='Pasul '+(step+1)+' din 5';$('demo-step-title').textContent=titles[step];$('demo-explanation').textContent=text[step];$('demo-equation').innerHTML=eq[step];$('demo-board').innerHTML=columnModel(p,step)+board(p,step);
  $('demo-prev').disabled=step===0;$('demo-next').hidden=step===4;$('demo-reset').hidden=step!==4;$('demo-next').textContent=['Verificăm o idee','Calculăm unitățile','Calculăm zecile','Aflăm rezultatul'][step]||'';
 }
 function startPractice(){practice={items:[M.explain(57,8),M.explain(41,9),...M.shuffle([M.explain(56,27),M.explain(73,46),M.explain(100,47)])],index:0,part:0,locked:false,attempts:0};showPractice();}
 function optionHTML(values){return '<div class="choices">'+values.map(v=>'<button type="button" data-answer="'+v+'">'+v+'</button>').join('')+'</div>';}
 function stepHint(q,i,n){
  const H=[
   ['Poți lua '+q.removeUnits+' unități din '+q.units+'? Nu ajung, de aceea am desfăcut o zece în 10 unități. Acum scazi '+q.removeUnits+' din 10.',
    'Pornește de la 10 și numără înapoi '+q.removeUnits+' pași, pe degete sau pe jetoane.',
    'Gândește invers: ce număr, adunat cu '+q.removeUnits+', face 10?'],
   ['Ai '+q.complement+' unități rămase din zecea desfăcută și '+q.units+' unități care erau de la început. Pune-le împreună.',
    'Pornește de la '+Math.max(q.complement,q.units)+' și numără înainte '+Math.min(q.complement,q.units)+' pași.',
    'Numără discurile de pe tablă: toate unitățile, la un loc.'],
   ['Ai desfăcut o zece, deci din cele '+q.tens+' zeci rămâne una mai puțin'+(q.removeTens?', apoi mai scazi '+q.removeTens+(q.removeTens===1?' zece':' zeci')+' de la '+q.b:'')+'.',
    'Calculează pe rând: '+q.tens+' − 1 = ?'+(q.removeTens?' Apoi din rezultat scazi '+q.removeTens+'.':''),
    'Numără barele care au rămas pe tablă.'],
   ['Zecile se scriu primele, unitățile după ele.',
    q.leftTens+(q.leftTens===1?' zece înseamnă ':' zeci înseamnă ')+q.leftTens*10+'. Adaugă cele '+q.leftUnits+' unități.',
    'Verifică prin adunare: rezultatul plus '+q.b+' trebuie să dea '+q.a+'.']];
  return '💡 '+H[i][Math.min(n,3)-1];
 }
 function practiceKeypad(){
  const keys=['1','2','3','4','5','6','7','8','9','0','Șterge','Verifică'];
  return '<form id="practice-answer"><label for="practice-number">Scrie rezultatul</label><input id="practice-number" type="text" inputmode="numeric" pattern="[0-9]{1,3}" maxlength="3" required autocomplete="off"><div class="practice-keypad">'+keys.map(key=>key==='Verifică'?'<button type="submit">Verifică</button>':'<button type="button" class="secondary" data-digit="'+key+'">'+key+'</button>').join('')+'</div></form>';
 }
 function showPractice(){
  const w=$('practice-work');if(practice.index>=practice.items.length){w.innerHTML='<p class="practice-complete">Rezolvate: '+practice.items.length+' din '+practice.items.length+'</p><p>Poți continua cu Exit ticket sau poți exersa din nou.</p><button type="button" data-practice-restart>Exersez din nou</button>';return;}
  const q=practice.items[practice.index],i=practice.part;
  const expected=[q.complement,q.leftUnits,q.leftTens,q.result][i];
  const prompts=['Din cele 10 unități noi scădem '+q.removeUnits+'. Câte rămân?','Reunim unitățile: '+q.complement+' + '+q.units+' = ?','Calculăm zecile: '+tensExpression(q)+' = ?','Ce număr formează '+q.leftTens+' zeci și '+q.leftUnits+' unități?'];
  practice.expected=expected;practice.locked=false;practice.attempts=0;
  w.innerHTML='<p class="eyebrow">Rezolvate: '+practice.index+' / '+practice.items.length+' · Operația '+(practice.index+1)+' · Pasul '+(i+1)+' din 4</p><div class="equation">'+q.a+' − '+q.b+' = ?</div><h3>'+prompts[i]+'</h3>'+columnModel(q,i+1,true)+board(q,i===0?1:i===1?2:3)+practiceKeypad()+'<p id="practice-feedback" class="feedback" role="status"></p><button type="button" id="practice-next" hidden>Continuă</button>';
 }
 function history(){try{const a=JSON.parse(localStorage.getItem(historyKey)||'[]');return Array.isArray(a)?a.filter(r=>r&&typeof r.name==='string'&&Number.isInteger(r.score)&&r.score>=0&&r.score<=5).slice(-60):[];}catch(e){return [];}}
 function renderHistory(){const rows=history().slice(-10).reverse();$('exam-history').innerHTML=rows.length?'<h3>Ultimele rezultate de pe acest dispozitiv</h3><div class="table-wrap"><table><thead><tr><th>Elev</th><th>Punctaj</th><th>Data</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+esc(r.name)+'</td><td>'+r.score+' / 5</td><td>'+esc(new Date(r.at).toLocaleDateString('ro-RO'))+'</td></tr>').join('')+'</tbody></table></div>':'';}
 function guard(){const active=!!exam&&!exam.finished;document.body.classList.toggle('active-evaluation',active);document.querySelectorAll('[data-mode]').forEach(b=>{b.disabled=active&&b.dataset.mode!=='exam';b.setAttribute('aria-pressed',String(b.dataset.mode===mode));});$('thinking-space').hidden=mode==='exam';$('teacher-guide').hidden=mode==='exam'&&active;$('back-hub').hidden=active;$('exam-history').hidden=active;}
 function setMode(next){if(exam&&!exam.finished&&next!=='exam')return;mode=next;['demo','practice','exam'].forEach(k=>$(k+'-panel').hidden=k!==mode);guard();if(mode==='demo')showDemo();if(mode==='practice'&&!practice)startPractice();if(mode==='exam')renderHistory();}
 function showExam(){
  const q=exam.items[exam.index];$('exam-work').innerHTML='<p class="eyebrow">Întrebarea '+(exam.index+1)+' din 5</p><h3>Alege rezultatul.</h3><div class="equation">'+q.a+' − '+q.b+' = ?</div>'+optionHTML(M.choices(q.result,100))+'<p id="exam-feedback" class="feedback" role="status"></p><button type="button" id="exam-next" hidden>'+(exam.index===4?'Închei evaluarea':'Următoarea întrebare')+'</button>';
 }
 function finishExam(){
  const result=M.result(exam);if(!result)return;if(result.score===result.total)globalThis.EPS_levelFireworks?.();
  let notice='Rezultatul a fost salvat pe acest dispozitiv.';
  if(!savedExam){try{const rows=history();rows.push({name:student,score:result.score,at:new Date().toISOString()});localStorage.setItem(historyKey,JSON.stringify(rows.slice(-60)));savedExam=true;}catch(e){notice='Rezultatul nu a putut fi salvat în acest browser. Îl poți nota acum.';}}
  $('exam-work').innerHTML='<p class="eyebrow">Evaluare încheiată</p><h3>'+esc(student)+'</h3><p class="exam-score">'+result.score+' / '+result.total+' puncte</p><p>'+notice+'</p><h4>Verificăm răspunsurile</h4><ol class="solution-list">'+exam.items.map((q,i)=>'<li><strong>'+q.a+' − '+q.b+' = '+q.result+'</strong><br>Răspuns ales: '+exam.answers[i]+'. '+(q.result===exam.answers[i]?'Corect.':'De reluat împreună.')+'<br>Unități: 10 − '+q.removeUnits+' + '+q.units+' = '+q.leftUnits+'. Zeci: '+tensExpression(q)+' = '+q.leftTens+'.</li>').join('')+'</ol><button type="button" id="exam-again">Altă evaluare</button>';guard();renderHistory();
 }
 document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
 $('demo-next').addEventListener('click',()=>{step=Math.min(4,step+1);showDemo();});$('demo-prev').addEventListener('click',()=>{step=Math.max(0,step-1);showDemo();});$('demo-reset').addEventListener('click',()=>{step=0;showDemo();});
 $('demo-form').addEventListener('submit',e=>{e.preventDefault();try{const next=chosenSubtraction($('operand-a').valueAsNumber,$('operand-b').valueAsNumber);p=next;step=0;$('operand-error').textContent='';showDemo();$('demo-board').querySelector('svg').scrollIntoView({block:'center'});}catch(err){$('operand-error').textContent=err.message;}});
 const practiceWork=$('practice-work');
 practiceWork.addEventListener('submit',e=>{
  if(e.target.id!=='practice-answer')return;
  e.preventDefault();
  if(practice.locked)return;
  const input=$('practice-number');
  const feedback=$('practice-feedback');
  practice.attempts++;
  if(Number(input.value)!==practice.expected){
   feedback.textContent=stepHint(practice.items[practice.index],practice.part,practice.attempts);
   input.select();
   return;
  }
  practice.locked=true;
  feedback.textContent='Corect!';
  feedback.classList.add('practice-correct');
  for(const field of e.target.elements)field.disabled=true;
  $('practice-next').hidden=false;
  $('practice-next').focus();
 });
 practiceWork.addEventListener('click',e=>{
  const digit=e.target.closest('[data-digit]');
  if(digit&&!practice.locked){
   const input=$('practice-number'), key=digit.dataset.digit;
   input.value=key==='Șterge'?input.value.slice(0,-1):(input.value+key).slice(0,3);
   return;
  }
  if(e.target.closest('#practice-next')&&practice.locked){
   practice.part++;
   if(practice.part===4){globalThis.EPS_levelFireworks?.();practice.part=0;practice.index++;}
   showPractice();
   $('practice-number')?.focus();
  }
  if(e.target.closest('[data-practice-restart]'))startPractice();
 });
 const customPractice=$('practice-custom');
 customPractice?.addEventListener('submit',e=>{
  e.preventDefault();
  try{
   const q=M.explain($('custom-a').valueAsNumber,$('custom-b').valueAsNumber);
   $('practice-custom-error').textContent='';
   practice={items:[q],index:0,part:0,locked:false,attempts:0};
   showPractice();
   $('practice-number')?.focus();
  }catch(error){$('practice-custom-error').textContent=error.message;}
 });
 $('exam-start').addEventListener('click',()=>{if(exam&&!exam.finished)return;student=$('student-name').value.trim()||'Elev';exam=M.createExam(M.shuffle(M.pool()).slice(0,5));savedExam=false;$('exam-setup').hidden=true;$('exam-work').hidden=false;guard();showExam();});
 $('exam-work').addEventListener('click',e=>{
  const a=e.target.closest('[data-answer]');if(a&&M.answer(exam,exam.index,Number(a.dataset.answer))){a.classList.add('selected');document.querySelectorAll('#exam-work [data-answer]').forEach(b=>b.disabled=true);$('exam-feedback').textContent='Răspuns înregistrat.';$('exam-next').hidden=false;return;}
  if(e.target.closest('#exam-next')&&M.advance(exam)){if(exam.finished)finishExam();else showExam();}
  if(e.target.closest('#exam-again')){exam=null;$('exam-work').hidden=true;$('exam-setup').hidden=false;guard();}
 });
 showDemo();
})();
