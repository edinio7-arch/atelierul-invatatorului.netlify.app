window.atelierLiteratie = (materie, lectie) => {
  const tema = lectie.toLowerCase();
  if (materie === "Istorie") {
    const cetate = /cetat|medieval/.test(tema);
    return {
      metoda: cetate ? "Inferențe cu dovezi" : "Lectură cu o misiune",
      misiune: "Urmărește cine, unde și când. Alege un detaliu din film sau dintr-o sursă.",
      scris: cetate ? "Ce rol aveau zidurile? Scrie un răspuns și indiciul care îl susține." : "Pune două fapte din lecție în ordine. Scrie ce sursă te-a ajutat și ce ai aflat din ea.",
      dezbatere: cetate ? "Pentru un negustor, era mai avantajos în cetate sau în afara zidurilor? Susține fiecare poziție cu un detaliu din lecție." : "",
      pagina: "atelier-istorie.html"
    };
  }
  if (materie === "Geografie") {
    const dunare = /dunăr/.test(tema);
    return {metoda:"Lectură cu o misiune",misiune:"Urmărește harta în timp ce asculți explicația. Reține două repere.",
      scris:dunare ? "Marchează locul unde Dunărea se varsă în Marea Neagră și notează două repere de pe traseu." :
        "Alege un loc din lecție. Desenează o schiță cu două repere și scrie cum îl găsești.",
      pagina:"atelier-geografie.html"};
  }
  if (/^Științe/.test(materie)) {
    const natura = /insect|medii de via|viețuito|pajișt/.test(tema);
    return {metoda:"Jurnal cu dublă intrare",misiune:"Urmărește explicația și alege o observație pe care o poți descrie.",
      scris:"Împarte un rând în două: «Ce am observat» și «Ce concluzie trag». Notează o dovadă, apoi verifică explicația la test.",
      dezbatere:natura ? "Ar trebui să lăsăm o porțiune din curtea școlii cu iarbă mai înaltă? Ce câștigă insectele și cum folosesc copiii curtea?" : "",
      pagina:"exploratorii.html"};
  }
  return null;
};
