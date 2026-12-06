/* Kalyos · Dades guardades al mòbil: versió, migracions i validació.

   Totes les dades d'una persona són un sol objecte JSON a localStorage:
     { v: versió, profile: {...}, logs: { 'AAAA-MM-DD': {...} }, plan: {...}, ... }

   Regles per canviar el format de les dades (llegiu-les abans de tocar res):
   1. Puja DATA_V en 1.
   2. Afegeix a MIGRATIONS una funció per passar de la versió anterior a la nova.
      Ha de ser pura (només transforma l'objecte que rep) i tolerar dades incompletes.
   3. Afegeix una prova a tests/run-tests.js amb dades de la versió anterior.
   Abans de migrar, es guarda una còpia de les dades originals (clau «…-abans-vN»),
   i si les dades no es poden llegir, es guarden apart (clau «…-rescat») en lloc d'esborrar-les. */
var DATA_V = 5;

/* Camps numèrics del perfil i dels registres de cada dia. */
var NUM_PROFILE = ['baseKm', 'age', 'weight', 'height', 'days', 'longDay', 'cycleLen'];
var NUM_DONE = ['km', 'min', 'rpe'];
var NUM_CHECKIN = ['sleepH', 'sleepQ', 'fatigue', 'soreness', 'stress', 'mood', 'rhr', 'pain'];

function toNum(x){ if (x === '' || x == null) return null; var n = Number(String(x).replace(',', '.')); return isFinite(n) ? n : null; }
function isObj(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }

var MIGRATIONS = {
  /* 3 → 4: els números es guarden com a números (no com a text), i les llistes i
     els objectes que falten es creen buits. Abans, alguns valors arribaven com a text. */
  3: function(d){
    var p = d.profile;
    NUM_PROFILE.forEach(function(k){ if (k in p) p[k] = toNum(p[k]); });
    if (!Array.isArray(p.allergies)) p.allergies = [];
    if (!Array.isArray(p.periods)) p.periods = p.cycleStart ? [p.cycleStart] : [];
    if (!isObj(p.health)) p.health = { flags: [], inj: 0, repro: 'na' };
    if (!Array.isArray(p.health.flags)) p.health.flags = [];
    if (!isObj(d.logs)) d.logs = {};
    Object.keys(d.logs).forEach(function(date){
      var l = d.logs[date];
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !isObj(l)){ delete d.logs[date]; return; }
      if (isObj(l.done)) NUM_DONE.forEach(function(k){ if (k in l.done) l.done[k] = toNum(l.done[k]) || 0; });
      if (isObj(l.checkin)) NUM_CHECKIN.forEach(function(k){ if (k in l.checkin) l.checkin[k] = toNum(l.checkin[k]); });
    });
    return d;
  },
  /* 4 → 5: el test de nivell (testTime, testDist) passa a ser la «cursa o test recent»
     (recent: { dist, time, date }), que el motor de ritmes fa servir per calcular la forma actual.
     No se'n sabia la data: es pren la de creació del pla, que n'és el límit més antic. */
  4: function(d){
    var p = d.profile;
    if (!p.recent && Number(p.testTime) > 0 && Number(p.testDist) > 0){
      p.recent = { dist: Number(p.testDist), time: Number(p.testTime), date: (d.plan && d.plan.created) || today() };
    }
    delete p.testTime; delete p.testDist;
    return d;
  }
};

/* Porta unes dades de qualsevol versió a la versió actual.
   Retorna { data, from } o { error } si no són dades de Kalyos.
   Amb newer: true, les dades són d'una versió més nova de l'app: no es toquen. */
function migrateData(d){
  if (!isObj(d) || !isObj(d.profile)) return { error: 'format' };
  var from = Number(d.v) || 3;
  if (from > DATA_V) return { data: d, from: from, newer: true };
  if (from < 3) from = 3; /* abans de la v3 l'app no guardava dades amb aquest format */
  var out = JSON.parse(JSON.stringify(d));
  for (var v = from; v < DATA_V; v++){ out = MIGRATIONS[v](out); out.v = v + 1; }
  out.v = DATA_V;
  return { data: out, from: Number(d.v) || 3 };
}

/* Dades noves per a un perfil acabat de crear. */
function newData(profile, extra){
  var d = { v: DATA_V, profile: profile, logs: {} };
  Object.keys(extra || {}).forEach(function(k){ d[k] = extra[k]; });
  return d;
}

var DATA_NEWER = false; /* true si les dades són d'una versió més nova: aleshores no es desen */
var saveWarned = false;

function load(){
  var raw = storeGet(KEY); if (!raw) return null;
  var obj; try { obj = JSON.parse(raw); } catch (e) { obj = undefined; }
  var r = obj === undefined ? { error: 'json' } : migrateData(obj);
  if (r.error){
    if (!storeGet(KEY + '-rescat')) storeSet(KEY + '-rescat', raw);
    reportIssue('dades-' + r.error);
    return null;
  }
  DATA_NEWER = !!r.newer;
  if (!r.newer && r.from < DATA_V){
    storeSet(KEY + '-abans-v' + DATA_V, raw);
    storeSet(KEY, JSON.stringify(r.data));
  }
  return r.data;
}
function save(){
  if (DATA_NEWER || !S) return;
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e){ reportIssue('desar'); if (!saveWarned){ saveWarned = true; toast('No s’han pogut desar les dades: el mòbil no té prou espai.', 'warn'); } }
}
