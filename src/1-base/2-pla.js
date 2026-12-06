/* Kalyos · Motor del pla: ritmes, generador de setmanes, sessió del dia, puntuacions i nutrició.
   Ordre: cada fitxer pot substituir funcions dels anteriors (vegeu index.html).
*/
/* ───────────── Constants del pla ───────────── */
var RACES = ['5K', '10K', '21K', '42K'];
var RACE_LABEL = { '5K': '5K', '10K': '10K', '21K': 'Mitja marató', '42K': 'Marató' };
var RACE_CHIP = { '5K': '5K', '10K': '10K', '21K': 'MITJA', '42K': 'MARATÓ' };
var DIST = { '5K': 5, '10K': 10, '21K': 21.0975, '42K': 42.195 };
var LEVELS = ['nou', 'intermedi', 'avancat'];
var LEVEL_LABEL = { nou: 'Començo', intermedi: 'Intermedi', avancat: 'Avançat' };
var LEVEL_HINT = { nou: 'Menys de 15 km per setmana o menys d’un any corrent', intermedi: '15–35 km per setmana', avancat: 'Més de 35 km per setmana' };
var PEAK = { '5K': [25, 35, 45], '10K': [30, 42, 55], '21K': [38, 50, 65], '42K': [50, 65, 80] };
var LONGCAP = { '5K': [10, 12, 15], '10K': [12, 16, 20], '21K': [16, 20, 24], '42K': [26, 30, 34] };
var BASEKM = [12, 25, 40];
var DEFAULT_GOAL = { '5K': [1800, 1500, 1200], '10K': [3720, 3000, 2580], '21K': [8100, 6600, 5700], '42K': [17100, 13800, 11700] };
var TEMPLATE = {
  3: [[1, 'q1'], [3, 'easy'], [6, 'long']],
  4: [[1, 'q1'], [2, 'easy'], [3, 'q2'], [6, 'long']],
  5: [[0, 'easy'], [1, 'q1'], [3, 'q2'], [4, 'easy'], [6, 'long']],
  6: [[0, 'easy'], [1, 'q1'], [2, 'easy'], [3, 'q2'], [4, 'easy'], [6, 'long']]
};
var ALLERGENS = ['Gluten', 'Lactis', 'Ou', 'Fruits secs', 'Peix', 'Soja'];
var ZONE_BG = { Z1: 'var(--z1)', Z2: 'var(--z2)', Z3: 'var(--z3)', Z4: 'var(--z4)', Z5: 'var(--z5)' };
function zoneTag(z){ return z ? '<span class="zone ' + (z === 'Z5' ? 'z5' : (z === 'Z4' ? 'z4' : '')) + '" style="background:' + (ZONE_BG[z] || 'var(--z2)') + '">' + z + '</span>' : ''; }

/* ───────────── Ritmes (fórmula de Riegel) ───────────── */
var RP_ZONE = { '5K': 'Z5', '10K': 'Z4', '21K': 'Z4', '42K': 'Z3' };

/* ───────────── Generador del pla ───────────── */
function phaseOf(i, B){ if (i >= B) return 'Posada a punt'; var f = i / B; return f < 0.35 ? 'Base' : (f < 0.75 ? 'Construcció' : 'Específic'); }

