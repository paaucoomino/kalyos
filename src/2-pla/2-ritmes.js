/* Kalyos · Motor de ritmes: forma actual, predicció de curses i ritmes d'entrenament.

   Principis (fonts a 3-continguts/1-fonts.js):
   - Els ritmes surten de la FORMA ACTUAL (una cursa o test recent, o el que registres),
     no del temps objectiu: entrenar a un ritme d'objectiu massa ambiciós és una causa
     típica de sobrecàrrega. L'objectiu només marca el ritme de cursa, i amb límit.
   - Equivalència entre distàncies: fórmula de Riegel, t2 = t1 · (d2/d1)^k, amb k = 1,06.
     Funciona bé fins a la mitja marató; per a la marató, en corredors populars
     prediu temps massa ràpids (Vickers i Vertosick, 2016) i el volum setmanal hi influeix:
     per això l'exponent cap a la marató puja quan el volum és baix.
   - Tot el que registres és una cota: si has corregut 10 km en 50 min, el teu 10K és
     de 50 min o menys. La millora que s'accepta d'un sol registre és limitada (5 %)
     per si hi ha un error en el temps o la distància. */

var RIEGEL_K = 1.06;
var FIT_WINDOW = 42;       /* dies de registres que compten per a la forma actual */
var RECENT_MAX = 182;      /* una cursa o test de fa més de 6 mesos ja no compta */
var RECENT_FRESH = 84;     /* fins a 12 setmanes, confiança alta */
var MAX_LOG_GAIN = 0.05;   /* màxima millora acceptada a partir dels registres */

/* Temps equivalent a una altra distància (Riegel). */
function riegel(t, d1, d2, k){ return t * Math.pow(d2 / d1, k || RIEGEL_K); }

/* Volum setmanal actual: mitjana de les últimes 4 setmanes registrades o, si no n'hi ha prou, el del perfil. */
function weeklyKm(p, before){
  var t = before || today(), sum = 0, days = 0, logs = (typeof S !== 'undefined' && S && S.logs) || {};
  for (var i = 1; i <= 28; i++){ var l = logs[addDays(t, -i)]; if (l && l.done){ sum += Number(l.done.km) || 0; days++; } }
  return days >= 6 ? sum / 4 : (Number(p.baseKm) || 0);
}
/* Exponent cap a la marató segons el volum (més prudent amb poc volum; Vickers i Vertosick 2016). */
function marathonK(wk){ return wk >= 80 ? 1.06 : (wk >= 50 ? 1.07 : 1.08); }

/* Temps previst per a una distància a partir d'un temps equivalent de 10K. */
function predictTime(t10, dist, wk){
  return dist > 30 ? riegel(riegel(t10, 10, 21.0975), 21.0975, dist, marathonK(wk)) : riegel(t10, 10, dist);
}

/* La forma actual, com a temps equivalent de 10K.
   Retorna { t10, src: 'cursa'|'registre'|'objectiu'|'nivell', date, conf: 'alta'|'mitjana'|'baixa', dist, time }.
   before: només fa servir dades anteriors a aquesta data (per comparar una cursa amb la predicció). */
function fitness(p, before){
  var t = before || today(), lvl = Math.max(0, LEVELS.indexOf(p.level));
  var logs = (typeof S !== 'undefined' && S && S.logs) || {};
  var ref = null;
  /* 1. Cursa o test recent */
  var r = p.recent;
  if (r && r.time > 0 && r.dist > 0 && r.date && r.date < t && daysBetween(r.date, t) <= RECENT_MAX){
    ref = { t10: riegel(r.time, r.dist, 10), src: 'cursa', date: r.date, conf: daysBetween(r.date, t) <= RECENT_FRESH ? 'alta' : 'mitjana', dist: r.dist, time: r.time };
  }
  /* 2. Sense cursa: el nivell (i l'objectiu, si és prudent) */
  if (!ref){
    var lv = riegel(DEFAULT_GOAL['10K'][lvl], 10, 10), g = parseTime(p.goal), D = DIST[p.race];
    if (g && D && isRaceGoal(p)){ var g10 = riegel(g, D, 10); ref = { t10: Math.max(g10, lv * 0.92), src: 'objectiu', conf: 'baixa' }; }
    else ref = { t10: lv, src: 'nivell', conf: 'baixa' };
  }
  /* 3. Registres de les últimes 6 setmanes: només poden millorar l'estimació, i amb límit */
  var best = null;
  for (var i = 1; i <= FIT_WINDOW; i++){
    var d = addDays(t, -i), l = logs[d], x = l && l.done;
    if (!x || x.quick) continue; /* «feta» amb un gest copia el previst: no és una mesura */
    var km = Number(x.km), sec = Number(x.min) * 60;
    if (!(km >= 3 && sec > 0)) continue;
    var pace = sec / km; if (pace < 150 || pace > 600) continue;
    var e10 = riegel(sec, km, 10);
    if (!best || e10 < best.t10) best = { t10: e10, date: d, dist: km, time: sec };
  }
  if (best && best.t10 < ref.t10){
    var lim = ref.t10 * (1 - MAX_LOG_GAIN);
    return { t10: Math.max(best.t10, lim), src: 'registre', date: best.date, dist: best.dist, time: best.time, conf: ref.conf === 'alta' ? 'alta' : 'mitjana', capped: best.t10 < lim };
  }
  return ref;
}

