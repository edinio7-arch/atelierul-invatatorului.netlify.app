(function(root){
  'use strict';
  const STAGES=Object.freeze({letter:'Literă',syllable:'Silabă',word:'Cuvânt',sentence:'Propoziție'});
  const DEFAULTS=Object.freeze({letter:'a\nm\nr\ne',syllable:'ma\nam\nra\nar',word:'mama\nrama\nmere\ntata',sentence:'Mama are miere.\nMara are mere.'});
  const HELP=Object.freeze({letter:'Ce sunet auzi? Ce literă îl notează?',syllable:'Ce sunete auzi în silabă? În ce ordine?',word:'Ce sunete auzi? Unde începe și unde se termină cuvântul?',sentence:'Cum scriem începutul propoziției? Unde lăsăm spații? Ce semn punem la sfârșit?'});
  const normalize=text=>String(text).normalize('NFC').replace(/ş/g,'ș').replace(/Ş/g,'Ș').replace(/ţ/g,'ț').replace(/Ţ/g,'Ț');
  const letters=text=>[...normalize(text).toLocaleLowerCase('ro-RO')].filter(c=>/\p{L}/u.test(c));
  function parse(raw,known,stage){
    if(!Object.hasOwn(STAGES,stage))throw new RangeError('Treaptă necunoscută.');
    const allowed=new Set(letters(known));if(!allowed.size)throw new RangeError('Scrie cel puțin o literă cunoscută.');
    const lines=String(raw).split(/\r?\n/).map((x,i)=>({text:normalize(x.trim()).replace(/\s+/g,' '),line:i+1})).filter(x=>x.text);
    if(lines.length>50)throw new RangeError('Lista poate avea cel mult 50 de exemple.');
    const items=[],excluded=[];
    for(const row of lines){
      const chars=letters(row.text),unknown=[...new Set(chars.filter(c=>!allowed.has(c)))];let reason='';
      if(row.text.length>160)reason='Exemplul depășește 160 de caractere.';
      else if(!chars.length)reason='Exemplul trebuie să conțină litere.';
      else if(/\d/u.test(row.text))reason='Folosește litere, nu cifre, în această activitate.';
      else if(stage==='letter'&&!/^\p{L}$/u.test(row.text))reason='La treapta Literă, scrie o singură literă pe linie.';
      else if((stage==='syllable'||stage==='word')&&!/^\p{L}+(?:[-’']\p{L}+)*$/u.test(row.text))reason='Scrie o singură silabă sau un singur cuvânt pe linie.';
      else if(unknown.length)reason='Litere încă nealese: '+unknown.join(', ')+'.';
      if(reason)excluded.push({...row,reason});else items.push(row.text);
    }
    return {items,excluded,total:lines.length};
  }
  function start(items,stage){
    if(!Object.hasOwn(STAGES,stage)||!Array.isArray(items)||!items.length||items.length>50||items.some(x=>typeof x!=='string'||!x.trim()))throw new RangeError('Lista dictării nu este validă.');
    return {items:items.slice(),stage,index:0,phase:'listen'};
  }
  function written(s){if(s.phase!=='listen')return false;s.phase='written';return true;}
  function reveal(s){if(s.phase!=='written')return false;s.phase='check';return true;}
  function next(s){if(s.phase!=='check')return false;if(s.index+1===s.items.length)s.phase='finished';else{s.index++;s.phase='listen';}return true;}
  function model(s){return s.phase==='check'?s.items[s.index]:null;}
  const API={STAGES,DEFAULTS,HELP,normalize,letters,parse,start,written,reveal,next,model};
  if(typeof module==='object'&&module.exports)module.exports=API;
  root.EPSDictation=API;if(typeof document==='undefined')return;
  const $=id=>document.getElementById(id),key='eps-dictari-liste-v1';
  let stage='letter',drafts={...DEFAULTS},session=null;
  function saveDraft(){drafts[stage]=$('teacher-list').value;}
  function inspect(){
    const status=$('list-status');$('excluded-list').replaceChildren();$('excluded-details').hidden=true;status.className='list-status';
    try{const result=parse($('teacher-list').value,$('known-letters').value,stage);status.textContent=result.items.length+' '+(result.items.length===1?'exemplu pregătit':'exemple pregătite')+(result.excluded.length?' · '+result.excluded.length+' lăsate deoparte':'')+'.';$('start-dictation').disabled=!result.items.length;
      if(!result.items.length)status.textContent+=' Adaugă exemple potrivite literelor alese.';
      if(result.excluded.length){$('excluded-details').hidden=false;result.excluded.forEach(row=>{const li=document.createElement('li');li.textContent='Linia '+row.line+': '+row.text+' — '+row.reason;$('excluded-list').append(li);});}return result;
    }catch(error){status.className='list-status error';status.textContent=error.message;$('start-dictation').disabled=true;return null;}
  }
  function setStage(value){stage=value;$('teacher-list').value=drafts[stage];document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stage===stage)));inspect();}
  document.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>{saveDraft();setStage(b.dataset.stage);}));
  $('teacher-list').addEventListener('input',inspect);$('known-letters').addEventListener('input',inspect);
  $('restore-examples').addEventListener('click',()=>{drafts[stage]=DEFAULTS[stage];setStage(stage);});
  function clearModel(){ $('model-text').textContent='';$('model-panel').hidden=true;$('help-text').textContent='';$('help-text').hidden=true;$('ask-help').setAttribute('aria-expanded','false'); }
  function showWork(){
    clearModel();$('teacher-config').hidden=true;$('dictation-end').hidden=session.phase!=='finished';$('dictation-work').hidden=session.phase==='finished';
    if(session.phase==='finished'){$('end-title').focus({preventScroll:true});return;}
    $('work-stage').textContent=STAGES[session.stage];$('work-progress').textContent='Exemplul '+(session.index+1)+' din '+session.items.length;
    $('written').hidden=session.phase!=='listen';$('reveal-model').hidden=session.phase!=='written';$('next-item').hidden=session.phase!=='check';
    $('next-item').textContent=session.index===session.items.length-1?'Încheiem dictarea':'Următorul exemplu';
    $('work-title').textContent=session.phase==='listen'?'Ascultă și scrie.':session.phase==='written'?'Ai scris. Verificăm când ești gata.':'Privește și compară.';
    $('work-instruction').textContent=session.phase==='listen'?'Ascultă ce dictează profesorul și scrie în caiet. Ai timp să te gândești.':session.phase==='written'?'Poți să recitești ce ai scris înainte de a deschide modelul.':'Discută ce observi în caiet. Nu este nevoie să te grăbești.';
    if(model(session)!==null){$('model-text').textContent=model(session);$('model-panel').hidden=false;}
  }
  $('start-dictation').addEventListener('click',()=>{saveDraft();const result=inspect();if(!result||!result.items.length)return;session=start(result.items,stage);$('teacher-guide')?.removeAttribute('open');showWork();$('work-title').focus({preventScroll:true});window.scrollTo({top:0,behavior:'auto'});});
  $('written').addEventListener('click',()=>{if(session&&written(session)){showWork();$('reveal-model').focus({preventScroll:true});}});
  $('reveal-model').addEventListener('click',()=>{if(session&&reveal(session)){showWork();$('work-title').focus({preventScroll:true});}});
  $('next-item').addEventListener('click',()=>{if(session&&next(session)){showWork();if(session.phase==='finished')globalThis.EPS_levelFireworks?.();if(session.phase!=='finished')$('work-title').focus({preventScroll:true});}});
  $('ask-help').addEventListener('click',()=>{if(!session||session.phase==='finished')return;const show=$('help-text').hidden;$('help-text').textContent=show?HELP[session.stage]:'';$('help-text').hidden=!show;$('ask-help').setAttribute('aria-expanded',String(show));});
  function configure(){clearModel();session=null;$('teacher-config').hidden=false;$('dictation-work').hidden=true;$('dictation-end').hidden=true;setStage(stage);$('config-title').scrollIntoView({block:'start',behavior:'auto'});}
  $('back-to-config').addEventListener('click',configure);$('prepare-again').addEventListener('click',configure);
  $('save-lists').addEventListener('click',()=>{saveDraft();try{localStorage.setItem(key,JSON.stringify({drafts,stage,known:$('known-letters').value}));$('storage-feedback').textContent='Listele au fost păstrate în acest browser.';}catch{$('storage-feedback').textContent='Browserul nu a permis salvarea. Poți folosi listele în continuare în această pagină.';}});
  $('clear-saved').addEventListener('click',()=>{try{localStorage.removeItem(key);$('storage-feedback').textContent='Listele salvate au fost șterse. Textul deschis acum rămâne disponibil.';}catch{$('storage-feedback').textContent='Browserul nu a permis ștergerea datelor salvate.';}});
  try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&saved.drafts){for(const k of Object.keys(STAGES))if(typeof saved.drafts[k]==='string'&&saved.drafts[k].length<=9000)drafts[k]=saved.drafts[k];if(Object.hasOwn(STAGES,saved.stage))stage=saved.stage;if(typeof saved.known==='string')$('known-letters').value=saved.known.slice(0,100);}}catch{}
  setStage(stage);
})(typeof window==='undefined'?globalThis:window);
