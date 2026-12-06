/* Kalyos · Pantalla: entrenar. */
function vEntrenar(){
  var p = S.profile, nr = noRace(p), t = today(), plan = S.plan, P = plan.paces;
  var cw = weekOf(t); var ci = cw ? cw.i : 0;
  if (weekView == null) weekView = ci;
  weekView = clamp(weekView, 0, plan.n - 1);
  var w = plan.weeks[weekView], st = weekStats(w);
  var rows = w.days.map(function(_, d){
    var date = addDays(w.mon, d), s = sessionFor(date), lg = Lget(date), isT = date === t;
    var stt = lg.done ? '<span class="st ok">Feta</span>' : (lg.skipped ? '<span class="st muted">Saltada</span>' : (date < t && s.type !== 'rest' ? '<span class="st muted">Pendent</span>' : ''));
    var title = s.type === 'rest' ? '<span class="muted">' + esc(s.title) + '</span>' : esc(s.title) + (s.km ? ' · ' + s.km + ' km' : '');
    var inner = '<span class="label" style="width:34px;' + (isT ? 'color:var(--brand)' : '') + '">' + DIES[d].charAt(0) + DIES[d].charAt(1).toLowerCase() + '<br><span style="font-weight:500">' + parseD(date).getDate() + '</span></span>' +
      sIcon(sType(s), 18, s.type === 'rest' ? 'var(--border-strong)' : null) + '<span style="flex:1;font-size:15px;' + (isT ? 'font-weight:600' : '') + '">' + title + (s.type !== 'rest' && typeof REASON !== 'undefined' ? '<span class="muted xs" style="display:block">' + (s.moved ? 'Moguda · ' : '') + (REASON[sType(s)] || '') + '</span>' : '') + (s.strength ? '<span class="muted xs" style="display:block">+ força 20 min</span>' : '') + '</span>' + (s.type !== 'rest' ? zoneTag(s.zone) : '') + stt;
    return s.type === 'rest' ? '<div class="day' + (isT ? ' today' : '') + '">' + inner + '</div>' : '<a class="day' + (isT ? ' today' : '') + '" data-date="' + date + '" href="#sessio/' + date + '">' + inner + '<span class="chev" aria-hidden="true">›</span></a>';
  }).join('');
  var longest = longestRun(t, 30);
  return '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">' + (nr ? 'Pla · ' + esc(goalName(p)) : 'Pla de ' + raceInline(p.race) + ' · cursa el ' + fmtDay(p.raceDate)) + '</span><h1>' + (p.goal ? 'Objectiu ' + esc(fmtTime(P.goal)) : (nr ? esc(goalName(p)) : 'Acabar-la bé')) + '</h1></div>' +
    recentAdjustCard() +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Volum per setmana</span><span class="xs muted">Toca una setmana</span></div>' + volumeChart(plan, weekView, ci) + '</div>' +
    '<div class="seg" role="group" aria-label="Vista"><button type="button" data-act="entView" data-v="setmana" aria-pressed="' + (entView === 'setmana') + '">Setmana</button><button type="button" data-act="entView" data-v="mes" aria-pressed="' + (entView === 'mes') + '">Mes</button></div>' +
    (entView === 'mes' ? monthCal(calOffset) :
      '<div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="week" data-v="-1" aria-label="Setmana anterior"' + (weekView === 0 ? ' disabled style="opacity:.3"' : '') + '>‹</button><span class="small" style="text-align:center;font-weight:600">Setmana ' + (w.i + 1) + ' de ' + plan.n + ' · ' + esc(w.phase) + (w.rec ? ' · descàrrega' : '') + '</span><button type="button" class="link" data-act="week" data-v="1" aria-label="Setmana següent"' + (weekView === plan.n - 1 ? ' disabled style="opacity:.3"' : '') + '>›</button></div>' +
      '<div class="card" style="padding:0;gap:0;overflow:hidden">' + rows + '</div>') +
    '<div class="grid2">' +
      '<div class="card" style="gap:4px"><span class="label">Quilòmetres</span><span class="num" style="font-size:34px;line-height:1">' + Math.round(st.km) + '<span class="muted" style="font-size:18px"> / ' + w.km + '</span></span><span class="muted xs">fets / previstos</span></div>' +
      '<div class="card" style="gap:4px"><span class="label">Sessions</span><span class="num" style="font-size:34px;line-height:1">' + st.done + '<span class="muted" style="font-size:18px"> / ' + st.planned + '</span></span><span class="muted xs">La constància és el que més pesa</span></div>' +
    '</div>' +
    '<div class="card"><span class="label">Els teus ritmes</span><div class="rows">' +
      '<div><span style="flex:1">Suau i tirades</span><span class="num" style="font-size:19px">' + fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + '</span>' + zoneTag('Z2') + '</div>' +
      '<div><span style="flex:1">Llindar (tempo)</span><span class="num" style="font-size:19px">' + fmtPace(P.thr) + '</span>' + zoneTag('Z4') + '</div>' +
      '<div><span style="flex:1">Sèries (ritme 5K)</span><span class="num" style="font-size:19px">' + fmtPace(P.int) + '</span>' + zoneTag('Z5') + '</div>' +
      '<div><span style="flex:1">Ritme de cursa</span><span class="num" style="font-size:19px">' + fmtPace(P.rp) + '</span>' + zoneTag(RP_ZONE[p.race]) + '</div>' +
      (P.cs ? '<div><span style="flex:1">Velocitat crítica · D′ ' + P.dp + ' m</span><span class="num" style="font-size:19px">' + fmtPace(P.cs) + '</span></div>' : '') + '</div>' +
      '<p class="muted xs">' + esc(pacesOrigin(P)) + ' Ritmes en min/km.</p>' +
      (P.ambitious ? '<p class="small" style="color:var(--ev-mod)">El teu objectiu (' + esc(fmtTime(parseTime(p.goal))) + ') és més ràpid que el que indica la teva forma actual (' + esc(fmtTime(P.pred)) + '). Entrenem el ritme de cursa una mica per sobre de la teva forma i l’anirem acostant a l’objectiu a mesura que millores.</p>' : '') +
      '<button type="button" class="link" data-act="testSheet">' + (P.estimated ? 'Fer un test de nivell ›' : 'Actualitzar amb un test ›') + '</button>' +
      '<button type="button" class="link" data-act="sources" data-keys="' + (P.cs ? 'cs,mmss,' : '') + 'vickers,riegel" data-ev="moderada">D’on surten aquests ritmes ›</button></div>' +
    '<div class="card"><span class="label">Tirada més llarga (últims 30 dies)</span><div class="row" style="align-items:baseline;gap:8px"><span class="num" style="font-size:34px;line-height:1">' + (longest ? fmtNum(r1(longest)) + ' km' : '–') + '</span><span class="muted small">' + (longest ? 'Pròxima tirada: fins a ' + fmtNum(r1(longest * 1.1)) + ' km' : 'Registra sessions per veure-ho') + '</span></div></div>' +
    '<a class="btn secondary sm" href="#checkin">Registrar dolor o molèsties</a></div>';
}
/* Targeta «Ajustos recents»: canvis automàtics del pla des de la setmana passada. */
function recentAdjustCard(){
  var items = adaptLog(addDays(monday(today()), -7), today()).slice(0, 3);
  if (!items.length) return '';
  return '<div class="card adapt"><span class="label" style="color:var(--brand)">Ajustos recents</span><ul class="adlist">' + items.map(function(x){ return '<li class="small">' + esc(x.t) + '</li>'; }).join('') + '</ul></div>';
}
