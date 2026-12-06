/* Kalyos · Versió 4.2 · Avui, puntuació, check-in i detall de la sessió. */
/* ── Avui (amb dia anterior i següent, campana, propostes i guia) ── */
var avuiOff = 0;
var GUIDE = ['Toca la puntuació per veure per què és la que és.', 'Toca el botó blau de baix a la dreta per registrar ràpid o preguntar a Kalyos.', 'A la part de baix pots amagar els widgets que no facin servir.'];
function vAvui(){
  var T = today(), t = addDays(T, avuiOff), p = S.profile, w = weekOf(t), s = sessionFor(t), lg = Lget(t), c = lg.checkin;
  var y = Lget(addDays(t, -1)).checkin;
  if (!w && t > p.raceDate && daysBetween(p.raceDate, t) > 7) return '<div class="scroll" style="align-items:center;text-align:center">' + medalBig() + '<h1>Cursa feta!</h1><p class="muted">' + (p.raceResult ? 'Temps: ' + esc(p.raceResult) + '. ' : '') + 'És hora de triar el pròxim objectiu.</p><a class="btn" href="#cursa">Veure el resultat i el pròxim objectiu</a><a class="btn secondary" href="#perfil">Nou objectiu</a></div>';
  var left = daysBetween(T, p.raceDate);
  var pill = mode() === 'demo' && !IV.active ? '<button type="button" class="pill" data-act="demoExit">Demostració · Sortir</button>' : '';
  var title = !s ? 'El pla comença dilluns' : (s.type === 'rest' ? (avuiOff ? 'Descans' : 'Avui, descans') : (s.type === 'race' ? 'Cursa!' : esc(s.title.replace(/ ·.*/, ''))));
  var dayLab = avuiOff === 0 ? greeting() + (p.name ? ', ' + esc(p.name) : '') + ' · ' + fmtShort(t) : (avuiOff === -1 ? 'Ahir · ' : (avuiOff === 1 ? 'Demà · ' : '')) + fmtLong(t);
  var prog = w ? '<div class="planprog"><div class="row xs muted" style="justify-content:space-between"><span>Setmana ' + (w.i + 1) + ' de ' + S.plan.n + ' · ' + esc(w.phase) + '</span><span class="cd">Falten ' + Math.max(0, left) + ' dies</span></div><div class="progress"><i style="width:' + ((w.i + (dow(t) + 1) / 7) / S.plan.n * 100).toFixed(1) + '%"></i></div></div>' : '';
  var rd = readiness(c), nn = notifications().length;
  var h = '<div class="scroll" id="avuiScroll">' +
    '<div class="row" style="align-items:flex-start;justify-content:space-between"><div style="display:flex;flex-direction:column;gap:4px;min-width:0">' + pill +
      '<span class="muted small">' + dayLab + '</span><h1>' + (avuiOff === 0 && s && s.type !== 'rest' && s.type !== 'race' ? 'Avui: ' + title.toLowerCase() : title) + '</h1></div>' +
      '<div class="row" style="gap:8px;flex:none"><button type="button" class="icon-btn bell" data-act="bell" aria-label="Notificacions' + (nn ? ', ' + nn + ' noves' : '') + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>' + (nn ? '<i class="dotn">' + nn + '</i>' : '') + '</button>' +
      '<a href="#perfil" class="avatar" aria-label="Perfil" style="--ring:' + (rd == null ? 'var(--border-strong)' : scoreColor(rd)) + '"><span>' + esc((p.name || 'K').charAt(0).toUpperCase()) + '</span></a></div></div>' +
    '<div class="daynav"><button type="button" class="link" data-act="dayOff" data-v="-1"><span aria-hidden="true">‹ </span>' + (avuiOff === 0 ? 'Ahir' : 'Anterior') + '</button>' + (avuiOff !== 0 ? '<button type="button" class="link" data-act="dayOff" data-v="0">Tornar a avui</button>' : '') + '<button type="button" class="link" data-act="dayOff" data-v="1">' + (avuiOff === 0 ? 'Demà' : 'Següent') + '<span aria-hidden="true"> ›</span></button></div>' +
    prog;
  if (avuiOff === 0 && p.illness && daysBetween(p.illness, t) < 7) h += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Mode malaltia</span><p class="small">Uns dies de descans i després només suau. Quan et trobis bé del tot, torna al pla normal.</p><button type="button" class="btn sm secondary" data-act="illEnd">Ja estic bé</button></div>';
  if (avuiOff === 0 && p.vacation && t >= p.vacation.from && t <= p.vacation.to) h += '<div class="card"><span class="label">Pla en pausa</span><p class="small">Fins al ' + fmtDay(p.vacation.to) + '. Gaudeix de les vacances.</p><button type="button" class="btn sm secondary" data-act="vacEnd">Reprendre el pla ara</button></div>';
  if (avuiOff === 0 && (UI.guide || 0) < GUIDE.length && Object.keys(S.logs || {}).length < 40) h += '<div class="card guide"><span class="label" style="color:var(--brand)">Consell ' + ((UI.guide || 0) + 1) + ' de ' + GUIDE.length + '</span><p class="small">' + GUIDE[UI.guide || 0] + '</p><button type="button" class="link" data-act="guideNext">Entesos ›</button></div>';
  h += (avuiOff === 0 ? hero(c, s, t).replace('href="#checkin"', c ? 'href="#puntuacio"' : 'href="#checkin"') : (c ? hero(c, s, t).replace('href="#checkin"', 'href="#puntuacio"') : ''));
  if (c){ var sln = stateLine(c); if (sln && avuiOff === 0) h += '<p class="small state-line">' + esc(sln) + '</p>'; h += statBars(c, y, t); }
  if (avuiOff === 0){
    var adv = advice(t, s, c, lg); if (adv) h += adv;
    var pr = proposal(); if (pr) h += '<div class="card accent"><span class="label" style="color:var(--brand)">Proposta del pla</span><h3>' + esc(pr.t) + '</h3><p class="small muted">' + esc(pr.d) + '</p><div class="grid2"><button type="button" class="btn sm" data-act="propYes" data-v="' + pr.kind + '">D’acord</button><button type="button" class="btn sm secondary" data-act="propNo">Ara no</button></div></div>';
    var pa = proactive(); if (pa && UI.proDay !== t) h += '<div class="card pro"><div class="row" style="gap:8px">' + logo(22) + '<span class="label">Kalyos</span><button type="button" class="icon-btn" style="margin-left:auto;width:32px;height:32px" data-act="proClose" aria-label="Tancar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="small">' + esc(pa.t) + '</p><button type="button" class="link" data-act="ask" data-id="' + pa.q + '">' + esc(pa.a) + ' ›</button></div>';
    var sl3 = []; for (var i = 0; i < 3; i++){ var cc = Lget(addDays(t, -i)).checkin; if (cc && cc.sleepH != null) sl3.push(cc.sleepH); }
    var dl = daysBetween(t, p.raceDate);
    if (dl >= 0 && dl <= 14) h += '<a class="card tap racecard" href="#cursa"><div class="row" style="gap:10px">' + sIcon('race', 24, 'var(--cycle)') + '<span class="label" style="color:var(--cycle)">Pla de cursa</span></div><h3>Falten ' + dl + ' dies</h3><span class="muted small">Llista de comprovació, ritme per km, gels i esmorzar.</span></a>';
    if (summaryReady()) h += '<a class="card tap" href="#resum"><span class="label">Resum setmanal</span><h3>Mira com ha anat la setmana</h3></a>';
    if (lowEnergy()) h += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Una observació</span><p class="small">Aquests dies has registrat pocs àpats per a l’entrenament que fas. Si és un descuit, cap problema. Si menges poc, recorda que entrenar amb poca energia afecta la salut i el rendiment. Un dietista-nutricionista et pot ajudar.</p></div>';
    if (sl3.length === 3 && sl3.every(function(x){ return x < 6.5; })) h += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Son</span><p class="small">Tres nits seguides per sota de 6 h i mitja. Si pots, avui avança l’hora d’anar a dormir.</p></div>';
    if (w && w.i === 0 && !p.testTime) h += '<div class="card"><span class="label">Opcional</span><p class="small">Fes un test de 5 km (o corre 30 minuts) i afinarem els teus ritmes.</p><button type="button" class="link" data-act="testSheet">Introduir el resultat del test ›</button></div>';
  }
  if (s && w){
    var done = lg.done, st = sType(s);
    h += '<a class="card tap plan" href="' + (s.type === 'rest' ? '#entrenar' : '#sessio/' + t) + '">' +
      '<div class="row" style="justify-content:space-between"><span class="row" style="gap:8px">' + sIcon(st, 20) + '<span class="label">' + (avuiOff === 0 ? 'El pla d’avui' : 'El pla') + '</span></span>' + (s.zone && s.type !== 'rest' ? zoneTag(s.zone) : '') + '</div>' +
      '<h2 class="stitle">' + esc(s.title) + '</h2>' +
      (s.type !== 'rest' ? '<div class="row small muted" style="gap:14px"><span>' + (s.km ? s.km + ' km' : '') + '</span><span>' + fmtMin(s.min) + '</span>' + (s.strength ? '<span>+ força 20 min</span>' : '') + (w.rec ? '<span>descàrrega</span>' : '') + '</div>' + intensityChart(s, 48) : '<p class="muted small">' + esc(s.why) + '</p>') +
      (s.note ? '<p class="small" style="color:var(--ev-mod)">' + esc(s.note) + '</p>' : '') +
      (done ? '<span class="ok small">✓ Feta · ' + fmtNum(done.km || 0) + ' km · ' + done.min + ' min · esforç ' + done.rpe + '/10</span>' : (s.type !== 'rest' && t <= T ? '<span class="btn sm">' + (t === T ? 'Començar' : 'Registrar') + '</span>' : '')) +
    '</a>';
  }
  var grid = '';
  if (w && shown('setmana')) grid += wWeekStrip(t).replace('<div class="wgt wide"', '<div class="wgt wide"');
  if (w && shown('km')) grid += wKm(t).replace('<div class="wgt small" data-wid="km">', '<a class="wgt small" data-wid="km" href="#entrenar">').replace(/<\/div>$/, '</a>');
  if (shown('son7')) grid += wSleep7(t).replace('<div class="wgt small" data-wid="son7">', '<a class="wgt small" data-wid="son7" href="#puntuacio">').replace(/<\/div>$/, '</a>');
  if (w && shown('ratxa')) grid += wStreak().replace('<div class="wgt small" data-wid="ratxa">', '<a class="wgt small" data-wid="ratxa" href="#progres">').replace(/<\/div>$/, '</a>');
  if (shown('tendencia')) grid += wTrend(t);
  if (shown('proper')) grid += wNext(t);
  if (shown('consell')) grid += wTip();
  if (grid) h += '<div class="wgrid">' + grid + '</div>';
  if (shown('menjar') && avuiOff === 0){
    var dt = dayType(t), di = DAY_INFO[dt];
    h += '<a href="#menjar" class="card tap row" style="flex-direction:row;align-items:center;gap:14px">' + plateSvg(dt, 76) + '<div style="flex:1;display:flex;flex-direction:column;gap:4px;min-width:0"><span class="label">Menjar · ' + esc(di.label) + '</span><span style="font-size:16px;line-height:22px;font-weight:600">' + (s && s.type !== 'rest' ? 'Abans: ' + esc(food('pre')) + ', 2–3 h abans' : 'Àpats normals, sense compensar') + '</span>' + evBadge('alta') + '</div></a>';
  }
  var ci = cycleInfo(t);
  if (ci && shown('cicle') && avuiOff === 0){
    h += '<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><a class="label" href="#cicle" style="color:var(--cycle);text-decoration:none">Cicle · dia ' + ci.day + ' ›</a><button type="button" class="link xs" style="min-height:28px" data-act="hideCycle">Amagar d’Avui</button></div>' +
      '<span style="font-size:15px;line-height:22px">Com et trobes avui? El pla s’adapta als teus símptomes, no a la fase.</span>' + chipGroup('sym', ['Bé', 'Cansament', 'Dolor', 'Mal son', 'Rampes'], lg.symptoms || [], true) + '</div>';
  }
  if (avuiOff === 0 && shown('aviat')) h += '<a href="#aviat" class="card tap"><span class="label">Pròximament</span><span style="font-weight:600">Rellotge, comunitat, dietista… Vota què vols primer</span></a>';
  h += '<button type="button" class="link" style="align-self:center" data-act="widgets">Personalitzar aquesta pantalla</button></div>';
  return h;
}
function lowEnergy(){
  var t = today(), low = 0, any = 0, trained = 0;
  for (var i = 1; i <= 5; i++){ var l = Lget(addDays(t, -i)), n = l.meals ? Object.keys(l.meals).length : 0; if (n) any++; if (l.done) trained++; if (n && n <= 2 && l.done) low++; }
  return any >= 3 && trained >= 3 && low >= 3;
}
function medalBig(){ return '<svg width="120" height="140" viewBox="0 0 44 52" aria-hidden="true" class="medal-big"><path d="M14 2l6 14M30 2l-6 14" stroke-width="4" stroke-linecap="round" style="stroke:var(--brand)"/><circle cx="22" cy="32" r="16" style="fill:var(--carbs);stroke:#C9A85E" stroke-width="2"/><path d="M15 32.5l5 5 9-10" fill="none" stroke="#5A4A2A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }

/* ── Detall de la puntuació ── */
function vPuntuacio(){
  var t = today(), c = Lget(t).checkin;
  if (!c) return topbar('Puntuació del dia', 'avui') + '<div class="scroll"><p class="muted">Encara no has fet el check-in d’avui.</p><a class="btn" href="#checkin">Fer el check-in</a></div>';
  var rd = readiness(c), sl = sleepScore(c), rc = recScore(c);
  var f = [['Hores de son', fmtNum(c.sleepH) + ' h', c.sleepH >= 7 ? 'up' : 'down'], ['Qualitat del son', c.sleepQ + '/5', c.sleepQ >= 4 ? 'up' : (c.sleepQ <= 2 ? 'down' : '')], ['Cansament', c.fatigue + '/5', c.fatigue <= 2 ? 'up' : (c.fatigue >= 4 ? 'down' : '')], ['Cames', c.soreness + '/5', c.soreness <= 2 ? 'up' : (c.soreness >= 4 ? 'down' : '')], ['Ànim', c.mood + '/5', c.mood >= 4 ? 'up' : (c.mood <= 2 ? 'down' : '')]];
  if (c.stress) f.push(['Estrès', c.stress + '/5', c.stress <= 2 ? 'up' : (c.stress >= 4 ? 'down' : '')]);
  if (c.rhr) f.push(['Pols en repòs', c.rhr + ' ppm', '']);
  if (c.pain) f.push(['Dolor', ['', 'Lleu', 'Moderat', 'Fort'][c.pain] + (c.painZone ? ' · ' + c.painZone.toLowerCase() : ''), 'down']);
  var vals = []; for (var i = 13; i >= 0; i--) vals.push(readiness(Lget(addDays(t, -i)).checkin));
  var tips = [];
  if (c.sleepH < 7) tips.push('Intenta dormir 7–9 hores: és el factor que més fàcilment pots millorar.');
  var beds = []; for (var j = 0; j < 7; j++){ var cj = Lget(addDays(t, -j)).checkin; if (cj && cj.bed) beds.push(hmin(cj.bed) < 720 ? hmin(cj.bed) + 1440 : hmin(cj.bed)); }
  if (beds.length >= 4 && Math.max.apply(null, beds) - Math.min.apply(null, beds) > 90) tips.push('Les teves hores d’anar a dormir varien més d’una hora i mitja. Un horari regular ajuda a dormir millor.');
  if (c.fatigue >= 4) tips.push('Notes molt cansament: avui prioritza una sessió suau o descans.');
  return topbar('Puntuació del dia', 'avui') + '<div class="scroll">' +
    '<div class="hero card">' + hero(c, sessionFor(t), t).replace(/^<a[^>]*>/, '').replace(/<\/a>$/, '') + '</div>' +
    '<div class="card"><span class="label">Com es calcula</span><div class="rows"><div><span style="flex:1">Recuperació</span><span class="num" style="font-size:22px;color:var(--recovery)">' + rc + '</span><span class="muted xs">× 60 %</span></div><div><span style="flex:1">Son</span><span class="num" style="font-size:22px;color:var(--sleep)">' + sl + '</span><span class="muted xs">× 40 %</span></div><div><span style="flex:1;font-weight:600">Puntuació del dia</span><span class="num" style="font-size:22px;color:' + scoreColor(rd) + '">' + rd + '</span></div></div>' +
    '<p class="muted xs">L’anell d’esforç mostra la càrrega de la sessió d’avui (minuts × esforç percebut) i no compta a la puntuació.</p></div>' +
    '<div class="card"><span class="label">El que has respost</span><div class="rows">' + f.map(function(x){ return '<div><span style="flex:1">' + x[0] + '</span><span class="num" style="font-size:18px">' + esc(x[1]) + '</span>' + (x[2] === 'up' ? '<span style="color:var(--up)">●</span>' : (x[2] === 'down' ? '<span style="color:var(--down)">●</span>' : '<span class="muted">●</span>')) + '</div>'; }).join('') + '</div></div>' +
    '<div class="card"><span class="label">Últimes dues setmanes</span><div class="bars" style="height:90px">' + vals.map(function(v, i){ return '<div><div class="b' + (i === 13 ? ' now' : '') + '" style="height:' + (v || 2) + '%;background:' + (v == null ? 'var(--border)' : scoreColor(v)) + '"></div></div>'; }).join('') + '</div></div>' +
    (tips.length ? '<div class="card"><span class="label">Per millorar</span>' + tips.map(function(x){ return '<p class="small">· ' + esc(x) + '</p>'; }).join('') + '</div>' : '') +
    whyBox('La puntuació combina un qüestionari de benestar, com els que es fan servir en esport, amb el son. La càrrega es mesura amb minuts × esforç percebut, un mètode validat.', ['sleep', 'srpe'], 'moderada') +
    '<a class="btn secondary" href="#checkin">Refer el check-in</a></div>';
}

/* ── Check-in amb estrès, pols, mapa del cos i versió ràpida ── */
CK = [
  { k: 'sleep', q: 'Com has dormit?' },
  { k: 'sleepQ', q: 'Quina qualitat ha tingut el son?', l: ['Molt dolenta', 'Dolenta', 'Normal', 'Bona', 'Molt bona'], inv: false },
  { k: 'fatigue', q: 'Com de cansat et notes?', l: ['Gens', 'Poc', 'Una mica', 'Bastant', 'Molt'], inv: true },
  { k: 'soreness', q: 'Com tens les cames?', l: ['Fresques', 'Bé', 'Una mica carregades', 'Carregades', 'Molt carregades'], inv: true },
  { k: 'stress', q: 'Quin nivell d’estrès tens?', l: ['Gens', 'Poc', 'Normal', 'Força', 'Molt'], inv: true },
  { k: 'mood', q: 'Com està el teu ànim?', l: ['Malament', 'Baix', 'Normal', 'Bé', 'Molt bé'], inv: false },
  { k: 'rhr', q: 'Pols en repòs (opcional)' },
  { k: 'pain', q: 'Tens dolor o molèsties?' }
];
var CK_QUICK = [{ k: 'sleepQ', q: 'Com has dormit?', l: ['Molt malament', 'Malament', 'Normal', 'Bé', 'Molt bé'], inv: false }, { k: 'mood', q: 'Com et trobes?', l: ['Molt malament', 'Malament', 'Normal', 'Bé', 'Molt bé'], inv: false }];
var ZONES = [['Peu o turmell', [[38, 186], [62, 186]]], ['Bessó', [[40, 158], [60, 158]]], ['Genoll', [[40, 132], [60, 132]]], ['Cuixa', [[40, 108], [60, 108]]], ['Maluc', [[50, 86]]], ['Esquena', [[50, 62]]], ['Altres', [[50, 22]]]];
function bodyMap(sel){
  return '<svg viewBox="0 0 100 200" width="160" height="300" class="bodymap" role="group" aria-label="Toca on et fa mal">' +
    '<g style="fill:var(--raised)"><circle cx="50" cy="18" r="11"/><rect x="34" y="32" width="32" height="52" rx="12"/><rect x="22" y="36" width="10" height="44" rx="5"/><rect x="68" y="36" width="10" height="44" rx="5"/><rect x="35" y="80" width="13" height="104" rx="6"/><rect x="52" y="80" width="13" height="104" rx="6"/><rect x="30" y="182" width="18" height="9" rx="4"/><rect x="52" y="182" width="18" height="9" rx="4"/></g>' +
    ZONES.map(function(z){ var on = sel === z[0]; return z[1].map(function(pt){ return '<circle class="bz' + (on ? ' on' : '') + '" cx="' + pt[0] + '" cy="' + pt[1] + '" r="8" data-act="bzone" data-v="' + z[0] + '" role="button" tabindex="0" aria-label="' + z[0] + '"/>'; }).join(''); }).join('') + '</svg>';
}
function vCheckin(){
  var t = today(), c = Lget(t).checkin || {};
  if (!ckState) ckState = { step: 0, quick: false, d: { bed: c.bed || '23:30', wake: c.wake || '07:00', sleepQ: c.sleepQ, fatigue: c.fatigue, soreness: c.soreness, stress: c.stress, mood: c.mood, rhr: c.rhr || '', pain: c.pain || 0, painZone: c.painZone || null } };
  var st = ckState, list = st.quick ? CK_QUICK : CK, q = list[st.step], body;
  if (q.k === 'sleep'){
    var hh = hoursBetween(st.d.bed, st.d.wake);
    body = '<div class="row" style="gap:12px"><label class="field">Me’n vaig anar a dormir<input type="time" id="ck-bed" value="' + st.d.bed + '"></label><label class="field">Em vaig llevar<input type="time" id="ck-wake" value="' + st.d.wake + '"></label></div>' +
      '<div class="card" style="align-items:center;gap:4px"><span class="num" id="ck-h" style="font-size:52px;line-height:1;color:var(--sleep)">' + (hh == null ? '–' : fmtNum(hh)) + '</span><span class="muted small">hores de son</span></div>' +
      '<button type="button" class="btn" data-act="ckNext">Següent</button>' + (st.step === 0 ? '<button type="button" class="link" style="align-self:center" data-act="ckQuick">Tinc pressa: check-in de 2 preguntes</button>' : '');
  } else if (q.k === 'rhr'){
    body = '<p class="muted small">Pren-te el pols en estirat abans de llevar-te, durant 30 segons, i multiplica per 2. Si no ho has fet, salta aquest pas.</p><label class="field">Pulsacions per minut<input type="number" id="ck-rhr" class="num-in" inputmode="numeric" min="30" max="120" value="' + esc(st.d.rhr) + '" placeholder="52"></label><div class="grid2"><button type="button" class="btn" data-act="ckNext">Següent</button><button type="button" class="btn secondary" data-act="ckSkipRhr">Saltar</button></div>';
  } else if (q.k === 'pain'){
    body = chipGroup('ckpain', [['0', 'Cap'], ['1', 'Lleu'], ['2', 'Moderat'], ['3', 'Fort']], String(st.d.pain || 0)) +
      '<div id="ckZone" class="' + (st.d.pain ? '' : 'hidden') + '" style="display:flex;flex-direction:column;gap:8px;align-items:center"><span class="small muted" style="align-self:flex-start">Toca on et fa mal' + (st.d.painZone ? ': <b style="color:var(--text)">' + esc(st.d.painZone) + '</b>' : '') + '</span>' + bodyMap(st.d.painZone) + '</div>' +
      '<button type="button" class="btn" data-act="ckSave">Desar el check-in</button>';
  } else {
    body = '<div class="faces" role="radiogroup" aria-label="' + esc(q.q) + '">' + [1, 2, 3, 4, 5].map(function(v){
      var face = q.inv ? 6 - v : v, on = Number(st.d[q.k]) === v;
      return '<button type="button" class="face" role="radio" aria-checked="' + on + '" data-act="ckFace" data-v="' + v + '">' + faceSvg(face, 46) + '<span>' + q.l[v - 1] + '</span></button>';
    }).join('') + '</div>';
  }
  return topbar(st.quick ? 'Check-in ràpid' : 'Check-in del matí', 'avui') + '<div class="scroll" style="gap:22px">' +
    '<div style="display:flex;flex-direction:column;gap:10px"><div class="row xs muted" style="justify-content:space-between"><span>Pregunta ' + (st.step + 1) + ' de ' + list.length + '</span>' + (st.step > 0 ? '<button type="button" class="link xs" style="min-height:24px;padding:0" data-act="ckBack">‹ Enrere</button>' : '') + '</div><div class="progress"><i style="width:' + ((st.step + 1) / list.length * 100) + '%"></i></div></div>' +
    '<h1 class="ckq">' + esc(q.q) + '</h1>' + body +
    '<p class="hint">La recuperació es calcula amb les teves respostes, com fan els qüestionaris de benestar en esport. A l’app final s’hi afegirà la variabilitat cardíaca del rellotge.</p></div>';
}

/* ── Detall de la sessió: directe, canviar de dia, creuat, força per nivells ── */
function vSessio(date){
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) date = today();
  STRENGTH = STRENGTH_LV[strengthLevel(date)];
  var html = vSessio41(date), s = sessionFor(date), t = today(), lg = Lget(date);
  if (!s) return html;
  html = html.replace('<h1>', '<div class="row" style="gap:10px;align-items:center">' + sIcon(sType(s), 28) + '<span class="muted xs">' + ({ quality: 'Qualitat', long: 'Tirada llarga', easy: s.cross ? 'Entrenament creuat' : 'Suau', race: 'Cursa', rest: 'Descans' }[s.type] || '') + '</span></div><h1 class="stitle">');
  var acts = '';
  if (s.type !== 'rest' && !lg.done && date === t && s.blocks.length) acts += '<button type="button" class="btn live-btn" data-act="liveStart" data-date="' + date + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>Començar la sessió en directe</button>';
  var extra = [];
  if (s.type !== 'rest' && !lg.done && date >= t) extra.push('<button type="button" class="btn sm secondary" data-act="swapSheet" data-date="' + date + '">Canviar de dia</button>');
  if (s.type === 'easy' && !s.cross && !lg.done && date >= t) extra.push('<button type="button" class="btn sm secondary" data-act="crossDo" data-date="' + date + '">Fer bici o natació</button>');
  if (s.cross && !lg.done) extra.push('<button type="button" class="btn sm secondary" data-act="crossUndo" data-date="' + date + '">Tornar a córrer</button>');
  if (extra.length) acts += '<div class="grid2">' + extra.join('') + (extra.length === 1 ? '<span></span>' : '') + '</div>';
  if (acts){ var k = html.indexOf('<div class="card"><span class="label">Intensitat</span>'); if (k < 0) k = html.indexOf('<div class="card"><span class="label">Per què</span>'); if (k > 0) html = html.slice(0, k) + acts + html.slice(k); }
  if (s.strength) html = html.replace('<span class="label">+ Força i mobilitat · 20 min</span>', '<span class="label">+ Força · nivell ' + (strengthLevel(date) + 1) + ' de 3 · 20 min</span>').replace('Per què força i no estiraments ›</button></div>', 'Per què força i no estiraments ›</button><button type="button" class="btn sm secondary" data-act="strengthLive" data-date="' + date + '">Fer la força guiada</button></div>');
  if (S.liveResult && S.liveResult.date === date && !lg.done){ html = html.replace(/id="l-min" class="num-in" inputmode="numeric" min="1" max="400" value="\d+"/, 'id="l-min" class="num-in" inputmode="numeric" min="1" max="400" value="' + S.liveResult.min + '"'); }
  return html;
}
