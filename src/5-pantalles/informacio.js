/* Kalyos · Pantalla: informacio. */
function vPrivacitat(){
  return topbar('Privadesa i IA', 'perfil') + '<div class="scroll"><h1>Les teves dades</h1>' +
    '<div class="card"><span class="label">Què guardem</span><p class="small">En aquest prototip, tot es guarda només al teu mòbil. A l’app final, les dades de salut (son, dolor, cicle) es xifraran i mai es vendran ni es faran servir per a publicitat.</p></div>' +
    '<div class="card"><span class="label">Què pots fer</span><p class="small">Descarregar-les, copiar-ne una còpia de seguretat, importar-les en un altre mòbil o esborrar-les quan vulguis, des del perfil.</p><button type="button" class="btn sm secondary" data-act="backup">Còpia de seguretat</button></div>' +
    '<div class="card"><span class="label">Com funciona l’assistent</span><p class="small">Les respostes surten d’una biblioteca de textos basats en estudis científics (sobretot de PubMed). L’assistent no s’inventa res: si no té resposta verificada, t’ho diu. Cada resposta mostra el nivell d’evidència i les fonts.</p><p class="small muted">Última revisió: ' + REVIEWED + '.</p></div>' +
    '<div class="card"><span class="label">No és un producte sanitari</span><p class="small">Kalyos no diagnostica ni tracta malalties. Davant de dolor persistent o qualsevol dubte de salut, consulta un professional.</p></div></div>';
}
function reportText(){
  var p = S.profile, t = today(), w = weekOf(t), lines = [], km = 0, n = 0, rpe = [], rec = [], pains = [];
  for (var i = 0; i < 14; i++){ var d = addDays(t, -i), l = Lget(d); if (l.done){ n++; km += Number(l.done.km) || 0; rpe.push(l.done.rpe); } var r = recScore(l.checkin); if (r != null) rec.push(r); if (l.checkin && l.checkin.pain) pains.push(fmtDay(d) + ' (' + (l.checkin.painZone || 'sense zona') + ')'); }
  lines.push('Informe Kalyos · ' + (p.name || 'Corredor/a') + ' · ' + fmtLong(t));
  lines.push('Objectiu: ' + RACE_LABEL[p.race] + ' el ' + fmtLong(p.raceDate) + (w ? ' · setmana ' + (w.i + 1) + ' de ' + S.plan.n + ' (' + w.phase + ')' : ''));
  lines.push('Últims 14 dies: ' + n + ' sessions, ' + fmtNum(r1(km)) + ' km, esforç mitjà ' + (rpe.length ? fmtNum(r1(avg(rpe))) : '–') + '/10.');
  lines.push('Recuperació mitjana: ' + (rec.length ? Math.round(avg(rec)) : '–') + '/100.');
  lines.push('Molèsties: ' + (pains.length ? pains.join(', ') : 'cap') + '.');
  var meals = 0, full = 0; for (var j = 0; j < 7; j++){ var lm = Lget(addDays(t, -j)).meals; if (lm) MEALS.forEach(function(m){ var e = mealEval(lm[m[0]]); if (e){ meals++; if (e[0] === 'Plat complet!') full++; } }); }
  lines.push('Menjar (7 dies): ' + meals + ' àpats registrats, ' + full + ' complets.');
  return lines.join('\n');
}
function vInforme(){ return topbar('Informe', 'progres') + '<div class="scroll"><h1>Informe per al teu entrenador o dietista</h1><div class="card"><pre class="report">' + esc(reportText()) + '</pre></div><button type="button" class="btn" data-act="copyReport">Copiar l’informe</button><p class="muted xs">Envia’l per missatge o correu. No conté dades del cicle.</p></div>'; }
function vQuiSom(){
  return topbar('Qui som', 'perfil') + '<div class="scroll"><h1>Qui hi ha darrere de Kalyos</h1>' +
    [['P', 'Pau Comino', 'Fundador · Nutrició Humana i Dietètica'], ['?', 'Cofundador/a tècnic/a', 'Busquem CTO'], ['?', 'Científic/a de l’esport', 'Busquem soci/a'], ['?', 'Comitè científic', 'Dietistes, fisioterapeutes i metges de l’esport']].map(function(x){ return '<div class="card row" style="flex-direction:row;gap:14px;align-items:center"><span class="avatar" style="--ring:var(--brand)"><span>' + x[0] + '</span></span><div><b>' + esc(x[1]) + '</b><p class="xs muted">' + esc(x[2]) + '</p></div></div>'; }).join('') +
    '<div class="card"><span class="label">La nostra idea</span><p class="small">Una app que uneix entrenament, menjar i descans, amb ciència de veritat i sense obsessions amb el pes ni les calories.</p></div></div>';
}
function vFAQ(){ return topbar('Preguntes freqüents', 'perfil') + '<div class="scroll"><h1>Preguntes freqüents</h1>' + FAQ.map(function(f){ return '<details class="card"><summary style="font-weight:600;cursor:pointer;min-height:28px">' + esc(f[0]) + '</summary><p class="small" style="margin-top:8px">' + esc(f[1]) + '</p></details>'; }).join('') + '</div>'; }
function vAviat(){
  var vote = IV.active ? IV.active.vote : storeGet('kalyos-vote');
  return topbar('Pròximament', prev) + '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><div class="label">Pròximament</div><h1>Què arribarà a Kalyos</h1><p class="muted small">Tria la funció que voldries primer. El teu vot ens ajuda a decidir l’ordre.</p></div>' +
    AVIAT.map(function(f){ var on = vote === f.id; return '<div class="card' + (on ? ' accent' : '') + '"><h3>' + esc(f.t) + '</h3><p class="muted small">' + esc(f.d) + '</p><button type="button" class="btn sm ' + (on ? '' : 'secondary') + '" data-act="vote" data-v="' + f.id + '" aria-pressed="' + on + '">' + (on ? '✓ La vull primer' : 'La vull primer') + '</button></div>'; }).join('') +
  '</div>';
}
