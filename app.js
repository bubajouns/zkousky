const app = document.getElementById('obsah'), nav = document.getElementById('predmety');
const NAZVY = ['Uložení plodu / Poruchy menstruačního cyklu','Pozdní těhotenská gestóza / Prebioptické metody','Mechanismus porodu záhlavím / Rakovina děložního hrdla','Mimoděložní těhotenství / Rakovina děložního těla','Vícečetné těhotenství / Děložní myom','Ukončení těhotenství / Záněty zevních rodidel a pochvy','Krvácení na konci těhotenství / Fyziologie rodidel','Mola hydatidosa / Záněty vnitřních rodidel','Poloha koncem pánevním / Benigní nádory vaječníků','Poranění za porodu / Zhoubné nádory vaječníků','Porodnické operace / Rakovina zevních rodidel','Prenatální péče / Endometrióza, dysmenorea','Potrat / Gynekologické operace','III. doba porodní / Nepravidelné uložení rodidel','Šestinedělí / Neplodnost','Raná těhotenská gestóza / Antikoncepce','Diagnostika těhotenství / Anatomie vnitřních rodidel','Vyšetření těhotné / Prevence nádorů','Plodové lůžko / Inkontinence moči','Plodové vejce / Pelveoperitonitis, absces'];

function format(zdroj){
  const f = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\{([pytcbg]):([^}]+)\}/g,'<mark class="$1">$2</mark>')
    .replace(/\[\[(.+?)\]\]/g,'<span class="pozn">$1</span>');
  return zdroj.trim().split('\n').map(r => {
    const t = r.trim();
    if (!t) return '';
    if (t.startsWith('## ')) return `<h2>${f(t.slice(3))}</h2>`;
    if (t.startsWith('### ')) return `<h3>${f(t.slice(4))}</h3>`;
    if (t.startsWith('%% ')) return `<details class="puv"><summary>${f(t.slice(3))}</summary>`;
    if (t === '%%/') return '</details>';
    if (t.startsWith('>> ')) return `<div class="puvodni"><span class="stitek">📌 z původních výpisků</span>${f(t.slice(3))}</div>`;
    if (t.startsWith('!! ')) return `<div class="pozor">⚠️ ${f(t.slice(3))}</div>`;
    const u = Math.min(2, Math.floor((r.length - r.trimStart().length)/2));
    return `<div class="r u${u}">${f(t.replace(/^- /, ''))}</div>`;
  }).join('');
}
const zamichej = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const el = (html) => { app.innerHTML = html; };

function karticky(box, sada){
  let fronta = zamichej(sada), umim = 0, otoceno = false;
  function kresli(){
    if(!fronta.length){ box.innerHTML = `<div class="karta">Hotovo, umíte všech ${umim} kartiček.</div><button id="znovu">Znovu</button>`; box.querySelector('#znovu').onclick=()=>karticky(box,sada); return; }
    const [q,a] = fronta[0];
    box.innerHTML = `<p class="slaby">Zbývá ${fronta.length}, umím ${umim}</p><button class="velka karta" id="k"></button>`+(otoceno?'<div class="radek"><button id="ne">Neumím</button><button id="ano">Umím</button></div>':'<p class="slaby">Klepnutím otočíte.</p>');
    box.querySelector('#k').textContent = otoceno ? a : q;
    box.querySelector('#k').onclick = ()=>{otoceno=!otoceno;kresli();};
    if(otoceno){
      box.querySelector('#ano').onclick=()=>{fronta.shift();umim++;otoceno=false;kresli();};
      box.querySelector('#ne').onclick=()=>{fronta.push(fronta.shift());otoceno=false;kresli();};
    }
  }
  kresli();
}
function test(box, sada, zasoba){
  const q = zamichej(sada); let i=0, body=0; const chyby=[];
  function kresli(){
    if(i>=q.length){
      box.innerHTML = `<div class="karta"><h3>Výsledek: ${body} / ${q.length} (${Math.round(100*body/q.length)} %)</h3>`+chyby.map(c=>`<p>${c[0]}<br><span class="slaby">Správně: ${c[1]}<br>${VYSVETLENI[c[0]]||''}</span></p>`).join('')+'</div><div class="radek"><button id="znovu">Zopakovat stejný</button><button id="novy">Nový test</button></div>';
      box.querySelector('#znovu').onclick=()=>test(box,sada,zasoba);
      box.querySelector('#novy').onclick=()=>volbaTestu(box,zasoba); return;
    }
    const [otazka, spravna, ...spatne] = q[i];
    box.innerHTML = `<p class="slaby">Otázka ${i+1} z ${q.length}</p><div class="karta"><p><b>${otazka}</b></p><div id="v"></div></div>`;
    zamichej([spravna,...spatne]).forEach(o=>{
      const b=document.createElement('button'); b.className='volba'; b.textContent=o;
      b.onclick=()=>{
        box.querySelectorAll('.volba').forEach(x=>{x.disabled=true; if(x.textContent===spravna) x.classList.add('ok');});
        if(o===spravna) body++; else {b.classList.add('spatne'); chyby.push(q[i]);}
        const v=document.createElement('div'); v.className='vysvetleni';
        v.innerHTML=`<b>${o===spravna?'✓ Správně':'✗ Špatně. Správná odpověď: '+spravna}</b><br>`; v.append(VYSVETLENI[otazka]||''); box.querySelector('.karta').appendChild(v);
        const d=document.createElement('button'); d.className='dalsi'; d.textContent='Další →'; d.onclick=()=>{i++;kresli();}; box.appendChild(d);
      };
      box.querySelector('#v').appendChild(b);
    });
  }
  kresli();
}

