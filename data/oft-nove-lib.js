// novy(): přepíše otázku podle nového vypracování; staré poznámky, kartičky a testy zůstanou označené 📌
function novy(id, nazev, text, shrnuti, karticky, testy){
  const o = OFT.find(x => x.id === id);
  const r = s => s.trim().split('\n').map(x => x.split('|'));
  const stary = o.text.trim().split('\n');
  const pozn = stary.filter(l => l.includes('[[')).map(l => '>> ' + l.trim().replace(/^- /,''));
  const ostatni = stary.filter(l => !l.includes('[[') && !l.trim().startsWith('!! '));
  let t = text.trim();
  if (pozn.length) t += '\n## Ruční poznámky z původních výpisků\n' + pozn.join('\n');
  t += '\n%% 📌 Původní výpisky k této otázce (starší verze)\n' + ostatni.join('\n') + '\n%%/';
  const stare = o.test.map(x => { const q = '📌 ' + x[0]; VYSVETLENI[q] = VYSVETLENI[x[0]]; return [q, ...x.slice(1)]; });
  const nove = r(testy).map(x => {
    let v = x[5];
    if (v.length < 80) v += ' Správná odpověď: ' + x[1] + '. Ostatní možnosti (' + x.slice(2,5).join('; ') + ') k tomuto tématu nepatří.';
    VYSVETLENI[x[0]] = v; return x.slice(0,5);
  });
  o.nazev = nazev; o.text = t; o.shrnuti = shrnuti;
  o.karticky = [...r(karticky), ...o.karticky.map(k => ['📌 ' + k[0], k[1]])];
  o.test = [...nove, ...stare];
}
