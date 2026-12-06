/* Kalyos · Versió 4.0 · entrevistes, pàgina de Pròximament i accions. */
/* ───────────── Entrevistes: consentiment, enquesta i agraïment ───────────── */
function vEntrevista(){
  return topbar('Prova amb un corredor', 'perfil') + '<div class="scroll" style="gap:18px">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><div class="label">Mode entrevista</div><h1>Gràcies per ajudar-nos</h1></div>' +
    '<p style="font-size:16px;line-height:24px">Kalyos està en fase de proves. Durant uns minuts faràs servir l’app com vulguis i al final et farem 5 preguntes curtes.</p>' +
    '<div class="card"><span class="label">Què registrem</span><div class="rows">' +
      '<div><span style="flex:1">Quines pantalles visites i quanta estona</span></div><div><span style="flex:1">Quins botons toques</span></div><div><span style="flex:1">Les respostes a les 5 preguntes</span></div></div>' +
      '<p class="muted xs">No guardem el teu nom ni res que t’identifiqui. Si fas servir les teves dades, s’esborren en acabar. Les respostes es queden en aquest mòbil i només les farà servir l’equip de Kalyos per millorar l’app. Pots parar quan vulguis.</p></div>' +
    '<label class="card" style="flex-direction:row;align-items:center;gap:12px;min-height:56px"><span style="flex:1;font-weight:600">Hi estic d’acord</span><span class="switch"><input type="checkbox" id="iv-ok"><span></span></span></label>' +
    '<button type="button" class="btn" data-act="ivStart" data-v="demo" id="ivA" disabled>Començar amb una corredora de prova</button>' +
    '<button type="button" class="btn secondary" data-act="ivStart" data-v="real" id="ivB" disabled>Començar amb les meves dades</button>' +
    '<p class="hint">Amb la corredora de prova veuràs l’app plena de dades en un segon. Amb les teves dades, faràs el registre i veuràs el teu propi pla.</p></div>';
}
var LIKES = ['Pla d’entrenament', 'Puntuació del dia', 'Menjar sense números', 'Fonts científiques', 'Assistent', 'Cicle', 'Disseny'];
var PAY = [['0', 'Res, només la gratuïta'], ['5', 'Fins a 5 € al mes'], ['10', 'Entre 5 i 10 € al mes'], ['m', '12,99 € al mes'], ['a', '99 € l’any']];
function qBlock(n, t, b){ return '<div style="display:flex;flex-direction:column;gap:10px"><div class="label">Pregunta ' + n + ' de 5</div><h3 style="font-size:18px;line-height:24px">' + t + '</h3>' + b + '</div>'; }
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
    '<div class="card"><span class="label">Sobre tu (opcional)</span><div class="small muted">Edat</div>' + chipGroup('qa', ['18–21', '22–25', '26–29', 'Altres'], '') +
      '<div class="small muted">Quilòmetres per setmana</div>' + chipGroup('qk', ['Menys de 15', '15–35', 'Més de 35'], '') + '</div>' +
    '<button type="button" class="btn" data-act="ivSubmit">Enviar i acabar</button>' +
    '<button type="button" class="link" style="align-self:center" data-act="ivSkip">Acabar sense respondre</button></div>';
}
function vGracies(){
  var last = IV.list[IV.list.length - 1];
  return '<div class="scroll" style="justify-content:center;align-items:center;text-align:center;gap:18px">' + logo(64) +
    '<h1>Gràcies!</h1><p class="muted" style="font-size:16px;line-height:24px;max-width:300px">Les teves respostes ens ajuden a fer de Kalyos la millor app per a corredors.</p>' +
    (last ? '<p class="muted xs">Entrevista ' + esc(last.id) + ' · ' + last.durationMin + ' min</p>' : '') +
    '<a class="btn" href="#' + (S && S.profile ? 'avui' : 'benvinguda') + '" style="max-width:320px">Tornar a l’app</a></div>';
}
function ivStart(kind){
  IV.active = { id: 'E' + pad(IV.list.length + 1), start: Date.now(), kind: kind, events: [], prevMode: mode(), vote: null };
  ivSave(); chat = [];
  if (kind === 'demo'){ setMode('demo'); S = buildDemo(); save(); go('avui'); }
  else { storeSet(IVUSER_KEY, null); setMode('iv'); go('benvinguda'); }
  toast('Entrevista començada. Quan acabi, toca «Acabar».');
}
function ivFinish(answers){
  var a = IV.active; if (!a) return;
  a.end = Date.now();
  var screens = {}, acts = {}, lastS = null, lastT = 0;
  a.events.forEach(function(e){ if (e.s){ if (lastS) screens[lastS] = (screens[lastS] || 0) + (e.t - lastT); lastS = e.s.split('/')[0]; lastT = e.t; } else if (e.a) acts[e.a] = (acts[e.a] || 0) + 1; });
  if (lastS) screens[lastS] = (screens[lastS] || 0) + (a.end - a.start - lastT);
  Object.keys(screens).forEach(function(k){ screens[k] = Math.round(screens[k] / 1000); });
  var top = Object.keys(acts).sort(function(m, n){ return acts[n] - acts[m]; }).slice(0, 20).map(function(k){ return [k, acts[k]]; });
  IV.list.push({ id: a.id, date: today(), startedAt: new Date(a.start).toISOString(), durationMin: Math.max(1, Math.round((a.end - a.start) / 60000)), kind: a.kind, answers: answers || null, vote: a.vote || null, secondsPerScreen: screens, topActions: top, events: a.events });
  var pm = a.prevMode || 'real';
  delete IV.active; ivSave();
  if (mode() === 'iv') storeSet(IVUSER_KEY, null);
  setMode(pm === 'iv' ? 'real' : pm); chat = [];
  if (pm === 'demo'){ S = buildDemo(); save(); }
  go('gracies'); buzz(30); confetti();
}

