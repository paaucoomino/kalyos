/* Kalyos · Accions dels botons (data-act). Cada acció apareix una sola vegada.
   Retorna true si l'ha gestionada; si no, la gestiona el clic general de 9-inici.js. */
function handleAction(act, a){
  var t = today(), p = S && S.profile;
  switch (act){
    case 'onbNext': { var sl = $('#slides'), i = Math.round(sl.scrollLeft / sl.clientWidth); if (i < 2) sl.scrollTo({ left: (i + 1) * sl.clientWidth, behavior: reduced() ? 'auto' : 'smooth' }); else go('registre'); return true; }
    case 'slide': { var s2 = $('#slides'); s2.scrollTo({ left: Number(a.getAttribute('data-v')) * s2.clientWidth, behavior: reduced() ? 'auto' : 'smooth' }); return true; }
    case 'regBack': if (regStep > 1) setStep(regStep - 1); else go('benvinguda'); return true;
    case 'regNext': {
      var r = readProfile({}); var errs = r.errors.filter(function(x){ return x.s === regStep; });
      if (errs.length) return showErr(errs), true;
      if (regStep < 4){ buzz(8); setStep(regStep + 1); return true; }
      var rest = r.errors.filter(function(x){ return x.s <= 4; });
      if (rest.length){ setStep(rest[0].s); showErr(rest.filter(function(x){ return x.s === regStep; })); return true; }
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
    case 'closeSheet': closeSheet(); return true;
    case 'sources': {
      var keys = (a.getAttribute('data-keys') || '').split(',').filter(Boolean);
      openSheet('Fonts científiques', '<div style="display:flex;flex-direction:column;gap:14px">' + evBadge(a.getAttribute('data-ev') || 'alta') + keys.map(function(k){ var s = SRC[k]; return s ? '<div class="card" style="gap:6px"><b style="font-size:15px;line-height:21px">' + esc(s.t) + '</b><span class="muted xs">' + esc(s.c) + '</span><a class="link" href="' + s.u + '" target="_blank" rel="noopener" style="min-height:32px">Obrir l’article ›</a></div>' : ''; }).join('') + '<p class="muted xs">Estudis i consensos internacionals, sobretot de PubMed. No substitueixen un professional sanitari.</p></div>');
      return true;
    }
    case 'widgets': {
      openSheet('Widgets d’Avui', '<p class="muted small" style="margin-bottom:8px">Tria què vols veure a la pantalla Avui.</p><div class="rows">' + WIDGETS.map(function(wd){ return '<label style="min-height:48px"><span style="flex:1;font-weight:600">' + wd[1] + '</span><span class="switch"><input type="checkbox" data-wsw="' + wd[0] + '"' + (shown(wd[0]) ? ' checked' : '') + '><span></span></span></label>'; }).join('') + '</div>');
      return true;
    }
    case 'editSec': {
      var n = Number(a.getAttribute('data-v'));
      openSheet(['', 'L’objectiu', 'Com corres', 'Entrenaments', 'La teva salut', 'Més detalls'][n], '<div class="stepped" style="display:flex;flex-direction:column;gap:14px">' + profileForm(S.profile, false, true) + '<button type="button" class="btn" data-act="saveSec" data-v="' + n + '">Desar i recalcular el pla</button></div>');
      $$('.sheet .step').forEach(function(s){ s.classList.toggle('hidden', Number(s.getAttribute('data-step')) !== n); });
      return true;
    }
    case 'saveSec': if (Number(a.getAttribute('data-v')) === 5) S.profile.detailsDone = true;
      {
      var r = readProfile(S.profile), sec = Number(a.getAttribute('data-v'));
      var errs = r.errors.filter(function(x){ return x.s === sec; });
      if (errs.length){ showErr(errs); return true; }
      if (r.p.cycle && r.p.cycleStart && (r.p.periods || []).indexOf(r.p.cycleStart) < 0) r.p.periods = (r.p.periods || []).concat([r.p.cycleStart]);
      S.profile = r.p; S.plan = buildPlan(r.p, today()); save(); weekView = null; closeSheet(); route(); buzz(15); toast('Desat. Pla recalculat: ' + S.plan.n + ' setmanes.');
      return true;
    }
    case 'textSize': UI.text = a.getAttribute('data-v'); uiSave(); route(); return true;
    case 'ckFace': { var list = ckState.quick ? CK_QUICK : CK, q = list[ckState.step]; ckState.d[q.k] = Number(a.getAttribute('data-v')); $$('.face').forEach(function(f){ f.setAttribute('aria-checked', f === a ? 'true' : 'false'); }); buzz(10); setTimeout(function(){ ckState.step++; route(); }, reduced() ? 0 : 260); return true; }
    case 'ckNext': {
      var lst = ckState.quick ? CK_QUICK : CK, k = lst[ckState.step].k;
      if (k === 'sleep'){ var hh = hoursBetween($('#ck-bed').value, $('#ck-wake').value); if (hh == null || hh < 2 || hh > 14){ toast('Revisa les hores: el son ha de durar entre 2 i 14 hores.', 'warn'); return true; } ckState.d.bed = $('#ck-bed').value; ckState.d.wake = $('#ck-wake').value; }
      if (k === 'rhr'){ var rhr = $('#ck-rhr').value; if (rhr && (Number(rhr) < 30 || Number(rhr) > 120)){ toast('Revisa el pols: entre 30 i 120.', 'warn'); return true; } ckState.d.rhr = rhr; var hv = $('#ck-hrv').value; if (hv && (Number(hv) < HRV_MIN || Number(hv) > HRV_MAX)){ toast('Revisa la VFC: entre 5 i 250 ms.', 'warn'); return true; } ckState.d.hrv = hv; }
      ckState.step++; route(); return true;
    }
    case 'ckBack': ckState.step = Math.max(0, ckState.step - 1); route(); return true;
    case 'ckSave': {
      var dd = ckState.d, quick = ckState.quick, pain = Number(groupVal('ckpain') || 0);
      var need = quick ? [dd.mood] : [dd.sleepQ, dd.fatigue, dd.soreness, dd.stress, dd.mood];
      if (need.some(function(v){ return !v; })){ toast('Respon totes les preguntes abans de desar.', 'warn'); return true; }
      L(t).checkin = { sleepH: hoursBetween(dd.bed, dd.wake), bed: dd.bed, wake: dd.wake, sleepQ: quick ? (dd.mood >= 4 ? 4 : 3) : dd.sleepQ, fatigue: quick ? 6 - dd.mood : dd.fatigue, soreness: quick ? 3 : dd.soreness, stress: quick ? null : dd.stress, mood: dd.mood, rhr: dd.rhr ? Number(dd.rhr) : null, pain: pain, painZone: pain ? dd.painZone : null, quick: quick };
      if (dd.hrv) setHrv(t, dd.hrv, 'manual'); else if (Lget(t).hrv && Lget(t).hrv.src === 'manual') delete L(t).hrv;
      save(); ckState = null; buzzOk(); go('avui'); toast('Check-in desat. Puntuació del dia: ' + readiness(L(t).checkin) + '.'); return true;
    }
    case 'rpe': { var rv = Number(a.getAttribute('data-v')); $('#l-rpe').value = String(rv); $('#rpeOut').textContent = rv + ' · ' + RPE_LABEL[rv]; $$('.rpe button').forEach(function(b){ b.setAttribute('aria-checked', b === a ? 'true' : 'false'); }); return true; }
    case 'adjustSheet': {
      openSheet('Ajustar la sessió d’avui', '<p class="muted small">Si avui no et trobes bé, canviar la sessió a temps evita perdre’n moltes després.</p><div style="display:flex;flex-direction:column;gap:10px;margin-top:6px">' +
        '<button type="button" class="btn secondary" data-act="adjust" data-v="reduce">Fer-ne una sèrie o un bloc menys</button><button type="button" class="btn secondary" data-act="adjust" data-v="easy">Canviar-la per un rodatge suau</button><button type="button" class="btn secondary" data-act="adjust" data-v="rest">Descansar avui</button>' +
        (Lget(today()).adjust ? '<button type="button" class="btn" data-act="adjust" data-v="">Tornar a la sessió original</button>' : '') + '</div>');
      return true;
    }
    case 'selWeek': weekView = Number(a.getAttribute('data-v')); entView = 'setmana'; route(); return true;
    case 'entView': entView = a.getAttribute('data-v'); route(); return true;
    case 'calMove': calOffset += Number(a.getAttribute('data-v')); route(); return true;
    case 'prange': prange = a.getAttribute('data-v'); tipText = ''; route(); return true;
    case 'tip': { tipText = a.getAttribute('data-v'); var tl = $('#tipline'); if (tl){ tl.textContent = tipText; tl.classList.add('on'); } else toast(tipText, 'info'); return true; }
    case 'ask': { var e = KB.filter(function(x){ return x.id === a.getAttribute('data-id'); })[0]; askKB(e.q, e.id); return true; }
    case 'ckSkipRhr': ckState.d.rhr = ''; ckState.d.hrv = ''; ckState.step++; route(); return true;
    case 'ckQuick': UI.ckFull = false; uiSave(); ckState.quick = true; ckState.step = 0; route(); return true;
    case 'bzone': ckState.d.pain = Number(groupVal('ckpain') || ckState.d.pain || 1); ckState.d.painZone = a.getAttribute('data-v'); buzz(10); route(); return true;
    case 'dayOff': { var off = Number(a.getAttribute('data-v')); avuiOff = off === 0 ? 0 : clamp(avuiOff + off, -14, 14); route(); return true; }
    case 'bell': { var ns = notifications(); openSheet('Notificacions', ns.length ? '<div style="display:flex;flex-direction:column;gap:10px">' + ns.map(function(n){ return '<a class="card tap row" style="flex-direction:row;gap:12px;align-items:center" href="' + n.href + '">' + sIcon(n.ic, 22) + '<div style="min-width:0"><b style="font-size:15px">' + esc(n.t) + '</b><p class="xs muted">' + esc(n.d) + '</p></div></a>'; }).join('') + '</div>' : '<p class="small muted">No tens res pendent. Tot al dia!</p>'); return true; }
    case 'illEnd': p.illness = null; save(); route(); toast('Benvingut de nou! Tornem al pla.'); return true;
    case 'illStart': p.illness = t; save(); go('avui'); toast('Mode malaltia activat: 3 dies de descans i després suau.', 'info'); return true;
    case 'vacEnd': p.vacation = null; save(); route(); toast('Pla reprès.'); return true;
    case 'vacSheet': openSheet('Vacances', '<p class="small muted">Durant aquests dies el pla queda en pausa.</p><div class="row" style="gap:10px"><label class="field">Des de<input type="date" id="vac-from" value="' + t + '"></label><label class="field">Fins a<input type="date" id="vac-to" value="' + addDays(t, 6) + '"></label></div><button type="button" class="btn" data-act="vacSave">Pausar el pla</button>'); return true;
    case 'vacSave': { var f = $('#vac-from').value, to = $('#vac-to').value; if (!f || !to || to < f){ toast('Revisa les dates.', 'warn'); return true; } p.vacation = { from: f, to: to }; save(); closeSheet(); go('avui'); toast('Bones vacances! El pla torna el ' + fmtDay(addDays(to, 1)) + '.'); return true; }
    case 'guideNext': UI.guide = (UI.guide || 0) + 1; uiSave(); route(); return true;
    case 'propYes': { var kind = a.getAttribute('data-v'); p.propDone = p.propDone || {}; p.propDone[monday(t)] = kind; if (kind === 'faster'){ p.paceAdj = (Number(p.paceAdj) || 0) + 3; syncFitness(); } else p.lighterWeek = monday(addDays(t, 7)); save(); route(); buzzOk(); toast(kind === 'faster' ? 'Ritmes actualitzats: 3 s/km més ràpids.' : 'La setmana que ve serà un 15 % més lleugera.'); return true; }
    case 'propNo': p.propDone = p.propDone || {}; p.propDone[monday(t)] = 'no'; save(); route(); return true;
    case 'proClose': UI.proDay = t; uiSave(); route(); return true;
    case 'hideCycle': if (UI.hidden.indexOf('cicle') < 0) UI.hidden.push('cicle'); uiSave(); route(); toastUndo('Cicle amagat d’Avui.', function(){ UI.hidden = UI.hidden.filter(function(x){ return x !== 'cicle'; }); uiSave(); }); return true;
    case 'testSheet': openSheet('Test de nivell', '<p class="small muted">Corre tan ràpid com puguis mantenir de manera constant, després d’escalfar 15 minuts.</p><div class="small muted">Distància</div>' + chipGroup('tdist', [['3', '3 km'], ['5', '5 km'], ['10', '10 km']], String(p.recent && [3, 5, 10].indexOf(p.recent.dist) >= 0 ? p.recent.dist : 5)) + '<label class="field">Temps<input type="text" id="t-time" class="num-in" placeholder="24:30" value=""></label><button type="button" class="btn" data-act="testSave">Afinar els ritmes</button><button type="button" class="link" data-act="csSheet">Més precís: test de velocitat crítica (2 proves) ›</button>'); return true;
    case 'csSheet': {
      var c0 = p.cs || {};
      openSheet('Test de velocitat crítica', '<p class="small muted">Dues proves a tope, en dies diferents i després d’escalfar 15 minuts: una curta, d’uns 3 minuts, i una llarga, d’uns 10–12 minuts. Per exemple, 1.200 m i 3.600 m en una pista. Amb les dues calculem la teva velocitat crítica, el ritme que separa l’esforç que pots mantenir del que no.</p>' +
        '<div class="row" style="gap:10px"><label class="field">Prova curta (m)<input type="number" id="cs-d1" class="num-in" inputmode="numeric" min="400" max="3000" value="' + (c0.d1 || 1200) + '"></label><label class="field">Temps<input type="text" id="cs-t1" class="num-in" placeholder="4:30" value="' + (c0.t1 ? fmtTime(c0.t1) : '') + '"></label></div>' +
        '<div class="row" style="gap:10px"><label class="field">Prova llarga (m)<input type="number" id="cs-d2" class="num-in" inputmode="numeric" min="1500" max="6000" value="' + (c0.d2 || 3600) + '"></label><label class="field">Temps<input type="text" id="cs-t2" class="num-in" placeholder="15:00" value="' + (c0.t2 ? fmtTime(c0.t2) : '') + '"></label></div>' +
        '<button type="button" class="btn" data-act="csSave">Calcular els ritmes</button><button type="button" class="link" data-act="sources" data-keys="cs,mmss" data-ev="moderada">Fonts ›</button>');
      return true;
    }
    case 'csSave': {
      var cs = { d1: Number($('#cs-d1').value), t1: parseTime($('#cs-t1').value), d2: Number($('#cs-d2').value), t2: parseTime($('#cs-t2').value), date: t };
      if (!critSpeed(cs)){ toast('Revisa les proves: la curta ha de durar uns 2–5 min, la llarga uns 8–20 min, i la llarga ha de ser més lenta per quilòmetre.', 'warn'); return true; }
      p.cs = cs; save(); syncFitness(); closeSheet(); route(); buzzOk(); toast('Ritmes calculats amb la teva velocitat crítica.'); return true;
    }
    case 'testSave': { var tm = parseTime($('#t-time').value), dist = Number(groupVal('tdist') || 5); if (!tm || tm / dist < 150 || tm / dist > 600){ toast('Revisa el temps del test.', 'warn'); return true; } p.recent = { dist: dist, time: tm, date: t }; save(); syncFitness(); closeSheet(); route(); buzzOk(); toast('Ritmes afinats amb el test.'); return true; }
    case 'missMove': { var from = a.getAttribute('data-date'), to2 = a.getAttribute('data-to'); S.moves = S.moves || {}; S.moves[to2] = { from: from, kind: 'move' }; L(from).missHandled = true; save(); route(); toastUndo('Sessió moguda al ' + fmtDay(to2).toLowerCase() + '.', function(){ delete S.moves[to2]; L(from).missHandled = false; save(); }); return true; }
    case 'missLeave': { var d0 = a.getAttribute('data-date'); L(d0).skipped = true; L(d0).missHandled = true; save(); route(); toastUndo('D’acord, la deixem estar.', function(){ L(d0).skipped = false; L(d0).missHandled = false; save(); }); return true; }
    case 'swapSheet': {
      var d1 = a.getAttribute('data-date'), mon = monday(d1), opts = [];
      for (var i = 0; i < 7; i++){ var dx = addDays(mon, i); if (dx !== d1 && dx >= t && dx < p.raceDate && !Lget(dx).done){ var sx = sessionFor(dx); opts.push('<button type="button" class="card tap row" style="flex-direction:row;justify-content:space-between;align-items:center" data-act="swapDo" data-a="' + d1 + '" data-b="' + dx + '"><span style="font-weight:600">' + fmtDay(dx) + '</span><span class="xs muted">' + esc(sx ? sx.title : 'Descans') + '</span></button>'); } }
      openSheet('Canviar de dia', opts.length ? '<p class="small muted">Tria el dia. Si ja hi havia una sessió, s’intercanvien.</p><div style="display:flex;flex-direction:column;gap:8px">' + opts.join('') + '</div><p class="xs muted">Evita posar dues sessions dures seguides.</p>' : '<p class="small muted">Aquesta setmana no queden dies lliures.</p>'); return true;
    }
    case 'swapDo': { var A = a.getAttribute('data-a'), B = a.getAttribute('data-b'); S.moves = S.moves || {}; var sa = S.moves[A] ? S.moves[A].from : A, sb = S.moves[B] ? S.moves[B].from : B; S.moves[B] = { from: sa, kind: 'swap' }; S.moves[A] = { from: sb, kind: 'swap' }; save(); closeSheet(); go('entrenar'); toast('Fet: sessió moguda al ' + fmtDay(B).toLowerCase() + '.'); return true; }
    case 'crossDo': L(a.getAttribute('data-date')).adjust = 'cross'; save(); route(); toast('Canviat per bici o natació suau.'); return true;
    case 'crossUndo': L(a.getAttribute('data-date')).adjust = null; save(); route(); return true;
    case 'liveStart': liveStart(a.getAttribute('data-date')); return true;
    case 'strengthLive': liveStart(a.getAttribute('data-date'), 'strength'); return true;
    case 'livePause': if (LIVE){ if (LIVE.paused){ LIVE.paused = false; LIVE.t0 = Date.now(); } else { LIVE.acc = liveElapsedStep(); LIVE.paused = true; } buzz(20); liveRender(); } return true;
    case 'liveSkip': if (LIVE){ liveNext(true); } return true;
    case 'liveStop': liveEnd(false); return true;
    case 'raceResult': { var rr = $('#rc-time').value.trim(); if (!parseTime(rr)){ toast('Escriu el temps com 1:48:30.', 'warn'); return true; } p.raceResult = rr; if (DIST[p.race] && isRaceGoal(p) && !p.trail && p.raceDate <= t) p.recent = { dist: DIST[p.race], time: parseTime(rr), date: p.raceDate }; save(); syncFitness(); route(); confetti(); buzzOk(); return true; }
    case 'copyPace': { var rp = racePlan(), txt = 'Ritme per km · ' + RACE_LABEL[p.race] + ' · objectiu ' + fmtTime(rp.goal) + '\n' + rp.rows.map(function(r){ return 'Km ' + r[0] + ': ' + fmtPace(r[1]) + ' (' + fmtTime(r[2]) + ')'; }).join('\n'); copyText(txt); return true; }
    case 'copyReport': copyText(reportText()); return true;
    case 'shareCard': shareSheet(a.getAttribute('data-v') || 'setmana'); return true;
    case 'shareGo': shareGo(a.getAttribute('data-v')); return true;
    case 'story': { storyI += Number(a.getAttribute('data-v')); if (storyI > 3){ storyI = 0; go('avui'); return true; } storyI = Math.max(0, storyI); route(); return true; }
    case 'recipe': { var rc = RECIPES[Number(a.getAttribute('data-v'))]; openSheet(rc.n, '<div style="display:flex;flex-direction:column;gap:12px"><span class="xs muted">' + rc.t + ' min' + (rc.a.length ? ' · conté ' + rc.a.join(', ').toLowerCase() : '') + '</span><div class="card" style="gap:6px"><span class="label">Ingredients</span>' + rc.ing.map(function(x){ return '<span class="small">· ' + esc(x) + '</span>'; }).join('') + '</div><p class="small">' + esc(rc.s) + '</p><button type="button" class="btn" data-act="shopAdd" data-v="' + RECIPES.indexOf(rc) + '">Afegir a la llista de la compra</button></div>'); return true; }
    case 'shopAdd': { var r2 = RECIPES[Number(a.getAttribute('data-v'))]; S.shopping = S.shopping || []; r2.ing.forEach(function(x){ if (!S.shopping.some(function(y){ return y.n === x; })) S.shopping.push({ n: x, ok: false }); }); save(); closeSheet(); toast('Afegit a la llista de la compra.'); return true; }
    case 'shopClear': { var bk = S.shopping; S.shopping = []; save(); route(); toastUndo('Llista buidada.', function(){ S.shopping = bk; save(); }); return true; }
    case 'mealRepeat': { var m = a.getAttribute('data-m'), idx = Number(a.getAttribute('data-i')), prevM = [], seen = {}; for (var j = 1; j <= 14; j++){ var lm = Lget(addDays(t, -j)).meals, x = lm && lm[m]; if (x && x.text && !seen[x.text]){ seen[x.text] = 1; prevM.push(x); } } var pick = prevM[idx]; if (pick){ var lg = L(t); lg.meals = lg.meals || {}; lg.meals[m] = { text: pick.text, tags: (pick.tags || []).slice() }; openMeal = null; save(); route(); var ev = mealEval(lg.meals[m]); toast(ev ? ev[0] : 'Desat.', 'ok'); } return true; }
    case 'plateEx': openSheet('Exemples per al plat', '<div style="display:flex;flex-direction:column;gap:12px">' + [['carbs', 'Hidrats', 'var(--carbs)'], ['protein', 'Proteïna', 'var(--protein)'], ['veg', 'Verdura i fruita', 'var(--up)']].map(function(g){ return '<div class="card" style="gap:6px"><span class="label" style="color:' + g[2] + '">' + g[1] + '</span><span class="small">' + PLATE_EX[g[0]].join(' · ') + '</span></div>'; }).join('') + '</div>'); return true;
    case 'gelCalc': openSheet('Calculadora de gels', '<label class="field">Durada prevista (minuts)<input type="number" id="g-min" class="num-in" min="20" max="400" value="' + Math.max(60, (sessionFor(t) || {}).min || 90) + '"></label><button type="button" class="btn" data-act="gelGo">Calcular</button><div id="g-out" class="card hidden"></div><p class="muted xs">Basat en les recomanacions de 30–60 g/h fins a 2,5 h i fins a 90 g/h en esforços més llargs.</p>'); return true;
    case 'gelGo': { var mn = Number($('#g-min').value) || 0, gph = mn < 60 ? 0 : (mn <= 150 ? 45 : 75), tot = Math.round(gph * Math.max(0, mn - 30) / 60), gels = Math.ceil(tot / 25); var o = $('#g-out'); o.classList.remove('hidden'); o.innerHTML = gph ? '<span class="num" style="font-size:36px">' + gels + ' gels</span><span class="small">Uns ' + tot + ' g d’hidrats (' + gph + ' g/h), començant als 30–45 min i amb aigua.</span>' : '<span class="small">Menys d’una hora: n’hi ha prou amb aigua.</span>'; return true; }
    case 'cafCalc': {
      if (H().repro === 'embaras'){ openSheet('Cafeïna', '<p class="small">Durant l’embaràs, la recomanació és no superar els 200 mg de cafeïna al dia en total (uns 2 cafès) i no fer-la servir per rendir.</p>' + evBadge('alta') + '<button type="button" class="link" data-act="sources" data-keys="efsacaf" data-ev="alta">Font ›</button>'); return true; }
      if (hf('cor') || hf('pit')){ openSheet('Cafeïna', '<p class="small">Amb problemes de cor o de pressió arterial, consulta el teu metge abans de fer servir cafeïna per rendir.</p>'); return true; }
      var w = p.weight || 65; openSheet('Calculadora de cafeïna', '<div class="card" style="align-items:center;text-align:center"><span class="num" style="font-size:40px">' + Math.round(3 * w) + '–' + Math.round(6 * w) + ' mg</span><span class="small muted">3–6 mg/kg · uns 60 min abans</span></div><p class="small">Equivalent aproximat: ' + Math.round(3 * w / 80) + '–' + Math.round(6 * w / 80) + ' cafès espresso (uns 80 mg cadascun, varia molt). Prova-ho primer en un entrenament i evita-la a la tarda si et costa dormir.</p>' + evBadge('alta') + '<button type="button" class="link" data-act="sources" data-keys="caffeine" data-ev="alta">Fonts ›</button>'); return true;
    }
    case 'diarySave': L(t).diary = $('#diary').value.trim(); save(); a.classList.add('saved'); toast('Nota desada.'); return true;
    case 'fav': { var id = a.getAttribute('data-id'); UI.favs = UI.favs || []; var ix = UI.favs.indexOf(id); if (ix >= 0) UI.favs.splice(ix, 1); else UI.favs.push(id); uiSave(); route(); buzz(10); return true; }
    case 'quiz': quizState = { qs: weekQuiz(), i: 0, ok: 0, ans: null }; openSheet('Qüestionari de la setmana', quizHtml()); return true;
    case 'quizAns': { var qz = quizState.qs[quizState.i], an = Number(a.getAttribute('data-v')); quizState.ans = an; if (an === qz[2]){ quizState.ok++; buzzOk(); } else buzzWarn(); $('.sheet .sheet-body') ? $('.sheet .sheet-body').innerHTML = quizHtml() : openSheet('Qüestionari de la setmana', quizHtml()); return true; }
    case 'quizNext': quizState.i++; quizState.ans = null; if ($('.sheet .sheet-body')) $('.sheet .sheet-body').innerHTML = quizHtml(); else openSheet('Qüestionari de la setmana', quizHtml()); return true;
    case 'flip': var fon = a.classList.toggle('on'); a.setAttribute('aria-pressed', fon ? 'true' : 'false'); var fb = a.querySelector('.flip-b'), ff = a.querySelector('.flip-f'); if (fb) fb.setAttribute('aria-hidden', fon ? 'false' : 'true'); if (ff) ff.setAttribute('aria-hidden', fon ? 'true' : 'false'); buzz(8); return true;
    case 'planPick': UI.plan = a.getAttribute('data-v'); uiSave(); route(); return true;
    case 'trial': if (!UI.trial){ UI.trial = t; uiSave(); route(); confetti(); toast('Prova de 14 dies activada (simulació).'); } return true;
    case 'watch': { var b = a.getAttribute('data-v'); UI.watch = UI.watch === b ? null : b; uiSave(); route(); if (UI.watch) toast(b + ' connectat (simulació).'); return true; }
    case 'lang': UI.lang = a.getAttribute('data-v'); uiSave(); loadLang(UI.lang, route); return true;
    case 'savePrefs': { p.diet = groupVal('pdiet') || 'omnivora'; p.trainTime = $('#p-train').value || '19:00'; p.reminderTime = $('#p-rem').value || '08:00'; var mt = {}; $$('[data-mt]').forEach(function(i){ mt[i.getAttribute('data-mt')] = i.value; }); p.mealTimes = mt; p.early = $('#p-early').checked; save(); a.classList.add('saved'); buzzOk(); toast('Preferències desades.'); setTimeout(route, 600); return true; }
    case 'saveBody': {
      var blk = bodyGoalBlocked(Object.assign({}, p, { height: $('#p-height') && $('#p-height').value ? Number($('#p-height').value) : p.height }));
      if ($('#p-height') && $('#p-height').value) p.height = Number($('#p-height').value);
      var bg = groupVal('pbody') || '';
      if (bg && blk){ toast(blk, 'warn'); return true; }
      if (bg === 'perdre' && p.weight && p.height && bmiOf(p) < 20){ toast('Amb el teu IMC no és recomanable perdre pes.', 'warn'); return true; }
      p.bodyGoal = bg || null; p.age = $('#p-age').value ? Number($('#p-age').value) : null; p.sex = groupVal('psex') || null; save(); a.classList.add('saved'); buzzOk(); toast(bg ? 'Objectiu desat. Menjar ja ho té en compte.' : 'Desat.'); setTimeout(route, 600); return true;
    }
    case 'backup': {
      var code = ''; try { code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) {}
      openSheet('Còpia de seguretat', '<p class="small muted">Copia aquest codi i guarda’l. Per recuperar les dades en un altre mòbil, enganxa’l a sota.</p><label class="field"><textarea id="bk-code" readonly style="height:90px;font-size:11px">' + code + '</textarea></label><button type="button" class="btn sm secondary" data-act="bkCopy">Copiar el codi</button><label class="field">Importar un codi<textarea id="bk-in" style="height:70px" placeholder="Enganxa aquí el codi"></textarea></label><button type="button" class="btn sm" data-act="bkImport">Importar</button>'); return true;
    }
    case 'bkCopy': UI.lastBackup = t; uiSave(); copyText($('#bk-code').value); return true;
    case 'bkImport': { try { var obj = JSON.parse(decodeURIComponent(escape(atob($('#bk-in').value.trim())))); var mg = migrateData(obj); if (mg.error) throw 0; if (mg.newer){ toast('Aquest codi és d’una versió més nova de Kalyos. Actualitza l’app i torna-ho a provar.', 'warn'); return true; } S = mg.data; DATA_NEWER = false; save(); closeSheet(); go('avui'); toast('Dades importades.'); } catch (e) { toast('El codi no és vàlid.', 'warn'); } return true; }
    case 'taskDone': case 'taskSkip': { var ia = IV.active; if (ia){ ia.tasks = ia.tasks || []; ia.tasks.push({ i: ia.tasks.length, ms: act === 'taskDone' ? Date.now() - (ia.taskStart || Date.now()) : null, ok: act === 'taskDone' }); ia.taskStart = Date.now(); ivSave(); buzz(15); route(); } return true; }
    case 'feedback': openSheet('La teva opinió', '<p class="small muted">Què milloraries o què no funciona? Ens ajuda moltíssim.</p><label class="field"><textarea id="fb" placeholder="Escriu aquí"></textarea></label><button type="button" class="btn" data-act="fbSend">Enviar</button>'); return true;
    case 'fbSend': { var fb = $('#fb').value.trim(); if (!fb){ toast('Escriu alguna cosa.', 'warn'); return true; } S.feedback = (S.feedback || []).concat([{ d: t, s: lastName, t: fb }]); save(); ivLog({ a: 'feedback', txt: fb }); closeSheet(); toast('Gràcies per la teva opinió!'); return true; }
    case 'ckFull': UI.ckFull = true; uiSave(); ckState.quick = false; ckState.step = 0; route(); return true;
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
    case 'fabMenu': {
      openSheet('Què vols fer?', '<div class="fabmenu">' + [['sessio/' + t, 'Registrar la sessió', 'easy'], [p && p.cycle ? 'cicle' : 'perfil', 'Registrar la regla', 'race'], ['ia', 'Pregunta a Kalyos', 'quality']].map(function(x){ return '<a class="card tap row" href="#' + x[0] + '" style="flex-direction:row;gap:12px;align-items:center">' + sIcon(x[2], 22) + '<span style="font-weight:600">' + x[1] + '</span></a>'; }).join('') + '<button type="button" class="card tap row" data-act="importAct" style="flex-direction:row;gap:12px;align-items:center">' + sIcon('long', 22) + '<span style="font-weight:600">Importar del rellotge (GPX o TCX)</span></button><button type="button" class="card tap row" data-act="feedback" style="flex-direction:row;gap:12px;align-items:center">' + sIcon('rest', 22) + '<span style="font-weight:600">Enviar una opinió</span></button></div>');
      return true;
    }
    case 'importAct': closeSheet(); importPick(); return true;
    case 'importSave': { var d = importData; if (!d) return true; L(d.date).done = { km: d.km, min: d.min || Math.round(d.km * 6), rpe: Number(groupVal('imprpe') || 5), src: 'import' }; save(); syncFitness(); importData = null; closeSheet(); route(); buzzOk(); toast('Sessió importada: ' + fmtNum(d.km) + ' km.'); return true; }
    case 'adaptSeen': UI.adaptSeen = monday(today()); uiSave(); route(); return true;
    case 'detailsNo': UI.detailsAsk = true; uiSave(); route(); return true;
    case 'menuWeek': menuWeek = clamp(menuWeek + Number(a.getAttribute('data-v')), 0, 1); route(); return true;
    case 'menuShop': {
      var wm = weekMenu(addDays(monday(today()), 7 * menuWeek)), added = 0; S.shopping = S.shopping || [];
      wm.forEach(function(x){ [x.dinar, x.sopar].forEach(function(r){ if (r) r.ing.forEach(function(i){ if (!S.shopping.some(function(y){ return y.n === i; })){ S.shopping.push({ n: i, ok: false }); added++; } }); }); });
      save(); buzzOk(); toast(added + ' ingredients afegits a la llista.'); go('compra'); return true;
    }
    case 'ivNotes': {
      var last = IV.list[IV.list.length - 1]; if (!last) return true;
      var notes = {}; $$('[data-note]').forEach(function(t){ var v = t.value.trim(); if (v) notes[t.getAttribute('data-note')] = v; });
      last.notes = notes; last.dirty = true; ivSave(); ivSync(); buzzOk(); toast(CLOUD.ready ? 'Notes desades al registre comú.' : 'Notes desades en aquest mòbil.'); return true;
    }
    case 'cloudReload': CLOUD.list = null; cloudLoad(); route(); return true;
    case 'ivCopyText': { var d = ivDataNow(); copyText(d.map(ivText).join('\n\n')); return true; }
    case 'ivCopyCsv': copyText(ivCsv(ivDataNow())); return true;
    case 'errReport': {
      var n = errorLog().length;
      openSheet('Informe d’errors', n ? '<p class="small">L’app ha apuntat ' + n + (n === 1 ? ' problema' : ' problemes') + ' en aquest mòbil. L’informe només diu què ha fallat al codi: no inclou el teu nom, les teves dades ni res del que has escrit, i no s’envia sol.</p><pre class="errlog" tabindex="0">' + esc(errorReport()) + '</pre><button type="button" class="btn sm" data-act="errCopy">Copiar l’informe</button><button type="button" class="btn sm secondary" data-act="errClear">Esborrar-lo</button>' : '<p class="small">No s’ha apuntat cap error. Si en passa algun, el veuràs aquí per poder-nos-el enviar si vols.</p>');
      return true;
    }
    case 'errCopy': copyText(errorReport()); return true;
    case 'errClear': storeSet(ERR_KEY, null); closeSheet(); route(); toast('Informe esborrat.'); return true;
    case 'adjust': closeSheet(true); return false;
  }
  return false;
}
