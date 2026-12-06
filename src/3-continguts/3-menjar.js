/* Kalyos · Receptes, aliments, suplements i menú. */
var FOODS = {
  pre: [{ t: 'pa amb plàtan i un iogurt', a: ['Gluten', 'Lactis'] }, { t: 'arròs amb una mica de fruita', a: [] }, { t: 'flocs de civada amb fruita', a: ['Gluten'] }],
  post: [{ t: 'arròs amb ous i verdura', a: ['Ou'] }, { t: 'iogurt amb fruita i pa', a: ['Lactis', 'Gluten'] }, { t: 'llenties amb arròs i verdura', a: [] }],
  dur: [{ t: 'gels, dàtils o beguda esportiva', a: [] }]
};
var MEALS = [['esmorzar', 'Esmorzar'], ['dinar', 'Dinar'], ['berenar', 'Berenar'], ['sopar', 'Sopar']];
var TAGS = [['h', 'Hidrats'], ['p', 'Proteïna'], ['v', 'Verdura o fruita'], ['g', 'Greix saludable']];
var RECIPES = [
  { n: 'Arròs amb pollastre i verdures', t: 15, d: ['intens', 'llarg', 'carrega', 'suau'], diet: 'omni', a: [], ing: ['Arròs', 'Pit de pollastre', 'Pebrot i carbassó', 'Oli d’oliva'], s: 'Bull l’arròs. Salta el pollastre a daus amb les verdures i barreja-ho.' },
  { n: 'Pasta amb tonyina i tomàquet', t: 15, d: ['intens', 'llarg', 'carrega'], diet: 'omni', a: ['Gluten', 'Peix'], ing: ['Pasta', 'Tonyina en conserva', 'Tomàquet triturat', 'Orenga'], s: 'Bull la pasta i barreja-la amb el tomàquet escalfat i la tonyina.' },
  { n: 'Llenties amb arròs i verdura', t: 15, d: ['suau', 'intens', 'descans'], diet: 'vegan', a: [], ing: ['Llenties cuites', 'Arròs', 'Ceba i pastanaga', 'Comí'], s: 'Sofregeix la verdura, afegeix les llenties i serveix-ho amb l’arròs.' },
  { n: 'Truita de patates amb amanida', t: 20, d: ['suau', 'descans'], diet: 'veg', a: ['Ou'], ing: ['Ous', 'Patates', 'Enciam i tomàquet', 'Oli d’oliva'], s: 'Fes la patata al microones 6 min, qualla-la amb els ous i acompanya-ho d’amanida.' },
  { n: 'Pa amb tomàquet, pernil i fruita', t: 5, d: ['suau', 'intens', 'descans'], diet: 'omni', a: ['Gluten'], ing: ['Pa', 'Tomàquet', 'Pernil', 'Fruita de temporada'], s: 'Clàssic, ràpid i amb hidrats i proteïna.' },
  { n: 'Iogurt amb flocs de civada i fruita', t: 3, d: ['intens', 'llarg', 'suau'], diet: 'veg', a: ['Lactis', 'Gluten'], ing: ['Iogurt', 'Flocs de civada', 'Plàtan o fruita vermella', 'Mel'], s: 'Barreja-ho tot en un bol.' },
  { n: 'Cigrons amb espinacs i ou dur', t: 10, d: ['descans', 'suau'], diet: 'veg', a: ['Ou'], ing: ['Cigrons cuits', 'Espinacs', 'Ou dur', 'Pebre vermell'], s: 'Salta els espinacs, afegeix els cigrons i l’ou a trossos.' },
  { n: 'Salmó amb patata i bròquil', t: 20, d: ['suau', 'descans', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Salmó', 'Patata', 'Bròquil', 'Llimona'], s: 'Patata i bròquil al vapor i salmó a la planxa.' },
  { n: 'Tofu saltat amb fideus d’arròs', t: 15, d: ['intens', 'llarg', 'suau'], diet: 'vegan', a: ['Soja'], ing: ['Tofu ferm', 'Fideus d’arròs', 'Verdures variades', 'Salsa de soja'], s: 'Salta el tofu i les verdures i afegeix els fideus hidratats.' },
  { n: 'Entrepà de gall dindi i formatge', t: 5, d: ['intens', 'llarg', 'suau'], diet: 'omni', a: ['Gluten', 'Lactis'], ing: ['Pa', 'Gall dindi', 'Formatge fresc', 'Tomàquet'], s: 'Ideal per abans o després d’entrenar si vas amb presses.' },
  { n: 'Batut de plàtan i beguda de soja', t: 3, d: ['intens', 'llarg'], diet: 'vegan', a: ['Soja'], ing: ['Plàtan', 'Beguda de soja', 'Flocs de civada', 'Canyella'], s: 'Tritura-ho tot. Bo després d’entrenar.' },
  { n: 'Arròs amb llet de recuperació', t: 10, d: ['carrega', 'llarg'], diet: 'veg', a: ['Lactis'], ing: ['Arròs', 'Llet', 'Canyella', 'Sucre o mel'], s: 'Molts hidrats i una mica de proteïna: útil els dies de càrrega.' },
  { n: 'Fideuà de verdures amb allioli lleuger', t: 20, d: ['intens', 'llarg', 'carrega'], diet: 'veg', a: ['Gluten', 'Ou'], ing: ['Fideus', 'Brou de verdures', 'Carbassó i pebrot', 'Allioli lleuger'], s: 'Torra els fideus, afegeix el brou i les verdures i cou 10 min.' },
  { n: 'Cigrons amb bacallà i espinacs', t: 15, d: ['suau', 'descans', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Cigrons cuits', 'Bacallà dessalat', 'Espinacs', 'All'], s: 'Salta l’all i els espinacs, afegeix el bacallà a trossos i els cigrons.' },
  { n: 'Arròs integral amb tonyina i tomàquet', t: 15, d: ['suau', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Arròs integral', 'Tonyina en conserva', 'Tomàquet', 'Olives'], s: 'Amanida tèbia: arròs bullit, tonyina, tomàquet a daus i olives.' },
  { n: 'Truita d’espinacs amb pa amb tomàquet', t: 10, d: ['descans', 'suau'], diet: 'veg', a: ['Ou', 'Gluten'], ing: ['Ous', 'Espinacs', 'Pa', 'Tomàquet'], s: 'Salta els espinacs, qualla els ous i acompanya-ho de pa amb tomàquet.' },
  { n: 'Lluç al forn amb patata i verdures', t: 25, d: ['suau', 'descans', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Lluç', 'Patata', 'Ceba i pebrot', 'Oli d’oliva'], s: 'Patata a rodanxes i verdures al forn 15 min; afegeix el lluç i 10 min més.' },
  { n: 'Macarrons amb tomàquet i gall dindi', t: 15, d: ['intens', 'llarg', 'carrega'], diet: 'omni', a: ['Gluten'], ing: ['Macarrons', 'Gall dindi picat', 'Tomàquet triturat', 'Ceba'], s: 'Sofregeix la ceba, daura el gall dindi, afegeix el tomàquet i barreja-ho amb la pasta.' },
  { n: 'Bol de quinoa, mongetes i alvocat', t: 10, d: ['suau', 'descans'], diet: 'vegan', a: [], ing: ['Quinoa', 'Mongetes cuites', 'Alvocat', 'Tomàquet'], s: 'Bull la quinoa i barreja-ho tot amb oli i llimona.' },
  { n: 'Patates amb ou i pebrot (patates a la riojana sense xoriço)', t: 25, d: ['llarg', 'intens', 'carrega'], diet: 'veg', a: ['Ou'], ing: ['Patates', 'Pebrot vermell', 'Ous', 'Pebre vermell'], s: 'Cou les patates amb el pebrot i el pebre vermell; afegeix-hi ous durs.' },
  { n: 'Escudella lleugera amb pasta', t: 20, d: ['suau', 'intens', 'llarg'], diet: 'omni', a: ['Gluten'], ing: ['Brou de carn', 'Galets', 'Pollastre desfilat', 'Verdures del brou'], s: 'Escalfa el brou, cou-hi els galets i afegeix el pollastre.' },
  { n: 'Seitons o sardines amb amanida i pa', t: 15, d: ['descans', 'suau'], diet: 'omni', a: ['Peix', 'Gluten'], ing: ['Sardines', 'Enciam i tomàquet', 'Pa', 'Llimona'], s: 'Sardines a la planxa amb amanida i pa.' },
  { n: 'Tofu al curri amb arròs', t: 20, d: ['intens', 'llarg'], diet: 'vegan', a: ['Soja'], ing: ['Tofu', 'Arròs', 'Llet de coco lleugera', 'Curri'], s: 'Salta el tofu, afegeix la llet de coco i el curri, i serveix-ho amb arròs.' },
  { n: 'Llenties estofades amb verdures', t: 20, d: ['suau', 'descans', 'intens'], diet: 'vegan', a: [], ing: ['Llenties cuites', 'Pastanaga', 'Patata', 'Ceba'], s: 'Sofregeix la ceba, afegeix les verdures, les llenties i aigua, i cou 15 min.' }
];
var DIET_OK = { omnivora: ['omni', 'veg', 'vegan'], vegetariana: ['veg', 'vegan'], vegana: ['vegan'] };
var PLATE_EX = { carbs: ['Arròs, pasta o cuscús', 'Pa (amb tomàquet!)', 'Patata o moniato', 'Llegums', 'Fruita'], protein: ['Ous', 'Pollastre o gall dindi', 'Peix blau o blanc', 'Tofu o tempeh', 'Iogurt o formatge fresc', 'Llegums'], veg: ['Amanida', 'Verdures de temporada', 'Fruita', 'Escalivada', 'Bròquil o espinacs'] };
/** Suplements: [nom, evidència, text, claus de fonts]. @type {Array<[string, string, string, string[]]>} */
var SUPPS = [
  ['Cafeïna', 'alta', 'Millora el rendiment de resistència a 3–6 mg/kg uns 60 minuts abans. Prova-la abans en entrenaments.', ['caffeine', 'ioc']],
  ['Nitrats (suc de remolatxa)', 'moderada', 'Poden millorar una mica el rendiment en esforços d’entre 12 i 40 minuts. L’efecte és més petit en corredors molt entrenats.', ['ioc']],
  ['Bicarbonat sòdic', 'moderada', 'Útil en esforços molt intensos d’1–7 minuts, poc rellevant per al fons. Pot causar molèsties digestives.', ['ioc']],
  ['Creatina', 'moderada', 'Té beneficis clars en esforços curts i intensos i en la força. Per a corredors de fons l’interès és limitat.', ['ioc']],
  ['Ferro', 'alta', 'Només si una analítica mostra un dèficit. Les corredores hi tenen més risc per la menstruació. No en prenguis pel teu compte: un excés és perjudicial.', ['ioc']],
  ['Vitamina D', 'moderada', 'Només si una analítica mostra nivells baixos, sobretot a l’hivern o si prens poc el sol.', ['ioc']],
  ['Proteïna en pols', 'moderada', 'És pràctica, però no millor que el menjar. Si arribes a 1,4–2,0 g/kg amb la dieta, no cal.', ['protein']]
];
var BREAKFAST = { intens: 'Torrades amb melmelada i iogurt', llarg: 'Flocs de civada amb llet, plàtan i mel', carrega: 'Pa amb melmelada, suc i plàtan', suau: 'Pa amb tomàquet i formatge fresc, i fruita', descans: 'Iogurt amb fruita i fruits secs', cursa: 'L’esmorzar que ja has provat, 3 h abans' };
var SNACK = { intens: 'Entrepà petit i fruita', llarg: 'Batut de plàtan i llet', carrega: 'Arròs amb llet o pa amb mel', suau: 'Fruita i un grapat de fruits secs', descans: 'Iogurt o fruita', cursa: 'Fruita i un entrepà de recuperació' };
var DIET_SWAP = { vegana: { 'Torrades amb melmelada i iogurt': 'Torrades amb melmelada i iogurt de soja', 'Flocs de civada amb llet, plàtan i mel': 'Flocs de civada amb beguda de soja i plàtan', 'Pa amb tomàquet i formatge fresc, i fruita': 'Pa amb tomàquet i hummus, i fruita', 'Iogurt amb fruita i fruits secs': 'Iogurt de soja amb fruita', 'Batut de plàtan i llet': 'Batut de plàtan i beguda de soja', 'Arròs amb llet o pa amb mel': 'Pa amb melmelada', 'Iogurt o fruita': 'Fruita' } };
