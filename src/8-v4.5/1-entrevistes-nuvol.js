/* Kalyos · Versió 4.5 · entrevistes desades al núvol i document de resultats. */
/* ═════════════ v4.5 · Entrevistes desades al núvol ═════════════ */
var CLOUD = { db: null, user: null, uid: null, owner: false, ready: false, list: null, loading: false, err: null, tried: false };
function cloudInit(){
  if (!window.claude || typeof claude.use !== 'function') { CLOUD.tried = true; return; }
  Promise.all([claude.use('db'), claude.use('user')]).then(function(r){
    CLOUD.db = r[0]; CLOUD.user = r[1];
    if (!CLOUD.db || !CLOUD.user){ CLOUD.tried = true; return; }
    return Promise.all([CLOUD.user.id(), CLOUD.user.isOwner(), CLOUD.user.canEdit()]).then(function(x){
      CLOUD.uid = x[0]; CLOUD.owner = !!(x[1] || x[2]); CLOUD.ready = !!CLOUD.uid; CLOUD.tried = true;
      ivSync();
      if (lastName === 'resultats' || lastName === 'gracies' || lastName === 'perfil') route();
    });
  }).catch(function(){ CLOUD.tried = true; });
}
function cloudId(x){ return (String(x.id || 'E') + '-' + (x.startedAt ? new Date(x.startedAt).getTime() : Date.now())).replace(/[^A-Za-z0-9_-]/g, ''); }
function ivRecord(x){
  return { id: x.id, date: x.date, startedAt: x.startedAt, durationMin: x.durationMin, kind: x.kind, answers: x.answers || null, vote: x.vote || null,
    secondsPerScreen: x.secondsPerScreen || {}, topActions: x.topActions || [], tasks: x.tasks || [], notes: x.notes || null, lang: UI.lang || 'ca', version: '4.5', savedAt: new Date().toISOString() };
}
var ivSyncing = false;
function ivSync(){
  if (!CLOUD.ready || ivSyncing) return;
  var todo = IV.list.filter(function(x){ return !x.synced || x.dirty; }); if (!todo.length) return;
  ivSyncing = true;
  var base = CLOUD.db.doc('entrevistes/' + CLOUD.uid);
  (async function(){
    try {
      await base.set({ updatedAt: new Date().toISOString(), total: IV.list.length });
      for (var i = 0; i < todo.length; i++){ var x = todo[i]; await base.collection('items').doc(cloudId(x)).set(ivRecord(x)); x.synced = true; x.dirty = false; ivSave(); }
      CLOUD.err = null; CLOUD.list = null;
    } catch (e) { CLOUD.err = (e && e.code) || 'error'; }
    ivSyncing = false;
    if (lastName === 'gracies' || lastName === 'resultats') route();
  })();
}
function cloudLoad(){
  if (!CLOUD.ready || !CLOUD.owner || CLOUD.loading) return;
  CLOUD.loading = true;
  var timer = setTimeout(function(){ if (CLOUD.loading){ CLOUD.loading = false; CLOUD.err = 'timeout'; if (lastName === 'resultats') route(); } }, 10000);
  (async function(){
    try {
      var users = await CLOUD.db.collection('entrevistes').get(), all = [];
      for (var i = 0; i < users.docs.length; i++){
        var items = await CLOUD.db.collection('entrevistes/' + users.docs[i].id + '/items').get();
        items.docs.forEach(function(d){ var v = d.data(); if (v) all.push(Object.assign({ _who: users.docs[i].id === CLOUD.uid ? 'tu' : 'altre' }, v)); });
      }
      all.sort(function(a, b){ return String(a.startedAt).localeCompare(String(b.startedAt)); });
      CLOUD.list = all; CLOUD.err = null;
    } catch (e) { CLOUD.err = (e && e.code) || 'error'; }
    clearTimeout(timer); CLOUD.loading = false;
    if (lastName === 'resultats') route();
  })();
}
function cloudStatus(){
  if (CLOUD.ready && !CLOUD.err) return ['ok', 'Les respostes es guarden soles al registre comú d’entrevistes.'];
  if (CLOUD.ready && CLOUD.err) return ['warn', 'No s’ha pogut desar al registre comú. Es guarda en aquest mòbil i es tornarà a provar.'];
  return ['warn', 'Sense sessió de Claude: les respostes es guarden només en aquest mòbil. Copia-les des del Perfil i envia-les.'];
}

/* ── Desar en acabar ── */
var ivFinish44 = ivFinish;
ivFinish = function(ans){ ivFinish44(ans); ivSync(); };

