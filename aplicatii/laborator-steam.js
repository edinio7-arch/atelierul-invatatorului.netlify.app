"use strict";

const $ = id => document.getElementById(id);
const scene = $("scene");
const ctx = scene.getContext("2d");
if (new URLSearchParams(location.search).has("integrat")) {
  document.body.classList.add("integrat");
}
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let active;
let state;
let frame;
let previousTime;
const notebooks = new Map();

function fill(color, x, y, w, h) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}
function circle(x, y, radius, color) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}
function line(points, color, width = 3) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}
function shape(points, color) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}
function label(text, x, y, color = "#ffffff", size = 27) {
  ctx.font = `800 ${size}px Nunito, system-ui`;
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}
function result(text) {
  $("result").textContent = text;
  scene.setAttribute("aria-label", text);
}

const planets = [
  ["Mercur", .39, .24, .38, "#b8a69b"], ["Venus", .72, .62, .95, "#ebc575"],
  ["Pământ", 1, 1, 1, "#69bbda"], ["Marte", 1.52, 1.88, .53, "#e07d57"],
  ["Jupiter", 5.2, 11.86, 11.2, "#f2cb9d"], ["Saturn", 9.54, 29.46, 9.45, "#ddc088"],
  ["Uranus", 19.2, 84, 4, "#a2dad6"], ["Neptun", 30.1, 165, 3.88, "#7595ec"]
];
function showPlanets() {
  fill("#121f38", 0, 0, 900, 510);
  if (state.view === "orbit") {
    circle(440, 255, 19, "#ffd071");
    planets.forEach(([name, au, years, size, color], i) => {
      const radius = 37 + i * 27;
      ctx.beginPath();
      ctx.ellipse(440, 255, radius * 1.55, radius, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "#476283";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const angle = i * 1.04 + state.time / years * Math.PI * 2;
      const x = 440 + Math.cos(angle) * radius * 1.55;
      const y = 255 + Math.sin(angle) * radius;
      circle(x, y, 7 + Math.sqrt(size) * 2, color);
      if (i === state.planet) label(name, x + (x > 640 ? -110 : 16), y - 10);
    });
    const [name, , years] = planets[state.planet];
    const period = years === 1 ? "un an terestru" : `${years.toLocaleString("ro-RO")} ani tereștri`;
    return `În animație, ${name} încheie o orbită în aproximativ ${period}. Orbitele sunt schematice.`;
  }
  planets.forEach(([name, au, years, size, color], i) => {
    const x = 115 + i % 4 * 220;
    const y = 125 + Math.floor(i / 4) * 235;
    const radius = state.view === "size" ? size * 5 : 15 + Math.sqrt(size) * 10;
    if (i === state.planet) circle(x, y, Math.max(radius + 8, 24), "#43566b");
    circle(x, y, radius, color);
    ctx.textAlign = "center";
    label(name, x, y + 84);
    if (state.view === "distance") label(`${au} UA`, x, y + 114, "#b9dbe6", 22);
    ctx.textAlign = "left";
  });
  const [name, ua, years, size] = planets[state.planet];
  if (state.view === "distance") return `${name} este la circa ${ua} UA de Soare, în medie. O UA este distanța medie Pământ–Soare. Pozițiile din desen nu sunt la scară.`;
  if (state.view === "size") return `Diametrul planetei ${name} este de circa ${size} ori diametrul Pământului. Discurile au diametre proporționale.`;
  return "De la Soare spre exterior: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus și Neptun. Desen schematic.";
}

const regions = [
  ["Europa", 46, 21], ["Africa", 17, 26], ["Asia", 45, 98], ["Australia", -25, 134],
  ["America de Nord", 44, -102], ["America de Sud", -17, -63], ["Antarctica", -79, 0]
];
const land = [
  [[64,-165],[68,-110],[52,-57],[47,-57],[22,-79],[13,-86],[26,-112],[54,-133]],
  [[12,-81],[9,-57],[-7,-35],[-26,-48],[-55,-68],[-34,-73],[-6,-81]],
  [[36,-10],[49,-12],[63,5],[68,42],[60,68],[75,111],[64,161],[46,145],[22,104],[8,103],[23,79],[10,76],[25,61],[32,33],[37,25]],
  [[34,-7],[38,16],[29,34],[12,51],[-2,42],[-21,37],[-35,20],[-24,11],[1,8],[6,-10],[19,-17]],
  [[-12,130],[-15,145],[-27,153],[-39,143],[-34,115],[-21,115]],
  [[-75,-179],[-72,-116],[-68,-58],[-74,0],[-71,60],[-74,120],[-75,179],[-89,179],[-89,-179]]
];
const globeTexture = document.createElement("canvas");
globeTexture.width=720;
globeTexture.height=360;
const globeContext=globeTexture.getContext("2d");
globeContext.fillStyle="#2985ad";
globeContext.fillRect(0,0,720,360);
for(const continent of land) {
  globeContext.beginPath();
  continent.forEach(([lat,lon],i)=>{
    const x=(lon+180)*2;
    const y=(90-lat)*2;
    if(i) globeContext.lineTo(x,y);
    else globeContext.moveTo(x,y);
  });
  globeContext.closePath();
  globeContext.fillStyle="#a8cb83";
  globeContext.fill();
}
const globePixels=globeContext.getImageData(0,0,720,360).data;
const globeDisk=ctx.createImageData(410,410);
function showEarth() {
  fill("#102c43", 0, 0, 900, 510);
  circle(450, 253, 216, "#315d79");
  const center=state.longitude;
  for(let y=0;y<410;y++) {
    const dy=(205-y)/205;
    const row=Math.min(359,Math.floor((90-Math.asin(dy)*180/Math.PI)*2));
    for(let x=0;x<410;x++) {
      const dx=(x-205)/205;
      const distance=dx*dx+dy*dy;
      if(distance>=1) continue;
      const longitude=center+Math.atan2(dx,Math.sqrt(1-distance))*180/Math.PI;
      const column=Math.floor(((longitude+540)%360)*2);
      const source=(row*720+column)*4;
      const target=(y*410+x)*4;
      const shade=.86+.14*Math.sqrt(1-distance);
      for(let channel=0;channel<3;channel++) globeDisk.data[target+channel]=globePixels[source+channel]*shade;
      globeDisk.data[target+3]=255;
    }
  }
  ctx.putImageData(globeDisk,245,48);
  ctx.save();
  ctx.globalCompositeOperation="destination-over";
  fill("#102c43",0,0,900,510);
  circle(450,253,216,"#315d79");
  ctx.restore();
  line([[245,253],[655,253]], "#e1eee9", 2);
  const [name,lat,lon]=regions[state.region];
  const relative=(lon-center)*Math.PI/180;
  if(Math.cos(relative)>0) {
    const x=450+205*Math.cos(lat*Math.PI/180)*Math.sin(relative);
    const y=253-205*Math.sin(lat*Math.PI/180);
    circle(x,y,7,"#ffdb79");
    ctx.textAlign="center";
    label(name,x,Math.max(33,y-13),"#fff5ce",24);
    ctx.textAlign="left";
  }
  return `${name} este continentul selectat. Linia albă marchează Ecuatorul. Glob schematic, cu forme simplificate.`;
}

function landscape(sky, ground = "#71a283") {
  fill(sky, 0, 0, 900, 510);
  shape([[0,385],[140,120],[265,286],[359,175],[490,375],[640,294],[900,390],[900,510],[0,510]], "#577d77");
  shape([[69,257],[140,120],[196,194],[163,185],[140,214],[125,194]], "#e4ece7");
  shape([[0,380],[205,355],[330,402],[535,345],[690,384],[900,350],[900,510],[0,510]], ground);
}
function cloud(x, y) {
  [[0,0,29],[30,-15,37],[65,0,30]].forEach(([dx,dy,r]) => circle(x + dx,y + dy,r,"#e8eef1"));
}
function showWeather() {
  const {temp, moisture, wind, sun} = state;
  landscape(sun > 1 ? "#83c6da" : "#899eae");
  if (sun > 0) circle(700, 105, 22 + sun * 9, "#ffdb7c");
  if (moisture > 0) cloud(258 + wind * 46, 125);
  if (moisture > 1) cloud(490 + wind * 34, 165);
  if (moisture === 3) {
    for (let i = 0; i < 22; i++) {
      const x = 235 + i % 11 * 38 + wind * 15;
      const y = 205 + Math.floor(i / 11) * 39 + i % 3 * 20;
      if (temp <= 0) circle(x, y, 5, "#f4fcff");
      else line([[x,y],[x - wind * 4,y + 19]], "#dbf2ff", 5);
    }
  }
  const names = ["calm","adiere","vânt moderat","vânt puternic"];
  const sky = ["senin","parțial noros","înnorat",temp <= 0 ? "ninsoare în model" : "ploaie în model"];
  if (wind) line([[100,96],[170 + wind * 20,96],[156 + wind * 20,82]], "#f7fdf9", 5);
  label(`${temp} °C`, 35, 475);
  return `${temp} °C · ${sky[moisture]} · ${names[wind]}. Modelul folosește un prag simplificat pentru precipitații.`;
}
function showRiver() {
  landscape("#a5cddb");
  const wide = 10 + state.rain * 8;
  fill("#5babc9", 706, 330, 194, 180);
  line([[144,205],[220,283],[214,337],[340,364],[418,351],[519,403],[690,404],[754,416]], "#beeaf3", wide + 8);
  line([[144,205],[220,283],[214,337],[340,364],[418,351],[519,403],[690,404],[754,416]], "#489dc4", wide);
  if (state.rain) cloud(108,105);
  for (let i=0;i<state.rain*4;i++) line([[92+i*12,140],[88+i*12,155]],"#d8f4ff",3);
  for (let i=0;i<state.wind;i++) line([[735,371+i*25],[795,371+i*25],[820,367+i*25]],"#def4f0",4);
  label("Izvor", 150, 214);
  label("Curs de apă", 262, 323);
  label("Mare", 794, 479);
  return `Ploaie pe munte: ${["deloc","puțină","moderată","multă"][state.rain]}. În model crește lățimea cursului de apă când plouă mai mult. Vântul schimbă valurile mării.`;
}
function showWater() {
  fill("#d8e6e2",0,0,900,510);
  fill("#597d73",0,405,900,105);
  const t = state.temp;
  if (t <= 0) {
    if (t === 0) fill("#68b9df",250,365,240,36);
    for (let i=0;i<(t===0?3:6);i++) fill(i%2?"#98c9e8":"#b3dcf3",273+i%3*66,315+Math.floor(i/3)*40,56,35);
  } else {
    fill("#68b9df",250,337,240,64);
    if (t >= 100) {
      for (let i=0;i<5;i++) {
        circle(280+i*43,365-i%2*17,8,"#e7f8ff");
        circle(286+i*43,210-i%3*27,17,"#eff8f8");
      }
    }
  }
  line([[248,245],[248,402],[492,402],[492,245]], "#3b6266", 7);
  if (state.lid) {
    line([[240,230],[500,230]],"#527580",12);
    if (t >= 100) for(let i=0;i<7;i++) circle(269+i*30,244+i%2*7,5,"#559dce");
  }
  line([[621,104],[621,378]],"#f7fafa",28);
  line([[621,378],[621,378-(t+20)*2.12]],"#b64d42",11);
  circle(621,393,20,"#b64d42");
  label(`${t} °C`,660,285,"#25463f",31);
  if (t === 0) return "În jurul a 0 °C, gheața și apa lichidă pot coexista. În model, gheața este încă vizibilă.";
  if (t < 0) return "Solid · Gheața își păstrează forma.";
  if (t < 100) return "Lichid · Apa ia forma vasului. Evaporarea de la suprafață poate avea loc și fără fierbere.";
  return state.lid ? "Fierbere · Pe capacul rece, vaporii se condensează în picături." : "Fierbere · Se formează bule de vapori. Aburul alb vizibil este alcătuit din picături mici de apă.";
}

const romania = [[168,208],[194,151],[250,146],[292,116],[354,122],[398,93],[473,91],[528,109],[570,160],[600,171],[632,235],[662,272],[720,269],[755,295],[725,359],[660,382],[610,348],[525,379],[450,373],[400,400],[342,372],[293,376],[264,338],[216,314],[188,266]];
function showRomania() {
  fill("#e1eee9",0,0,900,510);
  shape(romania,"#91bd84");
  fill("#81b7ce",756,275,144,135);
  if (state.layer === "relief") {
    shape([[291,145],[405,128],[500,132],[556,202],[547,250],[510,304],[465,330],[351,312],[267,265],[280,195]],"#e8cf89");
    shape([[356,170],[426,155],[481,179],[508,240],[486,276],[437,299],[378,294],[331,251],[335,220],[368,206],[411,254],[452,252],[461,212],[435,189]],"#9f825e");
    label("Carpații",377,220,"#2c392d");
    label("Câmpie",451,348,"#234336");
  } else {
    line([[173,294],[254,342],[340,377],[430,367],[524,367],[606,344],[652,368],[727,315]],"#287b9e",9);
    line([[490,144],[508,225],[556,273],[564,357]],"#287b9e",6);
    label("Dunărea",393,420,"#18546b");
    label("Siret",497,203,"#18546b");
    label("Marea",778,322,"#214c5e",23);
    label("Neagră",778,348,"#214c5e",23);
  }
  return state.layer === "relief" ? "Relief · Munții sunt desenați în brun, dealurile în galben, câmpiile în verde. Hartă schematică." : "Ape · Urmărește cursul Dunării spre Marea Neagră și observă cum Siretul se varsă în Dunăre.";
}

const habitats = ["În apă", "Pe uscat", "În apă și pe uscat"];
const animals = [
  ["Păstrăv", 0, "Își ia oxigenul din apă prin branhii."],
  ["Vulpe", 1, "Își caută hrana și se adăpostește pe uscat."],
  ["Broască de lac", 2, "Broasca adultă trăiește în apropierea apei și se deplasează și pe uscat."],
  ["Meduză", 0, "Trăiește în mare."],
  ["Iepure de câmp", 1, "Își găsește adăpost și hrană pe uscat."],
  ["Crocodil", 2, "Înoată și vânează în apă, dar iese pe uscat și depune ouă acolo."]
];
function showHabitats() {
  landscape("#b8dce2");
  fill("#52a2bd",0,354,350,156);
  shape([[310,354],[397,343],[482,384],[493,510],[310,510]],"#dfc98d");
  label("Apă",102,441);
  label("Mal",348,443,"#30493e");
  label("Uscat",597,445,"#173e36");
  const [name] = animals[state.index];
  ctx.textAlign = "center";
  label(name,450,125,"#1b3939",52);
  ctx.textAlign = "left";
  return state.feedback || `Unde trăiește animalul? ${state.index + 1} din ${animals.length}.`;
}

const modules = {
  planete: {
    title:"Sistemul solar", question:"Care planetă încheie mai întâi o orbită în jurul Soarelui?",
    initial:{view:"order",time:0,running:false,planet:2},
    task:"CP: pune în ordine trei planete. Clasa a III-a: compară Pământul cu Marte, apoi cu Jupiter. Ține aceeași viteză a animației.",
    explain:"Planetele mai îndepărtate de Soare au perioade de revoluție mai lungi. O rotație în jurul axei unei planete și o orbită în jurul Soarelui sunt două mișcări distincte.",
    draw:showPlanets,
    controls(panel) {
      options(panel,"view",[["order","În ordine"],["orbit","În mișcare"],["size","Mărimi"],["distance","Distanțe"]],view => {
        state.running = view === "orbit" && !reducedMotion.matches;
        renderControls();
      });
      select(panel,"Planetă","planet",planets.map((p,i)=>[i,p[0]]),Number);
      if (state.view === "orbit") {
        button(panel,state.running?"Pauză":"Pornește",() => {state.running=!state.running; renderControls(); refresh();});
        button(panel,"Avansează cu un sfert de an",() => {state.running=false; state.time+=.25; renderControls(); refresh();});
        button(panel,"Reia de la început",() => {state.time=0; refresh();});
      }
    }
  },
  glob: {
    title:"Globul și continentele", question:"Ce continente se află de o parte și de alta a Ecuatorului?",
    initial:{longitude:21,region:0},
    task:"CP: găsește Europa și Africa. Clasa a III-a: rotește globul până la America de Sud și observă dacă Ecuatorul o traversează.",
    explain:"Ecuatorul împarte Pământul în emisfera nordică și emisfera sudică. Rotește modelul pentru a vedea regiuni aflate la alte longitudini.",
    draw:showEarth,
    controls(panel) {
      select(panel,"Centrează pe","region",regions.map((r,i)=>[i,r[0]]),Number,i=>{
        state.longitude=regions[i][2]; renderControls();
      });
      slider(panel,"Rotește spre est sau vest","longitude",-180,180,"°");
    }
  },
  vreme: {
    title:"Schimbăm vremea", question:"Ce observi dacă scazi temperatura și păstrezi norii la fel?",
    initial:{temp:19,moisture:1,wind:1,sun:2},
    task:"CP: spune dacă vezi soare, ploaie ori ninsoare. Clasa a III-a: compară două temperaturi la același nivel de umezeală și notează ce se schimbă.",
    explain:"Precipitațiile apar când picăturile de apă sau cristalele de gheață cresc și cad din nori. În realitate, tipul precipitației depinde și de straturile de aer traversate, nu doar de temperatura de la sol.",
    draw:showWeather,
    controls(panel) {
      slider(panel,"Temperatură","temp",-15,35," °C");
      slider(panel,"Umezeală în model","moisture",0,3);
      slider(panel,"Vânt","wind",0,3);
      slider(panel,"Soare","sun",0,3);
    }
  },
  rau: {
    title:"Din munți până la mare", question:"Ce se întâmplă cu râul când plouă mai mult la munte?",
    initial:{rain:1,wind:0},
    task:"CP: urmărește apa de la izvor la mare. Clasa a III-a: schimbă ploaia în două probe, păstrând vântul la aceeași valoare.",
    explain:"O parte din apa de ploaie se scurge la suprafață și ajunge în cursuri de apă. Vântul deasupra mării poate genera valuri. Lățimea din desen este un indiciu vizual, nu o măsurătoare.",
    draw:showRiver,
    controls(panel) {
      slider(panel,"Ploaie pe munte","rain",0,3);
      slider(panel,"Valuri produse de vânt","wind",0,3);
    }
  },
  apa: {
    title:"Din gheață în vapori", question:"Unde apar picăturile când apropii un capac rece?",
    initial:{temp:-10,lid:false},
    task:"CP: spune când vezi cuburi, apă și picături. Clasa a III-a: compară la 100 °C cele două probe, cu și fără capac rece.",
    explain:"În condiții obișnuite de presiune, gheața se topește în jurul valorii de 0 °C, iar apa fierbe în jurul valorii de 100 °C. Vaporii se pot condensa când întâlnesc o suprafață mai rece.",
    draw:showWater,
    controls(panel) {
      slider(panel,"Temperatura din vas","temp",-20,100," °C");
      options(panel,"lid",[[false,"Fără capac"],[true,"Capac rece"]]);
    }
  },
  romania: {
    title:"Relieful și apele României", question:"Ce legătură observi între relief și traseul apelor?",
    initial:{layer:"relief"},
    task:"CP: arată munții și câmpia. Clasa a III-a: schimbă stratul hărții, urmărește Dunărea și numește marea în care se varsă.",
    explain:"Pe hartă, culorile fac diferența între formele de relief, iar liniile albastre urmăresc cursurile de apă. Pentru trasee și poziții exacte, compară schița cu atlasul clasei.",
    draw:showRomania,
    controls(panel) { options(panel,"layer",[["relief","Relief"],["water","Ape"]]); }
  },
  animale: {
    title:"Animalele și habitatul lor", question:"Unde își petrece timpul fiecare animal?",
    initial:{index:0,correct:false,feedback:""},
    task:"CP: alege habitatul și numește animalul. Clasa a III-a: explică printr-un exemplu cum folosește animalul acel mediu.",
    explain:"Un habitat oferă spațiu, adăpost și resurse. Unele animale folosesc atât apa, cât și uscatul pentru hrană, adăpost sau reproducere.",
    draw:showHabitats,
    controls(panel) {
      const row=document.createElement("div");
      row.className="sort-card";
      row.textContent=animals[state.index][0];
      row.draggable=!state.correct;
      row.addEventListener("dragstart",e=>e.dataTransfer.setData("text/plain",row.textContent));
      panel.append(row);
      const choose = index => {
        if (state.correct) return;
        const [name, correctIndex, why] = animals[state.index];
        state.correct=index===correctIndex;
        state.feedback=state.correct?`Corect! ${why}`:`Mai încearcă. Unde se adăpostește sau își caută hrana: ${name}?`;
        renderControls();
        refresh();
        (panel.querySelector(".primary") || panel.querySelectorAll("button")[index])?.focus();
      };
      habitats.forEach((name,index)=>{
        const target=button(panel,name,()=>choose(index));
        target.disabled=state.correct;
        target.addEventListener("dragover",e=>e.preventDefault());
        target.addEventListener("drop",e=>{
          e.preventDefault();
          if(e.dataTransfer.getData("text/plain")===row.textContent) choose(index);
        });
      });
      if(state.correct) {
        const last=state.index===animals.length-1;
        const next=button(panel,last?"Reia sortarea":"Următorul animal",()=>{
          state.index=last?0:state.index+1; state.correct=false; state.feedback="";
          renderControls(); refresh(); panel.querySelector("button")?.focus();
        });
        next.className="primary";
      }
    }
  }
};

function button(parent,text,click) {
  const b=document.createElement("button");
  b.type="button";
  b.textContent=text;
  b.addEventListener("click",click);
  parent.append(b);
  return b;
}
function options(panel,key,values,onChange) {
  const row=document.createElement("div");
  row.className="buttons";
  panel.append(row);
  values.forEach(([value,text],i)=>{
    const b=button(row,text,()=>{
      state[key]=value;
      for(const [j,item] of Array.from(row.children).entries()) item.setAttribute("aria-pressed",String(i===j));
      onChange?.(value);
      if (!b.isConnected) $("controls").querySelectorAll(".buttons button")[i]?.focus();
      refresh();
    });
    b.setAttribute("aria-pressed",String(state[key]===value));
  });
}
function slider(panel,name,key,min,max,unit="") {
  const label=document.createElement("label");
  const output=document.createElement("span");
  const range=document.createElement("input");
  range.type="range";
  range.min=min;
  range.max=max;
  range.value=state[key];
  range.setAttribute("aria-label",name);
  const update=()=>{output.textContent=`${state[key]}${unit}`; range.setAttribute("aria-valuetext",output.textContent);};
  range.addEventListener("input",()=>{
    state[key]=Number(range.value); update(); refresh();
  });
  label.append(name," · ",output,range);
  panel.append(label);
  update();
}
function select(panel,name,key,entries,coerce,onChange) {
  const label=document.createElement("label");
  const select=document.createElement("select");
  label.append(name,select);
  entries.forEach(([value,text])=>select.add(new Option(text,value)));
  select.value=state[key];
  select.addEventListener("change",()=>{
    state[key]=coerce(select.value); onChange?.(state[key]);
    if(!select.isConnected) $("controls").querySelector("select")?.focus();
    refresh();
  });
  panel.append(label);
}
function tick(time) {
  state.time+=Math.min(.1,(time-previousTime)/1000)*.35;
  previousTime=time;
  modules[active].draw();
  frame=requestAnimationFrame(tick);
}
function refresh() {
  cancelAnimationFrame(frame);
  result(modules[active].draw());
  if(active==="planete" && state.view==="orbit" && state.running) {
    previousTime=performance.now();
    frame=requestAnimationFrame(tick);
  }
}
function renderControls() {
  $("controls").replaceChildren();
  modules[active].controls($("controls"));
}
function restoreNotebook(id) {
  if(!notebooks.has(id)) {
    let saved={};
    try { saved=JSON.parse(localStorage.getItem("atelier.steam.lab."+id)||"{}") || {}; } catch {}
    notebooks.set(id,saved);
  }
  for(const field of document.querySelectorAll("[data-note]")) field.value=notebooks.get(id)[field.dataset.note] || "";
  $("saving").textContent="";
}
function openLab(id) {
  active=Object.hasOwn(modules,id)?id:"planete";
  state={...modules[active].initial};
  const module=modules[active];
  $("title").textContent=module.title;
  $("question").textContent=module.question;
  $("task").textContent=module.task;
  $("explain").textContent=module.explain;
  for(const tab of $("units").children) tab.setAttribute("aria-pressed",String(tab.dataset.unit===active));
  restoreNotebook(active);
  renderControls();
  refresh();
}
for(const [id,module] of Object.entries(modules)) {
  const tab=button($("units"),module.title,()=>{
    if(id===active) return;
    if(location.hash==="#"+id) openLab(id);
    else location.hash=id;
  });
  tab.dataset.unit=id;
}
for(const field of document.querySelectorAll("[data-note]")) {
  field.addEventListener("input",()=>{
    const notes=notebooks.get(active);
    notes[field.dataset.note]=field.value;
    try {
      localStorage.setItem("atelier.steam.lab."+active,JSON.stringify(notes));
      $("saving").textContent="";
    } catch { $("saving").textContent="Browserul nu a putut salva. Notițele rămân aici cât timp pagina este deschisă."; }
  });
}
$("fullscreen").addEventListener("click",async()=>{
  try {
    if(document.fullscreenElement) await document.exitFullscreen();
    else await $("lab").requestFullscreen();
  } catch { $("fullscreen").textContent="Ecran complet indisponibil aici"; }
});
document.addEventListener("fullscreenchange",()=>{
  $("fullscreen").textContent=document.fullscreenElement?"Ieși din ecran complet":"Pe tot ecranul";
});
$("print").addEventListener("click",()=>window.print());
window.addEventListener("hashchange",()=>openLab(location.hash.slice(1)));
openLab(location.hash.slice(1));
