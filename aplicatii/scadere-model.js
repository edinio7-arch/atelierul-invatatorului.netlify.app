(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.EPSSubtraction=api;})(typeof window!=='undefined'?window:this,function(){
  'use strict';
  function explain(a,b){
    if(!Number.isInteger(a)||!Number.isInteger(b)||a<10||a>100||b<1||b>a||a%10>=b%10)throw new RangeError('Alege o scădere până la 100 în care unitățile de sus sunt mai puține decât cele de jos.');
    const tens=Math.floor(a/10),units=a%10,removeTens=Math.floor(b/10),removeUnits=b%10,complement=10-removeUnits;
    return {a,b,tens,units,removeTens,removeUnits,complement,leftUnits:complement+units,leftTens:tens-1-removeTens,result:a-b};
  }
  function pool(){const out=[];for(let a=10;a<=100;a++)for(let b=1;b<a;b++)if(a%10<b%10)out.push(explain(a,b));return out;}
  function shuffle(list,rng){rng=rng||Math.random;const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function choices(value,max,rng){const out=[value];for(const x of [value+1,value-1,value+10,value-10,value+2,value-2])if(x>=0&&x<=max&&!out.includes(x)&&out.length<4)out.push(x);for(let x=0;out.length<4&&x<=max;x++)if(!out.includes(x))out.push(x);return shuffle(out,rng);}
  function createExam(items){return {items:items.slice(),index:0,answers:[],finished:false};}
  function answer(exam,index,value){if(exam.finished||index!==exam.index||exam.answers[index]!==undefined||!Number.isInteger(value))return false;exam.answers[index]=value;return true;}
  function advance(exam){if(exam.finished||exam.answers[exam.index]===undefined)return false;if(exam.index===exam.items.length-1)exam.finished=true;else exam.index++;return true;}
  function result(exam){if(!exam.finished)return null;return {score:exam.items.reduce((s,p,i)=>s+(p.result===exam.answers[i]?1:0),0),total:exam.items.length};}
  return {explain,pool,shuffle,choices,createExam,answer,advance,result};
});
