// Další kartičky a testové otázky. Řádky: kartička "otázka|odpověď", test "otázka|správně|špatně|špatně|špatně"
(function(){
function pridej(n, k, t){
  const o = OTAZKY.find(x => x.n === n), r = s => s.trim().split('\n').map(x => x.split('|'));
  o.karticky.push(...r(k)); o.test.push(...r(t));
}
pridej(1, `
Co je držení plodu?|Vzájemné uspořádání částí plodu.
Co je naléhání plodu?|Vztah nejníže uložené části plodu k pánevnímu vchodu.
Jaké jsou tři polohy plodu podle osy?|Podélná, příčná, šikmá.
Které deflexní polohy znáte?|Předhlavím, čelní, obličejová.
Jak se dělí neúplný konec pánevní?|Řitní, nožkou, kolínkem (dle výpisků).
Kdy je uložení plodu nejstabilnější?|Ve 30. týdnu; ve 3. trimestru se stabilizuje.
Co je synklitické naléhání?|Obě parietální kosti naléhají na vchod stejnou plochou.
Co je menstruatio tarda?|Menarche po 14. roce.
Co je primární amenorea?|Menstruace nenastoupí do 17–18 let.
Fyziologické příčiny amenorey?|Před menarche, těhotenství, laktace, po menopauze.
Co je hypomenorea dle výpisků?|Krvácení kratší než 2 dny.
Co vždy vyloučit u dysfunkčního krvácení?|Koagulopatii a těhotenství.
Základ diagnostiky poruch cyklu?|Anamnéza, gyn. vyšetření, laboratoř, USG, endoskopie.
`, `
Co popisuje habitus plodu?|Uspořádání částí plodu|Směr hřbetu|Osu plodu|Naléhající část
Která poloha je nejčastější?|Podélná hlavičkou|Podélná koncem pánevním|Příčná|Šikmá
Co je řešením příčné polohy dle výpisků?|Císařský řez nebo zevní obrat|Kleště|Vyčkávání na spontánní porod|Vakuumextrakce
Kdy je ve vývoji nejvíce změn polohy?|Kolem 20. týdne|Ve 38. týdnu|V 8. týdnu|Za porodu
Která poloha patří mezi deflexní?|Obličejová|Záhlavím|Řitní|Šikmá
Oligomenorea je cyklus|delší než 35 a kratší než 90 dní|kratší než 22 dní|delší než 180 dní|přesně 28 dní
Menoragie znamená krvácení|delší než 7 dní|silnější než 80 ml|kratší než 2 dny|mezi cykly
Co chybí u anovulačního cyklu?|Progesteron|Estrogen|Prolaktin|Oxytocin
Po menarche převládají cykly|anovulační|ovulační|dvoufázové|pravidelně 21denní
`);
pridej(2, `
Klasická triáda pozdní gestózy?|Edémy, proteinurie, hypertenze.
Rizikové faktory preeklampsie (aspoň 4)?|Primipara, vícečetná gravidita, hypertenze, renální onemocnění, DM, obezita, preeklampsie v anamnéze.
Klinické příznaky preeklampsie?|Bolest hlavy, nauzea, bolest v pravém epigastriu, poruchy vidění, rychlé otoky.
Co je IUGR?|Růstová restrikce plodu.
Příčina preeklampsie?|Špatná placentace – porucha přestavby spirálních arterií.
Co je status eclampticus?|Záchvaty navazující jeden na druhý.
Fáze eklamptického záchvatu?|Neklid a záškuby; tonické křeče; tonicko-klonické křeče a koma.
Co jsou prebioptické metody?|Vyšetření předcházející případné biopsii.
Nativní vs. rozšířená kolposkopie?|Nativní po odstranění hlenu; rozšířená po kyselině octové (a Lugolu).
Co je transformační zóna (zkratka)?|TZ.
Co hodnotí Bethesda?|Kvalitu stěru, infekci, hormonální stav, změny dlaždicového a žlázového epitelu.
Výhoda LBC?|Vyšší senzitivita.
Od kdy HPV testace dle výpisků?|Po 30. roce.
`, `
Pozdní gestóza začíná po|20. týdnu|8. týdnu|12. týdnu|36. týdnu
Hraniční hodnota TK|140/90 mmHg|120/80 mmHg|130/70 mmHg|180/120 mmHg
Častá komplikace preeklampsie u plodu|Růstová restrikce|Makrosomie|Polydaktylie|Rozštěp patra
Ve které fázi záchvatu jsou tonické křeče?|2.|1.|3.|Po komatu
Jak často sledovat zaléčenou preeklampsii ambulantně?|2x týdně|1x měsíčně|1x za 3 týdny|Denně
Roztok kyseliny octové při kolposkopii|3–5 %|0,1 %|15–20 %|50 %
Kolposkopický nález K2 je|metaplázie|karcinom|HG léze|normální originální epitel
Zbělení epitelu je horší, když je|rychlejší a výraznější|pomalé a slabé|krátké|žádné
Cytologický stěr se fixuje|alkoholem|formolem|vodou|kyselinou octovou
Která zkratka značí těžší lézi?|HSIL|LSIL|LBC|TZ
`);
pridej(3, `
Proč je záhlaví ideální?|Hlavička prostupuje nejmenším obvodem.
Jak leží šev šípový ve vchodu?|Příčně.
Jak leží šev šípový v úžině po vnitřní rotaci?|V přímém (podélném) průměru.
Co způsobuje zevní rotaci hlavičky?|Mechanismus porodu ramének.
Pořadí částí rodících se při deflexi?|Záhlaví, předhlaví, čelo, obličej, brada.
Incidence a mortalita ca hrdla dle výpisků?|15/100 000 a 7/100 000.
Průměrný věk u ca hrdla?|52 let.
Rizikové faktory ca hrdla?|Poruchy imunity (HIV), kouření, HA, sexuální aktivita.
Pozdní příznaky ca hrdla?|Bolest, hematurie, krvácení z rekta.
Jak se ca hrdla šíří?|Lymfatickou cestou.
Co je konizace?|Odstranění kuželu tkáně z děložního hrdla.
Co zahrnuje radikální hysterektomie dle výpisků?|Dělohu, parametria, pochvu.
Co jsou parametria?|Vazivo po stranách dělohy.
`, `
První etapa porodu hlavičky|Iniciální flexe a vstup|Deflexe|Vnitřní rotace|Zevní rotace
Obvod ramének|35 cm|12 cm|50 cm|22 cm
Po jaký úpon se porodí přední raménko?|m. deltoideus|m. biceps|m. trapezius|m. pectoralis minor
Kam se po porodu stáčí záhlaví?|Na stranu hřbetu plodu|Na stranu končetin|Vždy vlevo|Vždy vpravo
Průměrný věk u ca hrdla dle výpisků|52 let|25 let|65 let|78 let
Primární prevence ca hrdla|Vakcinace proti HPV|Cytologie|Konizace|Kolposkopie
Typy HPV pokryté vakcínou Cervarix|16 a 18|6 a 11|31 a 33|45 a 52
Nádor omezený na hrdlo je stadium|FIGO I|FIGO II|FIGO III|FIGO IV
Léčba stadia IV dle výpisků|Paliativní|Konizace|Prostá hysterektomie|Sledování
`);
pridej(4, `
Co je heterotopická gravidita?|Současně mimoděložní i nitroděložní těhotenství.
Rizikové faktory GEU (aspoň 4)?|Věk nad 35, kouření, předchozí GEU, STD, IUD, torze vejcovodu, jizva po sekci.
Co hrozí při ruptuře tuby?|Vnitřní krvácení, hemoragický šok, smrt.
Co je tubární abort?|Vypuzení plodového vejce ampulárním ústím do dutiny břišní.
Co je frenikový příznak?|Bolest vystřelující do ramene.
Co je Cullenovo znamení?|Promodrání pupku krví.
Čím se tvoří hCG?|Syncytiotrofoblastem.
Incidence a věk u ca endometria?|36/100 000, průměrně 65 let.
Rizikové faktory ca endometria I. typu?|Obezita, nulliparita, časná menarche, pozdní menopauza, anovulace, věk.
Diagnostika ca endometria?|USG, kyretáž, hysteroskopie.
Co je adnexektomie?|Odstranění vaječníku a vejcovodu.
Kam hlavně metastazuje sarkom dělohy?|Do plic.
`, `
Do kterého týdne se komplikace GEU nejčastěji projeví?|8.|20.|28.|36.
Nejzávažnější komplikace GEU|Ruptura tuby se šokem|Preeklampsie|Placenta praevia|Polyhydramnion
Bolest v rameni při krvácení do břicha je|frenikový příznak|Cullenovo znamení|McBurneyův bod|Hegarovo znamení
Incidence GEU dle výpisků|2:100|2:10 000|20:100|1:1 000 000
Kdy je typické varovné krvácení u ca endometria?|Po menopauze|Před menarche|Jen v těhotenství|Při ovulaci
Základní léčba ca endometria|Chirurgická|Antibiotická|Hormonální antikoncepce|Vyčkávání
Agresivnější je ca endometria|II. typu|I. typu|oba stejně|žádný
Průměrný věk u ca endometria|65 let|35 let|45 let|85 let
Který faktor je u ca endometria protektivní?|Těhotenství|Obezita|Nulliparita|Pozdní menopauza
`);
pridej(5, `
Co jsou gemini a trigemini?|Dvojčata a trojčata.
Obvyklé uspořádání obalů u monozygotů dle výpisků?|Společná placenta, vlastní amniové vaky.
Co hrozí při poruše Schatzova oběhu?|Jedno dvojče dostává více krve a roste rychleji.
Diagnostické známky vícečetné gravidity?|Větší děloha, více hmatných částí, dvoje ozvy, USG.
Mateřská rizika?|Potrat, gestózy, zátěž oběhu, preeklampsie, útlak orgánů, bolesti zad.
Rizika pro plody?|Zánik plodu, asymetrický růst, předčasný porod, VVV.
Indikace k císařskému řezu u dvojčat?|A není hlavičkou, nepříznivá poloha B, rozdíl nad 500 g.
Čím se po porodu A stimuluje děloha?|Oxytocinem.
Jak časté jsou myomy?|U 30–70 % žen.
Příznaky myomu?|Často žádné; krvácení, dysmenorea, bolest, neplodnost, tlak na močový měchýř.
Diagnostika myomu?|Bimanuální vyšetření, USG, endoskopie.
Chirurgická léčba u ženy plánující těhotenství?|Resekce nebo enukleace myomu.
`, `
Monozygotní dvojčata mají|stejnou genetickou výbavu|vždy různé pohlaví|vždy dvě placenty|dvě různé zygoty
Do kterého týdne USG vyšetření dle výpisků?|12.|24.|32.|38.
Maximální interval mezi dvojčaty A a B|1 hodina|10 minut|6 hodin|24 hodin
Rozdíl plodů svědčící pro sekci|nad 500 g|nad 50 g|nad 100 g|nad 2000 g
Kde se vedou rizikové porody dvojčat?|V perinatologickém centru|Doma|V ambulanci|Kdekoli
Maligní transformace myomu je|velmi vzácná|pravidlem|asi v polovině případů|jistá po menopauze
Myom pod sliznicí dělohy je|submukózní|subserózní|intramurální|cervikální polyp
Růst myomu ovlivňují|ovariální hormony|bakterie|HPV|antikoagulancia
`);
})();
