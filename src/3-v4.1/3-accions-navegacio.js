/* Kalyos · Versió 4.1 (disseny) · accions, navegació i arrencada. */
/* ── Accions noves ── */
function handleV41(act, a){
  switch (act){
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
      openSheet(['', 'La cursa', 'Com corres', 'Entrenaments', 'Més detalls'][n], '<div class="stepped" style="display:flex;flex-direction:column;gap:14px">' + profileForm(S.profile, false, true) + '<button type="button" class="btn" data-act="saveSec" data-v="' + n + '">Desar i recalcular el pla</button></div>');
      $$('.sheet .step').forEach(function(s){ s.classList.toggle('hidden', Number(s.getAttribute('data-step')) !== n); });
      return true;
    }
    case 'saveSec': {
      var r = readProfile(S.profile), sec = Number(a.getAttribute('data-v'));
      var errs = r.errors.filter(function(x){ return x.s === sec; });
      if (errs.length){ showErr(errs); return true; }
      if (r.p.cycle && r.p.cycleStart && (r.p.periods || []).indexOf(r.p.cycleStart) < 0) r.p.periods = (r.p.periods || []).concat([r.p.cycleStart]);
      S.profile = r.p; S.plan = buildPlan(r.p, today()); save(); weekView = null; closeSheet(); route(); buzz(15); toast('Desat. Pla recalculat: ' + S.plan.n + ' setmanes.');
      return true;
    }
    case 'textSize': UI.text = a.getAttribute('data-v'); uiSave(); route(); return true;
    case 'ckFace': {
      var q = CK[ckState.step]; ckState.d[q.k] = Number(a.getAttribute('data-v'));
      $$('.face').forEach(function(f){ f.setAttribute('aria-checked', f === a ? 'true' : 'false'); });
      setTimeout(function(){ ckState.step++; route(); }, reduced() ? 0 : 260); return true;
    }
    case 'ckNext': {
      if (CK[ckState.step].k === 'sleep'){ var hh = hoursBetween($('#ck-bed').value, $('#ck-wake').value); if (hh == null || hh < 2 || hh > 14){ toast('Revisa les hores: el son ha de durar entre 2 i 14 hores.', 'warn'); return true; } ckState.d.bed = $('#ck-bed').value; ckState.d.wake = $('#ck-wake').value; }
      ckState.step++; route(); return true;
    }
    case 'ckBack': ckState.step = Math.max(0, ckState.step - 1); route(); return true;
    case 'ckSave': {
      var dd = ckState.d, pain = Number(groupVal('ckpain') || 0);
      if ([dd.sleepQ, dd.fatigue, dd.soreness, dd.mood].some(function(v){ return !v; })){ toast('Respon totes les preguntes abans de desar.', 'warn'); return true; }
      L(today()).checkin = { sleepH: hoursBetween(dd.bed, dd.wake), bed: dd.bed, wake: dd.wake, sleepQ: dd.sleepQ, fatigue: dd.fatigue, soreness: dd.soreness, mood: dd.mood, pain: pain, painZone: pain ? groupVal('ckzone') : null };
      save(); ckState = null; buzz(20); go('avui'); toast('Check-in desat. Puntuació del dia: ' + readiness(L(today()).checkin) + '.'); return true;
    }
    case 'rpe': { var v = Number(a.getAttribute('data-v')); $('#l-rpe').value = v; $('#rpeOut').textContent = v + ' · ' + RPE_LABEL[v]; $$('.rpe button').forEach(function(b){ b.setAttribute('aria-checked', b === a ? 'true' : 'false'); }); return true; }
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
  }
  if (act === 'adjust') closeSheet(true);
  return false;
}