/* ── Enquesta i mode entrevista actualitzats ── */
LIKES = ['Pla d’entrenament', 'Pla que s’adapta', 'Puntuació del dia', 'Menjar segons l’entrenament', 'Menú de la setmana', 'Sessió en directe', 'Fonts científiques', 'Assistent', 'Cicle', 'Disseny'];
IV_TASKS = ['Troba quina sessió toca demà', 'Fes el check-in del matí', 'Mira què has de menjar abans d’entrenar', 'Pregunta a Kalyos sobre la cafeïna', 'Troba el menú de la setmana'];
var vEnquesta45 = vEnquesta;
vEnquesta = function(){
  return vEnquesta45().replace(/chipGroupAgePlaceholder/, '')
    .replace(/<div class="small muted">Edat<\/div><div class="chips"[^>]*data-group="qa"[\s\S]*?<\/div>/, '<div class="small muted">Edat</div>' + chipGroup('qa', ['18–24', '25–29', '30–39', '40–49', '50 o més'], ''));
};
var vEntrevista45 = vEntrevista;
vEntrevista = function(){
  var st = cloudStatus();
  return vEntrevista45().replace('Les respostes es queden en aquest mòbil i només les farà servir l’equip de Kalyos per millorar l’app.', 'Les respostes es guarden de manera anònima al registre d’entrevistes de Kalyos i només les farà servir l’equip per millorar l’app.')
    .replace('<label class="card" style="flex-direction:row;align-items:center;gap:12px;min-height:56px"><span style="flex:1;font-weight:600">Hi estic d’acord', '<p class="xs" style="color:' + (st[0] === 'ok' ? 'var(--up)' : 'var(--ev-mod)') + '">' + esc(st[1]) + '</p><label class="card" style="flex-direction:row;align-items:center;gap:12px;min-height:56px"><span style="flex:1;font-weight:600">Hi estic d’acord');
};

/* ── Pantalla final amb notes de l'entrevistador ── */
var NOTE_F = [['apps', 'Què fa servir ara (apps, entrenador...)'], ['paga', 'Quant paga ara'], ['frus', 'La seva frustració principal'], ['cita', 'La frase més rellevant que ha dit'], ['encallat', 'On s’ha encallat'], ['altres', 'Altres notes']];
var vGracies45 = vGracies;
vGracies = function(){
  var h = vGracies45(), last = IV.list[IV.list.length - 1]; if (!last) return h;
  var n = last.notes || {}, st = last.synced && !last.dirty ? ['ok', 'Desat al registre comú d’entrevistes ✓'] : cloudStatus();
  var card = '<p class="xs" style="color:' + (st[0] === 'ok' ? 'var(--up)' : 'var(--ev-mod)') + ';max-width:320px">' + esc(st[1]) + '</p>' +
    '<details class="card ivnotes" style="text-align:left;width:100%;max-width:360px"' + (last.notes ? '' : '') + '><summary class="label" style="cursor:pointer;min-height:32px">Notes de l’entrevistador (per a tu)</summary>' +
    NOTE_F.map(function(f){ return '<label class="field">' + f[1] + '<textarea data-note="' + f[0] + '" style="min-height:54px">' + esc(n[f[0]] || '') + '</textarea></label>'; }).join('') +
    '<button type="button" class="btn sm" data-act="ivNotes">Desar les notes</button></details>';
  return h.replace('<a class="btn" href="#', card + '<a class="btn" href="#');
};