function volbaTestu(box, sada){
  box.innerHTML = `<p>V zásobě je ${sada.length} otázek, každý test se vybere náhodně. Kolik jich chcete?</p><div class="radek">${[5,10,20,40].filter(n=>n<sada.length).map(n=>`<button data-n="${n}">${n}</button>`).join('')}<button data-n="${sada.length}">Všech ${sada.length}</button></div>`;
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>test(box,zamichej(sada).slice(0,+b.dataset.n),sada));
}
const LEGENDA = '<p class="slaby">Žlutě = klíčová slova · rámeček = moje ručně dopsané poznámky · ⚠️ = upozornění od AI · 📌 modře = z původních výpisků</p>';
const ZALOZKY = [['text','Výpisky'],['shrnuti','Shrnutí (AI)'],['karticky','Kartičky'],['test','Test']];
const SKUPINY = [['h','Hlavní otázky'],['v','Vedlejší otázky'],['u','Úvod: anatomie a vyšetření']];

// test ze slovníčku: oběma směry, špatné možnosti jsou z jiných hesel
function testSlovniku(){
  const vyznam = new Map(SLOVNIK), podle = new Map();
  SLOVNIK.forEach(([t,v]) => podle.set(v, [...(podle.get(v)||[]), t]));
  const tam = SLOVNIK.map(([t,v]) => {
    const jine = zamichej([...podle.keys()].filter(x => x!==v)).slice(0,3);
    const q = `Co znamená „${t}“?`;
    VYSVETLENI[q] = `${t} = ${v}. Ostatní nabídky patří k jiným pojmům: ${jine.map(x => `${x} = ${podle.get(x)[0]}`).join('; ')}.`;
    return [q, v, ...jine];
  });
  const zpet = [...podle].map(([v,terminy]) => {
    const jine = zamichej(SLOVNIK.filter(x => x[1]!==v).map(x => x[0])).slice(0,3);
    const q = `Který odborný název znamená „${v}“?`;
    VYSVETLENI[q] = `${terminy.join(' i ')} = ${v}. Ostatní nabídky: ${jine.map(t => `${t} = ${vyznam.get(t)}`).join('; ')}.`;
    return [q, terminy[0], ...jine];
  });
  return [...tam, ...zpet];
}

function ocniStranka(co, zalozka){
  const poradi = SKUPINY.map(s => s[0]);
  const vse = [...OFT].sort((a,b) => poradi.indexOf(a.skupina)-poradi.indexOf(b.skupina) || a.n-b.n);
  const zpet = '<a href="#oft">← Oftalmologie</a>';
  const box = () => document.getElementById('box');
  if(co==='slovnik'){
    const z = zalozka==='karticky' || zalozka==='test' ? zalozka : 'text';
    el(`${zpet}<h1>Slovníček</h1><div class="radek">${[['text','Přehled'],['karticky','Kartičky'],['test','Test']].map(([i,t])=>`<a class="btn ${i===z?'aktivni':''}" href="#oft/slovnik/${i}">${t}</a>`).join('')}</div><div id="box"></div>`);
    if(z==='karticky') return karticky(box(), SLOVNIK);
    if(z==='test') return volbaTestu(box(), testSlovniku());
    box().innerHTML = '<input id="hledat" type="search" placeholder="Hledat pojem nebo význam…" style="width:100%;box-sizing:border-box;padding:10px;margin:12px 0;font:inherit"><div id="hesla"></div>';
    const vypis = filtr => { document.getElementById('hesla').innerHTML = SLOVNIK.filter(h => h.join(' ').toLowerCase().includes(filtr.toLowerCase())).map(([t,v]) => `<div class="r"><strong>${t}</strong> – ${v}</div>`).join(''); };
    document.getElementById('hledat').oninput = e => vypis(e.target.value);
    return vypis('');
  }
  const celky = {test:['Celkový test',vse], 'test-h':['Test z hlavních otázek',vse.filter(o=>o.skupina==='h')], 'test-v':['Test z vedlejších otázek',vse.filter(o=>o.skupina==='v')]};
  if(celky[co]){
    el(`${zpet}<h1>${celky[co][0]}</h1><div id="box"></div>`);
    return volbaTestu(box(), celky[co][1].flatMap(o=>o.test));
  }
  if(co==='karticky'){
    el(`${zpet}<h1>Všechny kartičky</h1><div id="box"></div>`);
    return karticky(box(), vse.flatMap(o=>o.karticky));
  }
  const i = vse.findIndex(o => o.id===co), o = vse[i];
  if(!o){
    return el('<h1>Oftalmologie</h1><div class="radek"><a class="btn" href="#oft/slovnik">Slovníček</a><a class="btn" href="#oft/slovnik/test">Test ze slovníčku</a><a class="btn" href="#oft/test">Celkový test</a><a class="btn" href="#oft/test-h">Test: hlavní</a><a class="btn" href="#oft/test-v">Test: vedlejší</a><a class="btn" href="#oft/karticky">Všechny kartičky</a></div>'+
      SKUPINY.map(([s,nazev]) => `<h2>${nazev}</h2><div class="seznam">${vse.filter(x=>x.skupina===s).map(x=>`<a class="btn" href="#oft/${x.id}"><span class="cislo">${x.n}</span>${x.nazev}</a>`).join('')}</div>`).join(''));
  }
  const nadpis = {h:'Hlavní otázka', v:'Vedlejší otázka', u:'Úvod'}[o.skupina];
  const sousedi = [[vse[i-1],'← Předchozí'],[vse[i+1],'Další →']].filter(([x])=>x && x.skupina===o.skupina).map(([x,t])=>`<a class="btn" href="#oft/${x.id}">${t}</a>`).join('');
  el(`${zpet}<h1>${nadpis} ${o.n}</h1><p class="slaby">${o.nazev}</p><div class="radek">${ZALOZKY.map(([z,t])=>`<a class="btn ${z===zalozka?'aktivni':''}" href="#oft/${o.id}/${z}">${t}</a>`).join('')}</div><div id="box"></div><div class="radek" style="margin-top:30px">${sousedi}</div>`);
  if(zalozka==='karticky') karticky(box(), o.karticky);
  else if(zalozka==='test') volbaTestu(box(), o.test);
  else if(zalozka==='shrnuti') box().innerHTML = '<p class="slaby">Shrnutí vytvořila AI z výpisků. Ověřte si ho.</p>'+format(o.shrnuti);
  else box().innerHTML = LEGENDA+format(o.text);
}

