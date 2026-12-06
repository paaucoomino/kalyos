/* Kalyos · Pantalla: resum-i-diari. */
function weekSummary(){
  var t = today(), m = monday(t), w = weekOf(t), st = w ? weekStats(w) : { planned: 0, done: 0, km: 0 };
  var rec = [], sl = [], meals = 0, full = 0;
  for (var d = 0; d < 7; d++){ var l = Lget(addDays(m, d)); var r = recScore(l.checkin); if (r != null) rec.push(r); if (l.checkin) sl.push(l.checkin.sleepH); if (l.meals) MEALS.forEach(function(mm){ var e = mealEval(l.meals[mm[0]]); if (e){ meals++; if (e[0] === 'Plat complet!') full++; } }); }
  var prevRec = []; for (var e2 = 7; e2 < 14; e2++){ var r2 = recScore(Lget(addDays(m, -14 + e2)).checkin); if (r2 != null) prevRec.push(r2); }
  var nw = w && S.plan.weeks[w.i + 1], key = nw ? nw.days.filter(Boolean).sort(function(a, b){ return Number(b.type === 'quality') - Number(a.type === 'quality') || b.km - a.km; })[0] : null;
  return { st: st, w: w, rec: avg(rec), prevRec: avg(prevRec), sleep: avg(sl), meals: meals, full: full, nw: nw, key: key, tip: tipToday() };
}
function vResum(){
  var x = weekSummary();
  var slides = [
    '<span class="label">Aquesta setmana</span><span class="num story-big">' + fmtNum(r1(x.st.km)) + '<small> km</small></span><p class="story-p">' + x.st.done + ' de ' + x.st.planned + ' sessions fetes.' + (x.st.planned && x.st.done >= x.st.planned ? ' Setmana completa!' : (x.st.done ? ' Cada sessió compta.' : '')) + '</p>',
    '<span class="label">Recuperació i son</span><span class="num story-big" style="color:var(--recovery)">' + (x.rec == null ? '–' : Math.round(x.rec)) + '</span><p class="story-p">Recuperació mitjana' + (x.prevRec != null && x.rec != null ? ' (' + (x.rec >= x.prevRec ? '+' : '') + Math.round(x.rec - x.prevRec) + ' respecte a la setmana anterior)' : '') + '. Has dormit ' + (x.sleep ? fmtNum(r1(x.sleep)) + ' h de mitjana.' : 'sense dades.') + '</p>',
    '<span class="label">Menjar</span><span class="num story-big" style="color:var(--carbs)">' + x.full + '<small> plats complets</small></span><p class="story-p">De ' + x.meals + ' àpats registrats.' + (x.meals ? ' Continua així.' : ' Prova de registrar-ne alguns la setmana que ve.') + '</p>',
    '<span class="label">La setmana que ve</span>' + (x.nw ? '<span class="num story-big">' + x.nw.km + '<small> km</small></span><p class="story-p">Fase: ' + esc(x.nw.phase) + (x.nw.rec ? ', setmana de descàrrega' : '') + '. Sessió clau: ' + esc(x.key ? x.key.title : '–') + '.</p>' : '<p class="story-p">Setmana de cursa. A gaudir-la!</p>') + '<p class="story-p small" style="opacity:.8">Consell: ' + esc(x.tip.t) + '</p>'
  ];
  storyI = clamp(storyI, 0, slides.length - 1);
  setTimeout(storyAuto, 0);
  return '<div class="story" id="story"><div class="sbars2">' + slides.map(function(_, i){ return '<i class="' + (i < storyI ? 'done' : (i === storyI ? 'on' : '')) + '"><b></b></i>'; }).join('') + '</div>' +
    '<div class="row" style="justify-content:space-between;padding:10px 16px 0">' + logo(28) + '<a class="icon-btn" href="#avui" aria-label="Tancar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></a></div>' +
    '<div class="story-body">' + slides[storyI] + '</div><button type="button" class="story-tap l" data-act="story" data-v="-1" aria-label="Anterior"></button><button type="button" class="story-tap r" data-act="story" data-v="1" aria-label="Següent"></button>' +
    (storyI === slides.length - 1 ? '<div style="padding:0 20px calc(var(--sab) + 24px);display:flex;flex-direction:column;gap:10px;position:relative;z-index:3"><button type="button" class="btn" data-act="shareCard" data-v="setmana">Compartir la setmana</button><a class="btn secondary" href="#avui">Tancar</a></div>' : '') + '</div>';
}
function storyAuto(){ clearTimeout(storyTimer); if (lastName !== 'resum' || storyI >= 3) return; storyTimer = setTimeout(function(){ if (lastName === 'resum'){ storyI++; route(); } }, 6000); }
function vDiari(){
  var t = today(), list = Object.keys(S.logs || {}).filter(function(d){ return S.logs[d].diary; }).sort().reverse();
  return topbar('Diari', 'perfil') + '<div class="scroll"><h1>Diari</h1><div class="card"><span class="label">Nota d’avui</span><label class="field"><textarea id="diary" placeholder="Com ha anat el dia? Què has notat?">' + esc(Lget(t).diary || '') + '</textarea></label><button type="button" class="btn sm" data-act="diarySave">Desar</button></div>' +
    list.filter(function(d){ return d !== t; }).slice(0, 30).map(function(d){ return '<div class="card" style="gap:6px"><span class="label">' + fmtLong(d) + '</span><p class="small">' + esc(S.logs[d].diary) + '</p></div>'; }).join('') + '</div>';
}
function vLesions(){
  var ev = Object.keys(S.logs || {}).filter(function(d){ var c = S.logs[d].checkin; return c && c.pain; }).sort().reverse(), by = {};
  ev.forEach(function(d){ var c = S.logs[d].checkin, z = c.painZone || 'Sense zona'; (by[z] = by[z] || []).push([d, c.pain]); });
  return topbar('Molèsties', 'perfil') + '<div class="scroll"><h1>Historial de molèsties</h1>' +
    (ev.length ? Object.keys(by).map(function(z){ return '<div class="card"><div class="row" style="justify-content:space-between"><h3>' + esc(z) + '</h3><span class="muted xs">' + by[z].length + ' dies</span></div><div class="rows">' + by[z].slice(0, 8).map(function(x){ return '<div><span style="flex:1">' + fmtLong(x[0]) + '</span><span class="xs" style="color:' + (x[1] >= 2 ? 'var(--down)' : 'var(--muted)') + '">' + ['', 'Lleu', 'Moderat', 'Fort'][x[1]] + '</span></div>'; }).join('') + '</div>' + (by[z].length >= 3 ? '<p class="small" style="color:var(--ev-mod)">Aquesta molèstia es repeteix. Et recomanem consultar un fisioterapeuta.</p>' : '') + '</div>'; }).join('')
      : '<div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Cap molèstia registrada. Que duri!</p></div>') + '</div>';
}
