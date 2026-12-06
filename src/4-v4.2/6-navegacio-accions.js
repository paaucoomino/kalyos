/* Kalyos · Versió 4.2 · desfer, navegació, accions i gestos. */
/* ── Desfer ── */
var undoT = null;
function toastUndo(msg, fn){
  var u = $('#undo'); if (!u){ u = document.createElement('div'); u.id = 'undo'; u.className = 'undo'; u.setAttribute('role', 'status'); $('#app').appendChild(u); }
  u.innerHTML = '<span>' + esc(msg) + '</span><button type="button" class="link" id="undoBtn">Desfer</button>'; u.classList.add('on');
  $('#undoBtn').onclick = function(){ u.classList.remove('on'); fn(); route(); toast('Desfet.', 'info'); };
  clearTimeout(undoT); undoT = setTimeout(function(){ u.classList.remove('on'); }, 5000);
}

/* ── Navegació ── */
var R42 = { directe: vDirecte, cursa: vCursa, puntuacio: vPuntuacio, resum: vResum, suplements: vSuplements, compra: vCompra, diari: vDiari, lesions: vLesions, premium: vAviat, privacitat: vPrivacitat, entrenador: vAviat, club: vAviat, rellotge: vAviat, quisom: vQuiSom, faq: vFAQ, resultats: vResultats, mites: vMites, informe: vInforme };
function route(){
  var h = (location.hash || '').replace('#', '').split('/')[0];
  if (h !== 'resum'){ clearTimeout(storyTimer); if (lastName === 'resum') storyI = 0; }
  if (h !== 'avui' && lastName === 'avui' && h) avuiOff = 0;
  route41();
  var app = $('#app'), t = today();
  if (lastName === 'avui' && S && S.profile){ var rd = readiness(Lget(addDays(t, avuiOff)).checkin); app.setAttribute('data-tint', rd == null ? '' : (rd >= 67 ? 'hi' : (rd >= 34 ? 'mid' : 'lo'))); } else app.removeAttribute('data-tint');
  app.classList.toggle('fullscreen', lastName === 'directe' || lastName === 'resum');
  var old = $('#ivtask'); if (old) old.remove();
  var tb = ivTaskBar(); if (tb && ['entrevista', 'enquesta', 'gracies', 'directe', 'resum'].indexOf(lastName) < 0){ var d = document.createElement('div'); d.id = 'ivtask'; d.innerHTML = tb; app.appendChild(d); }
  applyES($('#view')); applyES($('#tabs'));
}

