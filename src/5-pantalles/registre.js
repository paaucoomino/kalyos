/* Kalyos · Pantalla: registre. */
function vRegistre(){
  var t = today();
  var rd0 = addDays(t, 70); rd0 = addDays(rd0, 6 - dow(rd0));
  var p = { race: '10K', raceDate: rd0, goal: '', level: 'intermedi', baseKm: null, weight: null, days: 4, longDay: 6, cycle: false, cycleLen: 28, allergies: [] };
  regStep = 1;
  return '<div class="scroll stepped" style="gap:20px">' +
    '<div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="regBack" style="padding:0">‹ Enrere</button><span class="muted xs" id="regCount">Pas 1 de 4</span></div>' +
    '<div class="progress" aria-hidden="true"><i id="regBar" style="width:25%"></i></div>' +
    '<h1 id="regTitle">' + REG_TITLES[0] + '</h1>' +
    profileForm(p, true, true) +
    '<div style="display:flex;flex-direction:column;gap:10px;margin-top:auto"><button type="button" class="btn" data-act="regNext" id="regNext">Següent</button>' +
    '<p class="muted" style="text-align:center;font-size:12px;line-height:16px">Kalyos és una app de benestar, no un producte sanitari.</p></div></div>';
}
function profileForm(p, isNew, stepped){
  var t = today(), min = addDays(t, 14), max = addDays(t, 210), h = p.health || {}, gt = p.goalType || 'cursa', race = gt === 'cursa' || gt === 'muntanya';
  var sec = function(n, label, body){ return '<div class="step' + (stepped && n > 1 ? ' hidden' : '') + '" data-step="' + n + '" style="display:flex;flex-direction:column;gap:12px"><div class="label steplabel">' + n + ' · ' + label + '</div>' + body + '</div>'; };
  return sec(1, 'Quin és el teu objectiu?',
      '<div class="longchips">' + chipGroup('goalType', GOALS, gt) + '</div>' +
      '<div id="raceBox" class="' + (race ? '' : 'hidden') + '" style="display:flex;flex-direction:column;gap:12px">' +
        '<div id="roadBox" class="' + (gt === 'muntanya' ? 'hidden' : '') + '"><div class="grid4" data-group="race">' + RACES.map(function(r){ return '<button type="button" class="chip big" data-val="' + r + '" aria-pressed="' + (p.race === r) + '">' + RACE_CHIP[r] + '</button>'; }).join('') + '</div></div>' +
        '<div id="trailBox" class="row' + (gt === 'muntanya' ? '' : ' hidden') + '" style="align-items:flex-start"><label class="field">Distància (km)<input type="number" id="f-tkm" class="num-in" inputmode="decimal" min="5" max="170" value="' + esc(p.trail ? p.trail.km : '') + '" placeholder="25"></label><label class="field">Desnivell positiu (m)<input type="number" id="f-tdp" class="num-in" inputmode="numeric" min="0" max="12000" value="' + esc(p.trail ? p.trail.dp : '') + '" placeholder="1200"></label></div>' +
        '<div class="row" style="align-items:flex-start"><label class="field">Data de la cursa<input type="date" id="f-date" value="' + esc(race ? (p.raceDate || '') : '') + '" min="' + min + '" max="' + max + '"></label>' +
        '<label class="field">Temps objectiu<input type="text" id="f-goal" class="num-in" inputmode="numeric" placeholder="' + (p.race === '21K' || p.race === '42K' ? '1:45:00' : '45:00') + '" value="' + esc(race ? (p.goal || '') : '') + '"></label></div>' +
        '<p class="hint">El temps és opcional. Si el deixes buit, l’estimem pel teu nivell.</p></div>' +
      '<p class="hint' + (race ? ' hidden' : '') + '" id="noRaceHint">Et farem un pla de 12 setmanes, sense cursa, que es renova sol quan s’acaba.</p>') +
    sec(2, 'Com corres ara?',
      chipGroup('level', LEVELS.map(function(l){ return [l, LEVEL_LABEL[l]]; }), p.level) +
      '<p class="hint" id="levelHint">' + esc(LEVEL_HINT[p.level] || '') + '</p>' +
      recentRaceFields(p) +
      '<div class="row" style="align-items:flex-start"><label class="field">Km per setmana ara<input type="number" id="f-km" class="num-in" inputmode="numeric" min="0" max="250" value="' + esc(p.baseKm != null ? p.baseKm : '') + '" placeholder="0 si no corres"></label>' +
      '<label class="field">Edat<input type="number" id="f-age" class="num-in" inputmode="numeric" min="14" max="100" value="' + esc(p.age || '') + '" placeholder="25"></label></div>' +
      '<div class="row" style="align-items:flex-start"><label class="field">Pes (kg, opcional)<input type="number" id="f-w" class="num-in" inputmode="decimal" min="30" max="300" step="0.5" value="' + esc(p.weight || '') + '" placeholder="65"></label>' +
      '<label class="field">Alçada (cm, opcional)<input type="number" id="f-h" class="num-in" inputmode="numeric" min="120" max="230" value="' + esc(p.height || '') + '" placeholder="170"></label></div>' +
      '<p class="hint">El pes i l’alçada només serveixen per calcular hidrats i proteïnes. Si no els poses, et mostrarem el plat sense números.</p>') +
    sec(3, 'Quan pots entrenar?',
      '<div class="small muted">Dies per setmana</div>' +
      '<div class="grid5" data-group="days">' + [3, 4, 5, 6, 7].map(function(d){ return '<button type="button" class="chip big" data-val="' + d + '" aria-pressed="' + (Number(p.days) === d) + '">' + d + '</button>'; }).join('') + '</div>' +
      '<div class="small muted">Dia de la tirada llarga</div>' +
      '<div class="grid7" data-group="longDay">' + DIES.map(function(d, i){ return '<button type="button" class="chip" style="padding:0" data-val="' + i + '" aria-pressed="' + (Number(p.longDay) === i) + '">' + d + '</button>'; }).join('') + '</div>' +
      (stepped ? '<p class="hint">Recomanem 3 dies si comences, 4 o 5 si ja corres, i 6 o 7 només en competició.</p>' : '')) +
    sec(4, 'La teva salut',
      '<p class="small muted">Serveix per fer-te un pla segur. Es guarda només en aquest mòbil.</p><div class="small muted">Marca el que t’apliqui</div>' +
      '<div class="longchips">' + chipGroup('hflags', HFLAGS, h.flags || [], true) + '</div>' +
      '<div class="small muted">Tens alguna lesió o dolor que et limiti ara?</div>' + chipGroup('inj', [['0', 'No'], ['1', 'Lleu'], ['2', 'Moderada'], ['3', 'Forta']], String(h.inj || 0)) +
      '<div id="injBox" class="' + (h.inj ? '' : 'hidden') + '" style="display:flex;flex-direction:column;gap:8px"><div class="small muted">On?</div>' + chipGroup('injz', INJ_Z.map(function(z){ return [z, z]; }), h.injz || '') + '</div>' +
      '<div class="small muted">Si ets dona: situació actual</div><div class="longchips">' + chipGroup('repro', REPRO, h.repro || 'na') + '</div>' +
      '<label class="field' + (h.repro === 'postpart' ? '' : ' hidden') + '" id="ppBox">Setmanes des del part<input type="number" id="f-pp" class="num-in" min="0" max="104" value="' + esc(h.pp != null ? h.pp : '') + '" placeholder="8"></label>' +
      '<p class="hint">Kalyos no és un producte sanitari. Si marques alguna opció, et donarem un pla més prudent i et recomanarem parlar amb un professional.</p>') +
    sec(5, isNew ? 'Uns últims detalls' : 'Opcional',
      '<label class="card" style="flex-direction:row;align-items:center;gap:12px;min-height:56px;padding:12px 16px"><span style="flex:1;font-size:16px;font-weight:600">Tenir en compte el meu cicle menstrual<span class="muted" style="display:block;font-size:13px;font-weight:400">Les dades es guarden només en aquest mòbil</span></span><span class="switch"><input type="checkbox" id="f-cyc"' + (p.cycle ? ' checked' : '') + '><span></span></span></label>' +
      '<div id="cycBox" class="' + (p.cycle ? '' : 'hidden') + '" style="display:flex;gap:8px"><label class="field">Primer dia de l’última regla<input type="date" id="f-cs" value="' + esc(p.cycleStart || '') + '" max="' + t + '"></label><label class="field" style="max-width:120px">Durada (dies)<input type="number" id="f-cl" class="num-in" min="21" max="40" value="' + esc(p.cycleLen || 28) + '"></label></div>' +
      '<div class="small muted">Al·lèrgies o intoleràncies</div>' + chipGroup('allergies', ALLERGENS, p.allergies || [], true) +
      '<label class="field">' + (isNew ? 'Com et dius? (opcional)' : 'Nom') + '<input type="text" id="f-name" value="' + esc(p.name || '') + '" autocomplete="given-name"></label>') +
    '<div class="err hidden" id="f-err" role="alert"></div>';
}
/* Cursa o test recent (opcional): és la millor manera de saber la forma actual i calcular els ritmes. */
function recentRaceFields(p){
  var r = p.recent || {};
  return '<div class="small muted">Una cursa o test dels últims 3 mesos (opcional)</div>' +
    chipGroup('rdist', [['5', '5 km'], ['10', '10 km'], ['21.0975', 'Mitja'], ['42.195', 'Marató']], String(r.dist || 10)) +
    '<div class="row" style="align-items:flex-start"><label class="field">Temps<input type="text" id="f-rtime" class="num-in" placeholder="52:30" value="' + (r.time ? esc(fmtTime(r.time)) : '') + '"></label>' +
    '<label class="field">Data<input type="date" id="f-rdate" max="' + today() + '" value="' + esc(r.date || '') + '"></label></div>' +
    '<p class="hint">Amb el temps d’una cursa recent calculem els ritmes segons la teva forma d’ara, no segons l’objectiu. Si no en tens cap, els estimem pel nivell i els anirem afinant amb el que registris.</p>';
}
function readProfile(base){
  var p = JSON.parse(JSON.stringify(base || {})), t = today(), e = [];
  var old = (base && base.health) || {};
  p.goalType = groupVal('goalType') || p.goalType || 'cursa';
  var race = p.goalType === 'cursa' || p.goalType === 'muntanya';
  p.level = groupVal('level') || p.level || 'intermedi';
  p.baseKm = $('#f-km').value === '' ? null : Number($('#f-km').value);
  p.age = $('#f-age').value ? Number($('#f-age').value) : null;
  p.weight = $('#f-w').value ? Number($('#f-w').value) : null;
  p.height = $('#f-h').value ? Number($('#f-h').value) : null;
  p.days = Number(groupVal('days')) || p.days || 4;
  p.longDay = Number(groupVal('longDay'));
  p.cycle = $('#f-cyc').checked; p.cycleStart = $('#f-cs').value || null; p.cycleLen = Number($('#f-cl').value) || 28;
  p.allergies = groupVal('allergies') || []; p.name = $('#f-name').value.trim();
  var inj = Number(groupVal('inj') || 0);
  p.health = { flags: groupVal('hflags') || [], inj: inj, injz: inj ? groupVal('injz') : null, injDate: inj ? (old.inj === inj && old.injDate ? old.injDate : t) : null, repro: groupVal('repro') || 'na', pp: $('#f-pp').value === '' ? null : Number($('#f-pp').value), cleared: !!old.cleared, ppDate: null };
  if (p.health.repro === 'postpart' && p.health.pp != null) p.health.ppDate = addDays(t, -7 * p.health.pp);
  if (race){
    p.raceDate = $('#f-date').value; p.goal = $('#f-goal').value.trim();
    if (p.goalType === 'muntanya'){
      var km = Number($('#f-tkm').value), dp = Number($('#f-tdp').value) || 0;
      if (!(km >= 5 && km <= 170)) e.push({ s: 1, m: 'Escriu la distància de la cursa de muntanya (entre 5 i 170 km).' });
      p.trail = { km: km, dp: dp }; var eq = km + dp / 100;
      p.race = eq <= 8 ? '5K' : (eq <= 16 ? '10K' : (eq <= 32 ? '21K' : '42K'));
      p.goal = '';
    } else { p.trail = null; p.race = groupVal('race') || p.race || '10K'; }
    if (!p.raceDate) e.push({ s: 1, m: 'Tria la data de la cursa.' });
    else if (daysBetween(t, p.raceDate) < 14) e.push({ s: 1, m: 'La cursa ha de ser d’aquí a dues setmanes com a mínim.' });
    else if (daysBetween(t, p.raceDate) > 210) e.push({ s: 1, m: 'De moment el pla arriba fins a 30 setmanes. Tria una cursa més propera.' });
    if (p.goal){ var g = parseTime(p.goal), pace = g / DIST[p.race]; if (!g) e.push({ s: 1, m: 'Escriu el temps com 45:00 o 1:45:00.' }); else if (pace < 150 || pace > 600) e.push({ s: 1, m: 'Aquest temps sembla poc realista per a la distància. Revisa’l.' }); }
    if (p.raceDate){
      var li = Math.max(0, LEVELS.indexOf(p.level)), need = MINW[p.race][li], wk = Math.floor(daysBetween(t, p.raceDate) / 7);
      if (!(Number(p.baseKm) >= 5) && p.race === '21K') need = Math.max(need, 16);
      if (!(Number(p.baseKm) >= 5) && p.race === '42K') need = Math.max(need, 24);
      if (p.trail && p.trail.km > 42) need = Math.max(need, li >= 2 ? 16 : 24);
      if (wk < need) e.push({ s: 2, m: 'Amb el teu nivell, per a aquesta cursa recomanem com a mínim ' + need + ' setmanes de preparació i en falten ' + wk + '. Tria una cursa més llunyana o més curta, o puja el nivell si ja corres més.' });
    }
  } else {
    p.trail = null; p.goal = ''; p.race = p.goalType === 'forma' ? '10K' : '5K';
    var mon = monday(t); p.raceDate = addDays(mon, 7 * 12 + 6);
  }
  var rtEl = $('#f-rtime');
  if (rtEl && rtEl.value.trim()){
    var rt = parseTime(rtEl.value.trim()), rd = Number(groupVal('rdist') || 10), rdt = ($('#f-rdate') || {}).value || t;
    if (!rt || rt / rd < 150 || rt / rd > 600) e.push({ s: 2, m: 'Revisa el temps de la cursa o el test recent (per exemple, 52:30 o 1:55:00).' });
    else if (rdt > t || daysBetween(rdt, t) > 182) e.push({ s: 2, m: 'La cursa o el test recent ha de ser dels últims 6 mesos.' });
    else p.recent = { dist: rd, time: rt, date: rdt };
  }
  if (p.age == null) e.push({ s: 2, m: 'Escriu la teva edat: ens ajuda a fer el pla més segur.' });
  else if (p.age < 14 || p.age > 100) e.push({ s: 2, m: 'Revisa l’edat.' });
  if (p.weight != null && (p.weight < 30 || p.weight > 300)) e.push({ s: 2, m: 'Revisa el pes (entre 30 i 300 kg).' });
  if (p.height != null && (p.height < 120 || p.height > 230)) e.push({ s: 2, m: 'Revisa l’alçada (en cm).' });
  if (p.level === 'elit' && p.days < 5) e.push({ s: 3, m: 'El nivell de competició necessita 5 dies o més.' });
  if (p.days === 7 && p.level !== 'elit') e.push({ s: 3, m: 'Entrenar 7 dies només té sentit a nivell de competició. Tria 6 o menys.' });
  if (p.health.repro === 'postpart' && p.health.pp == null) e.push({ s: 4, m: 'Indica quantes setmanes fa del part.' });
  if (p.health.inj && !p.health.injz) e.push({ s: 4, m: 'Indica on tens la lesió.' });
  if (p.cycle && !p.cycleStart) e.push({ s: 5, m: 'Indica el primer dia de l’última regla o desactiva l’opció del cicle.' });
  // conseqüències de seguretat
  if (hf('tca', p)){ p.noNumbers = true; p.bodyGoal = null; }
  if (['embaras', 'postpart', 'meno', 'na'].indexOf(p.health.repro) >= 0 && p.health.repro !== 'na') p.cycle = false;
  if (bodyGoalBlocked(p)) p.bodyGoal = null;
  if (p.lowImpact == null && (hf('artic', p) || Number(p.age) >= 70)) p.lowImpact = true;
  if (p.health.repro === 'embaras' && race) e.push({ s: 4, m: 'Durant l’embaràs no et preparem per a una cursa. Tria «Estar en forma» o «Salut i benestar» al pas 1.' });
  return { p: p, errors: e };
}
function setStep(n){
  regStep = n;
  $$('.step').forEach(function(s){ var on = Number(s.getAttribute('data-step')) === n; s.classList.toggle('hidden', !on); if (on && !reduced()){ s.style.animation = 'none'; void s.offsetWidth; s.style.animation = 'push .3s cubic-bezier(.2,.8,.2,1) both'; } });
  $('#regTitle').textContent = REG_TITLES[n - 1];
  $('#regCount').textContent = 'Pas ' + n + ' de 4';
  $('#regBar').style.width = (n * 25) + '%';
  $('#regNext').textContent = n === 4 ? 'Crear el meu pla' : 'Següent';
  showErr([]);
  var sc = $('.scroll'); if (sc) sc.scrollTop = 0;
  ivLog({ s: 'registre-pas-' + n });
}
/* (versió antiga de vRegistre eliminada: no es feia servir) */
function doCreate(p){
  p.periods = p.cycle && p.cycleStart ? [p.cycleStart] : [];
  S = newData(p); S.plan = buildPlan(p, today()); save(); weekView = null;
  go('avui'); buzz(30); confetti();
  toast(isRaceGoal(p) ? 'Pla creat: ' + S.plan.n + ' setmanes fins a la cursa.' : 'Pla creat: ' + S.plan.n + ' setmanes. Es renovarà sol.');
}
