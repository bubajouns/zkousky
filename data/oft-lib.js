window.OFT = [];
// ocni(id "h3"/"v1", název, výpisky, shrnutí, kartičky "ot|odp", test "ot|správně|špatně|špatně|špatně|vysvětlení")
function ocni(id, nazev, text, shrnuti, karticky, testy){
  const r = s => s.trim().split('\n').map(x => x.split('|'));
  const test = r(testy).map(t => { VYSVETLENI[t[0]] = t[5]; return t.slice(0,5); });
  OFT.push({id, skupina: id[0], n: +id.slice(1), nazev, text, shrnuti, karticky: r(karticky), test});
}
