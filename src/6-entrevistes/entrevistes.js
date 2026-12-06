/* Kalyos · Mode entrevista: consentiment, tasques, enquesta i resultats. */
function ivSave(){ storeSet(IV_KEY, JSON.stringify(IV)); }
function ivLog(ev){ if (!IV.active) return; ev.t = Date.now() - IV.active.start; IV.active.events.push(ev); if (IV.active.events.length > 3000) IV.active.events.shift(); ivSave(); }
function ivStart(kind){
  IV.active = { id: 'E' + pad(IV.list.length + 1), start: Date.now(), kind: kind, events: [], prevMode: mode(), vote: null };
  ivSave(); chat = [];
  if (kind === 'demo'){ setMode('demo'); S = buildDemo(); save(); go('avui'); }
  else { storeSet(IVUSER_KEY, null); setMode('iv'); go('benvinguda'); }
  toast('Entrevista començada. Quan acabi, toca «Acabar».');
}
function ivFinish(answers){
  var a = IV.active; if (!a){ ivSync(); return; }
  var v = groupVal('nps'); answers.nps = v == null ? null : Number(v);
  a.end = Date.now();
  var screens = {}, acts = {}, lastS = null, lastT = 0;
  a.events.forEach(function(e){ if (e.s){ if (lastS) screens[lastS] = (screens[lastS] || 0) + (e.t - lastT); lastS = e.s.split('/')[0]; lastT = e.t; } else if (e.a) acts[e.a] = (acts[e.a] || 0) + 1; });
  if (lastS) screens[lastS] = (screens[lastS] || 0) + (a.end - a.start - lastT);
  Object.keys(screens).forEach(function(k){ screens[k] = Math.round(screens[k] / 1000); });
  var top = Object.keys(acts).sort(function(m, n){ return acts[n] - acts[m]; }).slice(0, 20).map(function(k){ return [k, acts[k]]; });
  IV.list.push({ id: a.id, date: today(), startedAt: new Date(a.start).toISOString(), durationMin: Math.max(1, Math.round((a.end - a.start) / 60000)), kind: a.kind, answers: answers, vote: a.vote || null, secondsPerScreen: screens, topActions: top, events: a.events, tasks: a.tasks || [] });
  var pm = a.prevMode || 'real';
  delete IV.active; ivSave();
  if (mode() === 'iv') storeSet(IVUSER_KEY, null);
  setMode(pm === 'iv' ? 'real' : pm); chat = [];
  if (pm === 'demo'){ S = buildDemo(); save(); }
  go('gracies'); buzz(30); confetti();
  ivSync();
}
function ivClickLog(e){
  if (!IV.active) return;
  var el = e.target.closest('[data-act],[data-val],a[href]'); if (!el) return;
  var lab;
  if (el.getAttribute('data-act')) lab = el.getAttribute('data-act') + (el.getAttribute('data-v') ? '=' + el.getAttribute('data-v') : '') + (el.getAttribute('data-id') ? '=' + el.getAttribute('data-id') : '') + (el.getAttribute('data-m') ? '=' + el.getAttribute('data-m') : '');
  else if (el.getAttribute('data-val') != null){ var g = el.closest('[data-group]'); lab = 'tria:' + (g ? g.getAttribute('data-group') : '') + '=' + el.getAttribute('data-val'); }
  else lab = 'enllaç:' + el.getAttribute('href');
  ivLog({ a: lab });
}
function qBlock(n, t, b){ return '<div style="display:flex;flex-direction:column;gap:10px"><div class="label">Pregunta ' + n + ' de 5</div><h3 style="font-size:18px;line-height:24px">' + t + '</h3>' + b + '</div>'; }
function vEntrevista(){
  var st = cloudStatus();
  return topbar('Prova amb un corredor', 'perfil') + '<div class="scroll" style="gap:18px">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><div class="label">Mode entrevista</div><h1>Gràcies per ajudar-nos</h1></div>' +
    '<p style="font-size:16px;line-height:24px">Kalyos està en fase de proves. Durant uns minuts faràs servir l’app com vulguis i al final et farem 5 preguntes curtes.</p>' +
    '<div class="card"><span class="label">Què registrem</span><div class="rows">' +
      '<div><span style="flex:1">Quines pantalles visites i quanta estona</span></div><div><span style="flex:1">Quins botons toques</span></div><div><span style="flex:1">Les respostes a les 5 preguntes</span></div></div>' +
      '<p class="muted xs">No guardem el teu nom ni res que t’identifiqui. Si fas servir les teves dades, s’esborren en acabar. Les respostes es guarden de manera anònima al registre d’entrevistes de Kalyos i només les farà servir l’equip per millorar l’app. Pots parar quan vulguis.</p></div>' +
    '<p class="xs" style="color:' + (st[0] === 'ok' ? 'var(--up)' : 'var(--ev-mod)') + '">' + esc(st[1]) + '</p>' +
    '<label class="card" style="flex-direction:row;align-items:center;gap:12px;min-height:56px"><span style="flex:1;font-weight:600">Hi estic d’acord</span><span class="switch"><input type="checkbox" id="iv-ok"><span></span></span></label>' +
    '<button type="button" class="btn" data-act="ivStart" data-v="demo" id="ivA" disabled>Començar amb una corredora de prova</button>' +
    '<button type="button" class="btn secondary" data-act="ivStart" data-v="real" id="ivB" disabled>Començar amb les meves dades</button>' +
    '<p class="hint">Amb la corredora de prova veuràs l’app plena de dades en un segon. Amb les teves dades, faràs el registre i veuràs el teu propi pla.</p></div>';
}
function vEnquesta(){
  if (!IV.active) return topbar('Enquesta', prev) + '<div class="scroll"><p class="muted">No hi ha cap entrevista en curs.</p><a class="btn" href="#' + (S && S.profile ? 'perfil' : 'benvinguda') + '">Tornar</a></div>';
  var a = IV.active, mins = Math.max(1, Math.round((Date.now() - a.start) / 60000));
  return topbar('5 preguntes', S && S.profile ? prev : 'benvinguda') + '<div class="scroll" style="gap:24px">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><div class="label">Ja gairebé hem acabat</div><h1>Què t’ha semblat?</h1><p class="muted small">Has fet servir Kalyos ' + mins + ' min. Respondre et portarà un minut.</p></div>' +
    qBlock(1, 'Què és el que més t’ha agradat?', chipGroup('q1', LIKES, [], true)) +
    qBlock(2, 'Què hi trobes a faltar o què canviaries?', '<label class="field"><textarea id="q2" placeholder="Escriu el que vulguis"></textarea></label>') +
    qBlock(3, 'Faries servir Kalyos per preparar la teva pròxima cursa?', scale('q3', 0, 'Segur que no', 'Segur que sí')) +
    qBlock(4, 'Quant pagaries per la versió Premium?', chipGroup('q4', PAY, '')) +
    qBlock(5, 'Quina funció voldries primer?', chipGroup('q5', AVIAT.map(function(f){ return [f.id, f.t]; }), a.vote || '')) +
    '<div class="card"><span class="label">Recomanaries Kalyos a un amic que corre? (0–10)</span><div class="nps" data-group="nps">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return '<button type="button" class="chip" data-val="' + v + '" aria-pressed="false">' + v + '</button>'; }).join('') + '</div><div class="row xs muted" style="justify-content:space-between"><span>Gens probable</span><span>Molt probable</span></div></div>' +
    '<div class="card"><span class="label">Sobre tu (opcional)</span><div class="small muted">Edat</div>' + chipGroup('qa', ['18–24', '25–29', '30–39', '40–49', '50 o més'], '') +
      '<div class="small muted">Quilòmetres per setmana</div>' + chipGroup('qk', ['Menys de 15', '15–35', 'Més de 35'], '') + '</div>' +
    '<button type="button" class="btn" data-act="ivSubmit">Enviar i acabar</button>' +
    '<button type="button" class="link" style="align-self:center" data-act="ivSkip">Acabar sense respondre</button></div>';
}
function vGracies(){
  var last = IV.list[IV.list.length - 1], notes = '';
  if (last){
    var n = last.notes || {}, st = last.synced && !last.dirty ? ['ok', 'Desat al registre comú d’entrevistes ✓'] : cloudStatus();
    notes = '<p class="xs" style="color:' + (st[0] === 'ok' ? 'var(--up)' : 'var(--ev-mod)') + ';max-width:320px">' + esc(st[1]) + '</p>' +
      '<details class="card ivnotes" style="text-align:left;width:100%;max-width:360px"><summary class="label" style="cursor:pointer;min-height:32px">Notes de l’entrevistador (per a tu)</summary>' +
      NOTE_F.map(function(f){ return '<label class="field">' + f[1] + '<textarea data-note="' + f[0] + '" style="min-height:54px">' + esc(n[f[0]] || '') + '</textarea></label>'; }).join('') +
      '<button type="button" class="btn sm" data-act="ivNotes">Desar les notes</button></details>';
  }
  return '<div class="scroll" style="justify-content:center;align-items:center;text-align:center;gap:18px">' + logo(64) +
    '<h1>Gràcies!</h1><p class="muted" style="font-size:16px;line-height:24px;max-width:300px">Les teves respostes ens ajuden a fer de Kalyos la millor app per a corredors.</p>' +
    (last ? '<p class="muted xs">Entrevista ' + esc(last.id) + ' · ' + last.durationMin + ' min</p>' : '') +
    notes +
    '<a class="btn" href="#' + (S && S.profile ? 'avui' : 'benvinguda') + '" style="max-width:320px">Tornar a l’app</a></div>';
}
function npsOf(list){ var v = list.map(function(x){ return x.answers && x.answers.nps; }).filter(function(x){ return x != null; }); if (!v.length) return null; var pro = v.filter(function(x){ return x >= 9; }).length, det = v.filter(function(x){ return x <= 6; }).length; return Math.round((pro - det) / v.length * 100); }
function ivTaskBar(){
  var a = IV.active; if (!a || !S || !S.profile) return '';
  a.tasks = a.tasks || []; var i = a.tasks.length; if (i >= IV_TASKS.length) return '';
  if (!a.taskStart) a.taskStart = Date.now();
  return '<div class="ivtask" role="status"><span class="xs muted">Tasca ' + (i + 1) + ' de ' + IV_TASKS.length + '</span><b class="small">' + esc(IV_TASKS[i]) + '</b><div class="row" style="gap:8px"><button type="button" class="btn sm" data-act="taskDone">Fet</button><button type="button" class="btn sm secondary" data-act="taskSkip">No ho trobo</button></div></div>';
}
function vResultats(){
  var cloudOn = CLOUD.ready && CLOUD.owner;
  if (cloudOn && !CLOUD.list && !CLOUD.loading) setTimeout(cloudLoad, 0);
  var L0 = cloudOn && CLOUD.list ? CLOUD.list : IV.list, n = L0.length, likes = {}, pay = {}, wu = [], tt = {};
  L0.forEach(function(x){ var a = x.answers || {}; (a.likes || []).forEach(function(k){ likes[k] = (likes[k] || 0) + 1; }); if (a.pay) pay[a.pay] = (pay[a.pay] || 0) + 1; if (a.wouldUse) wu.push(a.wouldUse); (x.tasks || []).forEach(function(tk){ if (tk.ms != null){ (tt[tk.i] = tt[tk.i] || []).push(tk.ms / 1000); } }); });
  var bar = function(obj, lab){ var mx = Math.max.apply(null, Object.keys(obj).map(function(k){ return obj[k]; }).concat([1])); return Object.keys(obj).sort(function(a, b){ return obj[b] - obj[a]; }).map(function(k){ return '<div class="hbar"><span class="small">' + esc(lab ? lab(k) : k) + '</span><i style="width:' + (obj[k] / mx * 100) + '%"></i><b class="num">' + obj[k] + '</b></div>'; }).join(''); };
  var nps = npsOf(L0);
  var head = '<div class="card ' + (cloudOn ? 'accent' : 'warn') + '"><span class="label">' + (cloudOn ? 'Registre comú d’entrevistes' : 'Només les d’aquest mòbil') + '</span><p class="small">' +
    (cloudOn ? (CLOUD.loading ? 'Carregant totes les entrevistes…' : (CLOUD.err ? 'No s’han pogut carregar ara. Mostrem les d’aquest mòbil.' : L0.length + ' entrevistes desades automàticament, de tots els mòbils on has obert Kalyos amb el teu compte.')) : 'Obre Kalyos amb la sessió de Claude iniciada per veure el registre comú.') + '</p>' +
    (cloudOn ? '<button type="button" class="link" data-act="cloudReload">Actualitzar ›</button>' : '') + '</div>';
  var entries = L0.length ? '<h2 style="font-size:20px">Totes les entrevistes</h2>' + L0.slice().reverse().map(function(x, k){ var i = L0.length - 1 - k; return '<details class="card ivdoc"><summary style="cursor:pointer;font-weight:600;min-height:28px">Entrevista ' + (i + 1) + ' · ' + esc(x.date || '') + ' · ' + esc(String(x.durationMin || '?')) + ' min</summary><pre class="report">' + esc(ivText(x, i)) + '</pre></details>'; }).join('') +
    '<div class="grid2"><button type="button" class="btn sm secondary" data-act="ivCopyText">Copiar-ho tot (text)</button><button type="button" class="btn sm secondary" data-act="ivCopyCsv">Copiar com a CSV</button></div>' : '';
  return topbar('Resultats', 'perfil') + '<div class="scroll"><h1>Resultats de les entrevistes</h1>' + head +
    (n ? '<div class="grid2"><div class="card" style="gap:4px"><span class="label">Entrevistes</span><span class="num" style="font-size:40px;line-height:1">' + n + '</span></div><div class="card" style="gap:4px"><span class="label">NPS</span><span class="num" style="font-size:40px;line-height:1;color:' + (nps == null ? 'var(--muted)' : (nps >= 30 ? 'var(--up)' : 'var(--ev-mod)')) + '">' + (nps == null ? '–' : nps) + '</span></div></div>' +
      '<div class="card"><span class="label">La farien servir (1–5)</span><span class="num" style="font-size:34px">' + (wu.length ? fmtNum(r1(avg(wu))) : '–') + '</span></div>' +
      '<div class="card"><span class="label">El que més agrada</span>' + (bar(likes) || '<p class="small muted">Sense dades</p>') + '</div>' +
      '<div class="card"><span class="label">Quant pagarien</span>' + (bar(pay, function(k){ var f = PAY.filter(function(p){ return p[0] === k; })[0]; return f ? f[1] : k; }) || '<p class="small muted">Sense dades</p>') + '</div>' +
      '<div class="card"><span class="label">Temps per tasca</span><div class="rows">' + IV_TASKS.map(function(tk, i){ var a = tt[i]; return '<div><span style="flex:1" class="small">' + esc(tk) + '</span><span class="num">' + (a ? Math.round(avg(a)) + ' s' : '–') + '</span></div>'; }).join('') + '</div></div>' +
      entries
      : '<div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Encara no hi ha entrevistes guardades.</p><a class="btn sm" href="#entrevista" style="max-width:240px">Començar-ne una</a></div>') + '</div>';
}
