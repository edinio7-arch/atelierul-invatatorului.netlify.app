/* Small, untimed Romanian decoding practice. Adult observations; no voice recognition. */
(function () {
  'use strict';
  const KEY='eps-reading-steps-v1';
  const ALPHABET=[...'aăâbcdefghiîjklmnopqrsștțuvwxyz'];
  const MODES={blend:'Leg sunetele',words:'Citesc cuvinte',meaning:'Înțeleg ce citesc'};
  const RATINGS={alone:'Singur',help:'Cu sprijin',again:'Mai exersăm'};
  const WORDS=('am an om un ram rar ren tun nas nor pat par pas pom pod pin măr păr sat lup fum fir far fel ban bob bot dop dar dor vas var val vis văr șal șir moș țap ham hol han jar jos jet zid zar mama tata mare mere mure nume rama ramă lama lamă masa masă sare soră luna lună pană pară fată vară vine vată bară bilă bună ladă dată notă tobă sobă sită supă sapă șase roșu ață țară ține hală jale zero zonă').split(' ').map(text=>({id:'w:'+text,text}));
  const SENTENCES=[
    ['Mama are mere.','Ce are mama?','mere'],
    ['Mara are mure.','Ce are Mara?','mure'],
    ['Tata are un măr.','Ce are tata?','un măr'],
    ['Mara are o pară.','Ce are Mara?','o pară'],
    ['Rama e mare.','Cum este rama?','mare'],
    ['Mara e la mare.','Unde este Mara?','la mare'],
    ['Un ren e mare.','Ce animal este mare?','un ren'],
    ['Supa are sare.','Ce are supa?','sare'],
    ['Tata are un pom.','Ce are tata?','un pom'],
    ['Mărul e pe masă.','Unde este mărul?','pe masă'],
    ['Mara are o pană.','Ce are Mara?','o pană'],
    ['Mama are un vas.','Ce are mama?','un vas']
  ].map((a,i)=>({id:'s:'+i,text:a[0],question:a[1],answer:a[2]}));
  const lettersIn=text=>[...String(text).toLocaleLowerCase('ro').normalize('NFC')].filter(c=>/\p{L}/u.test(c));
  const fits=(item,letters)=>lettersIn(item.text).every(c=>letters.has(c));
  function poolFor(mode,letters) {
    if(mode==='meaning')return SENTENCES.filter(x=>fits(x,letters));
    if(mode==='words')return WORDS.filter(x=>fits(x,letters));
    const syllables=[];
    for(const c of 'mnrltpsfvbdșțhjz')for(const v of 'aeiouă')if(letters.has(c)&&letters.has(v))syllables.push({id:'b:'+c+v,text:c+v,syllable:true});
    return syllables.concat(WORDS.filter(x=>x.text.length<=4&&fits(x,letters)));
  }
  function shuffled(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function queueOf(pool,n=5){if(!pool.length)return[];let a=[];while(a.length<n)a=a.concat(shuffled(pool));return a.slice(0,n);}
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const nameKey=s=>String(s||'').trim().toLocaleLowerCase('ro');
  function difficult(history,mode,name,letters){const latest=new Map();history.filter(r=>r.mode===mode&&nameKey(r.student)===nameKey(name)).forEach(r=>latest.set(r.itemId,r));return poolFor(mode,letters).filter(item=>latest.has(item.id)&&latest.get(item.id).rating!=='alone');}
  function csvOf(rows){const cell=v=>{let s=String(v??'');if(/^[=+@\-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};const all=[['Data','Elev / inițiale','Activitate','Litere alese','Item','Observația adultului','Sprijin vizual deschis'],...rows.map(r=>[r.date,r.student,MODES[r.mode]||r.mode,r.letters,r.text,RATINGS[r.rating]||r.rating,r.support?'Da':'Nu'])];return '\uFEFF'+all.map(row=>row.map(cell).join(';')).join('\r\n');}
  const api={poolFor,lettersIn,fits,queueOf,difficult,csvOf,WORDS,SENTENCES};
  window.EPSReadingSteps=Object.freeze(api);
  function init(){
    const tabs=document.getElementById('tabs');if(!tabs||document.getElementById('gSteps'))return;
    const initial=typeof KNOWN!=='undefined'?[...KNOWN]:[...'amuirent'];
    let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(_){}
    let history=Array.isArray(saved.history)?saved.history.filter(r=>r&&r.itemId&&RATINGS[r.rating]):[];
    let settings={letters:Array.isArray(saved.letters)?saved.letters.filter(c=>ALPHABET.includes(c)):initial.filter(c=>ALPHABET.includes(c)),mode:MODES[saved.mode]?saved.mode:'blend',student:typeof saved.student==='string'?saved.student:''};
    let session=null;
    const section=document.createElement('section');section.id='gSteps';section.className='game wrap reading-steps';section.hidden=true;
    section.innerHTML='<div class="rs-heading"><div><span class="rs-eyebrow">Pregătitoare</span><h2>Pași mici, cuvinte noi</h2><p>Cinci pași, în ritmul copilului. Citim și povestim împreună.</p></div><span class="rs-badge">Fără cronometru</span></div>'+
      '<details class="rs-settings" open><summary>Pregătim lectura</summary><fieldset id="rs-settings-fields"><div class="rs-setup-row"><label>Nume sau inițiale <small>(opțional)</small><input id="rs-student" maxlength="60" autocomplete="off" placeholder="Ex.: A.M."></label><label>Astăzi exersăm<select id="rs-mode">'+Object.entries(MODES).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label></div><p class="rs-label">Adultul bifează literele pe care copilul le cunoaște.</p><div id="rs-letters" class="rs-letters" aria-label="Litere cunoscute"></div><div class="rs-inline"><button type="button" class="rs-light" data-rs="copy">Preia literele de sus</button><button type="button" class="rs-light" data-rs="none">Debifează toate</button></div><p id="rs-pool-note" class="rs-note"></p><div class="rs-inline"><button type="button" class="rs-primary" data-rs="start">Începem cei 5 pași</button><button type="button" class="rs-light" data-rs="retry">Reluăm cele dificile</button></div></fieldset></details>'+
      '<p id="rs-message" role="status" class="rs-message"></p><div id="rs-stage"></div><details class="rs-help"><summary>Cum lucrăm împreună</summary><p>La „Leg sunetele”, adultul modelează sunetele literelor, fără să adauge vocale la consoane. Copilul urmărește de la stânga la dreapta, apoi unește sunetele. Secvențele de două litere sunt silabe de exersat; nu sunt toate cuvinte.</p><p>La cuvinte, copilul încearcă întâi să citească. La propoziții, adultul pune întrebarea după lectură și copilul răspunde oral, cu textul la vedere. Imaginile și răspunsul de verificare apar după încercare și observația adultului.</p><p>Adultul alege „Singur”, „Cu sprijin” sau „Mai exersăm”. Aceste observații descriu sesiunea; aplicația nu ascultă și nu evaluează vocea copilului. Propozițiile sunt opționale, pentru copiii pregătiți să facă acest pas.</p></details><details class="rs-history"><summary>Observațiile noastre</summary><p class="rs-note">Se păstrează în acest browser. Exportă-le pentru a le avea și pe alt dispozitiv.</p><button type="button" class="rs-light" data-rs="export">Exportă observațiile CSV</button><div id="rs-history-list"></div></details>';
    document.body.append(section);
    const tab=document.createElement('button');tab.type='button';tab.className='tab';tab.dataset.g='gSteps';tab.textContent='Pregătitoare · Pași mici';tab.onclick=()=>showGame('gSteps');tabs.prepend(tab);
    const g=id=>document.getElementById(id);
    g('rs-student').value=settings.student;g('rs-mode').value=settings.mode;
    function persist(){try{localStorage.setItem(KEY,JSON.stringify({version:1,...settings,history}));}catch(_){g('rs-message').textContent='Browserul nu poate salva acum. Observațiile rămân în această pagină; le poți exporta CSV înainte să o închizi.';}}
    function getLetters(){return new Set(settings.letters);}
    function renderLetters(){g('rs-letters').innerHTML=ALPHABET.map(c=>'<label class="rs-letter-choice"><input type="checkbox" value="'+c+'"'+(settings.letters.includes(c)?' checked':'')+'><span>'+c+'</span></label>').join('');updatePool();}
    function updatePool(){const count=poolFor(settings.mode,getLetters()).length;g('rs-pool-note').textContent=count?count+' '+(settings.mode==='meaning'?'propoziții':'itemi')+' disponibili cu aceste litere.'+(count<5?' În cei cinci pași, unele se vor repeta.':''):'Nu avem încă itemi pentru această combinație. Alege alt mod sau bifează alte litere deja cunoscute de copil.';section.querySelector('[data-rs="start"]').disabled=!count;section.querySelector('[data-rs="retry"]').disabled=!difficult(history,settings.mode,settings.student,getLetters()).length;}
    function renderHistory(){const records=history.filter(r=>nameKey(r.student)===nameKey(settings.student));g('rs-history-list').innerHTML=records.length?'<p>'+records.length+(records.length===1?' observație pentru ':' observații pentru ')+esc(settings.student||'copilul fără nume')+'. Cele mai recente:</p><div class="rs-table-wrap"><table><thead><tr><th>Data</th><th>Activitate</th><th>Item</th><th>Observație</th></tr></thead><tbody>'+records.slice(-30).reverse().map(r=>'<tr><td>'+esc(new Date(r.date).toLocaleDateString('ro-RO'))+'</td><td>'+esc(MODES[r.mode])+'</td><td>'+esc(r.text)+'</td><td>'+esc(RATINGS[r.rating])+'</td></tr>').join('')+'</tbody></table></div>':'<p>Observațiile vor apărea după prima încercare.</p>';}
    function photo(item){if(item.syllable||!window.EPSPhotos)return '';const word=(item.answer||item.text).replace(/^(un|o) /,'');return EPSPhotos.forWord(word,'rs-photo');}
    function renderTask(){const i=session.index,item=session.queue[i],state=session.states[i];const mode=session.mode;let body='';
      const title=mode==='blend'?'Spun sunetele, apoi le unesc.':mode==='words'?'Citesc în ritmul meu.':'Citesc și înțeleg.';
      if(mode==='meaning')body='<p class="rs-sentence">'+(state.tracking?item.text.split(' ').map((word,k)=>'<button type="button" class="rs-word-track'+(state.cursor===k?' is-current':'')+'" data-rs="track" data-index="'+k+'">'+esc(word)+'</button>').join(' '):esc(item.text))+'</p>';
      else if(state.separated)body='<div class="rs-sounds" aria-label="'+esc(item.text)+'">'+[...item.text].map((c,k)=>'<button type="button" class="rs-sound'+(state.cursor===k?' is-current':'')+'" data-rs="track" data-index="'+k+'" aria-label="Litera '+c+'">'+c+'</button>').join('')+'</div>';
      else body='<p class="rs-whole-word">'+esc(item.text)+'</p>';
      const tools=state.rating?'':mode==='meaning'?'<button type="button" class="rs-light" data-rs="track-words">Urmăresc cuvintele</button>':state.separated?'<button type="button" class="rs-primary" data-rs="join">Unesc</button>':'<button type="button" class="rs-light" data-rs="separate">Pe sunete</button>';
      let response='';
      if(!state.attempted)response='<button type="button" class="rs-primary" data-rs="attempt">Am încercat</button>';
      else if(mode==='meaning'&&!state.answered)response='<div class="rs-question"><span>Adultul întreabă</span><strong>'+esc(item.question)+'</strong><p>Răspunde oral. Poți să te uiți din nou în text.</p><button type="button" class="rs-primary" data-rs="answered">Am răspuns</button></div>';
      else if(!state.rating)response='<div class="rs-rating"><p>Adultul observă încercarea:</p>'+Object.entries(RATINGS).map(([k,v])=>'<button type="button" data-rs="rate" data-rating="'+k+'">'+v+'</button>').join('')+'</div>';
      else response='<div class="rs-response"><p>Am notat: <strong>'+RATINGS[state.rating]+'</strong>.</p>'+(item.answer?'<p>Verificăm în text: <strong>'+esc(item.answer)+'</strong>.</p>':'')+photo(item)+'<button type="button" class="rs-primary" data-rs="next">'+(i===4?'Vezi cei 5 pași':'Următorul pas')+'</button></div>';
      g('rs-stage').innerHTML='<article class="rs-card"><div class="rs-progress"><span>Pasul '+(i+1)+' din 5</span><span>'+esc(session.student||'Cititorul nostru')+'</span></div><div class="rs-dots" aria-label="'+i+(i===1?' pas încheiat':' pași încheiați')+'">'+session.queue.map((_,k)=>'<i class="'+(k<i?'done':k===i?'current':'')+'"></i>').join('')+'</div><h3>'+title+'</h3><span class="rs-item-type">'+(item.syllable?'Silabă de exersat':mode==='meaning'?'Propoziție':'Cuvânt')+'</span>'+body+'<div class="rs-inline rs-task-tools">'+tools+'</div>'+response+'<button type="button" class="rs-stop" data-rs="stop">Încheiem aici</button></article>';
    }
    function start(retry){const selected=retry?difficult(history,settings.mode,settings.student,getLetters()):poolFor(settings.mode,getLetters());if(!selected.length){g('rs-message').textContent=retry?'Nu sunt itemi de reluat pentru acest copil, mod și set de litere.':'Alege litere cunoscute pentru a începe.';return;}
      const queue=queueOf(selected);session={id:'rs-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),student:settings.student.trim(),mode:settings.mode,letters:settings.letters.join(''),queue,index:0,states:queue.map(()=>({cursor:-1,separated:settings.mode==='blend',tracking:false,attempted:false,answered:false,rating:null,support:false}))};g('rs-settings-fields').disabled=true;section.querySelector('.rs-settings').open=false;g('rs-message').textContent=retry?'Reluăm cinci pași din itemii care au cerut sprijin.':'';renderTask();g('rs-stage').scrollIntoView({behavior:'smooth',block:'start'});}
    function rate(value){if(!session||!RATINGS[value])return;const state=session.states[session.index],item=session.queue[session.index];if(state.rating||!state.attempted||(session.mode==='meaning'&&!state.answered))return;state.rating=value;history.push({id:session.id+':'+session.index,sessionId:session.id,date:new Date().toISOString(),student:session.student,mode:session.mode,letters:session.letters,itemId:item.id,text:item.text,rating:value,support:state.support});persist();renderTask();renderHistory();}
    function finish(){if(!session)return;const observed=session.states.map((s,i)=>({s,item:session.queue[i]})).filter(x=>x.s.rating);g('rs-stage').innerHTML='<article class="rs-card rs-summary"><span class="rs-eyebrow">Am lucrat împreună</span><h3>'+observed.length+(observed.length===1?' pas încheiat':' pași încheiați')+'</h3><p>'+Object.entries(RATINGS).map(([k,v])=>'<span>'+v+': <strong>'+observed.filter(x=>x.s.rating===k).length+'</strong></span>').join(' · ')+'</p><ul>'+observed.map(x=>'<li><strong>'+esc(x.item.text)+'</strong><span>'+RATINGS[x.s.rating]+'</span></li>').join('')+'</ul><p>Ne oprim cu o reușită și reluăm, când suntem pregătiți, ce are nevoie de sprijin.</p><div class="rs-inline"><button type="button" class="rs-primary" data-rs="start">Încă 5 pași</button><button type="button" class="rs-light" data-rs="retry">Reluăm cele dificile</button></div></article>';session=null;g('rs-settings-fields').disabled=false;updatePool();renderHistory();}
    section.addEventListener('change',e=>{if(session)return;if(e.target.matches('#rs-letters input'))settings.letters=[...section.querySelectorAll('#rs-letters input:checked')].map(x=>x.value);if(e.target.id==='rs-mode')settings.mode=e.target.value;if(e.target.id==='rs-student')settings.student=e.target.value.trim();persist();updatePool();renderHistory();});
    section.addEventListener('click',e=>{const b=e.target.closest('[data-rs]');if(!b||b.disabled)return;const action=b.dataset.rs;
      if(action==='start'||action==='retry'){if(!session){settings.student=g('rs-student').value.trim();persist();start(action==='retry');}return;}
      if(action==='copy'&&!session){settings.letters=(typeof KNOWN!=='undefined'?[...KNOWN]:initial).filter(c=>ALPHABET.includes(c));renderLetters();persist();return;}
      if(action==='none'&&!session){settings.letters=[];renderLetters();persist();return;}
      if(action==='export'){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([csvOf(history)],{type:'text/csv;charset=utf-8'}));a.href=url;a.download='pasi-mici-observatii.csv';a.click();URL.revokeObjectURL(url);return;}
      if(!session)return;const state=session.states[session.index];
      if(action==='stop'){finish();return;}
      if(action==='rate'){rate(b.dataset.rating);return;}
      if(action==='next'&&state.rating){if(session.index===4){globalThis.EPS_levelFireworks?.();finish();}else{session.index++;renderTask();}return;}
      if(state.rating)return;
      if(action==='track')state.cursor=Number(b.dataset.index);
      if(action==='join')state.separated=false;
      if(action==='separate'){state.separated=true;state.support=true;}
      if(action==='track-words'){state.tracking=true;state.support=true;}
      if(action==='attempt')state.attempted=true;
      if(action==='answered')state.answered=true;
      renderTask();
    });
    renderLetters();renderHistory();if(location.hash==='#pasi-mici')showGame('gSteps');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
}());