/* ── Accions ── */
function shareGo(kind){
  var c = shareCanvas(kind);
  c.toBlob(function(b){
    try { var f = new File([b], 'kalyos-' + kind + '.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })){ navigator.share({ files: [f], title: 'Kalyos' }).catch(function(){}); return; } } catch (e) {}
    toast('Mantén premuda la imatge per desar-la.', 'info');
  });
}
function handleV42(act, a){
  var t = today(), p = S && S.profile;
  switch (act){
    case 'ckFace': { var list = ckState.quick ? CK_QUICK : CK, q = list[ckState.step]; ckState.d[q.k] = Number(a.getAttribute('data-v')); $$('.face').forEach(function(f){ f.setAttribute('aria-checked', f === a ? 'true' : 'false'); }); buzz(10); setTimeout(function(){ ckState.step++; route(); }, reduced() ? 0 : 260); return true; }
    case 'ckNext': {
      var lst = ckState.quick ? CK_QUICK : CK, k = lst[ckState.step].k;
      if (k === 'sleep'){ var hh = hoursBetween($('#ck-bed').value, $('#ck-wake').value); if (hh == null || hh < 2 || hh > 14){ toast('Revisa les hores: el son ha de durar entre 2 i 14 hores.', 'warn'); return true; } ckState.d.bed = $('#ck-bed').value; ckState.d.wake = $('#ck-wake').value; }
      if (k === 'rhr'){ var r = $('#ck-rhr').value; if (r && (r < 30 || r > 120)){ toast('Revisa el pols: entre 30 i 120.', 'warn'); return true; } ckState.d.rhr = r; }
      ckState.step++; route(); return true;
    }
    case 'ckSkipRhr': ckState.d.rhr = ''; ckState.step++; route(); return true;
    case 'ckQuick': ckState.quick = true; ckState.step = 0; route(); return true;
    case 'ckBack': ckState.step = Math.max(0, ckState.step - 1); route(); return true;
    case 'bzone': ckState.d.pain = Number(groupVal('ckpain') || ckState.d.pain || 1); ckState.d.painZone = a.getAttribute('data-v'); buzz(10); route(); return true;
    case 'ckSave': {
      var dd = ckState.d, quick = ckState.quick, pain = quick ? 0 : Number(groupVal('ckpain') || 0);
      var need = quick ? [dd.sleepQ, dd.mood] : [dd.sleepQ, dd.fatigue, dd.soreness, dd.stress, dd.mood];
      if (need.some(function(v){ return !v; })){ toast('Respon totes les preguntes abans de desar.', 'warn'); return true; }
      L(t).checkin = { sleepH: hoursBetween(dd.bed, dd.wake), bed: dd.bed, wake: dd.wake, sleepQ: dd.sleepQ, fatigue: quick ? 3 : dd.fatigue, soreness: quick ? 3 : dd.soreness, stress: quick ? null : dd.stress, mood: dd.mood, rhr: dd.rhr ? Number(dd.rhr) : null, pain: pain, painZone: pain ? dd.painZone : null, quick: quick };
      save(); ckState = null; buzzOk(); go('avui'); toast('Check-in desat. Puntuació del dia: ' + readiness(L(t).checkin) + '.'); return true;
    }
    case 'dayOff': { var v = Number(a.getAttribute('data-v')); avuiOff = v === 0 ? 0 : clamp(avuiOff + v, -14, 14); route(); return true; }
    case 'bell': { var ns = notifications(); openSheet('Notificacions', ns.length ? '<div style="display:flex;flex-direction:column;gap:10px">' + ns.map(function(n){ return '<a class="card tap row" style="flex-direction:row;gap:12px;align-items:center" href="' + n.href + '">' + sIcon(n.ic, 22) + '<div style="min-width:0"><b style="font-size:15px">' + esc(n.t) + '</b><p class="xs muted">' + esc(n.d) + '</p></div></a>'; }).join('') + '</div>' : '<p class="small muted">No tens res pendent. Tot al dia!</p>'); return true; }
    case 'illEnd': p.illness = null; save(); route(); toast('Benvingut de nou! Tornem al pla.'); return true;
    case 'illStart': p.illness = t; save(); go('avui'); toast('Mode malaltia activat: 3 dies de descans i després suau.', 'info'); return true;
    case 'vacEnd': p.vacation = null; save(); route(); toast('Pla reprès.'); return true;
    case 'vacSheet': openSheet('Vacances', '<p class="small muted">Durant aquests dies el pla queda en pausa.</p><div class="row" style="gap:10px"><label class="field">Des de<input type="date" id="vac-from" value="' + t + '"></label><label class="field">Fins a<input type="date" id="vac-to" value="' + addDays(t, 6) + '"></label></div><button type="button" class="btn" data-act="vacSave">Pausar el pla</button>'); return true;
    case 'vacSave': { var f = $('#vac-from').value, to = $('#vac-to').value; if (!f || !to || to < f){ toast('Revisa les dates.', 'warn'); return true; } p.vacation = { from: f, to: to }; save(); closeSheet(); go('avui'); toast('Bones vacances! El pla torna el ' + fmtDay(addDays(to, 1)) + '.'); return true; }
    case 'guideNext': UI.guide = (UI.guide || 0) + 1; uiSave(); route(); return true;
    case 'propYes': { var kind = a.getAttribute('data-v'); p.propDone = p.propDone || {}; p.propDone[monday(t)] = kind; if (kind === 'faster'){ p.paceAdj = (Number(p.paceAdj) || 0) + 3; S.plan.paces = paces(p); } else p.lighterWeek = monday(addDays(t, 7)); save(); route(); buzzOk(); toast(kind === 'faster' ? 'Ritmes actualitzats: 3 s/km més ràpids.' : 'La setmana que ve serà un 15 % més lleugera.'); return true; }
    case 'propNo': p.propDone = p.propDone || {}; p.propDone[monday(t)] = 'no'; save(); route(); return true;
    case 'proClose': UI.proDay = t; uiSave(); route(); return true;
    case 'hideCycle': if (UI.hidden.indexOf('cicle') < 0) UI.hidden.push('cicle'); uiSave(); route(); toastUndo('Cicle amagat d’Avui.', function(){ UI.hidden = UI.hidden.filter(function(x){ return x !== 'cicle'; }); uiSave(); }); return true;
    case 'testSheet': openSheet('Test de nivell', '<p class="small muted">Corre tan ràpid com puguis mantenir de manera constant, després d’escalfar 15 minuts.</p><div class="small muted">Distància</div>' + chipGroup('tdist', [['3', '3 km'], ['5', '5 km'], ['10', '10 km']], String(p.testDist || 5)) + '<label class="field">Temps<input type="text" id="t-time" class="num-in" placeholder="24:30" value="' + (p.testTime ? fmtTime(p.testTime) : '') + '"></label><button type="button" class="btn" data-act="testSave">Afinar els ritmes</button>'); return true;
    case 'testSave': { var tm = parseTime($('#t-time').value), dist = Number(groupVal('tdist') || 5); if (!tm || tm / dist < 150 || tm / dist > 600){ toast('Revisa el temps del test.', 'warn'); return true; } p.testTime = tm; p.testDist = dist; S.plan.paces = paces(p); save(); closeSheet(); route(); buzzOk(); toast('Ritmes afinats amb el test.'); return true; }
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
    case 'raceResult': { var rr = $('#rc-time').value.trim(); if (!parseTime(rr)){ toast('Escriu el temps com 1:48:30.', 'warn'); return true; } p.raceResult = rr; save(); route(); confetti(); buzzOk(); return true; }
    case 'copyPace': { var rp = racePlan(), txt = 'Ritme per km · ' + RACE_LABEL[p.race] + ' · objectiu ' + fmtTime(rp.goal) + '\n' + rp.rows.map(function(r){ return 'Km ' + r[0] + ': ' + fmtPace(r[1]) + ' (' + fmtTime(r[2]) + ')'; }).join('\n'); copyText(txt); return true; }
    case 'copyReport': copyText(reportText()); return true;
    case 'shareCard': shareSheet(a.getAttribute('data-v') || 'setmana'); return true;
    case 'shareGo': shareGo(a.getAttribute('data-v')); return true;
    case 'story': { storyI += Number(a.getAttribute('data-v')); if (storyI > 3){ storyI = 0; go('avui'); return true; } storyI = Math.max(0, storyI); route(); return true; }
    case 'recipe': { var rc = RECIPES[Number(a.getAttribute('data-v'))]; openSheet(rc.n, '<div style="display:flex;flex-direction:column;gap:12px"><span class="xs muted">' + rc.t + ' min' + (rc.a.length ? ' · conté ' + rc.a.join(', ').toLowerCase() : '') + '</span><div class="card" style="gap:6px"><span class="label">Ingredients</span>' + rc.ing.map(function(x){ return '<span class="small">· ' + esc(x) + '</span>'; }).join('') + '</div><p class="small">' + esc(rc.s) + '</p><button type="button" class="btn" data-act="shopAdd" data-v="' + RECIPES.indexOf(rc) + '">Afegir a la llista de la compra</button></div>'); return true; }
    case 'shopAdd': { var r2 = RECIPES[Number(a.getAttribute('data-v'))]; S.shopping = S.shopping || []; r2.ing.forEach(function(x){ if (!S.shopping.some(function(y){ return y.n === x; })) S.shopping.push({ n: x, ok: false }); }); save(); closeSheet(); toast('Afegit a la llista de la compra.'); return true; }
    case 'shopClear': { var bk = S.shopping; S.shopping = []; save(); route(); toastUndo('Llista buidada.', function(){ S.shopping = bk; save(); }); return true; }
    case 'mealRepeat': { var m = a.getAttribute('data-m'), idx = Number(a.getAttribute('data-i')), prevM = [], seen = {}; for (var j = 1; j <= 14; j++){ var lm = Lget(addDays(t, -j)).meals, x = lm && lm[m]; if (x && x.text && !seen[x.text]){ seen[x.text] = 1; prevM.push(x); } } var pick = prevM[idx]; if (pick){ var lg = L(t); lg.meals = lg.meals || {}; lg.meals[m] = { text: pick.text, tags: (pick.tags || []).slice() }; openMeal = null; save(); route(); var e = mealEval(lg.meals[m]); toast(e ? e[0] : 'Desat.', 'ok'); } return true; }
    case 'plateEx': openSheet('Exemples per al plat', '<div style="display:flex;flex-direction:column;gap:12px">' + [['carbs', 'Hidrats', 'var(--carbs)'], ['protein', 'Proteïna', 'var(--protein)'], ['veg', 'Verdura i fruita', 'var(--up)']].map(function(g){ return '<div class="card" style="gap:6px"><span class="label" style="color:' + g[2] + '">' + g[1] + '</span><span class="small">' + PLATE_EX[g[0]].join(' · ') + '</span></div>'; }).join('') + '</div>'); return true;
    case 'gelCalc': openSheet('Calculadora de gels', '<label class="field">Durada prevista (minuts)<input type="number" id="g-min" class="num-in" min="20" max="400" value="' + Math.max(60, (sessionFor(t) || {}).min || 90) + '"></label><button type="button" class="btn" data-act="gelGo">Calcular</button><div id="g-out" class="card hidden"></div><p class="muted xs">Basat en les recomanacions de 30–60 g/h fins a 2,5 h i fins a 90 g/h en esforços més llargs.</p>'); return true;
    case 'gelGo': { var mn = Number($('#g-min').value) || 0, gph = mn < 60 ? 0 : (mn <= 150 ? 45 : 75), tot = Math.round(gph * Math.max(0, mn - 30) / 60), gels = Math.ceil(tot / 25); var o = $('#g-out'); o.classList.remove('hidden'); o.innerHTML = gph ? '<span class="num" style="font-size:36px">' + gels + ' gels</span><span class="small">Uns ' + tot + ' g d’hidrats (' + gph + ' g/h), començant als 30–45 min i amb aigua.</span>' : '<span class="small">Menys d’una hora: n’hi ha prou amb aigua.</span>'; return true; }
    case 'cafCalc': { var w = p.weight || 65; openSheet('Calculadora de cafeïna', '<div class="card" style="align-items:center;text-align:center"><span class="num" style="font-size:40px">' + Math.round(3 * w) + '–' + Math.round(6 * w) + ' mg</span><span class="small muted">3–6 mg/kg · uns 60 min abans</span></div><p class="small">Equivalent aproximat: ' + Math.round(3 * w / 80) + '–' + Math.round(6 * w / 80) + ' cafès espresso (uns 80 mg cadascun, varia molt). Prova-ho primer en un entrenament i evita-la a la tarda si et costa dormir.</p>' + evBadge('alta') + '<button type="button" class="link" data-act="sources" data-keys="caffeine" data-ev="alta">Fonts ›</button>'); return true; }
    case 'diarySave': L(t).diary = $('#diary').value.trim(); save(); a.classList.add('saved'); toast('Nota desada.'); return true;
    case 'fav': { var id = a.getAttribute('data-id'); UI.favs = UI.favs || []; var ix = UI.favs.indexOf(id); if (ix >= 0) UI.favs.splice(ix, 1); else UI.favs.push(id); uiSave(); route(); buzz(10); return true; }
    case 'quiz': quizState = { qs: weekQuiz(), i: 0, ok: 0, ans: null }; openSheet('Qüestionari de la setmana', quizHtml()); return true;
    case 'quizAns': { var q = quizState.qs[quizState.i], an = Number(a.getAttribute('data-v')); quizState.ans = an; if (an === q[2]){ quizState.ok++; buzzOk(); } else buzzWarn(); $('.sheet .sheet-body') ? $('.sheet .sheet-body').innerHTML = quizHtml() : openSheet('Qüestionari de la setmana', quizHtml()); return true; }
    case 'quizNext': quizState.i++; quizState.ans = null; if ($('.sheet .sheet-body')) $('.sheet .sheet-body').innerHTML = quizHtml(); else openSheet('Qüestionari de la setmana', quizHtml()); return true;
    case 'flip': var fon = a.classList.toggle('on'); a.setAttribute('aria-pressed', fon ? 'true' : 'false'); var fb = a.querySelector('.flip-b'), ff = a.querySelector('.flip-f'); if (fb) fb.setAttribute('aria-hidden', fon ? 'false' : 'true'); if (ff) ff.setAttribute('aria-hidden', fon ? 'true' : 'false'); buzz(8); return true;
    case 'planPick': UI.plan = a.getAttribute('data-v'); uiSave(); route(); return true;
    case 'trial': if (!UI.trial){ UI.trial = t; uiSave(); route(); confetti(); toast('Prova de 14 dies activada (simulació).'); } return true;
    case 'watch': { var b = a.getAttribute('data-v'); UI.watch = UI.watch === b ? null : b; uiSave(); route(); if (UI.watch) toast(b + ' connectat (simulació).'); return true; }
    case 'lang': UI.lang = a.getAttribute('data-v'); uiSave(); route(); return true;
    case 'savePrefs': { p.diet = groupVal('pdiet') || 'omnivora'; p.trainTime = $('#p-train').value || '19:00'; p.reminderTime = $('#p-rem').value || '08:00'; var mt = {}; $$('[data-mt]').forEach(function(i){ mt[i.getAttribute('data-mt')] = i.value; }); p.mealTimes = mt; p.early = $('#p-early').checked; save(); a.classList.add('saved'); buzzOk(); toast('Preferències desades.'); setTimeout(route, 600); return true; }
    case 'saveBody': { var bg = groupVal('pbody') || ''; p.bodyGoal = bg || null; p.age = $('#p-age').value ? Number($('#p-age').value) : null; p.sex = groupVal('psex') || null; save(); a.classList.add('saved'); buzzOk(); toast(bg ? 'Objectiu desat. Menjar ja ho té en compte.' : 'Desat.'); setTimeout(route, 600); return true; }
    case 'backup': {
      var code = ''; try { code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) {}
      openSheet('Còpia de seguretat', '<p class="small muted">Copia aquest codi i guarda’l. Per recuperar les dades en un altre mòbil, enganxa’l a sota.</p><label class="field"><textarea id="bk-code" readonly style="height:90px;font-size:11px">' + code + '</textarea></label><button type="button" class="btn sm secondary" data-act="bkCopy">Copiar el codi</button><label class="field">Importar un codi<textarea id="bk-in" style="height:70px" placeholder="Enganxa aquí el codi"></textarea></label><button type="button" class="btn sm" data-act="bkImport">Importar</button>'); return true;
    }
    case 'bkCopy': copyText($('#bk-code').value); return true;
    case 'bkImport': { try { var obj = JSON.parse(decodeURIComponent(escape(atob($('#bk-in').value.trim())))); if (!obj.profile) throw 0; S = obj; save(); closeSheet(); go('avui'); toast('Dades importades.'); } catch (e) { toast('El codi no és vàlid.', 'warn'); } return true; }
    case 'taskDone': case 'taskSkip': { var ia = IV.active; if (ia){ ia.tasks = ia.tasks || []; ia.tasks.push({ i: ia.tasks.length, ms: act === 'taskDone' ? Date.now() - (ia.taskStart || Date.now()) : null, ok: act === 'taskDone' }); ia.taskStart = Date.now(); ivSave(); buzz(15); route(); } return true; }
    case 'fabMenu': openSheet('Què vols fer?', '<div class="fabmenu">' + [['sessio/' + t, 'Registrar la sessió', 'easy'], [p && p.cycle ? 'cicle' : 'perfil', 'Registrar la regla', 'race'], ['ia', 'Pregunta a Kalyos', 'quality']].map(function(x){ return '<a class="card tap row" href="#' + x[0] + '" style="flex-direction:row;gap:12px;align-items:center">' + sIcon(x[2], 22) + '<span style="font-weight:600">' + x[1] + '</span></a>'; }).join('') + '<button type="button" class="card tap row" data-act="feedback" style="flex-direction:row;gap:12px;align-items:center">' + sIcon('rest', 22) + '<span style="font-weight:600">Enviar una opinió</span></button></div>'); return true;
    case 'feedback': openSheet('La teva opinió', '<p class="small muted">Què milloraries o què no funciona? Ens ajuda moltíssim.</p><label class="field"><textarea id="fb" placeholder="Escriu aquí"></textarea></label><button type="button" class="btn" data-act="fbSend">Enviar</button>'); return true;
    case 'fbSend': { var fb = $('#fb').value.trim(); if (!fb){ toast('Escriu alguna cosa.', 'warn'); return true; } S.feedback = (S.feedback || []).concat([{ d: t, s: lastName, t: fb }]); save(); ivLog({ a: 'feedback', txt: fb }); closeSheet(); toast('Gràcies per la teva opinió!'); return true; }
  }
  return false;
}
function copyText(txt){
  var ok = function(){ toast('Copiat.'); };
  try { if (navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(ok, function(){ fallbackCopy(txt); }); return; } } catch (e) {}
  fallbackCopy(txt);
}
function fallbackCopy(txt){ var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Copiat.'); } catch (e) { toast('No s’ha pogut copiar.', 'warn'); } ta.remove(); }

/* ── Inici v4.2: menú del botó flotant, gestos, xecs ── */
function v42Init(){
  var fab = $('#fab');
  if (fab){ fab.setAttribute('aria-label', 'Accions ràpides'); fab.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); handleV42('fabMenu', fab); }, true); }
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
