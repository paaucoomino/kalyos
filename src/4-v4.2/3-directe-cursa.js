/* Kalyos · Versió 4.2 · sessió en directe, pla de cursa i predicció. */
/* ── Sessió en directe ── */
var LIVE = null, liveTimer = null, wakeLock = null;
var WARMUP_EX = ['Skipping suau', 'Talons al cul', 'Passes laterals', 'Rectes progressives'];
function liveSteps(s){
  var steps = [], P = S.plan.paces;
  s.blocks.forEach(function(b){
    var mm = /(\d+)\s*min/.exec(b.d || ''), reps = /^(\d+)\s*[×x]\s*(.+)$/.exec(b.n);
    if (/^Escalfament/.test(b.n)){
      var wm = mm ? Number(mm[1]) : 12;
      if (s.type === 'quality'){ steps.push({ n: 'Escalfament suau', sec: (wm - 4) * 60, z: 'Z1', pace: 'Molt suau' }); WARMUP_EX.forEach(function(x){ steps.push({ n: x, sec: 60, z: 'Z2', pace: 'Exercici tècnic' }); }); }
      else steps.push({ n: 'Escalfament', sec: wm * 60, z: 'Z1', pace: 'Molt suau' });
    } else if (/^Tornada|^Trot/.test(b.n)) steps.push({ n: b.n, sec: (mm ? Number(mm[1]) : 10) * 60, z: 'Z1', pace: 'Molt suau' });
    else if (reps && /min|m$|km/.test(b.n) && !/rectes/.test(b.n)){
      var n = Number(reps[1]), what = reps[2], ws;
      var dm = /([\d,.]+)\s*(km|m)\b/.exec(what), wmin = /(\d+)\s*min/.exec(what);
      var pv = b.pace && /(\d+):(\d+)/.exec(b.pace), pace = pv ? Number(pv[1]) * 60 + Number(pv[2]) : P.thr;
      if (dm){ var km = parseFloat(dm[1].replace(',', '.')) / (dm[2] === 'm' ? 1000 : 1); ws = Math.round(km * pace); } else ws = (wmin ? Number(wmin[1]) : 1) * 60;
      var rm = /(\d+)\s*(s|min)/.exec(b.d || ''), rs = rm ? Number(rm[1]) * (rm[2] === 'min' ? 60 : 1) : 120;
      for (var i = 0; i < n; i++){ steps.push({ n: 'Sèrie ' + (i + 1) + ' de ' + n, sec: ws, z: b.z, pace: b.pace || '', work: true }); if (i < n - 1) steps.push({ n: 'Recuperació', sec: rs, z: 'Z1', pace: 'Trot molt suau', rest: true }); }
    } else if (/rectes/.test(b.n)){ for (var j = 0; j < 6; j++){ steps.push({ n: 'Recta ' + (j + 1) + ' de 6', sec: 20, z: 'Z4', pace: 'Progressiva', work: true }); steps.push({ n: 'Recupera caminant', sec: 40, z: 'Z1', pace: '', rest: true }); } }
    else {
      var kmb = /min/.test(b.d || '') ? 0 : (parseFloat(b.d) || 0), pv2 = b.pace && /(\d+):(\d+)/.exec(b.pace), pc = pv2 ? Number(pv2[1]) * 60 + Number(pv2[2]) : P.easy;
      steps.push({ n: b.n, sec: Math.round(kmb ? kmb * pc : (mm ? Number(mm[1]) * 60 : (s.min || 30) * 60)), z: b.z || 'Z2', pace: b.pace || '', km: kmb });
    }
  });
  return steps;
}
function strengthSteps(date){
  var steps = [];
  STRENGTH_LV[strengthLevel(date)].forEach(function(x){ var sets = Number((/^(\d+)/.exec(x[1]) || [0, 3])[1]); for (var i = 0; i < sets; i++){ steps.push({ n: x[0], sec: 40, z: 'Z4', pace: x[1] + ' · sèrie ' + (i + 1) + ' de ' + sets, work: true }); steps.push({ n: 'Descans', sec: 20, z: 'Z1', pace: '', rest: true }); } });
  steps.pop(); return steps;
}
function say(txt){ if (!UI.voice && UI.voice !== undefined) return; try { if (!window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(txt); u.lang = UI.lang === 'es' ? 'es-ES' : 'ca-ES'; u.rate = 1.05; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); } catch (e) {} }
function liveStart(date, kind){
  var s = sessionFor(date);
  var steps = kind === 'strength' ? strengthSteps(date) : liveSteps(s);
  LIVE = { date: date, kind: kind || 'run', title: kind === 'strength' ? 'Força · nivell ' + (strengthLevel(date) + 1) : s.title, steps: steps, i: 0, t0: Date.now(), acc: 0, paused: false, started: Date.now(), cd: steps[0] && steps[0].work ? 3 : 0, lastHyd: 0, total: steps.reduce(function(a, x){ return a + x.sec; }, 0) };
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function(l){ wakeLock = l; }).catch(function(){}); } catch (e) {}
  go('directe');
  say((kind === 'strength' ? 'Comencem la força. ' : 'Comencem. ') + steps[0].n);
}
function liveElapsedStep(){ return LIVE.acc + (LIVE.paused ? 0 : (Date.now() - LIVE.t0) / 1000); }
function liveNext(skip){
  var L0 = LIVE; L0.i++; L0.acc = 0; L0.t0 = Date.now();
  if (L0.i >= L0.steps.length){ liveEnd(true); return; }
  var st = L0.steps[L0.i];
  if (st.work){ L0.cd = 3; }
  buzz(st.work ? [60, 60, 60] : [120]);
  say(st.n + (st.pace && /\d/.test(st.pace) && !/sèrie/.test(st.pace) ? '. Ritme ' + st.pace.replace('/km', ' per quilòmetre') : ''));
  liveRender();
}
function liveEnd(finished){
  if (!LIVE) return;
  var mins = Math.max(1, Math.round((Date.now() - LIVE.started) / 60000)), d = LIVE.date, kind = LIVE.kind;
  clearInterval(liveTimer); liveTimer = null; try { if (wakeLock) wakeLock.release(); } catch (e) {} wakeLock = null;
  LIVE = null;
  if (kind === 'strength'){ L(d).strengthDone = true; save(); go('sessio/' + d); toast('Força feta. Molt bé!', 'ok'); buzzOk(); return; }
  S.liveResult = { date: d, min: mins }; save();
  if (finished){ say('Sessió acabada. Molt bona feina.'); buzzOk(); }
  go('sessio/' + d);
  toast(finished ? 'Sessió acabada: ' + mins + ' min. Ara registra els km i l’esforç.' : 'Sessió aturada: ' + mins + ' min.', 'info');
}
function vDirecte(){
  if (!LIVE) return topbar('Sessió en directe', 'avui') + '<div class="scroll"><p class="muted">No hi ha cap sessió en marxa.</p></div>';
  setTimeout(function(){ if (!liveTimer) liveTimer = setInterval(liveTick, 250); liveRender(); }, 0);
  return '<div class="live" id="live"><div class="live-top"><button type="button" class="icon-btn" data-act="liveStop" aria-label="Acabar la sessió"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><span class="live-title">' + esc(LIVE.title) + '</span><span class="live-tot num" id="lv-tot"></span></div>' +
    '<div class="live-mid"><div class="live-ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="10"/><circle id="lv-ring" cx="100" cy="100" r="90" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 566" transform="rotate(-90 100 100)"/></svg>' +
    '<div class="live-c"><span id="lv-name" class="live-name"></span><span id="lv-time" class="live-time num" aria-live="off"></span><span id="lv-pace" class="live-pace"></span></div></div>' +
    '<div class="live-next" id="lv-next"></div><div class="live-cd num hidden" id="lv-cd" aria-live="assertive"></div><div class="live-hyd hidden" id="lv-hyd" role="status">Hora de prendre hidrats: 20–30 g (un gel o uns dàtils) i aigua.</div></div>' +
    '<div class="live-btns"><button type="button" class="lbtn" data-act="liveSkip" aria-label="Saltar el bloc"><svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M5 5l10 7-10 7zM17 5h2v14h-2z"/></svg></button><button type="button" class="lbtn big" data-act="livePause" id="lv-pause" aria-label="Pausa"></button><button type="button" class="lbtn" data-act="liveStop" aria-label="Acabar"><svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF"><rect x="6" y="6" width="12" height="12" rx="2"/></svg></button></div></div>';
}
var LIVE_BG = { Z1: '#16203F', Z2: '#1E2E66', Z3: '#2B47A8', Z4: '#3F63D9', Z5: '#6E86E8' };
function liveRender(){
  var el = $('#live'); if (!el || !LIVE) return;
  var st = LIVE.steps[LIVE.i], e = liveElapsedStep(), rem = Math.max(0, st.sec - e);
  var done = LIVE.steps.slice(0, LIVE.i).reduce(function(a, x){ return a + x.sec; }, 0) + Math.min(e, st.sec);
  el.style.background = LIVE.cd > 0 ? '#0A0B0D' : (LIVE_BG[st.z] || '#1E2E66');
  $('#lv-name').textContent = st.n; $('#lv-time').textContent = fmtTime(rem); $('#lv-pace').textContent = st.pace || '';
  $('#lv-tot').textContent = fmtTime((Date.now() - LIVE.started) / 1000);
  $('#lv-ring').setAttribute('stroke-dasharray', (566 * done / LIVE.total).toFixed(1) + ' 566');
  var nx = LIVE.steps[LIVE.i + 1]; $('#lv-next').innerHTML = nx ? 'Després: <b>' + esc(nx.n) + '</b> · ' + fmtTime(nx.sec) : 'Últim bloc';
  $('#lv-pause').innerHTML = LIVE.paused ? '<svg width="30" height="30" viewBox="0 0 24 24" fill="#0A0B0D"><path d="M7 4l13 8-13 8z"/></svg>' : '<svg width="30" height="30" viewBox="0 0 24 24" fill="#0A0B0D"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  $('#lv-pause').setAttribute('aria-label', LIVE.paused ? 'Continuar' : 'Pausa');
  el.classList.toggle('rest', !!st.rest);
}
function liveTick(){
  if (!LIVE){ clearInterval(liveTimer); liveTimer = null; return; }
  if (lastName !== 'directe') return;
  if (LIVE.cd > 0 && !LIVE.paused){
    var cdEl = $('#lv-cd'), sec = Math.ceil(LIVE.cd);
    cdEl.classList.remove('hidden'); if (cdEl.textContent !== String(sec)){ cdEl.textContent = sec; buzz(40); say(String(sec)); }
    LIVE.cd -= 0.25; LIVE.t0 = Date.now(); LIVE.acc = 0;
    if (LIVE.cd <= 0){ cdEl.classList.add('hidden'); say('Ara!'); buzz([80, 40, 80]); }
    liveRender(); return;
  }
  var st = LIVE.steps[LIVE.i];
  if (!LIVE.paused && liveElapsedStep() >= st.sec){ liveNext(); return; }
  var tot = (Date.now() - LIVE.started) / 60000, hy = $('#lv-hyd');
  if (LIVE.kind === 'run' && LIVE.total > 3600 && tot >= 30 && Math.floor(tot / 30) > LIVE.lastHyd){ LIVE.lastHyd = Math.floor(tot / 30); hy.classList.remove('hidden'); say('Hora de prendre hidrats'); buzz([100, 80, 100]); setTimeout(function(){ if (hy) hy.classList.add('hidden'); }, 9000); }
  liveRender();
}

