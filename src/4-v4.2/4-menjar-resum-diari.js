/* Kalyos · Versió 4.2 · menjar, resum setmanal, diari, lesions i moure sessions. */
/* ── Menjar ── */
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
  { n: 'Arròs amb llet de recuperació', t: 10, d: ['carrega', 'llarg'], diet: 'veg', a: ['Lactis'], ing: ['Arròs', 'Llet', 'Canyella', 'Sucre o mel'], s: 'Molts hidrats i una mica de proteïna: útil els dies de càrrega.' }
];
var DIET_OK = { omnivora: ['omni', 'veg', 'vegan'], vegetariana: ['veg', 'vegan'], vegana: ['vegan'] };
function recipesFor(dt){
  var p = S.profile, al = p.allergies || [], ok = DIET_OK[p.diet || 'omnivora'];
  return RECIPES.filter(function(r){ return r.d.indexOf(dt) >= 0 && ok.indexOf(r.diet) >= 0 && !r.a.some(function(a){ return al.indexOf(a) >= 0; }); });
}
function mealEval(m){
  if (!m || !m.tags) return null;
  var t = m.tags;
  if (t.indexOf('h') >= 0 && t.indexOf('p') >= 0 && t.indexOf('v') >= 0) return ['Plat complet!', 'var(--up)'];
  var miss = []; if (t.indexOf('h') < 0) miss.push('hidrats'); if (t.indexOf('p') < 0) miss.push('proteïna'); if (t.indexOf('v') < 0) miss.push('verdura o fruita');
  return ['Bona base. La pròxima vegada hi pots afegir ' + miss.join(' i '), 'var(--muted)'];
}
var PLATE_EX = { carbs: ['Arròs, pasta o cuscús', 'Pa (amb tomàquet!)', 'Patata o moniato', 'Llegums', 'Fruita'], protein: ['Ous', 'Pollastre o gall dindi', 'Peix blau o blanc', 'Tofu o tempeh', 'Iogurt o formatge fresc', 'Llegums'], veg: ['Amanida', 'Verdures de temporada', 'Fruita', 'Escalivada', 'Bròquil o espinacs'] };
function macrosFor(dt){
  var p = S.profile, w = p.weight || 65, di = DAY_INFO[dt], cho = di.cho, pro = 1.6, note = '';
  if (p.bodyGoal === 'perdre'){ pro = 2.0; if (dt === 'descans' || dt === 'suau'){ cho = Math.max(3, cho - 1); note = 'Objectiu de pes: avui una mica menys d’hidrats perquè és un dia suau. Els dies intensos no es retalla res.'; } else note = 'Objectiu de pes: avui no es retalla res, perquè entrenar amb poca energia perjudica la salut i el rendiment.'; }
  if (p.bodyGoal === 'guanyar'){ pro = 1.8; cho += 0.5; note = 'Objectiu de guanyar massa muscular: una mica més d’hidrats i proteïna, i força dues vegades per setmana.'; }
  return { cho: Math.round(cho * w / 5) * 5, chokg: cho, pro: Math.round(pro * w / 5) * 5, prokg: pro, fat: Math.round(w / 5) * 5, note: note };
}
function mealTimes(){ var p = S.profile; return p.mealTimes || { esmorzar: '08:00', dinar: '14:00', berenar: '17:00', sopar: '21:00' }; }
function vMenjar(){
  var t = today(), p = S.profile, s = sessionFor(t), dt = dayType(t), di = DAY_INFO[dt], nn = !!p.noNumbers, mc = macrosFor(dt);
  var meals = Lget(t).meals || {}, mins = s ? s.min : 0, train = s && s.type !== 'rest';
  var during = !train ? '' : (mins < 60 ? 'Menys d’1 h: n’hi ha prou amb aigua.' : (mins <= 150 ? '30–60 g d’hidrats per hora a partir de la primera hora (' + food('dur') + ').' : 'Fins a 90 g d’hidrats per hora, combinant glucosa i fructosa.'));
  var mt = mealTimes(), tt = p.trainTime || '19:00';
  var items = MEALS.map(function(m){ return { time: mt[m[0]], meal: m }; });
  if (train) items.push({ time: tt, train: true });
  items.sort(function(a, b){ return hmin(a.time) - hmin(b.time); });
  var ti = items.findIndex(function(x){ return x.train; });
  var tl = items.map(function(x, i){
    if (x.train) return '<div class="tl-item"><span class="tl-time">' + x.time + '</span><span class="tl-dot train"></span><div class="tl-body card" style="background:#131A30"><span class="row" style="gap:8px">' + sIcon(sType(s), 18) + '<span class="label" style="color:var(--brand)">Entrenament</span></span><span style="font-weight:600">' + esc(s.title) + '</span><span class="muted xs">' + esc(during) + '</span>' + (p.early ? '<span class="xs" style="color:var(--ev-mod)">Entrenes d’hora: per a sessions suaus pots anar en dejú; per a sèries o tirades llargues, pren abans una mica d’hidrats ràpids (un plàtan o un suc).</span>' : '') + '</div></div>';
    var tag = ti >= 0 ? (i === ti - 1 ? 'Abans d’entrenar' : (i === ti + 1 ? 'Després d’entrenar' : '')) : '';
    return mealRow(x.meal, x.time, tag);
  }).join('');
  var rec = recipesFor(dt).slice(0, 3);
  var balanced = MEALS.filter(function(m){ var e = mealEval(meals[m[0]]); return e && e[0] === 'Plat complet!'; }).length;
  return '<div class="scroll">' +
    '<div class="row" style="align-items:flex-end;justify-content:space-between"><div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">' + esc(di.label) + '</span><h1>Menjar</h1></div><button type="button" class="chip" data-act="numbers" aria-pressed="' + nn + '" style="font-size:13px">' + (nn ? 'Mostrar números' : 'Sense números') + '</button></div>' +
    '<div class="card" style="align-items:center;gap:14px"><span class="label" style="align-self:flex-start">Com hauria de ser el plat avui</span><div class="platewrap">' + plateSvg(dt, 170) + '</div>' +
      '<div style="align-self:stretch;display:flex;flex-direction:column;gap:8px">' + plateLegend(dt).replace(/<div class="row xs" style="gap:8px">/g, '<button type="button" class="row xs plate-row" style="gap:8px" data-act="plateEx">').replace(/<\/span><\/div>/g, '</span></button>') + '</div><p class="muted xs" style="align-self:stretch">Toca cada part per veure exemples.</p>' +
      (nn ? '<p class="muted small" style="align-self:stretch">' + esc(di.tip) + '</p>' : '<div style="align-self:stretch;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">' + macro(mc.cho + ' g', 'Hidrats · ' + fmtNum(mc.chokg) + ' g/kg', 'var(--carbs)') + macro(mc.pro + ' g', 'Proteïnes · ' + fmtNum(mc.prokg) + ' g/kg', 'var(--protein)') + macro(mc.fat + ' g', 'Greixos · ~1 g/kg', 'var(--fat)') + '</div><p class="muted xs" style="align-self:stretch">' + esc(di.tip) + ' Valors orientatius per a esportistes sans; no substitueixen un dietista-nutricionista.</p>') +
      (mc.note ? '<p class="small" style="align-self:stretch;color:var(--ev-mod)">' + esc(mc.note) + '</p>' : '') +
      '<button type="button" class="link" style="align-self:flex-start" data-act="sources" data-keys="nutri,carbs,protein' + (p.bodyGoal ? ',wloss' : '') + '" data-ev="alta">Fonts d’aquestes quantitats ›</button></div>' +
    '<div class="row" style="justify-content:space-between"><span class="label">El teu dia</span><span class="muted xs">' + balanced + ' de 4 plats complets</span></div><div class="timeline">' + tl + '</div>' +
    (rec.length ? '<div class="row" style="justify-content:space-between"><span class="label">Idees per avui · menys de 20 min</span><a class="link xs" href="#compra" style="min-height:24px">Llista de la compra ›</a></div><div class="hscroll">' + rec.map(function(r){ return '<button type="button" class="rcard" data-act="recipe" data-v="' + RECIPES.indexOf(r) + '"><span class="xs muted">' + r.t + ' min</span><span style="font-weight:600;font-size:15px;line-height:20px">' + esc(r.n) + '</span><span class="xs muted">' + r.ing.slice(0, 3).join(', ') + '</span></button>'; }).join('') + '</div>' : '') +
    '<div class="grid2"><button type="button" class="card tap tool" data-act="gelCalc">' + sIcon('long', 22, 'var(--carbs)') + '<span style="font-weight:600">Calculadora de gels</span></button><button type="button" class="card tap tool" data-act="cafCalc">' + sIcon('quality', 22, 'var(--strain)') + '<span style="font-weight:600">Calculadora de cafeïna</span></button></div>' +
    '<a class="card tap" href="#suplements"><span class="label">Suplements i ferro</span><span style="font-weight:600">Què funciona i què no, segons l’evidència</span></a>' +
    '<details class="card"><summary class="label" style="cursor:pointer">Dies de calor</summary><p class="small">Beu segons la set i pesa’t abans i després de les sessions llargues: perdre més d’un 2 % del pes en suor pot empitjorar el rendiment. A les sessions de més d’una hora amb calor, afegeix sal (beguda esportiva). Entrena a primera hora.</p><button type="button" class="link" data-act="sources" data-keys="nutri" data-ev="moderada">Font ›</button></details>' +
    '<p class="muted xs">Aquí no es compten calories: només mirem que cada plat tingui el que necessites per entrenar i recuperar-te.' + ((p.allergies || []).length ? ' Filtre actiu: sense ' + esc(p.allergies.join(', ').toLowerCase()) + '.' : '') + (p.diet && p.diet !== 'omnivora' ? ' Alimentació ' + p.diet + '.' : '') + '</p></div>';
}
function mealRow(m, time, tag){
  var meals = Lget(today()).meals || {}, v = meals[m[0]], e = mealEval(v);
  if (openMeal === m[0]){
    var prevM = [], seen = {}; for (var i = 1; i <= 14; i++){ var lm = Lget(addDays(today(), -i)).meals; var x = lm && lm[m[0]]; if (x && x.text && !seen[x.text]){ seen[x.text] = 1; prevM.push(x); } }
    return '<div class="tl-item"><span class="tl-time">' + time + '</span><span class="tl-dot"></span><div class="tl-body card" style="gap:10px"><span style="font-size:15px;font-weight:600">' + m[1] + '</span>' +
      (prevM.length ? '<div class="small muted">Repetir un de recent</div><div class="chips">' + prevM.slice(0, 4).map(function(x, k){ return '<button type="button" class="chip" style="font-size:13px" data-act="mealRepeat" data-m="' + m[0] + '" data-i="' + k + '">' + esc(x.text.length > 28 ? x.text.slice(0, 27) + '…' : x.text) + '</button>'; }).join('') + '</div>' : '') +
      '<label class="field">Què has menjat?<input type="text" id="m-text" value="' + esc(v ? v.text : '') + '" placeholder="Per exemple: arròs amb pollastre i amanida"></label>' +
      '<div class="small muted">Què hi havia al plat?</div>' + chipGroup('mtags', TAGS, v ? v.tags : [], true) +
      '<div class="grid2"><button type="button" class="btn sm" data-act="saveMeal" data-m="' + m[0] + '">Desar</button><button type="button" class="btn sm secondary" data-act="closeMeal">Cancel·lar</button></div></div></div>';
  }
  return '<div class="tl-item"><span class="tl-time">' + time + '</span><span class="tl-dot' + (v ? ' on' : '') + '"></span><div class="tl-body card tap" data-act="openMeal" data-m="' + m[0] + '" role="button" tabindex="0">' +
    '<div class="row" style="justify-content:space-between"><span style="font-size:15px;font-weight:600">' + m[1] + '</span>' + (tag ? '<span class="xs" style="color:var(--brand)">' + tag + '</span>' : '') + '</div>' +
    (v ? '<span class="muted xs" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(v.text || 'Registrat') + '</span><span class="xs" style="color:' + e[1] + '">' + e[0] + '</span>' : '<span class="muted xs">Toca per registrar-lo</span>') + '</div></div>';
}
var SUPPS = [
  ['Cafeïna', 'alta', 'Millora el rendiment de resistència a 3–6 mg/kg uns 60 minuts abans. Prova-la abans en entrenaments.', ['caffeine', 'ioc']],
  ['Nitrats (suc de remolatxa)', 'moderada', 'Poden millorar una mica el rendiment en esforços d’entre 12 i 40 minuts. L’efecte és més petit en corredors molt entrenats.', ['ioc']],
  ['Bicarbonat sòdic', 'moderada', 'Útil en esforços molt intensos d’1–7 minuts, poc rellevant per al fons. Pot causar molèsties digestives.', ['ioc']],
  ['Creatina', 'moderada', 'Té beneficis clars en esforços curts i intensos i en la força. Per a corredors de fons l’interès és limitat.', ['ioc']],
  ['Ferro', 'alta', 'Només si una analítica mostra un dèficit. Les corredores hi tenen més risc per la menstruació. No en prenguis pel teu compte: un excés és perjudicial.', ['ioc']],
  ['Vitamina D', 'moderada', 'Només si una analítica mostra nivells baixos, sobretot a l’hivern o si prens poc el sol.', ['ioc']],
  ['Proteïna en pols', 'moderada', 'És pràctica, però no millor que el menjar. Si arribes a 1,4–2,0 g/kg amb la dieta, no cal.', ['protein']]
];
function vSuplements(){
  return topbar('Suplements', 'menjar') + '<div class="scroll"><div style="display:flex;flex-direction:column;gap:6px"><span class="muted small">Segons el consens del Comitè Olímpic Internacional</span><h1>Què funciona i què no</h1></div>' +
    '<div class="card warn"><p class="small">Abans de prendre qualsevol suplement, parla amb un dietista-nutricionista o un metge. Tria productes amb certificació antidopatge si competeixes.</p></div>' +
    SUPPS.map(function(x){ return '<div class="card"><div class="row" style="justify-content:space-between;flex-wrap:wrap"><h3>' + x[0] + '</h3>' + evBadge(x[1]) + '</div><p class="small">' + x[2] + '</p><button type="button" class="link" data-act="sources" data-keys="' + x[3].join(',') + '" data-ev="' + x[1] + '">Fonts ›</button></div>'; }).join('') + '</div>';
}
function vCompra(){
  var list = S.shopping || [];
  return topbar('Llista de la compra', 'menjar') + '<div class="scroll"><h1>Llista de la compra</h1>' +
    (list.length ? '<div class="card"><div class="rows">' + list.map(function(x, i){ return '<label style="min-height:44px;cursor:pointer"><input type="checkbox" class="shop" data-i="' + i + '"' + (x.ok ? ' checked' : '') + '><span style="flex:1;' + (x.ok ? 'text-decoration:line-through;color:var(--muted)' : '') + '">' + esc(x.n) + '</span></label>'; }).join('') + '</div></div><button type="button" class="btn sm secondary" data-act="shopClear">Buidar la llista</button>'
      : '<div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Afegeix ingredients des de les receptes de la pantalla Menjar.</p><a class="btn sm" href="#menjar" style="max-width:240px">Veure receptes</a></div>') + '</div>';
}

/* ── Resum setmanal en format stories ── */
var storyI = 0, storyTimer = null;
function weekSummary(){
  var t = today(), m = monday(t), w = weekOf(t), st = w ? weekStats(w) : { planned: 0, done: 0, km: 0 };
  var rec = [], sl = [], meals = 0, full = 0;
  for (var d = 0; d < 7; d++){ var l = Lget(addDays(m, d)); var r = recScore(l.checkin); if (r != null) rec.push(r); if (l.checkin) sl.push(l.checkin.sleepH); if (l.meals) MEALS.forEach(function(mm){ var e = mealEval(l.meals[mm[0]]); if (e){ meals++; if (e[0] === 'Plat complet!') full++; } }); }
  var prevRec = []; for (var e2 = 7; e2 < 14; e2++){ var r2 = recScore(Lget(addDays(m, -14 + e2)).checkin); if (r2 != null) prevRec.push(r2); }
  var nw = w && S.plan.weeks[w.i + 1], key = nw ? nw.days.filter(Boolean).sort(function(a, b){ return (b.type === 'quality') - (a.type === 'quality') || b.km - a.km; })[0] : null;
  return { st: st, w: w, rec: avg(rec), prevRec: avg(prevRec), sleep: avg(sl), meals: meals, full: full, nw: nw, key: key, tip: tipToday() };
}
function vResum(){
  var x = weekSummary();
  var slides = [
    '<span class="label">Aquesta setmana</span><span class="num story-big">' + fmtNum(r1(x.st.km)) + '<small> km</small></span><p class="story-p">' + x.st.done + ' de ' + x.st.planned + ' sessions fetes.' + (x.st.planned && x.st.done >= x.st.planned ? ' Setmana completa!' : (x.st.done ? ' Cada sessió compta.' : '')) + '</p>',
    '<span class="label">Recuperació i son</span><span class="num story-big" style="color:var(--recovery)">' + (x.rec == null ? '–' : Math.round(x.rec)) + '</span><p class="story-p">Recuperació mitjana' + (x.prevRec != null && x.rec != null ? ' (' + (x.rec >= x.prevRec ? '+' : '') + Math.round(x.rec - x.prevRec) + ' respecte a la setmana anterior)' : '') + '. Has dormit ' + (x.sleep ? fmtNum(r1(x.sleep)) + ' h de mitjana.' : 'sense dades.') + '</p>',
    '<span class="label">Menjar</span><span class="num story-big" style="color:var(--carbs)">' + x.full + '<small> plats complets</small></span><p class="story-p">De ' + x.meals + ' àpats registrats.' + (x.meals ? ' Continua així.' : ' Prova de registrar-ne alguns la setmana que ve.') + '</p>',
    '<span class="label">La setmana que ve</span>' + (x.nw ? '<span class="num story-big">' + x.nw.km + '<small> km</small></span><p class="story-p">Fase: ' + esc(x.nw.phase) + (x.nw.rec ? ', setmana de descàrrega' : '') + '. Sessió clau: ' + esc(x.key ? x.key.title : '–') + '.</p>' : '<p class="story-p">Setmana de cursa. A gaudir-la!</p>') + '<p class="story-p small" style="opacity:.8">Consell: ' + esc(x.tip.t) + '</p>'
  ];
  storyI = clamp(storyI, 0, slides.length - 1);
  setTimeout(storyAuto, 0);
  return '<div class="story" id="story"><div class="sbars2">' + slides.map(function(_, i){ return '<i class="' + (i < storyI ? 'done' : (i === storyI ? 'on' : '')) + '"><b></b></i>'; }).join('') + '</div>' +
    '<div class="row" style="justify-content:space-between;padding:10px 16px 0">' + logo(28) + '<a class="icon-btn" href="#avui" aria-label="Tancar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></a></div>' +
    '<div class="story-body">' + slides[storyI] + '</div><button type="button" class="story-tap l" data-act="story" data-v="-1" aria-label="Anterior"></button><button type="button" class="story-tap r" data-act="story" data-v="1" aria-label="Següent"></button>' +
    (storyI === slides.length - 1 ? '<div style="padding:0 20px calc(var(--sab) + 24px);display:flex;flex-direction:column;gap:10px;position:relative;z-index:3"><button type="button" class="btn" data-act="shareCard" data-v="setmana">Compartir la setmana</button><a class="btn secondary" href="#avui">Tancar</a></div>' : '') + '</div>';
}
function storyAuto(){ clearTimeout(storyTimer); if (lastName !== 'resum' || storyI >= 3) return; storyTimer = setTimeout(function(){ if (lastName === 'resum'){ storyI++; route(); } }, 6000); }

/* ── Diari i lesions ── */
function vDiari(){
  var t = today(), list = Object.keys(S.logs || {}).filter(function(d){ return S.logs[d].diary; }).sort().reverse();
  return topbar('Diari', 'perfil') + '<div class="scroll"><h1>Diari</h1><div class="card"><span class="label">Nota d’avui</span><label class="field"><textarea id="diary" placeholder="Com ha anat el dia? Què has notat?">' + esc(Lget(t).diary || '') + '</textarea></label><button type="button" class="btn sm" data-act="diarySave">Desar</button></div>' +
    list.filter(function(d){ return d !== t; }).slice(0, 30).map(function(d){ return '<div class="card" style="gap:6px"><span class="label">' + fmtLong(d) + '</span><p class="small">' + esc(S.logs[d].diary) + '</p></div>'; }).join('') + '</div>';
}
function vLesions(){
  var ev = Object.keys(S.logs || {}).filter(function(d){ var c = S.logs[d].checkin; return c && c.pain; }).sort().reverse(), by = {};
  ev.forEach(function(d){ var c = S.logs[d].checkin, z = c.painZone || 'Sense zona'; (by[z] = by[z] || []).push([d, c.pain]); });
  return topbar('Molèsties', 'perfil') + '<div class="scroll"><h1>Historial de molèsties</h1>' +
    (ev.length ? Object.keys(by).map(function(z){ return '<div class="card"><div class="row" style="justify-content:space-between"><h3>' + esc(z) + '</h3><span class="muted xs">' + by[z].length + ' dies</span></div><div class="rows">' + by[z].slice(0, 8).map(function(x){ return '<div><span style="flex:1">' + fmtLong(x[0]) + '</span><span class="xs" style="color:' + (x[1] >= 2 ? 'var(--down)' : 'var(--muted)') + '">' + ['', 'Lleu', 'Moderat', 'Fort'][x[1]] + '</span></div>'; }).join('') + '</div>' + (by[z].length >= 3 ? '<p class="small" style="color:var(--ev-mod)">Aquesta molèstia es repeteix. Et recomanem consultar un fisioterapeuta.</p>' : '') + '</div>'; }).join('')
      : '<div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Cap molèstia registrada. Que duri!</p></div>') + '</div>';
}

/* ── Moure i intercanviar sessions ── */
var sessionForBase = sessionFor;
sessionFor = function(date){
  var mv = S && S.moves && S.moves[date], s;
  if (mv){ s = sessionForBase(mv.from); if (s){ s = JSON.parse(JSON.stringify(s)); s.moved = mv.from; if (mv.kind === 'swap' && s.type === 'rest') s.title = 'Descans (intercanviat)'; } }
  else s = sessionForBase(date);
  if (!s) return s;
  if (S.moves && !mv){ var out = Object.keys(S.moves).filter(function(k){ return S.moves[k].from === date && S.moves[k].kind === 'move'; })[0]; if (out) return { type: 'rest', title: 'Sessió moguda al ' + fmtDay(out), km: 0, min: 0, blocks: [], why: 'Has mogut aquesta sessió a un altre dia.', src: ['polar'], ev: 'moderada', movedTo: out }; }
  var p = S.profile;
  if (p.lighterWeek && monday(date) === p.lighterWeek && s.km && s.type !== 'race'){ s = JSON.parse(JSON.stringify(s)); s.km = Math.max(3, Math.round(s.km * 0.85)); s.min = Math.round(s.min * 0.85); s.note = (s.note ? s.note + ' ' : '') + 'Setmana un 15 % més lleugera, tal com vas acceptar.'; }
  return s;
};
function missedSession(){
  var t = today(), y = addDays(t, -1), s = sessionFor(y), l = Lget(y);
  if (!s || s.type === 'rest' || s.type === 'race' || l.done || l.skipped || l.missHandled || !weekOf(y)) return null;
  return { date: y, s: s };
}
function nextFree(from){
  var end = addDays(monday(from), 6);
  for (var d = addDays(from, 1); d <= end && d < S.profile.raceDate; d = addDays(d, 1)){ var s = sessionFor(d); if ((!s || s.type === 'rest') && !(S.moves || {})[d] && addDays(d, 1) !== S.profile.raceDate){ var nx = sessionFor(addDays(d, 1)); if (!nx || nx.type !== 'quality' && nx.type !== 'long' || true) return d; } }
  return null;
}
var vAvuiBase = vAvui;
vAvui = function(){
  var h = vAvuiBase(), ms = avuiOff === 0 ? missedSession() : null;
  if (ms){
    var nf = nextFree(today());
    var card = '<div class="card accent missed"><span class="label" style="color:var(--brand)">Ahir</span><h3>No vas registrar «' + esc(ms.s.title) + '»</h3><p class="small muted">Què vols fer?</p><div style="display:flex;flex-direction:column;gap:8px">' +
      (ms.s.type !== 'easy' && nf ? '<button type="button" class="btn sm" data-act="missMove" data-date="' + ms.date + '" data-to="' + nf + '">Moure-la al ' + fmtDay(nf).toLowerCase() + '</button>' : '') +
      '<a class="btn sm secondary" href="#sessio/' + ms.date + '">La vaig fer: registrar-la</a><button type="button" class="btn sm secondary" data-act="missLeave" data-date="' + ms.date + '">Deixar-la estar</button></div>' +
      (ms.s.type === 'easy' ? '<p class="muted xs">Era un rodatge suau: no cal recuperar-lo.</p>' : '') + '</div>';
    var k = h.indexOf('<a class="card tap plan"'); if (k < 0) k = h.indexOf('<div class="wgrid">');
    h = k > 0 ? h.slice(0, k) + card + h.slice(k) : h;
  }
  return h;
};
