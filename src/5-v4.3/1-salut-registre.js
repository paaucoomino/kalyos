/* Kalyos · Versió 4.3 (seguretat) · nivell de competició i registre amb preguntes de salut. */
/* ═════════════ v4.3 · Seguretat i millores de la simulació ═════════════ */
SRC.parq = { t: 'PAR-Q+ and ePARmed-X+: new risk stratification and physical activity clearance strategy for physicians and patients alike.', c: 'Bredin SSD, Gledhill N, Jamnik VK, Warburton DER. Can Fam Physician. 2013;59(3):273-277. PMID: 23486800', u: 'https://pubmed.ncbi.nlm.nih.gov/23486800/' };
SRC.preg = { t: '2019 Canadian guideline for physical activity throughout pregnancy.', c: 'Mottola MF, Davenport MH, Ruchat SM, et al. Br J Sports Med. 2018;52(21):1339-1346. doi:10.1136/bjsports-2018-100056', u: 'https://doi.org/10.1136/bjsports-2018-100056' };
SRC.postpart = { t: 'Infographic. Guidance for medical, health and fitness professionals to support women in returning to running postnatally.', c: 'Donnelly GM, Rankin A, Mills H, et al. Br J Sports Med. 2020;54(18):1114-1115. PMID: 32376675', u: 'https://pubmed.ncbi.nlm.nih.gov/32376675/' };
SRC.diab = { t: 'Physical Activity/Exercise and Diabetes: A Position Statement of the American Diabetes Association.', c: 'Colberg SR, Sigal RJ, Yardley JE, et al. Diabetes Care. 2016;39(11):2065-2079. PMID: 27926890', u: 'https://pubmed.ncbi.nlm.nih.gov/27926890/' };
SRC.efsacaf = { t: 'Scientific Opinion on the safety of caffeine.', c: 'EFSA NDA Panel. EFSA Journal. 2015;13(5):4102. doi:10.2903/j.efsa.2015.4102', u: 'https://doi.org/10.2903/j.efsa.2015.4102' };

/* ── Nivell de competició ── */
if (LEVELS.indexOf('elit') < 0){
  LEVELS.push('elit'); LEVEL_LABEL.elit = 'Competició'; LEVEL_HINT.elit = 'Més de 90 km per setmana o competeixes';
  PEAK['5K'].push(90); PEAK['10K'].push(110); PEAK['21K'].push(130); PEAK['42K'].push(160);
  LONGCAP['5K'].push(18); LONGCAP['10K'].push(22); LONGCAP['21K'].push(28); LONGCAP['42K'].push(36);
  BASEKM.push(90); DEFAULT_GOAL['5K'].push(900); DEFAULT_GOAL['10K'].push(1860); DEFAULT_GOAL['21K'].push(4080); DEFAULT_GOAL['42K'].push(8700);
}
var RACE_LABEL0 = JSON.parse(JSON.stringify(RACE_LABEL));
var GOALS = [['cursa', 'Cursa en carretera'], ['muntanya', 'Cursa de muntanya'], ['comencar', 'Començar a córrer'], ['forma', 'Estar en forma'], ['salut', 'Salut i benestar']];
var GOAL_NAME = { comencar: 'Començar a córrer', forma: 'Estar en forma', salut: 'Salut i benestar' };
var HFLAGS = [['cor', 'Problema de cor o de pressió arterial diagnosticat'], ['pit', 'Dolor al pit, marejos o desmais fent esport'], ['dm1', 'Diabetis tipus 1'], ['dm2', 'Diabetis tipus 2'], ['renal', 'Malaltia renal'], ['asma', 'Asma'], ['artic', 'Artrosi, osteoporosi o problemes d’ossos o articulacions'], ['tca', 'Trastorn de la conducta alimentària (ara o abans)'], ['altres', 'Una altra malaltia o medicació que pugui afectar l’exercici']];
var REPRO = [['na', 'No aplica'], ['natural', 'Regla natural'], ['hormonal', 'Anticonceptius hormonals'], ['embaras', 'Embarassada'], ['postpart', 'Part recent'], ['peri', 'Perimenopausa'], ['meno', 'Menopausa'], ['amenorrea', 'Fa més de 3 mesos que no tinc la regla']];
var INJ_Z = ['Peu o turmell', 'Bessó o tíbia', 'Genoll', 'Cuixa', 'Maluc', 'Esquena', 'Altres'];
var MINW = { '5K': [6, 4, 3, 3], '10K': [8, 6, 4, 3], '21K': [12, 8, 6, 5], '42K': [18, 14, 10, 8] };

