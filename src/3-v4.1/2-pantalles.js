/* Kalyos · Versió 4.1 (disseny) · noves versions de les pantalles. */
/* ── Pantalla Avui ── */
function hero(c, s, t){
  var C = function(r){ return 2 * Math.PI * r; };
  var track = function(r){ return '<circle cx="90" cy="90" r="' + r + '" fill="none" stroke="#1C1F25" stroke-width="11"/>'; };
  var arc = function(r, v, col){ if (v == null || v <= 0) return ''; var cc = C(r); return '<circle class="v" cx="90" cy="90" r="' + r + '" fill="none" stroke-width="11" stroke-linecap="round" style="stroke:' + col + '" stroke-dasharray="0 ' + cc.toFixed(1) + '" data-d="' + (cc * v / 100).toFixed(1) + ' ' + cc.toFixed(1) + '"/>'; };
  var rd = readiness(c), sl = sleepScore(c), rc = recScore(c), ef = effortScore(t);
  var svg = '<div class="tri"><svg viewBox="0 0 180 180" aria-hidden="true">' + track(78) + track(62) + track(46) + arc(78, rc, 'var(--recovery)') + arc(62, sl, 'var(--sleep)') + arc(46, ef, 'var(--strain)') + '</svg>' +
    '<div class="val"><b' + (rd == null ? '' : ' data-count="' + rd + '" style="color:' + scoreColor(rd) + '"') + '>' + (rd == null ? '?' : rd) + '</b>' + (rd == null ? '' : '<span>de 100</span>') + '</div></div>';
  if (!c){
    return '<a class="hero card tap" href="#checkin">' + svg + '<div style="display:flex;flex-direction:column;gap:6px;align-items:center"><span class="label">Puntuació del dia</span><h2>Com estàs avui?</h2><p class="muted small" style="max-width:300px">Fes el check-in de 20 segons i et direm com encarar la sessió.</p></div><span class="btn sm" style="max-width:240px">Fer el check-in</span></a>';
  }
  var title = rd >= 70 ? 'Llest per a la sessió d’avui' : (rd >= 45 ? 'Dia normal: escolta les sensacions' : 'Avui, millor baixar el ritme');
  if (s && s.type === 'rest') title = rd >= 45 ? 'Dia de descans: aprofita’l' : 'Descans: el cos ho necessita';
  if (s && s.type === 'race') title = rd >= 45 ? 'Dia de cursa: a gaudir-la!' : 'Dia de cursa: surt amb calma';
  return '<a class="hero card tap" href="#checkin">' + svg +
    '<div style="display:flex;flex-direction:column;gap:6px;align-items:center"><span class="label">Puntuació del dia</span><h2>' + esc(title) + '</h2><p class="muted small" style="max-width:320px">' + esc(readyText(c)) + '</p></div></a>';
}
function statBars(c, y, t){
  var rows = [['Recuperació', recScore(c), 'var(--recovery)', y ? recScore(y) : null], ['Son', sleepScore(c), 'var(--sleep)', y ? sleepScore(y) : null], ['Esforç', effortScore(t), 'var(--strain)', null]];
  return '<div class="card sbars">' + rows.map(function(r){
    var tr = r[1] != null && r[3] != null ? r[1] - r[3] : null;
    return '<div class="sbar"><span class="sl">' + r[0] + '</span><span class="track"><i style="width:' + (r[1] || 0) + '%;background:' + r[2] + '"></i></span><span class="num sv">' + (r[1] == null ? '–' : r[1]) + '</span><span class="st2">' + (tr == null || tr === 0 ? '' : (tr > 0 ? '<span style="color:var(--up)">↑' + tr + '</span>' : '<span style="color:var(--down)">↓' + Math.abs(tr) + '</span>')) + '</span></div>';
  }).join('') + '</div>';
}