/* ── El document de resultats: totes les entrevistes ── */
function ivText(x, i){
  var a = x.answers || {}, n = x.notes || {}, L0 = [];
  L0.push('ENTREVISTA ' + (i + 1) + ' · ' + (x.date || '') + ' · ' + (x.durationMin || '?') + ' min · ' + (x.kind === 'demo' ? 'corredora de prova' : 'dades pròpies'));
  L0.push('Li ha agradat: ' + ((a.likes || []).join(', ') || '–'));
  L0.push('Troba a faltar: ' + (a.missing || '–'));
  L0.push('La faria servir (1–5): ' + (a.wouldUse || '–') + ' · Recomanació (0–10): ' + (a.nps != null ? a.nps : '–'));
  var pay = PAY.filter(function(p){ return p[0] === a.pay; })[0];
  L0.push('Pagaria: ' + (pay ? pay[1] : '–') + ' · Funció que vol primer: ' + (a.first || x.vote || '–'));
  L0.push('Edat: ' + (a.age || '–') + ' · Km/setmana: ' + (a.km || '–'));
  if ((x.tasks || []).length) L0.push('Tasques: ' + x.tasks.map(function(t){ return (IV_TASKS[t.i] || ('Tasca ' + (t.i + 1))) + ' ' + (t.ok ? Math.round(t.ms / 1000) + ' s' : 'no ho ha trobat'); }).join(' · '));
  var scr = x.secondsPerScreen || {}; var top = Object.keys(scr).sort(function(p, q){ return scr[q] - scr[p]; }).slice(0, 4);
  if (top.length) L0.push('Pantalles on ha passat més temps: ' + top.map(function(k){ return k + ' ' + scr[k] + ' s'; }).join(', '));
  NOTE_F.forEach(function(f){ if (n[f[0]]) L0.push(f[1] + ': ' + n[f[0]]); });
  return L0.join('\n');
}
function ivCsv(list){
  var cols = ['data', 'minuts', 'mode', 'agrada', 'falta', 'faria_servir', 'nps', 'pagaria', 'primer', 'edat', 'km', 'apps', 'paga_ara', 'frustracio', 'cita', 'encallat', 'notes'];
  var q = function(v){ v = v == null ? '' : String(v); return '"' + v.replace(/"/g, '""') + '"'; };
  return [cols.join(',')].concat(list.map(function(x){ var a = x.answers || {}, n = x.notes || {}; return [x.date, x.durationMin, x.kind, (a.likes || []).join('; '), a.missing, a.wouldUse, a.nps, a.pay, a.first || x.vote, a.age, a.km, n.apps, n.paga, n.frus, n.cita, n.encallat, n.altres].map(q).join(','); })).join('\n');
}
var vResultats44 = vResultats;
vResultats = function(){
  var cloudOn = CLOUD.ready && CLOUD.owner;
  if (cloudOn && !CLOUD.list && !CLOUD.loading) setTimeout(cloudLoad, 0);
  var data = cloudOn && CLOUD.list ? CLOUD.list : IV.list;
  var saved = IV.list; IV.list = data;
  var h; try { h = vResultats44(); } finally { IV.list = saved; }
  var head = '<div class="card ' + (cloudOn ? 'accent' : 'warn') + '"><span class="label">' + (cloudOn ? 'Registre comú d’entrevistes' : 'Només les d’aquest mòbil') + '</span><p class="small">' +
    (cloudOn ? (CLOUD.loading ? 'Carregant totes les entrevistes…' : (CLOUD.err ? 'No s’han pogut carregar ara. Mostrem les d’aquest mòbil.' : data.length + ' entrevistes desades automàticament, de tots els mòbils on has obert Kalyos amb el teu compte.')) : 'Obre Kalyos amb la sessió de Claude iniciada per veure el registre comú.') + '</p>' +
    (cloudOn ? '<button type="button" class="link" data-act="cloudReload">Actualitzar ›</button>' : '') + '</div>';
  var entries = data.length ? '<h2 style="font-size:20px">Totes les entrevistes</h2>' + data.slice().reverse().map(function(x, k){ var i = data.length - 1 - k; return '<details class="card ivdoc"><summary style="cursor:pointer;font-weight:600;min-height:28px">Entrevista ' + (i + 1) + ' · ' + esc(x.date || '') + ' · ' + esc(String(x.durationMin || '?')) + ' min</summary><pre class="report">' + esc(ivText(x, i)) + '</pre></details>'; }).join('') +
    '<div class="grid2"><button type="button" class="btn sm secondary" data-act="ivCopyText">Copiar-ho tot (text)</button><button type="button" class="btn sm secondary" data-act="ivCopyCsv">Copiar com a CSV</button></div>' : '';
  var k = h.indexOf('<h1>'); var k2 = k > 0 ? h.indexOf('</h1>', k) + 5 : -1;
  h = k2 > 0 ? h.slice(0, k2) + head + h.slice(k2) : head + h;
  var e = h.lastIndexOf('<button type="button" class="btn sm secondary" data-act="ivCopy">');
  if (e > 0){ var e2 = h.indexOf('</button>', e) + 9; h = h.slice(0, e) + entries + h.slice(e2); } else h = h.replace(/<\/div>$/, entries + '</div>');
  return h;
};
function ivDataNow(){ return CLOUD.ready && CLOUD.owner && CLOUD.list ? CLOUD.list : IV.list; }
function handleV45(act, a){
  switch (act){
    case 'ivNotes': {
      var last = IV.list[IV.list.length - 1]; if (!last) return true;
      var n = {}; $$('[data-note]').forEach(function(t){ var v = t.value.trim(); if (v) n[t.getAttribute('data-note')] = v; });
      last.notes = n; last.dirty = true; ivSave(); ivSync(); buzzOk(); toast(CLOUD.ready ? 'Notes desades al registre comú.' : 'Notes desades en aquest mòbil.'); return true;
    }
    case 'cloudReload': CLOUD.list = null; cloudLoad(); route(); return true;
    case 'ivCopyText': { var d = ivDataNow(); copyText(d.map(ivText).join('\n\n')); return true; }
    case 'ivCopyCsv': copyText(ivCsv(ivDataNow())); return true;
  }
  return false;
}
R42.resultats = vResultats;
