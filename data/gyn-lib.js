// otazka(číslo, výpisky, shrnutí, kartičky "ot|odp", test "ot|správně|špatně|špatně|špatně|vysvětlení")
function otazka(n, text, shrnuti, karticky, testy){
  const r = s => s.trim().split('\n').map(x => x.split('|'));
  const test = r(testy).map(t => { VYSVETLENI[t[0]] = t[5]; return t.slice(0,5); });
  OTAZKY.push({n, text, shrnuti, karticky: r(karticky), test});
}