/* ── Pla de cursa ── */
var RACE_CHECK = ['Dorsal i imperdibles', 'Sabatilles provades en tirades llargues', 'Roba provada, segons la previsió del temps', 'Gels o menjar per a la cursa, provats abans', 'Rellotge carregat', 'Recorregut i avituallaments revisats', 'Com arribaràs a la sortida i a quina hora', 'Esmorzar decidit i provat'];
function racePlan(){
  var p = S.profile, P = S.plan.paces, D = DIST[p.race], pred = prediction();
  var goal = pred ? pred.sec : P.goal, rp = goal / D, km = Math.floor(D), half = D / 2, rows = [], cum = 0;
  for (var k = 1; k <= km; k++){ var pc = k <= half ? rp + 3 : rp - 3 * (half / (D - half)); cum += pc; rows.push([k, pc, cum]); }
  if (D > km){ var rest = D - km; cum += rest * (rp - 3); rows.push([fmtNum(r1(D)), rp - 3, cum]); }
  var gels = []; if (goal > 3600){ var every = 40 * 60, tt = every; while (tt < goal - 600){ gels.push(Math.round(tt / rp)); tt += every; } }
  return { goal: goal, rows: rows, gels: gels };
}
function vCursa(){
  var p = S.profile, t = today(), dl = daysBetween(t, p.raceDate), rp = racePlan(), start = p.raceTime || '09:00';
  var bfast = hmin(start) - 180, bf = pad(Math.floor((bfast + 1440) % 1440 / 60)) + ':' + pad((bfast + 1440) % 60);
  var checks = p.raceChecks || {};
  var after = t >= p.raceDate;
  var h = topbar('Pla de cursa', prev) + '<div class="scroll">' +
    '<div class="card hero race-hero" style="align-items:center;text-align:center;gap:6px">' + sIcon('race', 34, 'var(--cycle)') + '<span class="muted small">' + RACE_LABEL[p.race] + ' · ' + fmtLong(p.raceDate) + '</span><span class="num" style="font-size:64px;line-height:1">' + (after ? '✓' : Math.max(0, dl)) + '</span><span class="muted small">' + (after ? 'Cursa feta' : (dl === 1 ? 'dia' : 'dies')) + '</span></div>';
  if (after){
    var pred = prediction();
    h += '<div class="card"><span class="label">El teu resultat</span><div class="row" style="gap:10px"><label class="field">Temps final<input type="text" id="rc-time" class="num-in" placeholder="1:48:30" value="' + esc(p.raceResult || '') + '"></label><button type="button" class="btn sm" style="width:auto;margin-top:22px" data-act="raceResult">Desar</button></div>' +
      (p.raceResult && pred ? '<p class="small">' + (parseTime(p.raceResult) <= pred.sec ? 'Has millorat la predicció en ' + fmtTime(pred.sec - parseTime(p.raceResult)) + '. Enhorabona!' : 'La predicció era ' + fmtTime(pred.sec) + '. Cada cursa és un aprenentatge.') + '</p>' : '') +
      (p.raceResult ? '<button type="button" class="btn sm secondary" data-act="shareCard" data-v="cursa">Compartir el resultat</button>' : '') + '</div>' +
      '<div class="card"><span class="label">Pròxim objectiu</span><p class="small">' + (p.race === '5K' ? 'Et proposem un 10K d’aquí a 10–12 setmanes.' : (p.race === '10K' ? 'Et proposem una mitja marató d’aquí a 12–14 setmanes, o millorar el 10K.' : 'Després d’una mitja o una marató, deixa 3–4 setmanes de rodatges suaus abans d’un pla nou.')) + '</p><a class="btn sm" href="#perfil">Triar el pròxim objectiu</a></div>';
    return h + '</div>';
  }
  h += '<div class="card"><span class="label">Llista de comprovació</span><div class="rows">' + RACE_CHECK.map(function(x, i){ return '<label style="min-height:44px;cursor:pointer"><input type="checkbox" class="rchk" data-i="' + i + '"' + (checks[i] ? ' checked' : '') + '><span style="flex:1">' + x + '</span></label>'; }).join('') + '</div></div>' +
    '<div class="card"><span class="label">Hora de sortida i esmorzar</span><div class="row" style="gap:12px"><label class="field">Sortida<input type="time" id="rc-start" value="' + start + '"></label><div class="field">Esmorzar<span class="num" style="font-size:28px;color:var(--text);padding-top:8px">' + bf + '</span></div></div><p class="small">Esmorzar conegut, ric en hidrats i amb poca fibra, unes 3 hores abans: ' + esc(food('pre')) + '. Prova’l abans en una tirada llarga.</p></div>';
  if (p.race === '21K' || p.race === '42K') h += '<div class="card"><span class="label">Càrrega d’hidrats · 1–2 dies abans</span><p class="small">Unes 10 g d’hidrats per kg al dia: amb el teu pes, ' + (p.noNumbers ? 'hidrats a tots els àpats i berenars' : 'uns ' + Math.round(10 * (p.weight || 65) / 10) * 10 + ' g') + '. Exemples: arròs amb pollastre, pasta amb tomàquet, pa amb melmelada, plàtans, sucs. Poca fibra i poc greix.</p>' + evBadge('alta') + '<button type="button" class="link" data-act="sources" data-keys="nutri,carbs" data-ev="alta">Fonts ›</button></div>';
  h += '<div class="card"><span class="label">La nit d’abans</span><p class="small">Prepara-ho tot (dorsal, roba, gels) i sopa el que ja coneixes. Si dorms malament per nervis, tranquil: és normal i la nit important és la de dos dies abans.</p></div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Ritme per km · objectiu ' + fmtTime(rp.goal) + '</span><button type="button" class="link xs" style="min-height:28px" data-act="copyPace">Copiar</button></div><p class="muted xs">Primera meitat 3 s/km més lenta i segona una mica més ràpida.</p>' +
    '<div class="ptable" tabindex="0" role="region" aria-label="Ritme per quilòmetre">' + rp.rows.map(function(r){ return '<span class="num">' + r[0] + '</span><span class="num">' + fmtPace(r[1]) + '</span><span class="num">' + fmtTime(r[2]) + '</span>'; }).join('') + '</div></div>' +
    (rp.gels.length ? '<div class="card"><span class="label">Pla de gels</span><p class="small">Un gel (uns 25 g d’hidrats) amb aigua als km: <b>' + rp.gels.join(', ') + '</b>. Practica-ho a les tirades llargues.</p></div>' : '') +
  '</div>';
  return h;
}

/* ── Predicció ── */
function prediction(){
  var p = S.profile, P = S.plan.paces, D = DIST[p.race], t = today(), rs = [];
  for (var i = 1; i <= 28; i++){ var d = addDays(t, -i), l = Lget(d).done, s = sessionFor(d); if (l && s && s.type === 'quality') rs.push(l.rpe); }
  var base = p.testTime ? p.testTime * Math.pow(D / p.testDist, 1.06) : P.goal;
  if (!rs.length && !p.testTime) return null;
  var adj = rs.length ? clamp((7 - avg(rs)) * 0.01, -0.03, 0.03) : 0;
  var sec = base * (1 - adj);
  return { sec: sec, conf: p.testTime && rs.length >= 3 ? 'mitjana' : 'baixa', n: rs.length };
}
