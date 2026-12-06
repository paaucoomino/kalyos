/* Kalyos · Pantalla: puntuacio. */
function vPuntuacio(){
  var t = today(), c = Lget(t).checkin;
  if (!c) return topbar('Puntuació del dia', 'avui') + '<div class="scroll"><p class="muted">Encara no has fet el check-in d’avui.</p><a class="btn" href="#checkin">Fer el check-in</a></div>';
  var rd = readiness(c), sl = sleepScore(c), rc = recScore(c);
  var f = [['Hores de son', fmtNum(c.sleepH) + ' h', c.sleepH >= 7 ? 'up' : 'down'], ['Qualitat del son', c.sleepQ + '/5', c.sleepQ >= 4 ? 'up' : (c.sleepQ <= 2 ? 'down' : '')], ['Cansament', c.fatigue + '/5', c.fatigue <= 2 ? 'up' : (c.fatigue >= 4 ? 'down' : '')], ['Cames', c.soreness + '/5', c.soreness <= 2 ? 'up' : (c.soreness >= 4 ? 'down' : '')], ['Ànim', c.mood + '/5', c.mood >= 4 ? 'up' : (c.mood <= 2 ? 'down' : '')]];
  if (c.stress) f.push(['Estrès', c.stress + '/5', c.stress <= 2 ? 'up' : (c.stress >= 4 ? 'down' : '')]);
  if (c.rhr) f.push(['Pols en repòs', c.rhr + ' ppm', '']);
  var hvT = Lget(t).hrv; if (hvT) f.push(['VFC (RMSSD)', fmtNum(hvT.ms) + ' ms', '']);
  if (c.pain) f.push(['Dolor', ['', 'Lleu', 'Moderat', 'Fort'][c.pain] + (c.painZone ? ' · ' + c.painZone.toLowerCase() : ''), 'down']);
  var vals = []; for (var i = 13; i >= 0; i--) vals.push(readiness(Lget(addDays(t, -i)).checkin));
  var tips = [];
  if (c.sleepH < 7) tips.push('Intenta dormir 7–9 hores: és el factor que més fàcilment pots millorar.');
  var beds = []; for (var j = 0; j < 7; j++){ var cj = Lget(addDays(t, -j)).checkin; if (cj && cj.bed) beds.push(hmin(cj.bed) < 720 ? hmin(cj.bed) + 1440 : hmin(cj.bed)); }
  if (beds.length >= 4 && Math.max.apply(null, beds) - Math.min.apply(null, beds) > 90) tips.push('Les teves hores d’anar a dormir varien més d’una hora i mitja. Un horari regular ajuda a dormir millor.');
  if (c.fatigue >= 4) tips.push('Notes molt cansament: avui prioritza una sessió suau o descans.');
  return topbar('Puntuació del dia', 'avui') + '<div class="scroll">' +
    '<div class="hero card">' + hero(c, sessionFor(t), t, true) + '</div>' +
    '<div class="card"><span class="label">Com es calcula</span><div class="rows"><div><span style="flex:1">Recuperació</span><span class="num" style="font-size:22px;color:var(--recovery)">' + rc + '</span><span class="muted xs">× 60 %</span></div><div><span style="flex:1">Son</span><span class="num" style="font-size:22px;color:var(--sleep)">' + sl + '</span><span class="muted xs">× 40 %</span></div><div><span style="flex:1;font-weight:600">Puntuació del dia</span><span class="num" style="font-size:22px;color:' + scoreColor(rd) + '">' + rd + '</span></div></div>' +
    '<p class="muted xs">L’anell d’esforç mostra la càrrega de la sessió d’avui (minuts × esforç percebut) i no compta a la puntuació.</p></div>' +
    '<div class="card"><span class="label">El que has respost</span><div class="rows">' + f.map(function(x){ return '<div><span style="flex:1">' + x[0] + '</span><span class="num" style="font-size:18px">' + esc(x[1]) + '</span>' + (x[2] === 'up' ? '<span style="color:var(--up)">●</span>' : (x[2] === 'down' ? '<span style="color:var(--down)">●</span>' : '<span class="muted">●</span>')) + '</div>'; }).join('') + '</div></div>' +
    '<div class="card"><span class="label">Últimes dues setmanes</span><div class="bars" style="height:90px">' + vals.map(function(v, i){ return '<div><div class="b' + (i === 13 ? ' now' : '') + '" style="height:' + (v || 2) + '%;background:' + (v == null ? 'var(--border)' : scoreColor(v)) + '"></div></div>'; }).join('') + '</div></div>' +
    hrvCard(t) +
    (tips.length ? '<div class="card"><span class="label">Per millorar</span>' + tips.map(function(x){ return '<p class="small">· ' + esc(x) + '</p>'; }).join('') + '</div>' : '') +
    whyBox('La puntuació combina un qüestionari de benestar, com els que es fan servir en esport, amb el son. La càrrega es mesura amb minuts × esforç percebut, un mètode validat.', ['sleep', 'srpe'], 'moderada') +
    '<a class="btn secondary" href="#checkin">Refer el check-in</a></div>';
}
/* Targeta de la VFC: mitjana de 7 dies respecte al teu rang normal (vegeu hrvStatus). */
function hrvCard(t){
  var hv = hrvStatus(t); if (!hv.days) return '';
  var body;
  if (!hv.ready) body = '<p class="small muted">Portes ' + hv.days + ' dies amb la VFC apuntada. Per conèixer el teu rang normal calen unes 4 setmanes amb almenys 4 mesures cada setmana.</p>';
  else body = '<div class="rows"><div><span style="flex:1">Mitjana de 7 dies</span><span class="num" style="font-size:22px">' + Math.round(hv.now) + ' ms</span></div><div><span style="flex:1">El teu rang normal</span><span class="num" style="font-size:18px">' + Math.round(hv.lo) + '–' + Math.round(hv.hi) + ' ms</span></div></div>' +
    '<p class="small">' + (hv.status === 'baixa' ? 'Per sota del teu rang: aquests dies, prioritza les sessions suaus i el descans.' : (hv.status === 'alta' ? 'Per sobre del teu rang. Normalment és bon senyal, però si et notes molt cansat, fes cas de com et trobes.' : 'Dins del teu rang normal.')) + '</p>';
  return '<div class="card"><span class="label">Variabilitat cardíaca (VFC)</span>' + body + '<p class="muted xs">Mana com et trobes: la VFC és una ajuda, no un veredicte.</p><button type="button" class="link" data-act="sources" data-keys="hrv,hrvplan,hrvguide" data-ev="moderada">Fonts ›</button></div>';
}