function H(p){ p = p || (S && S.profile) || {}; return p.health || {}; }
function hf(k, p){ return (H(p).flags || []).indexOf(k) >= 0; }
function isRaceGoal(p){ var g = (p || S.profile).goalType || 'cursa'; return g === 'cursa' || g === 'muntanya'; }
function noRace(p){ return !isRaceGoal(p); }
function goalName(p){ p = p || S.profile; return p.trail ? trailName(p) : (isRaceGoal(p) ? RACE_LABEL0[p.race] : GOAL_NAME[p.goalType]); }
function trailName(p){ return 'Trail de ' + fmtNum(p.trail.km) + ' km (+' + p.trail.dp + ' m)'; }
function bmiOf(p){ return p.weight && p.height ? p.weight / Math.pow(p.height / 100, 2) : null; }
function needClear(p){ p = p || S.profile; var h = H(p); return hf('cor', p) || hf('pit', p) || hf('dm1', p) || hf('altres', p) || h.repro === 'embaras' || (Number(p.age) >= 65 && !(Number(p.baseKm) >= 5)); }
function restricted(p){ p = p || S.profile; return needClear(p) && !H(p).cleared; }
function bodyGoalBlocked(p){ p = p || S.profile; var b = bmiOf(p), h = H(p); if (hf('tca', p)) return 'Per seguretat, Kalyos no ofereix objectius de pes si has tingut un trastorn de la conducta alimentària.'; if (h.repro === 'embaras' || h.repro === 'postpart') return 'Durant l’embaràs i el postpart no hi ha objectius de pes.'; if (Number(p.age) && Number(p.age) < 18) return 'No disponible.'; if (b == null) return 'Per activar-lo cal el pes i l’alçada, per comprovar que és segur.'; if (b < 20) return 'Amb el teu IMC, perdre pes no és recomanable. Si et preocupa el pes, parla amb un dietista-nutricionista.'; return null; }
function needsRunWalk(p){ return p.goalType === 'comencar' || !(Number(p.baseKm) >= 5); }
function ppWalkWeeks(p){ var h = H(p); if (h.repro !== 'postpart') return 0; var wk = Number(h.pp) || 0; return Math.max(0, 12 - wk); }
function applyLabels(){
  Object.keys(RACE_LABEL0).forEach(function(k){ RACE_LABEL[k] = RACE_LABEL0[k]; });
  if (S && S.profile && S.profile.trail) RACE_LABEL[S.profile.race] = trailName(S.profile);
}

/* ── Registre en 5 passos ── */
REG_TITLES = ['Quin és el teu objectiu?', 'Com corres ara?', 'Quan pots entrenar?', 'La teva salut', 'Uns últims detalls'];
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
  $('#regCount').textContent = 'Pas ' + n + ' de 5';
  $('#regBar').style.width = (n * 20) + '%';
  $('#regNext').textContent = n === 5 ? 'Crear el meu pla' : 'Següent';
  showErr([]);
  var sc = $('.scroll'); if (sc) sc.scrollTop = 0;
  ivLog({ s: 'registre-pas-' + n });
}
var vRegistreBase = vRegistre;
vRegistre = function(){ return vRegistreBase().replace('Pas 1 de 4', 'Pas 1 de 5').replace('width:25%', 'width:20%'); };
function doCreate(p){
  p.periods = p.cycle && p.cycleStart ? [p.cycleStart] : [];
  S = { v: 3, profile: p, logs: {} }; S.plan = buildPlan(p, today()); save(); weekView = null;
  go('avui'); buzz(30); confetti();
  toast(isRaceGoal(p) ? 'Pla creat: ' + S.plan.n + ' setmanes fins a la cursa.' : 'Pla creat: ' + S.plan.n + ' setmanes. Es renovarà sol.');
}
