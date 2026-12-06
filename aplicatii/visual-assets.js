/* Shared visual renderer. Original SVG controls and locally generated illustrations.
   Game data, quantities, answer keys and DOM textContent are preserved. */
(function () {
  'use strict';
  const ownScript = document.currentScript;
  let baseURL = new URL('.', ownScript.src).href;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clean = s => String(s || '').replace(/[\uFE0E\uFE0F]/g, '');
  const photos = {
    '🍎':['mar','măr'],'🐇':['iepure','iepure'],'🐰':['iepure','iepure'],'🍯':['miere','miere'],
    '🐱':['pisica','pisică'],'🐈':['pisica','pisică'],'🫐':['mura','mură'],'🦌':['ren','ren'],
    '🌳':['copac','copac'],'🐄':['vaca','vacă'],'🐑':['oaie','oaie'],'🦆':['rata','rață'],
    '🎈':['balon','balon'],'🐞':['buburuza','buburuză'],'🧸':['ursulet','ursuleț'],
    '🥕':['morcov','morcov'],'🍐':['para','pară'],'🌱':['planta','plantă'],'🧲':['magnet','magnet'],'🥚':['ou','ou'],
    '👨':['tata','tată'],'👩':['mama','mamă'],'👩‍🦰':['mama','femeie'],'👧':['fata','fată'],
    '👦':['baiat','băiat'],'🧒':['baiat','copil'],'👵':['bunica','bunică'],'👷':['miner','miner'],
    '🌿':['ramura','ramură'],'🖼':['rama','ramă'],
    '🚂':['tren','tren'],'🚚':['camion','camion'],'🌊':['mare','mare'],'🧈':['unt','unt']
  };
  // Every path below is original project code, not a copied third-party icon set.
  const shapes = {
    book:'<path d="M4 7c5-2 8-1 12 1 4-2 7-3 12-1v20c-5-2-8-1-12 1-4-2-7-3-12-1Z" fill="#f6e9c7"/><path d="M16 8v20M8 12h4m-4 5h4m8-5h4m-4 5h4"/>',
    books:'<rect x="5" y="5" width="6" height="24" rx="2" fill="#e2b36f"/><rect x="13" y="3" width="6" height="26" rx="2" fill="#8fb8a3"/><path d="m21 7 6-1 4 22-6 1Z" fill="#b7c9e0"/><path d="M7 10h2m6 1h2m9 0 2 10"/>',
    search:'<circle cx="14" cy="14" r="9" fill="#e3f0e7"/><path d="m21 21 8 8M10 11c1-2 3-3 5-3"/>',
    sound:'<path d="M4 12h6l7-6v20l-7-6H4Z" fill="#dfeddf"/><path d="M22 10c4 3 4 9 0 12m4-17c7 6 7 16 0 22"/>',
    mute:'<path d="M4 12h6l7-6v20l-7-6H4Z" fill="#dfeddf"/><path d="m22 12 7 8m0-8-7 8"/>',
    check:'<circle cx="16" cy="16" r="13" fill="#e0f0df"/><path d="m8 16 6 6 11-13" stroke-width="3"/>',
    cross:'<circle cx="16" cy="16" r="13" fill="#f7e0d9"/><path d="m11 11 10 10m0-10L11 21"/>',
    star:'<path d="m16 3 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" fill="#e8bb58"/>',
    trophy:'<path d="M9 4h14v9c0 7-14 7-14 0ZM9 7H4v5c0 5 5 5 7 5m12-10h5v5c0 5-5 5-7 5M16 19v8m-7 2h14" fill="#eac36a"/>',
    medal:'<path d="M8 3h6l5 12-6 2ZM18 3h6l-5 14-5-2Z" fill="#a5c3db"/><circle cx="16" cy="22" r="8" fill="#ecc76f"/><path d="m16 17 1 3 3 1-2 2v3l-2-2-3 2 1-3-2-2 3-1Z"/>',
    reset:'<path d="M7 11A11 11 0 1 1 5 22M7 4v8H1"/><path d="M16 9v7l5 3"/>',
    right:'<path d="M4 16h23M18 7l9 9-9 9"/>',left:'<path d="M28 16H5M14 7l-9 9 9 9"/>',
    up:'<path d="M16 28V5M7 14l9-9 9 9"/>',down:'<path d="M16 4v23M7 18l9 9 9-9"/>',
    play:'<path d="m9 5 19 11L9 27Z" fill="#b7d3bc"/>',stop:'<rect x="7" y="7" width="18" height="18" rx="3" fill="#dfb5a6"/>',
    print:'<path d="M8 12V3h16v9M8 23H3V12h26v11h-5M8 19h16v10H8Z" fill="#e3e7e2"/><path d="M23 15h2M12 23h8"/>',
    bulb:'<path d="M11 23c0-5-5-6-5-12a10 10 0 0 1 20 0c0 6-5 7-5 12ZM12 27h8m-6 4h4M16 9v8" fill="#f6dfa1"/>',
    help:'<circle cx="16" cy="16" r="13" fill="#e2ece6"/><path d="M11 11c0-6 11-6 11 0 0 5-6 3-6 9m0 4v1"/>',
    hand:'<path d="M11 17V6c0-4 5-4 5 0v8-8c0-3 5-3 5 0v9-6c0-3 5-3 5 0v9c0 7-5 12-11 12-5 0-8-6-11-10-2-3 2-5 4-2l3 3Z" fill="#e9bb98"/>',
    clock:'<circle cx="16" cy="17" r="11" fill="#e5eee8"/><path d="M16 10v8l5 3M12 2h8m-4 0v4M5 5l3 3m18-3-3 3"/>',
    ruler:'<path d="m4 22 19-19 7 7-19 19Z" fill="#ebd6a3"/><path d="m10 18 3 3m2-8 3 3m2-8 3 3"/>',
    pencil:'<path d="m5 21 17-17 6 6-17 17-8 2Z" fill="#e6c176"/><path d="m19 7 6 6M5 21l6 6M3 29l4-1"/>',
    palette:'<path d="M16 3C1 3-1 22 9 28c5 3 7-1 5-4-1-3 2-5 6-4 15 3 10-17-4-17Z" fill="#e9d7b4"/><circle cx="10" cy="10" r="2" fill="#b96e57"/><circle cx="19" cy="8" r="2" fill="#7eae94"/><circle cx="24" cy="14" r="2" fill="#c6a04b"/><circle cx="7" cy="18" r="2" fill="#6f9bb0"/>',
    list:'<rect x="6" y="3" width="21" height="27" rx="3" fill="#faf4df"/><path d="m10 10 1 1 2-3m3 2h6m-12 8 1 1 2-3m3 2h6m-12 8h12"/>',
    folder:'<path d="M3 8V5h11l3 4h12v19H3Z" fill="#e6bd74"/><path d="M3 12h26"/>',
    link:'<path d="m12 21-3 3a6 6 0 0 1-8-8l7-7a6 6 0 0 1 8 0m0 14a6 6 0 0 0 8 0l7-7a6 6 0 0 0-8-8l-3 3M10 22 22 10"/>',
    chart:'<path d="M4 3v26h25M9 23v-7m7 7V9m7 14V4" stroke-width="3"/>',
    talk:'<path d="M4 5h24v18H14l-7 6v-6H4Z" fill="#e0ece5"/><path d="M9 11h14M9 16h10"/>',
    heart:'<path d="M16 28C7 22 1 16 3 9c2-7 10-7 13-1 3-6 11-6 13 1 2 7-4 13-13 19Z" fill="#d89488"/>',
    target:'<circle cx="16" cy="16" r="13" fill="#f0e8cf"/><circle cx="16" cy="16" r="8"/><circle cx="16" cy="16" r="3" fill="#6b967d"/><path d="m17 15 12-12"/>',
    flag:'<path d="M6 30V3m0 1c8-5 12 5 21 0v13c-9 5-13-5-21 0" fill="#c9ddc9"/>',
    lock:'<rect x="6" y="13" width="20" height="17" rx="3" fill="#d8d9c8"/><path d="M10 13V8a6 6 0 0 1 12 0v5M16 20v4"/>',
    home:'<path d="m3 15 13-12 13 12M7 12v17h18V12M13 29V19h6v10" fill="#e6d8b8"/>',
    calendar:'<rect x="4" y="6" width="24" height="24" rx="3" fill="#f5f0df"/><path d="M4 13h24M10 2v7m12-7v7M10 19h3m6 0h3m-12 6h3m6 0h3"/>',
    science:'<path d="M11 2h10m-8 0v10L4 26c-1 2 1 4 3 4h18c2 0 4-2 3-4L19 12V2M9 20h14" fill="#c6dfd6"/><circle cx="16" cy="23" r="1"/><circle cx="19" cy="17" r="1"/>',
    dice:'<rect x="4" y="4" width="24" height="24" rx="5" fill="#f4e8c8"/><circle cx="10" cy="10" r="1.5"/><circle cx="22" cy="10" r="1.5"/><circle cx="16" cy="16" r="1.5"/><circle cx="10" cy="22" r="1.5"/><circle cx="22" cy="22" r="1.5"/>',
    slide:'<path d="M5 29V5h7v23M5 11h7m-7 7h7M10 8c10 1 8 17 20 19" stroke-width="3"/><path d="M10 5c12 0 10 17 21 19" stroke="#b6a45f" stroke-width="3"/>',
    stairs:'<path d="M3 28h6v-7h7v-7h7V7h7M6 3h4v10m-4-4 4 4 4-4"/>',
    people:'<circle cx="11" cy="9" r="5" fill="#e8bd9e"/><circle cx="24" cy="10" r="4" fill="#c28e6f"/><path d="M2 28c0-16 18-16 18 0Zm18-13c7-2 12 4 11 13h-8" fill="#b2cdb9"/>',
    ear:'<path d="M8 12c-1-12 18-14 19-2 1 7-9 10-9 15 0 6-10 6-10-1m6-13c0-5 8-5 8 0 0 4-5 4-5 7" fill="#ebbd9c"/>',
    eye:'<path d="M2 16C9 3 23 3 30 16 23 29 9 29 2 16Z" fill="#f5f0df"/><circle cx="16" cy="16" r="6" fill="#9cb9a2"/><circle cx="16" cy="16" r="2" fill="#244936"/>',
    leaf:'<path d="M5 27C-3 5 14 3 29 3c0 16-4 28-24 24ZM5 27 23 9m-13 12 1-9m5 3 8 1" fill="#b8d4ae"/>',
    sparkle:'<path d="m17 3 3 9 9 3-9 3-3 10-3-10-10-3 10-3Zm-11 0v5m-3-3h6m18 18v6m-3-3h6" fill="#e8ca84"/>',
    warning:'<path d="m16 3 14 26H2Z" fill="#f2dca4"/><path d="M16 11v9m0 4v1"/>',
    plus:'<path d="M16 5v22M5 16h22" stroke-width="3"/>',minus:'<path d="M5 16h22" stroke-width="3"/>',
    equal:'<path d="M5 11h22M5 21h22" stroke-width="3"/>',
    scissors:'<circle cx="7" cy="24" r="5"/><circle cx="24" cy="24" r="5"/><path d="m10 20 16-17M21 20 5 3"/>',
    sun:'<circle cx="16" cy="16" r="7" fill="#eac466"/><path d="M16 1v4m0 22v4M1 16h4m22 0h4M5 5l3 3m16 16 3 3M5 27l3-3M24 8l3-3"/>',
    cloud:'<path d="M8 26C-1 26-1 13 8 13 8 2 25 2 25 14c9-1 10 12 0 12Z" fill="#d8e5e9"/>',
    drop:'<path d="M16 2C11 10 4 17 5 22c2 13 22 13 22 0 0-6-7-14-11-20Z" fill="#a1c8d5"/><path d="M10 21c0 3 2 5 5 5"/>',
    snow:'<path d="M16 2v28M3 9l26 14M3 23 29 9M11 4l5 5 5-5m-10 24 5-5 5 5M3 14l7-1-2-7m16 20-2-7 7-1M8 26l2-7-7-1M29 14l-7-1 2-7" stroke="#5f93a9"/>',
    music:'<path d="M12 23V6l16-3v17M12 11l16-3"/><ellipse cx="7" cy="25" rx="5" ry="4" fill="#9fbca4"/><ellipse cx="23" cy="22" rx="5" ry="4" fill="#9fbca4"/>',
    bag:'<path d="M6 10h20l3 20H3Z" fill="#ddbe8c"/><path d="M11 11V7a5 5 0 0 1 10 0v4"/>',
    recycle:'<path d="m12 3 4 1 6 10m-2-9 2 9-8-2M29 18l-1 4H16m10 6-10-6 6-6M10 29l-4-1L1 17m1 7-1-7 8 1"/>',
    balance:'<path d="M16 3v26M8 29h16M4 9l24-4M7 8 2 21h10Zm18-3-5 13h10Z" fill="#d8e3d4"/>',
    film:'<rect x="3" y="6" width="26" height="23" rx="2" fill="#e6e9e2"/><path d="M3 13h26M7 6l4 7m5-7 4 7m4-7 4 7m-16 4v9l8-4Z"/>',
    globe:'<circle cx="16" cy="16" r="13" fill="#bad5d8"/><path d="M3 16h26M16 3c-9 8-9 18 0 26 9-8 9-18 0-26ZM5 9h22M5 23h22"/>',
    brain:'<path d="M16 5c-5-6-12 0-10 5-8 4-5 14 1 14-1 8 9 9 9 2 0 7 10 6 9-2 6 0 9-10 1-14 2-5-5-11-10-5Zm0 0v21M7 10c5-1 5 5 2 7m16-7c-5-1-5 5-2 7M7 24l4-4m14 4-4-4" fill="#e4c6be"/>',
    puzzle:'<path d="M3 4h10c-2 8 8 8 6 0h10v9c-8-2-8 8 0 6v10H19c2-8-8-8-6 0H3V19c8 2 8-8 0-6Z" fill="#c4d6bd"/>'
  };
  const aliases = Object.create(null);
  function add(name, symbols, label) { symbols.split(' ').forEach(s => { if(s) aliases[clean(s)] = [name,label]; }); }
  add('book','📖 📘 📗 📙 📕 📔 📓 📒','carte'); add('books','📚 🗂','bibliotecă');
  add('search','🔍 🔎 🕵 🧐','caută'); add('sound','🔊 🔉 🔈 🗣','ascultă'); add('mute','🔇','sunet oprit');
  add('check','✅ ✔ ✓ ☑ 👍','corect'); add('cross','❌ ✖ ✕ ❎ 👎','mai încearcă');
  add('star','⭐ 🌟 ★ ✨','stea'); add('trophy','🏆','reușită'); add('medal','🏅 🎖','medalie');
  add('reset','🔄 🔁 🔃 ↻','din nou'); add('right','➡ ➜ 👉 ⏩','înainte'); add('left','⬅ 👈','înapoi');
  add('up','⬆ 👆 ☝','sus'); add('down','⬇ 👇','jos'); add('play','▶ ⏵','pornește'); add('stop','⏹','oprește');
  add('print','🖨','tipărește'); add('bulb','💡','indiciu'); add('help','❓ ❔ 🤔','întrebare');
  add('hand','✋ 🖐 👏 🙋 🙌','participă'); add('clock','⏱ ⏰ 🕰','timp'); add('ruler','📏 📐','măsoară');
  add('pencil','✏ ✍ 🖊 🖋 🖍','scrie'); add('palette','🎨','culori'); add('list','📋 📄 📝 📰','fișă');
  add('folder','📁 📂','dosar'); add('link','🔗','legătură'); add('chart','📊 📈','progres'); add('talk','💬 🗨','vorbim');
  add('heart','❤','încurajare'); add('target','🎯','obiectiv'); add('flag','🏁 🚩','final');
  add('lock','🔒 🔐','blocat'); add('home','🏠 🏡','acasă'); add('calendar','📅 🗓','calendar');
  add('science','🧪 ⚗','explorare'); add('dice','🎲','alegere'); add('slide','🛝 🎢','tobogan');
  add('stairs','🪜','pași'); add('people','👫 👥','împreună'); add('ear','👂','auz'); add('eye','👁','observă');
  add('leaf','🍃','frunză'); add('sparkle','🎉 🎊 💥','reușită'); add('warning','⚠ ⛔ 🚫','atenție');
  add('plus','➕','plus'); add('minus','➖','minus'); add('equal','🟰','egal'); add('scissors','✂','decupează');
  add('sun','☀ 🌞','soare'); add('cloud','☁ 🌥','nor'); add('drop','💧 💦','apă'); add('snow','❄ 🌨','zăpadă');
  add('music','🎵 🎶 🎼','muzică'); add('bag','🎒 🛍','materiale'); add('recycle','♻','reciclare');
  add('balance','⚖','compară'); add('film','🎬','film'); add('globe','🌍 🌎 🌏 🌐 🗺','lume');
  add('brain','🧠','gândim'); add('puzzle','🧩','joc');
  // Facial expressions remain semantic pictures until matching natural portraits are available.
  const circles={'🔴':'#c76658','🟡':'#e3ba50','🟢':'#619b74','🔵':'#6b99be','⚫':'#38433e','⚪':'#faf8eb','🟤':'#9e7756','🟫':'#9e7756','🟥':'#c76658','🟦':'#6b99be'};
  
  let segmenter; try { segmenter = new Intl.Segmenter('ro', {granularity:'grapheme'}); } catch (_) {}
  const parts=s=>segmenter?[...segmenter.segment(s)].map(v=>v.segment):Array.from(s);
  function svg(name) {
    return '<svg class="eps-v-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[name]+'</svg>';
  }
  function get(symbol) {
    const s=clean(symbol);
    if(photos[s]) { const [key,label]=photos[s]; return {kind:'illustration',key,label,src:new URL('img/realiste/'+key+'.webp',baseURL).href}; }
    if(aliases[s]) { const [key,label]=aliases[s]; return {kind:'icon',key,label}; }
    if(circles[s])return {kind:'color',key:s,label:'culoare',color:circles[s],square:['🟫','🟥','🟦'].includes(s)};
    const n=s.match(/^([0-9#*])\u20e3$/);if(n)return {kind:'number',key:n[1],label:n[1]};
    if(s==='🔢'||s==='🔟')return {kind:'number',key:s==='🔟'?'10':'123',label:'numere'};
    if(s==='🔤')return {kind:'number',key:'Aa',label:'litere'};
    return null;
  }
  function html(symbol, className) {
    const a=get(symbol);if(!a)return '';
    let art=a.kind==='illustration'?'<img class="eps-v-picture" alt="" aria-hidden="true" draggable="false" decoding="async" src="'+esc(a.src)+'">':a.kind==='icon'?svg(a.key):a.kind==='color'?'<svg class="eps-v-icon" viewBox="0 0 32 32" aria-hidden="true">'+(a.square?'<rect x="4" y="4" width="24" height="24"':'<circle cx="16" cy="16" r="12"')+' fill="'+a.color+'" stroke="#294c38" stroke-width="1.5"/></svg>':'<img class="eps-v-picture eps-v-number" alt="" aria-hidden="true" src="data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 32"><rect x="1" y="1" width="38" height="30" rx="5" fill="#eef2df" stroke="#315c45"/><text x="20" y="23" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" fill="#315c45">'+esc(a.key)+'</text></svg>')+'">';
    return '<span class="eps-v '+esc(className||'')+'" data-eps-symbol="'+esc(symbol)+'" data-eps-kind="'+a.kind+'" role="img" aria-label="'+esc(a.label)+'"><span class="eps-v-original" aria-hidden="true">'+esc(symbol)+'</span>'+art+'</span>';
  }
  function replaceText(node) {
    if(!node.parentElement||node.parentElement.closest('script,style,textarea,pre,code,option,svg,canvas,.eps-v,[data-eps-visual-ignore]'))return;
    if(!/[\u2300-\u2bff\u{1f000}-\u{1faff}]/u.test(node.data))return;
    const segments=parts(node.data);if(!segments.some(s=>get(s)))return;
    const fragment=document.createDocumentFragment();
    let plainText='';
    const flushText=()=>{if(plainText){fragment.append(document.createTextNode(plainText));plainText='';}};
    segments.forEach(s=>{const str=html(s);if(!str){plainText+=s;return;}flushText();const t=document.createElement('template');t.innerHTML=str;fragment.append(t.content);});
    flushText();
    node.replaceWith(fragment);
  }
  function replaceImage(img) {
    if(img.closest('.eps-v')||img.hasAttribute('data-eps-visual-ignore'))return;
    const raw=img.getAttribute('src')||'';const short=raw.match(/(?:^|\/)img\/([^/]+\.webp)(?:\?.*)?$/);if(!short)return;
    const symbol=(window.EPSVisualLegacy||{})['img/'+short[1]];const a=get(symbol);if(!a)return;
    if(a.kind==='illustration'){
      if(img.src===a.src)return;
      img.dataset.epsOriginalSrc=raw;img.dataset.epsSymbol=symbol;img.src=a.src;img.classList.add('eps-v-replaced');
      if(!img.alt)img.alt=a.label;
    }else{
      const wrap=document.createElement('span');wrap.innerHTML=html(symbol,'eps-v-raster-replacement '+img.className);
      const token=wrap.firstElementChild;token.dataset.epsOriginalSrc=raw;
      token.querySelector('.eps-v-original')?.remove(); // Replacing an IMG must not add text to an answer label.
      if(img.getAttribute('style'))token.setAttribute('style',img.getAttribute('style'));
      img.replaceWith(token);
    }
  }
  const pending=new Set();let queued=false;
  function sweep(root) {
    if(!root||!root.isConnected)return;
    if(root.nodeType===3){replaceText(root);return;}
    if(root.nodeType!==1&&root.nodeType!==9)return;
    if(root.matches&&root.matches('img'))replaceImage(root);
    root.querySelectorAll?.('img').forEach(replaceImage);
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(replaceText);
  }
  function queue(root){pending.add(root);if(queued)return;queued=true;queueMicrotask(()=>{queued=false;const list=[...pending];pending.clear();list.forEach(sweep);});}
  function start(){sweep(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')queue(m.target);else if(m.type==='attributes')queue(m.target);else m.addedNodes.forEach(queue);}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['src']});}
  function report(){
    const visible=e=>!!(e.getClientRects().length)&&getComputedStyle(e).visibility!=='hidden';
    const unhandled={},legacy=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){const n=walker.currentNode,e=n.parentElement;if(!e||!visible(e)||e.closest('script,style,textarea,pre,code,option,.eps-v-original'))continue;for(const s of parts(n.data))if(/[\u{1f000}-\u{1faff}\u2600-\u27ff]/u.test(s)&&!get(s))unhandled[s]=(unhandled[s]||0)+1;}
    document.querySelectorAll('img').forEach(i=>{if(!visible(i))return;const m=(i.getAttribute('src')||'').match(/(?:^|\/)img\/([^/]+\.webp)/);if(m&&(window.EPSVisualLegacy||{})['img/'+m[1]])legacy.push({file:m[1],symbol:window.EPSVisualLegacy['img/'+m[1]]});});
    return {rendered:document.querySelectorAll('.eps-v,[data-eps-original-src]').length,unhandledVisible:unhandled,legacyVisible:legacy};
  }
  window.EPSVisuals=Object.freeze({html,get,svg,parts,report,sweep,configure:options=>{if(options?.baseURL)baseURL=new URL(options.baseURL,location.href).href;queue(document.body);}});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
}());
