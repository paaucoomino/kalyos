/* Kalyos · Arrencada: esdeveniments (tocs, formularis, gestos) i primera pantalla.
   Ordre: cada fitxer pot substituir funcions dels anteriors (vegeu index.html).
*/
/* ───────────── Esdeveniments ───────────── */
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
  if (handleV45(act, a)) return;
  if (handleV44(act, a)) return;
  if (handleV43(act, a)) return;
  if (handleV42(act, a)) return;
  if (handleV41(act, a)) return;
  if (handleV4(act, a)) return;
  if (act === 'noop'){ e.preventDefault(); return; }
  if (act === 'toggle'){ var el = document.getElementById(a.getAttribute('data-target')); var open = el.classList.contains('hidden'); el.classList.toggle('hidden', !open); a.setAttribute('aria-expanded', open); if (!a.hasAttribute('data-label')) a.setAttribute('data-label', a.textContent); if (/^Veure/.test(a.getAttribute('data-label'))) a.textContent = open ? 'Amagar' : a.getAttribute('data-label'); return; }
  if (act === 'create'){
    var r = readProfile({}); if (r.errors.length) return showErr(r.errors);
    r.p.periods = r.p.cycle && r.p.cycleStart ? [r.p.cycleStart] : [];
    S = { v: 3, profile: r.p, logs: {} }; S.plan = buildPlan(r.p, t); save(); weekView = null; go('avui'); toast('Pla creat: ' + S.plan.n + ' setmanes fins a la cursa.'); return;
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
    L(dd).done = { km: isNaN(km) ? 0 : r1(km), min: mn, rpe: rp, note: $('#l-note').value.trim() }; L(dd).skipped = false; save(); route(); buzz([20, 40, 30]); confetti();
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
    var framed = false; try { framed = window.self !== window.top; } catch (er) { framed = true; }
    if (framed){ if (navigator.clipboard){ navigator.clipboard.writeText(json).then(function(){ toast('Dades copiades. Enganxa-les en una nota o un correu per guardar-les.'); }, function(){ toast('No s\u2019han pogut copiar les dades en aquesta vista.'); }); } return; }
    var blob = new Blob([json], { type: 'application/json' }), u = URL.createObjectURL(blob), ln = document.createElement('a');
    ln.href = u; ln.download = 'kalyos-dades-' + t + '.json'; document.body.appendChild(ln); ln.click(); ln.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 1000); return;
  }
  if (act === 'wipe'){
    if (mode() === 'demo'){ handleV4('demoExit', a); return; }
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

/* ───────────── Inici ───────────── */
S = load();
if (S && S.profile && (!S.plan || S.plan.v !== 3)){ var keepCreated = S.plan; S.plan = buildPlan(S.profile, (keepCreated && keepCreated.from) || today()); S.plan.v = 3; save(); }
v41Init();
v42Init();
v43Init();
cloudInit();
route();
if ('serviceWorker' in navigator && location.protocol === 'https:'){ try { navigator.serviceWorker.register('sw.js').catch(function(){}); } catch (e) {} }

// Exposat només per a proves automàtiques
window.__kalyos = { buildPlan: buildPlan, paces: paces, recScore: recScore, sleepScore: sleepScore, readiness: readiness,
  DIST: DIST, PEAK: PEAK, LONGCAP: LONGCAP, LEVELS: LEVELS, DAY_INFO: DAY_INFO, SRC: SRC, MINW: MINW,
  parseTime: parseTime, fmtPace: fmtPace, fmtTime: fmtTime, addDays: addDays, monday: monday, daysBetween: daysBetween, tr: tr };