/* ───────────── Pantalla: Pròximament ───────────── */
var AVIAT = [
  { id: 'watch', t: 'Connexió amb el rellotge', d: 'Apple Salut, Health Connect i Garmin: sessions automàtiques i recuperació amb la variabilitat cardíaca.' },
  { id: 'adapt', t: 'Un pla que aprèn de tu', d: 'Els ritmes i la càrrega s’ajusten sols amb cada sessió que fas.' },
  { id: 'club', t: 'Comunitat i clubs', d: 'Grups del teu club i reptes de constància, mai de pes ni de calories.' },
  { id: 'dn', t: 'Dietista-nutricionista a l’app', d: 'Consultes amb professionals col·legiats que veuen el teu pla.' },
  { id: 'str', t: 'Força guiada amb vídeos', d: 'Rutines curtes per prevenir lesions, amb la tècnica explicada pas a pas.' },
  { id: 'live', t: 'Cursa en directe al rellotge', d: 'El ritme objectiu i els avisos per als gels, al canell.' }
];
function vAviat(){
  var vote = IV.active ? IV.active.vote : storeGet('kalyos-vote');
  return topbar('Pròximament', prev) + '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><div class="label">Pròximament</div><h1>Què arribarà a Kalyos</h1><p class="muted small">Tria la funció que voldries primer. El teu vot ens ajuda a decidir l’ordre.</p></div>' +
    AVIAT.map(function(f){ var on = vote === f.id; return '<div class="card' + (on ? ' accent' : '') + '"><h3>' + esc(f.t) + '</h3><p class="muted small">' + esc(f.d) + '</p><button type="button" class="btn sm ' + (on ? '' : 'secondary') + '" data-act="vote" data-v="' + f.id + '" aria-pressed="' + on + '">' + (on ? '✓ La vull primer' : 'La vull primer') + '</button></div>'; }).join('') +
  '</div>';
}

/* ───────────── Accions noves de la versió 4 ───────────── */
function ivClickLog(e){
  if (!IV.active) return;
  var el = e.target.closest('[data-act],[data-val],a[href]'); if (!el) return;
  var lab;
  if (el.getAttribute('data-act')) lab = el.getAttribute('data-act') + (el.getAttribute('data-v') ? '=' + el.getAttribute('data-v') : '') + (el.getAttribute('data-id') ? '=' + el.getAttribute('data-id') : '') + (el.getAttribute('data-m') ? '=' + el.getAttribute('data-m') : '');
  else if (el.getAttribute('data-val') != null){ var g = el.closest('[data-group]'); lab = 'tria:' + (g ? g.getAttribute('data-group') : '') + '=' + el.getAttribute('data-val'); }
  else lab = 'enllaç:' + el.getAttribute('href');
  ivLog({ a: lab });
}
function handleV4(act, a){
  switch (act){
    case 'onbNext': { var sl = $('#slides'), i = Math.round(sl.scrollLeft / sl.clientWidth); if (i < 2) sl.scrollTo({ left: (i + 1) * sl.clientWidth, behavior: reduced() ? 'auto' : 'smooth' }); else go('registre'); return true; }
    case 'slide': { var s2 = $('#slides'); s2.scrollTo({ left: Number(a.getAttribute('data-v')) * s2.clientWidth, behavior: reduced() ? 'auto' : 'smooth' }); return true; }
    case 'regBack': if (regStep > 1) setStep(regStep - 1); else go('benvinguda'); return true;
    case 'regNext': {
      var r = readProfile({});
      var errs = r.errors.filter(function(x){ return x.s === regStep; });
      if (errs.length) return showErr(errs), true;
      if (regStep < 4){ buzz(8); setStep(regStep + 1); return true; }
      if (r.errors.length){ setStep(r.errors[0].s); showErr(r.errors.filter(function(x){ return x.s === regStep; })); return true; }
      doCreate(r.p); return true;
    }
    case 'demoStart': startDemo(); return true;
    case 'demoExit': setMode('real'); chat = []; go(S && S.profile ? 'avui' : 'benvinguda'); toast('Has sortit de la demostració.'); return true;
    case 'ivStart': ivStart(a.getAttribute('data-v')); return true;
    case 'ivSubmit': ivFinish({ likes: groupVal('q1') || [], missing: ($('#q2').value || '').trim(), wouldUse: Number(groupVal('q3')) || null, pay: groupVal('q4'), first: groupVal('q5'), age: groupVal('qa'), km: groupVal('qk') }); return true;
    case 'ivSkip': ivFinish(null); return true;
    case 'vote': { var v = a.getAttribute('data-v'); if (IV.active){ IV.active.vote = v; ivSave(); } storeSet('kalyos-vote', v); buzz(10); route(); toast('Gràcies pel vot!'); return true; }
    case 'ivCopy': {
      var txt = JSON.stringify({ app: 'Kalyos 4.0', exportat: today(), entrevistes: IV.list }, null, 1);
      var box = $('#ivDumpBox'), ta = $('#ivDump');
      var show = function(){ if (box && ta){ ta.value = txt; box.classList.remove('hidden'); ta.focus(); ta.select(); } };
      if (navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ toast('Resultats copiats. Enganxa’ls en un correu o una nota.'); }, function(){ show(); toast('Selecciona el text i copia’l.'); }); } else { show(); }
      return true;
    }
    case 'ivClear': if (!confirmIv){ confirmIv = true; route(); setTimeout(function(){ confirmIv = false; }, 5000); return true; } IV.list = []; confirmIv = false; ivSave(); route(); toast('Entrevistes esborrades.'); return true;
  }
  return false;
}
