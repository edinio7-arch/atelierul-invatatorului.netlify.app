/* Oral initial-sound extension. The original rhyming game remains the default. */
(function(){
  'use strict';
  const WORDS=[
    {word:'măr',photo:'mar'},{word:'morcov',photo:'morcov'},{word:'magnet',photo:'magnet'},
    {word:'pisică',photo:'pisica'},{word:'pară',photo:'para'},
    {word:'ren',photo:'ren'},{word:'rață',photo:'rata'},
    {word:'vacă',photo:'vaca'},{word:'balon',photo:'balon'},{word:'buburuză',photo:'buburuza'},
    {word:'ursuleț',photo:'ursulet'},{word:'ou',photo:'ou'}
  ];
  const BAD=/^(ce|ci|ge|gi|che|chi|ghe|ghi|i[aeiou]|ea)/;
  let POOL=null;
  function pool(){if(POOL)return POOL;POOL=WORDS.slice();const seen=new Set(WORDS.map(x=>x.word));
    const P=typeof YPIC!=='undefined'?YPIC:{};Object.assign(P,{elefant:P.elefant||['🐘'],elicopter:P.elicopter||['🚁']});const EX={"inimă": ["❤️"], "insulă": ["🏝️"], "iglu": ["🛖"], "imprimantă": ["🖨️"], "ecran": ["🖥️"], "etichetă": ["🏷️"], "extinctor": ["🧯"], "nas": ["👃"], "nor": ["☁️"], "ninsoare": ["🌨️"], "navă": ["🚢"], "noapte": ["🌃"], "ou": ["🥚"], "ochelari": ["👓"], "om": ["🧍"], "oglindă": ["🪞"], "os": ["🦴"], "ochi": ["👁️"], "delfin": ["🐬"], "dinozaur": ["🦕"], "dragon": ["🐉"], "dar": ["🎁"], "ac": ["🪡"], "apă": ["💧"], "ancoră": ["⚓"], "ananas": ["🍍"], "arici": ["🦔"], "autobuz": ["🚌"], "umbrelă": ["☂️"], "ureche": ["👂"], "unghie": ["💅"], "lună": ["🌙"], "lămâie": ["🍋"], "lup": ["🐺"], "leu": ["🦁"], "lapte": ["🥛"], "rață": ["🦆"], "rachetă": ["🚀"], "rinocer": ["🦏"], "robot": ["🤖"], "hamster": ["🐹"], "hartă": ["🗺️"], "hipopotam": ["🦛"], "zebră": ["🦓"], "zar": ["🎲"], "vulpe": ["🦊"], "vapor": ["⛴️"], "vacă": ["🐄"], "șarpe": ["🐍"], "șosete": ["🧦"], "șoarece": ["🐭"], "țestoasă": ["🐢"], "țânțar": ["🦟"], "înghețată": ["🍦"], "jeleu": ["🍬"], "gâscă": ["🪿"], "tobă": ["🥁"], "trompetă": ["🎺"], "melc": ["🐌"], "mătură": ["🧹"], "castel": ["🏰"], "cal": ["🐴"], "fluture": ["🦋"], "furculiță": ["🍴"], "sanie": ["🛷"], "soare": ["☀️"], "pește": ["🐟"], "pinguin": ["🐧"], "balon": ["🎈"], "banană": ["🍌"]};Object.keys(EX).forEach(k=>{if(!P[k])P[k]=EX[k];});
    Object.keys(P).forEach(k=>{if(seen.has(k)||/[ A-Z]/.test(k)||BAD.test(k)||!P[k]||!P[k][0])return;seen.add(k);POOL.push({word:k,emo:P[k][0]});});return POOL;}
  const ORDER=()=>typeof LVORDER!=='undefined'?LVORDER:[];
  function shuffled(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  const available=known=>{const o=ORDER(),L=[...new Set(pool().map(x=>x.word[0]))].filter(c=>known.has(c));return L.sort((a,b)=>(o.indexOf(a)+99)%999-(o.indexOf(b)+99)%999);};
  const SIM={m:'n',n:'m',b:'p',p:'b',d:'t',t:'d',f:'v',v:'f',c:'g',g:'c',s:'z',z:'s','ș':'s',s2:'',a:'ă','ă':'a',i:'î','î':'i',e:'i',o:'u',u:'o',r:'l',l:'r'};
  function choices(sound,previous,known){const W=pool();const target=shuffled(W.filter(x=>x.word[0]===sound&&x.word!==previous))[0]||W.find(x=>x.word[0]===sound);if(!target)return[];
    const K=known&&known.size?known:null,sim=SIM[sound];
    const rank=x=>(x.word[0]===sim?0:K&&K.has(x.word[0])?1:2)+Math.random()*0.9;
    const others=W.filter(x=>x.word[0]!==sound).sort((a,b)=>rank(a)-rank(b));const d=[];
    for(const x of others){if(d.length>=3)break;if(!d.some(y=>y.word[0]===x.word[0]))d.push(x);}return shuffled([target,...d]);}
  let active=false;
  window.EPSMonsterSound=Object.freeze({active:()=>active,available,choices,WORDS,pool});
  function init(){
    const g=id=>document.getElementById(id),box=g('monBox');if(!box||!window.EPSPhotos||g('monSoundModes'))return;
    const task=box.querySelector('.task'),originalTask=task.innerHTML,next=g('monNew'),originalNext=next.onclick,originalNextLabel=next.textContent;
    let sound='',seq='?',seqI=-1,round=null,stars=0,menu=[],previous='',savedRhyme=null,generation=0,timers=[];
    const control=document.createElement('div');control.className='mon-sound-controls';control.innerHTML='<div class="bar" id="monSoundModes"><button type="button" class="chip on" data-ms="rhyme" aria-pressed="true">Rime</button><button type="button" class="chip" data-ms="initial" aria-pressed="false">Sunetul de la început</button></div><div id="monSoundSetup" hidden><label>Sunetul (literele învățate): <select id="monSoundSelect"></select></label><button type="button" class="chip" id="monSoundLabels">Arată denumirile</button><p>Denumiți mai întâi imaginile împreună. Adultul rostește sunetul ales, apoi copilul caută cuvântul potrivit.</p></div>';
    box.insertBefore(control,task);
    function clear(){generation++;timers.forEach(clearTimeout);timers=[];g('mon').classList.remove('eat');}
    function later(fn,ms){const token=generation;timers.push(setTimeout(()=>{if(active&&token===generation)fn();},ms));}
    function feedback(text,kind){g('monFb').textContent=text;g('monFb').className='fb'+(kind?' '+kind:'');}
    function refresh(){const known=typeof KNOWN!=='undefined'?KNOWN:new Set(),letters=available(known);if(seq!=='*'&&seq!=='?'&&!letters.includes(seq))seq='?';if(seq==='?'){const r=letters.filter(c=>c!==sound);sound=(r.length?r:letters)[Math.floor(Math.random()*(r.length||letters.length))]||'';}else if(seq==='*'){seqI=(seqI+1)%Math.max(1,letters.length);sound=letters[seqI]||'';}else sound=seq;g('monSoundSelect').innerHTML='<option value="?">🔀 Amestecat (mai greu)</option><option value="*">🔁 Pe rând: '+letters.join(', ')+'</option>'+letters.map(c=>'<option value="'+c+'">'+c+' / '+c.toLocaleUpperCase('ro')+'</option>').join('');g('monSoundSelect').value=seq;return letters.length;}
    function newRound(){clear();if(!refresh()){g('monPic').textContent='';g('monOpts').textContent='';feedback('Pentru literele selectate sus nu avem încă imagini în acest joc. Alege mai întâi, sus, litera la care ați ajuns.');next.disabled=true;return;}
      next.disabled=false;const items=choices(sound,previous,typeof KNOWN!=='undefined'?KNOWN:null);round={items,done:false};g('monPic').innerHTML='<div class="mon-target-sound"><small>Ascultă sunetul</small><strong>'+sound+'</strong></div>';g('monOpts').innerHTML='';box.classList.remove('mon-show-labels');g('monSoundLabels').textContent='Arată denumirile';feedback('Spune fiecare cuvânt. Care începe cu sunetul '+sound+'?');
      items.forEach(item=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',item.word);b.innerHTML=(item.photo?EPSPhotos.html(item.photo,'mon-initial-photo',item.word):'<span class="mon-initial-photo mon-emo">'+(typeof emoHTML==='function'?emoHTML((()=>{try{return [...new Intl.Segmenter('ro',{granularity:'grapheme'}).segment(item.emo)][0].segment}catch(_){return item.emo}})()):item.emo)+'</span>')+'<span class="mon-initial-word">'+item.word+'</span>';b.onclick=()=>{if(!active||round.done)return;
        if(item.word[0]!==sound){b.classList.add('mon-try-again');feedback('Spunem „'+item.word+'”. Ascultă primul sunet. Mai încearcă!','bad');return;}
        round.done=true;globalThis.EPS_levelFireworks?.();previous=item.word;const mouth=g('mon').getBoundingClientRect(),from=b.getBoundingClientRect();b.style.setProperty('--dx',(mouth.left+mouth.width/2-from.left-from.width/2)+'px');b.style.setProperty('--dy',(mouth.top+mouth.height*.7-from.top-from.height/2)+'px');b.classList.add('fly');later(()=>g('mon').classList.add('eat'),550);later(()=>g('mon').classList.remove('eat'),800);later(()=>g('mon').classList.add('eat'),1050);later(()=>g('mon').classList.remove('eat'),1300);
        stars++;g('monStars').textContent='⭐ '+stars;menu.push(item.word);g('monMenu').textContent='Meniul sunetului '+sound+': '+menu.slice(-6).join(', ');feedback('Miam! „'+item.word+'” începe cu sunetul '+sound+'. Mai putem găsi un cuvânt?','good');
      };g('monOpts').append(b);});
    }
    function setMode(initial){if(initial===active)return;clear();if(initial){savedRhyme={stars:g('monStars').textContent,menu:g('monMenu').textContent};active=true;box.classList.add('eps-mon-initial');task.innerHTML='Monstrulețul caută <b>sunetul de la început</b>. Denumește imaginile și hrănește-l cu imaginea potrivită.';next.textContent='Altă porție';next.onclick=newRound;g('monStars').textContent='⭐ '+stars;g('monMenu').textContent='';g('monSoundSetup').hidden=false;newRound();}
      else{active=false;box.classList.remove('eps-mon-initial','mon-show-labels');task.innerHTML=originalTask;next.onclick=originalNext;next.textContent=originalNextLabel;next.disabled=false;g('monSoundSetup').hidden=true;g('monStars').textContent=savedRhyme?savedRhyme.stars:'';g('monMenu').textContent=savedRhyme?savedRhyme.menu:'';originalNext.call(next);}
      control.querySelectorAll('[data-ms]').forEach(b=>{const selected=(b.dataset.ms==='initial')===active;b.classList.toggle('on',selected);b.setAttribute('aria-pressed',String(selected));});
    }
    control.querySelectorAll('[data-ms]').forEach(b=>b.onclick=()=>setMode(b.dataset.ms==='initial'));
    g('monSoundSelect').onchange=e=>{seq=e.target.value;seqI=-1;menu=[];newRound();};
    g('monSoundLabels').onclick=()=>{const shown=box.classList.toggle('mon-show-labels');g('monSoundLabels').textContent=shown?'Ascunde denumirile':'Arată denumirile';};
    const level=g('lvSel');if(level)level.addEventListener('change',()=>{if(active)newRound();});
    const monChip=document.querySelector('#sndModes [data-m="mon"]');if(monChip)monChip.addEventListener('click',()=>{if(active)newRound();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
}());
