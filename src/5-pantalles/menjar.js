/* Kalyos · Pantalla: menjar. */
function vMenjar(){
  var t = today(), p = S.profile, s = sessionFor(t), dt = dayType(t), di = DAY_INFO[dt], lock = lockNumbers(p), nn = lock || !!p.noNumbers, mc = macrosFor(dt);
  var meals = Lget(t).meals || {}, mins = s ? s.min : 0, train = s && s.type !== 'rest';
  var during = !train ? '' : (mins < 60 ? 'Menys d’1 h: n’hi ha prou amb aigua.' : (mins <= 150 ? '30–60 g d’hidrats per hora a partir de la primera hora (' + food('dur') + ').' : 'Fins a 90 g d’hidrats per hora, combinant glucosa i fructosa.'));
  var mt = mealTimes(), tt = p.trainTime || '19:00';
  /** @type {Array<{time: string, meal?: string[], train?: boolean}>} */
  var items = MEALS.map(function(m){ return { time: mt[m[0]], meal: m }; });
  if (train) items.push({ time: tt, train: true });
  items.sort(function(a, b){ return hmin(a.time) - hmin(b.time); });
  var ti = items.findIndex(function(x){ return x.train; });
  var tl = items.map(function(x, i){
    if (x.train) return '<div class="tl-item"><span class="tl-time">' + x.time + '</span><span class="tl-dot train"></span><div class="tl-body card" style="background:#131A30"><span class="row" style="gap:8px">' + sIcon(sType(s), 18) + '<span class="label" style="color:var(--brand)">Entrenament</span></span><span style="font-weight:600">' + esc(s.title) + '</span><span class="muted xs">' + esc(during) + '</span>' + (p.early ? '<span class="xs" style="color:var(--ev-mod)">' + (hf('dm1') ? 'Amb diabetis tipus 1, no entrenis en dejú sense la pauta del teu equip mèdic.' : 'Entrenes d’hora: per a sessions suaus pots anar en dejú; per a sèries o tirades llargues, pren abans una mica d’hidrats ràpids (un plàtan o un suc).') + '</span>' : '') + '</div></div>';
    var tag = ti >= 0 ? (i === ti - 1 ? 'Abans d’entrenar' : (i === ti + 1 ? 'Després d’entrenar' : '')) : '';
    return mealRow(x.meal, x.time, tag);
  }).join('');
  var rec = recipesFor(dt).slice(0, 3);
  var balanced = MEALS.filter(function(m){ var e = mealEval(meals[m[0]]); return e && e[0] === 'Plat complet!'; }).length;
  return '<div class="scroll">' +
    '<div class="row" style="align-items:flex-end;justify-content:space-between"><div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">' + esc(di.label) + '</span><h1>Menjar</h1></div>' + (lock ? '' : '<button type="button" class="chip" data-act="numbers" aria-pressed="' + nn + '" style="font-size:13px">' + (nn ? 'Mostrar números' : 'Sense números') + '</button>') + '</div>' +
    foodHealthNotes() +
    '<div class="card" style="align-items:center;gap:14px"><span class="label" style="align-self:flex-start">Com hauria de ser el plat avui</span><div class="platewrap">' + plateSvg(dt, 170) + '</div>' +
      '<div style="align-self:stretch;display:flex;flex-direction:column;gap:8px">' + plateLegend(dt).replace(/<div class="row xs" style="gap:8px">/g, '<button type="button" class="row xs plate-row" style="gap:8px" data-act="plateEx">').replace(/<\/span><\/div>/g, '</span></button>') + '</div><p class="muted xs" style="align-self:stretch">Toca cada part per veure exemples.</p>' +
      (nn ? '<p class="muted small" style="align-self:stretch">' + esc(di.tip) + '</p>' : '<div style="align-self:stretch;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">' + macro(mc.cho + ' g', 'Hidrats · ' + fmtNum(mc.chokg) + ' g/kg', 'var(--carbs)') + macro(mc.pro + ' g', 'Proteïnes · ' + fmtNum(mc.prokg) + ' g/kg', 'var(--protein)') + macro(mc.fat + ' g', 'Greixos · ~1 g/kg', 'var(--fat)') + '</div><p class="muted xs" style="align-self:stretch">' + esc(di.tip) + ' Valors orientatius per a esportistes sans; no substitueixen un dietista-nutricionista.</p>') +
      (mc.note ? '<p class="small" style="align-self:stretch;color:var(--ev-mod)">' + esc(mc.note) + '</p>' : '') +
      '<button type="button" class="link" style="align-self:flex-start" data-act="sources" data-keys="nutri,carbs,protein' + (p.bodyGoal ? ',wloss' : '') + '" data-ev="alta">Fonts d’aquestes quantitats ›</button></div>' +
    '<a class="card tap menucta" href="#menu"><span class="label" style="color:var(--carbs)">Nou</span><span style="font-weight:700;font-size:17px">Menú de la setmana</span><span class="small muted">Dinars i sopars segons cada entrenament, amb la llista de la compra.</span></a>' +
    '<div class="row" style="justify-content:space-between"><span class="label">El teu dia</span><span class="muted xs">' + balanced + ' de 4 plats complets</span></div><div class="timeline">' + tl + '</div>' +
    (rec.length ? '<div class="row" style="justify-content:space-between"><span class="label">Idees per avui · menys de 20 min</span><a class="link xs" href="#compra" style="min-height:24px">Llista de la compra ›</a></div><div class="hscroll">' + rec.map(function(r){ return '<button type="button" class="rcard" data-act="recipe" data-v="' + RECIPES.indexOf(r) + '"><span class="xs muted">' + r.t + ' min</span><span style="font-weight:600;font-size:15px;line-height:20px">' + esc(r.n) + '</span><span class="xs muted">' + r.ing.slice(0, 3).join(', ') + '</span></button>'; }).join('') + '</div>' : '') +
    '<div class="grid2"><button type="button" class="card tap tool" data-act="gelCalc">' + sIcon('long', 22, 'var(--carbs)') + '<span style="font-weight:600">Calculadora de gels</span></button><button type="button" class="card tap tool" data-act="cafCalc">' + sIcon('quality', 22, 'var(--strain)') + '<span style="font-weight:600">Calculadora de cafeïna</span></button></div>' +
    '<a class="card tap" href="#suplements"><span class="label">Suplements i ferro</span><span style="font-weight:600">Què funciona i què no, segons l’evidència</span></a>' +
    '<details class="card"><summary class="label" style="cursor:pointer">Dies de calor</summary><p class="small">Beu segons la set i pesa’t abans i després de les sessions llargues: perdre més d’un 2 % del pes en suor pot empitjorar el rendiment. A les sessions de més d’una hora amb calor, afegeix sal (beguda esportiva). Entrena a primera hora.</p><button type="button" class="link" data-act="sources" data-keys="nutri" data-ev="moderada">Font ›</button></details>' +
    '<p class="muted xs">Aquí no es compten calories: només mirem que cada plat tingui el que necessites per entrenar i recuperar-te.' + ((p.allergies || []).length ? ' Filtre actiu: sense ' + esc(p.allergies.join(', ').toLowerCase()) + '.' : '') + (p.diet && p.diet !== 'omnivora' ? ' Alimentació ' + p.diet + '.' : '') + '</p></div>';
}
/* Avisos de nutrició segons la salut (sense pes, ronyó, diabetis, embaràs, menopausa). */
function foodHealthNotes(){
  var p = S.profile, notes = [];
  if (!p.weight && !hf('tca')) notes.push('Sense pes no calculem grams: et mostrem com hauria de ser el plat. Si vols números, afegeix el pes al perfil.');
  if (hf('renal')) notes.push('Amb malaltia renal, la quantitat de proteïna l’ha de pautar el teu nefròleg o dietista-nutricionista. Aquí no te la mostrem.');
  if (hf('dm1')) notes.push('Diabetis tipus 1: les quantitats d’hidrats s’han d’ajustar amb la insulina. Revisa-les amb el teu equip mèdic.');
  if (hf('dm2')) notes.push('Diabetis tipus 2: reparteix els hidrats al llarg del dia, prioritza els integrals i llegums, i consulta les quantitats amb el teu equip.');
  if (H().repro === 'embaras') notes.push('Embaràs: menja segons la gana, evita la càrrega d’hidrats i limita la cafeïna a 200 mg al dia. Segueix les indicacions de la llevadora.');
  if (H().repro === 'peri' || H().repro === 'meno') notes.push('Menopausa: reparteix la proteïna en tots els àpats i assegura’t calci i vitamina D per protegir els ossos.');
  return notes.length ? '<div class="card warn">' + notes.map(function(n){ return '<p class="small">' + esc(n) + '</p>'; }).join('') + '</div>' : '';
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
function lockNumbers(p){ return !p.weight || hf('tca', p) || hf('renal', p); }
function vMenu(){
  var mon = addDays(monday(today()), 7 * menuWeek), m = weekMenu(mon), t = today();
  return topbar('Menú de la setmana', 'menjar') + '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><span class="muted small">Segons els teus entrenaments</span><h1>Menú de la setmana</h1></div>' +
    '<div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="menuWeek" data-v="-1"' + (menuWeek <= 0 ? ' disabled' : '') + '>‹ Anterior</button><span class="small muted">' + fmtDay(mon) + ' – ' + fmtDay(addDays(mon, 6)) + '</span><button type="button" class="link" data-act="menuWeek" data-v="1"' + (menuWeek >= 1 ? ' disabled' : '') + '>Següent ›</button></div>' +
    m.map(function(x){
      var di = DAY_INFO[x.dt] || DAY_INFO.suau;
      return '<div class="card menuday' + (x.d === t ? ' accent' : '') + '"><div class="row" style="justify-content:space-between;align-items:center"><span style="font-weight:700">' + cap1(fmtDay(x.d)) + '</span><span class="row xs muted" style="gap:6px">' + sIcon(sType(x.s), 16) + esc(x.s ? x.s.title.replace(/ ·.*/, '') : 'Descans') + '</span></div><span class="xs" style="color:var(--carbs)">' + esc(di.label) + '</span>' +
        '<div class="mrow"><span class="xs muted">Esmorzar</span><span class="small">' + esc(x.esmorzar) + '</span></div>' +
        (x.dinar ? '<button type="button" class="mrow tapr" data-act="recipe" data-v="' + RECIPES.indexOf(x.dinar) + '"><span class="xs muted">Dinar</span><span class="small">' + esc(x.dinar.n) + ' ›</span></button>' : '') +
        '<div class="mrow"><span class="xs muted">Berenar</span><span class="small">' + esc(x.berenar) + '</span></div>' +
        (x.sopar ? '<button type="button" class="mrow tapr" data-act="recipe" data-v="' + RECIPES.indexOf(x.sopar) + '"><span class="xs muted">Sopar</span><span class="small">' + esc(x.sopar.n) + ' ›</span></button>' : '') + '</div>';
    }).join('') +
    '<button type="button" class="btn" data-act="menuShop">Afegir la setmana a la llista de la compra</button>' +
    '<p class="muted xs">Menú orientatiu per a esportistes sans, adaptat a la teva dieta i al·lèrgies. No substitueix un dietista-nutricionista.' + (hf('dm1') || hf('dm2') || hf('renal') ? ' Amb la teva situació de salut, revisa’l amb el teu equip.' : '') + '</p></div>';
}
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