function buildPlan(p, fromDate){
  var start = monday(fromDate), raceMon = monday(p.raceDate);
  var n = Math.max(1, Math.round(daysBetween(start, raceMon) / 7) + 1);
  var lvl = Math.max(0, LEVELS.indexOf(p.level));
  var peak = PEAK[p.race][lvl];
  var taper = (p.race === '21K' || p.race === '42K') ? 2 : 1;
  if (n <= taper) taper = Math.max(0, n - 1);
  var B = n - taper;
  var startKm = clamp(Number(p.baseKm) || BASEKM[lvl], 8, peak);
  var vols = [], cur = startKm;
  for (var i = 0; i < B; i++){
    if (i > 0) cur = Math.min(peak, cur * 1.08);
    var rec = (i % 4 === 3) && i < B - 1;
    vols.push({ km: rec ? cur * 0.75 : cur, rec: rec });
  }
  var last = vols.length ? vols[vols.length - 1].km : startKm;
  if (taper === 2){ vols.push({ km: last * 0.7, rec: false }); vols.push({ km: last * 0.5, rec: false }); }
  else if (taper === 1){ vols.push({ km: last * 0.55, rec: false }); }

  var P = paces(p);
  var maxLong = Math.max(5, Math.round(startKm * 0.35));
  var weeks = [];
  var phaseCount = {};
  for (var w = 0; w < n; w++){
    var phase = phaseOf(w, B);
    phaseCount[phase] = (phaseCount[phase] || 0) + 1;
    var k = phaseCount[phase] - 1;
    var mon = addDays(start, 7 * w);
    var isRaceWeek = w === n - 1;
    var V = vols[w].km;
    var days = [null, null, null, null, null, null, null];
    if (isRaceWeek){
      days = [null, null, null, null, null, null, null];
    } else {
      var tpl = TEMPLATE[clamp(Number(p.days) || 4, 3, 6)];
      var shift = (Number(p.longDay) || 6) - 6;
      var nQ = tpl.filter(function(t){ return t[1] !== 'easy' && t[1] !== 'long'; }).length;
      var sessions = [];
      var used = 0;
      tpl.forEach(function(t){
        var kind = t[1];
        if (kind === 'q2' && (lvl === 0 || phase === 'Base' || phase === 'Posada a punt')) kind = 'strides';
        sessions.push({ day: (t[0] + shift + 7) % 7, kind: kind });
      });
      // qualitat primer (km segons l'estructura), després tirada llarga i la resta de rodatges
      sessions.forEach(function(s){
        if (s.kind === 'q1' || s.kind === 'q2'){ s.obj = quality(s.kind, phase, vols[w].rec ? Math.max(0, k - 2) : k, p, P, lvl); used += s.obj.km; }
      });
      var longShare = (Number(p.days) === 3) ? 0.4 : 0.3;
      var lg = Math.round(Math.min(V * longShare, LONGCAP[p.race][lvl], maxLong * 1.1));
      lg = Math.max(5, lg);
      if (vols[w].rec) lg = Math.max(5, Math.round(lg * 0.85));
      maxLong = Math.max(maxLong, lg);
      sessions.forEach(function(s){ if (s.kind === 'long'){ s.obj = longRun(lg, phase, p, P); used += lg; } });
      var easyN = sessions.filter(function(s){ return s.kind === 'easy' || s.kind === 'strides'; }).length;
      var each = easyN ? Math.max(4, Math.round((V - used) / easyN)) : 0;
      sessions.forEach(function(s){
        if (s.kind === 'easy') s.obj = easyRun(each, P, false);
        if (s.kind === 'strides') s.obj = easyRun(each, P, true);
      });
      // força: 2 dies per setmana (1 a la posada a punt), als dies de qualitat per mantenir suaus els dies suaus
      var strengthDays = sessions.filter(function(s){ return s.kind === 'q1' || s.kind === 'q2' || s.kind === 'strides'; }).slice(0, phase === 'Posada a punt' ? 1 : 2);
      strengthDays.forEach(function(s){ s.obj.strength = true; });
      sessions.forEach(function(s){ days[s.day] = s.obj; });
    }
    var tot = days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0);
    weeks.push({ i: w, mon: mon, phase: phase, rec: vols[w].rec, km: Math.round(tot), days: days, race: isRaceWeek });
  }
  // Els 6 dies abans de la cursa segueixen sempre la mateixa pauta, encara que caiguin a la setmana anterior
  var rb = raceBlock(p, P, lvl);
  for (var off = -6; off <= 6; off++){
    var dte = addDays(p.raceDate, off); if (dte < start) continue;
    var wk = null; for (var q = 0; q < weeks.length; q++){ if (weeks[q].mon === monday(dte)) wk = weeks[q]; }
    if (!wk) continue;
    if (off <= 0) wk.days[dow(dte)] = rb[off] || null; else if (wk.race) wk.days[dow(dte)] = null;
  }
  weeks.forEach(function(x){ x.km = Math.round(x.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0)); });
  // Cap setmana no supera en més d'un 10 % la setmana més alta anterior (els augments bruscos s'associen a més lesions)
  var maxPrev = startKm;
  weeks.forEach(function(x){
    if (!x.race){
      var allowed = Math.round(maxPrev * 1.1), guard = 0;
      while (x.km > allowed && guard++ < 60){
        var easy = x.days.filter(function(d){ return d && d.type === 'easy' && d.km > 3; }).sort(function(m, n){ return n.km - m.km; })[0];
        var lng = x.days.filter(function(d){ return d && d.type === 'long' && d.km > 5; })[0];
        var tgt = easy || lng; if (!tgt) break;
        tgt.km -= 1; tgt.min = tgt.type === 'long' ? tgt.min - P.easy / 60 : tgt.km * P.easy / 60 + (tgt.title.indexOf('rectes') >= 0 ? 5 : 0);
        tgt.blocks[0].d = (tgt.type === 'long' && tgt.blocks.length > 1 ? tgt.km - parseInt(tgt.blocks[1].d, 10) : tgt.km) + ' km';
        x.km -= 1;
      }
    }
    maxPrev = Math.max(maxPrev, x.km);
  });
  return { v: 3, created: today(), from: start, weeks: weeks, n: n, paces: P };
}

