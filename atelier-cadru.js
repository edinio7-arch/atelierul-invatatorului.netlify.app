(() => {
  const script=document.currentScript;
  const root=new URL(".",script.src);
  function mount(){
    if(document.getElementById("organTop"))return;
    const bar=document.createElement("header");
    bar.className="ah atelier-shared-header no-print";
    bar.id="organTop";
    bar.innerHTML='<div class="ah-in">'+"<a href=\"./\" class=\"ah-brand\" aria-label=\"Atelierul Învățătorului – prima pagină\"><svg width=\"44\" height=\"44\" viewbox=\"0 0 48 48\" aria-hidden=\"true\"><rect x=\"2\" y=\"4\" width=\"44\" height=\"40\" rx=\"12\" fill=\"#1f5c48\"></rect><path d=\"M10 15c5-2 9-1.5 14 1.5v19c-5-3-9-3.5-14-1.5z\" fill=\"#fff6dc\"></path><path d=\"M38 15c-5-2-9-1.5-14 1.5v19c5-3 9-3.5 14-1.5z\" fill=\"#ffd25a\"></path><path d=\"M33 7l1.4 3 3.2.4-2.3 2.2.6 3.2-2.9-1.6-2.9 1.6.6-3.2-2.3-2.2 3.2-.4z\" fill=\"#ffd25a\"></path></svg><span>Atelierul <b>Învățătorului</b></span></a>\n<nav class=\"ah-nav\" aria-label=\"Meniul principal\">\n<a class=\"ah-a\" href=\"./\" data-nav=\"acasa\"><span class=\"ah-i\"><svg viewbox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"></path></svg></span><span>Acasă</span></a>\n<a class=\"ah-a\" href=\"?mod=predare#learningPath\" data-nav=\"lectii\"><span class=\"ah-i\"><svg viewbox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 5h18v11H3z\"></path><path d=\"M8 20h8M12 16v4\"></path><path d=\"M7 9h6M7 12h4\"></path></svg></span><span>Lecții</span></a>\n<a class=\"ah-a\" href=\"?sectiune=fise\" data-nav=\"fise\"><span class=\"ah-i\"><svg viewbox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 9V3h12v6\"></path><rect x=\"3\" y=\"9\" width=\"18\" height=\"8\" rx=\"2\"></rect><path d=\"M7 14h10v7H7z\"></path></svg></span><span>Fișe</span></a>\n<a class=\"ah-a\" href=\"?sectiune=jocuri\" data-nav=\"jocuri\"><span class=\"ah-i\"><svg viewbox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"7\" width=\"18\" height=\"11\" rx=\"5\"></rect><path d=\"M8 11v4M6 13h4\"></path><circle cx=\"16\" cy=\"12\" r=\"1\"></circle><circle cx=\"18\" cy=\"14.5\" r=\"1\"></circle></svg></span><span>Jocuri</span></a>\n<a class=\"ah-a\" href=\"?sectiune=biblioteca\" data-nav=\"biblioteca\"><span class=\"ah-i\"><svg viewbox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"16\" rx=\"1\"></rect><path d=\"M10 20h4V4h-4m6 2 4-1 3 14-4 1z\"></path></svg></span><span>Bibliotecă</span></a>\n</nav>\n"+'<div class="ah-tools"><a href="?mod=predare#learningPath" class="ah-cls">Alege clasa</a><a href="?sectiune=instrumente" class="ah-more">Mai mult</a></div></div>';
    for(const a of bar.querySelectorAll("a[href]")){
      const route=a.getAttribute("href");
      a.href=new URL(route==="."||route==="./"?"index.html":"index.html"+route,root);
      if(a.dataset.nav===script.dataset.active) a.setAttribute("aria-current","page");
    }
    const previous=document.body.querySelector(":scope > header, :scope > nav:first-child");
    const back=previous?.querySelector("a");
    if(back&&new URL(back.href).pathname===new URL("index.html",root).pathname&&!new URL(back.href).search&&previous.querySelectorAll("a").length===1&&!previous.querySelector("h1,h2,button,form")) previous.replaceWith(bar);
    else document.body.prepend(bar);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();