/* Ritmes d'entrenament (s/km) a partir de la forma actual.
   - Sèries: ritme de 5K. Llindar: entre el ritme de 10K i el de mitja.
   - Suau i tirades: ritme de marató + 40–80 s/km (zona 2: has de poder parlar).
   - Ritme de cursa: el de l'objectiu, però mai més d'un 3 % més ràpid que el previst. */
function paces(p){
  var f = fitness(p), wk = weeklyKm(p), D = DIST[p.race] || 10, adj = Number(p.paceAdj) || 0;
  var pace = function(d){ return predictTime(f.t10, d, wk) / d - adj; };
  var p5 = pace(5), p10 = pace(10), pH = pace(21.0975), pM = pace(42.195);
  var pred = predictTime(f.t10, D, wk) - adj * D, g = parseTime(p.goal), goal = g || pred;
  var rpPred = pred / D, rp = g ? Math.max(g / D, rpPred * 0.97) : rpPred;
  return {
    goal: goal, pred: pred, rp: rp, int: p5, thr: (p10 + pH) / 2, mp: pM,
    easyLo: pM + 40, easyHi: pM + 80, easy: pM + 60,
    t10: f.t10, src: f.src, fitDate: f.date || null, conf: f.conf,
    ambitious: !!(g && g / D < rpPred * 0.97),
    estimated: f.src === 'nivell' || f.src === 'objectiu'
  };
}
/* Text curt que explica d'on surten els ritmes. */
function pacesOrigin(P){
  if (P.src === 'cursa') return 'Calculats amb la teva cursa o test del ' + fmtDay(P.fitDate).toLowerCase() + '.';
  if (P.src === 'registre') return 'Calculats amb la teva millor sessió registrada (' + fmtDay(P.fitDate).toLowerCase() + ').';
  return (P.src === 'objectiu' ? 'Estimats amb el teu objectiu i el teu nivell.' : 'Estimats pel teu nivell.') + ' Fes un test o afegeix una cursa recent al perfil per afinar-los.';
}

/* Si la forma ha canviat (≥ 1 %), refà el pla amb els ritmes nous i ho apunta. */
function syncFitness(){
  if (!S || !S.profile || !S.plan || !S.plan.paces) return false;
  var now = paces(S.profile), old = S.plan.paces;
  if (old.t10 && Math.abs(now.t10 - old.t10) / old.t10 < 0.01 && old.src === now.src) return false;
  var created = S.plan.created;
  S.plan = buildPlan(S.profile, S.plan.from); S.plan.created = created || S.plan.created;
  if (old.t10){
    S.fitLog = (S.fitLog || []).concat([{ d: today(), from: Math.round(old.t10), to: Math.round(now.t10), src: now.src }]).slice(-20);
  }
  save();
  return true;
}

function phaseOf(i, B){ if (i >= B) return 'Posada a punt'; var f = i / B; return f < 0.35 ? 'Base' : (f < 0.75 ? 'Construcció' : 'Específic'); }

/* Temps previst per a la cursa objectiu amb la forma actual.
   before: data límit de les dades (per comparar amb el resultat d'una cursa ja feta). */
function prediction(before){
  var p = S.profile, D = DIST[p.race]; if (!D) return null;
  var f = fitness(p, before);
  if (f.src === 'nivell' || f.src === 'objectiu') return null;
  var sec = predictTime(f.t10, D, weeklyKm(p, before)) - (Number(p.paceAdj) || 0) * D;
  return { sec: sec, conf: f.conf, src: f.src, date: f.date };
}
