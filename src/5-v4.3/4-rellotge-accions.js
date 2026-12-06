/* Kalyos · Versió 4.3 (seguretat) · importar del rellotge i accions. */
/* ── Importar activitats del rellotge (GPX o TCX) ── */
function parseActivity(txt){
  var doc = new DOMParser().parseFromString(txt, 'application/xml'), pts = doc.getElementsByTagName('trkpt');
  var hav = function(a, b){ var R = 6371, r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r, x = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) * Math.sin(dn / 2); return 2 * R * Math.asin(Math.sqrt(x)); };
  if (pts.length){
    var km = 0, prev = null, t0 = null, t1 = null;
    for (var i = 0; i < pts.length; i++){ var pt = [Number(pts[i].getAttribute('lat')), Number(pts[i].getAttribute('lon'))], tm = pts[i].getElementsByTagName('time')[0]; if (prev) km += hav(prev, pt); prev = pt; if (tm){ var d = new Date(tm.textContent); if (!t0) t0 = d; t1 = d; } }
    return { km: r1(km), min: t0 && t1 ? Math.round((t1 - t0) / 60000) : null, date: t0 ? t0.toISOString().slice(0, 10) : today() };
  }
  var laps = doc.getElementsByTagName('Lap');
  if (laps.length){
    var sec = 0, m = 0, st = laps[0].getAttribute('StartTime');
    for (var j = 0; j < laps.length; j++){ var tt = laps[j].getElementsByTagName('TotalTimeSeconds')[0], dm = laps[j].getElementsByTagName('DistanceMeters')[0]; sec += tt ? Number(tt.textContent) : 0; m += dm ? Number(dm.textContent) : 0; }
    return { km: r1(m / 1000), min: Math.round(sec / 60), date: st ? st.slice(0, 10) : today() };
  }
  return null;
}
var importData = null;
function importPick(){
  var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.gpx,.tcx,application/gpx+xml,application/xml,text/xml';
  inp.onchange = function(){ var f = inp.files && inp.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function(){ var a = null; try { a = parseActivity(String(rd.result)); } catch (e) {} if (!a || !a.km){ toast('No hem pogut llegir el fitxer. Prova amb un GPX o TCX.', 'warn'); return; } importData = a; openSheet('Activitat importada', '<div style="display:flex;flex-direction:column;gap:12px"><div class="grid2"><div class="card" style="gap:2px"><span class="label">Distància</span><span class="num" style="font-size:30px">' + fmtNum(a.km) + ' km</span></div><div class="card" style="gap:2px"><span class="label">Temps</span><span class="num" style="font-size:30px">' + (a.min || '–') + ' min</span></div></div><span class="small muted">' + fmtLong(a.date) + '</span><div class="small muted">Quin esforç t’ha costat? (1–10)</div>' + chipGroup('imprpe', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return [String(v), String(v)]; }), '5') + '<button type="button" class="btn" data-act="importSave">Desar la sessió</button></div>'); }; rd.readAsText(f); };
  inp.click();
}


