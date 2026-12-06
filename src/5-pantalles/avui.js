/* Kalyos · Pantalla: avui. */
function vAvui(){
  if (UI.simple) return vAvuiSimple();
  var T = today(), t = addDays(T, avuiOff), p = S.profile, w = weekOf(t), s = sessionFor(t), lg = Lget(t), c = lg.checkin;
  var y = Lget(addDays(t, -1)).checkin;
  if (!w && t > p.raceDate && daysBetween(p.raceDate, t) > 7) return '<div class="scroll" style="align-items:center;text-align:center">' + medalBig() + '<h1>Cursa feta!</h1><p class="muted">' + (p.raceResult ? 'Temps: ' + esc(p.raceResult) + '. ' : '') + 'És hora de triar el pròxim objectiu.</p><a class="btn" href="#cursa">Veure el resultat i el pròxim objectiu</a><a class="btn secondary" href="#perfil">Nou objectiu</a>' + (avuiOff === 0 ? safetyCards() + adaptCard() + detailsCard() : '') + '</div>';
  var left = daysBetween(T, p.raceDate);
  var pill = mode() === 'demo' && !IV.active ? '<button type="button" class="pill" data-act="demoExit">Demostració · Sortir</button>' : '';
  var title = !s ? 'El pla comença dilluns' : (s.type === 'rest' ? (avuiOff ? 'Descans' : 'Avui, descans') : (s.type === 'race' ? 'Cursa!' : esc(s.title.replace(/ ·.*/, ''))));
  var dayLab = avuiOff === 0 ? greeting() + (p.name ? ', ' + esc(p.name) : '') + ' · ' + fmtShort(t) : (avuiOff === -1 ? 'Ahir · ' : (avuiOff === 1 ? 'Demà · ' : '')) + fmtLong(t);
  var prog = w ? '<div class="planprog"><div class="row xs muted" style="justify-content:space-between"><span>Setmana ' + (w.i + 1) + ' de ' + S.plan.n + ' · ' + esc(w.phase) + '</span><span class="cd">' + (noRace(p) ? esc(goalName(p)) : 'Falten ' + Math.max(0, left) + ' dies') + '</span></div><div class="progress"><i style="width:' + ((w.i + (dow(t) + 1) / 7) / S.plan.n * 100).toFixed(1) + '%"></i></div></div>' : '';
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
  if (avuiOff === 0 || c) h += hero(c, s, t);
  if (c){ var sln = stateLine(c); if (sln && avuiOff === 0) h += '<p class="small state-line">' + esc(sln) + '</p>'; h += statBars(c, y, t); }
  if (avuiOff === 0){
    var adv = advice(t, s, c, lg); if (adv) h += adv;
    var pr = proposal(); if (pr) h += '<div class="card accent"><span class="label" style="color:var(--brand)">Proposta del pla</span><h3>' + esc(pr.t) + '</h3><p class="small muted">' + esc(pr.d) + '</p><div class="grid2"><button type="button" class="btn sm" data-act="propYes" data-v="' + pr.kind + '">D’acord</button><button type="button" class="btn sm secondary" data-act="propNo">Ara no</button></div></div>';
    var pa = proactive(); if (pa && UI.proDay !== t) h += '<div class="card pro"><div class="row" style="gap:8px">' + logo(22) + '<span class="label">Kalyos</span><button type="button" class="icon-btn" style="margin-left:auto;width:32px;height:32px" data-act="proClose" aria-label="Tancar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="small">' + esc(pa.t) + '</p><button type="button" class="link" data-act="ask" data-id="' + pa.q + '">' + esc(pa.a) + ' ›</button></div>';
    var sl3 = []; for (var i = 0; i < 3; i++){ var cc = Lget(addDays(t, -i)).checkin; if (cc && cc.sleepH != null) sl3.push(cc.sleepH); }
    var dl = daysBetween(t, p.raceDate);
    if (dl >= 0 && dl <= 14 && !noRace(p)) h += '<a class="card tap racecard" href="#cursa"><div class="row" style="gap:10px">' + sIcon('race', 24, 'var(--cycle)') + '<span class="label" style="color:var(--cycle)">Pla de cursa</span></div><h3>Falten ' + dl + ' dies</h3><span class="muted small">Llista de comprovació, ritme per km, gels i esmorzar.</span></a>';
    if (summaryReady()) h += '<a class="card tap" href="#resum"><span class="label">Resum setmanal</span><h3>Mira com ha anat la setmana</h3></a>';
    if (lowEnergy()) h += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Una observació</span><p class="small">Aquests dies has registrat pocs àpats per a l’entrenament que fas. Si és un descuit, cap problema. Si menges poc, recorda que entrenar amb poca energia afecta la salut i el rendiment. Un dietista-nutricionista et pot ajudar.</p></div>';
    if (sl3.length === 3 && sl3.every(function(x){ return x < 6.5; })) h += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Son</span><p class="small">Tres nits seguides per sota de 6 h i mitja. Si pots, avui avança l’hora d’anar a dormir.</p></div>';
    if (w && w.i <= 1 && S.plan.paces.estimated) h += '<div class="card"><span class="label">Opcional</span><p class="small">Fes un test de 5 km (o corre 30 minuts) i afinarem els teus ritmes.</p><button type="button" class="link" data-act="testSheet">Introduir el resultat del test ›</button></div>';
  }
  if (avuiOff === 0) h += missedCard() + safetyCards() + adaptCard() + detailsCard();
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
  if (w && shown('setmana')) grid += wWeekStrip(t);
  if (w && shown('km')) grid += wKm(t);
  if (shown('son7')) grid += wSleep7(t);
  if (w && shown('ratxa')) grid += wStreak();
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
/* Targeta «Ahir no vas registrar…» amb opcions per moure o deixar la sessió. */
function missedCard(){
  var ms = missedSession(); if (!ms) return '';
  var nf = nextFree(today());
  return '<div class="card accent missed"><span class="label" style="color:var(--brand)">Ahir</span><h3>No vas registrar «' + esc(ms.s.title) + '»</h3><p class="small muted">Què vols fer?</p><div style="display:flex;flex-direction:column;gap:8px">' +
    (ms.s.type !== 'easy' && nf ? '<button type="button" class="btn sm" data-act="missMove" data-date="' + ms.date + '" data-to="' + nf + '">Moure-la al ' + fmtDay(nf).toLowerCase() + '</button>' : '') +
    '<a class="btn sm secondary" href="#sessio/' + ms.date + '">La vaig fer: registrar-la</a><button type="button" class="btn sm secondary" data-act="missLeave" data-date="' + ms.date + '">Deixar-la estar</button></div>' +
    (ms.s.type === 'easy' ? '<p class="muted xs">Era un rodatge suau: no cal recuperar-lo.</p>' : '') + '</div>';
}
/* Targeta per completar el perfil (cicle, al·lèrgies, nom) fins que es fa o es descarta. */
function detailsCard(){
  if (UI.detailsAsk || S.profile.detailsDone) return '';
  return '<div class="card"><span class="label">Completa el teu perfil</span><p class="small">Afegeix el cicle menstrual, les al·lèrgies i el nom quan vulguis. Ajuda a afinar el pla i el menjar.</p><div class="grid2"><button type="button" class="btn sm" data-act="editSec" data-v="5">Completar</button><button type="button" class="btn sm secondary" data-act="detailsNo">Ara no</button></div></div>';
}
function vAvuiSimple(){
  var t = today(), p = S.profile, s = sessionFor(t), c = Lget(t).checkin, rd = readiness(c), done = Lget(t).done;
  return '<div class="scroll simplev"><div class="row" style="justify-content:space-between;align-items:center"><span class="muted">' + greeting() + (p.name ? ', ' + esc(p.name) : '') + '</span><button type="button" class="link" data-act="simpleOff">Mode complet</button></div>' +
    safetyCards() +
    (c ? '<div class="card" style="align-items:center;text-align:center"><span class="label">Com estàs avui</span><span class="num" style="font-size:64px;line-height:1">' + rd + '</span><span class="muted">de 100</span></div>' : '<a class="btn big-cta" href="#checkin">Com t’has llevat? (3 preguntes)</a>') +
    '<a class="card tap" href="#sessio/' + t + '"><span class="label">Avui</span><h2 style="font-size:26px">' + esc(s ? s.title : 'Descans') + '</h2>' + (s && s.min ? '<span class="muted">' + Math.round(s.min) + ' minuts</span>' : '') + (done ? '<span style="color:var(--up);font-weight:600">Feta ✓</span>' : '') + '</a>' +
    '<a class="card tap" href="#menjar"><span class="label">Menjar</span><h2 style="font-size:22px">Com ha de ser el plat avui</h2></a>' +
    '<a class="card tap" href="#ia"><span class="label">Dubtes</span><h2 style="font-size:22px">Pregunta a Kalyos</h2></a></div>';
}
/* Anells de la puntuació del dia. Enllaça al check-in si encara no s'ha fet, o al detall si ja s'ha fet.
   Amb bare, només el contingut (sense l'enllaç), per a la pantalla de puntuació. */
function hero(c, s, t, bare){
  var wrap = function(inner){ return bare ? inner : '<a class="hero card tap" href="' + (c ? '#puntuacio' : '#checkin') + '">' + inner + '</a>'; };
  var C = function(r){ return 2 * Math.PI * r; };
  var track = function(r){ return '<circle cx="90" cy="90" r="' + r + '" fill="none" stroke="#1C1F25" stroke-width="11"/>'; };
  var arc = function(r, v, col){ if (v == null || v <= 0) return ''; var cc = C(r); return '<circle class="v" cx="90" cy="90" r="' + r + '" fill="none" stroke-width="11" stroke-linecap="round" style="stroke:' + col + '" stroke-dasharray="0 ' + cc.toFixed(1) + '" data-d="' + (cc * v / 100).toFixed(1) + ' ' + cc.toFixed(1) + '"/>'; };
  var rd = readiness(c), sl = sleepScore(c), rc = recScore(c), ef = effortScore(t);
  var svg = '<div class="tri"><svg viewBox="0 0 180 180" aria-hidden="true">' + track(78) + track(62) + track(46) + arc(78, rc, 'var(--recovery)') + arc(62, sl, 'var(--sleep)') + arc(46, ef, 'var(--strain)') + '</svg>' +
    '<div class="val"><b' + (rd == null ? '' : ' data-count="' + rd + '" style="color:' + scoreColor(rd) + '"') + '>' + (rd == null ? '?' : rd) + '</b>' + (rd == null ? '' : '<span>de 100</span>') + '</div></div>';
  if (!c){
    return wrap(svg + '<div style="display:flex;flex-direction:column;gap:6px;align-items:center"><span class="label">Puntuació del dia</span><h2>Com estàs avui?</h2><p class="muted small" style="max-width:300px">Fes el check-in de 20 segons i et direm com encarar la sessió.</p></div><span class="btn sm" style="max-width:240px">Fer el check-in</span>');
  }
  var title = rd >= 70 ? 'Llest per a la sessió d’avui' : (rd >= 45 ? 'Dia normal: escolta les sensacions' : 'Avui, millor baixar el ritme');
  if (s && s.type === 'rest') title = rd >= 45 ? 'Dia de descans: aprofita’l' : 'Descans: el cos ho necessita';
  if (s && s.type === 'race') title = rd >= 45 ? 'Dia de cursa: a gaudir-la!' : 'Dia de cursa: surt amb calma';
  return wrap(svg +
    '<div style="display:flex;flex-direction:column;gap:6px;align-items:center"><span class="label">Puntuació del dia</span><h2>' + esc(title) + '</h2><p class="muted small" style="max-width:320px">' + esc(readyText(c)) + '</p></div>');
}
function advice(t, s, c, lg){
  if (!s || s.type === 'rest' || s.type === 'race' || lg.done) return '';
  if (lg.adjust) return '<div class="card"><span class="label">Sessió ajustada</span><p class="small">Has canviat la sessió d’avui. </p><button type="button" class="link" data-act="adjust" data-v="">Tornar a la sessió original</button></div>';
  var rc = recScore(c), pain = c ? c.pain || 0 : 0;
  var sy = lg.symptoms || [];
  if (pain >= 2){
    return '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Tens dolor ' + (pain === 3 ? 'fort' : 'moderat') + (c.painZone ? ' · ' + esc(c.painZone.toLowerCase()) : '') + '</span>' +
      '<p class="small">Et proposem descansar o fer un rodatge molt suau només si no et fa mal. Si el dolor dura més de 3 dies, empitjora o et fa coixejar, consulta un fisioterapeuta o un metge.</p>' +
      '<div class="grid2"><button type="button" class="btn sm" data-act="adjust" data-v="rest">Descansar</button><button type="button" class="btn sm secondary" data-act="adjust" data-v="easy">Rodatge suau</button></div></div>';
  }
  if (s.type === 'quality' || s.type === 'long'){
    if (rc != null && rc < 45){
      return '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Recuperació baixa · ' + rc + '</span><p class="small">Avui el cos no està a punt per a una sessió exigent. Et proposem canviar-la per un rodatge suau. Tu decideixes.</p>' +
        '<div class="grid2"><button type="button" class="btn sm" data-act="adjust" data-v="easy">Canviar a suau</button><button type="button" class="btn sm secondary" data-act="adjust" data-v="keep">Mantenir-la</button></div></div>';
    }
    var hv = hrvStatus(t);
    if (hv.ready && hv.status === 'baixa'){
      var good = rc != null && rc >= 70;
      return '<div class="card"><span class="label">VFC per sota del teu rang</span><p class="small">La mitjana de 7 dies de la teva variabilitat cardíaca està per sota del que és normal per a tu. Sol voler dir que el cos encara està assimilant la càrrega. ' + (good ? 'Com que et trobes bé, pots fer la sessió; si et costa més del normal, passa a suau.' : 'Et proposem fer-la suau. Tu decideixes.') + '</p>' +
        '<div class="grid2"><button type="button" class="btn sm' + (good ? ' secondary' : '') + '" data-act="adjust" data-v="easy">Canviar a suau</button><button type="button" class="btn sm' + (good ? '' : ' secondary') + '" data-act="adjust" data-v="keep">Mantenir-la</button></div>' +
        '<button type="button" class="link" data-act="sources" data-keys="hrv,hrvplan,hrvguide" data-ev="moderada">Per què ›</button></div>';
    }
    if (sy.indexOf('Cansament') >= 0 || sy.indexOf('Dolor') >= 0 || sy.indexOf('Mal son') >= 0 || (rc != null && rc < 60)){
      return '<div class="card"><span class="label">Una proposta</span><p class="small">Avui no estàs al 100 %. Pots fer la sessió amb una sèrie o un bloc menys. Tu decideixes.</p>' +
        '<div class="grid2"><button type="button" class="btn sm" data-act="adjust" data-v="reduce">Fer-ne una menys</button><button type="button" class="btn sm secondary" data-act="adjust" data-v="keep">Fer-la sencera</button></div></div>';
    }
  }
  return '';
}
