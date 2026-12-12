(function () {
  "use strict";
  const get=id=>document.getElementById(id);
  const params=new URLSearchParams(location.search);
  const [grade,subject,lesson,stage]=["clasa","materie","lectie","etapa"].map(key=>params.get(key));
  const names={
    intelegere:"Joc pentru înțelegere",
    "joc-recapitulare":"Joc de recapitulare",
    recapitulare:"Fișă de recapitulare",
    evaluare:"Evaluare fără indicii"
  };
  if(!Object.hasOwn(names,stage))return;
  const topic=window.atelierPractice.match(grade,subject,lesson);
  if(!topic){
    get("instructions").textContent="Alege o lecție cu activități disponibile din Atelier.";
    return;
  }
  get("back").href="../index.html?"+new URLSearchParams({clasa:grade,materie:subject,lectie:lesson})+"#learningPath";
  get("context").textContent=(grade==="CP"?"Clasa pregătitoare":"Clasa "+grade)+" · "+subject+" · "+topic.lesson;
  get("title").textContent=names[stage];
  const worksheet=stage==="recapitulare";
  const immediate=stage==="intelegere";
  const review=stage==="joc-recapitulare";
  get("instructions").textContent=worksheet?"Încercuiește răspunsul corect și justifică alegerea. Fiecare exercițiu valorează 1 punct.":
    immediate?"Alege un răspuns și verifică imediat. Poți încerca din nou.":
    review?"Răspunde la toate întrebările, apoi verifică scorul.":
    "Răspunde la toate întrebările și trimite lucrarea. Rezultatul apare la final. Fiecare răspuns corect valorează 1 punct.";
  const shuffled=values=>{
    const a=values.slice();
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };
  const subset=stage==="evaluare"?topic.questions.slice(3):topic.questions.slice(0,3);
  const questions=review?shuffled(topic.questions):subset;
  const activity=get("activity");
  const fields=questions.map(([question,answer,...wrong],idx)=>{
    const field=document.createElement("fieldset");
    const legend=document.createElement("legend");
    legend.textContent=(idx+1)+". "+question;
    field.append(legend);
    const feedback=document.createElement("p");
    feedback.className="feedback";
    feedback.setAttribute("aria-live","polite");
    shuffled([answer,...wrong]).forEach(option=>{
      const label=document.createElement("label");
      if(worksheet)label.textContent="☐ "+option;
      else{
        const input=document.createElement("input");
        input.type="radio";
        input.name="q"+idx;
        input.value=option;
        input.required=true;
        label.append(input,document.createTextNode(option));
        if(immediate) input.onchange=()=>{
          feedback.textContent=option===answer?"Corect! Explică unui coleg cum ai găsit răspunsul.":"Mai încearcă o dată.";
        };
      }
      field.append(label);
    });
    if(worksheet){
      const space=document.createElement("div");
      space.className="answer-space";
      field.append(space);
      const li=document.createElement("li");li.textContent=answer;
      get("answerList").append(li);
    }
    if(immediate)field.append(feedback);
    activity.append(field);
    return field;
  });
  if(worksheet){
    get("print").hidden=false;
    get("include").hidden=false;
    get("showAnswers").onchange=e=>{get("answers").hidden=!e.target.checked;};
    get("print").onclick=()=>window.print();
  }else if(!immediate){
    get("submit").hidden=false;
    activity.onsubmit=e=>{
      e.preventDefault();
      const responses=new FormData(activity);
      let score=0;
      fields.forEach((field,idx)=>{
        const correct=responses.get("q"+idx)===questions[idx][1];
        if(correct)score++;
        if(review){
          const feedback=document.createElement("p");
          feedback.className="feedback";
          feedback.textContent=correct?"Corect.":"Răspunsul corect este "+questions[idx][1]+".";
          field.append(feedback);
        }
        field.disabled=true;
      });
      get("score").textContent="Rezultat: "+score+" din "+questions.length+" puncte.";
      get("submit").disabled=true;
    };
  }
})();
