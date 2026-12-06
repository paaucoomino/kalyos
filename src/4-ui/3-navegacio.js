/* Kalyos · Navegació entre pantalles. */
function go(h){ if (location.hash === '#' + h) route(); else location.hash = h; }
/* Tria la pantalla, la dibuixa a #view amb l'animació adequada i actualitza pestanyes i botó flotant. */
function renderView(){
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
  var html;
  try { html = R[name](arg); }
  catch (err){
    reportIssue('pantalla', err);
    html = topbar('Kalyos', 'avui') + '<div class="scroll"><div class="card warn"><h3>Aquesta pantalla no s’ha pogut obrir</h3><p class="small">Les teves dades estan bé. Hem apuntat l’error (sense dades personals) a Perfil › Informe d’errors.</p><a class="btn sm" href="#avui">Tornar a Avui</a></div></div>';
  }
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
/* Mostra la pantalla de l'adreça actual (#avui, #sessio/2026-12-06…) i hi aplica l'estat global. */
function route(){
  applyLabels();
  var h = (location.hash || '').replace('#', '').split('/')[0];
  if (h !== 'resum'){ clearTimeout(storyTimer); if (lastName === 'resum') storyI = 0; }
  if (h !== 'avui' && lastName === 'avui' && h) avuiOff = 0;
  renderView();
  var app = $('#app'), t = today();
  if (lastName === 'avui' && S && S.profile){ var rd = readiness(Lget(addDays(t, avuiOff)).checkin); app.setAttribute('data-tint', rd == null ? '' : (rd >= 67 ? 'hi' : (rd >= 34 ? 'mid' : 'lo'))); } else app.removeAttribute('data-tint');
  app.classList.toggle('fullscreen', lastName === 'directe' || lastName === 'resum');
  var old = $('#ivtask'); if (old) old.remove();
  var tb = ivTaskBar(); if (tb && ['entrevista', 'enquesta', 'gracies', 'directe', 'resum'].indexOf(lastName) < 0){ var d = document.createElement('div'); d.id = 'ivtask'; d.innerHTML = tb; app.appendChild(d); }
  applyES($('#view')); applyES($('#tabs'));
  app.classList.toggle('simple', !!UI.simple);
  document.documentElement.lang = UI.lang || 'ca';
  if (i18nOn()){ applyES($('#ivtask')); applyES($('#app')); }
}
function applyUI(){ var app = $('#app'); if (!app) return; app.classList.toggle('lg', UI.text === 'gran'); app.classList.toggle('cb', !!UI.cb); }
function uiSave(){ storeSet('kalyos-ui', JSON.stringify(UI)); applyUI(); }
function applyLabels(){
  Object.keys(RACE_LABEL0).forEach(function(k){ RACE_LABEL[k] = RACE_LABEL0[k]; });
  if (S && S.profile && S.profile.trail) RACE_LABEL[S.profile.race] = trailName(S.profile);
}