/* ── Check-in pas a pas amb cares ── */
function faceSvg(i, size){
  var mouth = ['M8 17c2-3 6-3 8 0', 'M8 16.5c2-1.5 6-1.5 8 0', 'M8 16h8', 'M8 15c2 1.5 6 1.5 8 0', 'M7.5 14c2 3.5 7 3.5 9 0'][i - 1];
  var col = ['#D9925A', '#D4A95E', '#9AA0A9', '#6FBFA9', '#4DB6A6'][i - 1];
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="stroke:' + col + '"><circle cx="12" cy="12" r="10"/><circle cx="9" cy="10" r=".6" style="fill:' + col + '"/><circle cx="15" cy="10" r=".6" style="fill:' + col + '"/><path d="' + mouth + '"/></svg>';
}
var CK = [
  { k: 'sleep', q: 'Com has dormit?' },
  { k: 'sleepQ', q: 'Quina qualitat ha tingut el son?', l: ['Molt dolenta', 'Dolenta', 'Normal', 'Bona', 'Molt bona'], inv: false },
  { k: 'fatigue', q: 'Com de cansat et notes?', l: ['Gens', 'Poc', 'Una mica', 'Bastant', 'Molt'], inv: true },
  { k: 'soreness', q: 'Com tens les cames?', l: ['Fresques', 'Bé', 'Una mica carregades', 'Carregades', 'Molt carregades'], inv: true },
  { k: 'mood', q: 'Com està el teu ànim?', l: ['Malament', 'Baix', 'Normal', 'Bé', 'Molt bé'], inv: false },
  { k: 'pain', q: 'Tens dolor o molèsties?' }
];
function hmin(x){ var m = /^(\d{1,2}):(\d{2})/.exec(x || ''); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
function hoursBetween(bed, wake){ var b = hmin(bed), w = hmin(wake); if (b == null || w == null) return null; var m = w - b; if (m <= 0) m += 24 * 60; return Math.round(m / 30) / 2; }

/* ── Entrenar: gràfic de volum per fases, setmana i mes ── */
function volumeChart(plan, sel, ci){
  var mx = Math.max.apply(null, plan.weeks.map(function(w){ return w.km; }).concat([10]));
  return '<div class="vchart" role="group" aria-label="Quilòmetres previstos per setmana">' + plan.weeks.map(function(w){
    return '<button type="button" class="vb' + (w.i === sel ? ' sel' : '') + (w.i === ci ? ' now' : '') + '" data-act="selWeek" data-v="' + w.i + '" aria-label="Setmana ' + (w.i + 1) + ', ' + w.phase + ', ' + w.km + ' km"><i style="height:' + Math.max(6, w.km / mx * 100) + '%;background:' + PHASE_COLOR[w.phase] + '"></i></button>';
  }).join('') + '</div><div class="row xs muted" style="gap:12px;flex-wrap:wrap">' + ['Base', 'Construcció', 'Específic', 'Posada a punt'].map(function(ph){ return '<span class="row" style="gap:6px"><i class="sw" style="background:' + PHASE_COLOR[ph] + '"></i>' + ph + '</span>'; }).join('') + '</div>';
}
function monthCal(off){
  var t = today(), base = parseD(t); base.setDate(1); base.setMonth(base.getMonth() + off);
  var first = isoOf(base), mStart = monday(first), y = base.getFullYear(), mo = base.getMonth();
  var cells = '';
  for (var i = 0; i < 42; i++){
    var d = addDays(mStart, i), dd = parseD(d); if (i >= 35 && dd.getMonth() !== mo) break;
    var s = sessionFor(d), l = Lget(d), inM = dd.getMonth() === mo;
    var col = !s || s.type === 'rest' ? '' : (s.type === 'quality' ? 'var(--brand)' : (s.type === 'long' ? 'var(--z3)' : (s.type === 'race' ? 'var(--cycle)' : 'var(--z2)')));
    var inner = '<span>' + dd.getDate() + '</span>' + (col ? '<i style="background:' + (l.done ? 'var(--up)' : col) + '"></i>' : '');
    cells += col ? '<a class="mc' + (inM ? '' : ' out') + (d === t ? ' on' : '') + '" href="#sessio/' + d + '" aria-label="' + fmtLong(d) + ': ' + esc(s.title) + (l.done ? ', feta' : '') + '">' + inner + '</a>' : '<span class="mc' + (inM ? '' : ' out') + (d === t ? ' on' : '') + '">' + inner + '</span>';
  }
  var MN = ['Gener', 'Febrer', 'Març', 'Abril', 'Maig', 'Juny', 'Juliol', 'Agost', 'Setembre', 'Octubre', 'Novembre', 'Desembre'];
  return '<div class="card"><div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="calMove" data-v="-1" aria-label="Mes anterior">‹</button><h3>' + MN[mo] + ' de ' + y + '</h3><button type="button" class="link" data-act="calMove" data-v="1" aria-label="Mes següent">›</button></div>' +
    '<div class="mgrid">' + DIES.map(function(x){ return '<span class="mh">' + x.charAt(0) + x.charAt(1).toLowerCase() + '</span>'; }).join('') + cells + '</div>' +
    '<div class="row xs muted" style="gap:12px;flex-wrap:wrap"><span class="row" style="gap:6px"><i class="sw" style="background:var(--z2)"></i>Suau</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--brand)"></i>Qualitat</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--z3)"></i>Tirada llarga</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--up)"></i>Feta</span></div></div>';
}
function vEntrenar(){
  var p = S.profile, t = today(), plan = S.plan, P = plan.paces;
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
    '<div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">Pla de ' + (p.race === '21K' ? 'mitja marató' : (p.race === '42K' ? 'marató' : RACE_LABEL[p.race])) + ' · cursa el ' + fmtDay(p.raceDate) + '</span><h1>' + (p.goal ? 'Objectiu ' + esc(fmtTime(P.goal)) : 'Acabar-la bé') + '</h1></div>' +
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
      '<div><span style="flex:1">Ritme de cursa</span><span class="num" style="font-size:19px">' + fmtPace(P.rp) + '</span>' + zoneTag(RP_ZONE[p.race]) + '</div></div>' +
      '<p class="muted xs">' + (P.estimated ? 'Estimats pel teu nivell. Afegeix un temps objectiu al perfil per afinar-los.' : 'Calculats a partir del teu objectiu amb la fórmula de Riegel.') + ' Ritmes en min/km.</p></div>' +
    '<div class="card"><span class="label">Tirada més llarga (últims 30 dies)</span><div class="row" style="align-items:baseline;gap:8px"><span class="num" style="font-size:34px;line-height:1">' + (longest ? fmtNum(r1(longest)) + ' km' : '–') + '</span><span class="muted small">' + (longest ? 'Pròxima tirada: fins a ' + fmtNum(r1(longest * 1.1)) + ' km' : 'Registra sessions per veure-ho') + '</span></div></div>' +
    '<a class="btn secondary sm" href="#checkin">Registrar dolor o molèsties</a></div>';
}

/* ── Detall de la sessió amb gràfic, escala de colors i resum ── */
var RPE_COL = ['', '#2C3F82', '#34509E', '#3F63D9', '#5A7DF0', '#8F9FE0', '#E5C15A', '#E3A85A', '#D9925A', '#DE7656', '#E05A5A'];
function vSessio41(date){
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) date = today();
  var s = sessionFor(date);
  if (!s) return topbar('Sessió', 'entrenar') + '<div class="scroll"><p class="muted">No hi ha cap sessió prevista per a aquest dia.</p></div>';
  var lg = Lget(date), d = lg.done, t = today(), future = date > t;
  var h = topbar(fmtShort(date), prev) + '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">' + fmtLong(date) + (s.min ? ' · ' + fmtMin(s.min) : '') + '</span><h1>' + esc(s.title) + '</h1>' + (s.km ? '<span class="muted">' + s.km + ' km en total</span>' : '') + '</div>';
  if (d){
    var diff = r1((Number(d.km) || 0) - (s.km || 0)), wk = weekOf(date), ws = wk ? weekStats(wk) : null, lng = longestRun(date, 30);
    h += '<div class="card done-card"><div class="row" style="gap:14px"><span class="okring" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div><h2>Sessió feta</h2><span class="muted small">' + (diff === 0 ? 'Exactament el que tocava' : (diff > 0 ? fmtNum(diff) + ' km més del previst' : fmtNum(Math.abs(diff)) + ' km menys del previst')) + '</span></div></div>' +
      '<div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
        '<div><div class="num" style="font-size:30px">' + fmtNum(d.km) + '</div><div class="muted xs">km</div></div><div><div class="num" style="font-size:30px">' + d.min + '</div><div class="muted xs">minuts</div></div><div><div class="num" style="font-size:30px;color:' + RPE_COL[d.rpe] + '">' + d.rpe + '</div><div class="muted xs">esforç</div></div></div>' +
      (Number(d.km) >= lng && Number(d.km) >= 8 ? '<span class="badge" style="background:#1A2340">Tirada més llarga dels últims 30 dies</span>' : '') +
      (ws ? '<div style="display:flex;flex-direction:column;gap:6px"><div class="row xs muted" style="justify-content:space-between"><span>Aquesta setmana</span><span>' + ws.done + ' de ' + ws.planned + ' sessions</span></div><div class="progress"><i style="width:' + (ws.planned ? ws.done / ws.planned * 100 : 0) + '%;background:var(--up)"></i></div></div>' : '') +
      (d.note ? '<p class="small muted">«' + esc(d.note) + '»</p>' : '') +
      '<p class="muted xs">Càrrega de la sessió: ' + (d.min * d.rpe) + ' unitats (minuts × esforç).</p>' +
      '<button type="button" class="link" data-act="undoDone" data-date="' + date + '">Editar el registre</button></div>';
  }
  if (s.blocks.length) h += '<div class="card"><span class="label">Intensitat</span>' + intensityChart(s, 72) + blocksHtml(s) + '</div>';
  if (s.note) h += '<div class="card warn"><p class="small">' + esc(s.note) + '</p></div>';
  if (s.strength) h += '<div class="card"><span class="label">+ Força i mobilitat · 20 min</span><div class="rows">' + STRENGTH.map(function(x){ return '<div><span style="flex:1;font-size:15px">' + x[0] + '</span><span class="num muted" style="font-size:17px">' + x[1] + '</span></div>'; }).join('') + '</div><button type="button" class="link" data-act="sources" data-keys="strength" data-ev="alta">Per què força i no estiraments ›</button></div>';
  h += whyBox(esc(s.why), s.src, s.ev);
  if (s.type !== 'rest' && !d){
    if (future) h += '<p class="muted small" style="text-align:center">Podràs registrar aquesta sessió el ' + fmtDay(date) + '.</p>';
    else {
      var rpe = { easy: 3, long: 4, quality: 7, race: 8 }[s.type] || 5;
      h += '<div class="card" id="logForm"><span class="label">Registrar la sessió</span>' +
        '<div class="row"><label class="field">Km fets<input type="number" id="l-km" class="num-in" inputmode="decimal" step="0.1" min="0" max="60" value="' + (s.km || '') + '"></label><label class="field">Minuts<input type="number" id="l-min" class="num-in" inputmode="numeric" min="1" max="400" value="' + Math.round(s.min) + '"></label></div>' +
        '<div style="display:flex;flex-direction:column;gap:8px"><span class="small muted">Esforç percebut: <b id="rpeOut" style="color:var(--text)">' + rpe + ' · ' + RPE_LABEL[rpe] + '</b></span><input type="hidden" id="l-rpe" value="' + rpe + '">' +
        '<div class="rpe" role="radiogroup" aria-label="Esforç percebut de 1 a 10">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return '<button type="button" role="radio" aria-checked="' + (v === rpe) + '" data-act="rpe" data-v="' + v + '" style="background:' + RPE_COL[v] + '">' + v + '</button>'; }).join('') + '</div>' +
        '<div class="row xs muted" style="justify-content:space-between"><span>Molt suau</span><span>Màxim</span></div></div>' +
        '<label class="field">Notes (opcional)<textarea id="l-note" placeholder="Com t’has trobat?"></textarea></label>' +
        '<button type="button" class="btn" data-act="saveDone" data-date="' + date + '">Desar com a feta</button>' +
        '<div class="grid2"><button type="button" class="btn sm secondary" data-act="skip" data-date="' + date + '">No l’he pogut fer</button>' +
        (date === t ? '<button type="button" class="btn sm secondary" data-act="adjustSheet">Ajustar la sessió</button>' : '<span></span>') + '</div></div>';
    }
  }
  return h + '</div>';
}

