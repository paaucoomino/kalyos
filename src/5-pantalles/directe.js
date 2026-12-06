/* Kalyos · Pantalla: directe. */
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
function say(txt){ if (!UI.voice && UI.voice !== undefined) return; if (i18nOn()) txt = tr(txt); try { if (!window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(txt); u.lang = UI.lang === 'es' ? 'es-ES' : 'ca-ES'; u.rate = 1.05; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); } catch (e) {} }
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
function liveRender(){
  var el = $('#live'); if (!el || !LIVE){ if (el && i18nOn()) applyES(el); return; }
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
  if (i18nOn()) applyES(el);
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
