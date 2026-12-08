// doplní do testu další otázky; cíl "g6" = gynekologie č. 6, jinak id oční otázky
function dopln(cil, testy){
  const o = cil[0]==='g' ? OTAZKY.find(x=>x.n===+cil.slice(1)) : OFT.find(x=>x.id===cil);
  testy.trim().split('\n').forEach(r => { const t = r.split('|'); VYSVETLENI[t[0]] = t[5]; o.test.push(t.slice(0,5)); });
}
