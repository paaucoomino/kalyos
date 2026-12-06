/* Kalyos · Widgets, notificacions i avisos de seguretat de la pantalla Avui. */
/* Giny d'Avui; amb href és un enllaç a la pantalla de detall. */
function widget(id, size, html, href){ return href ? '<a class="wgt ' + size + '" data-wid="' + id + '" href="' + href + '">' + html + '</a>' : '<div class="wgt ' + size + '" data-wid="' + id + '">' + html + '</div>'; }
function wWeekStrip(t){
  var m = monday(t);
  return widget('setmana', 'wide', '<div class="row" style="justify-content:space-between"><span class="label">Aquesta setmana</span><a class="link xs" href="#entrenar" style="min-height:24px">Veure-la ›</a></div><div class="strip">' + [0, 1, 2, 3, 4, 5, 6].map(function(d){
    var date = addDays(m, d), s = sessionFor(date), l = Lget(date), isT = date === t;
    var st = !s || s.type === 'rest' ? 'rest' : (l.done ? 'done' : (l.skipped ? 'skip' : (date < t ? 'miss' : 'plan')));
    var inner = '<span class="sd">' + DIES[d].charAt(0) + DIES[d].charAt(1).toLowerCase() + '</span><span class="sn">' + parseD(date).getDate() + '</span><span class="sdot ' + st + '" aria-hidden="true"></span>';
    var lab = fmtLong(date) + ': ' + (st === 'rest' ? 'descans' : (st === 'done' ? 'feta' : (st === 'skip' ? 'saltada' : (st === 'miss' ? 'pendent' : 'prevista'))));
    return st === 'rest' ? '<span class="sday' + (isT ? ' on' : '') + '" aria-label="' + lab + '">' + inner + '</span>' : '<a class="sday' + (isT ? ' on' : '') + '" href="#sessio/' + date + '" aria-label="' + lab + '">' + inner + '</a>';
  }).join('') + '</div>');
}
function wKm(t){
  var w = weekOf(t); if (!w) return '';
  var st = weekStats(w), pct = w.km ? clamp(st.km / w.km, 0, 1) : 0, C = 188.5;
  return widget('km', 'small', '<span class="label">Km setmana</span><div class="row" style="gap:12px"><div style="position:relative;width:68px;height:68px"><svg width="68" height="68" viewBox="0 0 68 68" style="transform:rotate(-90deg)" aria-hidden="true"><circle cx="34" cy="34" r="30" fill="none" stroke="#23262C" stroke-width="7"/>' +
    (pct > 0 ? '<circle class="v" cx="34" cy="34" r="30" fill="none" stroke-width="7" stroke-linecap="round" style="stroke:var(--brand)" stroke-dasharray="0 ' + C + '" data-d="' + (C * pct).toFixed(1) + ' ' + C + '"/>' : '') +
    '</svg><span class="num" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px">' + Math.round(pct * 100) + '%</span></div><div><div class="num" style="font-size:26px;line-height:1">' + fmtNum(r1(st.km)) + '</div><div class="muted xs">de ' + w.km + ' km</div></div></div>', '#entrenar');
}
function wSleep7(t){
  var vals = []; for (var i = 6; i >= 0; i--){ var c = Lget(addDays(t, -i)).checkin; vals.push(c ? c.sleepH : null); }
  var av = avg(vals);
  return widget('son7', 'small', '<span class="label">Son · 7 dies</span><div class="row" style="align-items:flex-end;gap:10px"><div class="minibars" aria-hidden="true">' + vals.map(function(v){ return '<i style="height:' + (v ? clamp(v / 10, 0.08, 1) * 100 : 6) + '%;background:' + (v ? (v >= 7 ? 'var(--sleep)' : 'var(--z2)') : 'var(--border)') + '"></i>'; }).join('') + '<b class="eight"></b></div>' +
    '<div><div class="num" style="font-size:26px;line-height:1">' + (av ? fmtNum(r1(av)) : '–') + '<span class="muted" style="font-size:15px"> h</span></div><div class="muted xs">de mitjana</div></div></div>', '#puntuacio');
}
function wStreak(){
  var n = streakWeeks(), cur = weekOf(today()), st = cur ? weekStats(cur) : { planned: 0, done: 0 };
  return widget('ratxa', 'small', '<span class="label">Constància</span><div class="row" style="gap:10px"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="stroke:var(--strain)"><path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>' +
    '<div><div class="num" style="font-size:26px;line-height:1">' + n + '<span class="muted" style="font-size:15px"> ' + (n === 1 ? 'setmana' : 'setmanes') + '</span></div><div class="muted xs">' + (n ? 'seguides complint el pla' : 'Aquesta setmana: ' + st.done + ' de ' + st.planned) + '</div></div></div>', '#progres');
}
function wTip(){
  var tp = tipToday();
  return widget('consell', 'small', '<span class="label">Consell del dia</span><p class="xs" style="line-height:18px">' + esc(tp.t) + '</p><button type="button" class="link xs" style="min-height:28px" data-act="sources" data-keys="' + tp.src.join(',') + '" data-ev="' + tp.ev + '">Fonts ›</button>');
}
function wTrend(t){
  var vals = []; for (var i = 13; i >= 0; i--) vals.push(recScore(Lget(addDays(t, -i)).checkin));
  var a = avg(vals.slice(0, 7)), b = avg(vals.slice(7)), pts = vals.map(function(v, i){ return v == null ? null : [i / 13 * 100, 40 - v / 100 * 36]; }).filter(Boolean);
  var diff = a != null && b != null ? Math.round(b - a) : null;
  return '<a class="wgt small" data-wid="tendencia" href="#puntuacio"><span class="label">Tendència</span><svg viewBox="0 0 100 44" preserveAspectRatio="none" style="width:100%;height:44px" aria-hidden="true">' + (pts.length > 1 ? '<polyline points="' + pts.map(function(q){ return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" style="stroke:var(--recovery)"/>' : '') + '</svg>' +
    '<span class="xs">' + (diff == null ? '<span class="muted">Falten dades</span>' : (diff >= 0 ? '<span style="color:var(--up)">↑ ' + diff + '</span> respecte a la setmana anterior' : '<span style="color:var(--down)">↓ ' + Math.abs(diff) + '</span> respecte a la setmana anterior')) + '</span></a>';
}
function wNext(t){
  for (var i = 1; i <= 10; i++){ var d = addDays(t, i), s = sessionFor(d); if (s && s.type !== 'rest') return '<a class="wgt small" data-wid="proper" href="#sessio/' + d + '"><span class="label">Pròxim entrenament</span><div class="row" style="gap:8px">' + sIcon(sType(s), 22) + '<span class="xs muted">' + (i === 1 ? 'Demà' : fmtShort(d)) + '</span></div><span style="font-weight:600;font-size:15px;line-height:20px">' + esc(s.title) + '</span><span class="muted xs">' + (s.km ? s.km + ' km · ' : '') + fmtMin(s.min) + '</span></a>'; }
  return '';
}
function shown(id){ return UI.hidden.indexOf(id) < 0; }
function tipToday(){ var d = parseD(today()); var n = Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 864e5); return TIPS[n % TIPS.length]; }
function notifications(){
  var t = today(), p = S.profile, n = [], c = Lget(t).checkin, h = new Date().getHours();
  var rt = hmin(p.reminderTime || '08:00');
  if (!c && (h * 60 + new Date().getMinutes()) >= rt) n.push({ ic: 'rest', t: 'Fes el check-in del matí', d: 'Tens 20 segons? Així ajustem la sessió d’avui.', href: '#checkin' });
  if (summaryReady()) n.push({ ic: 'long', t: 'El teu resum setmanal ja és aquí', d: 'Mira com ha anat la setmana.', href: '#resum' });
  var pr = proposal(); if (pr) n.push({ ic: 'quality', t: 'Proposta del pla', d: pr.t, href: '#avui' });
  var dl = daysBetween(t, p.raceDate); if (dl >= 0 && dl <= 14 && !noRace(p)) n.push({ ic: 'race', t: 'El teu pla de cursa està llest', d: 'Falten ' + dl + ' dies.', href: '#cursa' });
  var ch = challenge(); if (ch.done >= ch.goal) n.push({ ic: 'strength', t: 'Repte del mes aconseguit!', d: ch.t, href: '#progres' });
  if (restricted(p)) n.unshift({ ic: 'rest', t: 'Pendent: vistiplau mèdic', d: 'Fins llavors, el pla no té intensitat alta.', href: '#avui' });
  if (!UI.lastBackup || daysBetween(UI.lastBackup, today()) >= 7) n.push({ ic: 'long', t: 'Fes una còpia de seguretat', d: 'Les dades només són en aquest mòbil. Copia el codi i guarda’l.', href: '#perfil' });
  return n;
}
function proactive(){
  var t = today(), p = S.profile, sl = [];
  for (var i = 0; i < 3; i++){ var c = Lget(addDays(t, -i)).checkin; if (c && c.sleepH != null) sl.push(c.sleepH); }
  if (sl.length === 3 && sl.every(function(x){ return x < 6.5; })) return { t: 'Fa tres nits que dorms menys de 6 h i mitja.', q: 'sleep', a: 'Què diu la ciència del son?' };
  var s = sessionFor(t);
  if (s && s.type === 'long' && s.min >= 75) return { t: 'Avui tens una tirada de ' + fmtMin(s.min) + '.', q: 'dur', a: 'Què menjo durant la tirada?' };
  if (s && s.type === 'quality') return { t: 'Avui hi ha sèries: el que menges abans hi compta.', q: 'pre', a: 'Cal menjar hidrats abans?' };
  var dl = daysBetween(t, p.raceDate); if (dl > 0 && dl <= 10 && !noRace(p)) return { t: 'Falten ' + dl + ' dies per a la cursa.', q: 'taper', a: 'Com descanso abans de la cursa?' };
  return null;
}
function stateLine(c){
  var t = today(), rs = []; for (var i = 1; i <= 7; i++){ var r = recScore(Lget(addDays(t, -i)).checkin); if (r != null) rs.push(r); }
  var r0 = recScore(c), m = avg(rs); if (r0 == null || m == null) return '';
  if (r0 >= m + 10) return 'Millor que la teva mitjana de la setmana. Bona feina.';
  if (r0 <= m - 15) return 'Avui toca escoltar el cos. Demà serà un altre dia.';
  return '';
}
function safetyCards(){
  var p = S.profile, h = H(p), t = today(), out = '';
  if (restricted(p)) out += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Vistiplau mèdic</span><p class="small">Pel que has indicat a la teva salut, et recomanem parlar amb un metge abans de fer intensitat alta. Mentrestant, el pla només té sessions suaus.</p><button type="button" class="btn sm secondary" data-act="clearSheet">Ja tinc el vistiplau</button><button type="button" class="link" data-act="sources" data-keys="parq" data-ev="alta">Per què ›</button></div>';
  if (h.repro === 'embaras') out += '<div class="card accent"><span class="label" style="color:var(--brand)">Mode embaràs</span><p class="small">Activitat moderada, uns 150 minuts per setmana, sense sèries ni curses. Has de poder parlar mentre et mous. Segueix sempre les indicacions de la llevadora.</p><button type="button" class="link" data-act="sources" data-keys="preg" data-ev="alta">Font ›</button></div>';
  if (h.repro === 'postpart' && S.plan.ppWeeks && weekOf(t) && weekOf(t).i < S.plan.ppWeeks) out += '<div class="card accent"><span class="label" style="color:var(--brand)">Postpart</span><p class="small">Ara toca caminar i recuperar el sòl pèlvic. Les guies recomanen tornar a córrer a partir de les 12 setmanes i, si pots, després d’una valoració amb un fisioterapeuta de sòl pèlvic.</p><button type="button" class="link" data-act="sources" data-keys="postpart" data-ev="moderada">Font ›</button></div>';
  if (h.inj && h.injDate){ var wks = h.inj === 1 ? 2 : (h.inj === 2 ? 3 : 4), end = addDays(h.injDate, 7 * wks); if (t < end) out += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Tornada després de la lesió</span><p class="small">Fins al ' + fmtDay(end).toLowerCase() + ', sessions suaus i més curtes' + (h.inj >= 2 ? ', i et recomanem una visita al fisioterapeuta' : '') + '. Si el dolor torna, indica-ho al check-in.</p><button type="button" class="link" data-act="injDone">Ja estic recuperat ›</button></div>'; }
  if (amenorrhea()) out += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Atenció</span><p class="small">Fa més de 3 mesos sense regla. Pot ser un senyal de poca energia disponible (REDs), que afecta els ossos i el rendiment. Consulta un metge o un dietista-nutricionista.</p><button type="button" class="link" data-act="sources" data-keys="reds" data-ev="alta">Font ›</button></div>';
  var w = weekOf(t); if (w && S.plan.rwWeeks && w.i < S.plan.rwWeeks && w.i >= (S.plan.ppWeeks || 0) && !UI.rwSeen) out += '<div class="card accent"><span class="label" style="color:var(--brand)">Córrer-caminar</span><p class="small">Les primeres setmanes alternes córrer i caminar. Cada setmana corres una mica més. És la manera més segura de començar.</p><button type="button" class="link" data-act="rwSeen">Entesos ›</button></div>';
  if (Number(p.age) >= 70 && !UI.simple && !UI.simpleAsk) out += '<div class="card"><span class="label">Mode senzill</span><p class="small">Vols una versió amb menys pantalles i la lletra més gran?</p><div class="grid2"><button type="button" class="btn sm" data-act="simpleOn">Sí</button><button type="button" class="btn sm secondary" data-act="simpleNo">No, gràcies</button></div></div>';
  if ((h.repro === 'peri' || h.repro === 'meno') && !UI.menoSeen) out += '<div class="card"><span class="label">Menopausa</span><p class="small">En aquesta etapa la força és clau per als ossos i els músculs: el pla hi afegeix exercicis d’equilibri. Si les sufocacions o el son t’afecten, indica-ho al check-in i ajustarem.</p><button type="button" class="link" data-act="menoSeen">Entesos ›</button></div>';
  return out;
}
function adaptCard(){
  var t = today(), mon = monday(t);
  if (UI.adaptSeen === mon) return '';
  var last = adaptLog(addDays(mon, -7), addDays(mon, -1)), now = adaptLog(mon, t).filter(function(x){ return !x.d || x.d >= mon; });
  var items = now.concat(last).filter(function(x, i, a){ return a.findIndex(function(y){ return y.t === x.t; }) === i; }).slice(0, 4);
  var w = weekOf(t); if (!w) return '';
  var head = 'Aquesta setmana: ' + w.km + ' km, fase ' + w.phase.toLowerCase() + (w.rec ? ', setmana de descàrrega per assimilar el treball' : '') + '.';
  return '<div class="card adapt"><div class="row" style="justify-content:space-between"><span class="label" style="color:var(--brand)">El teu pla s’ha adaptat</span><button type="button" class="icon-btn sm" data-act="adaptSeen" aria-label="Tancar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="small">' + esc(head) + '</p>' +
    (items.length ? '<ul class="adlist">' + items.map(function(x){ return '<li class="small">' + esc(x.t) + '</li>'; }).join('') + '</ul>' : '<p class="small muted">La setmana passada va anar segons el previst, així que continuem amb el pla.</p>') + '</div>';
}
