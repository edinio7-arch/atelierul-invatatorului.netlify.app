(function(){
  const math=document.body.dataset.audioGame==='numere';
  const prompts=math?document.querySelectorAll('#task'):document.querySelectorAll('.task');
  for(const prompt of prompts){
    if(prompt.textContent.includes('Pentru învățător:'))continue;
    const button=document.createElement('button');
    button.type='button';button.className=math?'chip':'btn';button.textContent='🔊 Ascultă cerința';
    prompt.after(button);
    button.onclick=()=>{
      const words=prompt.textContent.trim();
      if(!words)return;
      if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){button.textContent='Vocea nu este disponibilă pe acest dispozitiv';return;}
      speechSynthesis.cancel();
      const utterance=new SpeechSynthesisUtterance(words);
      utterance.lang='ro-RO';utterance.rate=.9;
      const voice=speechSynthesis.getVoices().find(v=>/^ro(?:-|$)/i.test(v.lang));
      if(voice)utterance.voice=voice;
      utterance.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))button.textContent='Voce indisponibilă · Reîncearcă';};
      button.textContent='🔊 Ascultă cerința';speechSynthesis.speak(utterance);
    };
  }
  window.addEventListener('pagehide',()=>window.speechSynthesis?.cancel());
})();