/* ── Menjar: plat proporcional i línia del temps ── */

/* ── Progrés: gràfic combinat, calendaris i fites ── */
function medalSvg(ok){ return '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><path d="M14 4l6 12M30 4l-6 12" stroke-width="4" stroke-linecap="round" style="stroke:' + (ok ? 'var(--brand)' : 'var(--border-strong)') + '"/><circle cx="22" cy="27" r="12" style="fill:' + (ok ? 'var(--carbs)' : 'var(--raised)') + ';stroke:' + (ok ? '#C9A85E' : 'var(--border-strong)') + '" stroke-width="2"/>' + (ok ? '<path d="M17 27.5l3.5 3.5 6.5-7" fill="none" stroke="#5A4A2A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M19 26v-2a3 3 0 0 1 6 0v2M18 26h8v6h-8z" fill="none" stroke="#5A5F67" stroke-width="1.8" stroke-linejoin="round"/>') + '</svg>'; }
function heatColor(v){ if (v == null) return 'var(--raised)'; return v >= 75 ? 'var(--recovery)' : (v >= 60 ? 'color-mix(in srgb, var(--recovery) 65%, #15171B)' : (v >= 45 ? 'var(--brand)' : 'var(--strain)')); }
function vProgres(){
  var t = today(), N = prange === '7' ? 7 : (prange === '30' ? 30 : Math.max(7, daysBetween(S.plan.from, t) + 1));
  var sumN = function(fn, from, n){ var a = []; for (var i = 0; i < n; i++) a.push(fn(addDays(from, -i))); return a; };
  var kmF = function(d){ var l = Lget(d).done; return l ? Number(l.km) || 0 : 0; };
  var recF = function(d){ return recScore(Lget(d).checkin); };
  var slF = function(d){ var c = Lget(d).checkin; return c ? c.sleepH : null; };
  var kmNow = sumN(kmF, t, N).reduce(function(a, b){ return a + b; }, 0), kmPrev = prange === 'pla' ? null : sumN(kmF, addDays(t, -N), N).reduce(function(a, b){ return a + b; }, 0);
  var recNow = avg(sumN(recF, t, N)), recPrev = prange === 'pla' ? null : avg(sumN(recF, addDays(t, -N), N));
  var slNow = avg(sumN(slF, t, N)), slPrev = prange === 'pla' ? null : avg(sumN(slF, addDays(t, -N), N));
  var weeks = [], m0 = monday(t), nW = prange === 'pla' ? Math.min(30, Math.max(1, (weekOf(t) ? weekOf(t).i + 1 : 1))) : 8;
  for (var i = nW - 1; i >= 0; i--){ var mon = addDays(m0, -7 * i), k = 0, rr = []; for (var d = 0; d < 7; d++){ k += kmF(addDays(mon, d)); rr.push(recF(addDays(mon, d))); } weeks.push({ mon: mon, km: k, rec: avg(rr) }); }
  var mx = Math.max.apply(null, weeks.map(function(x){ return x.km; }).concat([10]));
  var hasData = weeks.some(function(x){ return x.km > 0; }) || recNow != null;
  function delta(a, b, unit, dec){ if (a == null || b == null) return '<span class="muted">–</span>'; var x = dec ? r1(a - b) : Math.round(a - b); return '<span style="color:' + (x === 0 ? 'var(--muted)' : (x > 0 ? 'var(--up)' : 'var(--down)')) + '">' + (x >= 0 ? '↑ ' : '↓ ') + fmtNum(Math.abs(x)) + unit + '</span>'; }
  var W = 340, H = 150, bw = W / weeks.length;
  var bars = weeks.map(function(x, i){ var bh = x.km / mx * (H - 20); return '<rect class="cbar" x="' + (i * bw + bw * 0.18).toFixed(1) + '" y="' + (H - bh).toFixed(1) + '" width="' + (bw * 0.64).toFixed(1) + '" height="' + Math.max(1.5, bh).toFixed(1) + '" rx="3" style="fill:' + (i === weeks.length - 1 ? 'var(--brand)' : 'var(--z2)') + '"/>'; }).join('');
  var pts = weeks.map(function(x, i){ return x.rec == null ? null : [(i * bw + bw / 2).toFixed(1), (H - x.rec / 100 * (H - 20)).toFixed(1)]; }).filter(Boolean);
  var line = pts.length > 1 ? '<polyline points="' + pts.map(function(q){ return q.join(','); }).join(' ') + '" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" style="stroke:var(--recovery)"/>' + pts.map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.5" style="fill:var(--recovery)"/>'; }).join('') : '';
  var hits = weeks.map(function(x, i){ return '<button type="button" class="hit" style="left:' + (i / weeks.length * 100) + '%;width:' + (100 / weeks.length) + '%" data-act="tip" data-v="Setmana del ' + fmtDay(x.mon) + ': ' + fmtNum(r1(x.km)) + ' km' + (x.rec != null ? ' · recuperació ' + Math.round(x.rec) : '') + '" aria-label="Setmana del ' + fmtDay(x.mon) + ': ' + fmtNum(r1(x.km)) + ' km"></button>'; }).join('');
  var heat = '', hm = addDays(m0, -49);
  for (var hw = 0; hw < 8; hw++) for (var hd = 0; hd < 7; hd++){ var dd = addDays(hm, hw * 7 + hd), rv = dd > t ? null : recF(dd); heat += '<button type="button" class="hc" style="background:' + (dd > t ? 'transparent' : heatColor(rv)) + '" data-act="tip" data-v="' + fmtLong(dd) + (rv != null ? ': recuperació ' + rv : ': sense check-in') + '" aria-label="' + fmtLong(dd) + '"' + (dd > t ? ' disabled' : '') + '></button>'; }
  var year = '', ys = addDays(m0, -51 * 7);
  for (var yw = 0; yw < 52; yw++) for (var yd = 0; yd < 7; yd++){ var dy = addDays(ys, yw * 7 + yd), kv = dy > t ? -1 : kmF(dy); year += '<i style="background:' + (kv < 0 ? 'transparent' : (kv === 0 ? 'var(--raised)' : (kv < 6 ? 'var(--z2)' : (kv < 12 ? 'var(--z3)' : 'var(--brand)')))) + '"></i>'; }
  var load7 = 0, load28 = 0; for (var j = 0; j < 28; j++){ var x2 = srpe(addDays(t, -j)); if (j < 7) load7 += x2; load28 += x2; }
  var ratio = load28 ? load7 / (load28 / 4) : null;
  var med = medalsList();
  var h = '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">Cap ' + (S.profile.race === '21K' || S.profile.race === '42K' ? 'a la ' : 'al ') + raceInline(S.profile.race) + ' del ' + fmtDay(S.profile.raceDate) + '</span><h1>Progrés</h1></div>';
  if (!hasData) h += '<div class="card" style="align-items:center;text-align:center">' + emptyArt('chart') + '<h3>Encara no hi ha dades</h3><p class="small muted">Fes el check-in del matí i registra les sessions: aquí veuràs com evolucionen els quilòmetres, la recuperació i el son.</p><a class="btn sm" href="#checkin" style="max-width:260px">Fer el check-in</a></div>';
  h += '<div class="seg" role="group" aria-label="Període"><button type="button" data-act="prange" data-v="7" aria-pressed="' + (prange === '7') + '">7 dies</button><button type="button" data-act="prange" data-v="30" aria-pressed="' + (prange === '30') + '">30 dies</button><button type="button" data-act="prange" data-v="pla" aria-pressed="' + (prange === 'pla') + '">Tot el pla</button></div>' +
    '<div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
      '<div class="card" style="gap:4px;padding:14px"><span class="label">Km</span><span class="num" style="font-size:28px;line-height:1">' + Math.round(kmNow) + '</span><span class="num xs">' + delta(kmNow, kmPrev, '', false) + '</span></div>' +
      '<div class="card" style="gap:4px;padding:14px"><span class="label">Recuperació</span><span class="num" style="font-size:28px;line-height:1;color:var(--recovery)">' + (recNow == null ? '–' : Math.round(recNow)) + '</span><span class="num xs">' + delta(recNow, recPrev, '', false) + '</span></div>' +
      '<div class="card" style="gap:4px;padding:14px"><span class="label">Son</span><span class="num" style="font-size:28px;line-height:1;color:var(--sleep)">' + (slNow == null ? '–' : fmtNum(r1(slNow))) + '</span><span class="num xs">' + delta(slNow, slPrev, ' h', true) + '</span></div>' +
    '</div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Km i recuperació per setmana</span></div>' +
      '<div class="row xs muted" style="gap:14px"><span class="row" style="gap:6px"><i class="sw" style="background:var(--z2)"></i>Km</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--recovery);height:3px"></i>Recuperació</span></div>' +
      '<div class="cchart"><svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + bars + line + '</svg>' + hits + '</div>' +
      '<p class="xs tipline" id="tipline">' + (tipText || 'Toca una setmana per veure’n el detall.') + '</p></div>' +
    '<div class="card"><span class="label">Recuperació de cada dia · 8 setmanes</span><div class="heat">' + heat + '</div>' +
      '<div class="row xs muted" style="gap:12px;flex-wrap:wrap"><span class="row" style="gap:6px"><i class="sw" style="background:var(--recovery)"></i>Alta</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--brand)"></i>Mitjana</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--strain)"></i>Baixa</span></div></div>' +
    '<div class="card"><span class="label">El teu any corrent</span><div class="year" role="img" aria-label="Dies amb entrenament de les últimes 52 setmanes">' + year + '</div><div class="row xs muted" style="justify-content:space-between"><span>Fa un any</span><span>Avui</span></div></div>' +
    '<div class="card"><span class="label">Càrrega dels últims 7 dies</span>' +
      (ratio == null ? '<p class="muted small">Registra sessions amb l’esforç percebut per veure-la.</p>' :
      '<div class="row" style="align-items:baseline;gap:8px"><span class="num" style="font-size:34px;line-height:1;white-space:nowrap">' + (ratio >= 1 ? '+' : '') + Math.round((ratio - 1) * 100) + ' %</span><span class="muted small">respecte a la mitjana de 4 setmanes</span></div>' +
      '<div class="meter" role="img" aria-label="Càrrega relativa"><i style="left:30%;width:35%;background:var(--z2)"></i><i style="left:' + clamp(ratio / 2 * 100, 1, 98) + '%;width:4px;top:-4px;bottom:-4px;background:var(--text)"></i></div>' +
      '<p class="muted xs">' + (ratio > 1.3 ? 'Has augmentat força la càrrega. Vigila les molèsties i dorm bé aquests dies.' : (ratio < 0.6 ? 'Setmana suau. Si és una descàrrega, perfecte.' : 'Càrrega estable respecte a les últimes setmanes.')) + ' És una guia orientativa: la ciència no ha trobat un llindar exacte de risc.</p>') + '</div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Fites</span><span class="muted xs">' + med.filter(function(x){ return x.ok; }).length + ' de ' + med.length + '</span></div><div class="medals">' + med.map(function(x){ return '<div class="medal' + (x.ok ? ' ok' : '') + '">' + medalSvg(x.ok) + '<span class="xs" style="font-weight:600">' + x.t + '</span><span class="xs muted">' + (x.ok ? 'Aconseguida' : x.d) + '</span></div>'; }).join('') + '</div></div>' +
    '<button type="button" class="btn secondary" data-act="share">Compartir el progrés</button></div>';
  return h;
}