/* ── Accions ── */
function handleV43(act, a){
  var p = S && S.profile, t = today();
  switch (act){
    case 'regNext': {
      var r = readProfile({}); var errs = r.errors.filter(function(x){ return x.s === regStep; });
      if (errs.length) return showErr(errs), true;
      if (regStep < 5){ buzz(8); setStep(regStep + 1); return true; }
      if (r.errors.length){ setStep(r.errors[0].s); showErr(r.errors.filter(function(x){ return x.s === regStep; })); return true; }
      doCreate(r.p); return true;
    }
    case 'regBack': if (regStep > 1) setStep(regStep - 1); else go('benvinguda'); return true;
    case 'editSec': {
      var n = Number(a.getAttribute('data-v'));
      openSheet(['', 'L’objectiu', 'Com corres', 'Entrenaments', 'La teva salut', 'Més detalls'][n], '<div class="stepped" style="display:flex;flex-direction:column;gap:14px">' + profileForm(S.profile, false, true) + '<button type="button" class="btn" data-act="saveSec" data-v="' + n + '">Desar i recalcular el pla</button></div>');
      $$('.sheet .step').forEach(function(s){ s.classList.toggle('hidden', Number(s.getAttribute('data-step')) !== n); });
      return true;
    }
    case 'ckFull': UI.ckFull = true; uiSave(); ckState.quick = false; ckState.step = 0; route(); return true;
    case 'ckQuick': UI.ckFull = false; uiSave(); ckState.quick = true; ckState.step = 0; route(); return true;
    case 'ckSave': {
      var dd = ckState.d, quick = ckState.quick, pain = Number(groupVal('ckpain') || 0);
      var need = quick ? [dd.mood] : [dd.sleepQ, dd.fatigue, dd.soreness, dd.stress, dd.mood];
      if (need.some(function(v){ return !v; })){ toast('Respon totes les preguntes abans de desar.', 'warn'); return true; }
      L(t).checkin = { sleepH: hoursBetween(dd.bed, dd.wake), bed: dd.bed, wake: dd.wake, sleepQ: quick ? (dd.mood >= 4 ? 4 : 3) : dd.sleepQ, fatigue: quick ? 6 - dd.mood : dd.fatigue, soreness: quick ? 3 : dd.soreness, stress: quick ? null : dd.stress, mood: dd.mood, rhr: dd.rhr ? Number(dd.rhr) : null, pain: pain, painZone: pain ? dd.painZone : null, quick: quick };
      save(); ckState = null; buzzOk(); go('avui'); toast('Check-in desat. Puntuació del dia: ' + readiness(L(t).checkin) + '.'); return true;
    }
    case 'clearSheet': openSheet('Vistiplau mèdic', '<p class="small">Confirma que un metge t’ha dit que pots fer exercici d’intensitat alta (sèries, curses) amb la teva situació de salut.</p><p class="small muted">Kalyos no ho pot comprovar: és responsabilitat teva. Si tens qualsevol símptoma nou, para i consulta.</p><button type="button" class="btn" data-act="clearOk">Sí, tinc el vistiplau</button><button type="button" class="btn secondary" data-act="closeSheet">Encara no</button>'); return true;
    case 'clearOk': p.health = p.health || {}; p.health.cleared = true; p.health.clearedDate = t; save(); closeSheet(); route(); toast('Vistiplau desat. Tornem a les sessions d’intensitat.'); return true;
    case 'clearUndo': p.health.cleared = false; save(); route(); return true;
    case 'injDone': p.health.inj = 0; p.health.injDate = null; save(); route(); toast('Perfecte! Tornem al pla normal.'); return true;
    case 'rwSeen': UI.rwSeen = true; uiSave(); route(); return true;
    case 'menoSeen': UI.menoSeen = true; uiSave(); route(); return true;
    case 'simpleOn': UI.simple = true; UI.simpleAsk = true; UI.text = 'gran'; uiSave(); go('avui'); return true;
    case 'simpleNo': UI.simpleAsk = true; uiSave(); route(); return true;
    case 'simpleOff': UI.simple = false; uiSave(); route(); return true;
    case 'numbers': if (lockNumbers(p)){ toast(hf('tca') ? 'En el teu cas, Kalyos no mostra números.' : (!p.weight ? 'Afegeix el pes al perfil per veure els números.' : 'Amb malaltia renal, les quantitats les ha de pautar el teu equip.'), 'info'); return true; } return false;
    case 'saveBody': {
      var blk = bodyGoalBlocked(Object.assign({}, p, { height: $('#p-height') && $('#p-height').value ? Number($('#p-height').value) : p.height }));
      if ($('#p-height') && $('#p-height').value) p.height = Number($('#p-height').value);
      var bg = groupVal('pbody') || '';
      if (bg && blk){ toast(blk, 'warn'); return true; }
      if (bg === 'perdre' && p.weight && p.height && bmiOf(p) < 20){ toast('Amb el teu IMC no és recomanable perdre pes.', 'warn'); return true; }
      return false;
    }
    case 'cafCalc': {
      if (H().repro === 'embaras'){ openSheet('Cafeïna', '<p class="small">Durant l’embaràs, la recomanació és no superar els 200 mg de cafeïna al dia en total (uns 2 cafès) i no fer-la servir per rendir.</p>' + evBadge('alta') + '<button type="button" class="link" data-act="sources" data-keys="efsacaf" data-ev="alta">Font ›</button>'); return true; }
      if (hf('cor') || hf('pit')){ openSheet('Cafeïna', '<p class="small">Amb problemes de cor o de pressió arterial, consulta el teu metge abans de fer servir cafeïna per rendir.</p>'); return true; }
      return false;
    }
    case 'fabMenu': {
      openSheet('Què vols fer?', '<div class="fabmenu">' + [['sessio/' + t, 'Registrar la sessió', 'easy'], [p && p.cycle ? 'cicle' : 'perfil', 'Registrar la regla', 'race'], ['ia', 'Pregunta a Kalyos', 'quality']].map(function(x){ return '<a class="card tap row" href="#' + x[0] + '" style="flex-direction:row;gap:12px;align-items:center">' + sIcon(x[2], 22) + '<span style="font-weight:600">' + x[1] + '</span></a>'; }).join('') + '<button type="button" class="card tap row" data-act="importAct" style="flex-direction:row;gap:12px;align-items:center">' + sIcon('long', 22) + '<span style="font-weight:600">Importar del rellotge (GPX o TCX)</span></button><button type="button" class="card tap row" data-act="feedback" style="flex-direction:row;gap:12px;align-items:center">' + sIcon('rest', 22) + '<span style="font-weight:600">Enviar una opinió</span></button></div>');
      return true;
    }
    case 'importAct': closeSheet(); importPick(); return true;
    case 'importSave': { var d = importData; if (!d) return true; L(d.date).done = { km: d.km, min: d.min || Math.round(d.km * 6), rpe: Number(groupVal('imprpe') || 5), src: 'import' }; save(); importData = null; closeSheet(); route(); buzzOk(); toast('Sessió importada: ' + fmtNum(d.km) + ' km.'); return true; }
    case 'bkCopy': UI.lastBackup = t; uiSave(); return false;
  }
  return false;
}
function renewPlan(){
  var p = S && S.profile; if (!p || !noRace(p)) return;
  if (today() < addDays(p.raceDate, -6)) return;
  var km = []; for (var i = 1; i <= 28; i++){ var l = Lget(addDays(today(), -i)).done; if (l) km.push(Number(l.km) || 0); }
  var wk = km.reduce(function(a, b){ return a + b; }, 0) / 4;
  if (wk >= 5) p.baseKm = Math.round(wk);
  p.raceDate = addDays(monday(today()), 7 * 12 + 6);
  S.plan = buildPlan(p, today()); save(); toast('Comença un nou bloc de 12 setmanes.');
}
function v43Init(){
  document.addEventListener('click', function(e){
    var g = e.target.closest('[data-group="goalType"] .chip, [data-group="inj"] .chip, [data-group="repro"] .chip');
    if (g) setTimeout(function(){
      var gt = groupVal('goalType'), race = gt === 'cursa' || gt === 'muntanya';
      if ($('#raceBox')) $('#raceBox').classList.toggle('hidden', !race);
      if ($('#noRaceHint')) $('#noRaceHint').classList.toggle('hidden', race);
      if ($('#roadBox')) $('#roadBox').classList.toggle('hidden', gt === 'muntanya');
      if ($('#trailBox')) $('#trailBox').classList.toggle('hidden', gt !== 'muntanya');
      if ($('#injBox')) $('#injBox').classList.toggle('hidden', !Number(groupVal('inj') || 0));
      if ($('#ppBox')) $('#ppBox').classList.toggle('hidden', groupVal('repro') !== 'postpart');
    }, 0);
  });
  document.addEventListener('change', function(e){
    if (e.target.id === 'p-low'){ S.profile.lowImpact = e.target.checked; S.plan = buildPlan(S.profile, today()); save(); toast(e.target.checked ? 'Pla de baix impacte activat.' : 'Pla de baix impacte desactivat.'); }
    if (e.target.id === 'p-simple'){ UI.simple = e.target.checked; UI.simpleAsk = true; if (UI.simple) UI.text = 'gran'; uiSave(); route(); }
  });
  try { renewPlan(); } catch (e) {}
  window.removeEventListener('hashchange', route42); window.addEventListener('hashchange', route);
}
R42.cursa = vCursa;
var handleV42base = handleV42;
handleV42 = function(act, a){ if (act === 'fabMenu') return handleV43(act, a); return handleV42base(act, a); };
KB.push(
  { id: 'preg', k: ['embaras', 'embaràs', 'embarassada', 'gestacio'], q: 'Puc córrer embarassada?', ev: 'alta', src: ['preg'], a: 'Sí, si no hi ha contraindicacions i l’equip obstètric hi està d’acord. Es recomanen uns 150 minuts setmanals d’activitat moderada. Si ja corries, pots continuar a ritme suau, escoltant el cos.', you: function(){ return H().repro === 'embaras' ? 'Tens activat el mode embaràs: el pla no té sèries ni curses.' : 'Si et quedes embarassada, indica-ho a la teva salut al perfil.'; } },
  { id: 'postpart', k: ['part', 'postpart', 'sol pelvic', 'sòl pèlvic', 'despres del part'], q: 'Quan puc tornar a córrer després del part?', ev: 'moderada', src: ['postpart'], a: 'Les guies recomanen esperar unes 12 setmanes, caminar i treballar el sòl pèlvic abans. Si notes pèrdues d’orina, pes a la zona pèlvica o dolor, consulta un fisioterapeuta de sòl pèlvic.', you: function(){ return H().repro === 'postpart' ? 'El teu pla comença caminant i passa a córrer-caminar progressivament.' : 'Si has tingut un fill fa poc, indica-ho al perfil.'; } },
  { id: 'meno', k: ['menopausa', 'perimenopausa', 'sufocacions', 'climateri'], q: 'Com afecta la menopausa a l’entrenament?', ev: 'moderada', src: ['strength', 'reds'], a: 'Amb la menopausa es perd múscul i densitat òssia més de pressa. La força dues vegades per setmana, prou proteïna, calci i vitamina D ajuden a protegir-los. Córrer continua sent molt recomanable.', you: function(){ return H().repro === 'meno' || H().repro === 'peri' ? 'El teu pla ja hi afegeix exercicis d’equilibri a la força.' : 'Si hi ets, pots indicar-ho al perfil.'; } },
  { id: 'diab', k: ['diabetis', 'diabetes', 'glucosa', 'insulina', 'hipoglucemia'], q: 'Puc córrer amb diabetis?', ev: 'alta', src: ['diab'], a: 'Sí, i és molt beneficiós. Amb diabetis tipus 1 cal mesurar la glucosa abans, durant les sessions llargues i després, portar hidrats ràpids i ajustar la insulina amb l’equip mèdic.', you: function(){ return hf('dm1') || hf('dm2') ? 'Ho tenim en compte: veuràs avisos a les sessions i a Menjar.' : 'Si tens diabetis, indica-ho a la teva salut.'; } },
  { id: 'asma', k: ['asma', 'inhalador', 'ofec', 'broncoespasme'], q: 'Puc córrer amb asma?', ev: 'moderada', src: ['parq'], a: 'Sí, amb l’asma ben controlada. Escalfa de manera progressiva, porta sempre l’inhalador i, amb fred, pol·len o contaminació, baixa la intensitat o entrena a cobert.', you: function(){ return hf('asma') ? 'Veuràs un recordatori a cada sessió.' : 'Si tens asma, indica-ho al perfil.'; } },
  { id: 'rw', k: ['començar', 'comencar', 'principiant', 'caminar', 'zero'], q: 'Com començo a córrer des de zero?', ev: 'moderada', src: ['progress', 'parq'], a: 'Alternant córrer i caminar: per exemple, 8 vegades 1 minut corrent i 2 caminant, i cada setmana una mica més de córrer. En 6 setmanes pots córrer uns 25 minuts seguits.', you: function(){ return S.plan.rwWeeks ? 'El teu pla comença així.' : 'Si et costa, pots tornar a fer el pla amb l’objectiu «Començar a córrer».'; } },
  { id: 'trail', k: ['muntanya', 'trail', 'desnivell', 'ultra', 'baixades'], q: 'Com preparo una cursa de muntanya?', ev: 'moderada', src: ['strength', 'polar'], a: 'Amb el mateix principi de molt volum suau, afegint pujades, tirades per corriols i força. A la cursa, camina les pujades fortes i menja des del principi.', you: function(){ return S.profile.trail ? 'El teu pla ja inclou pujades i tirades per muntanya.' : 'Pots triar «Cursa de muntanya» com a objectiu.'; } }
);
TOPICS.push(['Situacions especials', ['preg', 'postpart', 'meno', 'diab', 'asma', 'rw', 'trail']]);
(function(){ var f = KB.filter(function(x){ return x.id === 'fasted'; })[0]; if (f){ var y = f.you; f.you = function(){ return hf('dm1') ? 'Amb diabetis tipus 1, no corris en dejú sense la pauta del teu equip mèdic: hi ha risc d’hipoglucèmia.' : y(); }; } })();
var route42 = route;
route = function(){ applyLabels(); route42(); var app = $('#app'); if (app) app.classList.toggle('simple', !!UI.simple); };
