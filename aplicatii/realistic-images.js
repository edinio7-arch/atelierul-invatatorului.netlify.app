/* Educational imagery only. Activity data, answers, quantities and scores stay in each app. */
(function () {
  'use strict';
  const base = new URL('img/realiste/', document.currentScript.src).href;
  const names = {tata:'tată',mama:'mamă',fata:'fată',baiat:'băiat',bunica:'bunică',miner:'miner',ramura:'ramură',rama:'ramă',tren:'tren',camion:'camion',mare:'mare',unt:'unt',mar:'măr',iepure:'iepure',miere:'borcan cu miere',pisica:'pisică',mura:'mură',ren:'ren',copac:'măr cu fructe',vaca:'vacă',oaie:'oaie',rata:'rață',balon:'balon',buburuza:'buburuză',ursulet:'ursuleț de pluș',morcov:'morcov',para:'pară',planta:'plantă în ghiveci',magnet:'magnet',ou:'ou',marinar:'marinar'};
  const emoji = {'👨':'tata','👩':'mama','👩‍🦰':'mama','👧':'fata','👦':'baiat','🧒':'baiat','👵':'bunica','👷':'miner','🌿':'ramura','🖼':'rama','🚂':'tren','🚚':'camion','🌊':'mare','🧈':'unt','🍎':'mar','🐇':'iepure','🐰':'iepure','🍯':'miere','🐱':'pisica','🐈':'pisica','🫐':'mura','🦌':'ren','🌳':'copac','🐄':'vaca','🐑':'oaie','🦆':'rata','🎈':'balon','🐞':'buburuza','🧸':'ursulet','🥕':'morcov','🍐':'para','🌱':'planta','🧲':'magnet','🥚':'ou'};
  const words = {tata:'tata',mama:'mama',mami:'mama',fata:'fata',fete:'fata',baiat:'baiat',baieti:'baiat',bunica:'bunica',mamaie:'bunica',miner:'miner',mineri:'miner',minerii:'miner',ramura:'ramura',ramuri:'ramura',rama:'rama',rame:'rama',tren:'tren',trenuri:'tren',tir:'camion',tiruri:'camion',camion:'camion',camioane:'camion',mare:'mare',unt:'unt',mar:'mar',mere:'mar',iepure:'iepure',iepuri:'iepure',miere:'miere',pisica:'pisica',pisici:'pisica',mura:'mura',mure:'mura',ren:'ren',reni:'ren',copac:'copac',copaci:'copac',pom:'copac',pomi:'copac',vaca:'vaca',vaci:'vaca',oaie:'oaie',oi:'oaie',rata:'rata',rate:'rata',balon:'balon',baloane:'balon',buburuza:'buburuza',buburuze:'buburuza',ursulet:'ursulet',morcov:'morcov',morcovi:'morcov',para:'para',pere:'para',planta:'planta',plante:'planta',magnet:'magnet',magneti:'magnet',ou:'ou',oua:'ou',marinar:'marinar',marinari:'marinar'};
  const plural = new Set(['fete','baieti','mineri','minerii','ramuri','rame','trenuri','tiruri','camioane','mere','iepuri','pisici','mure','reni','copaci','pomi','vaci','oi','rate','baloane','buburuze','morcovi','pere','plante','magneti','oua','marinari']);
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s||'').toLocaleLowerCase('ro').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  function html(key, cls, alt, fallback) {
    if (!names[key]) return '';
    return '<img class="eps-real-photo '+esc(cls||'')+'" src="'+base+key+'.webp" alt="'+esc(alt===undefined?names[key]:alt)+'" loading="lazy" decoding="async" draggable="false"'+(fallback?' data-real-fallback="'+esc(fallback)+'"':'')+'>';
  }
  function forWord(word, cls) {
    const normalized=norm(word).replace(/[.!?]$/,'');
    const key=words[normalized];
    if(!key) return '';
    const count=plural.has(normalized)?2:1;
    return '<span class="eps-word-photo" aria-hidden="true">'+Array.from({length:count},()=>html(key,cls||'','')).join('')+'</span>';
  }
  function materials(text) {
    const tokens=norm(text).split(/[^a-z]+/).filter(Boolean), found=[];
    tokens.forEach(w=>{const k=words[w]; if(k && !found.includes(k))found.push(k)});
    if(!found.length) return '';
    return '<div class="eps-material-photos" aria-label="Câteva materiale ale activității">'+found.slice(0,4).map(k=>'<figure>'+html(k,'',names[k])+'<figcaption>'+esc(names[k])+'</figcaption></figure>').join('')+'</div>';
  }
  document.addEventListener('error', e=>{
    const el=e.target;
    if(el && el.tagName==='IMG' && el.dataset.realFallback){const src=el.dataset.realFallback;delete el.dataset.realFallback;el.src=src;el.classList.remove('eps-real-photo');}
  },true);
  window.EPSPhotos=Object.freeze({names,emoji,html,forWord,materials,keyForEmoji:s=>emoji[String(s||'').replace(/\uFE0F/g,'')]||'',url:key=>names[key]?base+key+'.webp':''});
}());
