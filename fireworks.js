function levelFireworks(){
  if(document.querySelector('.level-fireworks') || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const layer=document.createElement('div');
  layer.className='level-fireworks';
  layer.setAttribute('aria-hidden','true');
  const colors=['#efad28','#39ae87','#ef765b','#698de2'];
  [[18,28],[81,32],[49,18]].forEach(([x,y],burst)=>{
    for(let i=0;i<16;i++){
      const spark=document.createElement('i'),angle=i*Math.PI/8;
      const distance=i%2?42:70;
      spark.style.left=x+'%';spark.style.top=y+'%';
      spark.style.setProperty('--dx',Math.cos(angle)*distance+'px');
      spark.style.setProperty('--dy',Math.sin(angle)*distance+'px');
      spark.style.background=colors[(i+burst)%colors.length];
      spark.style.animationDelay=burst*180+'ms';
      layer.append(spark);
    }
  });
  (document.querySelector('dialog[open]') || document.body).append(layer);
  setTimeout(()=>layer.remove(),1500);
}
window.EPS_levelFireworks=levelFireworks;

