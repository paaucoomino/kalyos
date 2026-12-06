/* Kalyos · Generador del pla: setmanes, sessions i adaptacions (córrer-caminar, muntanya, postpart). */
/* Etapa 1: estructura del pla (fases, volum setmanal, descàrregues, tipus de sessió i ritmes). */
function basePlan(p, fromDate){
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
/* Etapa 2 (la que fa servir l'app): adapta el pla a la persona (trail, sense cursa, postpart,
   córrer-caminar, nivell de competició) i limita la progressió del volum quan cal. */
function buildPlan(p, from){
  var q = JSON.parse(JSON.stringify(p));
  if (!(Number(q.baseKm) > 0)) q.baseKm = 8;
  var plan = basePlan(q, from), P = plan.paces, raceLo = addDays(p.raceDate, -6);
  var pre = ppWalkWeeks(p), rwN = needsRunWalk(p) || pre ? (Number(p.baseKm) > 2 ? 4 : 6) : 0;
  plan.weeks.forEach(function(w, wi){
    var hillN = 6;
    w.days.forEach(function(d, i){
      if (!d) return;
      var date = addDays(w.mon, i);
      if (d.type === 'race' && p.trail){ d.title = 'Cursa · ' + trailName(p); if (d.blocks[1]){ d.blocks[1].n = trailName(p); d.blocks[1].d = fmtNum(p.trail.km) + ' km'; d.blocks[1].pace = 'Per sensacions'; } d.why = 'Surt prudent: camina les pujades fortes des del principi, menja i beu cada 30–40 minuts i guarda forces per a les baixades del final.'; }
      if (d.type === 'race' && noRace(p)){ var e = easyRun(5, P, false); e.title = 'Test de forma · 5 km'; e.blocks[0].n = '5 km a ritme còmode-ràpid'; e.blocks[0].z = 'Z3'; e.why = 'Un test opcional per veure com has millorat. Si no et ve de gust, fes un rodatge suau.'; w.days[i] = e; return; }
      if (date >= raceLo){ if (noRace(p) && d.type === 'quality'){ var ez = easyRun(Math.max(4, Math.round(d.km * 0.8)), P, true); ez.strength = d.strength; w.days[i] = ez; } return; }
      if (wi < pre){ w.days[i] = walkPelvic(wi); return; }
      if (wi < pre + rwN){ var st = (6 - rwN) + (wi - pre); var rs = rwSession(st, d.type === 'long'); rs.strength = d.strength; w.days[i] = rs; return; }
      if (p.trail){
        if (d.type === 'quality' && /Tempo|llindar/.test(d.title)){ w.days[i] = hillSession(d, clamp(hillN + Math.floor(wi / 3), 6, 10)); return; }
        if (d.type === 'long'){ d.title = 'Tirada llarga per muntanya'; d.blocks[0].n = 'Tirada per corriols'; d.blocks[0].pace = 'Per sensacions: has de poder parlar'; d.note = 'Busca un recorregut amb pujades i baixades. Camina les pujades fortes, com faràs a la cursa.'; }
      }
    });
    if (p.level === 'elit' && !w.race){
      if (Number(p.days) === 7) w.days.forEach(function(d, i){ if (!d && addDays(w.mon, i) < raceLo) w.days[i] = easyRun(10, P, false); });
      var tot = w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0), c = 0;
      if (tot > 100) w.days.forEach(function(d){ if (d && d.type === 'easy' && !d.dbl && c < 2){ d.dbl = true; d.blocks.push({ n: 'Doble: segona sessió', d: '30–40 min', z: 'Z1', pace: 'Molt suau' }); d.km += 7; d.min += 35; d.title += ' + doble'; c++; } });
    }
  });
  // progressió més lenta: 60 anys o més, baix impacte o postpart.
  // També al nivell de competició: les sessions dobles no poden fer saltar el volum més d'un 10 % d'una setmana a l'altra.
  if (Number(p.age) >= 60 || p.lowImpact || pre || rwN || p.level === 'elit'){
    var maxPrev = null, fac = (Number(p.age) >= 60 || p.lowImpact || pre) ? 1.05 : 1.1;
    plan.weeks.forEach(function(w){
      var km = w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0);
      if (maxPrev != null && (!w.race || noRace(p)) && km > maxPrev * fac){
        // Les sèries i la cursa no s'escalen: el retall surt només dels rodatges i de la tirada llarga
        var fixed = w.days.reduce(function(a, d){ return a + (d && d.km && (d.type === 'quality' || d.type === 'race') ? d.km : 0); }, 0);
        var f = km > fixed ? Math.max(0, maxPrev * fac - fixed) / (km - fixed) : 1;
        w.days.forEach(function(d){ scaleSession(d, f); });
        // L'arrodoniment de cada sessió pot sumar uns quants km de més: es treuen del rodatge més llarg
        for (var g = 0; g < 20; g++){
          var now = w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0);
          if (now <= Math.round(maxPrev * fac)) break;
          var big = w.days.filter(function(d){ return d && (d.type === 'easy' || d.type === 'long') && d.km > 3; }).sort(function(x, y){ return y.km - x.km; })[0];
          if (!big) break;
          scaleSession(big, (big.km - 1) / big.km);
        }
      }
      var k2 = w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0);
      maxPrev = maxPrev == null ? k2 : Math.max(maxPrev, k2);
    });
  }
  plan.weeks.forEach(function(w){ w.km = Math.round(w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0)); });
  plan.rwWeeks = pre + rwN; plan.ppWeeks = pre;
  return plan;
}
function easyRun(km, P, strides){
  /** @type {Array<{n: string, d: string, z: string, pace?: string}>} */
  var blocks = [{ n: 'Rodatge suau', d: km + ' km', z: 'Z2', pace: fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + '/km' }];
  if (strides) blocks.push({ n: '6 rectes progressives de 20 s', d: 'Recupera caminant', z: 'Z4' });
  return { type: 'easy', title: strides ? 'Rodatge suau amb rectes' : 'Rodatge suau', km: km, min: km * P.easy / 60 + (strides ? 5 : 0), zone: 'Z2', blocks: blocks,
    why: 'Els corredors d’èxit fan la major part del temps d’entrenament (prop del 80 %) a intensitat baixa: construeix la base aeròbica amb poc desgast. Has de poder parlar mentre corres.', src: ['tid', 'polar'], ev: 'moderada' };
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
      why = 'Les sèries a ritme de 5K milloren el consum màxim d’oxigen. Van acompanyades de molt volum suau: és el repartiment que fan els corredors d’èxit, tot i que comparat amb altres repartiments la diferència en el rendiment és petita.';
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
function weekOf(date){ if (!S || !S.plan) return null; var m = monday(date); for (var i = 0; i < S.plan.weeks.length; i++){ if (S.plan.weeks[i].mon === m) return S.plan.weeks[i]; } return null; }
function rwSession(stage, isLong){
  var r = RW[clamp(stage, 0, 5)].slice(); if (isLong) r[0] += 1;
  var runMin = r[0] * r[1], walkMin = (r[0] - 1) * r[2];
  return { type: 'easy', rw: true, title: 'Córrer-caminar · ' + r[0] + ' × ' + r[1] + ' min', km: Math.max(2, Math.round(runMin / 7 + (walkMin + 10) / 11)), min: Math.round(runMin + walkMin + 10), zone: 'Z2',
    blocks: [{ n: 'Escalfament caminant', d: '5 min', z: 'Z1', pace: 'Pas viu' }, { n: r[0] + ' × ' + r[1] + ' min corrent', d: fmtNum(r[2]) + ' min caminant entre cada un', z: 'Z2', pace: 'Molt suau: has de poder parlar' }, { n: 'Tornada a la calma caminant', d: '5 min', z: 'Z1', pace: 'Pas tranquil' }],
    why: 'Alternar córrer i caminar acumula temps de moviment amb poc impacte mentre ossos, tendons i cor s’adapten. És la manera més segura de començar.', src: ['progress', 'parq'], ev: 'moderada' };
}
function walkPelvic(wi){
  var m = 20 + Math.min(wi, 6) * 5;
  return { type: 'easy', cross: true, walkpp: true, title: 'Caminar + sòl pèlvic', km: 0, min: m + 10, zone: 'Z1',
    blocks: [{ n: 'Caminar a pas viu', d: m + ' min', z: 'Z1', pace: 'Còmode' }, { n: 'Exercicis de sòl pèlvic', d: '10 min', z: 'Z1', pace: 'Contraccions lentes i ràpides' }],
    why: 'Abans de tornar a córrer, les guies recomanen esperar unes 12 setmanes després del part i recuperar la força del sòl pèlvic. Si notes pèrdues d’orina, pes o dolor, consulta un fisioterapeuta de sòl pèlvic.', src: ['postpart'], ev: 'moderada' };
}
function hillSession(d, n){
  return { type: 'quality', hills: true, title: 'Pujades · ' + n + ' × 1 min', km: d.km, min: Math.round(25 + n * 3), zone: 'Z4', strength: d.strength,
    blocks: [{ n: 'Escalfament', d: '15 min', z: 'Z1', pace: 'Molt suau' }, { n: n + ' × 1 min en pujada', d: 'Baixa caminant o trotant', z: 'Z4', pace: 'Fort però controlat' }, { n: 'Tornada a la calma', d: '10 min', z: 'Z1', pace: 'Molt suau' }],
    why: 'A la muntanya, les pujades curtes milloren la força i la potència que necessitaràs a la cursa. Fes la baixada a poc a poc per protegir els quàdriceps.', src: ['strength', 'polar'], ev: 'moderada' };
}
function scaleSession(d, f){
  if (!d || d.type === 'race' || d.type === 'quality' || !d.km) return;
  var nk = Math.max(2, Math.round(d.km * f)); if (nk === d.km) return;
  d.min = Math.round(d.min * nk / d.km); d.km = nk;
  if (d.blocks && d.blocks[0] && /km/.test(d.blocks[0].d || '') && d.blocks.length === 1) d.blocks[0].d = nk + ' km';
  else if (d.dbl && d.blocks && /^\d+ km$/.test(d.blocks[0].d || '')) d.blocks[0].d = Math.max(2, nk - 7) + ' km';
}
function needsRunWalk(p){ return p.goalType === 'comencar' || !(Number(p.baseKm) >= 5); }
function ppWalkWeeks(p){ var h = H(p); if (h.repro !== 'postpart') return 0; var wk = Number(h.pp) || 0; return Math.max(0, 12 - wk); }
function renewPlan(){
  var p = S && S.profile; if (!p || !noRace(p)) return;
  if (today() < addDays(p.raceDate, -6)) return;
  var km = []; for (var i = 1; i <= 28; i++){ var l = Lget(addDays(today(), -i)).done; if (l) km.push(Number(l.km) || 0); }
  var wk = km.reduce(function(a, b){ return a + b; }, 0) / 4;
  if (wk >= 5) p.baseKm = Math.round(wk);
  p.raceDate = addDays(monday(today()), 7 * 12 + 6);
  S.plan = buildPlan(p, today()); save(); toast('Comença un nou bloc de 12 setmanes.');
}
function strengthLevel(date){
  var w = weekOf(date), l = !w ? 0 : (w.i < 4 ? 0 : (w.i < 8 ? 1 : 2)), p = S.profile;
  if (Number(p.age) >= 65 || hf('artic') || H().repro === 'embaras' || H().repro === 'postpart') l = Math.min(l, 1); /* més prudència: 65 anys o més, artrosi, embaràs o postpart */
  return l;
}
