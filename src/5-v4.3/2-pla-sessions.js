/* Kalyos · Versió 4.3 (seguretat) · sessions noves, restriccions i avisos de la sessió. */
/* ── Pla: sessions noves ── */
var RW = [[8, 1, 2], [8, 2, 2], [6, 3, 2], [5, 4, 1.5], [4, 6, 1.5], [3, 8, 1]];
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
var buildPlanBase = buildPlan;
buildPlan = function(p, from){
  var q = JSON.parse(JSON.stringify(p));
  if (!(Number(q.baseKm) > 0)) q.baseKm = 8;
  var plan = buildPlanBase(q, from), P = plan.paces, raceLo = addDays(p.raceDate, -6);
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
};

/* ── Sessió del dia: restriccions dinàmiques ── */
function gentle(s, min, title, why){
  var P = S.plan.paces, o = easyRun(Math.max(2, Math.round(min * 60 / P.easy)), P, false);
  o.title = title; o.min = min; o.why = why; o.adjusted = true; o.restricted = true; o.strength = s.strength; o.src = ['parq']; o.ev = 'moderada';
  o.blocks[0].pace = 'Has de poder parlar sense esforç';
  return o;
}
function crossObj(s, why){ var mm = Math.max(25, Math.round((s.min || 35) * 1.1)); return { type: 'easy', cross: true, title: 'Bici, el·líptica, aigua o caminar ràpid', km: 0, min: mm, zone: 'Z2', blocks: [{ n: 'Activitat sense impacte', d: mm + ' min', z: 'Z2', pace: 'Has de poder parlar' }], why: why, src: ['strength'], ev: 'moderada', strength: s.strength }; }
var sessionFor42 = sessionFor;
sessionFor = function(date){
  var s = sessionFor42(date); if (!s || !S || !S.profile) return s;
  var p = S.profile, h = H(p);
  if (s.type === 'rest') return s;
  if (h.repro === 'embaras'){
    if (s.type === 'quality' || s.type === 'race') s = gentle(s, 35, 'Activitat suau · test de la parla', 'Durant l’embaràs es recomana activitat moderada (uns 150 minuts per setmana) i evitar la intensitat alta sense el vistiplau de l’equip obstètric. Para si notes mareig, dolor o pèrdues.');
    else if (s.min > 50) s = gentle(s, 45, 'Rodatge o caminada suau', 'Durant l’embaràs, sessions moderades de fins a uns 45–60 minuts. Escolta el cos i hidrata’t bé.');
    s.preg = true; s.src = ['preg']; s.ev = 'alta'; return s;
  }
  if (h.inj && h.injDate){
    var wks = h.inj === 1 ? 2 : (h.inj === 2 ? 3 : 4), end = addDays(h.injDate, 7 * wks);
    if (date < end){
      if (h.inj === 3 && date < addDays(h.injDate, 14)) return crossObj(s, 'Lesió forta: les dues primeres setmanes, només activitat sense dolor i visita un fisioterapeuta abans de tornar a córrer.');
      if (s.type === 'quality' || s.type === 'long' || s.type === 'race') return gentle(s, Math.round(s.min * 0.6), 'Tornada progressiva · suau', 'Tornes d’una lesió: fins al ' + fmtDay(end).toLowerCase() + ' no hi ha intensitat i el volum és més baix. Si el dolor torna o empitjora, para.');
      if (s.km){ s = JSON.parse(JSON.stringify(s)); scaleSession(s, 0.7); s.note = 'Tornada progressiva després de la lesió.'; }
    }
  }
  if (restricted(p) && (s.type === 'quality' || s.type === 'race')) return gentle(s, Math.min(45, Math.round(s.min * 0.8)), 'Rodatge suau (sense intensitat)', 'Has indicat una situació de salut que requereix el vistiplau d’un metge abans de fer intensitat alta. Fins llavors, només sessions suaus.');
  if (p.lowImpact && s.type === 'easy' && !s.cross && !s.rw){
    var mon = monday(date), first = null;
    for (var i = 0; i < 7; i++){ var d = addDays(mon, i), x = sessionFor42(d); if (x && x.type === 'easy' && !x.cross && !x.rw){ first = d; break; } }
    if (first === date) return crossObj(s, 'Baix impacte: un dels rodatges de la setmana el fas en bici, el·líptica, aigua o caminant ràpid. Protegeix les articulacions i manté la forma.');
  }
  return s;
};
var BALANCE = [['Equilibri sobre un peu', '3 × 30 s per cama'], ['Pujar i baixar un esglaó', '2 × 10 per cama']];
var strengthLevelBase = strengthLevel;
strengthLevel = function(date){ var l = strengthLevelBase(date), p = S.profile; if (Number(p.age) >= 65 || hf('artic') || H().repro === 'embaras' || H().repro === 'postpart') l = Math.min(l, 1); return l; };

/* ── Detall de sessió: avisos ── */
var vSessio42 = vSessio;
vSessio = function(date){
  var p = S.profile, h = H(p), extra = Number(p.age) >= 65 || hf('artic') || h.repro === 'peri' || h.repro === 'meno';
  var orig = STRENGTH_LV; if (extra) STRENGTH_LV = STRENGTH_LV.map(function(l){ return l.concat(BALANCE); });
  var html; try { html = vSessio42(date); } finally { STRENGTH_LV = orig; }
  var s = sessionFor(date || today()), notes = [];
  if (s && s.type !== 'rest'){
    if (hf('asma')) notes.push('Asma: porta l’inhalador, escalfa bé i, amb fred, pol·len o mala qualitat de l’aire, fes la sessió més suau o a cobert.');
    if (hf('dm1')) notes.push('Diabetis tipus 1: mesura la glucosa abans de sortir, porta hidrats ràpids i segueix la pauta del teu equip mèdic per ajustar la insulina.');
    if (hf('dm2')) notes.push('Diabetis tipus 2: si prens insulina o sulfonilurees, porta hidrats ràpids per si de cas.');
    if (hf('cor') || hf('pit')) notes.push('Para immediatament i demana ajuda si notes dolor al pit, falta d’aire desproporcionada, palpitacions o mareig.');
    if (s.preg) notes.push('Embaràs: para si notes mareig, dolor, contraccions, pèrdues de líquid o sang.');
    if (s.restricted && restricted(p)) notes.push('Quan el metge et doni el vistiplau, marca-ho a Avui o al Perfil i recuperarem les sessions d’intensitat.');
  }
  if (notes.length){ var card = '<div class="card warn">' + notes.map(function(n){ return '<p class="small">' + esc(n) + '</p>'; }).join('') + '</div>'; var k = html.indexOf('<div class="card"><span class="label">Intensitat</span>'); if (k < 0) k = html.indexOf('<div class="card"><span class="label">Per què</span>'); if (k > 0) html = html.slice(0, k) + card + html.slice(k); }
  return html;
};
