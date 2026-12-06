/* Kalyos · Arrencada: mapa de pantalles, esdeveniments i primera pantalla. */
var R42 = { directe: vDirecte, cursa: vCursa, puntuacio: vPuntuacio, resum: vResum, suplements: vSuplements, compra: vCompra, diari: vDiari, lesions: vLesions, premium: vAviat, privacitat: vPrivacitat, entrenador: vAviat, club: vAviat, rellotge: vAviat, quisom: vQuiSom, faq: vFAQ, resultats: vResultats, mites: vMites, informe: vInforme, menu: vMenu };
window.addEventListener('hashchange', route);
document.addEventListener('click', function(e){
  ivClickLog(e);
  var chip = e.target.closest('[data-group] .chip, [data-group] > .chip');
  if (chip && !chip.hasAttribute('data-act')){
    var g = chip.closest('[data-group]'), name = g.getAttribute('data-group');
    if (g.getAttribute('data-multi')){ chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }
    else { $$('.chip', g).forEach(function(b){ b.setAttribute('aria-pressed', b === chip ? 'true' : 'false'); }); }
    if (name === 'level'){ var hEl = $('#levelHint'); if (hEl) hEl.textContent = LEVEL_HINT[chip.getAttribute('data-val')]; }
    if (name === 'pain'){ var box = $('#painZoneBox'); if (box) box.classList.toggle('hidden', chip.getAttribute('data-val') === '0'); }
    if (name === 'race'){ var gi = $('#f-goal'); if (gi) gi.placeholder = (chip.getAttribute('data-val') === '21K' || chip.getAttribute('data-val') === '42K') ? '1:45:00' : '45:00'; }
    if (name === 'sym'){ L(today()).symptoms = groupVal('sym'); save(); var h = location.hash.replace('#', ''); if (h === 'avui' || h === '') route(); }
    return;
  }
  var a = e.target.closest('[data-act]'); if (!a) return;
  var act = a.getAttribute('data-act'), t = today();
  if (handleAction(act, a)) return;
  if (act === 'noop'){ e.preventDefault(); return; }
  if (act === 'toggle'){ var el = document.getElementById(a.getAttribute('data-target')); var open = el.classList.contains('hidden'); el.classList.toggle('hidden', !open); a.setAttribute('aria-expanded', String(open)); if (!a.hasAttribute('data-label')) a.setAttribute('data-label', a.textContent); if (/^Veure/.test(a.getAttribute('data-label'))) a.textContent = open ? 'Amagar' : a.getAttribute('data-label'); return; }
  if (act === 'create'){
    var r = readProfile({}); if (r.errors.length) return showErr(r.errors);
    r.p.periods = r.p.cycle && r.p.cycleStart ? [r.p.cycleStart] : [];
    S = newData(r.p); S.plan = buildPlan(r.p, t); save(); weekView = null; go('avui'); toast('Pla creat: ' + S.plan.n + ' setmanes fins a la cursa.'); return;
  }
  if (act === 'saveProfile'){
    var r2 = readProfile(S.profile); if (r2.errors.length) return showErr(r2.errors);
    r2.p.noNumbers = $('#f-nn').checked;
    if (r2.p.cycle && r2.p.cycleStart && (r2.p.periods || []).indexOf(r2.p.cycleStart) < 0) r2.p.periods = (r2.p.periods || []).concat([r2.p.cycleStart]);
    S.profile = r2.p; S.plan = buildPlan(r2.p, t); save(); weekView = null; toast('Pla recalculat: ' + S.plan.n + ' setmanes.'); go('entrenar'); return;
  }
  if (act === 'sleep'){ var el2 = $('#sleepH'); var v = parseFloat(el2.textContent.replace(',', '.')) + parseFloat(a.getAttribute('data-v')); v = clamp(v, 3, 12); el2.textContent = fmtNum(v) + ' h'; return; }
  if (act === 'saveCheckin'){
    var pain = Number(groupVal('pain') || 0);
    L(t).checkin = { sleepH: parseFloat($('#sleepH').textContent.replace(',', '.')), sleepQ: Number(groupVal('sleepQ')), fatigue: Number(groupVal('fatigue')), soreness: Number(groupVal('soreness')), mood: Number(groupVal('mood')), pain: pain, painZone: pain ? groupVal('painZone') : null };
    save(); buzz(15); go('avui'); toast('Check-in desat. Puntuació del dia: ' + readiness(L(t).checkin) + '.'); return;
  }
  if (act === 'adjust'){ var v2 = a.getAttribute('data-v'); var lg = L(t); if (v2 === 'keep'){ lg.adjust = null; lg.kept = true; } else lg.adjust = v2 || null; save(); route(); toast(v2 === 'rest' ? 'Fet. Avui descans.' : v2 === 'easy' ? 'Sessió canviada per un rodatge suau.' : v2 === 'reduce' ? 'D’acord, una sèrie menys.' : 'Sessió original.'); return; }
  if (act === 'week'){ weekView += Number(a.getAttribute('data-v')); route(); return; }
  if (act === 'saveDone'){
    var dd = a.getAttribute('data-date'), km = parseFloat(($('#l-km').value || '0').replace(',', '.')), mn = parseInt($('#l-min').value, 10), rp = Number($('#l-rpe').value);
    if (!(mn > 0)){ toast('Escriu quants minuts ha durat.'); return; }
    L(dd).done = { km: isNaN(km) ? 0 : r1(km), min: mn, rpe: rp, note: $('#l-note').value.trim() }; L(dd).skipped = false; save(); syncFitness(); route(); buzz([20, 40, 30]); confetti();
    var lgst = longestRun(t, 30);
    toast(km && km > 0 && km >= lgst ? 'Desat. Nova tirada més llarga del mes!' : 'Sessió desada. Bona feina.'); return;
  }
  if (act === 'skip'){ var ds = a.getAttribute('data-date'); L(ds).skipped = true; save(); go('entrenar'); toast('Cap problema. Una sessió perduda no canvia el pla.'); return; }
  if (act === 'undoDone'){ var du = a.getAttribute('data-date'); delete L(du).done; save(); route(); return; }
  if (act === 'numbers'){ S.profile.noNumbers = !S.profile.noNumbers; save(); route(); return; }
  if (act === 'openMeal'){ openMeal = a.getAttribute('data-m'); route(); var mt = $('#m-text'); if (mt) mt.focus(); return; }
  if (act === 'closeMeal'){ openMeal = null; route(); return; }
  if (act === 'saveMeal'){ var lm = L(t); lm.meals = lm.meals || {}; lm.meals[a.getAttribute('data-m')] = { text: $('#m-text').value.trim(), tags: groupVal('mtags') || [] }; openMeal = null; save(); route(); return; }
  if (act === 'range'){ range = a.getAttribute('data-v'); route(); return; }
  if (act === 'share'){
    var wk = 0; for (var i2 = 0; i2 < 7; i2++){ var x = Lget(addDays(t, -i2)).done; if (x) wk += Number(x.km) || 0; }
    var txt = 'Preparant ' + (S.profile.race === '21K' || S.profile.race === '42K' ? 'la ' : 'el ') + RACE_LABEL[S.profile.race] + ' amb Kalyos: ' + fmtNum(r1(wk)) + ' km aquesta setmana.';
    var copy = function(){ if (navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ toast('Text copiat per compartir.'); }, function(){ toast(txt); }); } else toast(txt); };
    if (navigator.share){ navigator.share({ title: 'Kalyos', text: txt }).catch(function(er){ if (!er || er.name !== 'AbortError') copy(); }); } else if (navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ toast('Text copiat per compartir.'); }, function(){ toast(txt); }); } else toast(txt);
    return;
  }
  if (act === 'demo'){ seedDemo(); toast('Dades d’exemple carregades (8 setmanes).'); go('progres'); return; }
  if (act === 'export'){
    var json = JSON.stringify(S, null, 2);
    var framed; try { framed = window.self !== window.top; } catch (er) { framed = true; }
    if (framed){ if (navigator.clipboard){ navigator.clipboard.writeText(json).then(function(){ toast('Dades copiades. Enganxa-les en una nota o un correu per guardar-les.'); }, function(){ toast('No s\u2019han pogut copiar les dades en aquesta vista.'); }); } return; }
    var blob = new Blob([json], { type: 'application/json' }), u = URL.createObjectURL(blob), ln = document.createElement('a');
    ln.href = u; ln.download = 'kalyos-dades-' + t + '.json'; document.body.appendChild(ln); ln.click(); ln.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 1000); return;
  }
  if (act === 'wipe'){
    if (mode() === 'demo'){ handleAction('demoExit', a); return; }
    if (!confirmDel){ confirmDel = true; route(); setTimeout(function(){ confirmDel = false; }, 5000); return; }
    try { localStorage.removeItem(KEY); } catch (er) {} S = null; confirmDel = false; chat = []; go('registre'); return;
  }
  if (act === 'period'){ var pp = S.profile; pp.periods = (pp.periods || []); if (pp.periods.indexOf(t) < 0) pp.periods.push(t); pp.cycleStart = t; save(); route(); toast('Registrat. Dia 1 del cicle.'); return; }
  if (act === 'ask'){ chat.push({ q: KB.filter(function(x){ return x.id === a.getAttribute('data-id'); })[0].q, id: a.getAttribute('data-id') }); route(); return; }
  if (act === 'report'){ toast('Gràcies. Una persona del comitè revisarà aquesta resposta.'); return; }
});
document.addEventListener('keydown', function(e){ if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-act]')){ e.preventDefault(); e.target.click(); } });
document.addEventListener('change', function(e){ if (e.target.id === 'f-cyc'){ $('#cycBox').classList.toggle('hidden', !e.target.checked); } if (e.target.id === 'iv-ok'){ $('#ivA').disabled = !e.target.checked; $('#ivB').disabled = !e.target.checked; } });
document.addEventListener('input', function(e){ if (e.target.id === 'l-rpe'){ var v = Number(e.target.value); $('#rpeOut').textContent = v + ' · ' + RPE_LABEL[v]; } });
document.addEventListener('submit', function(e){
  if (e.target.id !== 'askForm') return; e.preventDefault();
  var v = $('#askInput').value.trim(); if (!v) return;
  var ans = findAnswer(v); chat.push({ q: v, id: ans ? ans.id : null }); route();
});
S = load();
if (DATA_NEWER) setTimeout(function(){ toast('Les teves dades són d’una versió més nova de Kalyos. Tanca i torna a obrir l’app per actualitzar-la; mentrestant no es desaran canvis.', 'warn'); }, 600);
if (S && S.profile && (!S.plan || S.plan.v !== 3)){ var keepCreated = S.plan; S.plan = buildPlan(S.profile, (keepCreated && keepCreated.from) || today()); S.plan.v = 3; save(); }
/* Ritmes al dia amb la forma actual (cursa o test recent i sessions registrades). */
if (S && S.profile && S.plan && !DATA_NEWER) syncFitness();
initInterface();
initQuickActions();
initForms();
cloudInit();
route();
if ('serviceWorker' in navigator && location.protocol === 'https:'){ try { navigator.serviceWorker.register('sw.js').catch(function(){}); } catch (e) {} }
// Exposat només per a proves automàtiques
window.__kalyos = { buildPlan: buildPlan, paces: paces, recScore: recScore, sleepScore: sleepScore, readiness: readiness,
  DIST: DIST, PEAK: PEAK, LONGCAP: LONGCAP, LEVELS: LEVELS, DAY_INFO: DAY_INFO, SRC: SRC, MINW: MINW,
  parseTime: parseTime, fmtPace: fmtPace, fmtTime: fmtTime, addDays: addDays, monday: monday, daysBetween: daysBetween, tr: tr,
  migrateData: migrateData, DATA_V: DATA_V, riegel: riegel, predictTime: predictTime, marathonK: marathonK, fitness: fitness, sessionFor: sessionFor, prediction: prediction, scrub: scrub, reportIssue: reportIssue, errorLog: errorLog, errorReport: errorReport,
  critSpeed: critSpeed, weeklyLoad: weeklyLoad, setHrv: setHrv, hrvStatus: hrvStatus, cyclePattern: cyclePattern, cycleInfo: cycleInfo };
/* Interfície: mida de lletra, indicador de pestanyes, pantalla d'entrada, gestos i avís sense connexió. */
function initInterface(){
  applyUI();
  var tabs = $('#tabs'); if (tabs && !$('.tab-ind', tabs)){ var ind = document.createElement('span'); ind.className = 'tab-ind'; ind.setAttribute('aria-hidden', 'true'); tabs.insertBefore(ind, tabs.firstChild); }
  var seen = false; try { seen = sessionStorage.getItem('kalyos-splash') === '1'; sessionStorage.setItem('kalyos-splash', '1'); } catch (e) {}
  if (!seen && !reduced()){
    var sp = document.createElement('div'); sp.className = 'splash'; sp.setAttribute('aria-hidden', 'true');
    sp.innerHTML = '<svg width="96" height="96" viewBox="0 0 64 64"><rect class="s-bar" x="12" y="12" width="9" height="40" fill="#F2F4F7"/><polygon class="s-leg" points="27,32 35,32 53,52 41,52" fill="#F2F4F7"/><polygon class="s-arm" points="27,32 41,12 53,12 35,32" fill="#5A7DF0"/></svg><span>Kalyos</span>';
    $('#app').appendChild(sp); setTimeout(function(){ sp.classList.add('off'); }, 1100); setTimeout(function(){ sp.remove(); }, 1500);
  }
  document.addEventListener('click', function(e){
    var c = e.target.closest('a.card, a.day, a.sday, a.mc, a[href^="#sessio"]');
    if (c){ var r = c.getBoundingClientRect(), ar = $('#app').getBoundingClientRect(); ZO = { x: r.left + r.width / 2 - ar.left, y: r.top + r.height / 2 - ar.top, t: Date.now() }; }
    var tb = e.target.closest('#tabs a'); if (tb && !reduced()){ tb.classList.remove('pop'); void tb.offsetWidth; tb.classList.add('pop'); }
  }, true);
  document.addEventListener('change', function(e){
    var id = e.target.id, ws = e.target.getAttribute && e.target.getAttribute('data-wsw');
    if (ws){ if (e.target.checked) UI.hidden = UI.hidden.filter(function(x){ return x !== ws; }); else if (UI.hidden.indexOf(ws) < 0) UI.hidden.push(ws); uiSave(); if (lastName === 'avui') { var sc = $('#view .scroll'), y = sc ? sc.scrollTop : 0; var sheet = $('.sheet-wrap'); var keep = sheet; if (keep) keep.remove(); route(); var sc2 = $('#view .scroll'); if (sc2) sc2.scrollTop = y; if (keep) $('#app').appendChild(keep); } }
    if (id === 'ui-cb'){ UI.cb = e.target.checked; uiSave(); }
    if (id === 'ui-nn'){ S.profile.noNumbers = e.target.checked; save(); }
    if (id === 'ck-bed' || id === 'ck-wake'){ var hh = hoursBetween($('#ck-bed').value, $('#ck-wake').value); $('#ck-h').textContent = hh == null ? '–' : fmtNum(hh); }
  });
  document.addEventListener('input', function(e){ if (e.target.id === 'ck-bed' || e.target.id === 'ck-wake'){ var hh = hoursBetween($('#ck-bed').value, $('#ck-wake').value); $('#ck-h').textContent = hh == null ? '–' : fmtNum(hh); } });
  document.addEventListener('click', function(e){ var ch = e.target.closest('[data-group="ckpain"] .chip'); if (ch){ var z = $('#ckZone'); if (z) z.classList.toggle('hidden', ch.getAttribute('data-val') === '0'); } });
  // lliscar des de la vora esquerra per tornar enrere
  var sx = null, sy = 0, dx = 0, view = $('#view');
  view.addEventListener('touchstart', function(e){ if (!view.classList.contains('noTabs')) return; var x = e.touches[0].clientX - $('#app').getBoundingClientRect().left; if (x > 28) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; }, { passive: true });
  view.addEventListener('touchmove', function(e){ if (sx == null) return; dx = e.touches[0].clientX - sx; if (Math.abs(e.touches[0].clientY - sy) > 60){ sx = null; view.style.transform = ''; return; } if (dx > 0){ view.style.transition = 'none'; view.style.transform = 'translateX(' + dx + 'px)'; } }, { passive: true });
  view.addEventListener('touchend', function(){ if (sx == null) return; view.style.transition = 'transform .22s ease'; view.style.transform = ''; var back = $('.top a.link'); if (dx > 90 && back) location.hash = back.getAttribute('href'); sx = null; setTimeout(function(){ view.style.transition = ''; }, 240); });
  // sense connexió
  var off = document.createElement('div'); off.className = 'offline hidden'; off.setAttribute('role', 'status'); off.textContent = 'Sense connexió. Kalyos funciona igual i les dades es guarden al mòbil.'; $('#app').appendChild(off);
  var upd = function(){ off.classList.toggle('hidden', navigator.onLine !== false); };
  window.addEventListener('online', function(){ upd(); toast('Tornes a tenir connexió.', 'info'); }); window.addEventListener('offline', upd); upd();
}
/* Botó flotant d'accions ràpides i detalls del check-in (zona de dolor). */
function initQuickActions(){
  var fab = $('#fab');
  if (fab){ fab.setAttribute('aria-label', 'Accions ràpides'); fab.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); handleAction('fabMenu', fab); }, true); }
  document.addEventListener('click', function(e){
    var g = e.target.closest('[data-group="ckpain"] .chip');
    if (g && ckState){ setTimeout(function(){ var v = Number(groupVal('ckpain') || 0); ckState.d.pain = v; var z = $('#ckZone'); if (z) z.classList.toggle('hidden', !v); if (!v) ckState.d.painZone = null; }, 0); }
    var bt = e.target.closest('.bigring'); if (bt){ bt.classList.remove('bounce'); void bt.offsetWidth; bt.classList.add('bounce'); buzz(8); }
  });
  document.addEventListener('change', function(e){
    var el = e.target;
    if (el.classList.contains('rchk')){ var p = S.profile; p.raceChecks = p.raceChecks || {}; p.raceChecks[el.getAttribute('data-i')] = el.checked; save(); buzz(10); }
    if (el.classList.contains('shop')){ S.shopping[Number(el.getAttribute('data-i'))].ok = el.checked; save(); route(); }
    if (el.id === 'rc-start'){ S.profile.raceTime = el.value; save(); route(); }
    if (el.id === 'ui-voice'){ UI.voice = el.checked; uiSave(); }
  });
  // lliscar: dies a Avui i marcar sessions fetes a Entrenar
  var sx = 0, sy = 0, st0 = 0, tgt = null, swiped = false;
  document.addEventListener('touchstart', function(e){ var tt = e.touches[0]; sx = tt.clientX; sy = tt.clientY; st0 = Date.now(); tgt = e.target; swiped = false; }, { passive: true });
  document.addEventListener('touchend', function(e){
    var tt = e.changedTouches[0], dx = tt.clientX - sx, dy = tt.clientY - sy; if (Math.abs(dx) < 70 || Math.abs(dy) > 50 || Date.now() - st0 > 700) return;
    var row = tgt && tgt.closest && tgt.closest('a.day[data-date]');
    if (row && dx > 0){
      var d = row.getAttribute('data-date'), s = sessionFor(d); if (!s || s.type === 'rest' || Lget(d).done || d > today()) return;
      swiped = true; L(d).done = { km: s.km, min: s.min, rpe: EXP_RPE[s.type] || 5, quick: true }; save(); buzzOk(); route();
      toastUndo('Marcada com a feta: ' + s.title, function(){ L(d).done = null; save(); }); return;
    }
    if (lastName === 'avui' && sx > 30 && tgt && !tgt.closest('.hscroll,.wgrid,input,.chips')){ swiped = true; avuiOff = clamp(avuiOff + (dx < 0 ? 1 : -1), -14, 14); buzz(8); route(); }
  }, { passive: true });
  document.addEventListener('click', function(e){ if (swiped){ e.preventDefault(); e.stopPropagation(); swiped = false; } }, true);
}
/* Formularis del perfil: mostra o amaga camps segons l'objectiu, la lesió i la salut hormonal. */
function initForms(){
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
}