/* ── Assistent: temes a l'inici, logotip i esquelet mentre pensa ── */
var TOPICS = [['Entrenament', ['z2', 'prog', 'taper', 'inj']], ['Menjar', ['pre', 'post', 'prot', 'dur', 'caf']], ['Descans', ['sleep']], ['Cicle', ['cyc']]];
function askKB(q, id){ chat.push({ q: q, id: id, pending: true }); route(); var c = chat[chat.length - 1]; setTimeout(function(){ c.pending = false; if (lastName === 'ia') route(); }, reduced() ? 0 : 700); }

/* ── Cicle: roda ── */
function vCicle(){
  var p = S.profile, t = today();
  if (!p.cycle) return topbar('Cicle', 'avui') + '<div class="scroll"><p class="muted">Activa l’opció del cicle al perfil per fer-ne el seguiment.</p><a class="btn" href="#perfil">Anar al perfil</a></div>';
  var ci = cycleInfo(t), len = cycleLength(), cx = 110, cy = 110, R = 90, segs = '';
  for (var d = 1; d <= len; d++){
    var a0 = (d - 1) / len * 2 * Math.PI, a1 = d / len * 2 * Math.PI - 0.035;
    var x0 = cx + R * Math.sin(a0), y0 = cy - R * Math.cos(a0), x1 = cx + R * Math.sin(a1), y1 = cy - R * Math.cos(a1);
    var ov = len - 14, col = d <= 5 ? 'var(--cycle)' : (Math.abs(d - ov) <= 1 ? '#6E5A8A' : '#23262C');
    segs += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke-width="' + (ci && d === ci.day ? 22 : 14) + '" style="stroke:' + col + (ci && d === ci.day ? ';filter:brightness(1.3)' : '') + '"/>';
  }
  var mk = '';
  if (ci && ci.day <= len){ var am = (ci.day - 0.5) / len * 2 * Math.PI; mk = '<circle cx="' + (cx + (R + 22) * Math.sin(am)).toFixed(1) + '" cy="' + (cy - (R + 22) * Math.cos(am)).toFixed(1) + '" r="5" style="fill:var(--text)"/>'; }
  var hist = (p.periods || []).slice().sort().reverse().slice(0, 6);
  return topbar('Cicle', 'avui') + '<div class="scroll">' +
    '<div class="card" style="align-items:center"><svg width="240" height="240" viewBox="-10 -10 240 240" role="img" aria-label="' + (ci ? 'Dia ' + ci.day + ' de ' + len + ', ' + ci.phase : 'Cicle') + '">' + segs + mk +
      '<text x="110" y="104" text-anchor="middle" style="fill:var(--cycle);font:600 15px Inter,sans-serif">' + (ci ? 'Dia' : '') + '</text><text x="110" y="140" text-anchor="middle" style="fill:var(--text);font:600 44px \'Barlow Condensed\',Inter,sans-serif">' + (ci ? ci.day : '–') + '</text></svg>' +
      '<h2>' + (ci ? esc(ci.phase) : 'Sense dades') + '</h2><div class="row xs muted" style="gap:12px"><span class="row" style="gap:6px"><i class="sw" style="background:var(--cycle)"></i>Regla prevista</span><span class="row" style="gap:6px"><i class="sw" style="background:#6E5A8A"></i>Ovulació aprox.</span></div></div>' +
    '<button type="button" class="btn" data-act="period">Avui m’ha vingut la regla</button>' +
    '<div class="card"><span class="label">Com et trobes avui?</span>' + chipGroup('sym', ['Bé', 'Cansament', 'Dolor', 'Mal son', 'Rampes'], Lget(t).symptoms || [], true) + '<p class="muted xs">Si marques cansament o dolor, et proposarem rebaixar la sessió d’avui.</p></div>' +
    whyBox('De mitjana, el rendiment només baixa una mica (un efecte trivial) a l’inici de la fase fol·licular, i la variació entre dones és molt gran. Per això Kalyos no canvia el pla segons la fase, sinó segons com et trobes cada dia.', ['cycle'], 'moderada') +
    (hist.length ? '<div class="card"><span class="label">Últimes regles registrades</span><div class="rows">' + hist.map(function(x){ return '<div><span style="flex:1">' + fmtLong(x) + '</span></div>'; }).join('') + '</div></div>' : '') +
    '<p class="hint">Si el cicle s’allarga molt o desapareix, pot ser un senyal de poca energia disponible (RED-S). En aquest cas, parla amb un professional sanitari.</p></div>';
}

