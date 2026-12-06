/* Kalyos · Entrevistes desades al núvol. */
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
function ivDataNow(){ return CLOUD.ready && CLOUD.owner && CLOUD.list ? CLOUD.list : IV.list; }