function route(){
  const [p='gyn', co, zalozka='text'] = location.hash.slice(1).split('/');
  nav.innerHTML = [['gyn','Gynekologie a porodnictví'],['oft','Oftalmologie']].map(([id,n])=>`<a class="btn ${(p==='oft')===(id==='oft')?'aktivni':''}" href="#${id}">${n}</a>`).join('');
  window.scrollTo(0,0);
  if(p==='oft') return ocniStranka(co, zalozka);
  const hotove = [...OTAZKY].sort((a,b)=>a.n-b.n);
  if(co==='test'){
    el('<a href="#gyn">← Seznam otázek</a><h1>Celkový test</h1><div id="box"></div>');
    volbaTestu(document.getElementById('box'), hotove.flatMap(o=>o.test));
    return;
  }
  if(co==='karticky'){
    el('<a href="#gyn">← Seznam otázek</a><h1>Všechny kartičky</h1><div id="box"></div>');
    return karticky(document.getElementById('box'), hotove.flatMap(o=>o.karticky));
  }
  const o = hotove.find(x=>x.n===+co);
  if(!o){
    return el('<h1>Gynekologie a porodnictví</h1><div class="radek"><a class="btn" href="#gyn/test">Celkový test</a><a class="btn" href="#gyn/karticky">Všechny kartičky</a></div><div class="seznam" style="margin-top:16px">'+NAZVY.map((n,i)=>hotove.some(x=>x.n===i+1)?`<a class="btn" href="#gyn/${i+1}"><span class="cislo">${i+1}</span>${n}</a>`:`<div class="vypnuto"><span class="cislo">${i+1}</span>${n} (připravuje se)</div>`).join('')+'</div>');
  }
  const zal = [['text','Výpisky'],['shrnuti','Shrnutí (AI)'],['karticky','Kartičky'],['test','Test']];
  const sousedi = [[o.n-1,'← Předchozí'],[o.n+1,'Další →']].filter(([n])=>hotove.some(x=>x.n===n)).map(([n,t])=>`<a class="btn" href="#gyn/${n}">${t}</a>`).join('');
  el(`<a href="#gyn">← Seznam otázek</a><h1>Otázka ${o.n}</h1><p class="slaby">${NAZVY[o.n-1]}</p><div class="radek">${zal.map(([z,t])=>`<a class="btn ${z===zalozka?'aktivni':''}" href="#gyn/${o.n}/${z}">${t}</a>`).join('')}</div><div id="box"></div><div class="radek" style="margin-top:30px">${sousedi}</div>`);
  const box=document.getElementById('box');
  if(zalozka==='karticky') karticky(box,o.karticky);
  else if(zalozka==='test') volbaTestu(box,o.test);
  else if(zalozka==='shrnuti') box.innerHTML = '<p class="slaby">Shrnutí vytvořila AI z výpisků. Ověřte si ho.</p>'+format(o.shrnuti);
  else box.innerHTML = '<p class="slaby">Žlutě = klíčová slova · rámeček = moje ručně dopsané poznámky · ⚠️ = upozornění od AI</p>'+format(o.text);
}
window.addEventListener('hashchange', route);
route();