/* ── Perfil: targetes de resum i edició en full inferior ── */
function vPerfil(){
  var p = S.profile, demo = mode() === 'demo', n = IV.list.length, last = IV.list[n - 1], P = S.plan.paces;
  var cardSec = function(nn, title, lines){ return '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">' + title + '</span><button type="button" class="link" style="min-height:32px" data-act="editSec" data-v="' + nn + '">Editar ›</button></div>' + lines + '</div>'; };
  var ivBox = IV.active ? '<a class="btn sm" href="#enquesta">Acabar l’entrevista en curs</a>'
    : '<a class="btn sm" href="#entrevista">Començar una entrevista</a><div class="card" style="gap:8px"><span style="font-weight:600">' + (n === 1 ? '1 entrevista guardada' : n + ' entrevistes guardades') + '</span><span class="muted xs">' + (n ? 'Última: ' + fmtDay(last.date) + ' · ' + last.durationMin + ' min' : 'Encara no n’has fet cap. Les respostes es guarden en aquest mòbil.') + '</span>' +
      (n ? '<div class="grid2"><button type="button" class="btn sm secondary" data-act="ivCopy">Copiar resultats</button><button type="button" class="btn sm danger" data-act="ivClear">' + (confirmIv ? 'Toca per confirmar' : 'Esborrar') + '</button></div><label class="field hidden" id="ivDumpBox">Selecciona-ho tot i copia-ho<textarea id="ivDump" readonly style="min-height:120px;font-size:12px"></textarea></label>' : '') + '</div>';
  var sw = function(id, on){ return '<span class="switch"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span></span></span>'; };
  return '<div class="scroll">' +
    '<div class="row" style="gap:14px"><span class="avatar big" style="--ring:var(--brand)"><span>' + esc((p.name || 'K').charAt(0).toUpperCase()) + '</span></span><div><span class="muted small">Perfil</span><h1 style="font-size:28px;line-height:34px">' + esc(p.name || 'El teu perfil') + '</h1></div></div>' +
    (demo ? '<div class="card accent"><span class="label" style="color:var(--brand)">Demostració</span><p class="small">Estàs veient les dades d’una corredora fictícia. El que canviïs aquí no afecta les teves dades.</p><button type="button" class="btn sm" data-act="demoExit">Sortir de la demostració</button></div>' : '') +
    cardSec(1, 'La cursa', '<span style="font-weight:600;font-size:17px">' + RACE_LABEL[p.race] + ' · ' + fmtDay(p.raceDate) + '</span><span class="muted small">' + (p.goal ? 'Objectiu ' + esc(fmtTime(P.goal)) : 'Sense temps objectiu') + ' · ' + S.plan.n + ' setmanes de pla</span>') +
    cardSec(2, 'Com corres', '<span style="font-weight:600;font-size:17px">' + LEVEL_LABEL[p.level] + '</span><span class="muted small">' + (p.baseKm != null ? p.baseKm + ' km per setmana · ' : '') + (p.weight ? fmtNum(p.weight) + ' kg' : '') + '</span>') +
    cardSec(3, 'Entrenaments', '<span style="font-weight:600;font-size:17px">' + p.days + ' dies per setmana</span><span class="muted small">Tirada llarga el ' + DIES_LL[p.longDay] + '</span>') +
    cardSec(4, 'Més detalls', '<span class="muted small">Cicle: ' + (p.cycle ? 'activat' : 'desactivat') + ' · Al·lèrgies: ' + ((p.allergies || []).length ? esc(p.allergies.join(', ').toLowerCase()) : 'cap') + '</span>') +
    '<div class="card"><span class="label">Aparença i accessibilitat</span>' +
      '<div class="row"><span style="flex:1;font-weight:600">Mida del text</span><div class="seg" style="width:170px"><button type="button" data-act="textSize" data-v="normal" aria-pressed="' + (UI.text !== 'gran') + '">Normal</button><button type="button" data-act="textSize" data-v="gran" aria-pressed="' + (UI.text === 'gran') + '">Gran</button></div></div>' +
      '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Colors per a daltonisme<span class="muted" style="display:block;font-size:13px;font-weight:400">Canvia verds i vermells per blaus i taronges</span></span>' + sw('ui-cb', UI.cb) + '</label>' +
      '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Amagar els números de menjar<span class="muted" style="display:block;font-size:13px;font-weight:400">Només orientacions, sense grams</span></span>' + sw('ui-nn', p.noNumbers) + '</label>' +
      '<button type="button" class="link" data-act="widgets">Widgets de la pantalla Avui ›</button></div>' +
    '<div style="display:flex;flex-direction:column;gap:10px"><span class="label">Entrevistes amb corredors</span>' + ivBox + '</div>' +
    '<a class="card tap" href="#aviat"><span class="label">Pròximament</span><span style="font-weight:600">Què arribarà a Kalyos</span></a>' +
    '<div style="display:flex;flex-direction:column;gap:10px"><span class="label">Les teves dades</span>' +
      (demo ? '' : '<button type="button" class="btn secondary sm" data-act="export">Descarregar les meves dades</button><button type="button" class="btn secondary sm" data-act="demoStart">Veure la demostració</button>') +
      '<button type="button" class="btn danger sm" data-act="wipe">' + (demo ? 'Sortir de la demostració' : (confirmDel ? 'Toca un altre cop per esborrar-ho tot' : 'Esborrar totes les dades')) + '</button>' +
      '<p class="hint">Totes les dades es guarden només en aquest mòbil. No s’envien enlloc.</p></div>' +
    '<div class="card"><span class="label">Sobre Kalyos</span><p class="small muted">Versió web de prova 4.1. Kalyos és una app de benestar, no un producte sanitari: no diagnostica ni tracta cap malaltia. Si tens dolor persistent, una lesió o una condició de salut, consulta un professional sanitari.</p></div></div>';
}

/* ── Benvinguda amb il·lustracions animades ── */
function artScore(){
  return '<svg viewBox="0 0 280 210" width="100%" height="100%" aria-hidden="true"><g class="spin-slow">' +
    '<circle cx="140" cy="105" r="80" fill="none" stroke="#1C1F25" stroke-width="12"/><circle cx="140" cy="105" r="62" fill="none" stroke="#1C1F25" stroke-width="12"/><circle cx="140" cy="105" r="44" fill="none" stroke="#1C1F25" stroke-width="12"/>' +
    '<circle class="draw d1" cx="140" cy="105" r="80" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="390 503" transform="rotate(-90 140 105)" style="stroke:var(--recovery)"/>' +
    '<circle class="draw d2" cx="140" cy="105" r="62" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="300 390" transform="rotate(-90 140 105)" style="stroke:var(--sleep)"/>' +
    '<circle class="draw d3" cx="140" cy="105" r="44" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="150 277" transform="rotate(-90 140 105)" style="stroke:var(--strain)"/></g>' +
    '<text x="140" y="119" text-anchor="middle" font-family="Barlow Condensed,Inter,sans-serif" font-weight="600" font-size="42" style="fill:var(--recovery)">78</text></svg>';
}