/* ── Navegació amb zoom des de la targeta, capçal que s'encongeix i més ── */
function route41(){
  closeSheet(true);
  var h = (location.hash || '').replace('#', '');
  var parts = h.split('/'), name = parts[0], arg = parts[1];
  if (!S || !S.profile){ if (NOPROFILE.indexOf(name) < 0) name = 'benvinguda'; }
  else if (name === 'registre' || name === 'benvinguda') name = 'avui';
  var R = { benvinguda: vBenvinguda, registre: vRegistre, avui: vAvui, entrenar: vEntrenar, menjar: vMenjar, progres: vProgres, perfil: vPerfil, ia: vIA, sessio: vSessio, checkin: vCheckin, cicle: vCicle, entrevista: vEntrevista, enquesta: vEnquesta, gracies: vGracies, aviat: vAviat }; if (typeof R42 !== 'undefined') Object.assign(R, R42);
  if (!R[name]) name = S && S.profile ? 'avui' : 'benvinguda';
  if (name !== 'checkin') ckState = null;
  var isMain = MAIN.indexOf(name) >= 0, wasMain = lastName == null || MAIN.indexOf(lastName) >= 0;
  var anim = name === lastName ? 'none' : (isMain && wasMain ? 'fade' : (isMain ? 'pop' : 'push'));
  if (anim === 'push' && ZO && Date.now() - ZO.t < 800) anim = 'zoom';
  if (name !== lastName) ivLog({ s: name + (arg ? '/' + arg : '') });
  lastName = name;
  if (isMain) prev = name;
  var html = R[name](arg);
  var v = $('#view'); v.className = isMain ? '' : 'noTabs'; v.setAttribute('data-anim', reduced() ? 'none' : anim);
  if (anim === 'zoom'){ v.style.setProperty('--ox', ZO.x + 'px'); v.style.setProperty('--oy', ZO.y + 'px'); }
  ZO = null;
  v.innerHTML = html;
  $('#tabs').classList.toggle('hidden', !isMain);
  var fab = $('#fab'); fab.classList.toggle('hidden', !isMain); fab.classList.remove('away');
  var ivOn = !!IV.active && ['entrevista', 'enquesta', 'gracies'].indexOf(name) < 0;
  $('#ivchip').classList.toggle('hidden', !ivOn); $('#app').classList.toggle('ivon', ivOn);
  var idx = -1;
  $$('#tabs a').forEach(function(a, i){ if (a.getAttribute('data-tab') === name){ a.setAttribute('aria-current', 'page'); idx = i; } else a.removeAttribute('aria-current'); });
  var ind = $('#tabs .tab-ind'); if (ind){ ind.style.opacity = idx < 0 ? 0 : 1; if (idx >= 0) ind.style.transform = 'translateX(' + (idx * 100) + '%)'; }
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ $$('circle.v[data-d]').forEach(function(c){ c.setAttribute('stroke-dasharray', c.getAttribute('data-d')); }); }); });
  countUps(anim !== 'none' && !reduced());
  if (name === 'ia'){ var sc = $('#chat'); if (sc) sc.scrollTop = sc.scrollHeight; }
  if (name === 'benvinguda') onbInit();
  // capçal compacte en baixar i botó flotant que s'amaga
  var scr = $('#view .scroll'), h1 = scr ? $('h1', scr) : null;
  if (isMain && scr && h1){
    var mb = document.createElement('div'); mb.className = 'minibar'; mb.setAttribute('aria-hidden', 'true'); mb.textContent = h1.textContent; v.appendChild(mb);
    var lastY = 0;
    scr.addEventListener('scroll', function(){ var y = scr.scrollTop; mb.classList.toggle('on', y > 70); fab.classList.toggle('away', y > lastY + 4 && y > 120); if (y < lastY - 4) fab.classList.remove('away'); lastY = y; }, { passive: true });
  }
}

/* ── Pantalla de càrrega, indicador de pestanya, lliscar enrere, sense connexió ── */
function v41Init(){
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
    if (ws){ if (e.target.checked) UI.hidden = UI.hidden.filter(function(x){ return x !== ws; }); else if (UI.hidden.indexOf(ws) < 0) UI.hidden.push(ws); uiSave(); if (lastName === 'avui') { var sc = $('#view .scroll'), y = sc ? sc.scrollTop : 0; var sheet = $('.sheet-wrap'); var keep = sheet; if (keep) keep.remove(); route(); if (keep) $('#app').appendChild(keep); } }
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