function easyRun(km, P, strides){
  var blocks = [{ n: 'Rodatge suau', d: km + ' km', z: 'Z2', pace: fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + '/km' }];
  if (strides) blocks.push({ n: '6 rectes progressives de 20 s', d: 'Recupera caminant', z: 'Z4' });
  return { type: 'easy', title: strides ? 'Rodatge suau amb rectes' : 'Rodatge suau', km: km, min: km * P.easy / 60 + (strides ? 5 : 0), zone: 'Z2', blocks: blocks,
    why: 'Prop del 80 % del temps d’entrenament a intensitat baixa construeix la base aeròbica amb poc desgast. Has de poder parlar mentre corres.', src: ['polar'], ev: 'moderada' };
}
function longRun(km, phase, p, P){
  var blocks, title = 'Tirada llarga';
  var fast = 0;
  if (phase === 'Específic' && (p.race === '21K' || p.race === '42K')){
    fast = p.race === '42K' ? Math.min(8, Math.round(km * 0.3)) : Math.min(5, Math.round(km * 0.25));
  }
  if (fast >= 2){
    title = 'Tirada llarga amb final a ritme de cursa';
    blocks = [{ n: 'Suau', d: (km - fast) + ' km', z: 'Z2', pace: fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + '/km' },
              { n: 'Ritme de cursa', d: fast + ' km', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km' }];
  } else {
    blocks = [{ n: 'Tirada contínua', d: km + ' km', z: 'Z2', pace: fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + '/km' }];
  }
  return { type: 'long', title: title, km: km, min: ((km - fast) * P.easy + fast * P.rp) / 60, zone: 'Z2', blocks: blocks,
    why: 'La tirada llarga millora la resistència i t’acostuma a estar molta estona corrent. Kalyos no la fa mai més d’un 10 % més llarga que la teva tirada més llarga dels últims 30 dies: els augments bruscos en una sola sessió s’associen a més lesions per sobrecàrrega.', src: ['session', 'progress'], ev: 'moderada' };
}
function quality(kind, phase, k, p, P, lvl){
  var wu = 15, cd = 10, easyKm = (wu + cd) * 60 / P.easy;
  var title, blocks, mainKm, mainMin, zone, why, src = ['polar'], ev = 'moderada';
  var maxR = lvl === 0 ? 6 : 8;
  if (kind === 'q1'){
    if (phase === 'Base'){
      var r = clamp(6 + k, 6, 10);
      title = 'Fartlek · ' + r + ' × 1 min';
      blocks = [{ n: r + ' × 1 min ràpid', d: '1 min suau entre cada un', z: 'Z4', pace: 'Ritme viu, controlat' }];
      mainMin = r * 2; mainKm = r * (60 / P.thr + 60 / P.easy); zone = 'Z4';
      why = 'Canvis de ritme curts per despertar la velocitat sense gaire fatiga, abans de les sèries més exigents.';
    } else if (phase === 'Construcció'){
      var dist = (p.race === '5K' || p.race === '10K') ? 800 : 1000;
      var reps = clamp(4 + k, 4, maxR);
      title = reps + ' × ' + dist + ' m';
      blocks = [{ n: reps + ' × ' + dist + ' m', d: '2 min trotant entre sèries', z: 'Z5', pace: fmtPace(P.int) + '/km' }];
      mainKm = reps * dist / 1000 + reps * 0.3; mainMin = reps * (dist / 1000 * P.int / 60 + 2); zone = 'Z5';
      why = 'Les sèries a ritme de 5K milloren el consum màxim d’oxigen. Combinades amb molt volum suau (entrenament polaritzat), donen més millores que entrenar sempre a ritme mitjà.';
    } else if (phase === 'Específic'){
      var spec = { '5K': [5, 1, 2], '10K': [3, 2, 2], '21K': [3, 3, 3], '42K': [2, 5, 3] }[p.race];
      title = spec[0] + ' × ' + spec[1] + ' km a ritme de cursa';
      blocks = [{ n: spec[0] + ' × ' + spec[1] + ' km', d: spec[2] + ' min trotant entre sèries', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km' }];
      mainKm = spec[0] * spec[1] + (spec[0] - 1) * 0.4; mainMin = spec[0] * (spec[1] * P.rp / 60) + (spec[0] - 1) * spec[2]; zone = RP_ZONE[p.race];
      why = 'Entrenar al ritme exacte de la cursa t’ajuda a interioritzar-lo i a gastar menys energia el dia de la cursa.';
    } else {
      title = '5 × 400 m a ritme de cursa';
      blocks = [{ n: '5 × 400 m', d: '90 s trotant entre sèries', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km' }];
      mainKm = 2 + 1; mainMin = 5 * (0.4 * P.rp / 60) + 6; zone = RP_ZONE[p.race];
      why = 'A la posada a punt es redueix el volum un 41–60 % però es manté la intensitat. Així arribes descansat i amb chispa.';
      src = ['taper']; ev = 'alta';
    }
  } else {
    if (phase === 'Construcció'){
      var mins = clamp(15 + 3 * k, 15, lvl === 2 ? 30 : 25);
      title = 'Tempo · ' + mins + ' min';
      blocks = [{ n: mins + ' min continus', d: 'Ritme còmodament dur', z: 'Z4', pace: fmtPace(P.thr) + '/km' }];
      mainMin = mins; mainKm = mins * 60 / P.thr; zone = 'Z4';
      why = 'El tempo a ritme llindar t’ensenya a aguantar un ritme alt durant més temps. Es fa amb moderació perquè la major part de l’entrenament ha de ser suau.';
    } else {
      var m2 = clamp(8 + 2 * k, 8, 12);
      title = '2 × ' + m2 + ' min a ritme llindar';
      blocks = [{ n: '2 × ' + m2 + ' min', d: '3 min trotant entre blocs', z: 'Z4', pace: fmtPace(P.thr) + '/km' }];
      mainMin = 2 * m2 + 3; mainKm = 2 * m2 * 60 / P.thr + 0.5; zone = 'Z4';
      why = 'Blocs a ritme llindar per mantenir la capacitat d’aguantar ritmes alts mentre afines el ritme de cursa.';
    }
  }
  blocks.unshift({ n: 'Escalfament', d: wu + ' min', z: 'Z1', pace: 'Molt suau' });
  blocks.push({ n: 'Tornada a la calma', d: cd + ' min', z: 'Z1', pace: 'Molt suau' });
  return { type: 'quality', title: title, km: Math.round(easyKm + mainKm), min: wu + cd + mainMin, zone: zone, blocks: blocks, why: why, src: src, ev: ev };
}
function raceBlock(p, P, lvl){
  var o = {};
  o[0] = { type: 'race', title: 'Cursa · ' + RACE_LABEL[p.race], km: Math.round(DIST[p.race] + 2), min: P.goal / 60 + 15, zone: RP_ZONE[p.race],
    blocks: [{ n: 'Escalfament', d: (p.race === '42K' ? '5–10' : '10–15') + ' min', z: 'Z1', pace: 'Molt suau, amb 3–4 rectes' }, { n: RACE_LABEL[p.race], d: fmtNum(r1(DIST[p.race])) + ' km', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km · objectiu ' + fmtTime(P.goal) }],
    why: 'Surt els primers quilòmetres uns segons més lent que el ritme objectiu i accelera a la segona meitat si et trobes bé. Res de nou el dia de la cursa: ni menjar, ni gels, ni sabatilles.', src: ['taper', 'nutri'], ev: 'alta' };
  o[-1] = { type: 'easy', title: 'Activació', km: 3, min: 20, zone: 'Z1', blocks: [{ n: 'Trot molt suau', d: '15 min', z: 'Z1', pace: 'Molt suau' }, { n: '4 rectes de 15 s', d: 'Recupera caminant', z: 'Z4' }], why: 'Una activació curta el dia abans ajuda a sentir les cames llestes sense cansar-te.', src: ['taper'], ev: 'moderada' };
  var q = quality('q1', 'Posada a punt', 0, p, P, lvl); q.title = '3 × 1 km a ritme de cursa'; q.blocks[1] = { n: '3 × 1 km', d: '2 min trotant entre sèries', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km' }; q.km = Math.round(25 * 60 / P.easy + 3.5); o[-3] = q;
  o[-5] = easyRun(DIST[p.race] > 20 ? 7 : 5, P, false);
  return o;
}

/* ───────────── Sessió d'un dia (amb ajustos) ───────────── */
function weekOf(date){ if (!S || !S.plan) return null; var m = monday(date); for (var i = 0; i < S.plan.weeks.length; i++){ if (S.plan.weeks[i].mon === m) return S.plan.weeks[i]; } return null; }

/* ───────────── Puntuacions ───────────── */
function sleepScore(c){ if (!c || c.sleepH == null) return null; return Math.round(clamp(c.sleepH / 8, 0, 1) * 60 + (c.sleepQ - 1) / 4 * 40); }
function srpe(d){ var l = Lget(d).done; return l && l.min && l.rpe ? l.min * l.rpe : 0; }
function effortScore(d){ var x = srpe(d); return x ? Math.round(clamp(x / 8, 0, 100)) : null; }
function avg(arr){ var a = arr.filter(function(x){ return x != null; }); return a.length ? a.reduce(function(s, x){ return s + x; }, 0) / a.length : null; }

/* ───────────── Nutrició ───────────── */
function dayType(date){
  var s = sessionFor(date); if (!s) return 'suau';
  var p = S.profile;
  if ((p.race === '21K' || p.race === '42K') && addDays(date, 1) === p.raceDate) return 'carrega';
  if (s.type === 'race') return 'cursa';
  if (s.type === 'rest') return 'descans';
  if (s.type === 'long') return s.min >= 90 ? 'llarg' : 'intens';
  if (s.type === 'quality') return 'intens';
  return 'suau';
}
var DAY_INFO = {
  descans: { cho: 4, label: 'Dia de descans', tip: 'Avui, raccions d’hidrats com les d’un dia normal. No cal compensar res.' },
  suau: { cho: 5, label: 'Dia suau', tip: 'Avui, una ració d’hidrats a cada àpat principal.' },
  intens: { cho: 6, label: 'Dia de qualitat · més hidrats', tip: 'Avui, una mica més de pa, arròs, pasta o fruita que un dia suau, sobretot abans i després de la sessió.' },
  llarg: { cho: 7, label: 'Dia de tirada llarga · més hidrats', tip: 'Avui, més hidrats que un dia normal i porta’n durant la tirada si passa d’una hora i mitja.' },
  carrega: { cho: 10, label: 'Càrrega d’hidrats', tip: 'Demà cursa llarga: avui, hidrats a tots els àpats i berenars. Tria aliments que ja coneixes i amb poca fibra.' },
  cursa: { cho: 7, label: 'Dia de cursa', tip: 'Esmorzar conegut 2–4 h abans. Després de la cursa, hidrats i proteïna.' }
};
var FOODS = {
  pre: [{ t: 'pa amb plàtan i un iogurt', a: ['Gluten', 'Lactis'] }, { t: 'arròs amb una mica de fruita', a: [] }, { t: 'flocs de civada amb fruita', a: ['Gluten'] }],
  post: [{ t: 'arròs amb ous i verdura', a: ['Ou'] }, { t: 'iogurt amb fruita i pa', a: ['Lactis', 'Gluten'] }, { t: 'llenties amb arròs i verdura', a: [] }],
  dur: [{ t: 'gels, dàtils o beguda esportiva', a: [] }]
};
function food(kind){ var al = S.profile.allergies || []; var f = FOODS[kind].filter(function(x){ return !x.a.some(function(a){ return al.indexOf(a) >= 0; }); })[0] || FOODS[kind][FOODS[kind].length - 1]; return f.t; }
